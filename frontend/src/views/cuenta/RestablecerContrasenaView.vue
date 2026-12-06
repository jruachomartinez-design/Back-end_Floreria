<script setup>
// Restablecer contraseña (RF-USER-19, RF-ADMIN-15) con dos métodos:
//  1. Enlace de un solo uso por correo (llega a esta misma vista con ?token=...&email=...).
//  2. Pregunta secreta configurada desde el perfil.
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  solicitarRestablecimiento,
  restablecerConToken,
  obtenerPreguntaSecreta,
  restablecerConRespuesta,
} from '@/services/authService'

const route = useRoute()
const router = useRouter()

const tokenEnlace = typeof route.query.token === 'string' ? route.query.token : ''
const correoEnlace = typeof route.query.email === 'string' ? route.query.email : ''
// Si viene del login del admin (o el correo es de una cuenta admin), al terminar regresa ahí.
const esAdmin = route.query.origen === 'admin'
const rutaLogin = esAdmin ? 'admin-iniciar-sesion' : 'iniciar-sesion'

const metodo = ref('correo') // 'correo' | 'pregunta'
const correo = ref(correoEnlace)
const cargando = ref(false)
const error = ref('')
const mensaje = ref('')

const pregunta = ref('')
const respuesta = ref('')
const nueva = reactive({ password: '', confirmar: '' })

const reglas = computed(() => [
  { texto: 'Mínimo 8 caracteres', ok: nueva.password.length >= 8 },
  { texto: 'Al menos una mayúscula', ok: /[A-Z]/.test(nueva.password) },
  { texto: 'Al menos un número', ok: /\d/.test(nueva.password) },
  {
    texto: 'Las contraseñas coinciden',
    ok: nueva.password.length > 0 && nueva.password === nueva.confirmar,
  },
])
const passwordValida = computed(() => reglas.value.every((r) => r.ok))

function cambiarMetodo(m) {
  metodo.value = m
  error.value = ''
  mensaje.value = ''
  pregunta.value = ''
}

function mensajeDeError(err, porDefecto) {
  if (err.status === 429) return 'Demasiados intentos. Espera un minuto e inténtalo de nuevo.'
  return err.message || porDefecto
}

async function enviarCorreo() {
  error.value = ''
  cargando.value = true
  try {
    await solicitarRestablecimiento(correo.value)
    mensaje.value =
      'Si el correo está registrado, te enviamos un enlace para cambiar tu contraseña. Revisa tu bandeja (y la carpeta de spam). El enlace vence en 30 minutos.'
  } catch (err) {
    error.value = mensajeDeError(err, 'No se pudo enviar el correo.')
  } finally {
    cargando.value = false
  }
}

async function guardarConEnlace() {
  error.value = ''
  cargando.value = true
  try {
    await restablecerConToken({
      email: correoEnlace,
      token: tokenEnlace,
      new_password: nueva.password,
    })
    router.push({ name: rutaLogin, query: { restablecida: '1' } })
  } catch (err) {
    error.value =
      err.status === 400
        ? 'El enlace no es válido o ya venció. Solicita uno nuevo.'
        : mensajeDeError(err, 'No se pudo cambiar la contraseña.')
  } finally {
    cargando.value = false
  }
}

async function buscarPregunta() {
  error.value = ''
  cargando.value = true
  try {
    const res = await obtenerPreguntaSecreta(correo.value)
    pregunta.value = res.security_question
  } catch (err) {
    error.value =
      err.status === 404
        ? 'Esta cuenta no tiene pregunta secreta. Usa la recuperación por correo.'
        : mensajeDeError(err, 'No se pudo consultar la pregunta.')
  } finally {
    cargando.value = false
  }
}

async function guardarConRespuesta() {
  error.value = ''
  cargando.value = true
  try {
    await restablecerConRespuesta({
      email: correo.value,
      answer: respuesta.value,
      new_password: nueva.password,
    })
    router.push({ name: rutaLogin, query: { restablecida: '1' } })
  } catch (err) {
    error.value =
      err.status === 401
        ? 'La respuesta no es correcta.'
        : mensajeDeError(err, 'No se pudo cambiar la contraseña.')
  } finally {
    cargando.value = false
  }
}
</script>

<template>
  <section class="vista vista-angosta">
    <h1>Restablecer contraseña</h1>

    <!-- Llegó desde el enlace del correo: solo pide la nueva contraseña -->
    <form v-if="tokenEnlace" class="formulario" @submit.prevent="guardarConEnlace">
      <p>
        Crea una nueva contraseña para <strong>{{ correoEnlace }}</strong
        >.
      </p>
      <label class="campo">
        Nueva contraseña
        <input v-model="nueva.password" type="password" autocomplete="new-password" required />
      </label>
      <label class="campo">
        Confirmar contraseña
        <input v-model="nueva.confirmar" type="password" autocomplete="new-password" required />
      </label>
      <ul class="reglas">
        <li v-for="r in reglas" :key="r.texto" :class="{ ok: r.ok }">
          {{ r.ok ? '✓' : '•' }} {{ r.texto }}
        </li>
      </ul>
      <p v-if="error" class="mensaje-error" role="alert">{{ error }}</p>
      <button type="submit" class="boton" :disabled="cargando || !passwordValida">
        {{ cargando ? 'Guardando…' : 'Guardar contraseña' }}
      </button>
    </form>

    <template v-else>
      <div class="metodos" role="tablist" aria-label="Método de recuperación">
        <button
          type="button"
          role="tab"
          class="chip"
          :class="{ activo: metodo === 'correo' }"
          :aria-selected="metodo === 'correo'"
          @click="cambiarMetodo('correo')"
        >
          Por correo
        </button>
        <button
          type="button"
          role="tab"
          class="chip"
          :class="{ activo: metodo === 'pregunta' }"
          :aria-selected="metodo === 'pregunta'"
          @click="cambiarMetodo('pregunta')"
        >
          Pregunta secreta
        </button>
      </div>

      <!-- Método 1: correo -->
      <template v-if="metodo === 'correo'">
        <p v-if="mensaje" class="aviso" role="status">{{ mensaje }}</p>
        <form v-else class="formulario" @submit.prevent="enviarCorreo">
          <p>Escribe tu correo y te mandamos un enlace para cambiar tu contraseña.</p>
          <label class="campo">
            Correo
            <input
              v-model="correo"
              type="email"
              autocomplete="email"
              placeholder="usuario@zantedeschia.mx"
              required
            />
          </label>
          <p v-if="error" class="mensaje-error" role="alert">{{ error }}</p>
          <button type="submit" class="boton" :disabled="cargando">
            {{ cargando ? 'Enviando…' : 'Enviar enlace' }}
          </button>
        </form>
      </template>

      <!-- Método 2: pregunta secreta -->
      <template v-else>
        <form v-if="!pregunta" class="formulario" @submit.prevent="buscarPregunta">
          <p>Escribe tu correo para mostrarte tu pregunta secreta.</p>
          <label class="campo">
            Correo
            <input v-model="correo" type="email" autocomplete="email" required />
          </label>
          <p v-if="error" class="mensaje-error" role="alert">{{ error }}</p>
          <button type="submit" class="boton" :disabled="cargando">Continuar</button>
        </form>

        <form v-else class="formulario" @submit.prevent="guardarConRespuesta">
          <p>
            <strong>{{ pregunta }}</strong>
          </p>
          <label class="campo">
            Tu respuesta
            <input v-model="respuesta" autocomplete="off" maxlength="100" required />
          </label>
          <label class="campo">
            Nueva contraseña
            <input v-model="nueva.password" type="password" autocomplete="new-password" required />
          </label>
          <label class="campo">
            Confirmar contraseña
            <input v-model="nueva.confirmar" type="password" autocomplete="new-password" required />
          </label>
          <ul class="reglas">
            <li v-for="r in reglas" :key="r.texto" :class="{ ok: r.ok }">
              {{ r.ok ? '✓' : '•' }} {{ r.texto }}
            </li>
          </ul>
          <p v-if="error" class="mensaje-error" role="alert">{{ error }}</p>
          <button type="submit" class="boton" :disabled="cargando || !passwordValida">
            {{ cargando ? 'Guardando…' : 'Cambiar contraseña' }}
          </button>
        </form>
      </template>
    </template>

    <p class="texto-centro">
      <RouterLink :to="{ name: rutaLogin }">Volver a iniciar sesión</RouterLink>
    </p>
  </section>
</template>

<style scoped>
.metodos {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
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
</style>
