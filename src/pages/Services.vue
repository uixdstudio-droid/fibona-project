<template>
  <div class="min-h-screen py-20" :dir="isRTL ? 'rtl' : 'ltr'">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header Section -->
      <div class="text-center mb-16">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          {{ $t('services.title') }}
        </h1>
        <p class="text-xl text-gray-600 mb-4">
          {{ $t('services.subtitle') }}
        </p>
        <p class="text-lg text-gray-500 max-w-3xl mx-auto">
          {{ $t('services.description') }}
        </p>
      </div>

      <!-- Services Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
        <div
          v-for="(service, key) in services"
          :key="key"
          class="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8"
        >
          <!-- Service Header -->
          <div class="flex items-center mb-6" :class="isRTL ? 'flex-row-reverse' : ''">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center" :class="isRTL ? 'ml-4' : 'mr-4'">
              <Icon :name="service.icon || 'star'" class="w-8 h-8 text-primary-600" />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-2">{{ service.title }}</h2>
              <p class="text-gray-600">{{ service.subtitle }}</p>
            </div>
          </div>

          <!-- Service Description -->
          <p class="text-gray-700 mb-6">{{ service.description }}</p>

          <!-- Features -->
          <div class="mb-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-3">
              {{ $t('services.key_features') }}
            </h3>
            <ul class="space-y-2">
              <li
                v-for="feature in service.features"
                :key="feature"
                class="flex items-start" :class="isRTL ? 'flex-row-reverse' : ''"
              >
                <Icon name="check" class="w-5 h-5 text-green-500 mt-0.5" :class="isRTL ? 'ml-2' : 'mr-2'" />
                <span class="text-gray-700">{{ feature }}</span>
              </li>
            </ul>
          </div>

          <!-- SLA Information -->
          <div class="bg-gray-50 rounded-lg p-4 mb-6">
            <h4 class="font-semibold text-gray-900 mb-3">
              {{ $t('services.sla_title') }}
            </h4>
            <div class="grid grid-cols-2 gap-3 text-sm">
              <div v-for="(value, key) in service.sla" :key="key" class="flex justify-between">
                <span class="text-gray-600">{{ $t(`services.sla_labels.${key}`) }}:</span>
                <span class="font-medium text-primary-600">{{ value }}</span>
              </div>
            </div>
          </div>

          <!-- Includes/Excludes -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h4 class="font-semibold text-green-700 mb-2">
                {{ $t('services.includes') }}
              </h4>
              <ul class="space-y-1 text-sm">
                <li
                  v-for="item in service.includes"
                  :key="item"
                  class="flex items-start" :class="isRTL ? 'flex-row-reverse' : ''"
                >
                  <Icon name="check" class="w-4 h-4 text-green-500 mt-0.5" :class="isRTL ? 'ml-1' : 'mr-1'" />
                  <span class="text-gray-700">{{ item }}</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 class="font-semibold text-red-700 mb-2">
                {{ $t('services.excludes') }}
              </h4>
              <ul class="space-y-1 text-sm">
                <li
                  v-for="item in service.excludes"
                  :key="item"
                  class="flex items-start" :class="isRTL ? 'flex-row-reverse' : ''"
                >
                  <Icon name="check" class="w-4 h-4 text-red-500 mt-0.5" :class="isRTL ? 'ml-1' : 'mr-1'" />
                  <span class="text-gray-700">{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- SLA Metrics Section -->
      <div class="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-12 text-white mb-20">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold mb-4">
            {{ $t('services.sla_section.title') }}
          </h2>
          <p class="text-xl text-primary-100">
            {{ $t('services.sla_section.subtitle') }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            v-for="metric in slaMetrics"
            :key="metric.title"
            class="text-center"
          >
            <div class="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-2xl font-bold">{{ metric.value }}</span>
            </div>
            <h3 class="text-lg font-semibold mb-2">{{ metric.title }}</h3>
            <p class="text-sm text-primary-100">{{ metric.description }}</p>
          </div>
        </div>
      </div>

      <!-- Process Overview -->
      <div class="mb-20">
        <h2 class="text-3xl font-bold text-center text-gray-900 mb-12">
          {{ $t('services.process_overview.title') }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div
            v-for="(step, index) in processSteps"
            :key="index"
            class="text-center"
          >
            <div class="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              {{ index + 1 }}
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ step.title }}</h3>
            <p class="text-gray-600 text-sm">{{ step.description }}</p>
          </div>
        </div>
      </div>

      <!-- CTA Section -->
      <div class="text-center">
        <div class="bg-gray-50 rounded-2xl p-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">
            {{ $t('services.cta.title') }}
          </h2>
          <p class="text-xl text-gray-600 mb-8">
            {{ $t('services.cta.subtitle') }}
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              :text="$t('services.cta.contact_us')"
              variant="primary"
              size="lg"
              @click="$router.push('/contact')"
            />
            <Button
              :text="$t('services.cta.get_quote')"
              variant="outline"
              size="lg"
              @click="$router.push('/rfq')"
            />
            <Button
              :text="$t('services.cta.download_catalog')"
              variant="ghost"
              size="lg"
              @click="$router.push('/downloads')"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Button from '../components/ui/Button.vue'
import Icon from '../components/ui/Icon.vue'

const { t, tm, locale } = useI18n()

const isRTL = computed(() => locale.value === 'fa')

const services = computed(() => {
  try {
    const servicesData = tm('services.services') as Record<string, any>
    return servicesData || {}
  } catch (error) {
    console.error('Services: Error loading services data', error)
    return {}
  }
})

const slaMetrics = computed(() => {
  try {
    const metricsData = tm('services.sla_section.metrics') as Array<{ title: string; value: string; description: string }>
    return metricsData || []
  } catch (error) {
    console.error('Services: Error loading SLA metrics', error)
    return []
  }
})

const processSteps = computed(() => [
  {
    title: t('services.process_steps.consultation'),
    description: t('services.process_steps.consultation_desc')
  },
  {
    title: t('services.process_steps.planning'),
    description: t('services.process_steps.planning_desc')
  },
  {
    title: t('services.process_steps.execution'),
    description: t('services.process_steps.execution_desc')
  },
  {
    title: t('services.process_steps.delivery'),
    description: t('services.process_steps.delivery_desc')
  }
])
</script>