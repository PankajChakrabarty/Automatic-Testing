import { defineConfig } from '@playwright/test';

export default defineConfig({
  // Tell Playwright to ONLY look in the e2e folder
  testDir: './tests/e2e',
  
  // Look for files ending in .spec.ts
  testMatch: '**/*.spec.ts',

  use: {
    baseURL: 'http://localhost:5173',
    screenshot: 'only-on-failure',
  },
  
  // This prevents Playwright from running tests in parallel, 
  // which is safer for beginners
  fullyParallel: false,
  workers: 1,
});