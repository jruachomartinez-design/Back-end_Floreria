import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { compare, hash } from 'bcryptjs';
import { createHash, randomBytes, timingSafeEqual } from 'crypto';
import { UsersService } from '../users/users.service';
import { MailService } from './mail.service';
import { SessionsService } from './sessions.service';

const RESET_TOKEN_TTL_MINUTES = 30;

/** Respuesta idéntica exista o no la cuenta, para no revelar qué correos están registrados. */
const GENERIC_FORGOT_RESPONSE = {
  message: 'If the email is registered, a reset link has been sent',
};

/**
 * Recuperación de contraseña (RF-USER-19, RF-ADMIN-15) con dos métodos:
 *  1. Enlace de un solo uso enviado por correo (expira en 30 minutos).
 *  2. Pregunta secreta configurada previamente por el usuario.
 * Al restablecer la contraseña se cierran todas las sesiones abiertas.
 */
@Injectable()
export class PasswordRecoveryService {
  constructor(
    private readonly usersService: UsersService,
    private readonly mailService: MailService,
    private readonly sessionsService: SessionsService,
    private readonly config: ConfigService,
  ) {}

  private sha256(value: string) {
    return createHash('sha256').update(value).digest('hex');
  }

  private normalizeAnswer(answer: string) {
    return answer
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  }

  // ---------- Método 1: correo electrónico ----------

  async requestEmailReset(email: string) {
    const user = await this.usersService.findByEmailWithRole(email);
    if (!user) return GENERIC_FORGOT_RESPONSE;

    const token = randomBytes(32).toString('hex');
    await this.usersService.updateSecurity(user.id, {
      password_reset_token_hash: this.sha256(token),
      password_reset_expires_at: new Date(
        Date.now() + RESET_TOKEN_TTL_MINUTES * 60_000,
      ),
    });

    const frontend = (
      this.config.get<string>('FRONTEND_URL') ?? 'http://localhost:5173'
    )
      .split(',')[0]
      .trim();
    // Las cuentas admin vuelven al login del panel después de restablecer.
    const origen = user.role?.name === 'admin' ? '&origen=admin' : '';
    const link = `${frontend}/restablecer-contrasena?token=${token}&email=${encodeURIComponent(user.email)}${origen}`;

    await this.mailService.send(
      user.email,
      'Restablece tu contraseña — Florería Zantedeschia',
      `Hola ${user.first_name}:\n\nRecibimos una solicitud para restablecer tu contraseña. ` +
        `Abre este enlace (válido por ${RESET_TOKEN_TTL_MINUTES} minutos):\n\n${link}\n\n` +
        'Si no fuiste tú, ignora este correo; tu contraseña no cambiará.',
      `<p>Hola ${user.first_name}:</p><p>Recibimos una solicitud para restablecer tu contraseña.</p>` +
        `<p><a href="${link}">Restablecer contraseña</a> (válido por ${RESET_TOKEN_TTL_MINUTES} minutos)</p>` +
        '<p>Si no fuiste tú, ignora este correo; tu contraseña no cambiará.</p>',
    );
    return GENERIC_FORGOT_RESPONSE;
  }

  async resetWithEmailToken(email: string, token: string, newPassword: string) {
    const user = await this.usersService.findByEmailWithRole(email);
    const valid =
      user?.password_reset_token_hash &&
      user.password_reset_expires_at &&
      user.password_reset_expires_at > new Date() &&
      timingSafeEqual(
        Buffer.from(user.password_reset_token_hash),
        Buffer.from(this.sha256(token)),
      );
    if (!user || !valid) {
      throw new BadRequestException('Invalid or expired reset link');
    }
    await this.applyNewPassword(user.id, newPassword);
    return { message: 'Password updated' };
  }

  // ---------- Método 2: pregunta secreta ----------

  async setSecurityQuestion(
    userId: number,
    currentPassword: string,
    question: string,
    answer: string,
  ) {
    const user = await this.usersService.findByIdWithRole(userId);
    if (!user || !(await compare(currentPassword, user.password_hash))) {
      throw new UnauthorizedException('Current password is incorrect');
    }
    await this.usersService.updateSecurity(userId, {
      security_question: question.trim(),
      security_answer_hash: await hash(this.normalizeAnswer(answer), 12),
    });
    return { security_question: question.trim() };
  }

  async getSecurityQuestion(email: string) {
    const user = await this.usersService.findByEmailWithRole(email);
    if (!user?.security_question) {
      throw new NotFoundException(
        'Security question recovery is not available for this account',
      );
    }
    return { security_question: user.security_question };
  }

  async resetWithAnswer(email: string, answer: string, newPassword: string) {
    const user = await this.usersService.findByEmailWithRole(email);
    const valid =
      user?.security_answer_hash &&
      (await compare(this.normalizeAnswer(answer), user.security_answer_hash));
    if (!user || !valid) {
      throw new UnauthorizedException('Incorrect answer');
    }
    await this.applyNewPassword(user.id, newPassword);
    return { message: 'Password updated' };
  }

  private async applyNewPassword(userId: number, newPassword: string) {
    await this.usersService.updateSecurity(userId, {
      password_hash: await hash(newPassword, 12),
      password_reset_token_hash: null,
      password_reset_expires_at: null,
    });
    // Quien tuviera una sesión abierta con la contraseña anterior queda fuera.
    await this.sessionsService.revokeAll(userId);
  }
}
