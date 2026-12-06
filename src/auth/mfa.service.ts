import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { authenticator } from 'otplib';
import { toDataURL } from 'qrcode';
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from 'crypto';

const ISSUER = 'Floreria Zantedeschia';

/**
 * MFA con contraseñas de un solo uso basadas en tiempo (TOTP, RFC 6238),
 * compatibles con Google Authenticator, Microsoft Authenticator, Authy, etc.
 * El secreto se guarda cifrado (AES-256-GCM) para que una fuga de la base de datos
 * no permita generar códigos.
 */
@Injectable()
export class MfaService {
  private readonly key: Buffer;

  constructor(config: ConfigService) {
    // Llave dedicada si existe; si no, se deriva del secreto JWT (con etiqueta propia).
    const material =
      config.get<string>('MFA_ENCRYPTION_KEY') ??
      `${config.getOrThrow<string>('JWT_SECRET')}:mfa`;
    this.key = createHash('sha256').update(material).digest();
    // Acepta el código anterior/siguiente para tolerar desfase de reloj (±30 s).
    authenticator.options = { window: 1 };
  }

  generateSecret(): string {
    return authenticator.generateSecret();
  }

  async buildEnrollment(email: string, secret: string) {
    const otpauthUrl = authenticator.keyuri(email, ISSUER, secret);
    return { otpauth_url: otpauthUrl, qr_code: await toDataURL(otpauthUrl) };
  }

  verify(code: string, secret: string): boolean {
    return authenticator.check(code.replace(/\s/g, ''), secret);
  }

  encrypt(plain: string): string {
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', this.key, iv);
    const data = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
    return [iv, cipher.getAuthTag(), data]
      .map((b) => b.toString('base64'))
      .join('.');
  }

  decrypt(payload: string): string {
    const [iv, tag, data] = payload
      .split('.')
      .map((p) => Buffer.from(p, 'base64'));
    const decipher = createDecipheriv('aes-256-gcm', this.key, iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(data), decipher.final()]).toString(
      'utf8',
    );
  }
}
