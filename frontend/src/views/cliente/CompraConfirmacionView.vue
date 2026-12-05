<script setup>
// Le toca a Yuri — issue #29
// Paso 3: confirmación con el folio del pedido (RF-USER-18)
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { obtenerPedidoPorId } from '@/services/pedidosService'

const route = useRoute()

const estados = { reserved: 'Apartado', paid: 'Pagado', fulfilled: 'Entregado' }
const pedido = ref(null)
const cargando = ref(false)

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

    <p>Te avisaremos cuando tu arreglo vaya en camino.</p>

    <div class="fila">
      <RouterLink to="/pedidos" class="boton">Ver mis pedidos</RouterLink>
      <RouterLink to="/flores" class="boton-secundario">Seguir comprando</RouterLink>
    </div>
  </section>
</template>

<style scoped>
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
