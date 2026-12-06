<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { api } from '@/services/api'
import { obtenerFavoritosDeUsuario } from '@/services/favoritosService'
import { obtenerPedidosDeUsuario } from '@/services/pedidosService'
import DireccionesCliente from '@/components/DireccionesCliente.vue'
import SeguridadCuenta from '@/components/SeguridadCuenta.vue'
import { describirDispositivo, formatoFechaSesion } from '@/utils/sesiones'
import { limpiarTelefono, MENSAJE_TELEFONO, telefonoValido } from '@/utils/telefono'
import {
  obtenerSesiones,
  cerrarSesionRemota,
  cerrarOtrasSesiones,
  actualizarMiPerfil,
} from '@/services/authService'

import flowerShopLogo from '@/assets/imagenes/flower-shop-logo.png'
import imagenRespaldo from '@/assets/imagenes/imagenes-CatalogoVista/bouquet-rosas-red-naomi.jpg'

const auth = useAuthStore()
const router = useRouter()

const nombreCorto = computed(() => {
  const texto = [auth.usuario?.first_name, auth.usuario?.last_name].filter(Boolean).join(' ')
  return texto || 'Cliente'
})

const correo = computed(() => auth.usuario?.email || '')

// Formulario de datos personales (RF-USER-12): se edita aquí y se confirma
// con la contraseña actual en la tarjeta de seguridad.
const perfil = reactive({
  first_name: '',
  last_name: '',
  second_last_name: '',
  phone: '',
  email: '',
})
function cargarPerfilEnFormulario() {
  const u = auth.usuario || {}
  perfil.first_name = u.first_name || ''
  perfil.last_name = u.last_name || ''
  perfil.second_last_name = u.second_last_name || ''
  perfil.phone = u.phone || ''
  perfil.email = u.email || ''
}
cargarPerfilEnFormulario()

// Solo se envían los campos que realmente cambiaron.
const cambiosPerfil = computed(() => {
  const u = auth.usuario || {}
  const cambios = {}
  for (const campo of Object.keys(perfil)) {
    const nuevo = perfil[campo].trim()
    if (nuevo !== (u[campo] || '')) cambios[campo] = nuevo
  }
  return cambios
})
const guardando = ref(false)
const miembroNo = computed(() => (auth.userId ? `ZAN-${auth.userId}` : '—'))
const nivelCliente = computed(() => (auth.esAdmin ? 'Administrador' : 'Cliente Zantedeschia'))

const seguridad = reactive({
  actual: '',
  nueva: '',
  confirmar: '',
})

const verActual = ref(false)
const verNueva = ref(false)
const verConfirmar = ref(false)

const avatarPreview = ref(flowerShopLogo)
const avatarInputRef = ref(null)
const avatarObjectUrl = ref(null)

const feedbackMensaje = ref('')
const feedbackTipo = ref('')

const favoritosPreview = ref([])
const totalFavoritos = ref(0)
const entregasActivasCount = ref(0)
const totalPedidos = ref(0)
const cargandoDatos = ref(false)

// ---------- Multisesión: dispositivos con sesión abierta ----------
const sesiones = ref([])
const errorSesiones = ref('')

async function cargarSesiones() {
  errorSesiones.value = ''
  try {
    sesiones.value = await obtenerSesiones()
  } catch (err) {
    errorSesiones.value = err.message || 'No se pudieron cargar tus sesiones.'
  }
}

async function cerrarSesionDispositivo(sesion) {
  try {
    await cerrarSesionRemota(sesion.id)
    await cargarSesiones()
  } catch (err) {
    errorSesiones.value = err.message || 'No se pudo cerrar la sesión.'
  }
}

async function cerrarDemasSesiones() {
  if (!confirm('¿Cerrar la sesión en todos tus otros dispositivos?')) return
  try {
    await cerrarOtrasSesiones()
    await cargarSesiones()
  } catch (err) {
    errorSesiones.value = err.message || 'No se pudieron cerrar las sesiones.'
  }
}

const entregasActivasLabel = computed(() =>
  entregasActivasCount.value === 1 ? '1 en proceso' : `${entregasActivasCount.value} en proceso`,
)

const totalPedidosLabel = computed(() =>
  totalPedidos.value === 1 ? '1 Pedido' : `${totalPedidos.value} Pedidos`,
)

const totalFavoritosLabel = computed(() =>
  totalFavoritos.value === 1 ? '1 Guardado' : `${totalFavoritos.value} Guardados`,
)

const criteriosSeguridad = computed(() => [
  {
    id: 'length',
    text: 'Mínimo 8 caracteres',
    ok: seguridad.nueva.length >= 8,
  },
  {
    id: 'upper-num',
    text: 'Al menos una letra mayúscula y un número',
    ok: /[A-Z]/.test(seguridad.nueva) && /\d/.test(seguridad.nueva),
  },
  {
    id: 'distinct',
    text: 'Diferente a tu contraseña actual',
    ok: seguridad.nueva.length > 0 && seguridad.nueva !== seguridad.actual,
  },
])

onMounted(async () => {
  if (!auth.estaLogueado || !auth.userId) return

  cargandoDatos.value = true
  cargarSesiones()
  try {
    const [resFavs, resPedidos] = await Promise.allSettled([
      obtenerFavoritosDeUsuario(auth.userId),
      obtenerPedidosDeUsuario(auth.userId),
    ])

    if (resFavs.status === 'fulfilled' && Array.isArray(resFavs.value)) {
      const conProducto = resFavs.value.filter((f) => f.product)
      totalFavoritos.value = conProducto.length
      favoritosPreview.value = conProducto.slice(0, 3).map((fav) => ({
        id: fav.product.id,
        name: fav.product.name,
        image_url: fav.product.image_url || imagenRespaldo,
      }))
    }

    if (resPedidos.status === 'fulfilled' && Array.isArray(resPedidos.value)) {
      totalPedidos.value = resPedidos.value.length
      entregasActivasCount.value = resPedidos.value.filter(
        (o) => o.status === 'reserved' || o.status === 'paid',
      ).length
    }
  } finally {
    cargandoDatos.value = false
  }
})

function abrirSelectorAvatar() {
  avatarInputRef.value?.click()
}

function onAvatarChange(event) {
  const file = event.target.files?.[0]
  if (!file) return

  if (avatarObjectUrl.value) {
    URL.revokeObjectURL(avatarObjectUrl.value)
  }
  const url = URL.createObjectURL(file)
  avatarObjectUrl.value = url
  avatarPreview.value = url
}

async function guardarCambios() {
  feedbackMensaje.value = ''
  const cambios = { ...cambiosPerfil.value }
  const cambiaContrasena = seguridad.nueva.length > 0

  if (!Object.keys(cambios).length && !cambiaContrasena) {
    feedbackTipo.value = 'error'
    feedbackMensaje.value = 'No hay cambios que guardar.'
    return
  }
  if ('phone' in cambios && !telefonoValido(cambios.phone)) {
    feedbackTipo.value = 'error'
    feedbackMensaje.value = MENSAJE_TELEFONO
    return
  }
  if (!cambios.first_name && 'first_name' in cambios) {
    feedbackTipo.value = 'error'
    feedbackMensaje.value = 'El nombre no puede quedar vacío.'
    return
  }
  if (!cambios.last_name && 'last_name' in cambios) {
    feedbackTipo.value = 'error'
    feedbackMensaje.value = 'El apellido paterno no puede quedar vacío.'
    return
  }
  if (!seguridad.actual) {
    feedbackTipo.value = 'error'
    feedbackMensaje.value = 'Escribe tu contraseña actual para confirmar los cambios.'
    return
  }
  if (cambiaContrasena) {
    if (!criteriosSeguridad.value.every((c) => c.ok)) {
      feedbackTipo.value = 'error'
      feedbackMensaje.value = 'La nueva contraseña no cumple los criterios de seguridad.'
      return
    }
    if (seguridad.nueva !== seguridad.confirmar) {
      feedbackTipo.value = 'error'
      feedbackMensaje.value = 'La confirmación no coincide con la nueva contraseña.'
      return
    }
  }

  guardando.value = true
  try {
    const res = await actualizarMiPerfil({
      current_password: seguridad.actual,
      ...cambios,
      ...(cambiaContrasena ? { new_password: seguridad.nueva } : {}),
    })
    auth.actualizarUsuario(res.user)
    cargarPerfilEnFormulario()
    Object.assign(seguridad, { actual: '', nueva: '', confirmar: '' })
    feedbackTipo.value = 'ok'
    feedbackMensaje.value = res.password_changed
      ? `Cambios guardados. Tu contraseña se actualizó${
          res.sessions_closed
            ? ` y se cerró la sesión en ${res.sessions_closed} dispositivo(s)`
            : ''
        }.`
      : 'Cambios guardados.'
    if (res.password_changed) cargarSesiones()
  } catch (err) {
    feedbackTipo.value = 'error'
    if (err.status === 401) feedbackMensaje.value = 'La contraseña actual no es correcta.'
    else if (err.status === 409)
      feedbackMensaje.value = 'Ese correo ya está registrado en otra cuenta.'
    else if (err.status === 429)
      feedbackMensaje.value = 'Demasiados intentos. Espera un minuto e inténtalo de nuevo.'
    else feedbackMensaje.value = err.message || 'No se pudieron guardar los cambios.'
  } finally {
    guardando.value = false
  }
}

async function salir() {
  await api('/auth/logout', { method: 'POST' }).catch(() => {})
  auth.cerrarSesion()
  router.push({ name: 'inicio' })
}

onBeforeUnmount(() => {
  if (avatarObjectUrl.value) {
    URL.revokeObjectURL(avatarObjectUrl.value)
  }
})
</script>

<template>
  <div class="profile-page">
    <div class="profile-container">
      <div v-if="!auth.estaLogueado" class="guest-profile-banner" role="status">
        <div>
          <strong>Aún no has iniciado sesión</strong>
          <p>Inicia sesión o regístrate para ver tus datos reales, favoritos y pedidos.</p>
        </div>
        <div class="guest-profile-actions">
          <RouterLink to="/iniciar-sesion?redirect=/perfil" class="guest-btn-primary">
            Iniciar sesión
          </RouterLink>
          <RouterLink to="/registro" class="guest-btn-secondary">Crear cuenta</RouterLink>
        </div>
      </div>

      <!-- 1. ENCABEZADO -->
      <header class="profile-header">
        <div class="profile-intro">
          <p class="member-eyebrow">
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
                d="M12 3.5c3.5 2.5 5 5.6 5 8.8a5 5 0 1 1-10 0c0-3.2 1.5-6.3 5-8.8Z"
              />
              <path stroke-linecap="round" d="M12 10v10.5" />
            </svg>
            <span>MIEMBRO ATELIER NO. {{ miembroNo }}</span>
          </p>

          <h1 class="profile-title">Mi Perfil &amp; Preferencias Florales</h1>

          <p class="profile-subtitle">
            Gestiona tu información personal, seguridad de cuenta y fechas memorables para entregas
            exclusivas en Torreón, Gómez Palacio y Lerdo.
          </p>
        </div>

        <div class="member-status-card" aria-label="Resumen de membresía">
          <div class="status-tier">
            <span class="status-badge-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <circle cx="12" cy="9.5" r="4.5" />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m9.5 13.5-1 6.5 3.5-2 3.5 2-1-6.5"
                />
              </svg>
            </span>
            <div>
              <span class="status-kicker">NIVEL DE CLIENTE</span>
              <strong class="status-value">{{ nivelCliente }}</strong>
            </div>
          </div>

          <span class="status-divider" aria-hidden="true"></span>

          <div class="status-deliveries">
            <span class="status-kicker">ENTREGAS ACTIVAS</span>
            <strong class="status-deliveries-value">{{ entregasActivasLabel }}</strong>
          </div>
        </div>
      </header>

      <!-- 2. CONTENIDO PRINCIPAL EN DOS COLUMNAS -->
      <div class="profile-layout">
        <!-- COLUMNA IZQUIERDA -->
        <div class="profile-main-col">
          <!-- Tarjeta de Identidad -->
          <section class="profile-card identity-card" aria-label="Resumen de cuenta">
            <div class="avatar-wrap">
              <img :src="avatarPreview" :alt="nombreCorto" class="avatar-image" />
              <button
                type="button"
                class="avatar-edit-btn"
                aria-label="Cambiar foto de perfil"
                @click="abrirSelectorAvatar"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  aria-hidden="true"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M4 8.5A2 2 0 0 1 6 6.5h2.2l1.3-1.8h5l1.3 1.8H18a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8.5Z"
                  />
                  <circle cx="12" cy="12.5" r="3" />
                </svg>
              </button>
              <input
                ref="avatarInputRef"
                type="file"
                accept="image/*"
                class="sr-only"
                @change="onAvatarChange"
              />
            </div>

            <div class="identity-details">
              <h2 class="identity-name">{{ nombreCorto }}</h2>
              <p class="identity-email">{{ correo }}</p>

              <div class="identity-stats">
                <div class="stat-item">
                  <span class="stat-label">FAVORITOS GUARDADOS</span>
                  <strong class="stat-value">{{ totalFavoritosLabel }}</strong>
                </div>

                <div class="stat-item">
                  <span class="stat-label">PEDIDOS REALIZADOS</span>
                  <strong class="stat-value">{{ totalPedidosLabel }}</strong>
                </div>
              </div>
            </div>
          </section>

          <!-- Tarjeta de Información Personal & Contacto -->
          <section class="profile-card info-card" aria-label="Información personal y contacto">
            <div class="card-section-header">
              <span class="card-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                  <circle cx="12" cy="8.5" r="3.5" />
                  <path
                    stroke-linecap="round"
                    d="M5.5 19.5c0-3.3 2.9-5.2 6.5-5.2s6.5 1.9 6.5 5.2"
                  />
                </svg>
              </span>

              <div>
                <h2 class="card-section-title">Información Personal &amp; Contacto</h2>
                <p class="card-section-subtitle">
                  Datos utilizados para remisión de pedidos y confirmaciones de entrega
                </p>
              </div>
            </div>

            <div class="info-form-grid">
              <div class="info-row-two">
                <div class="soft-field-group">
                  <label for="profile-first-name" class="field-kicker">NOMBRE(S)</label>
                  <div class="soft-input-box">
                    <input
                      id="profile-first-name"
                      v-model="perfil.first_name"
                      class="soft-input"
                      :disabled="!auth.estaLogueado"
                      type="text"
                      autocomplete="given-name"
                      maxlength="50"
                    />
                    <span class="soft-input-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M15.5 5.5 18.5 8.5 8 19H5v-3L15.5 5.5Z"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
                <div class="soft-field-group">
                  <label for="profile-last-name" class="field-kicker">APELLIDO PATERNO</label>
                  <div class="soft-input-box">
                    <input
                      id="profile-last-name"
                      v-model="perfil.last_name"
                      class="soft-input"
                      :disabled="!auth.estaLogueado"
                      type="text"
                      autocomplete="family-name"
                      maxlength="50"
                    />
                    <span class="soft-input-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M15.5 5.5 18.5 8.5 8 19H5v-3L15.5 5.5Z"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>

              <div class="info-row-two">
                <div class="soft-field-group">
                  <label for="profile-second-last-name" class="field-kicker"
                    >APELLIDO MATERNO <span class="optional-tag">(opcional)</span></label
                  >
                  <div class="soft-input-box">
                    <input
                      id="profile-second-last-name"
                      v-model="perfil.second_last_name"
                      class="soft-input"
                      :disabled="!auth.estaLogueado"
                      type="text"
                      maxlength="50"
                    />
                    <span class="soft-input-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M15.5 5.5 18.5 8.5 8 19H5v-3L15.5 5.5Z"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
                <div class="soft-field-group">
                  <label for="profile-phone" class="field-kicker">TELÉFONO MÓVIL (WHATSAPP)</label>
                  <div class="soft-input-box">
                    <input
                      id="profile-phone"
                      :value="perfil.phone"
                      class="soft-input"
                      :disabled="!auth.estaLogueado"
                      type="tel"
                      inputmode="numeric"
                      autocomplete="tel-national"
                      maxlength="10"
                      @input="
                        perfil.phone = $event.target.value = limpiarTelefono($event.target.value)
                      "
                      placeholder="Sin teléfono registrado"
                    />
                    <span class="soft-input-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                        <rect x="7" y="3.5" width="10" height="17" rx="2" />
                        <path stroke-linecap="round" d="M11 17.5h2" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>

              <div class="soft-field-group">
                <label for="profile-email" class="field-kicker">CORREO ELECTRÓNICO PRINCIPAL</label>
                <div class="soft-input-box">
                  <input
                    id="profile-email"
                    v-model="perfil.email"
                    class="soft-input"
                    :disabled="!auth.estaLogueado"
                    type="email"
                    autocomplete="email"
                    maxlength="100"
                  />
                  <span class="soft-input-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m4.5 7 7.5 5.5L19.5 7"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              <p class="field-footnote">
                Edita los campos que quieras y confirma con tu
                <strong>contraseña actual</strong> en la tarjeta «Seguridad &amp; Acceso».
                <template v-if="Object.keys(cambiosPerfil).length">
                  Tienes cambios sin guardar.
                </template>
              </p>
            </div>
          </section>

          <!-- Direcciones de entrega (RF-USER-13) -->
          <DireccionesCliente v-if="auth.estaLogueado && !auth.esAdmin" />

          <!-- Tarjeta Tus Flores Favoritas Registradas -->
          <section class="favorites-preview-card" aria-label="Tus flores favoritas registradas">
            <div class="fav-preview-header">
              <span class="fav-preview-kicker">TUS FLORES FAVORITAS REGISTRADAS</span>
              <RouterLink to="/favoritos" class="fav-preview-link">Explorar Favoritos →</RouterLink>
            </div>

            <p v-if="cargandoDatos" class="fav-preview-empty">Cargando tus favoritos...</p>

            <div v-else-if="favoritosPreview.length > 0" class="fav-mini-grid">
              <RouterLink
                v-for="fav in favoritosPreview"
                :key="fav.id"
                :to="`/flores/${fav.id}`"
                class="fav-mini-card"
              >
                <div class="fav-mini-thumb">
                  <img :src="fav.image_url" :alt="fav.name" loading="lazy" />
                </div>
                <span class="fav-mini-name">{{ fav.name }}</span>
              </RouterLink>
            </div>

            <p v-else class="fav-preview-empty">Aún no tienes arreglos guardados en favoritos.</p>
          </section>
        </div>

        <!-- COLUMNA DERECHA -->
        <aside class="profile-side-col" aria-label="Seguridad y sesión activa">
          <!-- Tarjeta Seguridad & Acceso -->
          <section class="profile-card security-card">
            <div class="card-section-header">
              <span class="card-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 3.5 5.5 6.3v5.4c0 4.3 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.8 6.5-9.1V6.3L12 3.5Z"
                  />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 8.5v5M9.5 11h5" />
                </svg>
              </span>

              <div>
                <h2 class="card-section-title">Seguridad &amp; Acceso</h2>
                <p class="card-section-subtitle">
                  Confirma tu identidad para proteger tus compras y datos
                </p>
              </div>
            </div>

            <div class="security-notice">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                aria-hidden="true"
              >
                <circle cx="8" cy="12" r="3" />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M11 12h8.5M16.5 12v2.5M19 12v2"
                />
              </svg>
              <p>
                Para guardar cualquier cambio en tu perfil o actualizar tu clave, debes ingresar tu
                <strong>contraseña actual</strong>.
              </p>
            </div>

            <form class="security-form" @submit.prevent="guardarCambios">
              <div class="soft-field-group">
                <div class="password-label-row">
                  <label for="pwd-current" class="field-kicker">
                    CONTRASEÑA ACTUAL <span class="required-mark">*</span>
                  </label>
                  <RouterLink to="/restablecer-contrasena" class="forgot-link">
                    ¿La olvidaste?
                  </RouterLink>
                </div>

                <div class="soft-input-box">
                  <input
                    id="pwd-current"
                    v-model="seguridad.actual"
                    :type="verActual ? 'text' : 'password'"
                    autocomplete="current-password"
                    placeholder="••••••••••••"
                    class="soft-input"
                  />
                  <button
                    type="button"
                    class="eye-toggle-btn"
                    :aria-label="
                      verActual ? 'Ocultar contraseña actual' : 'Mostrar contraseña actual'
                    "
                    @click="verActual = !verActual"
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

              <div class="security-divider" aria-hidden="true"></div>

              <div class="soft-field-group">
                <label for="pwd-new" class="field-kicker">
                  NUEVA CONTRASEÑA <span class="optional-tag">(opcional)</span>
                </label>

                <div class="soft-input-box">
                  <input
                    id="pwd-new"
                    v-model="seguridad.nueva"
                    :type="verNueva ? 'text' : 'password'"
                    autocomplete="new-password"
                    placeholder="Solo si deseas renovarla"
                    class="soft-input"
                  />
                  <button
                    type="button"
                    class="eye-toggle-btn"
                    :aria-label="verNueva ? 'Ocultar nueva contraseña' : 'Mostrar nueva contraseña'"
                    @click="verNueva = !verNueva"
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

              <div class="soft-field-group">
                <label for="pwd-confirm" class="field-kicker">CONFIRMAR NUEVA CONTRASEÑA</label>

                <div class="soft-input-box">
                  <input
                    id="pwd-confirm"
                    v-model="seguridad.confirmar"
                    :type="verConfirmar ? 'text' : 'password'"
                    autocomplete="new-password"
                    placeholder="Repite la nueva contraseña"
                    class="soft-input"
                  />
                  <button
                    type="button"
                    class="eye-toggle-btn"
                    :aria-label="
                      verConfirmar
                        ? 'Ocultar confirmación de contraseña'
                        : 'Mostrar confirmación de contraseña'
                    "
                    @click="verConfirmar = !verConfirmar"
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

              <div class="criteria-box">
                <p class="criteria-heading">CRITERIOS DE SEGURIDAD RECOMENDADOS:</p>
                <ul class="criteria-list">
                  <li
                    v-for="criterio in criteriosSeguridad"
                    :key="criterio.id"
                    class="criteria-item"
                    :class="{ 'is-met': criterio.ok }"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      aria-hidden="true"
                    >
                      <path stroke-linecap="round" stroke-linejoin="round" d="m3.5 8.5 3 3 6-6.5" />
                    </svg>
                    <span>{{ criterio.text }}</span>
                  </li>
                </ul>
              </div>

              <p
                v-if="feedbackMensaje"
                class="form-feedback"
                :class="feedbackTipo === 'error' ? 'is-error' : 'is-ok'"
                role="status"
              >
                {{ feedbackMensaje }}
              </p>

              <button
                type="submit"
                class="save-profile-btn"
                :disabled="guardando || !auth.estaLogueado"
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
                    d="M5 4.5h11l3 3V19a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5Z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M8.5 4.5v5h6v-5M8.5 20v-6h7v6"
                  />
                </svg>
                <span>{{ guardando ? 'Guardando…' : 'Guardar Cambios del Perfil' }}</span>
              </button>
            </form>
          </section>

          <!-- Tarjeta Sesión Activa -->
          <!-- MFA y pregunta secreta -->
          <SeguridadCuenta v-if="auth.estaLogueado" />

          <section class="profile-card session-card">
            <div class="card-section-header">
              <span class="card-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                  <rect x="3.5" y="5" width="17" height="11" rx="1.8" />
                  <path stroke-linecap="round" d="M8.5 19h7M12 16v3" />
                </svg>
              </span>

              <div>
                <h2 class="card-section-title">Sesiones activas</h2>
                <p class="card-section-subtitle">Dispositivos con tu cuenta abierta</p>
              </div>
            </div>

            <p v-if="errorSesiones" class="mensaje-error" role="alert">{{ errorSesiones }}</p>

            <div v-for="sesion in sesiones" :key="sesion.id" class="device-box">
              <span class="device-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                  <rect x="4" y="5.5" width="16" height="10.5" rx="1.5" />
                  <path stroke-linecap="round" d="M2.5 18.5h19" />
                </svg>
              </span>

              <div class="device-info">
                <div class="device-title-row">
                  <strong class="device-name">{{ describirDispositivo(sesion.user_agent) }}</strong>
                  <span v-if="sesion.current" class="device-badge">ACTUAL</span>
                </div>

                <p class="device-location">
                  Inicio: {{ formatoFechaSesion(sesion.created_at) }}
                  <template v-if="sesion.ip_address"> · IP {{ sesion.ip_address }}</template>
                </p>

                <p class="device-meta">
                  <span class="device-online-dot" aria-hidden="true"></span>
                  <span>Última actividad: {{ formatoFechaSesion(sesion.last_used_at) }}</span>
                </p>

                <button
                  v-if="!sesion.current"
                  type="button"
                  class="device-close-btn"
                  @click="cerrarSesionDispositivo(sesion)"
                >
                  Cerrar esta sesión
                </button>
              </div>
            </div>

            <button
              v-if="sesiones.length > 1"
              type="button"
              class="device-close-btn"
              @click="cerrarDemasSesiones"
            >
              Cerrar sesión en los demás dispositivos ({{ sesiones.length - 1 }})
            </button>

            <button type="button" class="logout-btn" @click="salir">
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
                  d="M10 4.5H6a1.5 1.5 0 0 0-1.5 1.5v12A1.5 1.5 0 0 0 6 19.5h4M14.5 16l4-4-4-4M18.5 12H9"
                />
              </svg>
              <span>Cerrar Sesión Segura</span>
            </button>

            <p class="logout-footnote">
              Finaliza el acceso en este explorador. Tus favoritos y carritos quedarán guardados.
            </p>
          </section>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-page {
  --z-bg-page: #faf9f6;
  --z-bg-surface: #ffffff;
  --z-bg-soft: #f6f4ef;
  --z-bg-muted: #efece6;
  --z-bg-icon: #f2f0ea;
  --z-bg-notice: #fbf4ee;

  --z-border: #ece7de;
  --z-border-soft: #e6e0d5;
  --z-border-notice: #f3e5d8;

  --z-text-primary: #17231b;
  --z-text-secondary: #5c645e;
  --z-text-muted: #848985;

  --z-accent-forest: #173b27;
  --z-accent-forest-hover: #0f291b;
  --z-accent-terracotta: #8c563c;
  --z-accent-badge-bg: #dcf2e4;
  --z-accent-badge-text: #1c6b3e;

  --z-font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --z-font-serif: 'Playfair Display', Georgia, serif;

  --z-radius-sm: 6px;
  --z-radius-md: 8px;
  --z-radius-lg: 12px;
  --z-radius-pill: 999px;

  --z-shadow-card: 0 6px 24px rgba(15, 41, 30, 0.04);
  --z-transition: 0.2s ease;

  background-color: var(--z-bg-page);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  padding: 1.5rem 1rem 3.5rem;
}

.profile-container {
  max-width: 1180px;
  margin: 0 auto;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* 1. Encabezado */
.profile-header {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-bottom: 1.75rem;
}

.profile-intro {
  max-width: 580px;
}

.member-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0 0 0.45rem;
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--z-text-muted);
}

.member-eyebrow svg {
  width: 13px;
  height: 13px;
  color: var(--z-accent-forest);
  flex-shrink: 0;
}

.profile-title {
  margin: 0 0 0.55rem;
  font-family: var(--z-font-serif);
  font-size: clamp(1.75rem, 3vw, 2.3rem);
  font-weight: 500;
  line-height: 1.12;
  color: var(--z-accent-forest);
}

.profile-subtitle {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--z-text-secondary);
}

.member-status-card {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1.15rem;
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-lg);
  background-color: var(--z-bg-soft);
}

.status-tier {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

.status-badge-icon {
  width: 34px;
  height: 34px;
  border-radius: var(--z-radius-md);
  background-color: #e3e6e1;
  color: var(--z-accent-forest);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.status-badge-icon svg {
  width: 17px;
  height: 17px;
}

.status-kicker {
  display: block;
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--z-text-muted);
  margin-bottom: 0.1rem;
}

.status-value {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--z-text-primary);
}

.status-divider {
  width: 1px;
  height: 28px;
  background-color: var(--z-border-soft);
}

.status-deliveries-value {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--z-accent-terracotta);
}

/* Layout 2 columnas */
.profile-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.35rem;
  align-items: start;
}

.profile-main-col,
.profile-side-col {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.profile-card {
  background-color: var(--z-bg-surface);
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-lg);
  padding: 1.35rem;
  box-shadow: var(--z-shadow-card);
}

/* Tarjeta de identidad */
.identity-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.15rem;
}

.avatar-wrap {
  position: relative;
  width: 82px;
  height: 82px;
  border-radius: var(--z-radius-lg);
  background-color: var(--z-bg-soft);
  flex-shrink: 0;
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--z-radius-lg);
  display: block;
}

.avatar-edit-btn {
  position: absolute;
  right: -6px;
  bottom: -6px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 2px solid var(--z-bg-surface);
  background-color: var(--z-accent-forest);
  color: var(--z-bg-surface);
  display: grid;
  place-items: center;
  padding: 5px;
  cursor: pointer;
  transition:
    transform var(--z-transition),
    background-color var(--z-transition);
}

.avatar-edit-btn:hover {
  transform: scale(1.06);
  background-color: var(--z-accent-forest-hover);
}

.avatar-edit-btn svg {
  width: 100%;
  height: 100%;
}

.identity-details {
  flex: 1;
  min-width: 0;
  width: 100%;
}

.identity-name {
  margin: 0 0 0.2rem;
  font-family: var(--z-font-serif);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--z-text-primary);
}

.identity-email {
  margin: 0 0 0.85rem;
  font-size: 0.78rem;
  color: var(--z-text-secondary);
  word-break: break-word;
}

.identity-stats {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.9rem 1.75rem;
  padding: 0.65rem 0.95rem;
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-soft);
}

.stat-label {
  display: block;
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--z-text-muted);
  margin-bottom: 0.12rem;
}

.stat-value {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--z-text-primary);
}

/* Cabecera de tarjetas internas */
.card-section-header {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin-bottom: 1.2rem;
}

.card-icon-box {
  width: 32px;
  height: 32px;
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-icon);
  color: var(--z-accent-forest);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.card-icon-box svg {
  width: 16px;
  height: 16px;
}

.card-section-title {
  margin: 0 0 0.18rem;
  font-family: var(--z-font-serif);
  font-size: 1.12rem;
  font-weight: 600;
  color: var(--z-text-primary);
}

.card-section-subtitle {
  margin: 0;
  font-size: 0.74rem;
  line-height: 1.45;
  color: var(--z-text-secondary);
}

/* Campos en cajas suaves */
.info-form-grid,
.security-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.info-row-two {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.soft-field-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.email-label-row,
.password-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.field-kicker {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--z-text-secondary);
}

.required-mark {
  color: var(--z-accent-terracotta);
}

.optional-tag {
  font-weight: 500;
  text-transform: lowercase;
  letter-spacing: 0;
  color: var(--z-text-muted);
}

.verified-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--z-accent-badge-text);
}

.verified-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--z-accent-badge-text);
}

.forgot-link {
  font-size: 0.68rem;
  color: var(--z-text-muted);
  text-decoration: none;
}

.forgot-link:hover {
  color: var(--z-text-primary);
  text-decoration: underline;
}

.soft-input-box {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0 0.85rem;
  min-height: 42px;
  border: 1px solid transparent;
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-soft);
  transition:
    border-color var(--z-transition),
    background-color var(--z-transition);
}

.soft-input-box:focus-within {
  border-color: var(--z-accent-forest);
  background-color: var(--z-bg-surface);
}

.soft-input {
  width: 100%;
  min-width: 0;
  border: none;
  background: transparent;
  padding: 0.55rem 0;
  font-family: var(--z-font-sans);
  font-size: 0.82rem;
  color: var(--z-text-primary);
  outline: none;
}

.soft-input::placeholder {
  color: #9ba09b;
}

.soft-input-icon {
  width: 15px;
  height: 15px;
  color: #6b726d;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.soft-input-icon svg {
  width: 100%;
  height: 100%;
}

.eye-toggle-btn {
  border: none;
  background: transparent;
  padding: 0.2rem;
  color: #6b726d;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
}

.eye-toggle-btn svg {
  width: 15px;
  height: 15px;
}

.field-footnote {
  margin: 0.1rem 0 0;
  font-size: 0.68rem;
  color: var(--z-text-muted);
}

/* Tarjeta Flores Favoritas Registradas */
.favorites-preview-card {
  padding: 1.2rem 1.35rem;
  border: 1px solid var(--z-border);
  border-radius: var(--z-radius-lg);
  background-color: var(--z-bg-soft);
}

.fav-preview-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
}

.fav-preview-kicker {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--z-text-secondary);
}

.fav-preview-link {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--z-accent-forest);
  text-decoration: none;
}

.fav-preview-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.fav-mini-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

.fav-mini-card {
  display: flex;
  flex-direction: column;
  gap: 0.42rem;
  text-decoration: none;
  color: var(--z-text-primary);
}

.fav-mini-thumb {
  aspect-ratio: 16 / 10;
  border-radius: var(--z-radius-md);
  overflow: hidden;
  background-color: var(--z-bg-muted);
}

.fav-mini-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
}

.fav-mini-card:hover .fav-mini-thumb img {
  transform: scale(1.04);
}

.fav-mini-name {
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--z-text-secondary);
}

/* Seguridad */
.security-notice {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  padding: 0.8rem 0.9rem;
  border: 1px solid var(--z-border-notice);
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-notice);
  margin-bottom: 1.1rem;
}

.security-notice svg {
  width: 15px;
  height: 15px;
  margin-top: 0.1rem;
  color: var(--z-accent-terracotta);
  flex-shrink: 0;
}

.security-notice p {
  margin: 0;
  font-size: 0.72rem;
  line-height: 1.48;
  color: #5c493c;
}

.security-divider {
  height: 1px;
  background-color: var(--z-border);
  margin: 0.15rem 0;
}

.criteria-box {
  padding: 0.85rem 0.95rem;
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-soft);
}

.criteria-heading {
  margin: 0 0 0.5rem;
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--z-text-secondary);
}

.criteria-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.38rem;
}

.criteria-item {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.71rem;
  color: var(--z-text-secondary);
}

.criteria-item svg {
  width: 12px;
  height: 12px;
  flex-shrink: 0;
  color: var(--z-text-muted);
}

.criteria-item.is-met {
  color: var(--z-accent-badge-text);
}

.criteria-item.is-met svg {
  color: var(--z-accent-badge-text);
}

.form-feedback {
  margin: 0;
  padding: 0.55rem 0.75rem;
  border-radius: var(--z-radius-sm);
  font-size: 0.74rem;
}

.form-feedback.is-error {
  background-color: #fdeeee;
  color: #a12c2c;
}

.form-feedback.is-ok {
  background-color: var(--z-accent-badge-bg);
  color: var(--z-accent-badge-text);
}

.save-profile-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.85rem 1.1rem;
  border: none;
  border-radius: var(--z-radius-md);
  background-color: var(--z-accent-forest);
  color: var(--z-bg-surface);
  font-family: var(--z-font-sans);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color var(--z-transition),
    transform var(--z-transition);
}

.save-profile-btn:hover {
  background-color: var(--z-accent-forest-hover);
  transform: translateY(-1px);
}

.save-profile-btn svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

/* Sesión activa */
.device-close-btn {
  margin-top: 0.5rem;
  padding: 0;
  border: none;
  background: none;
  color: #8c2a1f;
  font: inherit;
  font-size: 0.85rem;
  text-decoration: underline;
  cursor: pointer;
}

.device-box {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.9rem;
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-soft);
  margin-bottom: 1rem;
}

.device-icon {
  width: 30px;
  height: 30px;
  border-radius: var(--z-radius-sm);
  background-color: var(--z-bg-surface);
  color: var(--z-text-primary);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.device-icon svg {
  width: 15px;
  height: 15px;
}

.device-info {
  flex: 1;
  min-width: 0;
}

.device-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
  margin-bottom: 0.2rem;
}

.device-name {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--z-text-primary);
}

.device-badge {
  padding: 0.16rem 0.48rem;
  border-radius: var(--z-radius-pill);
  background-color: var(--z-accent-badge-bg);
  color: var(--z-accent-badge-text);
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.device-location {
  margin: 0 0 0.35rem;
  font-size: 0.72rem;
  color: var(--z-text-secondary);
}

.device-meta {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.38rem;
  font-size: 0.66rem;
  color: var(--z-text-muted);
}

.device-online-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--z-text-primary);
  flex-shrink: 0;
}

.logout-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.78rem 1rem;
  border: 1px solid var(--z-border-soft);
  border-radius: var(--z-radius-md);
  background-color: var(--z-bg-muted);
  color: var(--z-text-primary);
  font-family: var(--z-font-sans);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color var(--z-transition),
    border-color var(--z-transition);
}

.logout-btn:hover {
  background-color: #e6e2da;
  border-color: #d6cfc3;
}

.logout-btn svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

.logout-footnote {
  margin: 0.75rem 0 0;
  font-size: 0.68rem;
  line-height: 1.45;
  color: var(--z-text-muted);
  text-align: center;
}

/* Media queries Mobile-First */
@media (min-width: 480px) {
  .fav-mini-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.8rem;
  }
}

@media (min-width: 560px) {
  .profile-page {
    padding: 2rem 1.5rem 4rem;
  }

  .profile-card {
    padding: 1.6rem;
  }

  .identity-card {
    flex-direction: row;
    align-items: center;
    gap: 1.35rem;
  }

  .info-row-two {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
}

@media (min-width: 900px) {
  .profile-header {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2rem;
  }

  .member-status-card {
    flex-shrink: 0;
  }
}

@media (min-width: 1024px) {
  .profile-page {
    padding: 2.5rem 2rem 4.5rem;
  }

  .profile-layout {
    grid-template-columns: minmax(0, 1.38fr) minmax(340px, 0.92fr);
    gap: 1.75rem;
  }

  .profile-card {
    padding: 1.75rem;
  }
}

.fav-preview-empty {
  margin: 0.75rem 0 0;
  font-size: 0.85rem;
  color: var(--z-text-secondary);
}

.guest-profile-banner {
  background-color: var(--z-bg-notice);
  border: 1px solid var(--z-border-notice);
  border-radius: 12px;
  padding: 1rem 1.25rem;
  margin-bottom: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  color: var(--z-text-primary);
}

.guest-profile-banner p {
  margin: 0.2rem 0 0;
  font-size: 0.85rem;
  color: var(--z-text-secondary);
}

.guest-profile-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.guest-btn-primary,
.guest-btn-secondary {
  padding: 0.55rem 1rem;
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
}

.guest-btn-primary {
  background-color: var(--z-accent-forest);
  color: #ffffff;
}

.guest-btn-secondary {
  border: 1px solid var(--z-border-soft);
  color: var(--z-accent-forest);
  background-color: #ffffff;
}
</style>
