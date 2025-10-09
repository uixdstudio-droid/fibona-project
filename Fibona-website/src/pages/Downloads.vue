<template>
  <div class="min-h-screen py-20" :dir="isRTL ? 'rtl' : 'ltr'">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-4xl font-bold text-center mb-8">{{ $t('nav.downloads') }}</h1>
      <p class="text-center text-gray-600">Downloads page coming soon...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSeo } from '../composables/useSeo'
import { useSettingsStore } from '../stores/settings'

const { t, locale } = useI18n()
const { setSeo } = useSeo()
const settingsStore = useSettingsStore()

const isRTL = computed(() => locale.value === 'fa')

// Set page-specific SEO
onMounted(() => {
  setSeo({
    title: `${t('downloads.title')} | ${settingsStore.settings.site_name}`,
    description: t('downloads.subtitle'),
    type: 'website'
  })
})
</script>
