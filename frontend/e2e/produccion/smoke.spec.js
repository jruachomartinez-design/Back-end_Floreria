/* global process */
import { expect, test } from '@playwright/test'

// Casos PD-01 a PD-07 del plan de pruebas (README, Unidad 4): pruebas
// posteriores al despliegue. Solo lectura; no modifican la base de producción.

const API = process.env.PROD_API_URL ?? 'https://floreria-backend-yblr.onrender.com'

test.describe('Sitio publicado', () => {
  test('PD-01 la API responde y está conectada a la base de datos', async ({ request }) => {
    const res = await request.get(`${API}/health`, { timeout: 90_000 })
    expect(res.status()).toBe(200)
    expect(await res.json()).toMatchObject({ status: 'ok', database: 'up' })
  })

  test('PD-02 el sitio carga por HTTPS y el catálogo trae productos de la API', async ({ page }) => {
    const peticionesApi = []
    page.on('request', (r) => {
      if (r.url().startsWith(API)) peticionesApi.push(r.url())
    })
    await page.goto('/flores')
    expect(page.url()).toMatch(/^https:\/\//)
    await expect(page.getByRole('heading', { name: 'Catálogo de Flores' }).first()).toBeVisible()
    await expect(page.getByRole('button', { name: /AÑADIR/ }).first()).toBeVisible()
    // El frontend publicado le pega al backend de Render, no a localhost.
    expect(peticionesApi.some((u) => u.includes('/products'))).toBe(true)
  })

  test('PD-03 el detalle de un producto abre desde el catálogo', async ({ page }) => {
    await page.goto('/flores')
    const primero = page.locator('a[href^="/flores/"]').first()
    await primero.click()
    await expect(page).toHaveURL(/\/flores\/\d+$/)
    await expect(page.getByRole('button', { name: 'AÑADIR AL CARRITO' })).toBeVisible()
  })

  test('PD-04 recargar una ruta interna no da 404 (reescritura de Vercel)', async ({ page }) => {
    const res = await page.goto('/iniciar-sesion')
    expect(res?.status()).toBe(200)
    await expect(page.getByRole('heading', { name: 'Inicio' })).toBeVisible()
  })

  test('PD-05 el panel de administración exige iniciar sesión', async ({ page }) => {
    await page.goto('/admin/pedidos')
    await expect(page).toHaveURL(/\/admin\/iniciar-sesion/)
  })

  test('PD-06 credenciales incorrectas se rechazan sin revelar detalles', async ({ page }) => {
    await page.goto('/iniciar-sesion')
    await page.getByRole('textbox', { name: 'Correo o usuario' }).fill('no-existe@prueba.mx')
    await page.getByRole('textbox', { name: 'Contraseña' }).fill('Incorrecta1')
    await page.getByRole('button', { name: 'Iniciar sesión' }).click()
    await expect(page.getByRole('alert')).toBeVisible()
    await expect(page).toHaveURL(/\/iniciar-sesion/)
  })

  test('PD-07 la API publicada mantiene la seguridad: 401, HSTS y CORS', async ({ request }) => {
    const sinToken = await request.get(`${API}/orders`)
    expect(sinToken.status()).toBe(401)

    const productos = await request.get(`${API}/products`, {
      headers: { Origin: 'https://floreria-zantedeschia.vercel.app' },
    })
    const h = productos.headers()
    expect(h['strict-transport-security']).toContain('max-age=')
    expect(h['x-content-type-options']).toBe('nosniff')
    expect(h['access-control-allow-origin']).toBe('https://floreria-zantedeschia.vercel.app')

    const ajeno = await request.get(`${API}/products`, {
      headers: { Origin: 'https://sitio-malicioso.com' },
    })
    expect(ajeno.headers()['access-control-allow-origin']).toBeUndefined()
  })
})
