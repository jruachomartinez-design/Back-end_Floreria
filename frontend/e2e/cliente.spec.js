import { expect, test } from '@playwright/test'
import {
  agregarAlCarrito,
  comprarCarrito,
  iniciarSesion,
  PASSWORD,
  registrarCliente,
} from './helpers'

// Casos de prueba PF-01 a PF-07 del plan de pruebas (README, Unidad 4).

test.describe('Cuenta del cliente', () => {
  test('PF-01 registrarse lleva al perfil con los datos capturados', async ({ page }) => {
    const email = await registrarCliente(page, { nombre: 'Valeria', telefono: '8711234567' })

    await expect(page).toHaveURL(/\/perfil$/)
    await expect(page.getByRole('heading', { name: 'Valeria Méndez' })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'CORREO ELECTRÓNICO PRINCIPAL' })).toHaveValue(email)
    await expect(page.getByRole('textbox', { name: 'TELÉFONO MÓVIL (WHATSAPP)' })).toHaveValue('8711234567')
  })

  test('PF-02 el registro rechaza un teléfono incompleto y una contraseña débil', async ({ page }) => {
    await registrarCliente(page, { telefono: '87112', esperarPerfil: false })
    await expect(page.getByRole('alert')).toContainText('10 dígitos')
    await expect(page).toHaveURL(/\/registro$/)

    await page.getByRole('textbox', { name: 'TELÉFONO' }).fill('')
    await page.getByRole('textbox', { name: 'CONTRASEÑA' }).fill('debil')
    await page.getByRole('button', { name: 'Crear cuenta' }).click()
    await expect(page).toHaveURL(/\/registro$/)
  })

  test('PF-03 iniciar sesión: error con contraseña incorrecta y acceso con la correcta', async ({
    page,
  }) => {
    const email = await registrarCliente(page)
    await page.getByRole('button', { name: 'Cerrar Sesión Segura' }).click()

    await iniciarSesion(page, email, 'Incorrecta1')
    await expect(page.getByRole('alert')).toBeVisible()
    await expect(page).toHaveURL(/\/iniciar-sesion/)

    await iniciarSesion(page, email, PASSWORD)
    await expect(page).toHaveURL(/\/perfil$/)
  })
})

test.describe('Catálogo, carrito y compra', () => {
  test('PF-04 buscar en el catálogo muestra solo lo que coincide @celular', async ({ page }) => {
    await page.goto('/flores?q=girasol')
    await expect(page).toHaveTitle('Catálogo de flores | Florería Zantedeschia')
    await expect(page.getByRole('heading', { level: 3, name: 'Girasoles de campo' })).toBeVisible()
    await expect(page.getByRole('heading', { level: 3, name: 'Orquídea blanca' })).toHaveCount(0)
  })

  test('PF-05 compra completa: carrito, entrega, pago en caja, confirmación e historial @celular', async ({
    page,
  }) => {
    await registrarCliente(page)
    await agregarAlCarrito(page, 'Ramo de rosas rojas')
    await agregarAlCarrito(page, 'Girasoles de campo')

    await page.goto('/carrito')
    await expect(page.getByText('$879.00 MXN').first()).toBeVisible()

    const folio = await comprarCarrito(page)
    await expect(page.getByText(`#${folio}`).first()).toBeVisible()

    await page.goto('/pedidos')
    await expect(page.getByText(`#${folio}`).first()).toBeVisible()
    await expect(page.getByText('24/12/2026').first()).toBeVisible()

    // El carrito queda vacío después de comprar.
    await page.goto('/carrito')
    await expect(page.getByRole('heading', { name: 'Tu carrito está vacío' })).toBeVisible()
  })

  test('PF-06 un visitante debe iniciar sesión antes de confirmar el pago', async ({ page }) => {
    await agregarAlCarrito(page, 'Orquídea blanca')
    await comprarCarrito(page).catch(() => {})
    await expect(page).toHaveURL(/\/iniciar-sesion\?redirect=(\/|%2F)compra(\/|%2F)pago/)
  })

  test('PF-07 favoritos: guardar un producto y verlo en la lista', async ({ page }) => {
    await registrarCliente(page)
    await page.goto('/flores')
    await page.getByRole('button', { name: 'Agregar Orquídea blanca a favoritos' }).click()

    await page.goto('/favoritos')
    await expect(page.getByRole('heading', { name: 'Orquídea blanca' })).toBeVisible()
  })
})
