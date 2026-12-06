import { BadRequestException, Injectable } from '@nestjs/common';
import { MailService } from '../auth/mail.service';
import { Order } from './entities/order.entity';

const STATUS_LABELS: Record<string, string> = {
  reserved: 'Apartado (pago pendiente)',
  paid: 'Pagado',
  fulfilled: 'Entregado',
};

const money = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
});

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Correo de confirmación de pedido con folio y resumen (RF-USER-18). */
@Injectable()
export class OrderConfirmationService {
  constructor(private readonly mail: MailService) {}

  folio(order: Pick<Order, 'id'>): string {
    return `#${order.id}`;
  }

  async send(order: Order): Promise<{ folio: string; email: string }> {
    const items = order.order_items ?? [];
    if (!items.length) {
      throw new BadRequestException('The order has no items yet');
    }

    const lines = items.map((item) => {
      const subtotal = Number(item.unit_price) * item.quantity;
      return {
        name: item.product?.name ?? `Producto ${item.productId}`,
        quantity: item.quantity,
        unit: money.format(Number(item.unit_price)),
        subtotal: money.format(subtotal),
        raw: subtotal,
      };
    });
    const total = money.format(lines.reduce((sum, l) => sum + l.raw, 0));
    const folio = this.folio(order);
    const status = STATUS_LABELS[order.status] ?? order.status;
    const address = `${order.delivery_street} ${order.delivery_number}, ${order.delivery_neighborhood}, ${order.delivery_city}`;
    const deliveryDate = new Date(
      `${String(order.order_date).slice(0, 10)}T12:00:00Z`,
    ).toLocaleDateString('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
    const name = order.user.first_name;

    const text =
      `Hola ${name}:\n\n` +
      `Recibimos tu pedido ${folio}. Guarda este folio para cualquier aclaración.\n\n` +
      `Estado: ${status}\n` +
      `Entrega: ${deliveryDate}\n` +
      `Dirección: ${address}\n\n` +
      lines
        .map((l) => `- ${l.quantity} x ${l.name} (${l.unit}) = ${l.subtotal}`)
        .join('\n') +
      `\n\nTotal: ${total}\n\n` +
      `Nos pondremos en contacto contigo por WhatsApp para coordinar la entrega.\n` +
      `Florería Zantedeschia`;

    const rows = lines
      .map(
        (l) =>
          `<tr><td>${escapeHtml(l.name)}</td><td align="center">${l.quantity}</td>` +
          `<td align="right">${l.unit}</td><td align="right">${l.subtotal}</td></tr>`,
      )
      .join('');
    const html =
      `<p>Hola ${escapeHtml(name)}:</p>` +
      `<p>Recibimos tu pedido <strong>${folio}</strong>. Guarda este folio para cualquier aclaración.</p>` +
      `<p><strong>Estado:</strong> ${status}<br><strong>Entrega:</strong> ${deliveryDate}<br>` +
      `<strong>Dirección:</strong> ${escapeHtml(address)}</p>` +
      `<table cellpadding="6" style="border-collapse:collapse" border="1">` +
      `<tr><th align="left">Producto</th><th>Cantidad</th><th>Precio</th><th>Subtotal</th></tr>` +
      `${rows}<tr><td colspan="3" align="right"><strong>Total</strong></td>` +
      `<td align="right"><strong>${total}</strong></td></tr></table>` +
      `<p>Nos pondremos en contacto contigo por WhatsApp para coordinar la entrega.</p>` +
      `<p>Florería Zantedeschia</p>`;

    await this.mail.send(
      order.user.email,
      `Confirmación de tu pedido ${folio} – Florería Zantedeschia`,
      text,
      html,
    );
    return { folio, email: order.user.email };
  }
}
