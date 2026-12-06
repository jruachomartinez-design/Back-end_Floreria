import { api } from './api'

// Pago con tarjeta mediante Stripe en modo de prueba (RF-USER-16).
// El monto lo calcula el backend; aquí solo se indica el pedido y la modalidad de entrega.

/** @param {'domicilio'|'recoger'} tipoEntrega */
export function crearIntentoPago(orderId, tipoEntrega) {
  return api('/payments/intent', {
    method: 'POST',
    body: JSON.stringify({ orderId: Number(orderId), delivery_type: tipoEntrega }),
  })
}

/** El backend verifica el cobro con Stripe y marca el pedido como pagado. */
export function confirmarPago(paymentIntentId) {
  return api('/payments/confirm', {
    method: 'POST',
    body: JSON.stringify({ payment_intent_id: paymentIntentId }),
  })
}
