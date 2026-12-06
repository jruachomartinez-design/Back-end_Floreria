/* global process */
import { defineConfig, devices } from '@playwright/test'

/**
 * Pruebas posteriores al despliegue (smoke tests) contra el sitio publicado.
 * Solo leen: no crean cuentas ni pedidos, porque la base de producción es real.
 *
 *   npx playwright test -c playwright.produccion.config.js
 *   PROD_URL=https://otro-dominio npx playwright test -c playwright.produccion.config.js
 */
export default defineConfig({
  testDir: './e2e/produccion',
  workers: 1,
  retries: 1,
  // El plan gratis de Render se duerme; la primera petición puede tardar ~50 s.
  timeout: 120_000,
  expect: { timeout: 60_000 },
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report-produccion' }]],
  use: {
    baseURL: process.env.PROD_URL ?? 'https://floreria-zantedeschia.vercel.app',
    locale: 'es-MX',
    timezoneId: 'America/Monterrey',
    screenshot: 'on',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'] } },
    { name: 'celular', use: { ...devices['Pixel 7'] } },
  ],
})
