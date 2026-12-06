import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

function leerUsuarioGuardado() {
  try {
    return JSON.parse(localStorage.getItem('usuario') || 'null')
  } catch {
    return null
  }
}

// Store de la sesión — Joan
// Compatible tanto con `role` (respuesta real del backend) como con `rol`
export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token'))
  // El refresh token permite renovar el access token (15 min) sin volver a iniciar sesión.
  const refreshToken = ref(localStorage.getItem('refresh_token'))
  const usuario = ref(leerUsuarioGuardado())

  const estaLogueado = computed(() => !!token.value)
  const userId = computed(() => usuario.value?.id ?? null)
  const esAdmin = computed(
    () => estaLogueado.value && (usuario.value?.role === 'admin' || usuario.value?.rol === 'admin'),
  )

  function guardarSesion(nuevoToken, datosUsuario, nuevoRefresh) {
    token.value = nuevoToken
    usuario.value = datosUsuario
    localStorage.setItem('token', nuevoToken)
    localStorage.setItem('usuario', JSON.stringify(datosUsuario))
    if (nuevoRefresh) {
      refreshToken.value = nuevoRefresh
      localStorage.setItem('refresh_token', nuevoRefresh)
    }
  }

  // Refresca los datos del usuario (p. ej. después de editar el perfil) sin tocar los tokens.
  function actualizarUsuario(datosUsuario) {
    usuario.value = datosUsuario
    localStorage.setItem('usuario', JSON.stringify(datosUsuario))
  }

  function cerrarSesion() {
    token.value = null
    usuario.value = null
    refreshToken.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    localStorage.removeItem('refresh_token')
  }

  return {
    token,
    refreshToken,
    usuario,
    userId,
    estaLogueado,
    esAdmin,
    guardarSesion,
    actualizarUsuario,
    cerrarSesion,
  }
})
