// Las fechas de entrega se guardan como DATE ("2026-12-24"). new Date("2026-12-24")
// las interpreta como medianoche UTC, que en Torreón (UTC-6) cae el día anterior;
// por eso aquí se tratan siempre como fechas locales.

/** "2026-12-24" (o un ISO completo) → Date local a mediodía del mismo día. */
export function fechaLocal(fecha) {
  const [y, m, d] = String(fecha).slice(0, 10).split('-').map(Number)
  return new Date(y, m - 1, d, 12)
}

/** Formatea una fecha de entrega sin corrimiento de zona horaria. */
export function formatearFechaEntrega(fecha, opciones = { dateStyle: 'long' }) {
  if (!fecha) return '—'
  return fechaLocal(fecha).toLocaleDateString('es-MX', opciones)
}

/** Día local en formato AAAA-MM-DD (toISOString daría el día en UTC). */
export function diaLocalISO(fecha = new Date()) {
  const f = new Date(fecha)
  return [
    f.getFullYear(),
    String(f.getMonth() + 1).padStart(2, '0'),
    String(f.getDate()).padStart(2, '0'),
  ].join('-')
}
