import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ProductsService } from './products.service';
import { Product } from './entities/product.entity';
import { Category } from '../categories/entities/category.entity';
import {
  createMockRepository,
  MockRepository,
} from '../testing/mock-repository';

/** Query builder simulado que registra los filtros aplicados. */
function crearQueryBuilder(resultado: unknown[] = []) {
  const qb = {
    leftJoinAndSelect: jest.fn().mockReturnThis(),
    andWhere: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockReturnThis(),
    getMany: jest.fn().mockResolvedValue(resultado),
  };
  return qb;
}

describe('ProductsService', () => {
  let service: ProductsService;
  let productos: MockRepository<Product>;
  let categorias: MockRepository<Category>;

  const producto = (extra: Partial<Product> = {}) =>
    ({
      id: 1,
      name: 'Ramo',
      price: '499.00',
      stock: 5,
      is_active: true,
      ...extra,
    }) as Product;

  beforeEach(async () => {
    productos = createMockRepository<Product>();
    categorias = createMockRepository<Category>();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        { provide: getRepositoryToken(Product), useValue: productos },
        { provide: getRepositoryToken(Category), useValue: categorias },
      ],
    }).compile();
    service = module.get(ProductsService);
  });

  describe('create', () => {
    it('guarda el precio con dos decimales y activo por defecto', async () => {
      categorias.findOneBy!.mockResolvedValue({ id: 3 });
      productos.save!.mockResolvedValue({ id: 10 });
      productos.findOne!.mockResolvedValue(producto({ id: 10 }));

      await service.create({
        name: 'Ramo',
        categoryId: 3,
        price: 499,
        stock: 5,
      });

      expect(productos.create).toHaveBeenCalledWith(
        expect.objectContaining({
          price: '499.00',
          is_active: true,
          description: null,
          image_url: null,
          categoryId: 3,
        }),
      );
    });

    it('rechaza una categoría que no existe', async () => {
      categorias.findOneBy!.mockResolvedValue(null);
      await expect(
        service.create({
          name: 'X',
          categoryId: 99,
          price: 1,
          stock: 1,
        }),
      ).rejects.toBeInstanceOf(NotFoundException);
      expect(productos.save).not.toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('por defecto solo devuelve productos activos ordenados por id', async () => {
      const qb = crearQueryBuilder([producto()]);
      productos.createQueryBuilder!.mockReturnValue(qb);

      const lista = await service.findAll({});

      expect(lista).toHaveLength(1);
      expect(qb.andWhere).toHaveBeenCalledWith(
        'product.is_active = :isActive',
        { isActive: true },
      );
      expect(qb.orderBy).toHaveBeenCalledWith('product.id', 'ASC');
    });

    it('aplica búsqueda, categoría, rango de precio y existencia', async () => {
      const qb = crearQueryBuilder();
      productos.createQueryBuilder!.mockReturnValue(qb);

      await service.findAll({
        search: ' rosa ',
        categoryId: 2,
        minPrice: 100,
        maxPrice: 500,
        inStock: true,
        includeInactive: true,
        sortBy: 'price',
        order: 'DESC',
      } as never);

      const condiciones = qb.andWhere.mock.calls.map((c) => c[0] as string);
      expect(condiciones).not.toContain('product.is_active = :isActive');
      expect(qb.andWhere).toHaveBeenCalledWith(
        expect.stringContaining('ILIKE'),
        { search: '%rosa%' },
      );
      expect(condiciones).toEqual(
        expect.arrayContaining([
          'product.categoryId = :categoryId',
          'product.price >= :minPrice',
          'product.price <= :maxPrice',
          'product.stock > 0',
        ]),
      );
      expect(qb.orderBy).toHaveBeenCalledWith('product.price', 'DESC');
    });

    it('filtra agotados con inStock=false', async () => {
      const qb = crearQueryBuilder();
      productos.createQueryBuilder!.mockReturnValue(qb);
      await service.findAll({ inStock: false });
      expect(qb.andWhere).toHaveBeenCalledWith('product.stock = 0');
    });

    it('escapa los comodines de LIKE en la búsqueda (defecto #76)', async () => {
      const qb = crearQueryBuilder();
      productos.createQueryBuilder!.mockReturnValue(qb);
      await service.findAll({ search: '50%_off' });
      expect(qb.andWhere).toHaveBeenCalledWith(expect.any(String), {
        search: '%50\\%\\_off%',
      });
    });

    it('rechaza un precio mínimo mayor al máximo', async () => {
      await expect(
        service.findAll({ minPrice: 500, maxPrice: 100 }),
      ).rejects.toBeInstanceOf(BadRequestException);
    });
  });

  describe('findOne', () => {
    it('busca solo activos salvo que se pida incluir inactivos', async () => {
      productos.findOne!.mockResolvedValue(producto());
      await service.findOne(1);
      expect(productos.findOne).toHaveBeenCalledWith(
        expect.objectContaining({ where: { id: 1, is_active: true } }),
      );
      await service.findOne(1, true);
      expect(productos.findOne).toHaveBeenLastCalledWith(
        expect.objectContaining({ where: { id: 1 } }),
      );
    });

    it('responde 404 si no existe', async () => {
      productos.findOne!.mockResolvedValue(null);
      await expect(service.findOne(7)).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  describe('update', () => {
    it('actualiza precio, stock, imagen y categoría', async () => {
      categorias.findOneBy!.mockResolvedValue({ id: 2 });
      productos.preload!.mockResolvedValue(producto());
      productos.findOne!.mockResolvedValue(producto({ price: '350.50' }));

      const r = await service.update(1, {
        price: 350.5,
        stock: 3,
        categoryId: 2,
        image_url: 'x.jpg',
      });

      expect(productos.preload).toHaveBeenCalledWith(
        expect.objectContaining({
          id: 1,
          price: '350.50',
          stock: 3,
          categoryId: 2,
          image_url: 'x.jpg',
        }),
      );
      expect(r.price).toBe('350.50');
    });

    it('rechaza una categoría inexistente', async () => {
      categorias.findOneBy!.mockResolvedValue(null);
      await expect(service.update(1, { categoryId: 9 })).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });

    it('responde 404 si el producto no existe', async () => {
      productos.preload!.mockResolvedValue(undefined);
      await expect(service.update(1, { name: 'Y' })).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  describe('updateAvailability', () => {
    it('exige is_active o stock', async () => {
      await expect(service.updateAvailability(1, {})).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });

    it('cambia stock y estado', async () => {
      const p = producto({ is_active: false });
      productos.findOne!.mockResolvedValue(p);
      await service.updateAvailability(1, { stock: 0, is_active: true });
      expect(productos.save).toHaveBeenCalledWith(
        expect.objectContaining({ stock: 0, is_active: true }),
      );
    });
  });

  describe('softRemove', () => {
    it('marca el producto como inactivo sin borrarlo', async () => {
      productos.findOne!.mockResolvedValue(producto());
      await service.softRemove(1);
      expect(productos.save).toHaveBeenCalledWith(
        expect.objectContaining({ is_active: false }),
      );
      expect(productos.remove).not.toHaveBeenCalled();
    });

    it('no hace nada si ya estaba eliminado', async () => {
      productos.findOne!.mockResolvedValue(producto({ is_active: false }));
      await service.softRemove(1);
      expect(productos.save).not.toHaveBeenCalled();
    });
  });
});
