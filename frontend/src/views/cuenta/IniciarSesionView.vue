<script setup>
// Le toca a Joan — issue #27
// Login del cliente (RF-USER-15), sale del frame "inicio-de-sesion" del Figma
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { iniciarSesionApi } from '@/services/authService'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const correo = ref('')
const contrasena = ref('')
const recordarme = ref(false)
const error = ref('')
const cargando = ref(false)

async function iniciarSesion() {
  error.value = ''
  cargando.value = true
  try {
    const res = await iniciarSesionApi({
      email: correo.value.trim(),
      password: contrasena.value,
    })
    auth.guardarSesion(res.access_token, res.user)

    const destino =
      typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/')
        ? route.query.redirect
        : '/perfil'
    router.push(destino)
  } catch (err) {
    if (err.status === 401) {
      error.value = 'Correo o contraseña incorrectos.'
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
  <section class="vista vista-angosta">
    <h1>Iniciar sesión</h1>

    <form class="formulario" @submit.prevent="iniciarSesion">
      <label class="campo">
        Correo electrónico
        <input v-model="correo" type="email" placeholder="usuario@zantedeschia.mx" required />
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
        <RouterLink to="/restablecer-contrasena">¿Olvidaste tu contraseña?</RouterLink>
      </div>

      <!-- el mensaje de error del figma: "Correo o contraseña incorrectos" -->
      <p v-if="error" class="mensaje-error">{{ error }}</p>

      <button type="submit" class="boton" :disabled="cargando">
        {{ cargando ? 'Ingresando...' : 'Iniciar sesión' }}
      </button>
    </form>

    <p class="texto-centro">
      ¿Aún no tienes una cuenta?
      <RouterLink to="/registro">Regístrate</RouterLink>
    </p>
  </section>
</template>
