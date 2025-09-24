<template>
  <div class="min-h-screen py-20" :dir="isRTL ? 'rtl' : 'ltr'">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Header Section -->
      <div class="text-center mb-16">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          {{ $t('process.title') }}
        </h1>
        <p class="text-xl text-gray-600 mb-4">
          {{ $t('process.subtitle') }}
        </p>
        <p class="text-lg text-gray-500 max-w-3xl mx-auto">
          {{ $t('process.description') }}
        </p>
      </div>

      <!-- Process Steps -->
      <div class="space-y-16">
        <div v-if="!processSteps || Object.keys(processSteps).length === 0" class="text-center py-8">
          <p class="text-gray-500">{{ $t('process.loading') || 'Loading process steps...' }}</p>
        </div>
        <div
          v-for="(step, key, index) in processSteps"
          :key="key"
          class="relative"
        >
          <!-- Step Number and Line -->
          <div class="flex items-center mb-8" :class="isRTL ? 'flex-row-reverse' : ''">
            <div class="flex-shrink-0">
              <div class="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                {{ index + 1 }}
              </div>
            </div>
            <div class="flex-1 mx-6">
              <div class="h-1 bg-gray-300 rounded-full"></div>
            </div>
            <div v-if="index === Object.keys(processSteps).length - 1" class="flex-shrink-0">
              <div class="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
                <Icon name="check" class="w-8 h-8 text-gray-600" />
              </div>
            </div>
          </div>

          <!-- Step Content -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <!-- Step Info -->
            <div :class="isRTL ? 'lg:order-2' : ''">
              <div class="flex items-center mb-4" :class="isRTL ? 'flex-row-reverse' : ''">
                <Icon :name="step.icon" class="w-8 h-8 text-primary-600" :class="isRTL ? 'ml-3' : 'mr-3'" />
                <h2 class="text-3xl font-bold text-gray-900">{{ step.title }}</h2>
              </div>
              <p class="text-xl text-gray-600 mb-4">{{ step.subtitle }}</p>
              <div class="flex items-center mb-6" :class="isRTL ? 'flex-row-reverse' : ''">
                <Icon name="clock" class="w-5 h-5 text-primary-600" :class="isRTL ? 'ml-2' : 'mr-2'" />
                <span class="text-lg font-semibold text-primary-600">{{ step.duration }}</span>
              </div>
              <p class="text-gray-700 mb-6">{{ step.details?.description || '' }}</p>
              
              <!-- Activities -->
              <div class="mb-6">
                <h4 class="text-lg font-semibold text-gray-900 mb-3">
                  {{ $t('process.activities_title') }}
                </h4>
                <ul class="space-y-2">
                  <li
                    v-for="activity in (step.details?.activities || [])"
                    :key="activity"
                    class="flex items-start" :class="isRTL ? 'flex-row-reverse' : ''"
                  >
                    <Icon name="check" class="w-5 h-5 text-green-500 mt-0.5" :class="isRTL ? 'ml-2' : 'mr-2'" />
                    <span class="text-gray-700">{{ activity }}</span>
                  </li>
                </ul>
              </div>

              <!-- Deliverables -->
              <div class="mb-6">
                <h4 class="text-lg font-semibold text-gray-900 mb-3">
                  {{ $t('process.deliverables_title') }}
                </h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div
                    v-for="deliverable in (step.details?.deliverables || [])"
                    :key="deliverable"
                    class="flex items-center" :class="isRTL ? 'flex-row-reverse' : ''"
                  >
                    <Icon name="document-text" class="w-4 h-4 text-blue-500" :class="isRTL ? 'ml-2' : 'mr-2'" />
                    <span class="text-sm text-gray-700">{{ deliverable }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Step Visual -->
            <div :class="isRTL ? 'lg:order-1' : ''">
              <div class="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8 h-full">
                <div class="text-center">
                  <div class="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon :name="step.icon" class="w-12 h-12 text-white" />
                  </div>
                  <h3 class="text-2xl font-bold text-primary-900 mb-4">{{ step.title }}</h3>
                  <p class="text-primary-700 mb-6">{{ step.subtitle }}</p>
                  
                  <!-- Required Documents -->
                  <div class="bg-white rounded-lg p-4">
                    <h4 class="font-semibold text-gray-900 mb-3">
                      {{ $t('process.required_documents') }}
                    </h4>
                    <div class="space-y-2">
                      <div
                        v-for="doc in (step.details?.required_documents || [])"
                        :key="doc"
                        class="flex items-center" :class="isRTL ? 'flex-row-reverse' : ''"
                      >
                        <Icon name="document-text" class="w-4 h-4 text-gray-500" :class="isRTL ? 'ml-2' : 'mr-2'" />
                        <span class="text-sm text-gray-700">{{ doc }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Timeline Summary -->
      <div class="mt-20 bg-gray-50 rounded-2xl p-8">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">
            {{ $t('process.timeline.title') }}
          </h2>
          <div class="flex items-center justify-center" :class="isRTL ? 'flex-row-reverse' : ''">
            <Icon name="clock" class="w-8 h-8 text-primary-600" :class="isRTL ? 'ml-3' : 'mr-3'" />
            <span class="text-2xl font-bold text-primary-600">
              {{ $t('process.timeline.total_duration') }}
            </span>
          </div>
          <p class="text-gray-600 mt-2">{{ $t('process.timeline.note') }}</p>
        </div>
      </div>

      <!-- Benefits Section -->
      <div class="mt-20">
        <h2 class="text-3xl font-bold text-center text-gray-900 mb-12">
          {{ $t('process.benefits.title') }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            v-for="benefit in (benefits || [])"
            :key="benefit.title"
            class="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="star" class="w-8 h-8 text-primary-600" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ benefit.title }}</h3>
            <p class="text-gray-600 text-sm">{{ benefit.description }}</p>
          </div>
        </div>
      </div>

      <!-- CTA Section -->
      <div class="mt-20 text-center">
        <div class="bg-primary-600 rounded-2xl p-12 text-white">
          <h2 class="text-3xl font-bold mb-4">
            {{ $t('process.cta.title') }}
          </h2>
          <p class="text-xl text-primary-100 mb-8">
            {{ $t('process.cta.subtitle') }}
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              :text="$t('process.cta.start_process')"
              variant="secondary"
              size="lg"
              @click="$router.push({ name: `${locale}-rfq` })"
            />
            <Button
              :text="$t('process.cta.contact_us')"
              variant="outline"
              size="lg"
              @click="$router.push({ name: `${locale}-contact` })"
            />
            <Button
              :text="$t('process.cta.download_guide')"
              variant="ghost"
              size="lg"
              @click="$router.push({ name: `${locale}-downloads` })"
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

const processSteps = computed(() => {
  try {
    const steps = tm('process.steps') as Record<string, any>
    return steps || {}
  } catch (error) {
    console.error('Process steps: Error loading', error)
    return {}
  }
})

const benefits = computed(() => {
  try {
    const benefitsData = tm('process.benefits.items') as Array<{ title: string; description: string }>
    return benefitsData || []
  } catch (error) {
    console.error('Process benefits: Error loading', error)
    return []
  }
})
</script>