<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useCarritoStore } from '@/stores/carrito'
import { obtenerFavoritosDeUsuario, eliminarFavorito } from '@/services/favoritosService'
import { obtenerCategorias } from '@/services/categoriasService'
import { normalizarProducto } from '@/services/productosService'
import imagenRespaldo from '@/assets/imagenes/imagenes-CatalogoVista/bouquet-rosas-red-naomi.jpg'

const auth = useAuthStore()
const carrito = useCarritoStore()

const favoritos = ref([])
const cargando = ref(true)
const error = ref('')
const eliminandoId = ref(null)
const limpiando = ref(false)
const addedIds = ref({})
const addTimers = new Map()

const priceFormatter = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const savedLabel = computed(() => {
  const count = favoritos.value.length
  return `${count} ${count === 1 ? 'arreglo guardado' : 'arreglos guardados'}`
})

function formatPrice(price) {
  return `$${priceFormatter.format(Number(price) || 0)}`
}

async function cargarFavoritos() {
  if (!auth.userId) {
    favoritos.value = []
    cargando.value = false
    return
  }

  cargando.value = true
  error.value = ''
  try {
    const [listaFavs, listaCategorias] = await Promise.all([
      obtenerFavoritosDeUsuario(auth.userId),
      obtenerCategorias().catch(() => []),
    ])

    const catMap = {}
    if (Array.isArray(listaCategorias)) {
      for (const cat of listaCategorias) {
        catMap[cat.id] = cat.name
      }
    }

    favoritos.value = listaFavs
      .filter((fav) => fav.product)
      .map((fav) => {
        const prod = normalizarProducto(fav.product)
        return {
          favoriteId: fav.id,
          id: prod.id,
          name: prod.name,
          description: prod.description || 'Composición floral artesanal de nuestro atelier.',
          price: prod.price,
          stock: prod.stock,
          is_active: prod.is_active !== false,
          image_url: prod.image_url || imagenRespaldo,
          categoryName: catMap[prod.categoryId] || 'Zantedeschia',
        }
      })
  } catch {
    error.value = 'No pudimos cargar tus favoritos. Verifica que el servidor esté encendido.'
  } finally {
    cargando.value = false
  }
}

onMounted(cargarFavoritos)

async function quitarFavorito(favoriteId) {
  if (eliminandoId.value === favoriteId) return
  eliminandoId.value = favoriteId
  error.value = ''
  try {
    await eliminarFavorito(favoriteId)
    favoritos.value = favoritos.value.filter((item) => item.favoriteId !== favoriteId)
  } catch (err) {
    error.value = err.message || 'No se pudo quitar el arreglo de favoritos.'
  } finally {
    eliminandoId.value = null
  }
}

async function limpiarLista() {
  if (favoritos.value.length === 0 || limpiando.value) return
  limpiando.value = true
  error.value = ''
  try {
    await Promise.all(favoritos.value.map((item) => eliminarFavorito(item.favoriteId)))
    favoritos.value = []
  } catch (err) {
    error.value = err.message || 'Ocurrió un error al limpiar la lista de favoritos.'
    await cargarFavoritos()
  } finally {
    limpiando.value = false
  }
}

function agregarAlCarrito(item) {
  if (item.stock <= 0 || !item.is_active) return

  carrito.agregar(
    {
      id: item.id,
      name: item.name,
      price: Number(item.price),
      stock: item.stock,
      image_url: item.image_url,
    },
    1,
  )

  addedIds.value[item.id] = true
  if (addTimers.has(item.id)) {
    clearTimeout(addTimers.get(item.id))
  }
  const timerId = setTimeout(() => {
    delete addedIds.value[item.id]
    addTimers.delete(item.id)
  }, 1500)
  addTimers.set(item.id, timerId)
}

onBeforeUnmount(() => {
  addTimers.forEach((timerId) => clearTimeout(timerId))
  addTimers.clear()
})
</script>

<template>
  <div class="favorites-page">
    <div class="favorites-container">
      <!-- 1. ENCABEZADO -->
      <header class="favorites-header">
        <div class="favorites-intro">
          <h1 class="favorites-title">Favoritos</h1>
          <p class="favorites-subtitle">
            Tus arreglos y flores predilectas guardadas para celebrar momentos inolvidables.
            Disponibles para envío express en Torreón y La Laguna con preservación botánica de
            autor.
          </p>
        </div>

        <div class="favorites-toolbar">
          <span class="saved-pill">
            <span class="saved-dot" aria-hidden="true"></span>
            <span>{{ savedLabel }}</span>
          </span>

          <button
            type="button"
            class="clear-list-btn"
            :disabled="favoritos.length === 0 || limpiando || cargando"
            @click="limpiarLista"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              aria-hidden="true"
            >
              <path stroke-linecap="round" d="M4 7h16" />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6.5 7 7.5 19a1.5 1.5 0 0 0 1.5 1.4h6a1.5 1.5 0 0 0 1.5-1.4L17.5 7"
              />
              <path stroke-linecap="round" d="M10 11v5M14 11v5" />
            </svg>
            <span>{{ limpiando ? 'Limpiando...' : 'Limpiar lista' }}</span>
          </button>
        </div>
      </header>

      <!-- 2. GRILLA DE FAVORITOS -->
      <section v-if="cargando" class="favorites-empty" aria-label="Cargando favoritos">
        <p class="empty-title">Cargando tus favoritos...</p>
      </section>

      <section v-else-if="error" class="favorites-empty" aria-label="Error al cargar favoritos">
        <p class="empty-title">No se pudieron cargar tus favoritos</p>
        <p class="empty-text">{{ error }}</p>
        <button type="button" class="empty-cta" @click="cargarFavoritos">Reintentar</button>
      </section>

      <section
        v-else-if="favoritos.length > 0"
        class="favorites-grid"
        aria-label="Arreglos guardados en favoritos"
      >
        <article v-for="item in favoritos" :key="item.favoriteId" class="favorite-card">
          <div class="card-media">
            <RouterLink :to="`/flores/${item.id}`" class="media-link" :aria-label="item.name">
              <img :src="item.image_url" :alt="item.name" loading="lazy" />
            </RouterLink>

            <span class="card-badge">{{ item.categoryName }}</span>

            <button
              type="button"
              class="fav-btn"
              :disabled="eliminandoId === item.favoriteId"
              aria-label="Quitar de favoritos"
              @click="quitarFavorito(item.favoriteId)"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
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

          <div class="card-body">
            <div class="card-meta-row">
              <span class="meta-collection">{{ item.categoryName }}</span>
              <span class="meta-detail">
                {{ item.stock > 0 ? `${item.stock} DISPONIBLES` : 'AGOTADO' }}
              </span>
            </div>

            <h2 class="card-title">
              <RouterLink :to="`/flores/${item.id}`">{{ item.name }}</RouterLink>
            </h2>

            <p class="card-description">{{ item.description }}</p>

            <div class="card-footer">
              <div class="price-block">
                <span class="price-label">PRECIO</span>
                <span class="price-value">
                  {{ formatPrice(item.price) }} <span class="price-currency">MXN</span>
                </span>
              </div>

              <button
                type="button"
                class="add-cart-btn"
                :class="{ 'is-added': addedIds[item.id] }"
                :disabled="item.stock <= 0 || !item.is_active"
                @click="agregarAlCarrito(item)"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  aria-hidden="true"
                >
                  <path d="M6 7h12l-1 12H7L6 7Z" />
                  <path d="M9 7V5a3 3 0 1 1 6 0v2" />
                </svg>
                <span>
                  {{
                    item.stock <= 0 || !item.is_active
                      ? 'Agotado'
                      : addedIds[item.id]
                        ? 'Añadido'
                        : 'Añadir al carrito'
                  }}
                </span>
              </button>
            </div>
          </div>
        </article>
      </section>

      <!-- 3. ESTADO VACÍO -->
      <section v-else class="favorites-empty" aria-label="Sin arreglos guardados">
        <p class="empty-title">
          {{
            auth.estaLogueado
              ? 'No tienes arreglos guardados en favoritos.'
              : 'Inicia sesión para guardar y ver tus favoritos.'
          }}
        </p>
        <p class="empty-text">
          Explora nuestra colección botánica y guarda tus composiciones predilectas para encontrarlas
          rápidamente.
        </p>
        <div class="empty-actions">
          <RouterLink
            v-if="!auth.estaLogueado"
            to="/iniciar-sesion?redirect=/favoritos"
            class="empty-cta"
          >
            Iniciar sesión
          </RouterLink>
          <RouterLink to="/flores" class="empty-cta">Explorar catálogo</RouterLink>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.favorites-page {
  --z-bg-page: #faf9f6;
  --z-bg-surface: #ffffff;
  --z-bg-soft: #f8f7f4;
  --z-bg-pill-muted: #f1efea;
  --z-bg-pill-glass: rgba(255, 255, 255, 0.94);

  --z-border: #ece8e1;
  --z-border-card: #f0ece5;
  --z-border-strong: #dcd4c6;
  --z-border-btn: #e6e2da;

  --z-text-primary: #16231b;
  --z-text-secondary: #5c635e;
  --z-text-muted: #868b87;
  --z-text-meta: #727772;

  --z-accent-forest: #0f291e;
  --z-accent-terracotta: #7d4e3d;
  --z-accent-heart: #b83b48;

  --z-font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --z-font-serif: 'Playfair Display', Georgia, serif;

  --z-radius-sm: 6px;
  --z-radius-md: 8px;
  --z-radius-lg: 12px;
  --z-radius-pill: 999px;

  --z-shadow-card: 0 6px 24px rgba(15, 41, 30, 0.045);
  --z-shadow-card-hover: 0 12px 28px rgba(15, 41, 30, 0.09);
  --z-shadow-float: 0 2px 8px rgba(15, 41, 30, 0.12);

  --z-transition: 0.22s ease;

  background-color: var(--z-bg-page);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  padding: 2rem 1rem 4rem;
}

.favorites-container {
  max-width: 1180px;
  margin: 0 auto;
}

/* 1. Encabezado */
.favorites-header {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding-bottom: 1.6rem;
  border-bottom: 1px solid var(--z-border);
  margin-bottom: 2.15rem;
}

.favorites-intro {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  max-width: 560px;
}

.favorites-title {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: clamp(2.15rem, 3.4vw, 2.75rem);
  font-weight: 500;
  line-height: 1.08;
  color: var(--z-accent-forest);
}

.favorites-subtitle {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.62;
  color: var(--z-text-secondary);
}

.favorites-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem;
}

.saved-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.52rem 0.95rem;
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-pill-muted);
  color: #1f2a24;
  font-size: 0.74rem;
  font-weight: 600;
}

.saved-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--z-accent-terracotta);
}

.clear-list-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  border: none;
  border-radius: var(--z-radius-md);
  background: transparent;
  padding: 0.48rem 0.65rem;
  color: var(--z-text-secondary);
  font-family: var(--z-font-sans);
  font-size: 0.74rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    color var(--z-transition),
    background-color var(--z-transition);
}

.clear-list-btn:hover:not(:disabled) {
  color: var(--z-text-primary);
  background-color: var(--z-bg-pill-muted);
}

.clear-list-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.clear-list-btn svg {
  width: 14px;
  height: 14px;
}

/* 2. Grilla de favoritos */
.favorites-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.favorite-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border-card);
  border-radius: var(--z-radius-lg);
  overflow: hidden;
  box-shadow: var(--z-shadow-card);
  transition:
    transform var(--z-transition),
    box-shadow var(--z-transition),
    border-color var(--z-transition);
}

.favorite-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--z-shadow-card-hover);
  border-color: var(--z-border-strong);
}

.card-media {
  position: relative;
  aspect-ratio: 1 / 1.05;
  overflow: hidden;
  background-color: var(--z-bg-soft);
}

.media-link {
  display: block;
  width: 100%;
  height: 100%;
}

.media-link img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.favorite-card:hover .media-link img {
  transform: scale(1.03);
}

.card-badge {
  position: absolute;
  top: 0.85rem;
  left: 0.85rem;
  padding: 0.32rem 0.72rem;
  border-radius: var(--z-radius-pill);
  background-color: var(--z-bg-pill-glass);
  color: #243028;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  box-shadow: var(--z-shadow-float);
  pointer-events: none;
}

.fav-btn {
  position: absolute;
  top: 0.8rem;
  right: 0.8rem;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background-color: rgba(255, 255, 255, 0.95);
  color: #2c3530;
  display: grid;
  place-items: center;
  padding: 6px;
  cursor: pointer;
  box-shadow: var(--z-shadow-float);
  transition:
    transform var(--z-transition),
    color var(--z-transition),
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

.card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.05rem 1.2rem 1.2rem;
}

.card-meta-row {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.meta-collection,
.meta-detail {
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  line-height: 1.35;
}

.meta-collection {
  color: var(--z-text-meta);
}

.meta-detail {
  color: var(--z-text-muted);
  margin-left: auto;
  max-width: 52%;
  text-align: left;
}

.card-title {
  margin: 0 0 0.45rem;
  font-family: var(--z-font-serif);
  font-size: 1.12rem;
  font-weight: 700;
  line-height: 1.25;
}

.card-title a {
  color: var(--z-text-primary);
  text-decoration: none;
}

.card-title a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.card-description {
  margin: 0 0 1.15rem;
  font-size: 0.76rem;
  line-height: 1.52;
  color: var(--z-text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  margin-top: auto;
  padding: 0.78rem 0.9rem;
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-soft);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.price-block {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.price-label {
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--z-text-muted);
}

.price-value {
  font-family: var(--z-font-serif);
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--z-text-primary);
  white-space: nowrap;
}

.price-currency {
  font-family: var(--z-font-sans);
  font-size: 0.62rem;
  font-weight: 500;
  color: #7f8580;
}

.add-cart-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  padding: 0.52rem 0.85rem;
  border: 1px solid var(--z-border-btn);
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-surface);
  color: #1a251f;
  font-family: var(--z-font-sans);
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition:
    border-color var(--z-transition),
    background-color var(--z-transition),
    color var(--z-transition),
    transform var(--z-transition);
}

.add-cart-btn:hover {
  border-color: var(--z-accent-forest);
  background-color: var(--z-bg-page);
  transform: translateY(-1px);
}

.add-cart-btn.is-added {
  border-color: var(--z-accent-forest);
  background-color: var(--z-accent-forest);
  color: var(--z-bg-surface);
}

.add-cart-btn svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

/* 3. Estado vacío */
.favorites-empty {
  padding: 3.25rem 1.5rem;
  border: 1px solid var(--z-border-card);
  border-radius: var(--z-radius-lg);
  background-color: var(--z-bg-surface);
  text-align: center;
  box-shadow: var(--z-shadow-card);
}

.empty-title {
  margin: 0 0 0.5rem;
  font-family: var(--z-font-serif);
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.empty-text {
  max-width: 440px;
  margin: 0 auto 1.35rem;
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--z-text-secondary);
}

.empty-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.62rem 1.2rem;
  border-radius: var(--z-radius-sm);
  background-color: var(--z-accent-forest);
  color: var(--z-bg-surface);
  font-size: 0.76rem;
  font-weight: 600;
  text-decoration: none;
  transition: opacity var(--z-transition);
}

.empty-cta:hover {
  opacity: 0.9;
}

/* Media queries Mobile-First */
@media (min-width: 640px) {
  .favorites-page {
    padding: 2.25rem 1.5rem 4.5rem;
  }

  .favorites-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
}

@media (min-width: 768px) {
  .favorites-header {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2rem;
  }

  .favorites-toolbar {
    flex-shrink: 0;
  }
}

@media (min-width: 1024px) {
  .favorites-page {
    padding: 2.75rem 2rem 5rem;
  }

  .favorites-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.65rem;
  }
}

.favorites-page button.empty-cta {
  border: none;
  cursor: pointer;
}

.empty-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}
</style>
