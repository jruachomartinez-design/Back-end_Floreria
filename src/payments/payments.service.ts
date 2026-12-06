import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import Stripe from 'stripe';
import { Repository } from 'typeorm';
import { AuthUser } from '../auth/current-user.decorator';
import { Order } from '../orders/entities/order.entity';
import { ConfirmPaymentDto, CreatePaymentIntentDto } from './dto/payment.dto';
import {
  DeliveryType,
  HOME_DELIVERY_FEE_MXN,
  STRIPE_CLIENT,
} from './payments.constants';

/**
 * Pago con tarjeta mediante Stripe en modo de prueba (RF-USER-16).
 *
 * El monto lo calcula siempre el servidor a partir de los renglones del
 * pedido (cuyo precio también fija el servidor) más el envío. El pedido solo
 * pasa a «pagado» cuando el servidor confirma con Stripe que el cobro se hizo.
 */
@Injectable()
export class PaymentsService {
  constructor(
    @Inject(STRIPE_CLIENT) private readonly stripe: Stripe | null,
    @InjectRepository(Order) private readonly orders: Repository<Order>,
  ) {}

  /** Crea (o recupera) el PaymentIntent del pedido y devuelve su client_secret. */
  async createIntent(dto: CreatePaymentIntentDto, actor: AuthUser) {
    const stripe = this.client();
    const order = await this.loadOwnOrder(dto.orderId, actor);
    if (order.status !== 'reserved') {
      throw new ConflictException('The order is already paid');
    }
    const amount = this.amountInCents(order, dto.delivery_type);

    const intent = await stripe.paymentIntents.create(
      {
        amount,
        currency: 'mxn',
        // Métodos activos en el dashboard que no salen del sitio (tarjeta, Link).
        automatic_payment_methods: { enabled: true, allow_redirects: 'never' },
        description: `Pedido #${order.id} – Florería Zantedeschia`,
        metadata: {
          order_id: String(order.id),
          user_id: String(actor.sub),
          delivery_type: dto.delivery_type,
        },
      },
      // Reintentar el pago del mismo pedido reutiliza el mismo PaymentIntent.
      { idempotencyKey: `order-${order.id}-${amount}-${dto.delivery_type}` },
    );

    return { client_secret: intent.client_secret, amount, currency: 'mxn' };
  }

  /** Verifica el cobro con Stripe y marca el pedido como pagado. */
  async confirm(dto: ConfirmPaymentDto, actor: AuthUser) {
    const stripe = this.client();
    let intent: Stripe.PaymentIntent;
    try {
      intent = await stripe.paymentIntents.retrieve(dto.payment_intent_id);
    } catch {
      throw new NotFoundException('Payment not found');
    }
    if (intent.metadata?.user_id !== String(actor.sub)) {
      throw new NotFoundException('Payment not found');
    }

    const order = await this.loadOwnOrder(
      Number(intent.metadata.order_id),
      actor,
    );
    if (intent.status !== 'succeeded') {
      throw new BadRequestException(
        `The payment was not completed (status: ${intent.status})`,
      );
    }
    const expected = this.amountInCents(
      order,
      intent.metadata.delivery_type as DeliveryType,
    );
    if (intent.currency !== 'mxn' || intent.amount_received !== expected) {
      throw new ConflictException('The paid amount does not match the order');
    }

    if (order.status === 'reserved') {
      await this.orders.update(order.id, { status: 'paid' });
    }
    return { order_id: order.id, status: 'paid', amount: expected };
  }

  private client(): Stripe {
    if (!this.stripe) {
      throw new ServiceUnavailableException('Card payments are not configured');
    }
    return this.stripe;
  }

  /** Solo el dueño del pedido puede pagarlo; un pedido ajeno responde 404. */
  private async loadOwnOrder(id: number, actor: AuthUser): Promise<Order> {
    const order = await this.orders.findOne({
      where: { id },
      relations: { order_items: true },
    });
    if (!order || order.userId !== actor.sub) {
      throw new NotFoundException(`Order with id ${id} not found`);
    }
    if (!order.order_items?.length) {
      throw new BadRequestException('The order has no items');
    }
    return order;
  }

  private amountInCents(order: Order, deliveryType: DeliveryType): number {
    const items = order.order_items.reduce(
      (sum, item) =>
        sum + Math.round(Number(item.unit_price) * 100) * item.quantity,
      0,
    );
    const shipping =
      deliveryType === 'domicilio' ? HOME_DELIVERY_FEE_MXN * 100 : 0;
    return items + shipping;
  }
}
