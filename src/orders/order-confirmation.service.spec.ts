import { BadRequestException } from '@nestjs/common';
import { OrderConfirmationService } from './order-confirmation.service';
import { Order } from './entities/order.entity';

describe('OrderConfirmationService', () => {
  let mail: { send: jest.Mock };
  let service: OrderConfirmationService;

  const order = (items: unknown[]) =>
    ({
      id: 42,
      status: 'paid',
      order_date: '2026-12-24',
      delivery_street: 'Av. Juárez',
      delivery_number: '100',
      delivery_neighborhood: 'Centro',
      delivery_city: 'Torreón',
      user: { first_name: 'Ana', email: 'ana@example.com' },
      order_items: items,
    }) as unknown as Order;

  beforeEach(() => {
    mail = { send: jest.fn().mockResolvedValue(undefined) };
    service = new OrderConfirmationService(mail as never);
  });

  it('envía al dueño del pedido el folio, los productos y el total', async () => {
    const res = await service.send(
      order([
        { quantity: 2, unit_price: '350.00', product: { name: 'Rosas' } },
        { quantity: 1, unit_price: '500.00', product: { name: 'Tulipanes' } },
      ]),
    );

    const [to, subject, text] = mail.send.mock.calls[0] as string[];
    expect(res).toEqual({ folio: '#42', email: 'ana@example.com' });
    expect(to).toBe('ana@example.com');
    expect(subject).toContain('#42');
    expect(text).toContain('2 x Rosas');
    expect(text).toMatch(/Total: \$1,200\.00/);
    expect(text).toContain('Pagado');
  });

  it('escapa el HTML de los nombres de producto', async () => {
    await service.send(
      order([
        {
          quantity: 1,
          unit_price: '10',
          product: { name: '<script>x</script>' },
        },
      ]),
    );

    const html = (mail.send.mock.calls[0] as string[])[3];
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('no envía nada si el pedido aún no tiene productos', async () => {
    await expect(service.send(order([]))).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(mail.send).not.toHaveBeenCalled();
  });
});
