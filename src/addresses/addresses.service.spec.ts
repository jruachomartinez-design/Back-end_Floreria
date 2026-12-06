import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AddressesService } from './addresses.service';
import { Address } from './entities/address.entity';
import {
  createMockRepository,
  MockRepository,
} from '../testing/mock-repository';

describe('AddressesService', () => {
  let service: AddressesService;
  let repo: MockRepository<Address>;
  const datos = {
    street: 'Morelos',
    number: '123',
    neighborhood: 'Centro',
    city: 'Torreón',
  };

  beforeEach(async () => {
    repo = createMockRepository<Address>();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AddressesService,
        { provide: getRepositoryToken(Address), useValue: repo },
      ],
    }).compile();
    service = module.get(AddressesService);
  });

  it('create guarda una dirección nueva', async () => {
    repo.findOneBy!.mockResolvedValue(null);
    await expect(service.create(datos as never)).resolves.toMatchObject(datos);
  });

  it('create rechaza una dirección repetida', async () => {
    repo.findOneBy!.mockResolvedValue({ id: 1, ...datos });
    await expect(service.create(datos as never)).rejects.toBeInstanceOf(
      ConflictException,
    );
  });

  it('findOrCreate reutiliza la dirección si ya existe', async () => {
    repo.findOneBy!.mockResolvedValue({ id: 4, ...datos });
    await expect(service.findOrCreate(datos as never)).resolves.toMatchObject({
      id: 4,
    });
    expect(repo.save).not.toHaveBeenCalled();
  });

  it('findOrCreate crea la dirección si no existe', async () => {
    repo.findOneBy!.mockResolvedValue(null);
    await service.findOrCreate(datos);
    expect(repo.save).toHaveBeenCalled();
  });

  it('findAll ordena por id', async () => {
    repo.find!.mockResolvedValue([]);
    await service.findAll();
    expect(repo.find).toHaveBeenCalledWith({ order: { id: 'ASC' } });
  });

  it('findOne, update y remove responden 404 si no existe', async () => {
    repo.findOneBy!.mockResolvedValue(null);
    repo.preload!.mockResolvedValue(undefined);
    await expect(service.findOne(1)).rejects.toBeInstanceOf(NotFoundException);
    await expect(service.update(1, {})).rejects.toBeInstanceOf(
      NotFoundException,
    );
    await expect(service.remove(1)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('update y remove operan sobre la dirección existente', async () => {
    repo.preload!.mockResolvedValue({ id: 1, ...datos, city: 'Gómez Palacio' });
    await expect(
      service.update(1, { city: 'Gómez Palacio' }),
    ).resolves.toMatchObject({ city: 'Gómez Palacio' });
    repo.findOneBy!.mockResolvedValue({ id: 1, ...datos });
    await service.remove(1);
    expect(repo.remove).toHaveBeenCalledWith(
      expect.objectContaining({ id: 1 }),
    );
  });
});
