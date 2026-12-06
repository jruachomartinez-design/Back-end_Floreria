import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { RolesService } from './roles.service';
import { Role } from './entities/role.entity';
import {
  createMockRepository,
  MockRepository,
} from '../testing/mock-repository';

describe('RolesService', () => {
  let service: RolesService;
  let repo: MockRepository<Role>;

  beforeEach(async () => {
    repo = createMockRepository<Role>();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesService,
        { provide: getRepositoryToken(Role), useValue: repo },
      ],
    }).compile();
    service = module.get(RolesService);
  });

  it('create guarda un rol nuevo y rechaza nombres repetidos', async () => {
    repo.findOneBy!.mockResolvedValueOnce(null);
    await expect(service.create({ name: 'editor' })).resolves.toMatchObject({
      name: 'editor',
    });
    repo.findOneBy!.mockResolvedValueOnce({ id: 1, name: 'editor' });
    await expect(service.create({ name: 'editor' })).rejects.toBeInstanceOf(
      ConflictException,
    );
  });

  it('findAll ordena por id', async () => {
    repo.find!.mockResolvedValue([]);
    await service.findAll();
    expect(repo.find).toHaveBeenCalledWith({ order: { id: 'ASC' } });
  });

  it('findOne, update y remove', async () => {
    repo.findOneBy!.mockResolvedValue({ id: 1, name: 'admin' });
    await expect(service.findOne(1)).resolves.toMatchObject({ name: 'admin' });
    repo.preload!.mockResolvedValue({ id: 1, name: 'administrador' });
    await expect(
      service.update(1, { name: 'administrador' }),
    ).resolves.toMatchObject({
      name: 'administrador',
    });
    await service.remove(1);
    expect(repo.remove).toHaveBeenCalled();
  });

  it('responde 404 si el rol no existe', async () => {
    repo.findOneBy!.mockResolvedValue(null);
    repo.preload!.mockResolvedValue(undefined);
    await expect(service.findOne(9)).rejects.toBeInstanceOf(NotFoundException);
    await expect(service.update(9, {})).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
