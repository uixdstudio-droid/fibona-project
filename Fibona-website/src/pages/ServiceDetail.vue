<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Loading State -->
    <div v-if="loading" class="container mx-auto px-4 py-16">
      <div class="max-w-4xl mx-auto">
        <div class="animate-pulse">
          <div class="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div class="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
          <div class="h-64 bg-gray-200 rounded mb-8"></div>
          <div class="space-y-4">
            <div class="h-4 bg-gray-200 rounded"></div>
            <div class="h-4 bg-gray-200 rounded w-5/6"></div>
            <div class="h-4 bg-gray-200 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="container mx-auto px-4 py-16">
      <div class="max-w-4xl mx-auto text-center">
        <div class="bg-red-50 border border-red-200 rounded-lg p-8">
          <div class="text-red-600 text-6xl mb-4">⚠️</div>
          <h1 class="text-2xl font-bold text-red-800 mb-2">
            {{ t('serviceDetail.error.title') }}
          </h1>
          <p class="text-red-600 mb-6">
            {{ error }}
          </p>
          <Button
            :text="t('serviceDetail.error.backToServices')"
            @click="$router.push({ name: isRTL ? 'fa-services' : 'en-services' })"
            variant="primary"
          />
        </div>
      </div>
    </div>

    <!-- Service Not Found -->
    <div v-else-if="!service" class="container mx-auto px-4 py-16">
      <div class="max-w-4xl mx-auto text-center">
        <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-8">
          <div class="text-yellow-600 text-6xl mb-4">🔍</div>
          <h1 class="text-2xl font-bold text-yellow-800 mb-2">
            {{ t('serviceDetail.notFound.title') }}
          </h1>
          <p class="text-yellow-600 mb-6">
            {{ t('serviceDetail.notFound.message') }}
          </p>
          <Button
            :text="t('serviceDetail.notFound.backToServices')"
            @click="$router.push({ name: isRTL ? 'fa-services' : 'en-services' })"
            variant="primary"
          />
        </div>
      </div>
    </div>

    <!-- Service Content -->
    <div v-else class="container mx-auto px-4 py-16">
      <div class="max-w-4xl mx-auto">
        <!-- Breadcrumb -->
        <nav class="mb-8">
          <ol class="flex items-center space-x-2 text-sm text-gray-600" :class="{ 'space-x-reverse': isRTL }">
            <li>
              <router-link
                :to="{ name: isRTL ? 'fa-home' : 'en-home' }"
                class="hover:text-primary-600 transition-colors"
              >
                {{ t('common.home') }}
              </router-link>
            </li>
            <li class="text-gray-400" :class="{ 'rotate-180': isRTL }">/</li>
            <li>
              <router-link
                :to="{ name: isRTL ? 'fa-services' : 'en-services' }"
                class="hover:text-primary-600 transition-colors"
              >
                {{ t('services.title') }}
              </router-link>
            </li>
            <li class="text-gray-400" :class="{ 'rotate-180': isRTL }">/</li>
            <li class="text-gray-900 font-medium">{{ service.title }}</li>
          </ol>
        </nav>

        <!-- Hero Section -->
        <div class="mb-12">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <!-- Content -->
            <div :class="{ 'lg:order-2': isRTL }">
              <h1 class="text-4xl font-bold text-gray-900 mb-6">
                {{ service.title }}
              </h1>
              <p class="text-xl text-gray-600 mb-8 leading-relaxed">
                {{ service.summary }}
              </p>
              <div class="flex flex-wrap gap-4">
                <Button
                  :text="t('serviceDetail.cta.contact')"
                  @click="scrollToContact"
                  variant="primary"
                  size="lg"
                />
                <Button
                  :text="t('serviceDetail.cta.learnMore')"
                  @click="scrollToDetails"
                  variant="outline"
                  size="lg"
                />
              </div>
            </div>

            <!-- Hero Image -->
            <div :class="{ 'lg:order-1': isRTL }">
              <ResponsiveImage
                v-if="service.hero_asset"
                :asset="service.hero_asset"
                :alt="service.title"
                class="rounded-lg shadow-lg"
                :aspect-ratio="1.2"
              />
              <div
                v-else
                class="bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg shadow-lg h-96 flex items-center justify-center"
              >
                <div class="text-center">
                  <div class="text-primary-600 text-6xl mb-4">🚀</div>
                  <p class="text-primary-700 font-medium">{{ service.title }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Service Details -->
        <div id="service-details" class="mb-16">
          <div class="bg-white rounded-lg shadow-sm border p-8">
            <h2 class="text-3xl font-bold text-gray-900 mb-6">
              {{ t('serviceDetail.details.title') }}
            </h2>
            <div
              class="prose prose-lg max-w-none text-gray-700"
              :class="{ 'prose-rtl': isRTL }"
              v-html="service.body_rich"
            ></div>
          </div>
        </div>

        <!-- Call to Action -->
        <div id="contact" class="bg-primary-600 rounded-lg p-8 text-center text-white">
          <h2 class="text-3xl font-bold mb-4">
            {{ t('serviceDetail.cta.title') }}
          </h2>
          <p class="text-xl mb-8 opacity-90">
            {{ t('serviceDetail.cta.subtitle') }}
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <Button
              :text="t('serviceDetail.cta.contactUs')"
              @click="$router.push({ name: isRTL ? 'fa-contact' : 'en-contact' })"
              variant="secondary"
              size="lg"
            />
          <Button
            :text="t('serviceDetail.cta.requestQuote')"
            @click="$router.push({ name: isRTL ? 'fa-contact' : 'en-contact' })"
            variant="outline"
            size="lg"
            class="border-white text-white hover:bg-white hover:text-primary-600"
          />
          </div>
        </div>

        <!-- Related Services -->
        <div v-if="relatedServices.length > 0" class="mt-16">
          <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">
            {{ t('serviceDetail.related.title') }}
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card
              v-for="relatedService in relatedServices"
              :key="relatedService.id"
              variant="elevated"
              padding="lg"
              interactive
              @click="navigateToService(relatedService.slug)"
              class="cursor-pointer hover:shadow-lg transition-shadow"
            >
              <Stack spacing="md">
                <ResponsiveImage
                  v-if="relatedService.hero_asset"
                  :asset="relatedService.hero_asset"
                  :alt="relatedService.title"
                  class="rounded-lg"
                  :aspect-ratio="1.5"
                />
                <div class="text-center">
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">
                    {{ relatedService.title }}
                  </h3>
                  <p class="text-gray-600 text-sm">
                    {{ relatedService.summary.substring(0, 100) }}...
                  </p>
                </div>
              </Stack>
            </Card>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useCMSServices } from '@/composables/useCMSServices'
import { useSeo } from '@/composables/useSeo'
import { useSettingsStore } from '@/stores/settings'
import type { Service } from '@/types/cms'

// Components
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import Stack from '@/components/ui/Stack.vue'
import ResponsiveImage from '@/components/cms/ResponsiveImage.vue'

const route = useRoute()
const router = useRouter()
const { t, locale } = useI18n()
const { services: cmsServices, fetchServiceBySlug, fetchServices } = useCMSServices()
const { setSeo } = useSeo()
const settingsStore = useSettingsStore()

// State
const service = ref<Service | null>(null)
const relatedServices = ref<Service[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

// Computed
const isRTL = computed(() => locale.value === 'fa')

// Methods
const loadService = async () => {
  try {
    loading.value = true
    error.value = null

    const slug = route.params.slug as string
    if (!slug) {
      throw new Error('Invalid service slug')
    }

    const serviceData = await fetchServiceBySlug(slug)
    if (!serviceData) {
      error.value = 'Service not found'
      return
    }

    service.value = serviceData

    // Set page-specific SEO with service data
    setSeo({
      title: `${serviceData.title} | ${settingsStore.settings.site_name}`,
      description: serviceData.summary || serviceData.seo?.description,
      image: serviceData.seo?.og_image,
      type: 'article'
    })

    // Load related services (exclude current service)
    await fetchServices({ limit: 6 })
    relatedServices.value = cmsServices.value
      .filter((s: Service) => s.id !== serviceData.id)
      .slice(0, 3)
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : 'Failed to load service'
    error.value = errorMessage
    console.error('Error loading service:', err)
  } finally {
    loading.value = false
  }
}

const navigateToService = (slug: string) => {
  const routeName = isRTL.value ? 'fa-service-detail' : 'en-service-detail'
  router.push({ name: routeName, params: { slug } })
}

const scrollToContact = () => {
  const element = document.getElementById('contact')
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

const scrollToDetails = () => {
  const element = document.getElementById('service-details')
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

// Lifecycle
onMounted(() => {
  loadService()
})

// Reload service when route params or locale changes
watch([() => route.params.slug, locale], () => {
  loadService()
})
</script>
