import { api } from './api'

/**
 * Obtiene todos los pedidos desde GET /orders.
 */
export function obtenerPedidos() {
  return api('/orders')
}

/**
 * Obtiene los pedidos del usuario indicado ordenados del más reciente al más antiguo.
 */
export async function obtenerPedidosDeUsuario(userId) {
  const lista = await obtenerPedidos()
  if (!Array.isArray(lista)) return []
  return lista
    .filter((o) => Number(o.userId ?? o.user?.id) === Number(userId))
    .sort((a, b) => b.id - a.id)
}

/**
 * Obtiene un pedido por su ID desde GET /orders/:id.
 */
export function obtenerPedidoPorId(id) {
  return api(`/orders/${id}`)
}

/**
 * Crea un pedido en POST /orders.
 */
export function crearPedido(datosPedido) {
  return api('/orders', {
    method: 'POST',
    body: JSON.stringify(datosPedido),
  })
}

/**
 * Obtiene todos los renglones de pedido desde GET /order-items.
 */
export function obtenerArticulosPedido() {
  return api('/order-items')
}

/**
 * Agrega un artículo a un pedido existente mediante POST /order-items.
 */
export function crearArticuloPedido({ orderId, productId, quantity, unit_price }) {
  return api('/order-items', {
    method: 'POST',
    body: JSON.stringify({
      orderId: Number(orderId),
      productId: Number(productId),
      quantity: Number(quantity),
      unit_price: Number(unit_price),
    }),
  })
}

/**
 * Cambia el estado de un pedido con PATCH /orders/:id (solo administrador, RF-ADMIN-11).
 * Estados válidos: reserved, paid, fulfilled.
 */
export function actualizarEstadoPedido(id, status) {
  return api(`/orders/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) })
}

/** Total de un pedido a partir de sus renglones (precio guardado × cantidad). */
export function totalPedido(pedido) {
  return (pedido.order_items ?? []).reduce(
    (suma, item) => suma + Number(item.unit_price) * Number(item.quantity),
    0,
  )
}

// Envía (o reenvía) el correo de confirmación con folio y resumen al dueño del pedido (RF-USER-18).
export function enviarConfirmacionPedido(id) {
  return api(`/orders/${id}/confirmation`, { method: 'POST' })
}

// Notificaciones del panel (RF-ADMIN-10): pedidos por atender y nuevos desde `desdeId`.
export function obtenerNotificacionesPedidos(desdeId = 0) {
  return api(`/orders/notifications?since=${Number(desdeId) || 0}`)
}
