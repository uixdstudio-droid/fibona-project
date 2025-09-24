import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    vue(),
    // Only include vueDevTools in development mode and when explicitly enabled
    // This mitigates backgroundScript hook timeouts with certain browser extensions (AdGuard/AdBlock)
    ...(mode === 'development' && process.env.VITE_DEVTOOLS !== 'false' ? [vueDevTools()] : [])
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
}))
