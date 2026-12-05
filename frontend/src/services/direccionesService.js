import { api } from './api'

/**
 * Obtiene todas las direcciones desde GET /addresses.
 */
export function obtenerDirecciones() {
  return api('/addresses')
}

/**
 * Crea una nueva dirección en POST /addresses.
 */
export function crearDireccion({ street, number, neighborhood, city }) {
  return api('/addresses', {
    method: 'POST',
    body: JSON.stringify({ street, number, neighborhood, city }),
  })
}

/**
 * Obtiene todas las relaciones cliente-dirección desde GET /customer-addresses.
 */
export function obtenerDireccionesCliente() {
  return api('/customer-addresses')
}

/**
 * Filtra las direcciones vinculadas al usuario indicado.
 */
export async function obtenerDireccionesDeUsuario(userId) {
  const lista = await obtenerDireccionesCliente()
  if (!Array.isArray(lista)) return []
  return lista.filter((ca) => Number(ca.userId ?? ca.user?.id) === Number(userId))
}

/**
 * Vincula una dirección existente con un usuario mediante POST /customer-addresses.
 */
export function vincularDireccionCliente(userId, addressId) {
  return api('/customer-addresses', {
    method: 'POST',
    body: JSON.stringify({
      userId: Number(userId),
      addressId: Number(addressId),
    }),
  })
}
