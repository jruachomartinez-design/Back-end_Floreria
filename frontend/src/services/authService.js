import { api } from './api'

/**
 * Inicia sesión con POST /auth/login.
 */
export function iniciarSesionApi({ email, password }) {
  return api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

/**
 * Registra un cliente nuevo con POST /auth/signup.
 */
export function registrarUsuarioApi({
  first_name,
  last_name,
  second_last_name,
  email,
  password,
  phone,
}) {
  const payload = {
    first_name: first_name.trim(),
    last_name: last_name.trim(),
    email: email.trim(),
    password,
  }

  if (second_last_name?.trim()) {
    payload.second_last_name = second_last_name.trim()
  }
  if (phone?.trim()) {
    payload.phone = phone.trim()
  }

  return api('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
