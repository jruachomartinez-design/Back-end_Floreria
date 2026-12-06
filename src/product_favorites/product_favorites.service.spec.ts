import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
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

  const admin = { sub: 1, role: 'admin', sid: 2 };

  it('el admin puede crear favoritos para otro usuario, pero debe indicar cuál', async () => {
    await expect(
      service.create({ userId: 9, productId: 2 }, admin),
    ).resolves.toMatchObject({ userId: 9 });
    await expect(
      service.create({ productId: 2 }, admin),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('valida usuario, producto y duplicados al crear', async () => {
    users.findOneBy!.mockResolvedValueOnce(null);
    await expect(
      service.create({ productId: 2 }, customer),
    ).rejects.toBeInstanceOf(NotFoundException);
    products.findOneBy!.mockResolvedValueOnce(null);
    await expect(
      service.create({ productId: 2 }, customer),
    ).rejects.toBeInstanceOf(NotFoundException);
    favorites.findOneBy!.mockResolvedValueOnce({ id: 1 });
    await expect(
      service.create({ productId: 2 }, customer),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('el admin ve todos los favoritos y puede consultarlos por usuario', async () => {
    favorites.find!.mockResolvedValue([]);
    await service.findAllFor(admin);
    expect(favorites.find!.mock.calls[0][0]).not.toHaveProperty('where');
    await service.findByUser(7);
    expect(favorites.find).toHaveBeenLastCalledWith(
      expect.objectContaining({ where: { userId: 7 } }),
    );
    users.findOneBy!.mockResolvedValueOnce(null);
    await expect(service.findByUser(8)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('update cambia el producto del favorito propio', async () => {
    favorites.findOne!.mockResolvedValue({ id: 4, userId: 7, productId: 2 });
    favorites.preload!.mockResolvedValue({ id: 4, userId: 7, productId: 3 });
    await expect(
      service.update(4, { productId: 3, userId: 50 }, customer),
    ).resolves.toMatchObject({
      userId: 7,
      productId: 3,
    });
    // El cliente no puede reasignar el favorito a otro usuario.
    expect(favorites.preload).toHaveBeenCalledWith({
      id: 4,
      userId: 7,
      productId: 3,
    });
  });

  it('update rechaza duplicados y referencias inexistentes', async () => {
    favorites.findOne!.mockResolvedValue({ id: 4, userId: 7, productId: 2 });
    favorites.findOneBy!.mockResolvedValueOnce({ id: 5 });
    await expect(
      service.update(4, { productId: 3 }, customer),
    ).rejects.toBeInstanceOf(ConflictException);

    users.findOneBy!.mockResolvedValueOnce(null);
    await expect(
      service.update(4, { userId: 9 }, admin),
    ).rejects.toBeInstanceOf(NotFoundException);

    products.findOneBy!.mockResolvedValueOnce(null);
    await expect(
      service.update(4, { productId: 8 }, admin),
    ).rejects.toBeInstanceOf(NotFoundException);

    favorites.preload!.mockResolvedValue(undefined);
    await expect(service.update(4, {}, admin)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('remove borra el favorito propio', async () => {
    favorites.findOne!.mockResolvedValue({ id: 4, userId: 7 });
    await service.remove(4, customer);
    expect(favorites.remove).toHaveBeenCalled();
  });
});
