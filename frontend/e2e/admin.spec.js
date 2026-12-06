import { expect, test } from '@playwright/test'
import { agregarAlCarrito, comprarCarrito, iniciarSesionAdmin, registrarCliente } from './helpers'

// Casos de prueba PF-08 a PF-10 del plan de pruebas (README, Unidad 4).

/** Crea una flor desde el inventario del panel (el admin ya inició sesión). */
async function crearFlor(page, nombre) {
  await page.getByRole('link', { name: 'Inventario', exact: true }).click()
  await page.getByRole('button', { name: 'Agregar flor' }).click()
  await page.getByRole('textbox', { name: 'Nombre del arreglo' }).fill(nombre)
  await page.getByRole('spinbutton', { name: 'Cantidad disponible' }).fill('12')
  await page.getByRole('spinbutton', { name: 'Precio (MXN)' }).fill('420')
  await page.getByRole('combobox', { name: 'Categoría' }).selectOption({ label: 'Ramos' })
  await page.getByRole('textbox', { name: 'Descripción' }).fill('Flores de temporada')
  await page.getByRole('button', { name: 'Guardar' }).click()
  await expect(page.getByRole('row', { name: new RegExp(nombre) })).toBeVisible()
}

test.describe('Panel de administración', () => {
  test('PF-08 el admin publica una flor y aparece en la tienda', async ({ page }) => {
    const nombre = `Tulipanes holandeses ${Date.now()}`
    await iniciarSesionAdmin(page)
    await crearFlor(page, nombre)

    await page.goto('/flores')
    await expect(page.getByRole('heading', { level: 3, name: nombre })).toBeVisible()
  })

  test('PF-09 eliminar una flor la oculta de la tienda y restaurarla la vuelve a mostrar', async ({
    page,
  }) => {
    const nombre = `Lirios ${Date.now()}`
    await iniciarSesionAdmin(page)
    await crearFlor(page, nombre)

    page.once('dialog', (dialog) => dialog.accept())
    await page.getByRole('row', { name: new RegExp(nombre) }).getByRole('button', { name: 'Eliminar' }).click()
    await page.goto('/flores')
    await expect(page.getByRole('heading', { level: 3, name: nombre })).toHaveCount(0)

    await page.goto('/admin/productos')
    await page.locator('select').nth(1).selectOption('eliminado')
    await page.getByRole('row', { name: new RegExp(nombre) }).getByRole('button', { name: 'Restaurar' }).click()
    await page.goto('/flores')
    await expect(page.getByRole('heading', { level: 3, name: nombre })).toBeVisible()
  })
  test('PF-10 el pedido de un cliente llega al panel con su fecha y se marca como entregado', async ({
    browser,
  }) => {
    // Cliente y admin en navegadores separados, como en la vida real.
    const cliente = await browser.newPage()
    await registrarCliente(cliente)
    await agregarAlCarrito(cliente, 'Ramo de rosas rojas')
    const folio = await comprarCarrito(cliente, { fecha: '2026-12-24' })
    await cliente.close()

    const admin = await browser.newPage()
    await iniciarSesionAdmin(admin)
    await admin.getByRole('link', { name: /^Pedidos/ }).click()
    const fila = admin.getByRole('row', { name: new RegExp(`#${folio} `) })
    // Regresión del defecto de zona horaria: debe decir 24, no 23.
    await expect(fila).toContainText('24 dic 2026')
    await expect(fila).toContainText('Apartado')

    await fila.getByRole('link', { name: 'Ver detalle' }).click()
    await expect(admin.getByText('24 de diciembre de 2026')).toBeVisible()
    await admin.getByRole('combobox', { name: 'Estado' }).selectOption('fulfilled')

    await admin.getByRole('link', { name: /^Pedidos/ }).click()
    await expect(admin.getByRole('row', { name: new RegExp(`#${folio} `) })).toContainText('Entregado')
    await admin.close()
  })
})
