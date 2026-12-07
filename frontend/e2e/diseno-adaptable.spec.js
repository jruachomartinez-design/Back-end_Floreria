import { expect, test } from '@playwright/test'

// Caso PF-17 del plan de pruebas (README, Unidad 4). RNF-L&F-04: diseño adaptable.
// Ninguna página debe ser más ancha que la pantalla del celular (defecto #86).

const RUTAS = [
  '/',
  '/nosotros',
  '/flores',
  '/flores/1',
  '/carrito',
  '/compra/entrega',
  '/iniciar-sesion',
  '/registro',
  '/restablecer-contrasena',
  '/admin/iniciar-sesion',
]
const ANCHOS = [360, 390, 430] // Android chico, iPhone y celular grande

test('PF-17 ninguna página se desborda a lo ancho en celular', async ({ page }) => {
  const desbordadas = []
  for (const ancho of ANCHOS) {
    await page.setViewportSize({ width: ancho, height: 800 })
    for (const ruta of RUTAS) {
      await page.goto(ruta)
      await page.waitForLoadState('networkidle')
      const anchoPagina = await page.evaluate(() => document.documentElement.scrollWidth)
      if (anchoPagina > ancho) desbordadas.push(`${ruta} a ${ancho}px mide ${anchoPagina}px`)
    }
  }
  expect(desbordadas).toEqual([])
})
