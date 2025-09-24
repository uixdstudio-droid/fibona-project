<template>
  <div class="min-h-screen py-20" :dir="isRTL ? 'rtl' : 'ltr'">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          {{ $t('rfq.title') }}
        </h1>
        <p class="text-xl text-gray-600">
          {{ $t('rfq.subtitle') }}
        </p>
      </div>

      <RFQWizard />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import RFQWizard from '../components/sections/RFQWizard.vue'

const { locale } = useI18n()
const isRTL = computed(() => locale.value === 'fa')
</script>
