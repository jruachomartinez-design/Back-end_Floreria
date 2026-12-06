<script setup>
// Login del cliente (RF-USER-15), adaptado al diseño de Figma "Inicio"
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { iniciarSesionApi, verificarMfaApi } from '@/services/authService'
import logo from '@/assets/imagenes/flower-shop-logo.png'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const correo = ref('')
const contrasena = ref('')
const recordarme = ref(false)
const error = ref('')
const cargando = ref(false)
// Si la cuenta tiene MFA, el login devuelve un token temporal y se pide el código.
const mfaToken = ref('')
const codigoMfa = ref('')

function entrar(res) {
  auth.guardarSesion(res.access_token, res.user, res.refresh_token)
  // El admin administra la tienda, no compra: se le lleva a su panel.
  if (res.user?.role === 'admin') {
    const aPanel =
      typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/admin')
        ? route.query.redirect
        : { name: 'admin-panel' }
    router.push(aPanel)
    return
  }
  const destino =
    typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/')
      ? route.query.redirect
      : '/perfil'
  router.push(destino)
}

async function verificarCodigo() {
  error.value = ''
  cargando.value = true
  try {
    entrar(await verificarMfaApi({ mfa_token: mfaToken.value, code: codigoMfa.value }))
  } catch (err) {
    if (err.status === 401 && /expired/i.test(err.message)) {
      mfaToken.value = ''
      error.value = 'El tiempo para ingresar el código expiró. Inicia sesión de nuevo.'
    } else {
      error.value = 'Código incorrecto. Revisa tu app autenticadora.'
    }
  } finally {
    cargando.value = false
  }
}

function cancelarMfa() {
  mfaToken.value = ''
  codigoMfa.value = ''
  error.value = ''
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
    entrar(res)
  } catch (err) {
    if (err.status === 401) {
      error.value = 'Correo o contraseña incorrectos.'
    } else if (err.status === 429) {
      error.value = 'Demasiados intentos. Espera un minuto e inténtalo de nuevo.'
    } else {
      error.value =
        err.message ||
        'No se pudo iniciar sesión. Verifica que el servidor backend esté encendido.'
    }
  } finally {
    cargando.value = false
  }
}
</script>

<template>
  <section class="auth-page">
    <div class="auth-card">
      <div class="auth-brand">
        <img :src="logo" alt="Zantedeschia Florería" class="auth-logo" />
      </div>

      <h1 class="auth-title">Inicio</h1>

      <form v-if="mfaToken" class="auth-form" @submit.prevent="verificarCodigo">
        <p class="mfa-help">
          Tu cuenta tiene verificación en dos pasos. Escribe el código de 6 dígitos de tu app
          autenticadora.
        </p>
        <div class="field-group">
          <label for="login-mfa" class="field-label">Código de verificación</label>
          <div class="input-shell">
            <input
              id="login-mfa"
              v-model="codigoMfa"
              inputmode="numeric"
              autocomplete="one-time-code"
              pattern="[0-9]{6}"
              maxlength="6"
              placeholder="123456"
              class="field-input"
              required
              autofocus
            />
          </div>
        </div>

        <p v-if="error" class="auth-error" role="alert">{{ error }}</p>

        <button type="submit" class="submit-btn" :disabled="cargando">
          {{ cargando ? 'Verificando...' : 'Verificar' }}
        </button>
        <button type="button" class="forgot-link mfa-cancel" @click="cancelarMfa">
          Usar otra cuenta
        </button>
      </form>

      <form v-else class="auth-form" @submit.prevent="iniciarSesion">
        <div class="field-group">
          <label for="login-email" class="field-label">Correo o usuario</label>
          <div class="input-shell">
            <span class="input-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <circle cx="12" cy="8.5" r="3.5" />
                <path stroke-linecap="round" d="M5 19.5c0-3.3 3.1-5.2 7-5.2s7 1.9 7 5.2" />
              </svg>
            </span>
            <input
              id="login-email"
              v-model="correo"
              type="email"
              autocomplete="email"
              placeholder="usuario@zantedeschia.mx"
              class="field-input"
              required
            />
          </div>
        </div>

        <div class="field-group">
          <label for="login-password" class="field-label">Contraseña</label>
          <div class="input-shell">
            <span class="input-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path stroke-linecap="round" d="M8 11V8a4 4 0 1 1 8 0v3" />
              </svg>
            </span>
            <input
              id="login-password"
              v-model="contrasena"
              type="password"
              autocomplete="current-password"
              placeholder="••••••••••"
              class="field-input"
              required
            />
          </div>
        </div>

        <div class="options-row">
          <label class="remember-check">
            <input v-model="recordarme" type="checkbox" class="check-input" />
            <span>Recordarme</span>
          </label>
          <RouterLink to="/restablecer-contrasena" class="forgot-link">
            ¿Olvidaste tu contraseña?
          </RouterLink>
        </div>

        <p v-if="route.query.restablecida && !error" class="mfa-help" role="status">
          Tu contraseña se actualizó. Inicia sesión con la nueva.
        </p>
        <p v-if="error" class="auth-error" role="alert">{{ error }}</p>

        <button type="submit" class="submit-btn" :disabled="cargando">
          {{ cargando ? 'Ingresando...' : 'Iniciar sesión' }}
        </button>
      </form>

      <div class="auth-footer-split">
        <span class="footer-prompt">¿Aún no tienes una cuenta?</span>
        <RouterLink to="/registro" class="register-link">Regístrate</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mfa-help {
  margin: 0;
  text-align: center;
  line-height: 1.5;
}

.mfa-cancel {
  background: none;
  border: none;
  cursor: pointer;
  align-self: center;
}

.auth-page {
  background-color: #f5f3ee;
  min-height: calc(100vh - 160px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.75rem 1.25rem 4rem;
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.auth-card {
  width: 100%;
  max-width: 440px;
  background-color: #ffffff;
  border-radius: 20px;
  padding: 2.5rem 2.25rem 2.25rem;
  box-shadow: 0 16px 40px rgba(23, 51, 34, 0.08);
  border: 1px solid #eeeae2;
}

.auth-brand {
  margin-bottom: 1.15rem;
}

.auth-logo {
  height: 44px;
  width: auto;
  display: block;
  object-fit: contain;
}

.auth-title {
  margin: 0 0 1.5rem;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.15;
  color: #1a241e;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field-label {
  font-size: 0.85rem;
  font-weight: 500;
  color: #2c352f;
}

.input-shell {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0 0.9rem;
  height: 46px;
  border: 1px solid #e4ded4;
  border-radius: 10px;
  background-color: #ffffff;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.input-shell:focus-within {
  border-color: #243e2f;
  box-shadow: 0 0 0 1px #243e2f;
}

.input-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #8a8f8a;
  flex-shrink: 0;
}

.input-icon svg {
  width: 17px;
  height: 17px;
}

.field-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 0.92rem;
  color: #1a241e;
}

.field-input::placeholder {
  color: #9ba09b;
}

.options-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 0.15rem;
  flex-wrap: wrap;
}

.remember-check {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.84rem;
  color: #2c352f;
  cursor: pointer;
}

.check-input {
  width: 16px;
  height: 16px;
  accent-color: #243e2f;
  border-radius: 4px;
  cursor: pointer;
}

.forgot-link {
  font-size: 0.84rem;
  font-weight: 700;
  color: #1d3c2b;
  text-decoration: none;
}

.forgot-link:hover {
  text-decoration: underline;
}

.auth-error {
  margin: 0;
  color: #b83227;
  font-size: 0.84rem;
  font-weight: 500;
}

.submit-btn {
  margin-top: 0.35rem;
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 10px;
  background-color: #243e2f;
  color: #ffffff;
  font-family: inherit;
  font-size: 0.96rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.submit-btn:hover:not(:disabled) {
  background-color: #1a3023;
}

.submit-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.auth-footer-split {
  margin-top: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.84rem;
}

.footer-prompt {
  color: #7c827d;
}

.register-link {
  color: #4f7df3;
  font-weight: 500;
  text-decoration: none;
}

.register-link:hover {
  text-decoration: underline;
}

@media (max-width: 480px) {
  .auth-card {
    padding: 2rem 1.35rem 1.75rem;
  }
}
</style>
