<script setup>
// Directorio de clientes, frame "Clientes & Pedidos"
// Cruza GET /users con GET /orders para mostrar la última compra y el total de cada cliente.
import { computed, onMounted, ref } from 'vue'
import { obtenerUsuarios } from '@/services/usuariosService'
import { obtenerPedidos, totalPedido } from '@/services/pedidosService'

const busqueda = ref('')
const clientes = ref([])
const cargando = ref(true)
const error = ref('')

const clientesFiltrados = computed(() => {
  const texto = busqueda.value.trim().toLowerCase()
  if (!texto) return clientes.value
  return clientes.value.filter((c) =>
    `${c.nombre} ${c.correo} ${c.telefono ?? ''}`.toLowerCase().includes(texto),
  )
})

onMounted(async () => {
  try {
    const [usuarios, pedidos] = await Promise.all([obtenerUsuarios(), obtenerPedidos()])
    clientes.value = usuarios
      .filter((u) => u.role === 'customer')
      .map((u) => {
        const suyos = pedidos.filter((p) => p.userId === u.id).sort((a, b) => b.id - a.id)
        const ultimo = suyos[0]
        return {
          id: u.id,
          nombre: `${u.first_name} ${u.last_name}`,
          correo: u.email,
          telefono: u.phone,
          pedidos: suyos.length,
          ultimoArreglo: ultimo
            ? (ultimo.order_items ?? [])
                .map((i) => i.product?.name)
                .filter(Boolean)
                .join(', ')
            : '',
          total: suyos.reduce((suma, p) => suma + totalPedido(p), 0),
        }
      })
  } catch (err) {
    error.value = err.message || 'No se pudo cargar el directorio.'
  } finally {
    cargando.value = false
  }
})
</script>

<template>
  <section class="vista">
    <header class="encabezado-vista">
      <div>
        <h1>Directorio de clientes</h1>
        <p>Seguimiento de clientes y de lo que han comprado.</p>
      </div>
    </header>

    <input v-model="busqueda" class="buscador" placeholder="Buscar por nombre, correo o teléfono" />

    <p v-if="error" class="mensaje-error" role="alert">{{ error }}</p>

    <div class="tabla-scroll">
      <table class="tabla">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Teléfono</th>
            <th>Pedidos</th>
            <th>Último arreglo</th>
            <th>Total comprado</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="cargando">
            <td colspan="5" class="pendiente">Cargando clientes…</td>
          </tr>
          <template v-else>
            <tr v-for="c in clientesFiltrados" :key="c.id">
              <td>
                <strong>{{ c.nombre }}</strong
                ><br />
                {{ c.correo }}
              </td>
              <td>{{ c.telefono || '—' }}</td>
              <td>{{ c.pedidos }}</td>
              <td>{{ c.ultimoArreglo || '—' }}</td>
              <td>${{ c.total.toFixed(2) }} MXN</td>
            </tr>
            <tr v-if="!clientesFiltrados.length">
              <td colspan="5" class="pendiente">Todavía no hay clientes</td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </section>
</template>
