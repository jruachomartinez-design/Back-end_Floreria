import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { OrderItemsService } from './order_items.service';
import { OrderItem } from './entities/order_item.entity';
import { Order } from '../orders/entities/order.entity';
import { Product } from '../products/entities/product.entity';
import {
  createMockRepository,
  MockRepository,
} from '../testing/mock-repository';

const customer = { sub: 7, role: 'customer', sid: 1 };
const admin = { sub: 1, role: 'admin', sid: 2 };

describe('OrderItemsService', () => {
  let service: OrderItemsService;
  let orderItems: MockRepository;
  let manager: {
    findOneBy: jest.Mock;
    save: jest.Mock;
    create: jest.Mock;
  };
  let order: { id: number; userId: number };
  let product: {
    id: number;
    name: string;
    price: string;
    stock: number;
    is_active: boolean;
  };

  beforeEach(async () => {
    orderItems = createMockRepository();
    order = { id: 10, userId: 7 };
    product = {
      id: 2,
      name: 'Ramo',
      price: '450.00',
      stock: 5,
      is_active: true,
    };

    manager = {
      findOneBy: jest.fn((entity: unknown) => {
        if (entity === Order) return Promise.resolve(order);
        if (entity === Product) return Promise.resolve(product);
        return Promise.resolve(null); // OrderItem duplicado
      }),
      save: jest.fn((_entity: unknown, value: unknown) =>
        Promise.resolve(value),
      ),
      create: jest.fn((_entity: unknown, value: unknown) => value),
    };

    const dataSource = {
      transaction: jest.fn((cb: (m: typeof manager) => unknown) => cb(manager)),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrderItemsService,
        { provide: getRepositoryToken(OrderItem), useValue: orderItems },
        { provide: DataSource, useValue: dataSource },
      ],
    }).compile();

    service = module.get(OrderItemsService);
  });

  describe('create', () => {
    it('usa el precio del producto aunque el cliente envíe otro', async () => {
      const item = await service.create(
        { orderId: 10, productId: 2, quantity: 1, unit_price: 0 },
        customer,
      );

      expect(item.unit_price).toBe('450.00');
    });

    it('descuenta el stock del producto', async () => {
      await service.create(
        { orderId: 10, productId: 2, quantity: 2 },
        customer,
      );

      expect(product.stock).toBe(3);
    });

    it('impide agregar artículos al pedido de otro cliente', async () => {
      order.userId = 50;

      await expect(
        service.create({ orderId: 10, productId: 2, quantity: 1 }, customer),
      ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('permite al admin fijar un precio distinto', async () => {
      const item = await service.create(
        { orderId: 10, productId: 2, quantity: 1, unit_price: 399.5 },
        admin,
      );

      expect(item.unit_price).toBe('399.50');
    });
  });

  describe('findOne', () => {
    it('responde 404 si el artículo pertenece al pedido de otro cliente', async () => {
      orderItems.findOne!.mockResolvedValue({ id: 1, order: { userId: 50 } });

      await expect(service.findOne(1, customer)).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  describe('validaciones de create', () => {
    it('rechaza cantidad cero o precio negativo', async () => {
      await expect(
        service.create({ orderId: 10, productId: 2, quantity: 0 }, customer),
      ).rejects.toBeInstanceOf(BadRequestException);
      await expect(
        service.create(
          { orderId: 10, productId: 2, quantity: 1, unit_price: -1 },
          admin,
        ),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it('rechaza un producto inexistente o eliminado', async () => {
      manager.findOneBy.mockImplementation((entity: unknown) =>
        Promise.resolve(entity === Order ? order : null),
      );
      await expect(
        service.create({ orderId: 10, productId: 2, quantity: 1 }, customer),
      ).rejects.toBeInstanceOf(NotFoundException);

      product.is_active = false;
      manager.findOneBy.mockImplementation((entity: unknown) =>
        Promise.resolve(
          entity === Order ? order : entity === Product ? product : null,
        ),
      );
      await expect(
        service.create({ orderId: 10, productId: 2, quantity: 1 }, customer),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it('no repite un producto en el mismo pedido', async () => {
      manager.findOneBy.mockResolvedValue({ id: 1, userId: 7, ...product });
      await expect(
        service.create({ orderId: 10, productId: 2, quantity: 1 }, customer),
      ).rejects.toBeInstanceOf(ConflictException);
    });

    it('no vende más de lo que hay en stock', async () => {
      await expect(
        service.create({ orderId: 10, productId: 2, quantity: 6 }, customer),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(product.stock).toBe(5);
    });
  });

  describe('consultas', () => {
    it('el admin ve todos los artículos y el cliente solo los suyos', async () => {
      orderItems.find!.mockResolvedValue([]);
      await service.findAllFor(admin);
      expect(orderItems.find!.mock.calls[0][0]).not.toHaveProperty('where');
      await service.findAllFor(customer);
      expect(orderItems.find!.mock.calls[1][0]).toMatchObject({
        where: { order: { userId: 7 } },
      });
    });

    it('findByOrder filtra por pedido', async () => {
      orderItems.find!.mockResolvedValue([]);
      await service.findByOrder(10);
      expect(orderItems.find).toHaveBeenCalledWith(
        expect.objectContaining({ where: { orderId: 10 } }),
      );
    });

    it('findOne devuelve el artículo propio y 404 si no existe', async () => {
      orderItems.findOne!.mockResolvedValueOnce({
        id: 1,
        order: { userId: 7 },
      });
      await expect(service.findOne(1, customer)).resolves.toMatchObject({
        id: 1,
      });
      orderItems.findOne!.mockResolvedValueOnce(null);
      await expect(service.findOne(1)).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  describe('update', () => {
    const item = () => ({
      id: 1,
      productId: 2,
      quantity: 2,
      unit_price: '450.00',
    });

    it('ajusta el stock según la diferencia de cantidad', async () => {
      manager.findOneBy.mockImplementation((entity: unknown) =>
        Promise.resolve(entity === OrderItem ? item() : product),
      );
      const r = await service.update(1, { quantity: 4, unit_price: 400 });
      expect(product.stock).toBe(3);
      expect(r).toMatchObject({ quantity: 4, unit_price: '400.00' });

      await service.update(1, { quantity: 1 });
      expect(product.stock).toBe(4);
    });

    it('rechaza aumentar más allá del stock', async () => {
      manager.findOneBy.mockImplementation((entity: unknown) =>
        Promise.resolve(entity === OrderItem ? item() : product),
      );
      await expect(service.update(1, { quantity: 20 })).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });

    it('valida datos y existencia', async () => {
      await expect(service.update(1, { quantity: 0 })).rejects.toBeInstanceOf(
        BadRequestException,
      );
      await expect(
        service.update(1, { unit_price: -5 }),
      ).rejects.toBeInstanceOf(BadRequestException);
      manager.findOneBy.mockResolvedValue(null);
      await expect(service.update(1, { quantity: 1 })).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  describe('remove', () => {
    it('devuelve las piezas al stock', async () => {
      const remove = jest.fn();
      Object.assign(manager, { remove });
      manager.findOneBy.mockImplementation((entity: unknown) =>
        Promise.resolve(
          entity === OrderItem ? { id: 1, productId: 2, quantity: 3 } : product,
        ),
      );
      await service.remove(1);
      expect(product.stock).toBe(8);
      expect(remove).toHaveBeenCalled();
    });

    it('responde 404 si el artículo no existe', async () => {
      manager.findOneBy.mockResolvedValue(null);
      await expect(service.remove(1)).rejects.toBeInstanceOf(NotFoundException);
    });
  });
});
