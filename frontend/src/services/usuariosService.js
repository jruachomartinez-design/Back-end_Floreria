import { api } from './api'

/** Lista los usuarios registrados con GET /users (solo administrador). */
export function obtenerUsuarios() {
  return api('/users')
}
