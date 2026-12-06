<script setup>
// Seguridad de la cuenta (Unidad 3):
//  - Verificación en dos pasos (MFA) con una app autenticadora (TOTP).
//  - Pregunta secreta para recuperar la contraseña sin correo.
import { onMounted, reactive, ref } from 'vue'
import {
  obtenerMiPerfil,
  iniciarConfiguracionMfa,
  activarMfa,
  desactivarMfa,
  guardarPreguntaSecreta,
} from '@/services/authService'

const PREGUNTAS = [
  '¿Cuál es el nombre de tu primera mascota?',
  '¿En qué ciudad naciste?',
  '¿Cuál es el segundo nombre de tu madre?',
  '¿Cómo se llamaba tu escuela primaria?',
  '¿Cuál es tu flor favorita?',
]

const cargando = ref(true)
const mfaActivo = ref(false)
const preguntaActual = ref(null)

// MFA
const configuracion = ref(null) // { qr_code, secret } mientras se activa
const codigo = ref('')
const desactivando = ref(false)
const procesandoMfa = ref(false)
const errorMfa = ref('')
const avisoMfa = ref('')

// Pregunta secreta
const editandoPregunta = ref(false)
const formPregunta = reactive({ question: PREGUNTAS[0], answer: '', current_password: '' })
const guardandoPregunta = ref(false)
const errorPregunta = ref('')
const avisoPregunta = ref('')

onMounted(async () => {
  try {
    const perfil = await obtenerMiPerfil()
    mfaActivo.value = perfil.mfa_enabled
    preguntaActual.value = perfil.security_question
  } finally {
    cargando.value = false
  }
})

async function empezarMfa() {
  errorMfa.value = ''
  procesandoMfa.value = true
  try {
    configuracion.value = await iniciarConfiguracionMfa()
    codigo.value = ''
  } catch (err) {
    errorMfa.value = err.message || 'No se pudo iniciar la configuración.'
  } finally {
    procesandoMfa.value = false
  }
}

async function confirmarMfa() {
  errorMfa.value = ''
  procesandoMfa.value = true
  try {
    await activarMfa(codigo.value.trim())
    mfaActivo.value = true
    configuracion.value = null
    avisoMfa.value = 'Verificación en dos pasos activada.'
  } catch {
    errorMfa.value = 'El código no es válido. Revisa que la hora de tu teléfono sea correcta.'
  } finally {
    procesandoMfa.value = false
  }
}

async function confirmarDesactivar() {
  errorMfa.value = ''
  procesandoMfa.value = true
  try {
    await desactivarMfa(codigo.value.trim())
    mfaActivo.value = false
    desactivando.value = false
    avisoMfa.value = 'Verificación en dos pasos desactivada.'
  } catch {
    errorMfa.value = 'El código no es válido.'
  } finally {
    procesandoMfa.value = false
  }
}

function cancelarMfa() {
  configuracion.value = null
  desactivando.value = false
  codigo.value = ''
  errorMfa.value = ''
}

async function guardarPregunta() {
  errorPregunta.value = ''
  guardandoPregunta.value = true
  try {
    const res = await guardarPreguntaSecreta(formPregunta)
    preguntaActual.value = res.security_question
    editandoPregunta.value = false
    Object.assign(formPregunta, { answer: '', current_password: '' })
    avisoPregunta.value = 'Pregunta secreta guardada.'
  } catch (err) {
    errorPregunta.value =
      err.status === 401
        ? 'La contraseña actual no es correcta.'
        : err.message || 'No se pudo guardar la pregunta.'
  } finally {
    guardandoPregunta.value = false
  }
}
</script>

<template>
  <section class="profile-card seguridad-card" aria-label="Seguridad de la cuenta">
    <h2 class="card-section-title">Verificación en dos pasos</h2>

    <p v-if="cargando" class="pendiente">Cargando…</p>

    <template v-else>
      <p v-if="avisoMfa" class="aviso" role="status">{{ avisoMfa }}</p>

      <!-- Estado -->
      <p>
        Estado:
        <strong :class="mfaActivo ? 'estado-ok' : 'estado-off'">{{
          mfaActivo ? 'Activada' : 'Desactivada'
        }}</strong>
      </p>
      <p class="ayuda">
        Al iniciar sesión, además de tu contraseña te pediremos un código de 6 dígitos de una app
        como Google Authenticator, Microsoft Authenticator o Authy.
      </p>

      <!-- Paso 1: escanear el QR -->
      <form v-if="configuracion" class="formulario" @submit.prevent="confirmarMfa">
        <p>1. Escanea este código con tu app autenticadora:</p>
        <img :src="configuracion.qr_code" alt="Código QR para la app autenticadora" class="qr" />
        <p class="ayuda">
          ¿No puedes escanearlo? Escribe esta clave en la app:
          <code class="clave">{{ configuracion.secret }}</code>
        </p>
        <label class="campo">
          2. Escribe el código de 6 dígitos que aparece en la app
          <input
            v-model="codigo"
            inputmode="numeric"
            autocomplete="one-time-code"
            pattern="[0-9]{6}"
            maxlength="6"
            required
          />
        </label>
        <p v-if="errorMfa" class="mensaje-error" role="alert">{{ errorMfa }}</p>
        <div class="acciones">
          <button type="button" class="boton-secundario" @click="cancelarMfa">Cancelar</button>
          <button type="submit" class="boton" :disabled="procesandoMfa">Activar</button>
        </div>
      </form>

      <!-- Desactivar: pide un código vigente -->
      <form v-else-if="desactivando" class="formulario" @submit.prevent="confirmarDesactivar">
        <label class="campo">
          Escribe un código de tu app para confirmar
          <input
            v-model="codigo"
            inputmode="numeric"
            autocomplete="one-time-code"
            pattern="[0-9]{6}"
            maxlength="6"
            required
          />
        </label>
        <p v-if="errorMfa" class="mensaje-error" role="alert">{{ errorMfa }}</p>
        <div class="acciones">
          <button type="button" class="boton-secundario" @click="cancelarMfa">Cancelar</button>
          <button type="submit" class="boton" :disabled="procesandoMfa">Desactivar</button>
        </div>
      </form>

      <template v-else>
        <p v-if="errorMfa" class="mensaje-error" role="alert">{{ errorMfa }}</p>
        <button
          v-if="!mfaActivo"
          type="button"
          class="boton"
          :disabled="procesandoMfa"
          @click="empezarMfa"
        >
          Activar verificación en dos pasos
        </button>
        <button
          v-else
          type="button"
          class="boton-secundario"
          @click="((desactivando = true), (codigo = ''), (avisoMfa = ''))"
        >
          Desactivar
        </button>
      </template>

      <hr />

      <!-- Pregunta secreta -->
      <h2 class="card-section-title">Pregunta secreta</h2>
      <p class="ayuda">Te permite recuperar tu contraseña aunque no tengas acceso a tu correo.</p>
      <p v-if="avisoPregunta" class="aviso" role="status">{{ avisoPregunta }}</p>

      <template v-if="!editandoPregunta">
        <p>
          <strong>{{ preguntaActual || 'Aún no configuras una pregunta secreta.' }}</strong>
        </p>
        <button
          type="button"
          class="boton-secundario"
          @click="((editandoPregunta = true), (avisoPregunta = ''))"
        >
          {{ preguntaActual ? 'Cambiar pregunta' : 'Configurar pregunta' }}
        </button>
      </template>

      <form v-else class="formulario" @submit.prevent="guardarPregunta">
        <label class="campo">
          Pregunta
          <select v-model="formPregunta.question">
            <option v-for="p in PREGUNTAS" :key="p" :value="p">{{ p }}</option>
          </select>
        </label>
        <label class="campo">
          Respuesta
          <input v-model="formPregunta.answer" autocomplete="off" maxlength="100" required />
        </label>
        <label class="campo">
          Contraseña actual (para confirmar que eres tú)
          <input
            v-model="formPregunta.current_password"
            type="password"
            autocomplete="current-password"
            required
          />
        </label>
        <p v-if="errorPregunta" class="mensaje-error" role="alert">{{ errorPregunta }}</p>
        <div class="acciones">
          <button type="button" class="boton-secundario" @click="editandoPregunta = false">
            Cancelar
          </button>
          <button type="submit" class="boton" :disabled="guardandoPregunta">Guardar</button>
        </div>
      </form>
    </template>
  </section>
</template>

<style scoped>
.seguridad-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.ayuda {
  font-size: 0.9rem;
  opacity: 0.8;
  margin: 0;
}
.qr {
  width: 180px;
  height: 180px;
  align-self: center;
}
.clave {
  word-break: break-all;
  font-size: 0.85rem;
}
.estado-ok {
  color: #1d5e33;
}
.estado-off {
  color: #8c2a1f;
}
hr {
  width: 100%;
  border: none;
  border-top: 1px solid var(--color-border);
}
</style>
