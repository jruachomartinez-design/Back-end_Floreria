import { api } from './api'

/**
 * Obtiene todos los registros de GET /product-favorites.
 */
export function obtenerFavoritos() {
  return api('/product-favorites')
}

/**
 * Obtiene únicamente los favoritos pertenecientes al usuario indicado.
 */
export async function obtenerFavoritosDeUsuario(userId) {
  const lista = await obtenerFavoritos()
  if (!Array.isArray(lista)) return []
  return lista.filter((f) => Number(f.userId ?? f.user?.id) === Number(userId))
}

/**
 * Agrega un producto a favoritos mediante POST /product-favorites.
 */
export function agregarFavorito(userId, productId) {
  return api('/product-favorites', {
    method: 'POST',
    body: JSON.stringify({
      userId: Number(userId),
      productId: Number(productId),
    }),
  })
}

/**
 * Elimina un favorito por su ID de registro mediante DELETE /product-favorites/:id.
 */
export function eliminarFavorito(favoriteId) {
  return api(`/product-favorites/${favoriteId}`, {
    method: 'DELETE',
  })
}
