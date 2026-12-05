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
