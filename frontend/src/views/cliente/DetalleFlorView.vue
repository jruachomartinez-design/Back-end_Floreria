<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCarritoStore } from '@/stores/carrito'
import { obtenerProductoPorId, obtenerProductos } from '@/services/productosService'
import { obtenerCategorias } from '@/services/categoriasService'
import {
  obtenerFavoritosDeUsuario,
  agregarFavorito,
  eliminarFavorito,
} from '@/services/favoritosService'
import imagenRespaldo from '@/assets/imagenes/imagenes-CatalogoVista/bouquet-rosas-red-naomi.jpg'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const carrito = useCarritoStore()

const producto = ref(null)
const categorias = ref([])
const obrasRelacionadas = ref([])
const cantidad = ref(1)
const cargando = ref(true)
const error = ref('')
const agregado = ref(false)
const addedRelated = ref({})
const favoritosPorProducto = ref({})
const togglingFavorito = ref(null)

let mainAddedTimer = null
const relatedTimers = new Map()

const priceFormatter = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function formatPrice(precio) {
  return `$${priceFormatter.format(Number(precio || 0))}`
}

function esFavorito(productId) {
  return Boolean(favoritosPorProducto.value[productId])
}

async function cargarDetalle(id) {
  cargando.value = true
  error.value = ''
  cantidad.value = 1
  agregado.value = false

  try {
    const prod = await obtenerProductoPorId(id)
    producto.value = prod

    const [resProductos, resCategorias] = await Promise.allSettled([
      obtenerProductos(),
      obtenerCategorias(),
    ])

    if (resProductos.status === 'fulfilled' && Array.isArray(resProductos.value)) {
      const catId = Number(prod.categoryId ?? prod.category?.id)
      const otros = resProductos.value.filter((p) => p.is_active !== false && p.id !== prod.id)
      const mismaCategoria = otros.filter(
        (p) => Number(p.categoryId ?? p.category?.id) === catId,
      )
      const resto = otros.filter((p) => Number(p.categoryId ?? p.category?.id) !== catId)
      obrasRelacionadas.value = [...mismaCategoria, ...resto].slice(0, 3)
    } else {
      obrasRelacionadas.value = []
    }

    if (resCategorias.status === 'fulfilled' && Array.isArray(resCategorias.value)) {
      categorias.value = resCategorias.value
    } else {
      categorias.value = []
    }

    if (auth.estaLogueado && auth.userId) {
      try {
        const favoritos = await obtenerFavoritosDeUsuario(auth.userId)
        const mapa = {}
        for (const fav of favoritos) {
          const prodId = fav.productId ?? fav.product?.id
          if (prodId) mapa[prodId] = fav.id
        }
        favoritosPorProducto.value = mapa
      } catch {
        favoritosPorProducto.value = {}
      }
    } else {
      favoritosPorProducto.value = {}
    }
  } catch (err) {
    producto.value = null
    error.value =
      err.status === 404
        ? 'El arreglo que buscas no existe o fue retirado.'
        : 'No pudimos cargar el detalle de este arreglo. Verifica que el servidor esté encendido.'
  } finally {
    cargando.value = false
  }
}

onMounted(() => cargarDetalle(route.params.id))

watch(
  () => route.params.id,
  (nuevoId) => {
    if (nuevoId) cargarDetalle(nuevoId)
  },
)

function disminuirCantidad() {
  if (cantidad.value > 1) {
    cantidad.value -= 1
  }
}

function aumentarCantidad() {
  const max = producto.value?.stock > 0 ? producto.value.stock : 1
  if (cantidad.value < max) {
    cantidad.value += 1
  }
}

function agregarPrincipalAlCarrito() {
  if (!producto.value || producto.value.stock <= 0) return

  carrito.agregar(
    {
      id: producto.value.id,
      name: producto.value.name,
      price: producto.value.price,
      stock: producto.value.stock,
      image_url: producto.value.image_url || imagenRespaldo,
    },
    cantidad.value,
  )

  agregado.value = true
  if (mainAddedTimer) clearTimeout(mainAddedTimer)
  mainAddedTimer = setTimeout(() => {
    agregado.value = false
  }, 1800)
}

function agregarRelacionadoAlCarrito(item) {
  if (!item || item.stock <= 0) return

  carrito.agregar(
    {
      id: item.id,
      name: item.name,
      price: item.price,
      stock: item.stock,
      image_url: item.image_url || imagenRespaldo,
    },
    1,
  )

  addedRelated.value[item.id] = true
  if (relatedTimers.has(item.id)) {
    clearTimeout(relatedTimers.get(item.id))
  }
  const timerId = setTimeout(() => {
    delete addedRelated.value[item.id]
    relatedTimers.delete(item.id)
  }, 1500)
  relatedTimers.set(item.id, timerId)
}

async function toggleFavorito(productId) {
  if (!auth.estaLogueado || !auth.userId) {
    router.push({ name: 'iniciar-sesion', query: { redirect: route.fullPath } })
    return
  }
  if (togglingFavorito.value === productId) return

  togglingFavorito.value = productId
  try {
    const favoriteId = favoritosPorProducto.value[productId]
    if (favoriteId) {
      await eliminarFavorito(favoriteId)
      const copia = { ...favoritosPorProducto.value }
      delete copia[productId]
      favoritosPorProducto.value = copia
    } else {
      const creado = await agregarFavorito(auth.userId, productId)
      favoritosPorProducto.value = {
        ...favoritosPorProducto.value,
        [productId]: creado.id,
      }
    }
  } catch (err) {
    error.value = err.message || 'No se pudo actualizar favoritos.'
  } finally {
    togglingFavorito.value = null
  }
}

onBeforeUnmount(() => {
  if (mainAddedTimer) clearTimeout(mainAddedTimer)
  relatedTimers.forEach((timerId) => clearTimeout(timerId))
  relatedTimers.clear()
})
</script>

<template>
  <div class="detail-page">
    <div class="detail-container">
      <section v-if="cargando" class="detail-state" aria-label="Cargando detalle">
        <p>Cargando detalle del arreglo...</p>
      </section>

      <section v-else-if="error || !producto" class="detail-state" aria-label="Error al cargar">
        <p>{{ error || 'No encontramos este arreglo.' }}</p>
        <div class="detail-state-actions">
          <button
            type="button"
            class="add-to-cart-btn detail-retry-btn"
            @click="cargarDetalle(route.params.id)"
          >
            Reintentar
          </button>
          <RouterLink to="/flores" class="detail-back-link">Volver al catálogo</RouterLink>
        </div>
      </section>

      <template v-else>
        <!-- 1. SECCIÓN PRINCIPAL DEL PRODUCTO -->
        <section class="product-hero" aria-label="Detalle del arreglo floral">
          <!-- Galería izquierda -->
          <div class="gallery-column">
            <div class="main-image-frame">
              <img :src="producto.image_url || imagenRespaldo" :alt="producto.name" />

              <span class="stem-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path stroke-linecap="round" d="M12 7v5l3 2" />
                </svg>
                <span>{{ producto.stock > 0 ? `${producto.stock} DISPONIBLES` : 'AGOTADO' }}</span>
              </span>

              <button
                v-if="!auth.esAdmin"
                type="button"
                class="fav-btn"
                :class="{ 'is-fav': esFavorito(producto.id) }"
                :disabled="togglingFavorito === producto.id"
                :aria-label="esFavorito(producto.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'"
                @click="toggleFavorito(producto.id)"
              >
                <svg
                  viewBox="0 0 24 24"
                  :fill="esFavorito(producto.id) ? 'currentColor' : 'none'"
                  stroke="currentColor"
                  stroke-width="1.8"
                  aria-hidden="true"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 20.5s-6.8-4.4-9-8.8C1.2 8.2 3.6 5 7 5c1.9 0 3.6 1 5 2.6C13.4 6 15.1 5 17 5c3.4 0 5.8 3.2 4 6.7-2.2 4.4-9 8.8-9 8.8Z"
                  />
                </svg>
              </button>
            </div>
          </div>

          <!-- Información y compra derecha -->
          <div class="info-column">
            <h1 class="product-title">{{ producto.name }}</h1>

            <div class="description-section">
              <span class="section-eyebrow">DESCRIPCIÓN BOTÁNICA</span>

              <div class="description-card">
                <p class="description-text">
                  {{ producto.description || 'Arreglo floral artesanal seleccionado en nuestro atelier.' }}
                </p>
                <p class="description-specs">
                  Categoría: {{ producto.category?.name || 'General' }} • Disponibilidad:
                  {{ producto.stock > 0 ? `${producto.stock} en existencia` : 'Agotado' }}
                </p>
              </div>
            </div>

            <div class="purchase-card">
              <div class="price-group">
                <span class="purchase-label">PRECIO</span>
                <div class="price-row">
                  <span class="price-value">{{ formatPrice(producto.price) }}</span>
                  <span class="price-currency">MXN</span>
                </div>
              </div>

              <div v-if="!auth.esAdmin" class="quantity-group">
                <span class="purchase-label">CANTIDAD</span>
                <div class="qty-stepper">
                  <button
                    type="button"
                    class="qty-btn"
                    aria-label="Disminuir cantidad"
                    :disabled="cantidad <= 1 || producto.stock <= 0"
                    @click="disminuirCantidad"
                  >
                    −
                  </button>
                  <span class="qty-value">{{ cantidad }}</span>
                  <button
                    type="button"
                    class="qty-btn"
                    aria-label="Aumentar cantidad"
                    :disabled="cantidad >= producto.stock || producto.stock <= 0"
                    @click="aumentarCantidad"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <!-- El admin no compra: se le ofrece ir a gestionar el producto -->
            <RouterLink v-if="auth.esAdmin" to="/admin/productos" class="add-to-cart-btn">
              <span>GESTIONAR EN EL INVENTARIO</span>
            </RouterLink>
            <button
              v-else
              type="button"
              class="add-to-cart-btn"
              :disabled="producto.stock <= 0"
              @click="agregarPrincipalAlCarrito"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                <path d="M6 7h12l-1 12H7L6 7Z" />
                <path d="M9 7V5a3 3 0 1 1 6 0v2" />
              </svg>
              <span>
                {{
                  producto.stock <= 0
                    ? 'AGOTADO'
                    : agregado
                      ? 'AÑADIDO AL CARRITO'
                      : 'AÑADIR AL CARRITO'
                }}
              </span>
            </button>

            <div v-if="categorias.length > 0" class="categories-section">
              <span class="section-eyebrow">CATEGORÍAS RECOMENDADAS</span>
              <div class="category-chips">
                <RouterLink
                  v-for="categoria in categorias"
                  :key="categoria.id"
                  :to="{ path: '/flores', query: { categoria: categoria.id } }"
                  class="category-pill"
                  :class="{
                    'is-active':
                      Number(categoria.id) === Number(producto.categoryId ?? producto.category?.id),
                  }"
                >
                  {{ categoria.name }}
                </RouterLink>
              </div>
            </div>
          </div>
        </section>

        <!-- 2. SEPARADOR EDITORIAL -->
        <template v-if="obrasRelacionadas.length > 0">
          <div class="atelier-divider" role="separator">
            <span class="divider-line"></span>
            <span class="divider-badge">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path
                  d="M12 3c1.6 2.1 2.2 4.1 1.7 5.7 1.6-.6 3.5-.1 5.3 1.3-2.1 1.6-4.1 2.2-5.7 1.7.6 1.6.1 3.5-1.3 5.3-1.6-2.1-2.2-4.1-1.7-5.7-1.6.6-3.5.1-5.3-1.3 2.1-1.6 4.1-2.2 5.7-1.7C10.1 6.7 10.6 4.8 12 3Z"
                />
              </svg>
              <span>RECOMENDACIONES DEL ATELIER</span>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path
                  d="M12 3c1.6 2.1 2.2 4.1 1.7 5.7 1.6-.6 3.5-.1 5.3 1.3-2.1 1.6-4.1 2.2-5.7 1.7.6 1.6.1 3.5-1.3 5.3-1.6-2.1-2.2-4.1-1.7-5.7-1.6.6-3.5.1-5.3-1.3 2.1-1.6 4.1-2.2 5.7-1.7C10.1 6.7 10.6 4.8 12 3Z"
                />
              </svg>
            </span>
            <span class="divider-line"></span>
          </div>

          <!-- 3. OBRAS FLORALES RELACIONADAS -->
          <section class="related-section" aria-labelledby="related-heading">
            <h2 id="related-heading" class="related-title">Obras Florales Relacionadas</h2>

            <div class="related-grid">
              <article v-for="item in obrasRelacionadas" :key="item.id" class="related-card">
                <div class="related-media">
                  <RouterLink :to="`/flores/${item.id}`" class="related-img-link" :aria-label="item.name">
                    <img :src="item.image_url || imagenRespaldo" :alt="item.name" loading="lazy" />
                  </RouterLink>

                  <span class="related-badge badge-light">
                    {{ item.category?.name || 'ZANTEDESCHIA' }}
                  </span>

                  <button
                    v-if="!auth.esAdmin"
                    type="button"
                    class="fav-btn"
                    :class="{ 'is-fav': esFavorito(item.id) }"
                    :disabled="togglingFavorito === item.id"
                    :aria-label="esFavorito(item.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'"
                    @click="toggleFavorito(item.id)"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      :fill="esFavorito(item.id) ? 'currentColor' : 'none'"
                      stroke="currentColor"
                      stroke-width="1.8"
                      aria-hidden="true"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M12 20.5s-6.8-4.4-9-8.8C1.2 8.2 3.6 5 7 5c1.9 0 3.6 1 5 2.6C13.4 6 15.1 5 17 5c3.4 0 5.8 3.2 4 6.7-2.2 4.4-9 8.8-9 8.8Z"
                      />
                    </svg>
                  </button>
                </div>

                <div class="related-body">
                  <span class="related-collection">
                    {{ item.stock > 0 ? `${item.stock} DISPONIBLES` : 'AGOTADO' }}
                  </span>

                  <h3 class="related-name">
                    <RouterLink :to="`/flores/${item.id}`">{{ item.name }}</RouterLink>
                  </h3>

                  <p class="related-description">
                    {{ item.description || 'Composición floral artesanal de nuestro atelier.' }}
                  </p>

                  <div class="related-footer">
                    <div class="related-price-block">
                      <span class="related-price-label">PRECIO</span>
                      <span class="related-price-value">
                        {{ formatPrice(item.price) }} <span class="related-price-mxn">MXN</span>
                      </span>
                    </div>

                    <button
                      v-if="!auth.esAdmin"
                      type="button"
                      class="related-add-btn"
                      :disabled="item.stock <= 0"
                      @click="agregarRelacionadoAlCarrito(item)"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                        <path d="M6 7h12l-1 12H7L6 7Z" />
                        <path d="M9 7V5a3 3 0 1 1 6 0v2" />
                      </svg>
                      <span>
                        {{
                          item.stock <= 0
                            ? 'AGOTADO'
                            : addedRelated[item.id]
                              ? 'AÑADIDO'
                              : 'AÑADIR'
                        }}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </section>
        </template>
      </template>
    </div>
  </div>
</template>

<style scoped>
:global(:root) {
  --z-bg-page: #f7f5f0;
  --z-bg-surface: #ffffff;
  --z-bg-soft: #f3f0e8;
  --z-bg-pill: rgba(255, 255, 255, 0.94);

  --z-border: #eae4da;
  --z-border-strong: #dcd4c6;

  --z-text-primary: #1a241e;
  --z-text-secondary: #636964;
  --z-text-muted: #8a8f8a;

  --z-accent-forest: #0e2e1d;
  --z-accent-forest-hover: #17442c;
  --z-accent-warm: #c5864c;
  --z-accent-heart: #b83b48;

  --z-font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --z-font-serif: 'Playfair Display', Georgia, serif;

  --z-radius-sm: 6px;
  --z-radius-md: 10px;
  --z-radius-lg: 14px;
  --z-radius-pill: 999px;

  --z-shadow-card: 0 4px 18px rgba(14, 46, 29, 0.04);
  --z-shadow-card-hover: 0 12px 28px rgba(14, 46, 29, 0.09);
  --z-shadow-float: 0 2px 10px rgba(14, 46, 29, 0.14);

  --z-transition: 0.22s ease;
}

.detail-page {
  background-color: var(--z-bg-page);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  padding: 1.5rem 1rem 3.5rem;
}

.detail-container {
  max-width: 1180px;
  margin: 0 auto;
}

/* 1. Hero de producto */
.product-hero {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: start;
}

.gallery-column {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.main-image-frame {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: var(--z-radius-lg);
  overflow: hidden;
  background-color: var(--z-bg-soft);
  box-shadow: var(--z-shadow-card);
}

.main-image-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.stem-badge {
  position: absolute;
  top: 0.95rem;
  left: 0.95rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.38rem 0.78rem;
  border-radius: var(--z-radius-pill);
  background-color: var(--z-bg-pill);
  color: var(--z-text-primary);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-shadow: var(--z-shadow-float);
}

.stem-badge svg {
  width: 13px;
  height: 13px;
  color: var(--z-accent-forest);
}

.fav-btn {
  position: absolute;
  top: 0.9rem;
  right: 0.9rem;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background-color: var(--z-bg-pill);
  color: var(--z-text-secondary);
  display: grid;
  place-items: center;
  padding: 6px;
  cursor: pointer;
  box-shadow: var(--z-shadow-float);
  transition: transform var(--z-transition), color var(--z-transition),
    background-color var(--z-transition);
}

.fav-btn:hover {
  transform: scale(1.08);
  background-color: var(--z-bg-surface);
  color: var(--z-accent-heart);
}

.fav-btn svg {
  width: 100%;
  height: 100%;
}

.gallery-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border-radius: var(--z-radius-sm);
  border: 1px solid var(--z-border);
  background-color: var(--z-bg-pill);
  color: var(--z-text-primary);
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: var(--z-shadow-float);
  transition: background-color var(--z-transition), transform var(--z-transition);
}

.gallery-arrow:hover {
  background-color: var(--z-bg-surface);
  transform: translateY(-50%) scale(1.05);
}

.gallery-arrow svg {
  width: 15px;
  height: 15px;
}

.arrow-prev {
  left: 0.9rem;
}

.arrow-next {
  right: 0.9rem;
}

.thumbnails-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.85rem;
}

.thumb-card {
  position: relative;
  aspect-ratio: 1 / 1;
  padding: 0;
  border: 2px solid transparent;
  border-radius: var(--z-radius-md);
  overflow: hidden;
  background-color: var(--z-bg-soft);
  cursor: pointer;
  transition: border-color var(--z-transition), transform var(--z-transition);
}

.thumb-card:hover {
  transform: translateY(-2px);
}

.thumb-card.is-active {
  border-color: var(--z-accent-forest);
}

.thumb-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.thumb-label {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 1.25rem 0.6rem 0.5rem;
  background: linear-gradient(to top, rgba(16, 26, 20, 0.72), transparent);
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 500;
  text-align: left;
}

/* Columna derecha */
.info-column {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.product-title {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: clamp(1.9rem, 3.1vw, 2.5rem);
  font-weight: 500;
  line-height: 1.14;
  letter-spacing: -0.015em;
  color: var(--z-text-primary);
}

.section-eyebrow {
  display: block;
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--z-text-muted);
  margin-bottom: 0.55rem;
}

.description-card {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  padding: 1.15rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.description-text {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.65;
  color: var(--z-text-secondary);
}

.description-specs {
  margin: 0;
  padding-top: 0.85rem;
  border-top: 1px solid var(--z-border);
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--z-text-muted);
}

.purchase-card {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  padding: 1rem 1.25rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.price-group,
.quantity-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.quantity-group {
  align-items: flex-end;
}

.purchase-label {
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--z-text-muted);
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
}

.price-value {
  font-family: var(--z-font-serif);
  font-size: 1.65rem;
  font-weight: 600;
  line-height: 1;
  color: var(--z-text-primary);
}

.price-currency {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--z-text-muted);
}

.qty-stepper {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-page);
  overflow: hidden;
}

.qty-btn {
  width: 34px;
  height: 34px;
  border: none;
  background: transparent;
  color: var(--z-text-primary);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background-color var(--z-transition);
}

.qty-btn:hover {
  background-color: var(--z-bg-soft);
}

.qty-value {
  min-width: 30px;
  text-align: center;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--z-text-primary);
}

.add-to-cart-btn {
  text-decoration: none;
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.95rem 1.5rem;
  border: none;
  border-radius: var(--z-radius-sm);
  background-color: var(--z-accent-forest);
  color: #ffffff;
  font-family: var(--z-font-sans);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color var(--z-transition), transform var(--z-transition);
}

.add-to-cart-btn:hover {
  background-color: var(--z-accent-forest-hover);
  transform: translateY(-1px);
}

.add-to-cart-btn svg {
  width: 16px;
  height: 16px;
}

.category-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.category-pill {
  padding: 0.45rem 0.95rem;
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-pill);
  background-color: var(--z-bg-surface);
  color: var(--z-text-secondary);
  font-family: var(--z-font-sans);
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color var(--z-transition), color var(--z-transition),
    border-color var(--z-transition);
}

.category-pill:hover {
  border-color: var(--z-accent-forest);
  color: var(--z-text-primary);
}

.category-pill.is-active {
  background-color: var(--z-accent-forest);
  border-color: var(--z-accent-forest);
  color: #ffffff;
}

/* 2. Separador editorial */
.atelier-divider {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 3.25rem 0 2.5rem;
}

.divider-line {
  flex: 1;
  height: 1px;
  background-color: var(--z-border);
}

.divider-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--z-text-muted);
  white-space: nowrap;
}

.divider-badge svg {
  width: 12px;
  height: 12px;
  color: #8f6b4a;
}

/* 3. Productos relacionados */
.related-section {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.related-title {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: clamp(1.5rem, 2.3vw, 1.85rem);
  font-weight: 500;
  color: var(--z-text-primary);
}

.related-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.related-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  overflow: hidden;
  box-shadow: var(--z-shadow-card);
  transition: transform var(--z-transition), box-shadow var(--z-transition);
}

.related-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--z-shadow-card-hover);
}

.related-media {
  position: relative;
  aspect-ratio: 1 / 1.02;
  background-color: var(--z-bg-soft);
  overflow: hidden;
}

.related-img-link {
  display: block;
  width: 100%;
  height: 100%;
}

.related-img-link img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.related-card:hover .related-img-link img {
  transform: scale(1.03);
}

.related-badge {
  position: absolute;
  top: 0.8rem;
  left: 0.8rem;
  padding: 0.28rem 0.65rem;
  border-radius: 4px;
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-shadow: var(--z-shadow-float);
  pointer-events: none;
}

.badge-light {
  background-color: var(--z-bg-pill);
  color: var(--z-text-primary);
}

.badge-warm {
  background-color: var(--z-accent-warm);
  color: #ffffff;
}

.related-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.1rem 1.15rem 1.2rem;
}

.related-collection {
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--z-text-muted);
  margin-bottom: 0.35rem;
}

.related-name {
  margin: 0 0 0.45rem;
  font-family: var(--z-font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1.25;
}

.related-name a {
  color: var(--z-text-primary);
  text-decoration: none;
}

.related-name a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.related-description {
  margin: 0 0 1.15rem;
  font-size: 0.77rem;
  line-height: 1.5;
  color: var(--z-text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.related-footer {
  margin-top: auto;
  padding-top: 0.9rem;
  border-top: 1px solid var(--z-border);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
}

.related-price-block {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.related-price-label {
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--z-text-muted);
}

.related-price-value {
  font-family: var(--z-font-serif);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--z-text-primary);
}

.related-price-mxn {
  font-family: var(--z-font-sans);
  font-size: 0.64rem;
  font-weight: 500;
  color: var(--z-text-muted);
}

.related-add-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.78rem;
  border: 1px solid transparent;
  border-radius: var(--z-radius-sm);
  background: transparent;
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--z-transition), border-color var(--z-transition),
    color var(--z-transition);
}

.related-add-btn:hover {
  background-color: var(--z-bg-page);
  border-color: var(--z-border-strong);
}

.related-add-btn svg {
  width: 14px;
  height: 14px;
}

/* Media queries Mobile-First */
@media (min-width: 640px) {
  .detail-page {
    padding: 2rem 1.5rem 4rem;
  }

  .related-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 768px) {
  .atelier-divider {
    margin: 4rem 0 2.75rem;
  }
}

@media (min-width: 1024px) {
  .detail-page {
    padding: 2.5rem 2rem 5rem;
  }

  .product-hero {
    grid-template-columns: 1.22fr 0.95fr;
    gap: 2.5rem;
  }

  .related-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.6rem;
  }
}

.fav-btn.is-fav {
  color: #c0392b;
}

.category-pill {
  text-decoration: none;
}

.detail-state {
  text-align: center;
  padding: 4rem 1.5rem;
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: 12px;
  color: var(--z-text-secondary);
}

.detail-state-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 1.25rem;
}

.detail-retry-btn {
  width: auto;
  padding: 0.75rem 1.5rem;
}

.detail-back-link {
  color: var(--z-accent-forest);
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: underline;
}
</style>
