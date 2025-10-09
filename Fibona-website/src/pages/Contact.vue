<template>
  <div class="min-h-screen py-20" :dir="isRTL ? 'rtl' : 'ltr'">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header Section -->
      <div class="text-center mb-16">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          {{ $t('contact.title') }}
        </h1>
        <p class="text-xl text-gray-600 mb-4">
          {{ $t('contact.subtitle') }}
        </p>
        <p class="text-lg text-gray-500 max-w-3xl mx-auto">
          {{ $t('contact.description') }}
        </p>
      </div>

      <!-- Contact Information -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <!-- Contact Details -->
        <div class="space-y-8">
          <div class="bg-white rounded-2xl shadow-lg p-8">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">
              {{ $t('contact.contact_info.title') }}
            </h2>

            <div class="space-y-6">
              <div class="flex items-start" :class="isRTL ? 'flex-row-reverse' : ''">
                <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center" :class="isRTL ? 'ml-4' : 'mr-4'">
                  <Icon name="location" class="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900 mb-1">{{ $t('contact.contact_info.address.title') }}</h3>
                  <p class="text-gray-600">{{ officeAddress }}</p>
                </div>
              </div>

              <div class="flex items-start" :class="isRTL ? 'flex-row-reverse' : ''">
                <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center" :class="isRTL ? 'ml-4' : 'mr-4'">
                  <Icon name="phone" class="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900 mb-1">{{ $t('contact.contact_info.phone.title') }}</h3>
                  <p class="text-gray-600">{{ phoneNumber }}</p>
                </div>
              </div>

              <div class="flex items-start" :class="isRTL ? 'flex-row-reverse' : ''">
                <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center" :class="isRTL ? 'ml-4' : 'mr-4'">
                  <Icon name="envelope" class="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900 mb-1">{{ $t('contact.contact_info.email.title') }}</h3>
                  <p class="text-gray-600">{{ supportEmail }}</p>
                </div>
              </div>

              <div class="flex items-start" :class="isRTL ? 'flex-row-reverse' : ''">
                <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center" :class="isRTL ? 'ml-4' : 'mr-4'">
                  <Icon name="clock" class="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900 mb-1">{{ $t('contact.contact_info.hours.title') }}</h3>
                  <p class="text-gray-600">{{ $t('contact.contact_info.hours.value') }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Business Hours -->
          <div class="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white">
            <h3 class="text-xl font-bold mb-4">{{ $t('contact.business_hours.title') }}</h3>
            <div class="space-y-2">
              <div v-for="(day, key) in businessHours" :key="key" class="flex justify-between">
                <span>{{ day.name }}:</span>
                <span>{{ day.hours }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="bg-white rounded-2xl shadow-lg p-8">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">
            {{ $t('contact.form.title') }}
          </h2>

          <form class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  {{ $t('contact.form.name') }}
                </label>
                <input
                  type="text"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  :placeholder="$t('contact.form.name_placeholder')"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  {{ $t('contact.form.email') }}
                </label>
                <input
                  type="email"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  :placeholder="$t('contact.form.email_placeholder')"
                />
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                {{ $t('contact.form.subject') }}
              </label>
              <input
                type="text"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                :placeholder="$t('contact.form.subject_placeholder')"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                {{ $t('contact.form.message') }}
              </label>
              <textarea
                rows="5"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                :placeholder="$t('contact.form.message_placeholder')"
              ></textarea>
            </div>

            <Button
              :text="$t('contact.form.submit')"
              variant="primary"
              size="lg"
              class="w-full"
            />
          </form>
        </div>
      </div>

      <!-- Map Section -->
      <div class="bg-gray-50 rounded-2xl p-8 mb-20">
        <h2 class="text-2xl font-bold text-center text-gray-900 mb-8">
          {{ $t('contact.map.title') }}
        </h2>
        <div class="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
          <p class="text-gray-500">{{ $t('contact.map.placeholder') }}</p>
        </div>
      </div>

      <!-- FAQ Section -->
      <div class="mb-20">
        <h2 class="text-3xl font-bold text-center text-gray-900 mb-12">
          {{ $t('contact.faq.title') }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            v-for="(faq, index) in faqs"
            :key="index"
            class="bg-white rounded-lg shadow-lg p-6"
          >
            <h3 class="text-lg font-semibold text-gray-900 mb-3">{{ faq.question }}</h3>
            <p class="text-gray-600">{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSettingsStore } from '../stores/settings'
import { useSeo } from '../composables/useSeo'
import Button from '../components/ui/Button.vue'
import Icon from '../components/ui/Icon.vue'

const { t, tm, locale } = useI18n()
const settingsStore = useSettingsStore()
const { setSeo } = useSeo()

const isRTL = computed(() => locale.value === 'fa')

// Dynamic contact information from settings with i18n fallbacks
const officeAddress = computed(() => settingsStore.settings.office_address || t('contact.contact_info.address.value'))
const phoneNumber = computed(() => settingsStore.settings.phone_number || t('contact.contact_info.phone.value'))
const supportEmail = computed(() => settingsStore.settings.support_email || t('contact.contact_info.email.value'))

// Update SEO helper
const updateSeo = () => {
  setSeo({
    title: `${t('contact.title')} | ${settingsStore.settings.site_name}`,
    description: t('contact.subtitle'),
    type: 'website'
  })
}

// Set page-specific SEO on mount
onMounted(() => {
  updateSeo()
})

// Update SEO when locale changes
watch(locale, () => {
  updateSeo()
})

const businessHours = computed(() => {
  try {
    const hours = tm('contact.business_hours.days') as Array<{ name: string; hours: string }>
    return hours || []
  } catch (error) {
    console.error('Contact: Error loading business hours', error)
    return []
  }
})

const faqs = computed(() => {
  try {
    const faqItems = tm('contact.faq.items') as Array<{ question: string; answer: string }>
    return faqItems || []
  } catch (error) {
    console.error('Contact: Error loading FAQs', error)
    return []
  }
})
</script>
