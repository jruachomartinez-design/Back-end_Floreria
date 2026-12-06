<script setup>
// Login del admin (RF-ADMIN-01), frame "A1 · Inicio de sesión (Administrador)"
// Usa el mismo POST /auth/login que el cliente, pero solo deja pasar al rol admin.
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { iniciarSesionApi, verificarMfaApi } from '@/services/authService'
import { api } from '@/services/api'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const correo = ref('')
const contrasena = ref('')
const recordarme = ref(false)
const error = ref('')
const cargando = ref(false)
const mfaToken = ref('')
const codigoMfa = ref('')

async function completarIngreso(res) {
  if (res.user?.role !== 'admin') {
    // La cuenta existe pero no es de administrador: se cierra esa sesión en el back.
    await api('/auth/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${res.access_token}` },
    }).catch(() => {})
    error.value = 'Esta cuenta no tiene permisos de administrador.'
    return
  }

  auth.guardarSesion(res.access_token, res.user, res.refresh_token)
  const destino =
    typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/admin')
      ? route.query.redirect
      : '/admin'
  router.push(destino)
}

async function verificarCodigo() {
  error.value = ''
  cargando.value = true
  try {
    await completarIngreso(
      await verificarMfaApi({ mfa_token: mfaToken.value, code: codigoMfa.value }),
    )
  } catch {
    error.value = 'Código incorrecto o expirado.'
  } finally {
    cargando.value = false
  }
}

async function iniciarSesion() {
  error.value = ''
  cargando.value = true
  try {
    const res = await iniciarSesionApi({
      email: correo.value.trim(),
      password: contrasena.value,
    })

    if (res.mfa_required) {
      mfaToken.value = res.mfa_token
      return
    }
    await completarIngreso(res)
  } catch (err) {
    error.value =
      err.status === 401
        ? 'Correo o contraseña incorrectos.'
        : err.message || 'No se pudo iniciar sesión. Verifica que el servidor esté encendido.'
  } finally {
    cargando.value = false
  }
}
</script>

<template>
  <main class="login-admin">
    <section class="tarjeta vista-angosta">
      <p class="logo">Zantedeschia</p>
      <p class="subtitulo">Florería · Torreón</p>

      <h1>Panel de administración</h1>
      <p>Acceso exclusivo para el personal de la florería.</p>

      <form v-if="mfaToken" class="formulario" @submit.prevent="verificarCodigo">
        <p>Escribe el código de 6 dígitos de tu app autenticadora.</p>
        <label class="campo">
          Código de verificación
          <input
            v-model="codigoMfa"
            inputmode="numeric"
            autocomplete="one-time-code"
            pattern="[0-9]{6}"
            maxlength="6"
            required
            autofocus
          />
        </label>
        <p v-if="error" class="mensaje-error">{{ error }}</p>
        <button type="submit" class="boton" :disabled="cargando">
          {{ cargando ? 'Verificando…' : 'Verificar' }}
        </button>
      </form>

      <form v-else class="formulario" @submit.prevent="iniciarSesion">
        <label class="campo">
          Correo o usuario
          <input v-model="correo" type="email" placeholder="admin@zantedeschia.mx" required />
        </label>
        <label class="campo">
          Contraseña
          <input v-model="contrasena" type="password" placeholder="••••••••••" required />
        </label>

        <div class="fila-entre">
          <label class="check">
            <input v-model="recordarme" type="checkbox" />
            Recordarme
          </label>
          <RouterLink :to="{ name: 'restablecer-contrasena', query: { origen: 'admin' } }">
            ¿Olvidaste tu contraseña?
          </RouterLink>
        </div>

        <p v-if="route.query.restablecida && !error" class="aviso" role="status">
          Tu contraseña se actualizó. Inicia sesión con la nueva.
        </p>
        <p v-if="error" class="mensaje-error">{{ error }}</p>

        <button type="submit" class="boton" :disabled="cargando">
          {{ cargando ? 'Ingresando…' : 'Iniciar sesión' }}
        </button>
      </form>

      <RouterLink to="/" class="texto-centro">← Volver al sitio de clientes</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.login-admin {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 2rem;
}
</style>
