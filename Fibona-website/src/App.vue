<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useSeo } from './composables/useSeo'
import { useSettingsStore } from './stores/settings'
import Header from './components/layout/Header.vue'
import Footer from './components/layout/Footer.vue'

const { setSeo } = useSeo()
const settingsStore = useSettingsStore()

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
</style>
