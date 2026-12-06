import { UnauthorizedException } from '@nestjs/common';
import { hash } from 'bcryptjs';
import { AuthService } from './auth.service';

const user = {
  id: 7,
  first_name: 'Ana',
  last_name: 'Lopez',
  second_last_name: null,
  email: 'ana@example.com',
  phone: null,
  password_hash: 'secret-hash',
  role: { name: 'customer' },
};

describe('AuthService', () => {
  let usersService: {
    register: jest.Mock;
    findByEmailWithRole: jest.Mock;
    updateRefreshTokenHash: jest.Mock;
  };
  let jwtService: { signAsync: jest.Mock };
  let service: AuthService;

  beforeEach(() => {
    usersService = {
      register: jest.fn().mockResolvedValue(user),
      findByEmailWithRole: jest.fn(),
      updateRefreshTokenHash: jest.fn().mockResolvedValue(undefined),
    };
    jwtService = {
      signAsync: jest
        .fn()
        .mockResolvedValueOnce('access-token')
        .mockResolvedValueOnce('refresh-token'),
    };
    const configService = {
      getOrThrow: jest.fn((key: string) => `${key}-value`),
      get: jest.fn((_key: string, fallback: string) => fallback),
    };
    service = new AuthService(
      usersService as any,
      jwtService as any,
      configService as any,
    );
  });

  it('registra un usuario y devuelve tokens sin datos de contraseña', async () => {
    const result = await service.signup({
      first_name: 'Ana',
      last_name: 'Lopez',
      email: 'ana@example.com',
      password: 'longpassword',
    });

    expect(jwtService.signAsync).toHaveBeenCalledWith(
      { sub: 7, role: 'customer' },
      expect.objectContaining({ secret: 'JWT_SECRET-value' }),
    );
    expect(result).toMatchObject({
      access_token: 'access-token',
      refresh_token: 'refresh-token',
      token_type: 'Bearer',
      user: { id: 7, email: 'ana@example.com', role: 'customer' },
    });
    expect(JSON.stringify(result)).not.toContain('secret-hash');
  });

  it('guarda solo el hash del refresh token, nunca el token en claro', async () => {
    await service.signup({
      first_name: 'Ana',
      last_name: 'Lopez',
      email: 'ana@example.com',
      password: 'longpassword',
    });

    const storedHash = (
      usersService.updateRefreshTokenHash.mock.calls[0] as [number, string]
    )[1];
    expect(storedHash).toMatch(/^[a-f0-9]{64}$/);
    expect(storedHash).not.toBe('refresh-token');
  });

  it('rechaza el login con contraseña incorrecta', async () => {
    usersService.findByEmailWithRole.mockResolvedValue({
      ...user,
      password_hash: await hash('correcta123', 4),
    });

    await expect(
      service.login({ email: 'ana@example.com', password: 'incorrecta' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
