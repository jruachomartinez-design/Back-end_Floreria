<script setup>
// Le toca a Yuri — issue #31
// Historial de pedidos del cliente, frame "Pedidos"
import { onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { obtenerPedidosDeUsuario, obtenerArticulosPedido } from '@/services/pedidosService'

const auth = useAuthStore()

const estados = { reserved: 'Apartado', paid: 'Pagado', fulfilled: 'Entregado' }
const pedidos = ref([])
const cargando = ref(true)
const error = ref('')

const priceFormatter = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function formatearPrecio(valor) {
  return priceFormatter.format(Number(valor) || 0)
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

async function cargarPedidos() {
  if (!auth.userId) {
    pedidos.value = []
    cargando.value = false
    return
  }

  cargando.value = true
  error.value = ''
  try {
    const [misOrdenes, todosLosArticulos] = await Promise.all([
      obtenerPedidosDeUsuario(auth.userId),
      obtenerArticulosPedido().catch(() => []),
    ])

    const articulosPorOrden = {}
    if (Array.isArray(todosLosArticulos)) {
      for (const item of todosLosArticulos) {
        const orderId = Number(item.orderId ?? item.order?.id)
        if (!orderId) continue
        if (!articulosPorOrden[orderId]) articulosPorOrden[orderId] = []
        articulosPorOrden[orderId].push(item)
      }
    }

    pedidos.value = misOrdenes.map((orden) => {
      const itemsBrutos =
        articulosPorOrden[orden.id]?.length > 0
          ? articulosPorOrden[orden.id]
          : Array.isArray(orden.order_items)
            ? orden.order_items
            : []

      const productos = itemsBrutos.map((it) => {
        const cantidad = Number(it.quantity) || 1
        const precioUnit = Number(it.unit_price) || 0
        const subtotal = Number(it.subtotal ?? precioUnit * cantidad)
        return {
          id: it.id,
          cantidad,
          nombre: it.product?.name || `Arreglo #${it.productId}`,
          subtotal,
        }
      })

      const total = productos.reduce((suma, p) => suma + p.subtotal, 0)

      return {
        id: orden.id,
        status: orden.status,
        fecha: formatearFecha(orden.order_date),
        direccion: `${orden.delivery_street} #${orden.delivery_number}, ${orden.delivery_neighborhood}, ${orden.delivery_city}`,
        productos,
        total,
      }
    })
  } catch {
    error.value = 'No pudimos cargar tus pedidos. Verifica que el servidor esté encendido.'
  } finally {
    cargando.value = false
  }
}

onMounted(cargarPedidos)
</script>

<template>
  <section class="vista">
    <h1>Mis pedidos</h1>

    <div v-if="!auth.estaLogueado" class="tarjeta error-pedidos">
      <p>Inicia sesión para ver tu historial de pedidos.</p>
      <div class="fila">
        <RouterLink to="/iniciar-sesion?redirect=/pedidos" class="boton">
          Iniciar sesión
        </RouterLink>
        <RouterLink to="/registro" class="boton-secundario">Crear cuenta</RouterLink>
      </div>
    </div>

    <p v-else-if="cargando" class="pendiente">Cargando tus pedidos...</p>

    <div v-else-if="error" class="tarjeta error-pedidos">
      <p>{{ error }}</p>
      <button type="button" class="boton-secundario" @click="cargarPedidos">Reintentar</button>
    </div>

    <div v-else-if="pedidos.length > 0" class="lista">
      <article v-for="p in pedidos" :key="p.id" class="tarjeta">
        <div class="fila-entre">
          <h3>Pedido #{{ p.id }}</h3>
          <span class="estado-etiqueta">{{ estados[p.status] || p.status }}</span>
        </div>
        <p>Entrega: {{ p.fecha }}</p>
        <p>Dirección: {{ p.direccion }}</p>

        <ul v-if="p.productos.length > 0" class="detalle-items">
          <li v-for="prod in p.productos" :key="prod.id">
            {{ prod.cantidad }} × {{ prod.nombre }} — ${{ formatearPrecio(prod.subtotal) }} MXN
          </li>
        </ul>

        <p>
          <strong>Total artículos: ${{ formatearPrecio(p.total) }} MXN</strong>
        </p>
      </article>
    </div>

    <p v-else class="pendiente">
      Aún no tienes pedidos. <RouterLink to="/flores">Ver flores</RouterLink>
    </p>
  </section>
</template>

<style scoped>
.estado-etiqueta {
  font-weight: 600;
}

.detalle-items {
  margin: 0.6rem 0;
  padding-left: 1.25rem;
}

.detalle-items li {
  margin: 0.2rem 0;
}

.error-pedidos {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}
</style>
