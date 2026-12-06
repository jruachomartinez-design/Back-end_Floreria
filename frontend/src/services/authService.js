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

/**
 * Segundo paso del login cuando la cuenta tiene MFA: POST /auth/mfa/verify.
 * Recibe el mfa_token que devolvió /auth/login y el código de 6 dígitos de la app.
 */
export function verificarMfaApi({ mfa_token, code }) {
  return api('/auth/mfa/verify', {
    method: 'POST',
    body: JSON.stringify({ mfa_token, code: code.replace(/\s/g, '') }),
  })
}

/** Datos actuales del usuario autenticado (incluye mfa_enabled y pregunta secreta). */
export function obtenerMiPerfil() {
  return api('/auth/me')
}

// ---------- MFA (TOTP) ----------

/** Genera el secreto y el código QR para registrar la cuenta en la app autenticadora. */
export function iniciarConfiguracionMfa() {
  return api('/auth/mfa/setup', { method: 'POST' })
}

export function activarMfa(code) {
  return api('/auth/mfa/enable', { method: 'POST', body: JSON.stringify({ code }) })
}

export function desactivarMfa(code) {
  return api('/auth/mfa/disable', { method: 'POST', body: JSON.stringify({ code }) })
}

// ---------- Sesiones (multisesión) ----------

export function obtenerSesiones() {
  return api('/auth/sessions')
}

export function cerrarSesionRemota(id) {
  return api(`/auth/sessions/${id}`, { method: 'DELETE' })
}

export function cerrarOtrasSesiones() {
  return api('/auth/sessions', { method: 'DELETE' })
}

// ---------- Recuperación de contraseña ----------

export function solicitarRestablecimiento(email) {
  return api('/auth/password/forgot', {
    method: 'POST',
    body: JSON.stringify({ email: email.trim() }),
  })
}

export function restablecerConToken({ email, token, new_password }) {
  return api('/auth/password/reset', {
    method: 'POST',
    body: JSON.stringify({ email: email.trim(), token, new_password }),
  })
}

export function obtenerPreguntaSecreta(email) {
  return api('/auth/password/question', {
    method: 'POST',
    body: JSON.stringify({ email: email.trim() }),
  })
}

export function restablecerConRespuesta({ email, answer, new_password }) {
  return api('/auth/password/reset-with-answer', {
    method: 'POST',
    body: JSON.stringify({ email: email.trim(), answer, new_password }),
  })
}

export function guardarPreguntaSecreta({ question, answer, current_password }) {
  return api('/auth/security-question', {
    method: 'PUT',
    body: JSON.stringify({ question, answer, current_password }),
  })
}

// Edita el perfil propio (RF-USER-12) y opcionalmente la contraseña (RF-USER-14).
// Requiere { current_password } y los campos a cambiar.
export function actualizarMiPerfil(datos) {
  return api('/auth/me', { method: 'PATCH', body: JSON.stringify(datos) })
}
