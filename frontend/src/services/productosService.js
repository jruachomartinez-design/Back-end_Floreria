import { api } from './api'

/**
 * Normaliza los campos numéricos que PostgreSQL devuelve como texto (numeric).
 */
export function normalizarProducto(producto) {
  if (!producto) return null
  return {
    ...producto,
    price: Number(producto.price ?? 0),
    stock: Number(producto.stock ?? 0),
  }
}

/**
 * Obtiene el catálogo de productos desde GET /products.
 * Soporta los filtros opcionales del backend (search, categoryId, minPrice, maxPrice, inStock, includeInactive, sortBy, order).
 */
export async function obtenerProductos(filtros = {}) {
  const params = new URLSearchParams()
  const claves = [
    'search',
    'categoryId',
    'minPrice',
    'maxPrice',
    'inStock',
    'includeInactive',
    'sortBy',
    'order',
  ]

  for (const clave of claves) {
    const valor = filtros[clave]
    if (valor !== undefined && valor !== null && valor !== '') {
      params.append(clave, String(valor))
    }
  }

  const qs = params.toString()
  const lista = await api(`/products${qs ? `?${qs}` : ''}`)
  return Array.isArray(lista) ? lista.map(normalizarProducto) : []
}

/**
 * Obtiene el detalle de un producto específico desde GET /products/:id.
 */
export async function obtenerProductoPorId(id) {
  const producto = await api(`/products/${id}`)
  return normalizarProducto(producto)
}

// ---------- Administrador (requieren rol admin) ----------

function payloadProducto(p) {
  const payload = {
    name: p.name.trim(),
    description: p.description?.trim() || null,
    price: Number(p.price),
    stock: Number(p.stock),
    is_active: Boolean(p.is_active),
    categoryId: Number(p.categoryId),
  }
  if (p.image_url?.trim()) payload.image_url = p.image_url.trim()
  return payload
}

/** Crea un producto con POST /products (RF-ADMIN-04). */
export async function crearProducto(producto) {
  return normalizarProducto(
    await api('/products', { method: 'POST', body: JSON.stringify(payloadProducto(producto)) }),
  )
}

/** Edita un producto con PATCH /products/:id (RF-ADMIN-05). */
export async function actualizarProducto(id, producto) {
  return normalizarProducto(
    await api(`/products/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payloadProducto(producto)),
    }),
  )
}

/** Eliminación lógica con DELETE /products/:id (RF-ADMIN-06). */
export function eliminarProducto(id) {
  return api(`/products/${id}`, { method: 'DELETE' })
}

/**
 * Cambia stock y/o disponibilidad con PATCH /products/:id/availability.
 * Con { is_active: true } restaura un producto eliminado (RF-ADMIN-07, RF-ADMIN-12).
 */
export async function actualizarDisponibilidad(id, { is_active, stock }) {
  return normalizarProducto(
    await api(`/products/${id}/availability`, {
      method: 'PATCH',
      body: JSON.stringify({ is_active, stock }),
    }),
  )
}
