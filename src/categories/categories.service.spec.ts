import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CategoriesService } from './categories.service';
import { Category } from './entities/category.entity';
import {
  createMockRepository,
  MockRepository,
} from '../testing/mock-repository';

describe('CategoriesService', () => {
  let service: CategoriesService;
  let categories: MockRepository;

  beforeEach(async () => {
    categories = createMockRepository();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CategoriesService,
        {
          provide: getRepositoryToken(Category),
          useValue: categories,
        },
      ],
    }).compile();

    service = module.get<CategoriesService>(CategoriesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('responde 409 al borrar una categoría con productos asignados', async () => {
    categories.findOneBy!.mockResolvedValue({ id: 1, name: 'Ramos' });
    categories.remove!.mockRejectedValue({ driverError: { code: '23001' } });

    await expect(service.remove(1)).rejects.toBeInstanceOf(ConflictException);
  });

  it('create guarda una categoría y rechaza nombres repetidos', async () => {
    categories.findOneBy!.mockResolvedValueOnce(null);
    await expect(
      service.create({ name: 'Ramos' } as never),
    ).resolves.toMatchObject({ name: 'Ramos' });
    categories.findOneBy!.mockResolvedValueOnce({ id: 1, name: 'Ramos' });
    await expect(
      service.create({ name: 'Ramos' } as never),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('findAll ordena por id y findOne responde 404 si no existe', async () => {
    categories.find!.mockResolvedValue([]);
    await service.findAll();
    expect(categories.find).toHaveBeenCalledWith({ order: { id: 'ASC' } });
    categories.findOneBy!.mockResolvedValue(null);
    await expect(service.findOne(3)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('update renombra si el nombre está libre', async () => {
    categories.findOne!.mockResolvedValue(null);
    categories.preload!.mockResolvedValue({ id: 1, name: 'Arreglos' });
    await expect(
      service.update(1, { name: 'Arreglos' }),
    ).resolves.toMatchObject({ name: 'Arreglos' });
  });

  it('update rechaza un nombre usado por otra categoría o una categoría inexistente', async () => {
    categories.findOne!.mockResolvedValueOnce({ id: 2, name: 'Arreglos' });
    await expect(
      service.update(1, { name: 'Arreglos' }),
    ).rejects.toBeInstanceOf(ConflictException);
    categories.preload!.mockResolvedValue(undefined);
    await expect(service.update(1, {})).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('remove borra la categoría vacía y propaga otros errores', async () => {
    categories.findOneBy!.mockResolvedValue({ id: 1, name: 'Ramos' });
    await service.remove(1);
    expect(categories.remove).toHaveBeenCalled();
    categories.remove!.mockRejectedValue(new Error('caída'));
    await expect(service.remove(1)).rejects.toThrow('caída');
  });
});
