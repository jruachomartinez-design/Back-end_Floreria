import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThan, Not, Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { User } from '../users/entities/user.entity';
import { CustomerAddress } from '../customer_addresses/entities/customer_address.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { AuthUser, isAdmin } from '../auth/current-user.decorator';

const VALID_ORDER_STATUSES = ['reserved', 'paid', 'fulfilled'] as const;
// Un cliente solo crea pedidos «apartados»: pasan a «pagado» únicamente cuando
// el servidor confirma el cobro con Stripe (POST /payments/confirm).
const CUSTOMER_ORDER_STATUSES = ['reserved'] as const;

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(CustomerAddress)
    private readonly customerAddressRepository: Repository<CustomerAddress>,
  ) {}

  async create(
    createOrderDto: CreateOrderDto,
    actor: AuthUser,
  ): Promise<Order> {
    const {
      userId: requestedUserId,
      customerAddressId,
      status,
      ...rest
    } = createOrderDto;

    // El cliente siempre crea pedidos a su nombre (id del token);
    // solo el administrador puede indicar otro usuario.
    const admin = isAdmin(actor);
    const userId = admin ? requestedUserId : actor.sub;
    if (!userId) {
      throw new BadRequestException('userId is required');
    }

    const allowedStatuses: readonly string[] = admin
      ? VALID_ORDER_STATUSES
      : CUSTOMER_ORDER_STATUSES;
    if (status && !allowedStatuses.includes(status)) {
      throw new BadRequestException(
        `Invalid status. Allowed values: ${allowedStatuses.join(', ')}`,
      );
    }

    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) {
      throw new NotFoundException(`User with id ${userId} not found`);
    }

    if (customerAddressId !== undefined && customerAddressId !== null) {
      const customerAddress = await this.customerAddressRepository.findOne({
        where: { id: customerAddressId },
        relations: { user: true },
      });
      if (!customerAddress) {
        throw new NotFoundException(
          `CustomerAddress with id ${customerAddressId} not found`,
        );
      }
      if (customerAddress.user?.id !== userId) {
        throw new BadRequestException(
          `CustomerAddress ${customerAddressId} does not belong to user ${userId}`,
        );
      }
    }

    const order = this.orderRepository.create({
      ...rest,
      status: status ?? 'reserved',
      userId,
      customerAddressId: customerAddressId ?? null,
    });

    return this.orderRepository.save(order);
  }

  async findAll(): Promise<Order[]> {
    return this.orderRepository.find({
      relations: {
        user: true,
        customer_address: true,
        order_items: { product: true },
      },
      order: { id: 'ASC' },
    });
  }

  findAllFor(actor: AuthUser): Promise<Order[]> {
    return isAdmin(actor) ? this.findAll() : this.findByUser(actor.sub);
  }

  /**
   * Notificaciones del panel (RF-ADMIN-10): cuántos pedidos faltan por atender
   * y cuáles son nuevos desde el último que el admin ya vio (`sinceId`).
   */
  async notifications(sinceId: number) {
    const [pendingCount, newOrders, latest] = await Promise.all([
      this.orderRepository.count({ where: { status: Not('fulfilled') } }),
      this.orderRepository.find({
        where: { id: MoreThan(sinceId) },
        relations: { user: true },
        order: { id: 'DESC' },
        take: 20,
      }),
      this.orderRepository.findOne({ where: {}, order: { id: 'DESC' } }),
    ]);
    return {
      pending_count: pendingCount,
      latest_id: latest?.id ?? 0,
      new_orders: newOrders.map((o) => ({
        id: o.id,
        status: o.status,
        created_at: o.createdAt,
        customer: [o.user?.first_name, o.user?.last_name]
          .filter(Boolean)
          .join(' '),
      })),
    };
  }

  async findByUser(userId: number): Promise<Order[]> {
    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) {
      throw new NotFoundException(`User with id ${userId} not found`);
    }

    return this.orderRepository.find({
      where: { userId },
      relations: {
        customer_address: true,
        order_items: { product: true },
      },
      order: { id: 'DESC' },
    });
  }

  /** Si se indica `actor` y no es admin, solo devuelve pedidos propios. */
  async findOne(id: number, actor?: AuthUser): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: {
        user: true,
        customer_address: true,
        order_items: { product: true },
      },
    });
    // Se responde 404 (no 403) para no revelar qué ids existen.
    if (!order || (actor && !isAdmin(actor) && order.userId !== actor.sub)) {
      throw new NotFoundException(`Order with id ${id} not found`);
    }
    return order;
  }

  async update(id: number, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const existing = await this.findOne(id);
    const { userId, customerAddressId, status, ...rest } = updateOrderDto;

    if (
      status !== undefined &&
      !VALID_ORDER_STATUSES.includes(
        status as (typeof VALID_ORDER_STATUSES)[number],
      )
    ) {
      throw new BadRequestException(
        `Invalid status. Allowed values: ${VALID_ORDER_STATUSES.join(', ')}`,
      );
    }

    const targetUserId = userId ?? existing.userId;

    if (userId !== undefined) {
      const user = await this.userRepository.findOneBy({ id: userId });
      if (!user) {
        throw new NotFoundException(`User with id ${userId} not found`);
      }
    }

    if (customerAddressId !== undefined && customerAddressId !== null) {
      const customerAddress = await this.customerAddressRepository.findOne({
        where: { id: customerAddressId },
        relations: { user: true },
      });
      if (!customerAddress) {
        throw new NotFoundException(
          `CustomerAddress with id ${customerAddressId} not found`,
        );
      }
      if (customerAddress.user?.id !== targetUserId) {
        throw new BadRequestException(
          `CustomerAddress ${customerAddressId} does not belong to user ${targetUserId}`,
        );
      }
    }

    const order = await this.orderRepository.preload({
      id,
      ...rest,
      ...(status !== undefined && { status }),
      ...(userId !== undefined && { userId }),
      ...(customerAddressId !== undefined && { customerAddressId }),
    });

    if (!order) {
      throw new NotFoundException(`Order with id ${id} not found`);
    }

    return this.orderRepository.save(order);
  }

  async remove(id: number): Promise<void> {
    const order = await this.findOne(id);
    await this.orderRepository.remove(order);
  }
}
