<script setup>
// Panel general (RF-ADMIN-14), frame "Vista del Administrador"
// El resumen se calcula con los datos de GET /orders, /products y /users.
// Los pedidos apartados o pagados se muestran como "pendientes de atender" (apoyo a RF-ADMIN-10).
import { computed, onMounted, ref } from 'vue'
import { obtenerPedidos, totalPedido } from '@/services/pedidosService'
import { obtenerProductos } from '@/services/productosService'
import { obtenerUsuarios } from '@/services/usuariosService'

const STOCK_BAJO = 3

const pedidos = ref([])
const productos = ref([])
const usuarios = ref([])
const cargando = ref(true)
const error = ref('')

const resumen = computed(() => {
  const ganancias = pedidos.value
    .filter((p) => p.status !== 'reserved')
    .reduce((suma, p) => suma + totalPedido(p), 0)
  const cobrados = pedidos.value.filter((p) => p.status !== 'reserved').length
  return {
    transacciones: pedidos.value.length,
    entregados: pedidos.value.filter((p) => p.status === 'fulfilled').length,
    ganancias,
    promedio: cobrados ? ganancias / cobrados : 0,
  }
})

const pendientes = computed(() =>
  pedidos.value.filter((p) => p.status !== 'fulfilled').sort((a, b) => b.id - a.id),
)

const alertasStock = computed(() =>
  productos.value
    .filter((p) => p.stock <= STOCK_BAJO)
    .map((p) => ({
      id: p.id,
      flor: p.name,
      mensaje: p.stock === 0 ? 'Agotado' : `Quedan ${p.stock}`,
    })),
)

const clientesRecientes = computed(() =>
  usuarios.value
    .filter((u) => u.role === 'customer')
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5),
)

const moneda = (n) => n.toLocaleString('es-MX', { minimumFractionDigits: 2 })

onMounted(async () => {
  try {
    const [listaPedidos, listaProductos, listaUsuarios] = await Promise.all([
      obtenerPedidos(),
      obtenerProductos(),
      obtenerUsuarios(),
    ])
    pedidos.value = listaPedidos
    productos.value = listaProductos
    usuarios.value = listaUsuarios
  } catch (err) {
    error.value = err.message || 'No se pudo cargar el resumen.'
  } finally {
    cargando.value = false
  }
})
</script>

<template>
  <section class="vista">
    <header class="encabezado-vista">
      <div>
        <h1>Panel general</h1>
        <p>Gestión operativa floral, consolidado en tiempo real y flujo de ventas.</p>
      </div>
    </header>

    <p v-if="error" class="mensaje-error" role="alert">{{ error }}</p>
    <p v-if="cargando" class="pendiente">Cargando resumen…</p>

    <template v-else>
      <div class="tarjetas">
        <article class="tarjeta">
          <h3>Pedidos registrados</h3>
          <p class="dato">{{ resumen.transacciones }}</p>
        </article>
        <article class="tarjeta">
          <h3>Entregados</h3>
          <p class="dato">{{ resumen.entregados }}</p>
        </article>
        <article class="tarjeta">
          <h3>Total cobrado</h3>
          <p class="dato">${{ moneda(resumen.ganancias) }} MXN</p>
          <p>Promedio por pedido: ${{ moneda(resumen.promedio) }} MXN</p>
        </article>
      </div>

      <article class="tarjeta">
        <h2>Pedidos por atender ({{ pendientes.length }})</h2>
        <ul v-if="pendientes.length">
          <li v-for="p in pendientes.slice(0, 5)" :key="p.id">
            <RouterLink :to="`/admin/pedidos/${p.id}`">Pedido #{{ p.id }}</RouterLink>
            — {{ p.user?.first_name }} {{ p.user?.last_name }} · ${{ moneda(totalPedido(p)) }}
          </li>
        </ul>
        <p v-else class="pendiente">No hay pedidos pendientes</p>
        <RouterLink to="/admin/pedidos">Ver todos los pedidos</RouterLink>
      </article>

      <div class="dos-columnas">
        <article class="tarjeta">
          <h2>Alertas de inventario</h2>
          <p>Flores con {{ STOCK_BAJO }} piezas o menos.</p>
          <ul v-if="alertasStock.length">
            <li v-for="alerta in alertasStock" :key="alerta.id">
              <strong>{{ alerta.flor }}</strong> — {{ alerta.mensaje }}
            </li>
          </ul>
          <p v-else class="pendiente">Sin alertas</p>
          <RouterLink to="/admin/productos">Ver inventario</RouterLink>
        </article>

        <article class="tarjeta">
          <h2>Últimos registros</h2>
          <p>Clientes recientes creados en la plataforma.</p>
          <ul v-if="clientesRecientes.length">
            <li v-for="cliente in clientesRecientes" :key="cliente.id">{{ cliente.email }}</li>
          </ul>
          <p v-else class="pendiente">Sin registros todavía</p>
          <RouterLink to="/admin/clientes">Ver clientes</RouterLink>
        </article>
      </div>
    </template>
  </section>
</template>
