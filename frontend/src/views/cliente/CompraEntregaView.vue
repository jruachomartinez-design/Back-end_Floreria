<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCarritoStore } from '@/stores/carrito'
import { obtenerDireccionesDeUsuario } from '@/services/direccionesService'
import imagenRespaldo from '@/assets/imagenes/imagenes-CatalogoVista/bouquet-rosas-red-naomi.jpg'

const ATELIER_DIRECCION = {
  street: 'Blvd. Independencia',
  number: '1420',
  neighborhood: 'Campestre',
  city: 'Torreón',
}

const COSTO_ENVIO_DOMICILIO = 120

const franjasHorarias = [
  'Tarde: 14:00 — 19:00 hrs',
  'Mañana: 09:00 — 13:00 hrs',
  'Express: 11:00 — 14:00 hrs',
]

function obtenerFechaHoyISO() {
  const ahora = new Date()
  const y = ahora.getFullYear()
  const m = String(ahora.getMonth() + 1).padStart(2, '0')
  const d = String(ahora.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const router = useRouter()
const auth = useAuthStore()
const carrito = useCarritoStore()

const hoyISO = obtenerFechaHoyISO()
const prev = carrito.datosEntrega

const modalidad = ref(prev?.modalidad || 'atelier')
const direccionesGuardadas = ref([])
const customerAddressIdSeleccionado = ref(prev?.customerAddressId ?? null)

const direccion = reactive({
  street: prev?.modalidad === 'domicilio' ? prev.delivery_street || '' : '',
  number: prev?.modalidad === 'domicilio' ? prev.delivery_number || '' : '',
  neighborhood: prev?.modalidad === 'domicilio' ? prev.delivery_neighborhood || '' : '',
  city: prev?.modalidad === 'domicilio' ? prev.delivery_city || 'Torreón' : 'Torreón',
})

const fechaEntrega = ref(prev?.fechaEntrega || hoyISO)
const franjaHoraria = ref(prev?.franjaHoraria || franjasHorarias[0])
const error = ref('')

const priceFormatter = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function formatPrice(valor) {
  return `$${priceFormatter.format(Number(valor) || 0)}`
}

const costoEnvio = computed(() =>
  modalidad.value === 'domicilio' ? COSTO_ENVIO_DOMICILIO : 0,
)

const totalPagar = computed(() => carrito.total + costoEnvio.value)

const itemCountLabel = computed(() => {
  const total = carrito.totalPiezas
  return `${total} ${total === 1 ? 'Ítem' : 'Ítems'}`
})

onMounted(async () => {
  if (!auth.estaLogueado || !auth.userId) return
  try {
    const lista = await obtenerDireccionesDeUsuario(auth.userId)
    direccionesGuardadas.value = lista.filter((ca) => ca.address)
  } catch {
    direccionesGuardadas.value = []
  }
})

function seleccionarDireccionGuardada(ca) {
  customerAddressIdSeleccionado.value = ca.id
  direccion.street = ca.address.street || ''
  direccion.number = ca.address.number || ''
  direccion.neighborhood = ca.address.neighborhood || ''
  direccion.city = ca.address.city || ''
  error.value = ''
}

function alEditarCampoDireccion() {
  customerAddressIdSeleccionado.value = null
}

function continuarAPago() {
  error.value = ''

  if (carrito.productos.length === 0) {
    error.value = 'Tu carrito está vacío. Agrega al menos un arreglo antes de continuar.'
    return
  }

  if (!fechaEntrega.value) {
    error.value = 'Selecciona una fecha de entrega.'
    return
  }

  let street = ATELIER_DIRECCION.street
  let number = ATELIER_DIRECCION.number
  let neighborhood = ATELIER_DIRECCION.neighborhood
  let city = ATELIER_DIRECCION.city

  if (modalidad.value === 'domicilio') {
    street = direccion.street.trim()
    number = direccion.number.trim()
    neighborhood = direccion.neighborhood.trim()
    city = direccion.city.trim()

    if (!street || !number || !neighborhood || !city) {
      error.value = 'Completa calle, número, colonia y ciudad para el envío a domicilio.'
      return
    }
    if (number.length > 10) {
      error.value = 'El número exterior/interior no debe exceder 10 caracteres.'
      return
    }
  }

  carrito.guardarDatosEntrega({
    modalidad: modalidad.value,
    fechaEntrega: fechaEntrega.value,
    franjaHoraria: franjaHoraria.value,
    costoEnvio: costoEnvio.value,
    customerAddressId: modalidad.value === 'domicilio' ? customerAddressIdSeleccionado.value : null,
    delivery_street: street,
    delivery_number: number,
    delivery_neighborhood: neighborhood,
    delivery_city: city,
  })

  router.push({ name: 'compra-pago' })
}
</script>

<template>
  <div class="delivery-page">
    <div class="delivery-container">
      <div class="delivery-layout">
        <!-- COLUMNA IZQUIERDA -->
        <div class="delivery-main">
          <header class="delivery-header">
            <h1 class="delivery-title">Detalles de Entrega</h1>
            <p class="delivery-subtitle">
              Cuidamos cada flor desde nuestro taller en Torreón hasta las manos.
            </p>
          </header>

          <!-- Selector de modalidad: Recoger en Atelier vs Envío a Domicilio -->
          <div class="delivery-modes" role="radiogroup" aria-label="Modalidad de entrega">
            <button
              type="button"
              class="delivery-card atelier-card mode-card"
              :class="{ 'is-active': modalidad === 'atelier' }"
              @click="modalidad = 'atelier'"
            >
              <div class="card-heading-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M4 10V6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5V10M3 10h18v1.5a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-6 0V10ZM5 13.5V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5.5"
                  />
                </svg>
                <h2>Recoger en Atelier</h2>
              </div>

              <p class="atelier-address">Blvd. Independencia #1420, Col. Campestre, Torreón.</p>
              <p class="atelier-note">Sin costo adicional ($0.00 MXN).</p>
            </button>

            <button
              type="button"
              class="delivery-card atelier-card mode-card"
              :class="{ 'is-active': modalidad === 'domicilio' }"
              @click="modalidad = 'domicilio'"
            >
              <div class="card-heading-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M3 7h11v10H3V7Zm11 3h4l3 3v4h-7v-7ZM7 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"
                  />
                </svg>
                <h2>Envío a Domicilio</h2>
              </div>

              <p class="atelier-address">Entrega climatizada en Torreón y La Laguna.</p>
              <p class="atelier-note">$120.00 MXN por envío protegido.</p>
            </button>
          </div>

          <!-- Dirección de entrega (solo si elige domicilio) -->
          <section
            v-if="modalidad === 'domicilio'"
            class="delivery-card schedule-card"
            aria-label="Dirección de envío"
          >
            <div class="schedule-header">
              <div class="schedule-heading">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"
                  />
                  <circle cx="12" cy="10" r="2.2" />
                </svg>
                <h2>Dirección de Entrega</h2>
              </div>
              <span class="freshness-label">Requerida para el envío</span>
            </div>

            <div v-if="direccionesGuardadas.length > 0" class="saved-addresses">
              <span class="field-label">TUS DIRECCIONES GUARDADAS</span>
              <div class="saved-addresses-list">
                <button
                  v-for="ca in direccionesGuardadas"
                  :key="ca.id"
                  type="button"
                  class="saved-addr-btn"
                  :class="{ 'is-active': customerAddressIdSeleccionado === ca.id }"
                  @click="seleccionarDireccionGuardada(ca)"
                >
                  {{ ca.address.street }} #{{ ca.address.number }}, {{ ca.address.neighborhood }},
                  {{ ca.address.city }}
                </button>
              </div>
            </div>

            <div class="schedule-grid">
              <div class="field-group">
                <label for="dir-calle" class="field-label">CALLE *</label>
                <input
                  id="dir-calle"
                  v-model="direccion.street"
                  type="text"
                  maxlength="100"
                  placeholder="Ej. Blvd. Independencia"
                  class="field-control"
                  @input="alEditarCampoDireccion"
                />
              </div>

              <div class="field-group">
                <label for="dir-numero" class="field-label">NÚMERO *</label>
                <input
                  id="dir-numero"
                  v-model="direccion.number"
                  type="text"
                  maxlength="10"
                  placeholder="Ej. 1420"
                  class="field-control"
                  @input="alEditarCampoDireccion"
                />
              </div>

              <div class="field-group">
                <label for="dir-colonia" class="field-label">COLONIA *</label>
                <input
                  id="dir-colonia"
                  v-model="direccion.neighborhood"
                  type="text"
                  maxlength="80"
                  placeholder="Ej. Campestre"
                  class="field-control"
                  @input="alEditarCampoDireccion"
                />
              </div>

              <div class="field-group">
                <label for="dir-ciudad" class="field-label">CIUDAD *</label>
                <input
                  id="dir-ciudad"
                  v-model="direccion.city"
                  type="text"
                  maxlength="60"
                  placeholder="Ej. Torreón"
                  class="field-control"
                  @input="alEditarCampoDireccion"
                />
              </div>
            </div>
          </section>

          <!-- Tarjeta Horario & Fecha -->
          <section class="delivery-card schedule-card" aria-label="Horario y fecha de entrega">
            <div class="schedule-header">
              <div class="schedule-heading">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path stroke-linecap="round" d="M12 7v5l3 2" />
                </svg>
                <h2>Horario &amp; Fecha de Corte y Entrega</h2>
              </div>

              <span class="freshness-label">Frescura Garantizada</span>
            </div>

            <div class="schedule-grid">
              <div class="field-group">
                <label for="fecha-entrega" class="field-label">FECHA DE ENTREGA *</label>
                <input
                  id="fecha-entrega"
                  v-model="fechaEntrega"
                  type="date"
                  :min="hoyISO"
                  class="field-control"
                />
                <p class="field-hint field-hint-warm">
                  Entregas el mismo día ordenando antes de las 13:00 hrs
                </p>
              </div>

              <div class="field-group">
                <label for="franja-horaria" class="field-label">FRANJA HORARIA PREFERIDA *</label>
                <div class="select-wrap">
                  <select id="franja-horaria" v-model="franjaHoraria" class="field-control field-select">
                    <option v-for="franja in franjasHorarias" :key="franja" :value="franja">
                      {{ franja }}
                    </option>
                  </select>
                </div>
                <p class="field-hint">
                  Rutas agrupadas por zona para proteger la hidratación botánica.
                </p>
              </div>
            </div>
          </section>

          <p v-if="error" class="delivery-error" role="alert">{{ error }}</p>

          <!-- Acciones inferiores -->
          <div class="delivery-actions">
            <RouterLink to="/carrito" class="back-link">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 8H3m0 0 4-4M3 8l4 4" />
              </svg>
              <span>Volver a Revisar Carrito</span>
            </RouterLink>

            <button
              type="button"
              class="next-btn"
              :disabled="carrito.productos.length === 0"
              @click="continuarAPago"
            >
              <span>Continuar a Método de Pago</span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 8h10m0 0L9 4m4 4-4 4" />
              </svg>
            </button>
          </div>
        </div>

        <!-- COLUMNA DERECHA: RESUMEN -->
        <aside class="delivery-sidebar" aria-label="Resumen del pedido">
          <div class="summary-card">
            <div class="summary-header">
              <h2>Resumen del Pedido</h2>
              <span class="item-count-pill">{{ itemCountLabel }}</span>
            </div>

            <div v-if="carrito.productos.length === 0" class="summary-empty">
              <p>No tienes artículos en tu carrito.</p>
              <RouterLink to="/flores" class="back-link">Ir al catálogo</RouterLink>
            </div>

            <template v-else>
              <div v-for="item in carrito.productos" :key="item.id" class="summary-item">
                <div class="summary-thumb">
                  <img :src="item.image_url || imagenRespaldo" :alt="item.name" />
                </div>

                <div class="summary-item-info">
                  <span class="summary-eyebrow">ZANTEDESCHIA ATELIER</span>
                  <h3 class="summary-item-name">{{ item.name }}</h3>
                  <p v-if="item.description" class="summary-item-detail">{{ item.description }}</p>

                  <div class="summary-item-meta">
                    <span class="summary-qty">Cant: {{ item.cantidad }}</span>
                    <span class="summary-item-price">
                      {{ formatPrice(item.price * item.cantidad) }}
                      <span class="summary-currency">MXN</span>
                    </span>
                  </div>
                </div>
              </div>
            </template>

            <div class="summary-breakdown">
              <div class="breakdown-row">
                <span>Subtotal Flores</span>
                <span class="breakdown-value">{{ formatPrice(carrito.total) }} MXN</span>
              </div>

              <div class="breakdown-row">
                <span class="breakdown-with-icon">
                  <span>
                    {{
                      modalidad === 'domicilio'
                        ? 'Envío Climatizado Torreón'
                        : 'Recolección en Atelier'
                    }}
                  </span>
                </span>
                <span :class="modalidad === 'domicilio' ? 'breakdown-value' : 'breakdown-free'">
                  {{ modalidad === 'domicilio' ? `${formatPrice(costoEnvio)} MXN` : 'Sin costo' }}
                </span>
              </div>

              <div class="breakdown-row">
                <span>Tarjeta Caligrafiada</span>
                <span class="breakdown-free">Sin costo</span>
              </div>
            </div>

            <div class="summary-total">
              <div class="total-label-block">
                <span class="total-label">Total a Pagar</span>
                <span class="total-tax-note">Impuestos de ley incluidos</span>
              </div>

              <div class="total-amount-block">
                <span class="total-amount">{{ formatPrice(totalPagar) }}</span>
                <span class="total-currency">MXN</span>
              </div>
            </div>
          </div>

          <div class="help-card">
            <div class="help-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 13v-1a8 8 0 0 1 16 0v1" />
                <rect x="3" y="12" width="3.5" height="6" rx="1.5" />
                <rect x="17.5" y="12" width="3.5" height="6" rx="1.5" />
                <path stroke-linecap="round" d="M17.5 18a3.5 3.5 0 0 1-3.5 3h-2" />
              </svg>
            </div>

            <div class="help-copy">
              <p class="help-title">¿Dudas con tu entrega?</p>
              <p class="help-text">
                Contáctanos vía WhatsApp al <strong>871 720 4400</strong>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
:global(:root) {
  --z-bg-page: #f7f5f0;
  --z-bg-surface: #ffffff;
  --z-bg-input: #f2efe8;
  --z-bg-help: #efece4;
  --z-bg-blush: #f7e6de;

  --z-border: #eae4da;
  --z-border-strong: #ddd6c8;

  --z-text-primary: #1a241e;
  --z-text-secondary: #5c635e;
  --z-text-muted: #8b8f8b;

  --z-accent-forest: #173322;
  --z-accent-forest-hover: #214730;
  --z-accent-terracotta: #8e563d;

  --z-font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --z-font-serif: 'Playfair Display', Georgia, serif;

  --z-radius-sm: 6px;
  --z-radius-md: 10px;
  --z-radius-lg: 14px;
  --z-radius-pill: 999px;

  --z-shadow-card: 0 4px 20px rgba(23, 51, 34, 0.04);
  --z-shadow-summary: 0 10px 28px rgba(23, 51, 34, 0.06);

  --z-transition: 0.22s ease;
}

.delivery-page {
  background-color: var(--z-bg-page);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  padding: 2rem 1rem 4rem;
}

.delivery-container {
  max-width: 1180px;
  margin: 0 auto;
}

.delivery-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: start;
}

/* Columna izquierda */
.delivery-main {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.delivery-header {
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--z-border);
}

.delivery-title {
  margin: 0 0 0.45rem;
  font-family: var(--z-font-serif);
  font-size: clamp(2rem, 3.2vw, 2.5rem);
  font-weight: 500;
  line-height: 1.1;
  color: var(--z-accent-forest);
}

.delivery-subtitle {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--z-text-secondary);
}

.delivery-card {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  padding: 1.4rem 1.35rem;
  box-shadow: var(--z-shadow-card);
}

/* Tarjeta Recoger en Atelier */
.card-heading-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.5rem;
}

.card-heading-row svg {
  width: 18px;
  height: 18px;
  color: var(--z-accent-forest);
  flex-shrink: 0;
}

.card-heading-row h2 {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: 1.18rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.atelier-address,
.atelier-note {
  margin: 0;
  font-size: 0.78rem;
  line-height: 1.6;
  color: var(--z-text-secondary);
}

/* Tarjeta Horario y Fecha */
.schedule-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--z-border);
  margin-bottom: 1.25rem;
}

.schedule-heading {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.schedule-heading svg {
  width: 18px;
  height: 18px;
  color: var(--z-accent-terracotta);
  flex-shrink: 0;
}

.schedule-heading h2 {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: 1.12rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.freshness-label {
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--z-text-secondary);
}

.schedule-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field-label {
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--z-text-secondary);
}

.field-control {
  width: 100%;
  padding: 0.8rem 0.95rem;
  border: 1px solid transparent;
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-input);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  font-size: 0.85rem;
  font-weight: 500;
  transition: border-color var(--z-transition), background-color var(--z-transition);
}

.field-control:focus {
  outline: none;
  border-color: var(--z-accent-forest);
  background-color: var(--z-bg-surface);
}

.field-select {
  cursor: pointer;
}

.field-hint {
  margin: 0;
  font-size: 0.68rem;
  line-height: 1.45;
  color: var(--z-text-muted);
}

.field-hint-warm {
  color: var(--z-accent-terracotta);
}

/* Acciones inferiores */
.delivery-actions {
  display: flex;
  flex-direction: column-reverse;
  align-items: stretch;
  gap: 1rem;
  padding-top: 0.5rem;
}

.back-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  color: var(--z-text-secondary);
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 500;
  transition: color var(--z-transition);
}

.back-link:hover {
  color: var(--z-accent-forest);
}

.back-link svg {
  width: 14px;
  height: 14px;
}

.next-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  padding: 0.92rem 1.75rem;
  border-radius: var(--z-radius-sm);
  background-color: var(--z-accent-forest);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 500;
  transition: background-color var(--z-transition), transform var(--z-transition);
}

.next-btn:hover {
  background-color: var(--z-accent-forest-hover);
  transform: translateY(-1px);
}

.next-btn svg {
  width: 14px;
  height: 14px;
}

/* Columna derecha: Resumen */
.delivery-sidebar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.summary-card {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-md);
  padding: 1.4rem;
  box-shadow: var(--z-shadow-summary);
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.summary-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid var(--z-border);
}

.summary-header h2 {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.item-count-pill {
  padding: 0.22rem 0.6rem;
  border-radius: var(--z-radius-pill);
  background-color: var(--z-bg-blush);
  color: var(--z-accent-terracotta);
  font-size: 0.68rem;
  font-weight: 600;
}

.summary-item {
  display: grid;
  grid-template-columns: 74px 1fr;
  gap: 0.95rem;
  padding-bottom: 1.2rem;
  border-bottom: 1px solid var(--z-border);
}

.summary-thumb {
  width: 74px;
  height: 74px;
  border-radius: var(--z-radius-sm);
  overflow: hidden;
  background-color: var(--z-bg-input);
}

.summary-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.summary-item-info {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.summary-eyebrow {
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--z-accent-terracotta);
}

.summary-item-name {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: 0.98rem;
  font-weight: 600;
  line-height: 1.25;
  color: var(--z-accent-forest);
}

.summary-item-detail {
  margin: 0;
  font-size: 0.72rem;
  color: var(--z-text-secondary);
}

.summary-item-meta {
  margin-top: auto;
  padding-top: 0.35rem;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
}

.summary-qty {
  font-size: 0.7rem;
  color: var(--z-text-muted);
}

.summary-item-price {
  font-family: var(--z-font-serif);
  font-size: 1rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.summary-currency {
  font-family: var(--z-font-sans);
  font-size: 0.58rem;
  font-weight: 500;
  color: var(--z-text-muted);
}

.summary-breakdown {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding-bottom: 1.1rem;
  border-bottom: 1px solid var(--z-border);
}

.breakdown-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.78rem;
  color: var(--z-text-secondary);
}

.breakdown-with-icon {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.breakdown-with-icon svg {
  width: 13px;
  height: 13px;
  color: var(--z-text-muted);
  flex-shrink: 0;
}

.breakdown-value {
  font-weight: 500;
  color: var(--z-text-primary);
}

.breakdown-free {
  font-weight: 500;
  color: var(--z-accent-terracotta);
}

.summary-total {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.total-label-block {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.total-label {
  font-family: var(--z-font-serif);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.total-tax-note {
  font-size: 0.66rem;
  line-height: 1.3;
  color: var(--z-text-muted);
}

.total-amount-block {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.15rem;
}

.total-amount {
  font-family: var(--z-font-serif);
  font-size: 1.55rem;
  font-weight: 600;
  line-height: 1;
  color: var(--z-accent-forest);
}

.total-currency {
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--z-accent-terracotta);
}

/* Tarjeta de ayuda WhatsApp */
.help-card {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1rem 1.2rem;
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-help);
}

.help-icon {
  color: var(--z-accent-forest);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.help-icon svg {
  width: 20px;
  height: 20px;
}

.help-copy {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.help-title {
  margin: 0;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--z-accent-forest);
}

.help-text {
  margin: 0;
  font-size: 0.72rem;
  color: var(--z-text-secondary);
}

.help-text strong {
  font-weight: 600;
  color: var(--z-text-primary);
}

/* Media queries Mobile-First */
@media (min-width: 640px) {
  .delivery-page {
    padding: 2.25rem 1.5rem 4.5rem;
  }

  .delivery-card {
    padding: 1.65rem 1.75rem;
  }

  .schedule-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.35rem;
  }

  .delivery-actions {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

@media (min-width: 1024px) {
  .delivery-page {
    padding: 2.75rem 2rem 5rem;
  }

  .delivery-layout {
    grid-template-columns: 1fr 360px;
    gap: 2.5rem;
  }

  .delivery-sidebar {
    position: sticky;
    top: 1.5rem;
  }
}

.delivery-modes {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .delivery-modes {
    grid-template-columns: repeat(2, 1fr);
  }
}

.mode-card {
  text-align: left;
  cursor: pointer;
  border: 1.5px solid var(--z-border);
  transition: border-color var(--z-transition), box-shadow var(--z-transition);
}

.mode-card.is-active {
  border-color: var(--z-accent-forest);
  box-shadow: 0 6px 22px rgba(23, 51, 34, 0.1);
}

.saved-addresses {
  margin-bottom: 1.15rem;
}

.saved-addresses-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.45rem;
}

.saved-addr-btn {
  background-color: var(--z-bg-input);
  border: 1px solid var(--z-border-strong);
  border-radius: var(--z-radius-sm);
  padding: 0.45rem 0.75rem;
  font-size: 0.78rem;
  color: var(--z-text-primary);
  cursor: pointer;
  text-align: left;
}

.saved-addr-btn.is-active {
  border-color: var(--z-accent-forest);
  background-color: var(--z-accent-forest);
  color: #ffffff;
}

.delivery-error {
  margin: 0;
  color: #8b2635;
  font-size: 0.85rem;
  font-weight: 500;
}

.summary-empty {
  padding: 1.25rem 0;
  font-size: 0.85rem;
  color: var(--z-text-secondary);
}

.next-btn {
  border: none;
  cursor: pointer;
}

.next-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
