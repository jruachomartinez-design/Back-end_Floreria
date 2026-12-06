import { expect, test } from '@playwright/test'
import { ADMIN, iniciarSesion, iniciarSesionAdmin, registrarCliente } from './helpers'

// Casos de prueba PF-11 a PF-13 del plan de pruebas (README, Unidad 4).

test.describe('Rutas protegidas del frontend', () => {
  test('PF-11 un visitante que entra a /admin va al login del panel', async ({ page }) => {
    await page.goto('/admin/pedidos')
    await expect(page).toHaveURL(/\/admin\/iniciar-sesion\?redirect=/)
    await expect(page.getByRole('heading', { name: 'Panel de administración' })).toBeVisible()
  })

  test('PF-12 un cliente no puede entrar al panel ni con su sesión', async ({ page }) => {
    const email = await registrarCliente(page)
    await page.goto('/admin')
    await expect(page).toHaveURL(/\/admin\/iniciar-sesion/)

    // Tampoco puede iniciar sesión en el login del panel.
    await page.getByRole('textbox', { name: 'Correo o usuario' }).fill(email)
    await page.getByRole('textbox', { name: 'Contraseña' }).fill('Segura123')
    await page.getByRole('button', { name: 'Iniciar sesión' }).click()
    await expect(page).toHaveURL(/\/admin\/iniciar-sesion/)
    await expect(page.locator('.mensaje-error')).toBeVisible()
  })

  test('PF-13 el admin va a su panel aunque entre por el login de clientes, y no ve la tienda de compras', async ({
    page,
  }) => {
    await iniciarSesion(page, ADMIN.email, ADMIN.password)
    await expect(page).toHaveURL(/\/admin$/)

    for (const ruta of ['/carrito', '/compra/pago', '/favoritos']) {
      await page.goto(ruta)
      await expect(page).toHaveURL(/\/admin$/)
    }
    await page.goto('/perfil')
    await expect(page).toHaveURL(/\/admin\/cuenta$/)

    await page.goto('/flores')
    await expect(page.getByRole('button', { name: 'AÑADIR' })).toHaveCount(0)
  })

  test('PF-14 cerrar sesión en el panel bloquea volver a entrar con el botón Atrás', async ({
    page,
  }) => {
    await iniciarSesionAdmin(page)
    await page.getByRole('button', { name: 'Cerrar sesión' }).last().click()
    await page.goto('/admin')
    await expect(page).toHaveURL(/\/admin\/iniciar-sesion/)
  })
})
