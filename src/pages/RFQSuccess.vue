<template>
  <div class="min-h-screen py-20" :dir="isRTL ? 'rtl' : 'ltr'">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <!-- Success Icon -->
        <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="check" class="w-10 h-10 text-green-600" />
        </div>

        <!-- Success Message -->
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          {{ $t('rfq.success.title') }}
        </h1>
        <p class="text-xl text-gray-600 mb-8">
          {{ $t('rfq.success.subtitle') }}
        </p>

        <!-- Tracking Code -->
        <div class="bg-primary-50 border border-primary-200 rounded-lg p-6 mb-8">
          <h2 class="text-lg font-semibold text-primary-900 mb-2">
            {{ $t('rfq.success.tracking_code') }}
          </h2>
          <div class="bg-white rounded-lg p-4 border border-primary-300">
            <code class="text-2xl font-mono text-primary-600">{{ trackingCode }}</code>
          </div>
          <p class="text-sm text-primary-700 mt-2">
            {{ $t('rfq.success.tracking_code_description') }}
          </p>
        </div>

        <!-- Next Steps -->
        <div class="bg-gray-50 rounded-lg p-6 mb-8">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">
            {{ $t('rfq.success.next_steps') }}
          </h3>
          <div class="space-y-3 text-left" :class="isRTL ? 'text-right' : 'text-left'">
            <div class="flex items-center" :class="isRTL ? 'flex-row-reverse' : ''">
              <Icon name="clock" class="w-5 h-5 text-primary-600" :class="isRTL ? 'ml-3' : 'mr-3'" />
              <span class="text-gray-700">{{ $t('rfq.success.response_time') }}</span>
            </div>
            <div class="flex items-center" :class="isRTL ? 'flex-row-reverse' : ''">
              <Icon name="document-text" class="w-5 h-5 text-primary-600" :class="isRTL ? 'ml-3' : 'mr-3'" />
              <span class="text-gray-700">{{ $t('rfq.success.email_confirmation') }}</span>
            </div>
            <div class="flex items-center" :class="isRTL ? 'flex-row-reverse' : ''">
              <Icon name="users" class="w-5 h-5 text-primary-600" :class="isRTL ? 'ml-3' : 'mr-3'" />
              <span class="text-gray-700">{{ $t('rfq.success.project_manager') }}</span>
            </div>
          </div>
        </div>

        <!-- Contact Information -->
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h3 class="text-lg font-semibold text-blue-900 mb-4">
            {{ $t('rfq.success.contact_info') }}
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span class="font-medium text-blue-900">{{ $t('rfq.success.email') }}:</span>
              <p class="text-blue-800">info@yourcompany.com</p>
            </div>
            <div>
              <span class="font-medium text-blue-900">{{ $t('rfq.success.phone') }}:</span>
              <p class="text-blue-800">021-12345678</p>
            </div>
            <div>
              <span class="font-medium text-blue-900">{{ $t('rfq.success.whatsapp') }}:</span>
              <p class="text-blue-800">09123456789</p>
            </div>
            <div>
              <span class="font-medium text-blue-900">{{ $t('rfq.success.telegram') }}:</span>
              <p class="text-blue-800">@yourcompany_support</p>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            :text="$t('rfq.success.new_rfq')"
            variant="primary"
            size="lg"
            @click="$router.push('/rfq')"
          />
          <Button
            :text="$t('rfq.success.track_existing')"
            variant="outline"
            size="lg"
            @click="$router.push('/track')"
          />
          <Button
            :text="$t('common.nav.home')"
            variant="ghost"
            size="lg"
            @click="$router.push('/')"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import Button from '../components/ui/Button.vue'
import Icon from '../components/ui/Icon.vue'

const { locale } = useI18n()
const route = useRoute()

const isRTL = computed(() => locale.value === 'fa')

const trackingCode = computed(() => {
  return route.query.trackingCode as string || 'RFQ-1234567890'
})

onMounted(() => {
  // You could send analytics event here
  console.log('RFQ submitted successfully:', trackingCode.value)
})
</script>
