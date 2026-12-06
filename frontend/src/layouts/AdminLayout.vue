<script setup>
// Layout del admin con el menú lateral — le toca a Joan, issue #30
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { api } from '@/services/api'
import { obtenerNotificacionesPedidos } from '@/services/pedidosService'
import logo from '@/assets/imagenes/flower-shop-logo.png'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

// ---------- Menú ----------
// Íconos en trazo (estilo de la tienda), dibujados con paths SVG.
const ICONOS = {
  panel: ['M4 4h7v7H4z', 'M13 4h7v4h-7z', 'M13 10h7v10h-7z', 'M4 13h7v7H4z'],
  inventario: ['M4 8l8-4 8 4-8 4-8-4Z', 'M4 8v8l8 4 8-4V8', 'M12 12v8'],
  categorias: ['M4 5h7v7H4z', 'M13 5h7v7h-7z', 'M4 14h7v5H4z', 'M13 14h7v5h-7z'],
  pedidos: ['M6 4h12v16H6z', 'M9 8h6', 'M9 12h6', 'M9 16h4'],
  clientes: [
    'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
    'M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5',
    'M16 4.5a3 3 0 0 1 0 6',
    'M18 14.5c1.9.6 3 2.4 3 5.5',
  ],
  cuenta: [
    'M12 3.5 5.5 6.3v5.4c0 4.3 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.8 6.5-9.1V6.3L12 3.5Z',
    'm9.5 12 1.8 1.8 3.4-3.6',
  ],
}
const secciones = [
  { to: '/admin', texto: 'Panel general', icono: 'panel', exacto: true },
  { to: '/admin/productos', texto: 'Inventario', icono: 'inventario' },
  { to: '/admin/categorias', texto: 'Categorías', icono: 'categorias' },
  { to: '/admin/pedidos', texto: 'Pedidos', icono: 'pedidos', pedidos: true },
  { to: '/admin/clientes', texto: 'Clientes', icono: 'clientes' },
  { to: '/admin/cuenta', texto: 'Mi cuenta', icono: 'cuenta' },
]

const menuAbierto = ref(false) // solo en celular
watch(
  () => route.fullPath,
  () => {
    menuAbierto.value = false
  },
)

const nombreAdmin = computed(() =>
  [auth.usuario?.first_name, auth.usuario?.last_name].filter(Boolean).join(' '),
)
const iniciales = computed(
  () =>
    [auth.usuario?.first_name, auth.usuario?.last_name]
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .toUpperCase() || 'A',
)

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
  <div class="admin" :class="{ 'menu-abierto': menuAbierto }">
    <aside class="menu" aria-label="Menú de administración">
      <div class="marca">
        <RouterLink to="/admin" class="marca-enlace">
          <img :src="logo" alt="" class="marca-logo" />
          <span>
            <strong>Zantedeschia</strong>
            <small>Panel de administración</small>
          </span>
        </RouterLink>
        <button
          type="button"
          class="boton-menu"
          :aria-expanded="menuAbierto"
          aria-label="Abrir menú"
          @click="menuAbierto = !menuAbierto"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path v-if="!menuAbierto" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>

      <div class="menu-cuerpo">
        <nav class="secciones">
          <span class="secciones-titulo">Gestión</span>
          <RouterLink
            v-for="s in secciones"
            :key="s.to"
            :to="s.to"
            class="seccion"
            :active-class="s.exacto ? '' : 'activa'"
            :exact-active-class="'activa'"
          >
            <svg
              class="seccion-icono"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path v-for="d in ICONOS[s.icono]" :key="d" :d="d" />
            </svg>
            <span class="seccion-texto">
              {{ s.texto }}
              <small v-if="s.pedidos && porAtender" class="por-atender">
                {{ porAtender }} por atender
              </small>
            </span>
            <span
              v-if="s.pedidos && nuevos.length"
              class="insignia"
              :aria-label="`${nuevos.length} pedidos nuevos`"
              >{{ nuevos.length }}</span
            >
          </RouterLink>
        </nav>

        <div class="pie-menu">
          <RouterLink to="/" class="ver-tienda">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M4 10 12 4l8 6v10H4z" />
              <path d="M10 20v-6h4v6" />
            </svg>
            Ver la tienda
          </RouterLink>

          <div class="usuario">
            <span class="avatar" aria-hidden="true">{{ iniciales }}</span>
            <span class="usuario-datos">
              <strong>{{ nombreAdmin || 'Administrador' }}</strong>
              <small>{{ auth.usuario?.email }}</small>
            </span>
          </div>

          <button type="button" class="salir" @click="salir">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                d="M10 4.5H6a1.5 1.5 0 0 0-1.5 1.5v12A1.5 1.5 0 0 0 6 19.5h4M14.5 16l4-4-4-4M18.5 12H9"
              />
            </svg>
            Cerrar sesión
          </button>
        </div>
      </div>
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
  --menu-fondo: #173322;
  --menu-fondo-2: #2f4f3e;
  --menu-texto: #e8efe9;
  --menu-tenue: rgba(232, 239, 233, 0.62);
  --crema: #f4f1ec;
  --acento: #8c2a1f;

  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
  background: var(--crema);
}

/* ---------- Menú lateral ---------- */
.menu {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 1.25rem 0.9rem;
  background: linear-gradient(180deg, var(--menu-fondo) 0%, var(--menu-fondo-2) 100%);
  color: var(--menu-texto);
  overflow-y: auto;
}
.marca {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 0.4rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.marca-enlace {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  color: inherit;
  text-decoration: none;
}
.marca-logo {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--crema);
  padding: 4px;
  object-fit: contain;
}
.marca-enlace span {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}
.marca-enlace strong {
  font-size: 1.05rem;
  letter-spacing: 0.02em;
}
.marca-enlace small {
  font-size: 0.72rem;
  color: var(--menu-tenue);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.boton-menu {
  display: none;
  width: 40px;
  height: 40px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.boton-menu svg {
  width: 22px;
  height: 22px;
}

.menu-cuerpo {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
  padding-top: 1.25rem;
}
.secciones {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.secciones-titulo {
  padding: 0 0.75rem 0.4rem;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--menu-tenue);
}
.seccion {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.75rem;
  border-radius: 12px;
  color: var(--menu-texto);
  text-decoration: none;
  font-weight: 500;
  transition:
    background 0.15s ease,
    color 0.15s ease;
}
.seccion:hover {
  background: rgba(255, 255, 255, 0.08);
}
.seccion.activa {
  background: var(--crema);
  color: var(--menu-fondo);
  font-weight: 700;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
}
.seccion-icono {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
}
.seccion-texto {
  display: flex;
  flex: 1;
  flex-direction: column;
  line-height: 1.2;
}
.por-atender {
  font-size: 0.72rem;
  font-weight: 500;
  opacity: 0.75;
}
.insignia {
  min-width: 1.4rem;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  background: var(--acento);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 700;
  text-align: center;
}

.pie-menu {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
.ver-tienda {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.5rem 0.75rem;
  border-radius: 10px;
  color: var(--menu-tenue);
  font-size: 0.9rem;
  text-decoration: none;
}
.ver-tienda:hover {
  color: var(--menu-texto);
  background: rgba(255, 255, 255, 0.08);
}
.ver-tienda svg,
.salir svg {
  width: 18px;
  height: 18px;
}
.usuario {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.7rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.07);
}
.avatar {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--crema);
  color: var(--menu-fondo);
  font-weight: 700;
  font-size: 0.85rem;
}
.usuario-datos {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.25;
}
.usuario-datos strong {
  font-size: 0.9rem;
}
.usuario-datos small {
  overflow: hidden;
  font-size: 0.75rem;
  color: var(--menu-tenue);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.salir {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.6rem;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 10px;
  background: transparent;
  color: var(--menu-texto);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.salir:hover {
  border-color: #e9b3a8;
  background: rgba(140, 42, 31, 0.35);
}

/* ---------- Contenido ---------- */
.contenido {
  min-width: 0;
  padding: 2rem;
}

/* ---------- Avisos de pedidos nuevos ---------- */
.avisos-pedidos {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: calc(100vw - 2rem);
}
.aviso-pedido {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-left: 4px solid var(--acento);
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}
.aviso-pedido a {
  color: var(--menu-fondo);
  text-decoration: none;
}
.aviso-pedido button {
  border: none;
  background: none;
  font-size: 1.2rem;
  cursor: pointer;
}

/* ---------- Celular: barra superior con menú desplegable ---------- */
@media (max-width: 860px) {
  .admin {
    grid-template-columns: 1fr;
  }
  .menu {
    position: sticky;
    z-index: 40;
    height: auto;
    padding: 0.75rem 1rem;
    overflow: visible;
  }
  .marca {
    padding: 0;
    border-bottom: none;
  }
  .boton-menu {
    display: grid;
    place-items: center;
  }
  .menu-cuerpo {
    display: none;
  }
  .menu-abierto .menu-cuerpo {
    display: flex;
    max-height: calc(100vh - 70px);
    overflow-y: auto;
  }
  .contenido {
    padding: 1.25rem 1rem;
  }
}
</style>
