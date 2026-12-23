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
  },
})
