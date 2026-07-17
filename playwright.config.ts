import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',

  use: {
    headless: true,
    baseURL: 'https://www.saucedemo.com/',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
});