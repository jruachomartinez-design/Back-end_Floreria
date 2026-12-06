import { UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { hash } from 'bcryptjs';
import { createHash } from 'crypto';
import { authenticator } from 'otplib';
import { AuthService } from './auth.service';
import { MfaService } from './mfa.service';

const sha256 = (v: string) => createHash('sha256').update(v).digest('hex');

const config = new ConfigService({
  JWT_SECRET: 'a'.repeat(40),
  JWT_REFRESH_SECRET: 'b'.repeat(40),
  JWT_EXPIRES_IN: '15m',
  JWT_REFRESH_EXPIRES_IN: '7d',
});

describe('AuthService', () => {
  let user: Record<string, unknown>;
  let usersService: {
    register: jest.Mock;
    findByEmailWithRole: jest.Mock;
    findByIdWithRole: jest.Mock;
    updateSecurity: jest.Mock;
    update: jest.Mock;
  };
  let sessions: {
    create: jest.Mock;
    rotate: jest.Mock;
    findActive: jest.Mock;
    revoke: jest.Mock;
    revokeAll: jest.Mock;
    listActive: jest.Mock;
  };
  let mfa: MfaService;
  let service: AuthService;

  beforeEach(async () => {
    user = {
      id: 7,
      first_name: 'Ana',
      last_name: 'Lopez',
      second_last_name: null,
      email: 'ana@example.com',
      phone: null,
      password_hash: await hash('Correcta123', 4),
      role: { name: 'customer' },
      mfa_enabled: false,
      mfa_secret: null,
      security_question: null,
    };
    usersService = {
      register: jest.fn().mockResolvedValue(user),
      findByEmailWithRole: jest.fn().mockResolvedValue(user),
      findByIdWithRole: jest.fn().mockResolvedValue(user),
      updateSecurity: jest.fn().mockResolvedValue(undefined),
      update: jest.fn().mockResolvedValue(undefined),
    };
    sessions = {
      create: jest.fn().mockResolvedValue({ id: 33 }),
      rotate: jest.fn().mockResolvedValue(undefined),
      findActive: jest.fn(),
      revoke: jest.fn().mockResolvedValue(undefined),
      revokeAll: jest.fn().mockResolvedValue(2),
      listActive: jest.fn(),
    };
    mfa = new MfaService(config);
    service = new AuthService(
      usersService as any,
      new JwtService(),
      config,
      sessions as any,
      mfa,
    );
  });

  it('registra un usuario y devuelve tokens sin datos de contraseña', async () => {
    const result = await service.signup(
      {
        first_name: 'Ana',
        last_name: 'Lopez',
        email: 'ana@example.com',
        password: 'Correcta123',
      },
      { userAgent: 'jest', ip: '127.0.0.1' },
    );

    expect(result).toMatchObject({
      token_type: 'Bearer',
      user: { id: 7, email: 'ana@example.com', role: 'customer' },
    });
    expect(JSON.stringify(result)).not.toContain('password_hash');
    expect(sessions.create).toHaveBeenCalledWith(
      7,
      { userAgent: 'jest', ip: '127.0.0.1' },
      expect.any(Date),
    );
  });

  it('cada token lleva el id de su sesión (sid) y se guarda solo el hash', async () => {
    const result = (await service.login({
      email: 'ana@example.com',
      password: 'Correcta123',
    })) as { access_token: string; refresh_token: string };

    const payload = new JwtService().decode<{ sid: number }>(
      result.access_token,
    );
    expect(payload.sid).toBe(33);
    const [, storedHash] = sessions.rotate.mock.calls[0] as [number, string];
    expect(storedHash).toBe(sha256(result.refresh_token));
  });

  it('rechaza el login con contraseña incorrecta', async () => {
    await expect(
      service.login({ email: 'ana@example.com', password: 'Incorrecta1' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  describe('MFA', () => {
    it('con MFA activo, el login pide el código en lugar de emitir tokens', async () => {
      const secret = mfa.generateSecret();
      Object.assign(user, {
        mfa_enabled: true,
        mfa_secret: mfa.encrypt(secret),
      });

      const result = await service.login({
        email: 'ana@example.com',
        password: 'Correcta123',
      });

      expect(result).toHaveProperty('mfa_required', true);
      expect(typeof (result as { mfa_token: unknown }).mfa_token).toBe(
        'string',
      );
      expect(result).not.toHaveProperty('access_token');
      expect(sessions.create).not.toHaveBeenCalled();
    });

    it('completa el login con un código TOTP válido y rechaza uno inválido', async () => {
      const secret = mfa.generateSecret();
      Object.assign(user, {
        mfa_enabled: true,
        mfa_secret: mfa.encrypt(secret),
      });
      const { mfa_token } = (await service.login({
        email: 'ana@example.com',
        password: 'Correcta123',
      })) as { mfa_token: string };

      await expect(
        service.verifyMfaLogin(mfa_token, '000000'),
      ).rejects.toBeInstanceOf(UnauthorizedException);

      const result = await service.verifyMfaLogin(
        mfa_token,
        authenticator.generate(secret),
      );
      expect(result).toHaveProperty('access_token');
    });

    it('cifra el secreto TOTP y lo puede descifrar', () => {
      const secret = mfa.generateSecret();
      const cifrado = mfa.encrypt(secret);

      expect(cifrado).not.toContain(secret);
      expect(mfa.decrypt(cifrado)).toBe(secret);
    });
  });

  describe('refresh', () => {
    it('rota el refresh token de una sesión activa', async () => {
      const { refresh_token } = (await service.login({
        email: 'ana@example.com',
        password: 'Correcta123',
      })) as { refresh_token: string };
      sessions.findActive.mockResolvedValue({
        id: 33,
        refresh_token_hash: sha256(refresh_token),
      });

      const result = await service.refreshTokens(refresh_token);

      expect(result.refresh_token).not.toBe(refresh_token);
      expect(sessions.rotate).toHaveBeenCalledTimes(2);
    });

    it('revoca la sesión si se reutiliza un refresh token ya rotado', async () => {
      const { refresh_token } = (await service.login({
        email: 'ana@example.com',
        password: 'Correcta123',
      })) as { refresh_token: string };
      sessions.findActive.mockResolvedValue({
        id: 33,
        refresh_token_hash: 'hash-de-otro-token',
      });

      await expect(service.refreshTokens(refresh_token)).rejects.toBeInstanceOf(
        UnauthorizedException,
      );
      expect(sessions.revoke).toHaveBeenCalledWith(33, 7);
    });

    it('rechaza el refresh de una sesión cerrada', async () => {
      const { refresh_token } = (await service.login({
        email: 'ana@example.com',
        password: 'Correcta123',
      })) as { refresh_token: string };
      sessions.findActive.mockResolvedValue(null);

      await expect(service.refreshTokens(refresh_token)).rejects.toBeInstanceOf(
        UnauthorizedException,
      );
    });
  });

  it('marca la sesión actual al listar sesiones', async () => {
    sessions.listActive.mockResolvedValue([
      { id: 33, user_agent: 'Chrome' },
      { id: 40, user_agent: 'iPhone' },
    ]);

    const list = await service.listSessions(7, 40);

    expect(list.map((s) => [s.id, s.current])).toEqual([
      [33, false],
      [40, true],
    ]);
  });

  describe('editar perfil', () => {
    it('rechaza cambios sin la contraseña actual correcta', async () => {
      await expect(
        service.updateProfile(7, 33, {
          current_password: 'Incorrecta1',
          first_name: 'Anita',
        }),
      ).rejects.toBeInstanceOf(UnauthorizedException);
      expect(usersService.update).not.toHaveBeenCalled();
    });

    it('actualiza datos personales sin cerrar sesiones', async () => {
      const result = await service.updateProfile(7, 33, {
        current_password: 'Correcta123',
        first_name: 'Anita',
        phone: '8711234567',
      });

      expect(usersService.update).toHaveBeenCalledWith(7, {
        first_name: 'Anita',
        phone: '8711234567',
      });
      expect(sessions.revokeAll).not.toHaveBeenCalled();
      expect(result.password_changed).toBe(false);
    });

    it('cambia la contraseña y cierra las demás sesiones', async () => {
      const result = await service.updateProfile(7, 33, {
        current_password: 'Correcta123',
        new_password: 'Nueva1234',
      });

      expect(usersService.update).toHaveBeenCalledWith(7, {
        password: 'Nueva1234',
      });
      expect(sessions.revokeAll).toHaveBeenCalledWith(7, 33);
      expect(result).toMatchObject({
        password_changed: true,
        sessions_closed: 2,
      });
    });

    it('rechaza una contraseña nueva igual a la actual', async () => {
      await expect(
        service.updateProfile(7, 33, {
          current_password: 'Correcta123',
          new_password: 'Correcta123',
        }),
      ).rejects.toThrow('different');
    });
  });
});
