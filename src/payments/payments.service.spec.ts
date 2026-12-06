import {
  BadRequestException,
  ConflictException,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { PaymentsService } from './payments.service';

const cliente = { sub: 7, role: 'customer', sid: 1 };

describe('PaymentsService', () => {
  let order: Record<string, unknown>;
  let orders: { findOne: jest.Mock; update: jest.Mock };
  let stripe: {
    paymentIntents: { create: jest.Mock; retrieve: jest.Mock };
  };
  let service: PaymentsService;

  beforeEach(() => {
    order = {
      id: 5,
      userId: 7,
      status: 'reserved',
      order_items: [
        { quantity: 2, unit_price: '499.00' },
        { quantity: 1, unit_price: '150.50' },
      ],
    };
    orders = {
      findOne: jest.fn().mockImplementation(() => Promise.resolve(order)),
      update: jest.fn().mockResolvedValue(undefined),
    };
    stripe = {
      paymentIntents: {
        create: jest.fn().mockResolvedValue({ client_secret: 'pi_1_secret_x' }),
        retrieve: jest.fn(),
      },
    };
    service = new PaymentsService(stripe as never, orders as never);
  });

  describe('crear el cobro', () => {
    it('calcula el monto en el servidor (productos + envío) en centavos', async () => {
      const res = await service.createIntent(
        { orderId: 5, delivery_type: 'domicilio' },
        cliente,
      );

      // 2 × 499.00 + 150.50 + 120 de envío = 1268.50 MXN
      expect(res).toEqual({
        client_secret: 'pi_1_secret_x',
        amount: 126850,
        currency: 'mxn',
      });
      const [params, options] = stripe.paymentIntents.create.mock.calls[0] as [
        Record<string, unknown>,
        Record<string, unknown>,
      ];
      expect(params).toMatchObject({
        amount: 126850,
        currency: 'mxn',
        automatic_payment_methods: { enabled: true, allow_redirects: 'never' },
        metadata: { order_id: '5', user_id: '7', delivery_type: 'domicilio' },
      });
      expect(options.idempotencyKey).toBe('order-5-126850-domicilio');
    });

    it('recoger en el atelier no cobra envío', async () => {
      const res = await service.createIntent(
        { orderId: 5, delivery_type: 'recoger' },
        cliente,
      );
      expect(res.amount).toBe(114850);
    });

    it('no permite pagar un pedido ajeno', async () => {
      order.userId = 99;
      await expect(
        service.createIntent({ orderId: 5, delivery_type: 'recoger' }, cliente),
      ).rejects.toBeInstanceOf(NotFoundException);
      expect(stripe.paymentIntents.create).not.toHaveBeenCalled();
    });

    it('no cobra dos veces un pedido ya pagado', async () => {
      order.status = 'paid';
      await expect(
        service.createIntent({ orderId: 5, delivery_type: 'recoger' }, cliente),
      ).rejects.toBeInstanceOf(ConflictException);
    });

    it('responde 503 si Stripe no está configurado', async () => {
      const sinStripe = new PaymentsService(null, orders as never);
      await expect(
        sinStripe.createIntent(
          { orderId: 5, delivery_type: 'recoger' },
          cliente,
        ),
      ).rejects.toBeInstanceOf(ServiceUnavailableException);
    });
  });

  describe('confirmar el pago', () => {
    const intent = (cambios: Record<string, unknown> = {}) => ({
      status: 'succeeded',
      currency: 'mxn',
      amount_received: 126850,
      metadata: { order_id: '5', user_id: '7', delivery_type: 'domicilio' },
      ...cambios,
    });

    it('marca el pedido como pagado cuando Stripe confirma el cobro', async () => {
      stripe.paymentIntents.retrieve.mockResolvedValue(intent());

      const res = await service.confirm({ payment_intent_id: 'pi_1' }, cliente);

      expect(res).toEqual({ order_id: 5, status: 'paid', amount: 126850 });
      expect(orders.update).toHaveBeenCalledWith(5, { status: 'paid' });
    });

    it('no lo marca si el pago no se completó', async () => {
      stripe.paymentIntents.retrieve.mockResolvedValue(
        intent({ status: 'requires_payment_method' }),
      );
      await expect(
        service.confirm({ payment_intent_id: 'pi_1' }, cliente),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(orders.update).not.toHaveBeenCalled();
    });

    it('rechaza si el monto cobrado no coincide con el pedido', async () => {
      stripe.paymentIntents.retrieve.mockResolvedValue(
        intent({ amount_received: 100 }),
      );
      await expect(
        service.confirm({ payment_intent_id: 'pi_1' }, cliente),
      ).rejects.toBeInstanceOf(ConflictException);
      expect(orders.update).not.toHaveBeenCalled();
    });

    it('no permite usar el pago de otro usuario', async () => {
      stripe.paymentIntents.retrieve.mockResolvedValue(
        intent({ metadata: { order_id: '5', user_id: '99' } }),
      );
      await expect(
        service.confirm({ payment_intent_id: 'pi_1' }, cliente),
      ).rejects.toBeInstanceOf(NotFoundException);
    });
  });
});
