import { fileURLToPath } from 'node:url'
import { defineConfig, configDefaults } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig({
  plugins: [
    vue(),
    // Only include vueDevTools in development mode and when explicitly enabled
    ...(process.env.NODE_ENV === 'development' && process.env.VITE_DEVTOOLS !== 'false' ? [vueDevTools()] : [])
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  test: {
    environment: 'jsdom',
    exclude: [...configDefaults.exclude, 'e2e/**', 'tests/**', '**/e2e/**', '**/tests/**'],
    root: fileURLToPath(new URL('./', import.meta.url)),
  },
})
