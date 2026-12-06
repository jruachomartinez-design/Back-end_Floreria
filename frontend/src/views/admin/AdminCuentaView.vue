<script setup>
// Mi cuenta del administrador: datos, contraseña, MFA, pregunta secreta y sesiones.
// Usa los mismos endpoints que el perfil del cliente (PATCH /auth/me, /auth/sessions, /auth/mfa/*).
import { computed, onMounted, reactive, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import SeguridadCuenta from '@/components/SeguridadCuenta.vue'
import {
  actualizarMiPerfil,
  obtenerSesiones,
  cerrarSesionRemota,
  cerrarOtrasSesiones,
} from '@/services/authService'
import { describirDispositivo, formatoFechaSesion, reglasContrasena } from '@/utils/sesiones'
import { limpiarTelefono, MENSAJE_TELEFONO, telefonoValido } from '@/utils/telefono'

const auth = useAuthStore()

function mensajeDeError(err, porDefecto) {
  if (err.status === 401) return 'La contraseña actual no es correcta.'
  if (err.status === 409) return 'Ese correo ya está registrado en otra cuenta.'
  if (err.status === 429) return 'Demasiados intentos. Espera un minuto e inténtalo de nuevo.'
  return err.message || porDefecto
}

// ---------- Datos de la cuenta ----------
const datos = reactive({
  first_name: '',
  last_name: '',
  second_last_name: '',
  phone: '',
  email: '',
  current_password: '',
})
const guardandoDatos = ref(false)
const errorDatos = ref('')
const avisoDatos = ref('')

function cargarDatos() {
  const u = auth.usuario || {}
  Object.assign(datos, {
    first_name: u.first_name || '',
    last_name: u.last_name || '',
    second_last_name: u.second_last_name || '',
    phone: u.phone || '',
    email: u.email || '',
    current_password: '',
  })
}

const cambiosDatos = computed(() => {
  const u = auth.usuario || {}
  const cambios = {}
  for (const campo of ['first_name', 'last_name', 'second_last_name', 'phone', 'email']) {
    const nuevo = datos[campo].trim()
    if (nuevo !== (u[campo] || '')) cambios[campo] = nuevo
  }
  return cambios
})

async function guardarDatos() {
  errorDatos.value = ''
  avisoDatos.value = ''
  if (!Object.keys(cambiosDatos.value).length) {
    errorDatos.value = 'No hay cambios que guardar.'
    return
  }
  if ('phone' in cambiosDatos.value && !telefonoValido(datos.phone)) {
    errorDatos.value = MENSAJE_TELEFONO
    return
  }
  guardandoDatos.value = true
  try {
    const res = await actualizarMiPerfil({
      current_password: datos.current_password,
      ...cambiosDatos.value,
    })
    auth.actualizarUsuario(res.user)
    cargarDatos()
    avisoDatos.value = 'Datos actualizados.'
  } catch (err) {
    errorDatos.value = mensajeDeError(err, 'No se pudieron guardar los datos.')
  } finally {
    guardandoDatos.value = false
  }
}

// ---------- Contraseña ----------
const clave = reactive({ actual: '', nueva: '', confirmar: '' })
const guardandoClave = ref(false)
const errorClave = ref('')
const avisoClave = ref('')
const reglas = computed(() => reglasContrasena(clave.nueva, clave.confirmar, clave.actual))
const claveValida = computed(() => reglas.value.every((r) => r.ok))

async function cambiarClave() {
  errorClave.value = ''
  avisoClave.value = ''
  guardandoClave.value = true
  try {
    const res = await actualizarMiPerfil({
      current_password: clave.actual,
      new_password: clave.nueva,
    })
    Object.assign(clave, { actual: '', nueva: '', confirmar: '' })
    avisoClave.value = res.sessions_closed
      ? `Contraseña actualizada. Se cerró la sesión en ${res.sessions_closed} dispositivo(s).`
      : 'Contraseña actualizada.'
    cargarSesiones()
  } catch (err) {
    errorClave.value = mensajeDeError(err, 'No se pudo cambiar la contraseña.')
  } finally {
    guardandoClave.value = false
  }
}

// ---------- Sesiones activas ----------
const sesiones = ref([])
const errorSesiones = ref('')

async function cargarSesiones() {
  errorSesiones.value = ''
  try {
    sesiones.value = await obtenerSesiones()
  } catch (err) {
    errorSesiones.value = err.message || 'No se pudieron cargar las sesiones.'
  }
}

async function cerrarUna(sesion) {
  try {
    await cerrarSesionRemota(sesion.id)
    await cargarSesiones()
  } catch (err) {
    errorSesiones.value = err.message || 'No se pudo cerrar la sesión.'
  }
}

async function cerrarDemas() {
  if (!confirm('¿Cerrar la sesión en todos tus otros dispositivos?')) return
  try {
    await cerrarOtrasSesiones()
    await cargarSesiones()
  } catch (err) {
    errorSesiones.value = err.message || 'No se pudieron cerrar las sesiones.'
  }
}

onMounted(() => {
  cargarDatos()
  cargarSesiones()
})
</script>

<template>
  <section class="vista">
    <header class="encabezado-vista">
      <div>
        <h1>Mi cuenta</h1>
        <p>Datos de acceso y seguridad de tu cuenta de administrador.</p>
      </div>
    </header>

    <div class="dos-columnas">
      <!-- Datos de la cuenta -->
      <form class="formulario tarjeta" @submit.prevent="guardarDatos">
        <h2>Datos de la cuenta</h2>
        <label class="campo">
          Nombre(s) *
          <input v-model="datos.first_name" autocomplete="given-name" maxlength="50" required />
        </label>
        <label class="campo">
          Apellido paterno *
          <input v-model="datos.last_name" autocomplete="family-name" maxlength="50" required />
        </label>
        <label class="campo">
          Apellido materno
          <input v-model="datos.second_last_name" maxlength="50" />
        </label>
        <label class="campo">
          Teléfono
          <input
            :value="datos.phone"
            type="tel"
            inputmode="numeric"
            autocomplete="tel-national"
            maxlength="10"
            placeholder="8711234567"
            @input="datos.phone = $event.target.value = limpiarTelefono($event.target.value)"
          />
        </label>
        <label class="campo">
          Correo *
          <input v-model="datos.email" type="email" autocomplete="email" maxlength="100" required />
        </label>
        <label class="campo">
          Contraseña actual (para confirmar) *
          <input
            v-model="datos.current_password"
            type="password"
            autocomplete="current-password"
            required
          />
        </label>
        <p v-if="avisoDatos" class="aviso" role="status">{{ avisoDatos }}</p>
        <p v-if="errorDatos" class="mensaje-error" role="alert">{{ errorDatos }}</p>
        <button type="submit" class="boton" :disabled="guardandoDatos">
          {{ guardandoDatos ? 'Guardando…' : 'Guardar datos' }}
        </button>
      </form>

      <!-- Contraseña -->
      <form class="formulario tarjeta" @submit.prevent="cambiarClave">
        <h2>Cambiar contraseña</h2>
        <label class="campo">
          Contraseña actual *
          <input v-model="clave.actual" type="password" autocomplete="current-password" required />
        </label>
        <label class="campo">
          Nueva contraseña *
          <input v-model="clave.nueva" type="password" autocomplete="new-password" required />
        </label>
        <label class="campo">
          Confirmar nueva contraseña *
          <input v-model="clave.confirmar" type="password" autocomplete="new-password" required />
        </label>
        <ul class="reglas">
          <li v-for="r in reglas" :key="r.texto" :class="{ ok: r.ok }">
            {{ r.ok ? '✓' : '•' }} {{ r.texto }}
          </li>
        </ul>
        <p class="nota">Al cambiarla se cerrará la sesión en tus otros dispositivos.</p>
        <p v-if="avisoClave" class="aviso" role="status">{{ avisoClave }}</p>
        <p v-if="errorClave" class="mensaje-error" role="alert">{{ errorClave }}</p>
        <button type="submit" class="boton" :disabled="guardandoClave || !claveValida">
          {{ guardandoClave ? 'Guardando…' : 'Cambiar contraseña' }}
        </button>
      </form>
    </div>

    <!-- MFA y pregunta secreta -->
    <div class="tarjeta">
      <SeguridadCuenta />
    </div>

    <!-- Sesiones activas -->
    <div class="tarjeta">
      <div class="fila-entre">
        <h2>Sesiones activas</h2>
        <button
          v-if="sesiones.length > 1"
          type="button"
          class="boton-secundario"
          @click="cerrarDemas"
        >
          Cerrar las demás ({{ sesiones.length - 1 }})
        </button>
      </div>
      <p v-if="errorSesiones" class="mensaje-error" role="alert">{{ errorSesiones }}</p>
      <div class="tabla-scroll">
        <table class="tabla">
          <thead>
            <tr>
              <th>Dispositivo</th>
              <th>IP</th>
              <th>Inicio</th>
              <th>Última actividad</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="s in sesiones" :key="s.id">
              <td>
                {{ describirDispositivo(s.user_agent) }}
                <span v-if="s.current" class="estado estado-paid">Actual</span>
              </td>
              <td>{{ s.ip_address || '—' }}</td>
              <td>{{ formatoFechaSesion(s.created_at) }}</td>
              <td>{{ formatoFechaSesion(s.last_used_at) }}</td>
              <td>
                <button
                  v-if="!s.current"
                  type="button"
                  class="boton-secundario"
                  @click="cerrarUna(s)"
                >
                  Cerrar
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reglas {
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 0.9rem;
  opacity: 0.8;
}
.reglas li.ok {
  color: #1d5e33;
  opacity: 1;
}
.nota {
  margin: 0;
  font-size: 0.85rem;
  opacity: 0.75;
}
</style>
