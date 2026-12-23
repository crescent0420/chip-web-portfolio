/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    // Unit tests only; the browser tests in e2e/ run with Playwright (npm run test:e2e).
    include: ['src/**/*.test.ts'],
    // `npm run test:coverage`: how much of the contact API logic, settings and content
    // files the unit tests run. Pages and components are covered by the browser tests.
    coverage: {
      provider: 'v8',
      include: ['src/lib/**/*.ts', 'src/server/**/*.ts', 'src/data/**/*.ts', 'src/config/**/*.ts'],
      // theme.ts only runs in a browser (it reads the page and the device setting):
      // e2e/theme.spec.ts tests it there.
      exclude: ['**/*.test.ts', 'src/lib/theme.ts'],
      reporter: ['text', 'json-summary'],
      // CI fails if coverage drops below these.
      thresholds: { lines: 95, functions: 90, branches: 85, statements: 95 },
    },
  },
})
