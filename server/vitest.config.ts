import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    // Add this line to ignore E2E tests:
    exclude: ['**/node_modules/**', '**/e2e/**'], 
  },
})