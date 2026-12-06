import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { OrdersService } from './orders.service';
import { Order } from './entities/order.entity';
import { User } from '../users/entities/user.entity';
import { CustomerAddress } from '../customer_addresses/entities/customer_address.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import {
  createMockRepository,
  MockRepository,
} from '../testing/mock-repository';

const customer = { sub: 7, role: 'customer', sid: 1 };
const admin = { sub: 1, role: 'admin', sid: 2 };

const baseDto = (): CreateOrderDto => ({
  order_date: new Date('2026-12-10T12:00:00Z'),
  status: 'reserved',
  delivery_street: 'Av. Siempre Viva',
  delivery_number: '742',
  delivery_neighborhood: 'Centro',
  delivery_city: 'Aguascalientes',
  customerAddressId: 3,
});

describe('OrdersService', () => {
  let service: OrdersService;
  let orders: MockRepository;
  let users: MockRepository;
  let customerAddresses: MockRepository;

  beforeEach(async () => {
    orders = createMockRepository();
    users = createMockRepository();
    customerAddresses = createMockRepository();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        { provide: getRepositoryToken(Order), useValue: orders },
        { provide: getRepositoryToken(User), useValue: users },
        {
          provide: getRepositoryToken(CustomerAddress),
          useValue: customerAddresses,
        },
      ],
    }).compile();

    service = module.get(OrdersService);
    users.findOneBy!.mockImplementation(({ id }: { id: number }) =>
      Promise.resolve({ id }),
    );
    customerAddresses.findOne!.mockResolvedValue({ id: 3, user: { id: 7 } });
  });

  describe('create', () => {
    it('usa el id del token e ignora el userId enviado por un cliente', async () => {
      const order = await service.create(
        { ...baseDto(), userId: 99 },
        customer,
      );

      expect(order.userId).toBe(7);
      expect(users.findOneBy).toHaveBeenCalledWith({ id: 7 });
    });

    it('permite al admin crear un pedido para otro usuario', async () => {
      customerAddresses.findOne!.mockResolvedValue({ id: 3, user: { id: 99 } });

      const order = await service.create({ ...baseDto(), userId: 99 }, admin);

      expect(order.userId).toBe(99);
    });

    it('impide que un cliente marque su pedido como entregado', async () => {
      await expect(
        service.create({ ...baseDto(), status: 'fulfilled' }, customer),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it('rechaza una dirección que pertenece a otro usuario', async () => {
      customerAddresses.findOne!.mockResolvedValue({ id: 3, user: { id: 50 } });

      await expect(service.create(baseDto(), customer)).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });
  });

  describe('findAllFor', () => {
    it('devuelve solo los pedidos del cliente', async () => {
      orders.find!.mockResolvedValue([]);

      await service.findAllFor(customer);

      expect(orders.find).toHaveBeenCalledWith(
        expect.objectContaining({ where: { userId: 7 } }),
      );
    });

    it('devuelve todos los pedidos al admin', async () => {
      orders.find!.mockResolvedValue([]);

      await service.findAllFor(admin);

      const [options] = orders.find!.mock.calls[0] as [{ where?: unknown }];
      expect(options.where).toBeUndefined();
    });
  });

  describe('findOne', () => {
    it('responde 404 si el pedido es de otro cliente', async () => {
      orders.findOne!.mockResolvedValue({ id: 5, userId: 50 });

      await expect(service.findOne(5, customer)).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });

    it('devuelve el pedido propio', async () => {
      orders.findOne!.mockResolvedValue({ id: 5, userId: 7 });

      await expect(service.findOne(5, customer)).resolves.toMatchObject({
        id: 5,
      });
    });

    it('el admin puede ver cualquier pedido', async () => {
      orders.findOne!.mockResolvedValue({ id: 5, userId: 50 });

      await expect(service.findOne(5, admin)).resolves.toMatchObject({ id: 5 });
    });
  });

  describe('consultas', () => {
    it('el admin ve todos los pedidos y el cliente solo los suyos', async () => {
      orders.find!.mockResolvedValue([]);
      await service.findAllFor(admin);
      expect(orders.find).toHaveBeenNthCalledWith(
        1,
        expect.not.objectContaining({ where: expect.anything() }),
      );
      await service.findAllFor(customer);
      expect(orders.find).toHaveBeenNthCalledWith(
        2,
        expect.objectContaining({ where: { userId: 7 } }),
      );
    });

    it('findByUser responde 404 si el usuario no existe', async () => {
      users.findOneBy!.mockResolvedValueOnce(null);
      await expect(service.findByUser(8)).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });

    it('findOne oculta los pedidos ajenos con 404', async () => {
      orders.findOne!.mockResolvedValue({ id: 5, userId: 50 });
      await expect(service.findOne(5, customer)).rejects.toBeInstanceOf(
        NotFoundException,
      );
      await expect(service.findOne(5, admin)).resolves.toMatchObject({ id: 5 });
    });
  });

  it('notifications cuenta pendientes y lista pedidos nuevos (RF-ADMIN-10)', async () => {
    orders.count!.mockResolvedValue(3);
    orders.find!.mockResolvedValue([
      {
        id: 12,
        status: 'reserved',
        createdAt: new Date(),
        user: { first_name: 'Ana', last_name: 'López' },
      },
    ]);
    orders.findOne!.mockResolvedValue({ id: 12 });

    const r = await service.notifications(10);

    expect(r).toMatchObject({
      pending_count: 3,
      latest_id: 12,
      new_orders: [{ id: 12, customer: 'Ana López' }],
    });
  });

  it('notifications sin pedidos devuelve latest_id 0', async () => {
    orders.count!.mockResolvedValue(0);
    orders.find!.mockResolvedValue([]);
    orders.findOne!.mockResolvedValue(null);
    await expect(service.notifications(0)).resolves.toMatchObject({
      latest_id: 0,
      new_orders: [],
    });
  });

  describe('update', () => {
    beforeEach(() => {
      orders.findOne!.mockResolvedValue({ id: 5, userId: 7 });
    });

    it('el admin cambia el estado del pedido', async () => {
      orders.preload!.mockResolvedValue({ id: 5, status: 'fulfilled' });
      await expect(
        service.update(5, { status: 'fulfilled' }),
      ).resolves.toMatchObject({ status: 'fulfilled' });
    });

    it('rechaza estados que no existen', async () => {
      await expect(
        service.update(5, { status: 'cancelado' }),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it('valida el usuario y que la dirección le pertenezca', async () => {
      users.findOneBy!.mockResolvedValueOnce(null);
      await expect(service.update(5, { userId: 9 })).rejects.toBeInstanceOf(
        NotFoundException,
      );

      customerAddresses.findOne!.mockResolvedValueOnce(null);
      await expect(
        service.update(5, { customerAddressId: 4 }),
      ).rejects.toBeInstanceOf(NotFoundException);

      customerAddresses.findOne!.mockResolvedValueOnce({
        id: 4,
        user: { id: 50 },
      });
      await expect(
        service.update(5, { customerAddressId: 4 }),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it('responde 404 si el pedido desaparece al guardar', async () => {
      orders.preload!.mockResolvedValue(undefined);
      await expect(service.update(5, {})).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  it('remove elimina el pedido existente', async () => {
    orders.findOne!.mockResolvedValue({ id: 5, userId: 7 });
    await service.remove(5);
    expect(orders.remove).toHaveBeenCalled();
  });
});
