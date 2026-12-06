import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ProductFavoritesService } from './product_favorites.service';
import { ProductFavorite } from './entities/product_favorite.entity';
import { User } from '../users/entities/user.entity';
import { Product } from '../products/entities/product.entity';
import {
  createMockRepository,
  MockRepository,
} from '../testing/mock-repository';

const customer = { sub: 7, role: 'customer', sid: 1 };

describe('ProductFavoritesService', () => {
  let service: ProductFavoritesService;
  let favorites: MockRepository;
  let users: MockRepository;
  let products: MockRepository;

  beforeEach(async () => {
    favorites = createMockRepository();
    users = createMockRepository();
    products = createMockRepository();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductFavoritesService,
        { provide: getRepositoryToken(ProductFavorite), useValue: favorites },
        { provide: getRepositoryToken(User), useValue: users },
        { provide: getRepositoryToken(Product), useValue: products },
      ],
    }).compile();

    service = module.get(ProductFavoritesService);
    users.findOneBy!.mockImplementation(({ id }: { id: number }) =>
      Promise.resolve({ id }),
    );
    products.findOneBy!.mockResolvedValue({ id: 2 });
    favorites.findOneBy!.mockResolvedValue(null);
  });

  it('crea el favorito a nombre del usuario del token', async () => {
    const favorite = await service.create(
      { userId: 99, productId: 2 },
      customer,
    );

    expect(favorite).toMatchObject({ userId: 7, productId: 2 });
  });

  it('lista solo los favoritos del cliente', async () => {
    favorites.find!.mockResolvedValue([]);

    await service.findAllFor(customer);

    expect(favorites.find).toHaveBeenCalledWith(
      expect.objectContaining({ where: { userId: 7 } }),
    );
  });

  it('no permite eliminar el favorito de otro cliente', async () => {
    favorites.findOne!.mockResolvedValue({ id: 4, userId: 50 });

    await expect(service.remove(4, customer)).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(favorites.remove).not.toHaveBeenCalled();
  });
});
