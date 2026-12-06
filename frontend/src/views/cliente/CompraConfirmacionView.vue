<script setup>
// Le toca a Yuri — issue #29
// Paso 3: confirmación con el folio del pedido (RF-USER-18)
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { obtenerPedidoPorId, enviarConfirmacionPedido } from '@/services/pedidosService'

const route = useRoute()

const estados = { reserved: 'Apartado', paid: 'Pagado', fulfilled: 'Entregado' }
const pedido = ref(null)
const cargando = ref(false)

// Correo de confirmación (RF-USER-18): el checkout lo envía al terminar.
const correoEnviado = ref(typeof route.query.correo === 'string' ? route.query.correo : '')
const errorCorreo = ref(
  route.query.correo_error ? 'No pudimos enviarte el correo de confirmación.' : '',
)
const reenviando = ref(false)

async function reenviarCorreo() {
  errorCorreo.value = ''
  reenviando.value = true
  try {
    correoEnviado.value = (await enviarConfirmacionPedido(Number(route.params.folio))).email
  } catch (err) {
    errorCorreo.value =
      err.status === 429
        ? 'Ya reenviamos el correo varias veces. Espera un minuto.'
        : 'No pudimos enviarte el correo de confirmación.'
  } finally {
    reenviando.value = false
  }
}

function formatearFecha(fecha) {
  if (!fecha) return ''
  const soloFecha = String(fecha).slice(0, 10)
  const [y, m, d] = soloFecha.split('-')
  if (y && m && d) {
    return `${d}/${m}/${y}`
  }
  return String(fecha)
}

onMounted(async () => {
  const id = Number(route.params.folio)
  if (!id || Number.isNaN(id)) return

  cargando.value = true
  try {
    pedido.value = await obtenerPedidoPorId(id)
  } catch {
    pedido.value = null
  } finally {
    cargando.value = false
  }
})
</script>

<template>
  <section class="vista vista-angosta texto-centro">
    <p class="pasos">1. Entrega → 2. Pago → 3. Confirmación</p>
    <h1>¡Gracias por tu compra!</h1>
    <p>
      Tu número de pedido es <strong>#{{ route.params.folio }}</strong>
    </p>

    <p v-if="cargando" class="resumen-cargando">Consultando detalles del pedido...</p>

    <div v-else-if="pedido" class="tarjeta resumen-confirmacion">
      <p><strong>Estado:</strong> {{ estados[pedido.status] || pedido.status }}</p>
      <p><strong>Fecha programada:</strong> {{ formatearFecha(pedido.order_date) }}</p>
      <p>
        <strong>Entrega en:</strong>
        {{ pedido.delivery_street }} #{{ pedido.delivery_number }},
        {{ pedido.delivery_neighborhood }}, {{ pedido.delivery_city }}
      </p>
    </div>

    <p v-if="correoEnviado" class="aviso" role="status">
      Te enviamos la confirmación con tu folio a <strong>{{ correoEnviado }}</strong
      >.
    </p>
    <p v-if="errorCorreo" class="mensaje-error" role="alert">{{ errorCorreo }}</p>
    <p>
      <button type="button" class="enlace-boton" :disabled="reenviando" @click="reenviarCorreo">
        {{
          reenviando
            ? 'Enviando…'
            : correoEnviado
              ? '¿No te llegó? Reenviar correo'
              : 'Enviar correo de confirmación'
        }}
      </button>
    </p>

    <p>Te avisaremos cuando tu arreglo vaya en camino.</p>

    <div class="fila">
      <RouterLink to="/pedidos" class="boton">Ver mis pedidos</RouterLink>
      <RouterLink to="/flores" class="boton-secundario">Seguir comprando</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.enlace-boton {
  background: none;
  border: none;
  padding: 0;
  color: var(--color-heading);
  font: inherit;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
}

.resumen-cargando {
  font-size: 0.9rem;
  opacity: 0.75;
}

.resumen-confirmacion {
  text-align: left;
  margin: 1rem 0 1.25rem;
}

.resumen-confirmacion p {
  margin: 0.35rem 0;
}
</style>
