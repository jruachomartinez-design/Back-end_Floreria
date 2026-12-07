import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import ClienteLayout from '@/layouts/ClienteLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'

// Las rutas salen de la tabla del mapa del sitio (README, sección 9.2)
// requiereAuth = hay que tener sesión, soloAdmin = además tiene que ser administrador
const routes = [
  {
    path: '/',
    component: ClienteLayout,
    children: [
      // ---------- Yuri (vistas del cliente) ----------
      { path: '', name: 'inicio', component: () => import('@/views/cliente/InicioView.vue') },
      {
        path: 'nosotros',
        name: 'nosotros',
        component: () => import('@/views/cliente/NosotrosView.vue'),
      },
      { path: 'flores', name: 'flores', component: () => import('@/views/cliente/FloresView.vue') },
      {
        path: 'flores/:id',
        name: 'detalle-flor',
        component: () => import('@/views/cliente/DetalleFlorView.vue'),
      },
      {
        path: 'favoritos',
        name: 'favoritos',
        meta: { soloCliente: true },
        component: () => import('@/views/cliente/FavoritosView.vue'),
      },
      {
        path: 'carrito',
        name: 'carrito',
        meta: { soloCliente: true },
        component: () => import('@/views/cliente/CarritoView.vue'),
      },
      {
        path: 'compra/entrega',
        name: 'compra-entrega',
        meta: { soloCliente: true },
        component: () => import('@/views/cliente/CompraEntregaView.vue'),
      },
      {
        path: 'compra/pago',
        name: 'compra-pago',
        meta: { soloCliente: true },
        component: () => import('@/views/cliente/CompraPagoView.vue'),
      },
      {
        path: 'compra/confirmacion/:folio',
        name: 'compra-confirmacion',
        meta: { soloCliente: true },
        component: () => import('@/views/cliente/CompraConfirmacionView.vue'),
      },
      {
        path: 'pedidos',
        name: 'pedidos',
        meta: { soloCliente: true },
        component: () => import('@/views/cliente/PedidosView.vue'),
      },

      // ---------- Joan (login y registro) ----------
      {
        path: 'registro',
        name: 'registro',
        component: () => import('@/views/cuenta/RegistroView.vue'),
      },
      {
        path: 'iniciar-sesion',
        name: 'iniciar-sesion',
        component: () => import('@/views/cuenta/IniciarSesionView.vue'),
      },
      {
        path: 'restablecer-contrasena',
        name: 'restablecer-contrasena',
        component: () => import('@/views/cuenta/RestablecerContrasenaView.vue'),
      },
      {
        // el perfil lo hace Yuri, en el figma viene con las del cliente
        path: 'perfil',
        name: 'perfil',
        meta: { soloCliente: true },
        component: () => import('@/views/cuenta/PerfilView.vue'),
      },
    ],
  },

  // ---------- Joan (panel de admin) ----------
  // el login del admin va aparte porque no lleva el menú lateral
  {
    path: '/admin/iniciar-sesion',
    name: 'admin-iniciar-sesion',
    component: () => import('@/views/admin/AdminIniciarSesionView.vue'),
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiereAuth: true, soloAdmin: true },
    children: [
      {
        path: '',
        name: 'admin-panel',
        component: () => import('@/views/admin/AdminPanelView.vue'),
      },
      {
        path: 'productos',
        name: 'admin-productos',
        component: () => import('@/views/admin/AdminProductosView.vue'),
      },
      {
        path: 'categorias',
        name: 'admin-categorias',
        component: () => import('@/views/admin/AdminCategoriasView.vue'),
      },
      {
        path: 'pedidos',
        name: 'admin-pedidos',
        component: () => import('@/views/admin/AdminPedidosView.vue'),
      },
      {
        path: 'pedidos/:id',
        name: 'admin-pedido-detalle',
        component: () => import('@/views/admin/AdminPedidoDetalleView.vue'),
      },
      {
        path: 'clientes',
        name: 'admin-clientes',
        component: () => import('@/views/admin/AdminClientesView.vue'),
      },
      {
        path: 'cuenta',
        name: 'admin-cuenta',
        component: () => import('@/views/admin/AdminCuentaView.vue'),
      },
    ],
  },

  {
    path: '/:pathMatch(.*)*',
    name: 'no-encontrado',
    component: () => import('@/views/NoEncontradoView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

// Guard sencillo, cuando ya funcione el login del back hay que revisarlo (Joan)
router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.soloAdmin && !auth.esAdmin) {
    return { name: 'admin-iniciar-sesion', query: { redirect: to.fullPath } }
  }
  // Compras, favoritos y perfil son del cliente: el admin se gestiona desde su panel.
  if (to.meta.soloCliente && auth.esAdmin) {
    return { name: to.name === 'perfil' ? 'admin-cuenta' : 'admin-panel' }
  }
  if (to.meta.requiereAuth && !auth.estaLogueado) {
    return { name: 'iniciar-sesion', query: { redirect: to.fullPath } }
  }
})

// Título de la pestaña según la página.
const TITULOS = {
  nosotros: 'Nosotros',
  flores: 'Catálogo de flores',
  'detalle-flor': 'Detalle de la flor',
  favoritos: 'Favoritos',
  carrito: 'Carrito',
  'compra-entrega': 'Entrega',
  'compra-pago': 'Pago',
  'compra-confirmacion': 'Pedido confirmado',
  pedidos: 'Mis pedidos',
  registro: 'Crear cuenta',
  'iniciar-sesion': 'Iniciar sesión',
  'restablecer-contrasena': 'Recuperar contraseña',
  perfil: 'Mi perfil',
  'admin-iniciar-sesion': 'Panel · Iniciar sesión',
  'admin-panel': 'Panel general',
  'admin-productos': 'Panel · Inventario',
  'admin-categorias': 'Panel · Categorías',
  'admin-pedidos': 'Panel · Pedidos',
  'admin-pedido-detalle': 'Panel · Detalle del pedido',
  'admin-clientes': 'Panel · Clientes',
  'admin-cuenta': 'Panel · Mi cuenta',
  'no-encontrado': 'Página no encontrada',
}

router.afterEach((to) => {
  const titulo = TITULOS[to.name]
  document.title = titulo ? `${titulo} | Florería Zantedeschia` : 'Florería Zantedeschia'
})

export default router
