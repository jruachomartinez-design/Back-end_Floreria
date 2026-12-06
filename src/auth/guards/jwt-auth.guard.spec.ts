import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { JwtAuthGuard } from './jwt-auth.guard';

const SECRET = 'a'.repeat(40);

describe('JwtAuthGuard', () => {
  const jwt = new JwtService();
  let sessions: { isActive: jest.Mock };
  let guard: JwtAuthGuard;
  let request: { headers: { authorization?: string }; user?: unknown };

  const context = () =>
    ({
      switchToHttp: () => ({ getRequest: () => request }),
    }) as unknown as ExecutionContext;

  beforeEach(() => {
    sessions = { isActive: jest.fn().mockResolvedValue(true) };
    guard = new JwtAuthGuard(
      jwt,
      new ConfigService({ JWT_SECRET: SECRET }),
      sessions as any,
    );
    request = { headers: {} };
  });

  it('acepta un token válido de una sesión activa', async () => {
    const token = jwt.sign(
      { sub: 7, role: 'customer', sid: 3 },
      { secret: SECRET },
    );
    request.headers.authorization = `Bearer ${token}`;

    await expect(guard.canActivate(context())).resolves.toBe(true);
    expect(request.user).toMatchObject({ sub: 7, sid: 3 });
  });

  it('rechaza el token de una sesión cerrada desde otro dispositivo', async () => {
    sessions.isActive.mockResolvedValue(false);
    const token = jwt.sign(
      { sub: 7, role: 'customer', sid: 3 },
      { secret: SECRET },
    );
    request.headers.authorization = `Bearer ${token}`;

    await expect(guard.canActivate(context())).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('rechaza el token temporal de MFA (no tiene sesión)', async () => {
    const token = jwt.sign({ sub: 7, purpose: 'mfa' }, { secret: SECRET });
    request.headers.authorization = `Bearer ${token}`;

    await expect(guard.canActivate(context())).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('rechaza peticiones sin token', async () => {
    await expect(guard.canActivate(context())).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });
});
