<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="relative min-h-[60vh] sm:min-h-[70vh] lg:min-h-[80vh] overflow-hidden">
      <!-- Background Image -->
      <img 
        :src="heroImg" 
        alt="" 
        class="absolute inset-0 h-full w-full object-cover" 
        aria-hidden="true" 
        loading="eager" 
        decoding="async"
      />
      
      <!-- Gradient Overlay -->
      <div 
        class="absolute inset-0"
        :class="isRTL ? 'bg-gradient-to-l from-black/60 via-black/30 to-transparent' : 'bg-gradient-to-r from-black/60 via-black/30 to-transparent'"
      ></div>
      
      <!-- Content -->
      <div class="absolute inset-0 flex items-center">
        <div class="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            class="flex justify-center"
            :class="isRTL ? 'md:justify-end md:text-right' : 'md:justify-start md:text-left'"
          >
            <div class="text-center max-w-3xl">
              <h1 class="text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
                {{ $t('home.hero.title') }}
              </h1>
              <p class="text-white/90 text-base sm:text-lg lg:text-xl mb-8">
                {{ $t('home.hero.subtitle') }}
              </p>
              <div class="flex gap-4 flex-col sm:flex-row justify-center"
                   :class="isRTL ? 'md:justify-end' : 'md:justify-start'">
                <Button
                  :text="$t('home.hero.primary_cta')"
                  variant="primary"
                  size="lg"
                  class="min-h-[44px] min-w-[44px]"
                  @click="$router.push({ name: `${locale}-rfq` })"
                />
                <Button
                  :text="$t('home.hero.secondary_cta')"
                  variant="outline"
                  size="lg"
                  class="min-h-[44px] min-w-[44px] border-white text-white hover:bg-white hover:text-primary-600"
                  @click="$router.push({ name: `${locale}-contact` })"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trust Indicators -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div v-for="indicator in trustIndicators" :key="indicator" class="flex flex-col items-center">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
              <Icon name="shield-check" class="w-8 h-8 text-primary-600" />
            </div>
            <p class="text-sm font-medium text-gray-700">{{ indicator }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- USP Section -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900">
          {{ $t('home.usp.title') }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(card, key) in uspCards" :key="key" class="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon :name="getUSPIcon(key)" class="w-8 h-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold mb-4 text-gray-900">{{ card.title }}</h3>
            <p class="text-gray-600">{{ card.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900">
          {{ $t('home.process.title') }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div v-for="(step, index) in processSteps" :key="index" class="text-center">
            <div class="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
              {{ index + 1 }}
            </div>
            <h3 class="text-lg font-semibold mb-2 text-gray-900">{{ step.title }}</h3>
            <p class="text-sm text-gray-600 mb-2">{{ step.description }}</p>
            <p class="text-xs text-primary-600 font-medium">{{ step.duration }}</p>
          </div>
        </div>
        <div class="text-center mt-12">
          <Button
            :text="$t('home.process.cta')"
            variant="primary"
            size="lg"
            @click="$router.push({ name: `${locale}-process` })"
          />
        </div>
      </div>
    </section>

    <!-- Partners Section -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900">
          {{ $t('home.partners.title') }}
        </h2>
        <div class="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
          <h3 class="text-2xl font-semibold mb-4 text-gray-900">{{ $t('home.partners.featured.name') }}</h3>
          <p class="text-gray-600 mb-2">{{ $t('home.partners.featured.location') }}</p>
          <p class="text-gray-600 mb-4">{{ $t('home.partners.featured.specialization') }}</p>
          <p class="text-primary-600 font-medium">{{ $t('home.partners.featured.website') }}</p>
        </div>
        <div class="text-center mt-8">
          <Button
            :text="$t('home.partners.cta')"
            variant="outline"
            size="lg"
            @click="$router.push({ name: `${locale}-suppliers` })"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import Button from '../components/ui/Button.vue'
import Icon from '../components/ui/Icon.vue'
import heroImg from '@/assets/images/hero/navigating-excellence-essential-tips-for-successful-ship-management-scaled.jpg'

const { t, tm, locale } = useI18n()
const router = useRouter()

const isRTL = computed(() => locale.value === 'fa')

const trustIndicators = computed(() => {
  try {
    const indicators = tm('home.trust_indicators') as string[]
    return indicators || []
  } catch (error) {
    console.error('Home: Error loading trust indicators', error)
    return []
  }
})

const uspCards = computed(() => {
  try {
    const cards = tm('home.usp.cards') as Record<string, { title: string; description: string }>
    return cards || {}
  } catch (error) {
    console.error('Home: Error loading USP cards', error)
    return {}
  }
})

const processSteps = computed(() => {
  try {
    const steps = tm('home.process.steps') as Array<{ title: string; description: string; duration: string }>
    return steps || []
  } catch (error) {
    console.error('Home: Error loading process steps', error)
    return []
  }
})

const getUSPIcon = (key: string) => {
  const iconMap: Record<string, string> = {
    quality: 'star',
    traceability: 'eye',
    network: 'globe',
    trust: 'heart'
  }
  return iconMap[key] || 'star'
}
</script>