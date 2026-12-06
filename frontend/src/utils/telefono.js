// Teléfono de México: 10 dígitos (lada + número). El backend aplica la misma regla.
export const DIGITOS_TELEFONO = 10

/** Deja solo dígitos y corta en 10; úsalo en @input del campo. */
export function limpiarTelefono(valor) {
  return String(valor ?? '')
    .replace(/\D/g, '')
    .slice(0, DIGITOS_TELEFONO)
}

/** Vacío (opcional) o exactamente 10 dígitos. */
export function telefonoValido(valor) {
  const v = String(valor ?? '')
  return v === '' || /^\d{10}$/.test(v)
}

export const MENSAJE_TELEFONO = 'El teléfono debe tener 10 dígitos (lada + número), sin espacios.'
