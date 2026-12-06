<script setup>
// Registro del cliente (RF-USER-01), adaptado al diseño de Figma "Registro"
import { reactive, ref } from 'vue'
import { limpiarTelefono, MENSAJE_TELEFONO, telefonoValido } from '@/utils/telefono'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { registrarUsuarioApi } from '@/services/authService'
import logo from '@/assets/imagenes/flower-shop-logo.png'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const datos = reactive({
  first_name: '',
  last_name: '',
  second_last_name: '',
  email: '',
  password: '',
  phone: '',
})
const verContrasena = ref(false)
const aceptaTerminos = ref(false)
const error = ref('')
const cargando = ref(false)

async function registrarse() {
  error.value = ''

  if (!aceptaTerminos.value) {
    error.value = 'Debes aceptar los términos del servicio para crear tu cuenta.'
    return
  }
  if (!telefonoValido(datos.phone)) {
    error.value = MENSAJE_TELEFONO
    return
  }

  cargando.value = true
  try {
    const res = await registrarUsuarioApi(datos)
    auth.guardarSesion(res.access_token, res.user, res.refresh_token)

    const destino =
      typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/')
        ? route.query.redirect
        : '/perfil'
    router.push(destino)
  } catch (err) {
    error.value =
      err.message ||
      'No se pudo completar el registro. Verifica tus datos o que el servidor esté encendido.'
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

      <h1 class="auth-title">Registro</h1>
      <div class="auth-divider" aria-hidden="true"></div>

      <form class="auth-form" @submit.prevent="registrarse">
        <div class="field-group">
          <label for="reg-name" class="field-label">NOMBRE</label>
          <div class="input-shell">
            <input
              id="reg-name"
              v-model="datos.first_name"
              type="text"
              maxlength="50"
              placeholder="Ej. Mariana"
              class="field-input"
              required
            />
          </div>
        </div>

        <div class="two-cols">
          <div class="field-group">
            <label for="reg-lastname" class="field-label">APELLIDO PATERNO</label>
            <div class="input-shell">
              <input
                id="reg-lastname"
                v-model="datos.last_name"
                type="text"
                maxlength="50"
                placeholder="Cavazos"
                class="field-input"
                required
              />
            </div>
          </div>

          <div class="field-group">
            <label for="reg-second-lastname" class="field-label">APELLIDO MATERNO</label>
            <div class="input-shell">
              <input
                id="reg-second-lastname"
                v-model="datos.second_last_name"
                type="text"
                maxlength="50"
                placeholder="Lozano"
                class="field-input"
              />
            </div>
          </div>
        </div>

        <div class="field-group">
          <label for="reg-email" class="field-label">EMAIL</label>
          <div class="input-shell">
            <span class="input-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 7 7.5 5.5L19.5 7" />
              </svg>
            </span>
            <input
              id="reg-email"
              v-model="datos.email"
              type="email"
              autocomplete="email"
              placeholder="usuario@zantedeschia.mx"
              class="field-input"
              required
            />
          </div>
        </div>

        <div class="field-group">
          <label for="reg-password" class="field-label">CONTRASEÑA</label>
          <div class="input-shell">
            <span class="input-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path stroke-linecap="round" d="M8 11V8a4 4 0 1 1 8 0v3" />
              </svg>
            </span>
            <input
              id="reg-password"
              v-model="datos.password"
              :type="verContrasena ? 'text' : 'password'"
              autocomplete="new-password"
              minlength="8"
              maxlength="72"
              pattern="(?=.*[A-Z])(?=.*\d).{8,72}"
              title="Mínimo 8 caracteres, con al menos una mayúscula y un número"
              aria-describedby="reg-password-hint"
              placeholder="••••••••••••"
              class="field-input"
              required
            />
            <button
              type="button"
              class="eye-btn"
              :aria-label="verContrasena ? 'Ocultar contraseña' : 'Mostrar contraseña'"
              @click="verContrasena = !verContrasena"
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
          <p id="reg-password-hint" class="password-hint">
            Mínimo 8 caracteres, con al menos una mayúscula y un número.
          </p>
        </div>

        <div class="field-group">
          <label for="reg-phone" class="field-label">TELÉFONO</label>
          <div class="input-shell">
            <span class="input-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M22 16.9v2.8a2 2 0 0 1-2.2 2A19.7 19.7 0 0 1 3.3 5.2 2 2 0 0 1 5.3 3h2.8a2 2 0 0 1 2 1.7c.1.8.3 1.6.7 2.4a2 2 0 0 1-.5 2.1L9.1 10.4a15.8 15.8 0 0 0 4.5 4.5l1.2-1.2a2 2 0 0 1 2.1-.5c.8.4 1.6.6 2.4.7a2 2 0 0 1 1.7 2Z"
                />
              </svg>
            </span>
            <input
              id="reg-phone"
              :value="datos.phone"
              type="tel"
              inputmode="numeric"
              autocomplete="tel-national"
              maxlength="10"
              placeholder="8711234567"
              @input="datos.phone = $event.target.value = limpiarTelefono($event.target.value)"
              class="field-input"
            />
          </div>
        </div>

        <label class="terms-check">
          <input v-model="aceptaTerminos" type="checkbox" class="check-input" required />
          <span>
            Acepto los términos del servicio y deseo recibir novedades botánicas y colecciones
            exclusivas de temporada.
          </span>
        </label>

        <p v-if="error" class="auth-error" role="alert">{{ error }}</p>

        <button type="submit" class="submit-btn" :disabled="cargando">
          <span>{{ cargando ? 'Creando cuenta...' : 'Crear cuenta' }}</span>
          <svg
            v-if="!cargando"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            aria-hidden="true"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 8h10m0 0L9 4m4 4-4 4" />
          </svg>
        </button>
      </form>

      <div class="auth-divider bottom-divider" aria-hidden="true"></div>

      <p class="auth-footer-center">
        <span>¿Ya tienes una cuenta?</span>
        <RouterLink to="/iniciar-sesion" class="login-link">Iniciar sesión</RouterLink>
      </p>
    </div>
  </section>
</template>

<style scoped>
.password-hint {
  margin: 0.35rem 0 0;
  font-size: 0.8rem;
  opacity: 0.75;
}

.auth-page {
  background-color: #f5f3ee;
  min-height: calc(100vh - 160px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.75rem 1.25rem 4rem;
  font-family:
    'Plus Jakarta Sans',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    sans-serif;
}

.auth-card {
  width: 100%;
  max-width: 500px;
  background-color: #ffffff;
  border-radius: 20px;
  padding: 2.35rem 2.25rem 2rem;
  box-shadow: 0 16px 40px rgba(23, 51, 34, 0.08);
  border: 1px solid #eeeae2;
}

.auth-brand {
  margin-bottom: 0.75rem;
}

.auth-logo {
  height: 44px;
  width: auto;
  display: block;
  object-fit: contain;
}

.auth-title {
  margin: 0 0 0.85rem;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 2rem;
  font-weight: 500;
  line-height: 1.15;
  color: #1a241e;
}

.auth-divider {
  height: 1px;
  background-color: #efebe3;
  margin-bottom: 1.35rem;
}

.bottom-divider {
  margin: 1.5rem 0 1.15rem;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.two-cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.38rem;
}

.field-label {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #2c352f;
}

.input-shell {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0 0.9rem;
  height: 44px;
  border: 1px solid #e6e0d6;
  border-radius: 10px;
  background-color: #ffffff;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.input-shell:focus-within {
  border-color: #1b3726;
  box-shadow: 0 0 0 1px #1b3726;
}

.input-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #9ba09b;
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
  font-size: 0.9rem;
  color: #1a241e;
}

.field-input::placeholder {
  color: #a6aba6;
}

.eye-btn {
  border: none;
  background: transparent;
  padding: 0.2rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #8a8f8a;
  cursor: pointer;
}

.eye-btn:hover {
  color: #1b3726;
}

.eye-btn svg {
  width: 18px;
  height: 18px;
}

.terms-check {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  margin-top: 0.15rem;
  font-size: 0.78rem;
  line-height: 1.45;
  color: #5c635e;
  cursor: pointer;
}

.check-input {
  margin-top: 0.15rem;
  width: 16px;
  height: 16px;
  accent-color: #1b3726;
  flex-shrink: 0;
  cursor: pointer;
}

.auth-error {
  margin: 0;
  color: #b83227;
  font-size: 0.84rem;
  font-weight: 500;
}

.submit-btn {
  margin-top: 0.25rem;
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 10px;
  background-color: #1b3726;
  color: #ffffff;
  font-family: inherit;
  font-size: 0.96rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(27, 55, 38, 0.2);
  transition: background-color 0.2s ease;
}

.submit-btn:hover:not(:disabled) {
  background-color: #13281b;
}

.submit-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.submit-btn svg {
  width: 17px;
  height: 17px;
}

.auth-footer-center {
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  font-size: 0.82rem;
  color: #7c827d;
}

.login-link {
  color: #1b3726;
  font-weight: 700;
  text-decoration: none;
}

.login-link:hover {
  text-decoration: underline;
}

@media (max-width: 520px) {
  .auth-card {
    padding: 2rem 1.35rem 1.75rem;
  }

  .two-cols {
    grid-template-columns: 1fr;
  }
}
</style>
