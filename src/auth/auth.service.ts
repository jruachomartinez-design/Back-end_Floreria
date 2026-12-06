import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import { compare } from 'bcryptjs';
import { createHash, randomUUID } from 'crypto';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';
import { LoginDto } from './dto/login.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { SessionMetadata, SessionsService } from './sessions.service';
import { MfaService } from './mfa.service';

interface RefreshPayload {
  sub: number;
  role: string;
  sid: number;
}

interface MfaPayload {
  sub: number;
  purpose: 'mfa';
}

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly sessionsService: SessionsService,
    private readonly mfaService: MfaService,
  ) {}

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  // ---------- Registro e inicio de sesión ----------

  async signup(dto: CreateUserDto, meta: SessionMetadata = {}) {
    const user = await this.usersService.register(dto);
    return this.createSession(user, 'customer', meta);
  }

  async login(dto: LoginDto, meta: SessionMetadata = {}) {
    const user = await this.usersService.findByEmailWithRole(dto.email);
    if (!user || !(await compare(dto.password, user.password_hash))) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Segundo factor: la contraseña es correcta, pero falta el código TOTP.
    if (user.mfa_enabled) {
      const mfaToken = await this.jwtService.signAsync(
        { sub: user.id, purpose: 'mfa' } satisfies MfaPayload,
        {
          secret: this.configService.getOrThrow<string>('JWT_SECRET'),
          expiresIn: '5m',
        },
      );
      return { mfa_required: true, mfa_token: mfaToken };
    }

    return this.createSession(user, user.role.name, meta);
  }

  async verifyMfaLogin(
    mfaToken: string,
    code: string,
    meta: SessionMetadata = {},
  ) {
    let payload: MfaPayload;
    try {
      payload = await this.jwtService.verifyAsync<MfaPayload>(mfaToken, {
        secret: this.configService.getOrThrow<string>('JWT_SECRET'),
      });
    } catch {
      throw new UnauthorizedException('MFA session expired, log in again');
    }
    if (payload.purpose !== 'mfa') throw new UnauthorizedException();

    const user = await this.usersService.findByIdWithRole(payload.sub);
    if (!user?.mfa_enabled || !user.mfa_secret)
      throw new UnauthorizedException();

    if (
      !this.mfaService.verify(code, this.mfaService.decrypt(user.mfa_secret))
    ) {
      throw new UnauthorizedException('Invalid verification code');
    }
    return this.createSession(user, user.role.name, meta);
  }

  // ---------- Renovación y cierre de sesión ----------

  async refreshTokens(refreshToken: string) {
    let payload: RefreshPayload;
    try {
      payload = await this.jwtService.verifyAsync<RefreshPayload>(
        refreshToken,
        {
          secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
        },
      );
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    const session = payload.sid
      ? await this.sessionsService.findActive(payload.sid, payload.sub)
      : null;
    if (!session)
      throw new UnauthorizedException('Session is no longer active');

    // Reutilizar un refresh token ya rotado indica posible robo: se revoca la sesión.
    if (session.refresh_token_hash !== this.hashToken(refreshToken)) {
      await this.sessionsService.revoke(session.id, payload.sub);
      throw new UnauthorizedException('Refresh token reuse detected');
    }

    const user = await this.usersService.findByIdWithRole(payload.sub);
    if (!user) throw new UnauthorizedException();
    return this.issueTokens(user, user.role.name, session.id);
  }

  async logout(userId: number, sessionId: number) {
    await this.sessionsService.revoke(sessionId, userId).catch(() => undefined);
    return { message: 'Logged out successfully' };
  }

  // ---------- Multisesión ----------

  async listSessions(userId: number, currentSessionId: number) {
    const sessions = await this.sessionsService.listActive(userId);
    return sessions.map((s) => ({
      id: s.id,
      user_agent: s.user_agent,
      ip_address: s.ip_address,
      created_at: s.createdAt,
      last_used_at: s.last_used_at,
      expires_at: s.expires_at,
      current: s.id === currentSessionId,
    }));
  }

  async revokeSession(userId: number, sessionId: number) {
    await this.sessionsService.revoke(sessionId, userId);
    return { id: sessionId, revoked: true };
  }

  async revokeOtherSessions(userId: number, currentSessionId: number) {
    const revoked = await this.sessionsService.revokeAll(
      userId,
      currentSessionId,
    );
    return { revoked };
  }

  // ---------- Perfil y MFA ----------

  async me(userId: number) {
    const user = await this.usersService.findByIdWithRole(userId);
    if (!user) throw new UnauthorizedException();
    return { ...this.publicUser(user, user.role.name) };
  }

  /**
   * Edita los datos personales y, opcionalmente, la contraseña (RF-USER-12 y 14).
   * Exige la contraseña actual. Si cambia la contraseña, se cierran las demás
   * sesiones y se conserva la del dispositivo desde el que se hizo el cambio.
   */
  async updateProfile(
    userId: number,
    currentSessionId: number,
    dto: UpdateProfileDto,
  ) {
    const user = await this.usersService.findByIdWithRole(userId);
    if (!user) throw new UnauthorizedException();
    if (!(await compare(dto.current_password, user.password_hash))) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    const { current_password, new_password, ...datos } = dto;
    if (new_password !== undefined && new_password === current_password) {
      throw new BadRequestException(
        'The new password must be different from the current one',
      );
    }
    if (
      new_password === undefined &&
      !Object.values(datos).some((v) => v !== undefined)
    ) {
      throw new BadRequestException('Nothing to update');
    }

    await this.usersService.update(userId, {
      ...datos,
      ...(new_password !== undefined ? { password: new_password } : {}),
    });

    const sessionsClosed =
      new_password !== undefined
        ? await this.sessionsService.revokeAll(userId, currentSessionId)
        : 0;

    const updated = await this.usersService.findByIdWithRole(userId);
    return {
      user: this.publicUser(updated!, updated!.role.name),
      password_changed: new_password !== undefined,
      sessions_closed: sessionsClosed,
    };
  }

  async startMfaSetup(userId: number) {
    const user = await this.usersService.findByIdWithRole(userId);
    if (!user) throw new UnauthorizedException();
    if (user.mfa_enabled)
      throw new BadRequestException('MFA is already enabled');

    const secret = this.mfaService.generateSecret();
    // Se guarda sin activar: solo se activa cuando el usuario confirma un código válido.
    await this.usersService.updateSecurity(userId, {
      mfa_secret: this.mfaService.encrypt(secret),
    });
    return {
      ...(await this.mfaService.buildEnrollment(user.email, secret)),
      secret,
    };
  }

  async enableMfa(userId: number, code: string) {
    const user = await this.usersService.findByIdWithRole(userId);
    if (!user?.mfa_secret)
      throw new BadRequestException('Start MFA setup first');
    if (
      !this.mfaService.verify(code, this.mfaService.decrypt(user.mfa_secret))
    ) {
      throw new BadRequestException('Invalid verification code');
    }
    await this.usersService.updateSecurity(userId, { mfa_enabled: true });
    return { mfa_enabled: true };
  }

  async disableMfa(userId: number, code: string) {
    const user = await this.usersService.findByIdWithRole(userId);
    if (!user?.mfa_enabled || !user.mfa_secret) {
      throw new BadRequestException('MFA is not enabled');
    }
    if (
      !this.mfaService.verify(code, this.mfaService.decrypt(user.mfa_secret))
    ) {
      throw new BadRequestException('Invalid verification code');
    }
    await this.usersService.updateSecurity(userId, {
      mfa_enabled: false,
      mfa_secret: null,
    });
    return { mfa_enabled: false };
  }

  // ---------- Emisión de tokens ----------

  private async createSession(user: User, role: string, meta: SessionMetadata) {
    // La expiración real se ajusta al exp del refresh token en issueTokens.
    const session = await this.sessionsService.create(
      user.id,
      meta,
      new Date(),
    );
    return this.issueTokens(user, role, session.id);
  }

  private async issueTokens(user: User, role: string, sessionId: number) {
    const payload = { sub: user.id, role, sid: sessionId };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.getOrThrow<string>('JWT_SECRET'),
        expiresIn: this.configService.get<string>(
          'JWT_EXPIRES_IN',
          '15m',
        ) as JwtSignOptions['expiresIn'],
      }),
      this.jwtService.signAsync(
        { ...payload, jti: randomUUID() },
        {
          secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
          expiresIn: this.configService.get<string>(
            'JWT_REFRESH_EXPIRES_IN',
            '7d',
          ) as JwtSignOptions['expiresIn'],
        },
      ),
    ]);

    const { exp } = this.jwtService.decode<{ exp: number }>(refreshToken);
    await this.sessionsService.rotate(
      sessionId,
      this.hashToken(refreshToken),
      new Date(exp * 1000),
    );

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      token_type: 'Bearer',
      user: this.publicUser(user, role),
    };
  }

  private publicUser(user: User, role: string) {
    return {
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      second_last_name: user.second_last_name,
      email: user.email,
      phone: user.phone,
      role,
      mfa_enabled: user.mfa_enabled ?? false,
      security_question: user.security_question ?? null,
    };
  }
}
