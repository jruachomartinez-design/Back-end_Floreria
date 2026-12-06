import { expect, test } from '@playwright/test'
import { authenticator } from 'otplib'
import { iniciarSesion, PASSWORD, registrarCliente } from './helpers'

// Casos de prueba PF-15 y PF-16 del plan de pruebas (README, Unidad 4).

test.describe('Seguridad de la cuenta', () => {
  test('PF-15 activar MFA y entrar con contraseña + código de la app', async ({ page }) => {
    const email = await registrarCliente(page)
    await page.getByRole('button', { name: 'Activar verificación en dos pasos' }).click()
    const clave = (await page.locator('code').first().innerText()).trim()
    await page
      .getByRole('textbox', { name: /Escribe el código de 6 dígitos/ })
      .fill(authenticator.generate(clave))
    await page.getByRole('button', { name: 'Activar', exact: true }).click()
    await expect(page.getByText('Activada')).toBeVisible()

    await page.getByRole('button', { name: 'Cerrar Sesión Segura' }).click()
    await iniciarSesion(page, email)
    // Segundo paso: la contraseña sola no basta.
    const campoCodigo = page.getByRole('textbox', { name: 'Código de verificación' })
    await expect(campoCodigo).toBeVisible()
    await expect(page).toHaveURL(/\/iniciar-sesion/)
    await campoCodigo.fill(authenticator.generate(clave))
    await page.getByRole('button', { name: 'Verificar' }).click()
    await expect(page).toHaveURL(/\/perfil$/)
  })

  test('PF-16 recuperar la contraseña con la pregunta secreta', async ({ page }) => {
    const email = await registrarCliente(page)
    await page.getByRole('button', { name: 'Configurar pregunta' }).click()
    await page.getByRole('combobox', { name: 'Pregunta' }).selectOption({ label: '¿Cuál es tu flor favorita?' })
    await page.getByRole('textbox', { name: 'Respuesta' }).fill('Alcatraz')
    await page.getByRole('textbox', { name: /Contraseña actual \(para confirmar/ }).fill(PASSWORD)
    await page.getByRole('button', { name: 'Guardar', exact: true }).last().click()
    await expect(page.getByText('¿Cuál es tu flor favorita?').first()).toBeVisible()

    await page.getByRole('button', { name: 'Cerrar Sesión Segura' }).click()
    await page.goto('/iniciar-sesion')
    await page.getByRole('link', { name: '¿Olvidaste tu contraseña?' }).click()
    await page.getByRole('tab', { name: 'Pregunta secreta' }).click()
    await page.getByRole('textbox', { name: 'Correo' }).fill(email)
    await page.getByRole('button', { name: 'Continuar' }).click()

    await expect(page.getByText('¿Cuál es tu flor favorita?')).toBeVisible()
    await page.getByRole('textbox', { name: 'Tu respuesta' }).fill('alcatraz')
    await page.getByRole('textbox', { name: 'Nueva contraseña' }).fill('NuevaClave9')
    await page.getByRole('textbox', { name: 'Confirmar contraseña' }).fill('NuevaClave9')
    await page.getByRole('button', { name: 'Cambiar contraseña' }).click()
    await expect(page.getByRole('status').or(page.getByText(/actualizada|cambiada/i)).first()).toBeVisible()

    await iniciarSesion(page, email, 'NuevaClave9')
    await expect(page).toHaveURL(/\/perfil$/)
  })
})
