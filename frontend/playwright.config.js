/* global process */
import { defineConfig, devices } from '@playwright/test'

/**
 * Pruebas E2E del frontend con Playwright (Unidad 4).
 *
 * Levanta dos servidores locales:
 *  - La API en el puerto 3100 contra una base PostgreSQL desechable, con datos
 *    de ejemplo (test/support/e2e-server.ts). Nunca usa la base de Aiven.
 *  - El frontend con Vite en el puerto 5174, apuntando a esa API.
 */
const CI = Boolean(process.env.CI)

export default defineConfig({
  testDir: './e2e',
  // Las pruebas contra el sitio publicado tienen su propia configuración.
  testIgnore: 'produccion/**',
  // Las pruebas comparten la misma base, así que se ejecutan una por una.
  workers: 1,
  fullyParallel: false,
  retries: CI ? 1 : 0,
  timeout: 45_000,
  expect: { timeout: 8_000 },
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    baseURL: 'http://localhost:5174',
    locale: 'es-MX',
    // Zona horaria de Torreón: así se detectan corrimientos de fecha aunque el CI corra en UTC.
    timezoneId: 'America/Monterrey',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'] } },
    {
      name: 'celular',
      use: { ...devices['Pixel 7'] },
      // En celular solo se repiten los flujos de compra y navegación.
      grep: /@celular/,
    },
  ],
  webServer: [
    {
      command: 'pnpm --dir .. e2e:server',
      url: 'http://localhost:3100/health',
      timeout: 120_000,
      reuseExistingServer: !CI,
      stdout: 'ignore',
      stderr: 'pipe',
    },
    {
      command: 'npx vite --port 5174 --strictPort',
      url: 'http://localhost:5174',
      timeout: 60_000,
      reuseExistingServer: !CI,
      env: { VITE_API_URL: 'http://localhost:3100', VITE_STRIPE_PUBLIC_KEY: '' },
    },
  ],
})
