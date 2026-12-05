<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCarritoStore } from '@/stores/carrito'
import {
  obtenerDirecciones,
  crearDireccion,
  obtenerDireccionesDeUsuario,
  vincularDireccionCliente,
} from '@/services/direccionesService'
import { crearPedido, crearArticuloPedido } from '@/services/pedidosService'

import bouquetRosasRedNaomi from '@/assets/imagenes/imagenes-CatalogoVista/bouquet-rosas-red-naomi.jpg'

const router = useRouter()
const auth = useAuthStore()
const carrito = useCarritoStore()

const METODOS_PAGO = [
  { id: 'tarjeta', label: 'Tarjeta\nBancaria' },
  { id: 'mercadopago', label: 'Mercado Pago\n/ PP' },
  { id: 'oxxo', label: 'Efectivo OXXO' },
  { id: 'caja', label: 'Pagar en caja' },
]

const TARJETAS_ACEPTADAS = ['VISA', 'MASTERCARD', 'AMEX']

const BENEFICIOS_ATELIER = [
  { id: 'hidratacion', label: 'Hidratación Pro-Long en viaje', tag: 'Incluido' },
  { id: 'caligrafia', label: 'Caligrafía en papel de algodón', tag: 'Cortesía' },
  { id: 'nutrientes', label: 'Sobre de nutrientes florales', tag: 'Incluido' },
]

const metodoSeleccionado = ref('tarjeta')
const mostrarCvv = ref(false)
const promoAbierta = ref(false)
const codigoPromo = ref('')
const mensajePromo = ref('')
const procesando = ref(false)
const errorPago = ref('')

const costoTarjeta = ref(0)
const descuento = ref(0)

const formTarjeta = reactive({
  numero: '',
  titular: '',
  vencimiento: '',
  cvv: '',
  guardarTarjeta: true,
})

const datosEntrega = computed(() => carrito.datosEntrega)

const articulosResumen = computed(() =>
  carrito.productos.map((item) => ({
    id: item.id,
    edition: 'ZANTEDESCHIA ATELIER',
    name: item.name,
    description:
      item.description ||
      'Arreglo floral fresco preparado artesanalmente con hidratación prolongada.',
    stemBadge: item.stock > 0 ? `${item.stock} disp.` : 'Atelier',
    price: Number(item.price) || 0,
    cantidad: Number(item.cantidad) || 1,
    image_url: item.image_url || bouquetRosasRedNaomi,
  })),
)

const costoEnvio = computed(() => Number(datosEntrega.value?.costoEnvio ?? 0))

const totalArticulos = computed(() =>
  articulosResumen.value.reduce((suma, item) => suma + item.cantidad, 0),
)

const articulosBadgeLabel = computed(
  () => `${totalArticulos.value} ${totalArticulos.value === 1 ? 'Artículo' : 'Artículos'}`,
)

const subtotalFlores = computed(() =>
  articulosResumen.value.reduce((suma, item) => suma + Number(item.price) * item.cantidad, 0),
)

const totalFinal = computed(() =>
  Math.max(0, subtotalFlores.value + costoEnvio.value + costoTarjeta.value - descuento.value),
)

const puedeConfirmar = computed(
  () => articulosResumen.value.length > 0 && Boolean(datosEntrega.value) && !procesando.value,
)

const priceFormatter = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function formatPrice(valor) {
  return `$${priceFormatter.format(Number(valor) || 0)}`
}

function formatearNumeroTarjeta(event) {
  const digits = event.target.value.replace(/\D/g, '').slice(0, 16)
  const formatted = digits.replace(/(\d{4})(?=\d)/g, '$1 ')
  formTarjeta.numero = formatted
  event.target.value = formatted
}

function formatearVencimiento(event) {
  const digits = event.target.value.replace(/\D/g, '').slice(0, 4)
  const formatted = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
  formTarjeta.vencimiento = formatted
  event.target.value = formatted
}

function aplicarCodigoPromo() {
  const codigo = codigoPromo.value.trim().toUpperCase()
  if (!codigo) {
    mensajePromo.value = 'Ingresa un código de cortesía válido.'
    return
  }
  mensajePromo.value = 'Los códigos de cortesía aún no están disponibles en el servidor.'
}

async function asegurarCustomerAddressId(userId, entrega) {
  if (entrega.customerAddressId) {
    return Number(entrega.customerAddressId)
  }

  const target = {
    street: (entrega.delivery_street || '').trim(),
    number: (entrega.delivery_number || '').trim(),
    neighborhood: (entrega.delivery_neighborhood || '').trim(),
    city: (entrega.delivery_city || '').trim(),
  }

  const coincide = (a) =>
    a.street?.trim().toLowerCase() === target.street.toLowerCase() &&
    a.number?.trim().toLowerCase() === target.number.toLowerCase() &&
    a.neighborhood?.trim().toLowerCase() === target.neighborhood.toLowerCase() &&
    a.city?.trim().toLowerCase() === target.city.toLowerCase()

  const existentes = await obtenerDirecciones()
  let direccion = Array.isArray(existentes) ? existentes.find(coincide) : null

  if (!direccion) {
    try {
      direccion = await crearDireccion(target)
    } catch (err) {
      if (err.status === 409) {
        const recargadas = await obtenerDirecciones()
        direccion = Array.isArray(recargadas) ? recargadas.find(coincide) : null
      } else {
        throw err
      }
    }
  }

  if (!direccion?.id) {
    throw new Error('No fue posible registrar la dirección de entrega.')
  }

  const vinculadas = await obtenerDireccionesDeUsuario(userId)
  let vinculo = vinculadas.find(
    (ca) => Number(ca.addressId ?? ca.address?.id) === Number(direccion.id),
  )

  if (!vinculo) {
    vinculo = await vincularDireccionCliente(userId, direccion.id)
  }

  return Number(vinculo.id)
}

async function pagar() {
  errorPago.value = ''

  if (!auth.estaLogueado || !auth.userId) {
    router.push({ name: 'iniciar-sesion', query: { redirect: '/compra/pago' } })
    return
  }

  if (carrito.productos.length === 0) {
    errorPago.value = 'Tu carrito está vacío. Agrega al menos un arreglo antes de confirmar.'
    return
  }

  if (!datosEntrega.value) {
    errorPago.value = 'Primero completa los detalles de entrega.'
    return
  }

  if (metodoSeleccionado.value === 'tarjeta') {
    const digitos = formTarjeta.numero.replace(/\D/g, '')
    if (digitos.length < 16) {
      errorPago.value = 'Ingresa los 16 dígitos de tu tarjeta bancaria.'
      return
    }
    if (!formTarjeta.titular.trim()) {
      errorPago.value = 'Ingresa el nombre del titular de la tarjeta.'
      return
    }
    if (!/^\d{2}\/\d{2}$/.test(formTarjeta.vencimiento)) {
      errorPago.value = 'Ingresa el vencimiento en formato MM/AA.'
      return
    }
    if (!/^\d{3,4}$/.test(formTarjeta.cvv)) {
      errorPago.value = 'Ingresa un código CVV válido de 3 o 4 dígitos.'
      return
    }
  }

  procesando.value = true
  try {
    const entrega = datosEntrega.value
    const customerAddressId = await asegurarCustomerAddressId(auth.userId, entrega)
    const status = ['tarjeta', 'mercadopago'].includes(metodoSeleccionado.value)
      ? 'paid'
      : 'reserved'

    const orden = await crearPedido({
      userId: Number(auth.userId),
      customerAddressId,
      order_date: new Date(`${entrega.fechaEntrega}T12:00:00.000Z`).toISOString(),
      status,
      delivery_street: entrega.delivery_street,
      delivery_number: entrega.delivery_number,
      delivery_neighborhood: entrega.delivery_neighborhood,
      delivery_city: entrega.delivery_city,
    })

    for (const item of carrito.productos) {
      await crearArticuloPedido({
        orderId: orden.id,
        productId: item.id,
        quantity: item.cantidad,
        unit_price: Number(item.price),
      })
    }

    carrito.vaciar()
    carrito.limpiarDatosEntrega()
    router.push({ name: 'compra-confirmacion', params: { folio: String(orden.id) } })
  } catch (err) {
    errorPago.value =
      err.message ||
      'No pudimos registrar tu pedido. Verifica que el servidor esté encendido e intenta nuevamente.'
  } finally {
    procesando.value = false
  }
}
</script>

<template>
  <div class="payment-page">
    <div class="payment-container">
      <!-- 1. TÍTULO PRINCIPAL -->
      <header class="payment-header">
        <h1 class="page-title">
          Finalizar <span class="title-dot" aria-hidden="true">•</span> Método de Pago
        </h1>
      </header>

      <div v-if="carrito.productos.length === 0" class="payment-notice" role="status">
        <span>Tu carrito está vacío. </span>
        <RouterLink to="/flores">Volver al catálogo</RouterLink>
      </div>

      <div v-else-if="!datosEntrega" class="payment-notice" role="status">
        <span>Aún no has seleccionado la fecha o dirección de entrega. </span>
        <RouterLink to="/compra/entrega">Completar detalles de entrega</RouterLink>
      </div>

      <!-- 2. CONTENIDO EN DOS COLUMNAS -->
      <div class="payment-layout">
        <!-- COLUMNA IZQUIERDA: MÉTODO DE PAGO -->
        <section class="payment-card" aria-label="Método de pago seguro">
          <div class="payment-card-header">
            <div class="card-heading-copy">
              <h2 class="section-title">Método de Pago Seguro</h2>
              <p class="section-subtitle">
                Transacción protegida con cifrado bancario de grado 256-bit.
              </p>
            </div>

            <span class="shield-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 3 5 6v6c0 4.6 3 8.4 7 9.7 4-1.3 7-5.1 7-9.7V6l-7-3Z"
                />
                <path stroke-linecap="round" stroke-linejoin="round" d="m9.2 12.2 2 2 3.8-4" />
              </svg>
            </span>
          </div>

          <!-- Selector de método -->
          <div class="method-tabs" role="tablist" aria-label="Opciones de pago">
            <button
              v-for="metodo in METODOS_PAGO"
              :key="metodo.id"
              type="button"
              role="tab"
              :aria-selected="metodoSeleccionado === metodo.id"
              class="method-tab"
              :class="{ 'is-active': metodoSeleccionado === metodo.id }"
              @click="metodoSeleccionado = metodo.id"
            >
              <!-- Tarjeta Bancaria -->
              <svg
                v-if="metodo.id === 'tarjeta'"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path stroke-linecap="round" d="M3 10h18M7 15h4" />
              </svg>

              <!-- Mercado Pago / PP -->
              <svg
                v-else-if="metodo.id === 'mercadopago'"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13 3 5.5 13.5H12L11 21l7.5-10.5H12L13 3Z"
                />
              </svg>

              <!-- Efectivo OXXO -->
              <svg
                v-else-if="metodo.id === 'oxxo'"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4 9V6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5V9M3 9h18v1.5a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-6 0V9ZM5 12.5V19h14v-6.5"
                />
              </svg>

              <!-- Pagar en caja -->
              <svg
                v-else
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                aria-hidden="true"
              >
                <rect x="4" y="13" width="16" height="6" rx="1.5" />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M7 13V8a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v5M9.5 10h5"
                />
                <path stroke-linecap="round" d="M8 16h2M14 16h2" />
              </svg>

              <span class="method-label">{{ metodo.label }}</span>
            </button>
          </div>

          <!-- Contenido para Tarjeta Bancaria -->
          <template v-if="metodoSeleccionado === 'tarjeta'">
            <div class="accepted-cards-bar">
              <span class="accepted-label">Tarjetas de Débito &amp; Crédito aceptadas:</span>
              <div class="accepted-brands">
                <span v-for="marca in TARJETAS_ACEPTADAS" :key="marca" class="brand-chip">
                  {{ marca }}
                </span>
              </div>
            </div>

            <form class="card-form" @submit.prevent="pagar">
              <!-- Número de Tarjeta -->
              <div class="field-group">
                <div class="field-label-row">
                  <label for="card-number" class="field-label">Número de Tarjeta</label>
                  <span class="field-hint">Cifrado de punta a punta</span>
                </div>

                <div class="input-shell">
                  <span class="input-icon-left" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path stroke-linecap="round" d="M3 10h18" />
                    </svg>
                  </span>
                  <input
                    id="card-number"
                    type="text"
                    inputmode="numeric"
                    autocomplete="cc-number"
                    maxlength="19"
                    :value="formTarjeta.numero"
                    placeholder="4152 •••• •••• 8920"
                    class="field-input"
                    @input="formatearNumeroTarjeta"
                  />
                  <span class="input-icon-right" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                      <rect x="5" y="11" width="14" height="9" rx="2" />
                      <path stroke-linecap="round" d="M8 11V8a4 4 0 1 1 8 0v3" />
                    </svg>
                  </span>
                </div>
              </div>

              <!-- Nombre Completo del Titular -->
              <div class="field-group">
                <div class="field-label-row">
                  <label for="card-holder" class="field-label">Nombre Completo del Titular</label>
                </div>

                <div class="input-shell">
                  <span class="input-icon-left" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                      <circle cx="12" cy="8" r="3.5" />
                      <path stroke-linecap="round" d="M5 19.5c0-3.5 3.1-5.5 7-5.5s7 2 7 5.5" />
                    </svg>
                  </span>
                  <input
                    id="card-holder"
                    v-model="formTarjeta.titular"
                    type="text"
                    autocomplete="cc-name"
                    placeholder="COMO FIGURA EN EL PLÁSTICO"
                    class="field-input field-input-uppercase"
                  />
                </div>
              </div>

              <!-- Vencimiento y CVV -->
              <div class="form-row-two">
                <div class="field-group">
                  <div class="field-label-row">
                    <label for="card-expiry" class="field-label">Vencimiento (MM/AA)</label>
                  </div>

                  <div class="input-shell">
                    <span class="input-icon-left" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                        <rect x="4" y="5" width="16" height="15" rx="2" />
                        <path stroke-linecap="round" d="M8 3v4M16 3v4M4 10h16" />
                      </svg>
                    </span>
                    <input
                      id="card-expiry"
                      type="text"
                      inputmode="numeric"
                      autocomplete="cc-exp"
                      maxlength="5"
                      :value="formTarjeta.vencimiento"
                      placeholder="10/28"
                      class="field-input"
                      @input="formatearVencimiento"
                    />
                  </div>
                </div>

                <div class="field-group">
                  <div class="field-label-row">
                    <label for="card-cvv" class="field-label">Código de Seguridad</label>
                    <span class="field-hint field-hint-inline">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4">
                        <circle cx="8" cy="8" r="6" />
                        <path stroke-linecap="round" d="M6.6 6.4a1.5 1.5 0 1 1 2.2 1.3c-.6.3-.8.7-.8 1.3M8 11.4v.1" />
                      </svg>
                      <span>CVV</span>
                    </span>
                  </div>

                  <div class="input-shell">
                    <span class="input-icon-left" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                        <rect x="3" y="6" width="18" height="12" rx="2" />
                        <path stroke-linecap="round" d="M7 12h2M11 12h2M15 12h2" />
                      </svg>
                    </span>
                    <input
                      id="card-cvv"
                      v-model="formTarjeta.cvv"
                      :type="mostrarCvv ? 'text' : 'password'"
                      inputmode="numeric"
                      autocomplete="cc-csc"
                      maxlength="4"
                      placeholder="•••"
                      class="field-input"
                    />
                    <button
                      type="button"
                      class="toggle-cvv-btn"
                      :aria-label="mostrarCvv ? 'Ocultar código CVV' : 'Mostrar código CVV'"
                      @click="mostrarCvv = !mostrarCvv"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z"
                        />
                        <circle cx="12" cy="12" r="2.5" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Checkbox guardar tarjeta -->
              <label class="save-card-check">
                <input v-model="formTarjeta.guardarTarjeta" type="checkbox" class="check-native" />
                <span class="check-box" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m3.5 8.2 3 3 6-6.2" />
                  </svg>
                </span>
                <span class="check-text">
                  Guardar esta tarjeta de forma segura en mi bóveda Zantedeschia para futuras compras
                  florales
                </span>
              </label>

              <p v-if="errorPago" class="payment-error" role="alert">{{ errorPago }}</p>

              <!-- Botón pagar -->
              <button type="submit" class="pay-submit-btn" :disabled="!puedeConfirmar">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  aria-hidden="true"
                >
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path stroke-linecap="round" d="M8 11V8a4 4 0 1 1 8 0v3" />
                </svg>
                <span>
                  {{
                    procesando
                      ? 'Procesando pedido...'
                      : `Pagar ${formatPrice(totalFinal)} MXN y Confirmar Pedido`
                  }}
                </span>
              </button>
            </form>
          </template>

          <!-- Contenido alternativo para otros métodos -->
          <template v-else>
            <div class="alt-method-box">
              <p v-if="metodoSeleccionado === 'mercadopago'" class="alt-method-text">
                Serás redirigido de manera segura a Mercado Pago o PayPal para autorizar tu compra
                por <strong>{{ formatPrice(totalFinal) }} MXN</strong>.
              </p>
              <p v-else-if="metodoSeleccionado === 'oxxo'" class="alt-method-text">
                Al confirmar generaremos tu ficha de referencia para pagar en efectivo en cualquier
                sucursal OXXO dentro de las próximas 24 horas.
              </p>
              <p v-else class="alt-method-text">
                Reserva tu arreglo ahora y realiza el pago directamente en nuestra caja al recoger en
                el atelier o contra entrega en Torreón.
              </p>

              <p v-if="errorPago" class="payment-error" role="alert">{{ errorPago }}</p>

              <button type="button" class="pay-submit-btn" :disabled="!puedeConfirmar" @click="pagar">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  aria-hidden="true"
                >
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path stroke-linecap="round" d="M8 11V8a4 4 0 1 1 8 0v3" />
                </svg>
                <span>
                  {{
                    procesando
                      ? 'Procesando pedido...'
                      : `Confirmar Pedido por ${formatPrice(totalFinal)} MXN`
                  }}
                </span>
              </button>
            </div>
          </template>

          <p class="pay-footnote">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path stroke-linecap="round" stroke-linejoin="round" d="m8.8 12.2 2.2 2.2 4.2-4.4" />
            </svg>
            <span>Cobro procesado de forma inmediata con recibo deducible CFDI disponible</span>
          </p>
        </section>

        <!-- COLUMNA DERECHA: RESUMEN + CONCIERGE -->
        <aside class="summary-column" aria-label="Resumen de tu selección floral">
          <div class="summary-card">
            <div class="summary-header">
              <div>
                <span class="summary-eyebrow">RESUMEN ATELIER</span>
                <h2 class="summary-title">Tu Selección Floral</h2>
              </div>

              <span class="item-count-pill">{{ articulosBadgeLabel }}</span>
            </div>

            <div class="summary-items">
              <article v-for="item in articulosResumen" :key="item.id" class="summary-item">
                <div class="summary-thumb">
                  <img :src="item.image_url" :alt="item.name" />
                  <span class="thumb-badge">{{ item.stemBadge }}</span>
                </div>

                <div class="summary-item-info">
                  <span class="item-edition">{{ item.edition }}</span>
                  <h3 class="item-name">{{ item.name }}</h3>
                  <p class="item-desc">{{ item.description }}</p>

                  <div class="item-qty-price">
                    <span class="item-qty">
                      Cant: {{ item.cantidad }} {{ item.cantidad === 1 ? 'bouquet' : 'bouquets' }}
                    </span>
                    <span class="item-price">
                      {{ formatPrice(item.price * item.cantidad) }}
                      <span class="item-currency">MXN</span>
                    </span>
                  </div>
                </div>
              </article>
            </div>

            <!-- Beneficios incluidos -->
            <ul class="perks-box" aria-label="Cuidados incluidos">
              <li v-for="beneficio in BENEFICIOS_ATELIER" :key="beneficio.id" class="perk-row">
                <span class="perk-label-wrap">
                  <svg
                    v-if="beneficio.id === 'hidratacion'"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 3.5s5.5 6.2 5.5 10.2a5.5 5.5 0 1 1-11 0C6.5 9.7 12 3.5 12 3.5Z"
                    />
                  </svg>

                  <svg
                    v-else-if="beneficio.id === 'caligrafia'"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8.5 18.5 4 19.5l1-4.5L16.5 4.5Z"
                    />
                  </svg>

                  <svg
                    v-else
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M9 4h6M10 4v3.5l-4 7.2A3 3 0 0 0 8.6 19h6.8a3 3 0 0 0 2.6-4.3l-4-7.2V4"
                    />
                  </svg>

                  <span>{{ beneficio.label }}</span>
                </span>

                <span class="perk-tag">{{ beneficio.tag }}</span>
              </li>
            </ul>

            <!-- Resumen de entrega -->
            <p v-if="datosEntrega" class="delivery-recap">
              <strong>
                {{
                  datosEntrega.modalidad === 'domicilio'
                    ? 'Envío a domicilio:'
                    : 'Recoger en Atelier:'
                }}
              </strong>
              {{ datosEntrega.delivery_street }} #{{ datosEntrega.delivery_number }},
              {{ datosEntrega.delivery_neighborhood }} • {{ datosEntrega.fechaEntrega }}
            </p>

            <!-- Desglose de montos -->
            <div class="totals-breakdown">
              <div class="total-line">
                <span>Subtotal flores:</span>
                <span class="total-line-amount">{{ formatPrice(subtotalFlores) }} MXN</span>
              </div>

              <div class="total-line">
                <span class="total-line-with-info">
                  <span>
                    {{
                      datosEntrega?.modalidad === 'domicilio'
                        ? 'Envío express especializado:'
                        : 'Recolección en Atelier:'
                    }}
                  </span>
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.4"
                    aria-hidden="true"
                  >
                    <circle cx="8" cy="8" r="6" />
                    <path stroke-linecap="round" d="M8 7.2v3.6M8 5.2v.1" />
                  </svg>
                </span>
                <span class="total-line-amount">
                  {{ costoEnvio === 0 ? 'Sin costo' : `${formatPrice(costoEnvio)} MXN` }}
                </span>
              </div>

              <div class="total-line">
                <span>Tarjeta dedicatoria artesanal:</span>
                <span class="total-line-amount">{{ formatPrice(costoTarjeta) }} MXN</span>
              </div>
            </div>

            <!-- Total Final -->
            <div class="total-final-row">
              <div>
                <span class="total-final-label">Total Final</span>
                <span class="total-final-note">Impuestos y traslado incluidos</span>
              </div>

              <div class="total-final-amount">
                <span class="total-final-number">{{ formatPrice(totalFinal) }}</span>
                <span class="total-final-currency">MXN</span>
              </div>
            </div>

            <!-- Acordeón código promocional -->
            <div class="promo-accordion">
              <button
                type="button"
                class="promo-trigger"
                :aria-expanded="promoAbierta"
                @click="promoAbierta = !promoAbierta"
              >
                <span class="promo-trigger-left">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M4 10.5V5a1 1 0 0 1 1-1h5.5l8.8 8.8a1.5 1.5 0 0 1 0 2.1l-4.4 4.4a1.5 1.5 0 0 1-2.1 0L4 10.5Z"
                    />
                    <circle cx="8.5" cy="8.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  <span>¿Tienes un código de cortesía o certificado de regalo?</span>
                </span>

                <svg
                  class="promo-chevron"
                  :class="{ 'is-open': promoAbierta }"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  aria-hidden="true"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="m4 6 4 4 4-4" />
                </svg>
              </button>

              <div v-if="promoAbierta" class="promo-body">
                <div class="promo-input-row">
                  <input
                    v-model="codigoPromo"
                    type="text"
                    placeholder="Ingresa tu código"
                    class="promo-input"
                  />
                  <button type="button" class="promo-apply-btn" @click="aplicarCodigoPromo">
                    Aplicar
                  </button>
                </div>
                <p v-if="mensajePromo" class="promo-feedback">{{ mensajePromo }}</p>
              </div>
            </div>
          </div>

          <!-- Tarjeta de soporte / Concierge -->
          <div class="concierge-card">
            <span class="concierge-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4 13v-1a8 8 0 0 1 16 0v1M4 13a2 2 0 0 0 2 2h1v-4H6a2 2 0 0 0-2 2Zm16 0a2 2 0 0 1-2 2h-1v-4h1a2 2 0 0 1 2 2Zm-3 2v2a2 2 0 0 1-2 2h-2"
                />
              </svg>
            </span>

            <div class="concierge-copy">
              <h3 class="concierge-title">
                <span>¿Dudas con tu pago o entrega?</span>
                <span class="status-dot" aria-hidden="true"></span>
              </h3>
              <p class="concierge-text">
                Nuestro concierge botánico está en línea para confirmar dedicatorias o gestionar pagos
                telefónicos asistidos.
              </p>
              <a
                href="https://wa.me/528717204400"
                target="_blank"
                rel="noopener noreferrer"
                class="concierge-whatsapp"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  aria-hidden="true"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 17H9l-4.5 3v-3H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 5Z"
                  />
                  <path stroke-linecap="round" d="M8.5 10h7M8.5 13h4.5" />
                </svg>
                <span>WhatsApp Concierge: +52 871 720 4400</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
.payment-page {
  --z-bg-page: #faf9f6;
  --z-bg-surface: #ffffff;
  --z-bg-soft: #f6f4ef;
  --z-bg-tab: #efece6;
  --z-bg-concierge: #f3f1ec;

  --z-border: #e9e4db;
  --z-border-card: #ece7de;
  --z-border-input: #e2ddd3;

  --z-text-primary: #16231b;
  --z-text-secondary: #5c635e;
  --z-text-muted: #868b87;

  --z-accent-forest: #092919;
  --z-accent-forest-hover: #0f3b25;
  --z-accent-online: #2e8b57;

  --z-font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --z-font-serif: 'Playfair Display', Georgia, serif;

  --z-radius-sm: 6px;
  --z-radius-md: 8px;
  --z-radius-lg: 12px;
  --z-radius-pill: 999px;

  --z-shadow-card: 0 8px 28px rgba(15, 41, 30, 0.045);
  --z-transition: 0.2s ease;

  background-color: var(--z-bg-page);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  padding: 1.5rem 1rem 3.5rem;
}

.payment-container {
  max-width: 1180px;
  margin: 0 auto;
}

.payment-header {
  margin-bottom: 1.75rem;
}

.page-title {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: clamp(1.75rem, 2.8vw, 2.25rem);
  font-weight: 500;
  line-height: 1.15;
  color: var(--z-accent-forest);
}

.title-dot {
  margin: 0 0.2rem;
}

/* Layout principal */
.payment-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  align-items: start;
}

/* Columna izquierda: tarjeta de pago */
.payment-card {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border-card);
  border-radius: var(--z-radius-lg);
  padding: 1.35rem;
  box-shadow: var(--z-shadow-card);
}

.payment-card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.35rem;
}

.section-title {
  margin: 0 0 0.25rem;
  font-family: var(--z-font-serif);
  font-size: 1.32rem;
  font-weight: 600;
  color: var(--z-text-primary);
}

.section-subtitle {
  margin: 0;
  font-size: 0.78rem;
  line-height: 1.5;
  color: var(--z-text-secondary);
}

.shield-badge {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  color: var(--z-accent-forest);
}

.shield-badge svg {
  width: 100%;
  height: 100%;
}

/* Tabs de métodos de pago */
.method-tabs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.65rem;
  margin-bottom: 1.25rem;
}

.method-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: 76px;
  padding: 0.75rem 0.5rem;
  border: 1px solid transparent;
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-tab);
  color: #3a423d;
  font-family: var(--z-font-sans);
  font-size: 0.74rem;
  font-weight: 500;
  line-height: 1.25;
  text-align: center;
  cursor: pointer;
  transition:
    background-color var(--z-transition),
    color var(--z-transition),
    border-color var(--z-transition);
}

.method-tab:hover:not(.is-active) {
  border-color: var(--z-border-input);
  background-color: #e9e5dd;
}

.method-tab.is-active {
  background-color: var(--z-accent-forest);
  color: var(--z-bg-surface);
  font-weight: 600;
}

.method-tab svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.method-label {
  white-space: pre-line;
}

/* Barra tarjetas aceptadas */
.accepted-cards-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  padding: 0.7rem 0.9rem;
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-soft);
  margin-bottom: 1.25rem;
}

.accepted-label {
  font-size: 0.73rem;
  color: var(--z-text-secondary);
}

.accepted-brands {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}

.brand-chip {
  padding: 0.2rem 0.5rem;
  border: 1px solid var(--z-border);
  border-radius: 4px;
  background-color: var(--z-bg-surface);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--z-text-primary);
}

/* Formulario */
.card-form {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.field-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--z-text-primary);
}

.field-hint {
  font-size: 0.7rem;
  color: var(--z-text-muted);
}

.field-hint-inline {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.field-hint-inline svg {
  width: 12px;
  height: 12px;
}

.input-shell {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0 0.75rem;
  border-bottom: 1px solid var(--z-border-input);
  background-color: transparent;
  min-height: 44px;
  transition: border-color var(--z-transition);
}

.input-shell:focus-within {
  border-bottom-color: var(--z-accent-forest);
}

.input-icon-left,
.input-icon-right {
  width: 17px;
  height: 17px;
  display: grid;
  place-items: center;
  color: #6b726d;
  flex-shrink: 0;
}

.input-icon-right {
  color: #4f5752;
}

.input-icon-left svg,
.input-icon-right svg {
  width: 100%;
  height: 100%;
}

.field-input {
  width: 100%;
  border: none;
  background: transparent;
  padding: 0.55rem 0;
  font-family: var(--z-font-sans);
  font-size: 0.85rem;
  color: var(--z-text-primary);
  outline: none;
}

.field-input::placeholder {
  color: #8f9490;
  letter-spacing: 0.02em;
}

.field-input-uppercase {
  text-transform: uppercase;
}

.field-input-uppercase::placeholder {
  font-size: 0.78rem;
}

.toggle-cvv-btn {
  border: none;
  background: transparent;
  padding: 0.25rem;
  color: #4f5752;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
}

.toggle-cvv-btn svg {
  width: 17px;
  height: 17px;
}

.form-row-two {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
}

/* Checkbox personalizado */
.save-card-check {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  margin-top: 0.25rem;
  cursor: pointer;
}

.check-native {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  pointer-events: none;
}

.check-box {
  width: 16px;
  height: 16px;
  margin-top: 0.15rem;
  border-radius: 4px;
  border: 1.5px solid var(--z-accent-forest);
  background-color: var(--z-bg-surface);
  color: var(--z-bg-surface);
  display: grid;
  place-items: center;
  flex-shrink: 0;
  transition: background-color var(--z-transition);
}

.check-box svg {
  width: 11px;
  height: 11px;
  opacity: 0;
}

.check-native:checked + .check-box {
  background-color: var(--z-accent-forest);
}

.check-native:checked + .check-box svg {
  opacity: 1;
}

.check-native:focus-visible + .check-box {
  outline: 2px solid var(--z-accent-forest);
  outline-offset: 2px;
}

.check-text {
  font-size: 0.78rem;
  line-height: 1.5;
  color: var(--z-text-secondary);
}

/* Botón pagar */
.pay-submit-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  margin-top: 0.35rem;
  padding: 0.92rem 1.25rem;
  border: none;
  border-radius: var(--z-radius-md);
  background-color: var(--z-accent-forest);
  color: var(--z-bg-surface);
  font-family: var(--z-font-sans);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color var(--z-transition),
    transform var(--z-transition);
}

.pay-submit-btn:hover {
  background-color: var(--z-accent-forest-hover);
  transform: translateY(-1px);
}

.pay-submit-btn svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.alt-method-box {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.15rem;
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-soft);
}

.alt-method-text {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.58;
  color: var(--z-text-secondary);
}

.pay-footnote {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  margin: 1rem 0 0;
  font-size: 0.72rem;
  color: var(--z-text-secondary);
  text-align: center;
}

.pay-footnote svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  color: var(--z-text-secondary);
}

/* Columna derecha: resumen */
.summary-column {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.summary-card {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border-card);
  border-radius: var(--z-radius-lg);
  padding: 1.35rem;
  box-shadow: var(--z-shadow-card);
}

.summary-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.2rem;
}

.summary-eyebrow {
  display: block;
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--z-text-muted);
  margin-bottom: 0.2rem;
}

.summary-title {
  margin: 0;
  font-family: var(--z-font-serif);
  font-size: 1.32rem;
  font-weight: 600;
  color: var(--z-text-primary);
}

.item-count-pill {
  padding: 0.3rem 0.72rem;
  border-radius: var(--z-radius-pill);
  background-color: var(--z-bg-tab);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--z-text-primary);
  white-space: nowrap;
}

.summary-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.15rem;
}

.summary-item {
  display: flex;
  align-items: flex-start;
  gap: 0.9rem;
}

.summary-thumb {
  position: relative;
  width: 84px;
  height: 92px;
  border-radius: var(--z-radius-md);
  overflow: hidden;
  background-color: var(--z-bg-soft);
  flex-shrink: 0;
}

.summary-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.thumb-badge {
  position: absolute;
  left: 50%;
  bottom: 6px;
  transform: translateX(-50%);
  padding: 0.16rem 0.45rem;
  border-radius: 4px;
  background-color: rgba(15, 29, 21, 0.85);
  color: #ffffff;
  font-size: 0.56rem;
  font-weight: 600;
  white-space: nowrap;
}

.summary-item-info {
  flex: 1;
  min-width: 0;
}

.item-edition {
  display: block;
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--z-text-muted);
  margin-bottom: 0.2rem;
}

.item-name {
  margin: 0 0 0.28rem;
  font-family: var(--z-font-serif);
  font-size: 0.98rem;
  font-weight: 600;
  line-height: 1.25;
  color: var(--z-text-primary);
}

.item-desc {
  margin: 0 0 0.55rem;
  font-size: 0.72rem;
  line-height: 1.45;
  color: var(--z-text-secondary);
}

.item-qty-price {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
}

.item-qty {
  font-size: 0.72rem;
  color: var(--z-text-secondary);
}

.item-price {
  font-family: var(--z-font-serif);
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--z-text-primary);
  white-space: nowrap;
}

.item-currency {
  font-family: var(--z-font-sans);
  font-size: 0.6rem;
  font-weight: 500;
  color: var(--z-text-muted);
}

/* Caja de beneficios incluidos */
.perks-box {
  list-style: none;
  margin: 0 0 1.15rem;
  padding: 0.8rem 0.9rem;
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-soft);
  display: flex;
  flex-direction: column;
  gap: 0.52rem;
}

.perk-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.73rem;
  color: var(--z-text-secondary);
}

.perk-label-wrap {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.perk-label-wrap svg {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
  color: #4f5852;
}

.perk-tag {
  font-weight: 600;
  color: var(--z-text-primary);
  white-space: nowrap;
}

/* Desglose */
.totals-breakdown {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--z-border);
  margin-bottom: 1rem;
}

.total-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.78rem;
  color: var(--z-text-secondary);
}

.total-line-with-info {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.total-line-with-info svg {
  width: 12px;
  height: 12px;
  color: var(--z-text-muted);
}

.total-line-amount {
  font-weight: 600;
  color: var(--z-text-primary);
  white-space: nowrap;
}

/* Total final */
.total-final-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--z-border);
}

.total-final-label {
  display: block;
  font-family: var(--z-font-serif);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--z-text-primary);
}

.total-final-note {
  display: block;
  font-size: 0.66rem;
  color: var(--z-text-muted);
}

.total-final-amount {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
  white-space: nowrap;
}

.total-final-number {
  font-family: var(--z-font-serif);
  font-size: clamp(1.5rem, 2.4vw, 1.85rem);
  font-weight: 700;
  line-height: 1;
  color: var(--z-accent-forest);
}

.total-final-currency {
  font-size: 0.66rem;
  font-weight: 600;
  color: var(--z-text-muted);
}

/* Acordeón código promocional */
.promo-accordion {
  padding-top: 0.85rem;
}

.promo-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  border: none;
  background: transparent;
  padding: 0.2rem 0;
  color: var(--z-text-secondary);
  font-family: var(--z-font-sans);
  font-size: 0.74rem;
  cursor: pointer;
  text-align: left;
}

.promo-trigger:hover {
  color: var(--z-text-primary);
}

.promo-trigger-left {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.promo-trigger-left svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.promo-chevron {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  transition: transform var(--z-transition);
}

.promo-chevron.is-open {
  transform: rotate(180deg);
}

.promo-body {
  margin-top: 0.75rem;
}

.promo-input-row {
  display: flex;
  gap: 0.5rem;
}

.promo-input {
  flex: 1;
  min-width: 0;
  padding: 0.5rem 0.7rem;
  border: 1px solid var(--z-border-input);
  border-radius: var(--z-radius-sm);
  font-family: var(--z-font-sans);
  font-size: 0.78rem;
  color: var(--z-text-primary);
}

.promo-apply-btn {
  padding: 0.5rem 0.9rem;
  border: 1px solid var(--z-accent-forest);
  border-radius: var(--z-radius-sm);
  background-color: var(--z-accent-forest);
  color: var(--z-bg-surface);
  font-family: var(--z-font-sans);
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
}

.promo-feedback {
  margin: 0.45rem 0 0;
  font-size: 0.72rem;
  color: var(--z-text-secondary);
}

/* Tarjeta Concierge */
.concierge-card {
  display: flex;
  align-items: flex-start;
  gap: 0.9rem;
  padding: 1.15rem 1.25rem;
  border: 1px solid var(--z-border-card);
  border-radius: var(--z-radius-lg);
  background-color: var(--z-bg-concierge);
}

.concierge-icon {
  width: 38px;
  height: 38px;
  border-radius: var(--z-radius-md);
  background-color: #e4e0d7;
  color: var(--z-accent-forest);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.concierge-icon svg {
  width: 19px;
  height: 19px;
}

.concierge-copy {
  flex: 1;
  min-width: 0;
}

.concierge-title {
  margin: 0 0 0.3rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--z-font-serif);
  font-size: 0.96rem;
  font-weight: 600;
  color: var(--z-text-primary);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--z-accent-online);
  flex-shrink: 0;
}

.concierge-text {
  margin: 0 0 0.55rem;
  font-size: 0.72rem;
  line-height: 1.5;
  color: var(--z-text-secondary);
}

.concierge-whatsapp {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--z-text-primary);
  text-decoration: none;
}

.concierge-whatsapp:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.concierge-whatsapp svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

/* Responsividad Mobile-First */
@media (min-width: 540px) {
  .payment-page {
    padding: 2rem 1.5rem 4rem;
  }

  .payment-card,
  .summary-card {
    padding: 1.75rem;
  }

  .method-tabs {
    grid-template-columns: repeat(4, 1fr);
    gap: 0.7rem;
  }

  .form-row-two {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }
}

@media (min-width: 1024px) {
  .payment-page {
    padding: 2.5rem 2rem 4.5rem;
  }

  .payment-layout {
    grid-template-columns: minmax(0, 1.38fr) minmax(340px, 0.92fr);
    gap: 2rem;
  }

  .payment-card {
    padding: 2rem 2.15rem;
  }

  .summary-card {
    padding: 1.75rem 1.8rem;
  }
}

.payment-notice {
  background-color: #fff6e9;
  border: 1px solid #e6d3b3;
  color: #5b4322;
  padding: 0.9rem 1.15rem;
  border-radius: 10px;
  font-size: 0.88rem;
  margin-bottom: 1.5rem;
}

.payment-notice a {
  color: #173322;
  font-weight: 700;
  text-decoration: underline;
}

.payment-error {
  margin: 0.75rem 0 0;
  color: #8b2635;
  font-size: 0.84rem;
  font-weight: 500;
}

.delivery-recap {
  margin: 0.85rem 0 0;
  padding: 0.7rem 0.85rem;
  border-radius: 8px;
  background-color: #f6f3ec;
  font-size: 0.78rem;
  line-height: 1.45;
  color: #3f4742;
}

.pay-submit-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
