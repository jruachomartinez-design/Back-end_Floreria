import { api } from './api'

/**
 * Obtiene todas las categorías desde GET /categories.
 */
export function obtenerCategorias() {
  return api('/categories')
}

/**
 * Obtiene una categoría por ID desde GET /categories/:id.
 */
export function obtenerCategoriaPorId(id) {
  return api(`/categories/${id}`)
}
