<script setup>
// Lista de pedidos con filtros (RF-ADMIN-08, 11)
// los estados son los que acepta el back: reserved, paid, fulfilled
import { computed, onMounted, reactive, ref } from 'vue'
import { obtenerPedidos, totalPedido } from '@/services/pedidosService'
import { diaLocalISO, formatearFechaEntrega } from '@/utils/fechas'

const estados = { reserved: 'Apartado', paid: 'Pagado', fulfilled: 'Entregado' }
const filtros = reactive({ estado: '', fecha: 'todas', busqueda: '' })
const pedidos = ref([])
const cargando = ref(true)
const error = ref('')

const diaISO = (fecha) => diaLocalISO(fecha)
const hoy = diaISO(new Date())
const manana = diaISO(new Date(Date.now() + 86_400_000))

const formatoFecha = (fecha) =>
  formatearFechaEntrega(fecha, { day: '2-digit', month: 'short', year: 'numeric' })

const resumenProductos = (p) =>
  (p.order_items ?? []).map((i) => `${i.quantity} × ${i.product?.name ?? 'Producto'}`).join(', ') ||
  'Sin productos'

const pedidosFiltrados = computed(() => {
  const texto = filtros.busqueda.trim().toLowerCase()
  return pedidos.value.filter((p) => {
    const dia = String(p.order_date).slice(0, 10)
    const cliente = `${p.user?.first_name ?? ''} ${p.user?.last_name ?? ''} ${p.user?.email ?? ''}`
    return (
      (!filtros.estado || p.status === filtros.estado) &&
      (filtros.fecha === 'todas' ||
        (filtros.fecha === 'hoy' && dia === hoy) ||
        (filtros.fecha === 'manana' && dia === manana)) &&
      (!texto || String(p.id) === texto || cliente.toLowerCase().includes(texto))
    )
  })
})

onMounted(async () => {
  try {
    const lista = await obtenerPedidos()
    // Más recientes primero
    pedidos.value = Array.isArray(lista) ? [...lista].sort((a, b) => b.id - a.id) : []
  } catch (err) {
    error.value = err.message || 'No se pudieron cargar los pedidos.'
  } finally {
    cargando.value = false
  }
})
</script>

<template>
  <section class="vista">
    <header class="encabezado-vista">
      <h1>Pedidos</h1>
    </header>

    <div class="filtros">
      <input v-model="filtros.busqueda" class="buscador" placeholder="Folio, cliente o correo..." />
      <select v-model="filtros.estado">
        <option value="">Todos los estados</option>
        <option v-for="(texto, clave) in estados" :key="clave" :value="clave">{{ texto }}</option>
      </select>
      <select v-model="filtros.fecha">
        <option value="todas">Todas las fechas</option>
        <option value="hoy">Entrega hoy</option>
        <option value="manana">Entrega mañana</option>
      </select>
    </div>

    <p v-if="error" class="mensaje-error" role="alert">{{ error }}</p>

    <div class="tabla-scroll">
      <table class="tabla">
        <thead>
          <tr>
            <th>Pedido</th>
            <th>Cliente</th>
            <th>Productos</th>
            <th>Entrega</th>
            <th>Total</th>
            <th>Estado</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="cargando">
            <td colspan="7" class="pendiente">Cargando pedidos…</td>
          </tr>
          <template v-else>
            <tr v-for="p in pedidosFiltrados" :key="p.id">
              <td>#{{ p.id }}</td>
              <td>{{ p.user ? `${p.user.first_name} ${p.user.last_name}` : '—' }}</td>
              <td>{{ resumenProductos(p) }}</td>
              <td>{{ formatoFecha(p.order_date) }}</td>
              <td>${{ totalPedido(p).toFixed(2) }} MXN</td>
              <td>
                <span class="estado" :class="`estado-${p.status}`">{{ estados[p.status] }}</span>
              </td>
              <td><RouterLink :to="`/admin/pedidos/${p.id}`">Ver detalle</RouterLink></td>
            </tr>
            <tr v-if="!pedidosFiltrados.length">
              <td colspan="7" class="pendiente">No hay pedidos con estos filtros</td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </section>
</template>
