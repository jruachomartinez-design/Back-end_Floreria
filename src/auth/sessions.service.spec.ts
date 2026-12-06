import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { SessionsService } from './sessions.service';
import { UserSession } from './entities/user-session.entity';
import {
  createMockRepository,
  MockRepository,
} from '../testing/mock-repository';

describe('SessionsService', () => {
  let service: SessionsService;
  let repo: MockRepository<UserSession>;

  beforeEach(async () => {
    repo = createMockRepository<UserSession>();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SessionsService,
        { provide: getRepositoryToken(UserSession), useValue: repo },
      ],
    }).compile();
    service = module.get(SessionsService);
  });

  it('create recorta el user-agent y la IP a lo que cabe en la columna', async () => {
    const expira = new Date();
    await service.create(3, { userAgent: 'a'.repeat(400), ip: null }, expira);
    expect(repo.create).toHaveBeenCalledWith(
      expect.objectContaining({
        userId: 3,
        ip_address: null,
        expires_at: expira,
        refresh_token_hash: null,
      }),
    );
    const datos = repo.create!.mock.calls[0][0] as UserSession;
    expect(datos.user_agent).toHaveLength(255);
  });

  it('rotate guarda el nuevo hash del refresh token', async () => {
    await service.rotate(1, 'hash', new Date());
    expect(repo.update).toHaveBeenCalledWith(
      1,
      expect.objectContaining({ refresh_token_hash: 'hash' }),
    );
  });

  it('isActive depende de que exista una sesión vigente', async () => {
    repo
      .findOneBy!.mockResolvedValueOnce({ id: 1 })
      .mockResolvedValueOnce(null);
    await expect(service.isActive(1, 3)).resolves.toBe(true);
    await expect(service.isActive(1, 3)).resolves.toBe(false);
  });

  it('listActive consulta las sesiones del usuario', async () => {
    repo.find!.mockResolvedValue([]);
    await service.listActive(3);
    expect(repo.find).toHaveBeenCalledWith(
      expect.objectContaining({ order: { last_used_at: 'DESC' } }),
    );
  });

  it('revoke responde 404 si la sesión no es del usuario o ya estaba cerrada', async () => {
    repo
      .update!.mockResolvedValueOnce({ affected: 1 })
      .mockResolvedValueOnce({ affected: 0 });
    await expect(service.revoke(1, 3)).resolves.toBeUndefined();
    await expect(service.revoke(1, 3)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('revokeAll cierra todas las sesiones y puede conservar la actual', async () => {
    repo
      .update!.mockResolvedValueOnce({ affected: 2 })
      .mockResolvedValueOnce({});
    await expect(service.revokeAll(3, 7)).resolves.toBe(2);
    expect(repo.update!.mock.calls[0][0]).toHaveProperty('id');
    await expect(service.revokeAll(3)).resolves.toBe(0);
    expect(repo.update!.mock.calls[1][0]).not.toHaveProperty('id');
  });
});
