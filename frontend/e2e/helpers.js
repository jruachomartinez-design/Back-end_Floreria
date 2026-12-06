import { expect } from '@playwright/test'

export const ADMIN = { email: 'admin@zantedeschia.test', password: 'AdminE2e123' }
export const PASSWORD = 'Segura123'

let contador = 0
export const correoUnico = (prefijo = 'cliente') =>
  `${prefijo}${Date.now()}${++contador}@prueba.mx`

/** Registra un cliente desde el formulario y devuelve su correo. */
export async function registrarCliente(page, datos = {}) {
  const email = datos.email ?? correoUnico()
  await page.goto('/registro')
  await page.getByRole('textbox', { name: 'NOMBRE' }).fill(datos.nombre ?? 'Laura')
  await page.getByRole('textbox', { name: 'APELLIDO PATERNO' }).fill('Méndez')
  await page.getByRole('textbox', { name: 'EMAIL' }).fill(email)
  await page.getByRole('textbox', { name: 'CONTRASEÑA' }).fill(datos.password ?? PASSWORD)
  if (datos.telefono) await page.getByRole('textbox', { name: 'TELÉFONO' }).fill(datos.telefono)
  await page.getByRole('checkbox', { name: /Acepto los términos/ }).check()
  await page.getByRole('button', { name: 'Crear cuenta' }).click()
  // Se espera a que el registro termine antes de seguir navegando.
  if (datos.esperarPerfil !== false) await page.waitForURL(/\/perfil$/)
  return email
}

export async function iniciarSesion(page, email, password = PASSWORD) {
  await page.goto('/iniciar-sesion')
  await page.getByRole('textbox', { name: 'Correo o usuario' }).fill(email)
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(password)
  await page.getByRole('button', { name: 'Iniciar sesión' }).click()
}

export async function iniciarSesionAdmin(page) {
  await page.goto('/admin/iniciar-sesion')
  await page.getByRole('textbox', { name: 'Correo o usuario' }).fill(ADMIN.email)
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(ADMIN.password)
  await page.getByRole('button', { name: 'Iniciar sesión' }).click()
  await expect(page.getByRole('heading', { name: 'Panel general' })).toBeVisible()
}

/** Agrega un producto al carrito desde su detalle. */
export async function agregarAlCarrito(page, nombre) {
  await page.goto('/flores')
  await page.getByRole('link', { name: nombre }).first().click()
  await expect(page.getByRole('heading', { level: 1, name: nombre })).toBeVisible()
  await page.getByRole('button', { name: 'AÑADIR AL CARRITO' }).click()
}

/** Completa entrega (recoger en el atelier) y paga en caja. Devuelve el folio. */
export async function comprarCarrito(page, { fecha = '2026-12-24' } = {}) {
  await page.goto('/carrito')
  await page.getByRole('link', { name: 'PAGAR' }).click()
  await expect(page.getByRole('heading', { name: 'Detalles de Entrega' })).toBeVisible()
  await page.getByRole('textbox', { name: /FECHA DE ENTREGA/ }).fill(fecha)
  await page.getByRole('combobox', { name: /FRANJA HORARIA/ }).selectOption({ index: 1 })
  await page.getByRole('button', { name: 'Continuar a Método de Pago' }).click()

  await expect(page.getByRole('heading', { name: 'Finalizar Método de Pago' })).toBeVisible()
  await page.getByRole('tab', { name: 'Pagar en caja' }).click()
  await page.getByRole('button', { name: /Confirmar Pedido por/ }).click()

  await page.waitForURL(/\/compra\/confirmacion\/\d+|\/iniciar-sesion/)
  if (!/\/compra\/confirmacion\//.test(page.url())) throw new Error('No se completó la compra')
  return Number(new URL(page.url()).pathname.split('/').pop())
}
