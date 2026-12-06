import { BadRequestException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { compare, hash } from 'bcryptjs';
import { createHash } from 'crypto';
import { PasswordRecoveryService } from './password-recovery.service';

const sha256 = (v: string) => createHash('sha256').update(v).digest('hex');

describe('PasswordRecoveryService', () => {
  let user: Record<string, unknown>;
  let users: {
    findByEmailWithRole: jest.Mock;
    findByIdWithRole: jest.Mock;
    updateSecurity: jest.Mock;
  };
  let mail: { send: jest.Mock };
  let sessions: { revokeAll: jest.Mock };
  let service: PasswordRecoveryService;

  beforeEach(async () => {
    user = {
      id: 7,
      first_name: 'Ana',
      email: 'ana@example.com',
      password_hash: await hash('Actual123', 4),
      security_question: null,
      security_answer_hash: null,
      password_reset_token_hash: null,
      password_reset_expires_at: null,
    };
    users = {
      findByEmailWithRole: jest.fn().mockResolvedValue(user),
      findByIdWithRole: jest.fn().mockResolvedValue(user),
      updateSecurity: jest.fn((_id: number, changes: object) => {
        Object.assign(user, changes);
        return Promise.resolve();
      }),
    };
    mail = { send: jest.fn().mockResolvedValue(undefined) };
    sessions = { revokeAll: jest.fn().mockResolvedValue(1) };
    service = new PasswordRecoveryService(
      users as any,
      mail as any,
      sessions as any,
      new ConfigService({ FRONTEND_URL: 'http://localhost:5173' }),
    );
  });

  describe('por correo', () => {
    it('envía un enlace y guarda solo el hash del token', async () => {
      await service.requestEmailReset('ana@example.com');

      const [to, , text] = mail.send.mock.calls[0] as [string, string, string];
      const token = /token=([a-f0-9]{64})/.exec(text)![1];
      expect(to).toBe('ana@example.com');
      expect(user.password_reset_token_hash).toBe(sha256(token));
    });

    it('el enlace de una cuenta admin regresa al login del panel', async () => {
      user.role = { name: 'admin' };
      await service.requestEmailReset('ana@example.com');

      const text = (mail.send.mock.calls[0] as string[])[2];
      expect(text).toContain('&origen=admin');
    });

    it('responde lo mismo aunque el correo no exista (sin enumeración)', async () => {
      users.findByEmailWithRole.mockResolvedValue(null);

      const respuesta = await service.requestEmailReset('nadie@example.com');

      expect(respuesta.message).toMatch(/If the email is registered/);
      expect(mail.send).not.toHaveBeenCalled();
    });

    it('restablece con un token válido y cierra todas las sesiones', async () => {
      await service.requestEmailReset('ana@example.com');
      const text = (mail.send.mock.calls[0] as string[])[2];
      const token = /token=([a-f0-9]{64})/.exec(text)![1];

      await service.resetWithEmailToken('ana@example.com', token, 'Nueva1234');

      expect(await compare('Nueva1234', user.password_hash as string)).toBe(
        true,
      );
      expect(user.password_reset_token_hash).toBeNull();
      expect(sessions.revokeAll).toHaveBeenCalledWith(7);
    });

    it('rechaza un token expirado', async () => {
      await service.requestEmailReset('ana@example.com');
      const text = (mail.send.mock.calls[0] as string[])[2];
      const token = /token=([a-f0-9]{64})/.exec(text)![1];
      user.password_reset_expires_at = new Date(Date.now() - 1000);

      await expect(
        service.resetWithEmailToken('ana@example.com', token, 'Nueva1234'),
      ).rejects.toBeInstanceOf(BadRequestException);
    });
  });

  describe('por pregunta secreta', () => {
    it('exige la contraseña actual para configurar la pregunta', async () => {
      await expect(
        service.setSecurityQuestion(7, 'Incorrecta1', '¿Mascota?', 'Firulais'),
      ).rejects.toBeInstanceOf(UnauthorizedException);
    });

    it('acepta la respuesta sin importar mayúsculas ni acentos', async () => {
      await service.setSecurityQuestion(
        7,
        'Actual123',
        '¿Ciudad natal?',
        'Torreón',
      );

      await service.resetWithAnswer(
        'ana@example.com',
        '  torreon ',
        'Nueva1234',
      );

      expect(await compare('Nueva1234', user.password_hash as string)).toBe(
        true,
      );
    });

    it('rechaza una respuesta incorrecta', async () => {
      await service.setSecurityQuestion(7, 'Actual123', '¿Ciudad?', 'Torreón');

      await expect(
        service.resetWithAnswer('ana@example.com', 'Monterrey', 'Nueva1234'),
      ).rejects.toBeInstanceOf(UnauthorizedException);
    });
  });
});
