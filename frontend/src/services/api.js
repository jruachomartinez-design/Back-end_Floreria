import { useAuthStore } from '@/stores/auth'

// Helper para pegarle al back, lo usamos las dos
// La URL se pone en el .env (ver .env.example)
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

// Si varias peticiones reciben 401 al mismo tiempo, comparten una sola renovación.
let renovacionEnCurso = null

async function renovarSesion(auth) {
  if (!auth.refreshToken) return false
  renovacionEnCurso ??= fetch(`${API_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: auth.refreshToken }),
  })
    .then(async (res) => {
      if (!res.ok) return false
      const datos = await res.json()
      auth.guardarSesion(datos.access_token, datos.user, datos.refresh_token)
      return true
    })
    .catch(() => false)
    .finally(() => {
      renovacionEnCurso = null
    })
  return renovacionEnCurso
}

export async function api(ruta, opciones = {}, reintento = true) {
  const auth = useAuthStore()
  const headers = { 'Content-Type': 'application/json', ...opciones.headers }

  if (auth.token && !headers.Authorization) {
    headers.Authorization = `Bearer ${auth.token}`
  }

  const respuesta = await fetch(`${API_URL}${ruta}`, { ...opciones, headers })

  // Access token vencido: se renueva con el refresh token y se repite la petición una vez.
  // Las rutas /auth/* no se reintentan (un 401 ahí significa credenciales inválidas).
  if (respuesta.status === 401 && reintento && auth.token && !ruta.startsWith('/auth/')) {
    if (await renovarSesion(auth)) {
      const { Authorization: _vencido, ...resto } = opciones.headers ?? {}
      return api(ruta, { ...opciones, headers: resto }, false)
    }
    auth.cerrarSesion()
  }

  if (!respuesta.ok) {
    // el mensaje de error lo mostramos en la vista que llame (#33)
    const error = await respuesta.json().catch(() => ({}))
    const mensaje = Array.isArray(error.message)
      ? error.message.join('. ')
      : error.message || `Error ${respuesta.status}`
    const err = new Error(mensaje)
    err.status = respuesta.status
    throw err
  }

  // algunos endpoints (como DELETE) no regresan nada
  return respuesta.status === 204 ? null : respuesta.json()
}
