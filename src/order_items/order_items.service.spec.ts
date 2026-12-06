import { NotFoundException } from '@nestjs/common';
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
});
