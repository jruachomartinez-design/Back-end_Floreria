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

// ---------- Administrador (requieren rol admin, RF-ADMIN-13) ----------

function payloadCategoria({ name, description }) {
  return { name: name.trim(), description: description?.trim() || undefined }
}

/** Crea una categoría con POST /categories. */
export function crearCategoria(categoria) {
  return api('/categories', { method: 'POST', body: JSON.stringify(payloadCategoria(categoria)) })
}

/** Edita una categoría con PATCH /categories/:id. */
export function actualizarCategoria(id, categoria) {
  return api(`/categories/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payloadCategoria(categoria)),
  })
}

/** Elimina una categoría con DELETE /categories/:id. */
export function eliminarCategoria(id) {
  return api(`/categories/${id}`, { method: 'DELETE' })
}
