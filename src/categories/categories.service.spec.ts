import { ConflictException } from '@nestjs/common';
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
});
