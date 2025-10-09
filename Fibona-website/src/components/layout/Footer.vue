<template>
  <footer class="bg-gray-900 text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Company Info -->
        <div class="col-span-1 md:col-span-2">
          <h3 class="text-lg font-semibold mb-4">{{ companyName }}</h3>
          <p class="text-gray-300 mb-4">{{ tagline }}</p>
          <div class="space-y-2">
            <p v-if="officeAddress" class="text-sm text-gray-400">{{ officeAddress }}</p>
            <p v-if="phoneNumber" class="text-sm text-gray-400">{{ phoneNumber }}</p>
            <p v-if="supportEmail" class="text-sm text-gray-400">{{ supportEmail }}</p>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-md font-semibold mb-4">لینک‌های سریع</h4>
          <ul class="space-y-2">
            <li v-for="item in quickLinks" :key="item.key">
              <RouterLink :to="item.href" class="text-gray-300 hover:text-white text-sm transition-colors">
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h4 class="text-md font-semibold mb-4">تماس با ما</h4>
          <div class="space-y-2">
            <p class="text-sm text-gray-400">info@yourcompany.com</p>
            <p class="text-sm text-gray-400">پشتیبانی 24/7</p>
            <div v-if="hasSocialLinks" class="flex space-x-4 mt-4">
              <a v-if="twitterUrl" :href="twitterUrl" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-white">
                <Icon name="twitter" />
              </a>
              <a v-if="linkedinUrl" :href="linkedinUrl" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-white">
                <Icon name="linkedin" />
              </a>
              <a v-if="youtubeUrl" :href="youtubeUrl" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-white">
                <Icon name="youtube" />
              </a>
              <a v-if="instagramUrl" :href="instagramUrl" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-white">
                <Icon name="instagram" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
        &copy; {{ new Date().getFullYear() }} {{ companyName }}. تمام حقوق محفوظ است.
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useSettingsStore } from '../../stores/settings'
import Icon from '../ui/Icon.vue'

const { t } = useI18n()
const settingsStore = useSettingsStore()

// Computed values with fallbacks
const companyName = computed(() => settingsStore.settings.site_name || t('meta.company_name'))
const tagline = computed(() => settingsStore.settings.site_tagline || t('meta.tagline'))
const officeAddress = computed(() => settingsStore.settings.office_address)
const phoneNumber = computed(() => settingsStore.settings.phone_number)
const supportEmail = computed(() => settingsStore.settings.support_email)
const twitterUrl = computed(() => settingsStore.settings.twitter_url)
const linkedinUrl = computed(() => settingsStore.settings.linkedin_url)
const youtubeUrl = computed(() => settingsStore.settings.youtube_url)
const instagramUrl = computed(() => settingsStore.settings.instagram_url)

const hasSocialLinks = computed(() =>
  twitterUrl.value || linkedinUrl.value || youtubeUrl.value || instagramUrl.value
)

const quickLinks = [
  { key: 'home', href: '/', label: 'خانه' },
  { key: 'process', href: '/process', label: 'فرآیند' },
  { key: 'services', href: '/services', label: 'خدمات' },
  { key: 'about', href: '/about', label: 'درباره ما' },
  { key: 'contact', href: '/contact', label: 'تماس' }
]
</script>
