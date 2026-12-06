/** Token de inyección del cliente de Stripe (null si no hay llave configurada). */
export const STRIPE_CLIENT = Symbol('STRIPE_CLIENT');

/** Costo de envío a domicilio en MXN; recoger en el atelier no tiene costo. */
export const HOME_DELIVERY_FEE_MXN = 120;

export const DELIVERY_TYPES = ['domicilio', 'recoger'] as const;
export type DeliveryType = (typeof DELIVERY_TYPES)[number];
