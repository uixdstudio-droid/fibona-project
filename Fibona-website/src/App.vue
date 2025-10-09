<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { RouterView } from 'vue-router'
import { useSeo } from './composables/useSeo'
import { useSettingsStore } from './stores/settings'
import Header from './components/layout/Header.vue'
import Footer from './components/layout/Footer.vue'

const { setSeo } = useSeo()
const settingsStore = useSettingsStore()

// Dynamic theming from settings
const primaryColor = computed(() => settingsStore.settings.primary_color || '#3B82F6')
const secondaryColor = computed(() => settingsStore.settings.secondary_color || '#8B5CF6')

// Set up default SEO on app mount
onMounted(async () => {
  // Fetch settings if not already loaded
  if (!settingsStore.isLoaded) {
    await settingsStore.fetchSettings()
  }

  // Set default SEO tags
  setSeo()
})
</script>

<template>
  <div id="app" class="min-h-screen flex flex-col font-yekan">
    <Header />
    <main class="flex-1">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<style>
@import 'tailwindcss';

/* Global CSS variables for dynamic theming */
:root {
  --primary-color: v-bind(primaryColor);
  --secondary-color: v-bind(secondaryColor);
}

/* Utility classes for dynamic theming */
.dynamic-primary {
  background-color: var(--primary-color);
}

.dynamic-primary-text {
  color: var(--primary-color);
}

.dynamic-secondary {
  background-color: var(--secondary-color);
}

.dynamic-secondary-text {
  color: var(--secondary-color);
}
</style>
