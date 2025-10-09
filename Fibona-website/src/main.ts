import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import i18n from './plugins/i18n'
import { useSettingsStore } from './stores/settings'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)

// Initialize settings store
const settingsStore = useSettingsStore()
settingsStore.initialize()

// Make i18n globally available for router navigation guard
declare global {
  interface Window {
    $i18n: typeof i18n.global
  }
}

window.$i18n = i18n.global

// Set initial locale based on URL or default to Persian
const initialLocale = window.location.pathname.startsWith('/en/') ? 'en' : 'fa'
i18n.global.locale.value = initialLocale
document.documentElement.dir = initialLocale === 'fa' ? 'rtl' : 'ltr'
document.documentElement.lang = initialLocale

app.mount('#app')
