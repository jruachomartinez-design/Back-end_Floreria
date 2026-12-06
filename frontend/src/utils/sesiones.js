// Utilidades para mostrar las sesiones activas (multisesión) en el perfil y en la cuenta del admin.

export function describirDispositivo(userAgent = '') {
  const ua = userAgent || ''
  const navegador = /Edg\//.test(ua)
    ? 'Edge'
    : /Chrome\//.test(ua)
      ? 'Chrome'
      : /Firefox\//.test(ua)
        ? 'Firefox'
        : /Safari\//.test(ua)
          ? 'Safari'
          : 'Navegador'
  const sistema = /iPhone|iPad/.test(ua)
    ? 'iPhone/iPad'
    : /Android/.test(ua)
      ? 'Android'
      : /Mac OS X/.test(ua)
        ? 'Mac'
        : /Windows/.test(ua)
          ? 'Windows'
          : /Linux/.test(ua)
            ? 'Linux'
            : 'otro dispositivo'
  return `${navegador} en ${sistema}`
}

export const formatoFechaSesion = (fecha) =>
  new Date(fecha).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })

// Misma política que el backend (IsStrongPassword).
export function reglasContrasena(nueva, confirmar, actual = '') {
  return [
    { texto: 'Mínimo 8 caracteres', ok: nueva.length >= 8 },
    { texto: 'Al menos una mayúscula y un número', ok: /[A-Z]/.test(nueva) && /\d/.test(nueva) },
    { texto: 'Diferente a la contraseña actual', ok: nueva.length > 0 && nueva !== actual },
    { texto: 'La confirmación coincide', ok: nueva.length > 0 && nueva === confirmar },
  ]
}
