import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const enableDevtools = mode === 'development' && process.env.VITE_DEVTOOLS === 'true'

  return {
  plugins: [
    vue(),
    // Only include vueDevTools in development mode when explicitly enabled.
    // Leaving it off by default avoids Chrome extension backgroundScript hook timeouts.
    ...(enableDevtools ? [vueDevTools()] : [])
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
}
})
