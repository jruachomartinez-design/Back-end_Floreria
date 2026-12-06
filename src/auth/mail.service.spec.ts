import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';
import { createTransport } from 'nodemailer';
import { MailService } from './mail.service';

jest.mock('nodemailer', () => ({ createTransport: jest.fn() }));

const config = (valores: Record<string, string | undefined>) =>
  ({ get: (k: string) => valores[k] }) as unknown as ConfigService;

describe('MailService', () => {
  afterEach(() => jest.clearAllMocks());

  it('sin SMTP no envía y deja el contenido en el log', async () => {
    const warn = jest.spyOn(Logger.prototype, 'warn').mockImplementation();
    const mail = new MailService(config({}));
    await mail.send('ana@correo.com', 'Asunto', 'Texto');
    expect(createTransport).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('ana@correo.com'),
    );
  });

  it('con SMTP envía el correo con el remitente configurado', async () => {
    const sendMail = jest.fn().mockResolvedValue({});
    (createTransport as jest.Mock).mockReturnValue({ sendMail });
    const mail = new MailService(
      config({
        SMTP_HOST: 'smtp.test',
        SMTP_PORT: '465',
        SMTP_SECURE: 'true',
        MAIL_FROM: 'Flores <f@t.mx>',
      }),
    );
    await mail.send('ana@correo.com', 'Asunto', 'Texto', '<p>Texto</p>');
    expect(createTransport).toHaveBeenCalledWith(
      expect.objectContaining({ host: 'smtp.test', port: 465, secure: true }),
    );
    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        from: 'Flores <f@t.mx>',
        to: 'ana@correo.com',
        html: '<p>Texto</p>',
      }),
    );
  });
});
