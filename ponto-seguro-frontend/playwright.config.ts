import { defineConfig, devices } from '@playwright/test';

const PORTA = 4173;
const CI = Boolean(process.env.CI);

/**
 * Testes de ponta a ponta do roteiro da demonstração, no build de produção (com o service worker),
 * para provar que a demo e o modo offline não quebram.
 */
export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.pw.ts',
  fullyParallel: false,
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  reporter: CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORTA}`,
    locale: 'pt-BR',
    trace: 'retain-on-failure',
    serviceWorkers: 'allow',
  },
  projects: [
    // No computador usa o Chrome já instalado; no CI, o Chromium do Playwright.
    { name: 'celular', use: { ...devices['Pixel 7'], ...(CI ? {} : { channel: 'chrome' }) } },
  ],
  webServer: {
    command: `npm run build && npx vite preview --port ${PORTA} --strictPort`,
    url: `http://localhost:${PORTA}`,
    reuseExistingServer: !CI,
    timeout: 180_000,
  },
});
