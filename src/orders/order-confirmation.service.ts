import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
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
  private readonly logger = new Logger(OrderConfirmationService.name);
  // Pedidos ya avisados a los admins en este proceso: si el cliente reenvía
  // su confirmación, el admin no recibe el aviso otra vez.
  private readonly notifiedOrders = new Set<number>();

  constructor(
    private readonly mail: MailService,
    @InjectRepository(User) private readonly users: Repository<User>,
  ) {}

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
    await this.notifyAdmins(order, folio, total, address, deliveryDate);
    return { folio, email: order.user.email };
  }

  /**
   * Aviso por correo a los administradores de un pedido nuevo (RF-ADMIN-10).
   * Solo para pedidos recientes y una vez por pedido; si falla no afecta al cliente.
   */
  private async notifyAdmins(
    order: Order,
    folio: string,
    total: string,
    address: string,
    deliveryDate: string,
  ): Promise<void> {
    const recent =
      Date.now() - new Date(order.createdAt).getTime() < 30 * 60 * 1000;
    if (!recent || this.notifiedOrders.has(order.id)) return;
    this.notifiedOrders.add(order.id);

    try {
      const admins = await this.users.find({
        where: { role: { name: 'admin' } },
        relations: { role: true },
      });
      const customer = [order.user.first_name, order.user.last_name]
        .filter(Boolean)
        .join(' ');
      const text =
        `Nuevo pedido ${folio} de ${customer} (${order.user.email}).\n\n` +
        `Estado: ${STATUS_LABELS[order.status] ?? order.status}\n` +
        `Entrega: ${deliveryDate}\nDirección: ${address}\nTotal: ${total}\n\n` +
        `Revísalo en el panel de administración.`;
      await Promise.all(
        admins.map((admin) =>
          this.mail.send(admin.email, `Nuevo pedido ${folio}`, text),
        ),
      );
    } catch (error) {
      this.logger.error(
        `No se pudo avisar a los admins del pedido ${folio}`,
        error as Error,
      );
    }
  }
}
