<script setup>
import { computed, onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useCarritoStore } from '@/stores/carrito'
import {
  obtenerFavoritosDeUsuario,
  agregarFavorito,
  eliminarFavorito,
} from '@/services/favoritosService'
import imagenRespaldo from '@/assets/imagenes/imagenes-CatalogoVista/bouquet-rosas-red-naomi.jpg'

const auth = useAuthStore()
const carrito = useCarritoStore()

const favoritosPorProducto = ref({})
const togglingFavorito = ref(null)

const priceFormatter = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function formatPrice(valor) {
  return `$${priceFormatter.format(Number(valor) || 0)}`
}

const cartCountLabel = computed(() => {
  const total = carrito.totalPiezas
  return `${total} ${total === 1 ? 'artículo seleccionado' : 'artículos seleccionados'} en tu bolsa`
})

function esFavorito(productId) {
  return Boolean(favoritosPorProducto.value[productId])
}

onMounted(async () => {
  if (!auth.estaLogueado || !auth.userId) return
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
})

async function toggleFavorito(productId) {
  if (!auth.estaLogueado || !auth.userId) return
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
  } catch {
    // Si falla el servidor, no interrumpimos la experiencia del carrito
  } finally {
    togglingFavorito.value = null
  }
}

function disminuir(item) {
  carrito.actualizarCantidad(item.id, item.cantidad - 1)
}

function aumentar(item) {
  carrito.actualizarCantidad(item.id, item.cantidad + 1)
}
</script>

<template>
  <div class="cart-page">
    <div class="cart-container">
      <!-- 1. ENCABEZADO -->
      <header class="cart-header">
        <h1 class="cart-title">Carrito</h1>

        <p class="cart-count">
          <span class="count-dot" aria-hidden="true"></span>
          <span>{{ cartCountLabel }}</span>
        </p>
      </header>

      <!-- 2. CONTENIDO PRINCIPAL -->
      <div class="cart-layout">
        <!-- Lista / Tarjeta de artículo -->
        <section class="cart-items" aria-label="Artículos en el carrito">
          <div v-if="carrito.productos.length === 0" class="cart-empty">
            <h2 class="item-title">Tu carrito está vacío</h2>
            <p class="composition-text">
              Agrega arreglos desde el catálogo para comenzar tu pedido.
            </p>
            <RouterLink to="/flores" class="pay-btn">EXPLORAR CATÁLOGO</RouterLink>
          </div>

          <article v-for="item in carrito.productos" v-else :key="item.id" class="cart-card">
            <div class="item-media">
              <img :src="item.image_url || imagenRespaldo" :alt="item.name" />
              <span class="item-badge">
                {{ item.stock > 0 ? `${item.stock} DISPONIBLES` : 'EN BOLSA' }}
              </span>
              <button
                type="button"
                class="fav-btn"
                :class="{ 'is-fav': esFavorito(item.id) }"
                :disabled="togglingFavorito === item.id"
                :aria-label="esFavorito(item.id) ? 'Quitar de favoritos' : 'Guardar en favoritos'"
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

            <div class="item-details">
              <div class="item-top-row">
                <span class="item-collection">ZANTEDESCHIA ATELIER</span>
                <button
                  type="button"
                  class="remove-btn"
                  aria-label="Eliminar artículo"
                  @click="carrito.quitar(item.id)"
                >
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                    <path stroke-linecap="round" d="m4 4 8 8M12 4l-8 8" />
                  </svg>
                </button>
              </div>

              <h2 class="item-title">
                <RouterLink :to="`/flores/${item.id}`">{{ item.name }}</RouterLink>
              </h2>

              <div v-if="item.description" class="composition-box">
                <div class="composition-heading">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                    <circle cx="12" cy="12" r="3" />
                    <path
                      stroke-linecap="round"
                      d="M12 4a2.5 2.5 0 0 1 2.2 3.7M19.5 9.5a2.5 2.5 0 0 1-2.5 3.4M16.5 18.5a2.5 2.5 0 0 1-3.8-1M7.5 18.5a2.5 2.5 0 0 1-1.3-3.7M4.5 9.5a2.5 2.5 0 0 1 3.7-2.2"
                    />
                  </svg>
                  <span>COMPOSICIÓN Y VARIEDAD</span>
                </div>
                <p class="composition-text">{{ item.description }}</p>
              </div>

              <div class="item-divider" aria-hidden="true"></div>

              <div class="quantity-price-row">
                <div class="quantity-wrap">
                  <span class="meta-label">CANTIDAD:</span>
                  <div class="qty-stepper">
                    <button
                      type="button"
                      class="qty-btn"
                      aria-label="Disminuir cantidad"
                      @click="disminuir(item)"
                    >
                      −
                    </button>
                    <span class="qty-value">{{ item.cantidad }}</span>
                    <button
                      type="button"
                      class="qty-btn"
                      aria-label="Aumentar cantidad"
                      :disabled="item.stock > 0 && item.cantidad >= item.stock"
                      @click="aumentar(item)"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div class="price-wrap">
                  <span class="price-caption">PRECIO POR PIEZA</span>
                  <div class="price-row">
                    <span class="price-currency">MXN</span>
                    <span class="price-value">{{ formatPrice(item.price) }}</span>
                  </div>
                  <span class="item-subtotal-caption">
                    Subtotal: {{ formatPrice(item.price * item.cantidad) }} MXN
                  </span>
                </div>
              </div>
            </div>
          </article>
        </section>

        <!-- Barra lateral de acciones -->
        <aside class="cart-sidebar" aria-label="Opciones del carrito">
          <div v-if="carrito.productos.length > 0" class="cart-summary-box">
            <div class="summary-line">
              <span>Piezas</span>
              <span>{{ carrito.totalPiezas }}</span>
            </div>
            <div class="summary-total-line">
              <span>Total</span>
              <span>{{ formatPrice(carrito.total) }} MXN</span>
            </div>
            <RouterLink to="/compra/entrega" class="pay-btn sidebar-pay-btn">PAGAR</RouterLink>
            <RouterLink to="/flores" class="continue-link sidebar-continue">
              ← Continuar comprando
            </RouterLink>
          </div>

          <button
            type="button"
            class="utility-btn restore-btn"
            :disabled="!carrito.ultimoEliminado"
            @click="carrito.restaurarUltimo"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="M6 7h12l-1 12H7L6 7Z" />
              <path d="M9 7V5a3 3 0 1 1 6 0v2" />
            </svg>
            <span>RESTAURAR EL ÚLTIMO ARTÍCULO</span>
          </button>

          <button
            type="button"
            class="utility-btn clear-btn"
            :disabled="carrito.productos.length === 0"
            @click="carrito.vaciar"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="M6 7h12l-1 12H7L6 7Z" />
              <path d="M9 7V5a3 3 0 1 1 6 0v2" />
            </svg>
            <span>LIMPIAR CARRITO</span>
          </button>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
:global(:root) {
  --z-bg-page: #f7f5f0;
  --z-bg-surface: #ffffff;
  --z-bg-soft: #f5f2eb;
  --z-bg-stepper: #f0ede5;
  --z-bg-pill: rgba(255, 255, 255, 0.94);

  --z-border: #eae4da;
  --z-border-strong: #dcd4c6;

  --z-text-primary: #1a241e;
  --z-text-secondary: #5e6560;
  --z-text-muted: #8b8f8b;

  --z-accent-forest: #0e2e1d;
  --z-accent-forest-hover: #17442c;
  --z-accent-terracotta: #8e563d;
  --z-accent-blush-bg: #fae9e3;
  --z-accent-blush-text: #8c523c;
  --z-accent-restore: #dcdbd7;
  --z-accent-restore-hover: #cfceca;
  --z-accent-clear: #fa7b7f;
  --z-accent-clear-hover: #f26469;

  --z-font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --z-font-serif: 'Playfair Display', Georgia, serif;

  --z-radius-sm: 6px;
  --z-radius-md: 10px;
  --z-radius-lg: 14px;
  --z-radius-pill: 999px;

  --z-shadow-card: 0 4px 20px rgba(14, 46, 29, 0.04);
  --z-shadow-float: 0 2px 8px rgba(14, 46, 29, 0.14);

  --z-transition: 0.22s ease;
}

.cart-page {
  background-color: var(--z-bg-page);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  padding: 2rem 1rem 4rem;
}

.cart-container {
  max-width: 1180px;
  margin: 0 auto;
}

/* 1. Encabezado */
.cart-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1.1rem;
  border-bottom: 1px solid var(--z-border);
  margin-bottom: 2rem;
}

.cart-title {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: clamp(2rem, 3.2vw, 2.55rem);
  font-weight: 500;
  line-height: 1.1;
  color: var(--z-accent-forest);
}

.cart-count {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.84rem;
  color: var(--z-text-secondary);
}

.count-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--z-accent-terracotta);
}

/* 2. Layout principal */
.cart-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
  align-items: start;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cart-card {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.35rem;
  padding: 1.35rem;
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-lg);
  box-shadow: var(--z-shadow-card);
}

/* Imagen del artículo */
.item-media {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: var(--z-radius-sm);
  overflow: hidden;
  background-color: var(--z-bg-soft);
}

.item-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.item-badge {
  position: absolute;
  top: 0.65rem;
  left: 0.65rem;
  padding: 0.25rem 0.58rem;
  border-radius: 4px;
  background-color: var(--z-bg-pill);
  color: var(--z-text-primary);
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-shadow: var(--z-shadow-float);
}

.fav-btn {
  position: absolute;
  top: 0.6rem;
  right: 0.6rem;
  width: 28px;
  height: 28px;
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
  color: var(--z-accent-terracotta);
}

.fav-btn svg {
  width: 100%;
  height: 100%;
}

/* Detalle del artículo */
.item-details {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  min-width: 0;
}

.item-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.item-collection {
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--z-accent-terracotta);
}

.remove-btn {
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  color: var(--z-text-muted);
  display: grid;
  place-items: center;
  cursor: pointer;
  padding: 0;
  transition: color var(--z-transition);
}

.remove-btn:hover {
  color: var(--z-text-primary);
}

.remove-btn svg {
  width: 14px;
  height: 14px;
}

.item-title {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: clamp(1.3rem, 2.1vw, 1.55rem);
  font-weight: 500;
  line-height: 1.2;
  color: var(--z-text-primary);
}

.composition-box {
  padding: 0.85rem 1rem;
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-soft);
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.composition-heading {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--z-text-muted);
}

.composition-heading svg {
  width: 13px;
  height: 13px;
  color: var(--z-accent-terracotta);
}

.composition-text {
  margin: 0;
  font-size: 0.8rem;
  line-height: 1.55;
  color: var(--z-text-secondary);
}

.occasion-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
}

.meta-label {
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--z-text-muted);
}

.occasion-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  padding: 0.3rem 0.72rem;
  border-radius: var(--z-radius-pill);
  background-color: var(--z-accent-blush-bg);
  color: var(--z-accent-blush-text);
  font-size: 0.7rem;
  font-weight: 500;
}

.occasion-pill svg {
  width: 12px;
  height: 12px;
}

.item-divider {
  border-top: 1px dashed var(--z-border);
  margin: 0.15rem 0;
}

.quantity-price-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.quantity-wrap {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.qty-stepper {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-stepper);
  overflow: hidden;
}

.qty-btn {
  width: 30px;
  height: 30px;
  border: none;
  background: transparent;
  color: var(--z-text-primary);
  font-size: 0.9rem;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background-color var(--z-transition);
}

.qty-btn:hover {
  background-color: var(--z-border);
}

.qty-value {
  min-width: 26px;
  text-align: center;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--z-text-primary);
}

.price-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.15rem;
  margin-left: auto;
}

.price-caption {
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--z-text-muted);
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
}

.price-currency {
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--z-accent-terracotta);
}

.price-value {
  font-family: var(--z-font-serif);
  font-size: 1.45rem;
  font-weight: 600;
  line-height: 1;
  color: var(--z-accent-forest);
}

.card-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1.5rem;
  margin-top: 0.35rem;
}

.continue-link {
  font-size: 0.74rem;
  font-weight: 500;
  line-height: 1.35;
  color: var(--z-accent-terracotta);
  text-decoration: none;
  text-align: left;
  transition: opacity var(--z-transition);
}

.continue-link:hover {
  opacity: 0.75;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.pay-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 108px;
  padding: 0.72rem 1.75rem;
  border-radius: 4px;
  background-color: var(--z-accent-forest);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transition: background-color var(--z-transition), transform var(--z-transition);
}

.pay-btn:hover {
  background-color: var(--z-accent-forest-hover);
  transform: translateY(-1px);
}

/* Barra lateral de opciones */
.cart-sidebar {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.utility-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.85rem 1.15rem;
  border: none;
  border-radius: var(--z-radius-sm);
  font-family: var(--z-font-sans);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color var(--z-transition), transform var(--z-transition);
}

.utility-btn:hover {
  transform: translateY(-1px);
}

.utility-btn svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

.restore-btn {
  background-color: var(--z-accent-restore);
  color: var(--z-text-primary);
}

.restore-btn:hover {
  background-color: var(--z-accent-restore-hover);
}

.clear-btn {
  background-color: var(--z-accent-clear);
  color: var(--z-text-primary);
}

.clear-btn:hover {
  background-color: var(--z-accent-clear-hover);
}

/* Media queries Mobile-First */
@media (min-width: 640px) {
  .cart-page {
    padding: 2.25rem 1.5rem 4.5rem;
  }

  .cart-header {
    flex-direction: row;
    align-items: flex-end;
  }

  .cart-card {
    grid-template-columns: 220px 1fr;
    gap: 1.65rem;
    padding: 1.5rem;
  }
}

@media (min-width: 768px) {
  .cart-card {
    grid-template-columns: 240px 1fr;
    padding: 1.65rem;
  }
}

@media (min-width: 1024px) {
  .cart-page {
    padding: 2.75rem 2rem 5rem;
  }

  .cart-layout {
    grid-template-columns: 1fr 310px;
    gap: 2.25rem;
  }
}

.fav-btn.is-fav {
  color: #c0392b;
}

.item-title a {
  color: inherit;
  text-decoration: none;
}

.item-title a:hover {
  text-decoration: underline;
}

.item-subtotal-caption {
  display: block;
  margin-top: 0.2rem;
  font-size: 0.72rem;
  color: var(--z-text-secondary);
}

.cart-empty {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-lg);
  padding: 3rem 1.5rem;
  text-align: center;
  box-shadow: var(--z-shadow-card);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
}

.cart-summary-box {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-lg);
  padding: 1.35rem;
  box-shadow: var(--z-shadow-card);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.summary-line,
.summary-total-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.88rem;
  color: var(--z-text-secondary);
}

.summary-total-line {
  padding-top: 0.65rem;
  border-top: 1px solid var(--z-border);
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--z-accent-forest);
}

.sidebar-pay-btn {
  width: 100%;
  text-align: center;
}

.sidebar-continue {
  text-align: center;
}

.utility-btn:disabled,
.qty-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
