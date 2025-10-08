<template>
  <div class="relative">
    <button
      @click="toggleDropdown"
      class="inline-flex items-center h-10 px-2 text-sm font-medium text-gray-700 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 gap-2 leading-none"
    >
      <Icon :name="currentLanguage.icon" class="w-4 h-4 shrink-0 align-middle" />
      <span>{{ currentLanguage.name }}</span>
      <Icon name="chevron-down" :class="`w-4 h-4 shrink-0 align-middle transition-transform ${isOpen ? 'rotate-180' : ''}`" />
    </button>

    <div
      v-if="isOpen"
      class="absolute mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50"
      :class="isRTL ? 'right-0' : 'left-0'"
    >
      <div class="py-1">
        <button
          v-for="language in availableLanguages"
          :key="language.code"
          @click="changeLanguage(language.code)"
          class="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 gap-2"
          :class="{ 'bg-primary-50 text-primary-700': locale === language.code }"
        >
          <Icon :name="language.icon" class="w-4 h-4 shrink-0 align-middle" />
          <span>{{ language.name }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter, useRoute } from 'vue-router'
import Icon from './Icon.vue'

const { locale } = useI18n()
const router = useRouter()
const route = useRoute()
const isOpen = ref(false)

const availableLanguages = [
  { code: 'fa', name: 'فارسی', icon: 'flag-iran' },
  { code: 'en', name: 'English', icon: 'flag-us' }
]

const currentLanguage = computed(() => {
  return availableLanguages.find(lang => lang.code === locale.value) || availableLanguages[0]
})

const isRTL = computed(() => locale.value === 'fa')

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const changeLanguage = (newLocale: string) => {
  // Get current route name without language prefix
  const currentRouteName = route.name as string
  const baseRouteName = currentRouteName.replace(/^(fa|en)-/, '')
  
  // Navigate to the same page in the new language
  const newRouteName = `${newLocale}-${baseRouteName}`
  
  try {
    router.push({ name: newRouteName })
  } catch {
    // Fallback: redirect to home page in new language
    router.push({ name: `${newLocale}-home` })
  }
  
  localStorage.setItem('preferred-locale', newLocale)
  document.documentElement.dir = newLocale === 'fa' ? 'rtl' : 'ltr'
  document.documentElement.lang = newLocale
  isOpen.value = false
}

const closeDropdown = (event: Event) => {
  if (!(event.target as Element).closest('.relative')) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', closeDropdown)
  
  // Set initial direction
  document.documentElement.dir = locale.value === 'fa' ? 'rtl' : 'ltr'
  document.documentElement.lang = locale.value
})

onUnmounted(() => {
  document.removeEventListener('click', closeDropdown)
})
</script>
