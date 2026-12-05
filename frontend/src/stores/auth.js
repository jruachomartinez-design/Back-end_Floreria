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
  const usuario = ref(leerUsuarioGuardado())

  const estaLogueado = computed(() => !!token.value)
  const userId = computed(() => usuario.value?.id ?? null)
  const esAdmin = computed(
    () =>
      estaLogueado.value &&
      (usuario.value?.role === 'admin' || usuario.value?.rol === 'admin'),
  )

  function guardarSesion(nuevoToken, datosUsuario) {
    token.value = nuevoToken
    usuario.value = datosUsuario
    localStorage.setItem('token', nuevoToken)
    localStorage.setItem('usuario', JSON.stringify(datosUsuario))
  }

  function cerrarSesion() {
    token.value = null
    usuario.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
  }

  return { token, usuario, userId, estaLogueado, esAdmin, guardarSesion, cerrarSesion }
})
