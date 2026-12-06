<script setup>
// Layout del admin con el menú lateral — le toca a Joan, issue #30
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { api } from '@/services/api'
import { obtenerNotificacionesPedidos } from '@/services/pedidosService'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

// ---------- RF-ADMIN-10: aviso de pedidos nuevos ----------
// Cada 30 s se consulta si hay pedidos con id mayor al último que el admin vio.
// "Visto" se guarda en el navegador y se actualiza al abrir la lista de pedidos.
const CLAVE_VISTO = 'admin_ultimo_pedido_visto'
const INTERVALO_MS = 30_000
const nuevos = ref([])
const porAtender = ref(0)
const avisos = ref([]) // pedidos que llegaron mientras el panel estaba abierto
let ultimoConocido = null
let temporizador = null

const tituloOriginal = document.title

function ultimoVisto() {
  return Number(localStorage.getItem(CLAVE_VISTO) || 0)
}

async function revisarPedidos() {
  if (document.hidden) return
  try {
    let visto = ultimoVisto()
    const res = await obtenerNotificacionesPedidos(visto)
    // Primera vez en este navegador: se empieza desde el pedido más reciente.
    if (!localStorage.getItem(CLAVE_VISTO)) {
      localStorage.setItem(CLAVE_VISTO, String(res.latest_id))
      visto = res.latest_id
      res.new_orders = []
    }
    porAtender.value = res.pending_count
    nuevos.value = res.new_orders.filter((p) => p.id > visto)

    if (ultimoConocido !== null) {
      const recienLlegados = nuevos.value.filter((p) => p.id > ultimoConocido)
      avisos.value = [...recienLlegados, ...avisos.value].slice(0, 3)
    }
    ultimoConocido = Math.max(ultimoConocido ?? 0, res.latest_id)
    document.title = nuevos.value.length
      ? `(${nuevos.value.length}) ${tituloOriginal}`
      : tituloOriginal
  } catch {
    // Sin conexión o sesión vencida: se reintenta en la siguiente vuelta.
  }
}

function marcarVistos() {
  if (ultimoConocido) localStorage.setItem(CLAVE_VISTO, String(ultimoConocido))
  nuevos.value = []
  avisos.value = []
  document.title = tituloOriginal
}

function cerrarAviso(id) {
  avisos.value = avisos.value.filter((a) => a.id !== id)
}

// Abrir la lista de pedidos marca los nuevos como vistos.
watch(
  () => route.name,
  async (nombre) => {
    if (nombre === 'admin-pedidos') {
      await revisarPedidos()
      marcarVistos()
    }
  },
)

onMounted(async () => {
  await revisarPedidos()
  if (route.name === 'admin-pedidos') marcarVistos()
  temporizador = setInterval(revisarPedidos, INTERVALO_MS)
  document.addEventListener('visibilitychange', revisarPedidos)
})

onBeforeUnmount(() => {
  clearInterval(temporizador)
  document.removeEventListener('visibilitychange', revisarPedidos)
  document.title = tituloOriginal
})

// RF-ADMIN-02: invalida el refresh token en el back antes de limpiar la sesión local.
async function salir() {
  await api('/auth/logout', { method: 'POST' }).catch(() => {})
  auth.cerrarSesion()
  router.push({ name: 'admin-iniciar-sesion' })
}
</script>

<template>
  <div class="admin">
    <aside class="menu">
      <strong>Administración</strong>
      <RouterLink to="/admin" exact-active-class="activo">Panel general</RouterLink>
      <RouterLink to="/admin/productos">Inventario</RouterLink>
      <RouterLink to="/admin/categorias">Categorías</RouterLink>
      <RouterLink to="/admin/pedidos" class="enlace-pedidos">
        Pedidos
        <span
          v-if="nuevos.length"
          class="insignia"
          :aria-label="`${nuevos.length} pedidos nuevos`"
          >{{ nuevos.length }}</span
        >
      </RouterLink>
      <small v-if="porAtender" class="por-atender">{{ porAtender }} por atender</small>
      <RouterLink to="/admin/clientes">Clientes</RouterLink>
      <RouterLink to="/admin/cuenta">Mi cuenta</RouterLink>
      <button type="button" @click="salir">Cerrar sesión</button>
    </aside>

    <main class="contenido">
      <RouterView />
    </main>

    <!-- Avisos de pedidos que llegan con el panel abierto -->
    <div class="avisos-pedidos" aria-live="polite">
      <div v-for="a in avisos" :key="a.id" class="aviso-pedido" role="status">
        <RouterLink
          :to="{ name: 'admin-pedido-detalle', params: { id: a.id } }"
          @click="cerrarAviso(a.id)"
        >
          🔔 Nuevo pedido <strong>#{{ a.id }}</strong>
          <template v-if="a.customer"> de {{ a.customer }}</template>
        </RouterLink>
        <button type="button" aria-label="Cerrar aviso" @click="cerrarAviso(a.id)">×</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin {
  display: grid;
  grid-template-columns: 220px 1fr;
  min-height: 100vh;
}
.menu {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.5rem 1rem;
  border-right: 1px solid var(--color-border);
}
.contenido {
  padding: 2rem;
}
.enlace-pedidos {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}
.insignia {
  min-width: 1.4rem;
  padding: 0.05rem 0.4rem;
  border-radius: 999px;
  background: #8c2a1f;
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  text-align: center;
}
.por-atender {
  margin-top: -0.5rem;
  font-size: 0.8rem;
  opacity: 0.7;
}
.avisos-pedidos {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  z-index: 50;
  max-width: calc(100vw - 2rem);
}
.aviso-pedido {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-background-soft);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
}
.aviso-pedido button {
  border: none;
  background: none;
  font-size: 1.2rem;
  cursor: pointer;
}
/* en celular el menú se pone arriba, Joan luego lo ajusta en el #32 */
@media (max-width: 768px) {
  .admin {
    grid-template-columns: 1fr;
  }
  .menu {
    flex-direction: row;
    flex-wrap: wrap;
    border-right: none;
    border-bottom: 1px solid var(--color-border);
  }
}
</style>
