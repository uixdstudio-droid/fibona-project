<template>
  <div class="bg-white text-gray-900 services-page">
    <!-- Hero -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-600 text-white services-hero">
      <Container size="xl" class="relative z-10 py-24 md:py-32">
        <Stack spacing="lg" :align="isRTL ? 'end' : 'start'">
          <Badge variant="secondary" size="sm" class="text-primary-700">
            {{ t('services.hero.eyebrow') }}
          </Badge>
          <Heading
            variant="display-1"
            weight="extrabold"
            color="white"
            :align="isRTL ? 'right' : 'left'"
            class="leading-tight"
          >
            {{ t('services.hero.title') }}
          </Heading>
          <Text
            variant="lead"
            color="white"
            :align="isRTL ? 'right' : 'left'"
            max-width="3xl"
            class="text-white/90"
          >
            {{ t('services.hero.subtitle') }}
          </Text>
          <Stack
            direction="horizontal"
            spacing="sm"
            wrap
            align="center"
            :justify="isRTL ? 'end' : 'start'"
          >
            <Button
              :text="t('services.hero.primary_cta')"
              variant="primary"
              size="lg"
              class="min-w-[170px]"
              @click="goTo('contact')"
            />
            <Button
              :text="t('services.hero.secondary_cta')"
              variant="outline"
              size="lg"
              class="min-w-[170px] border-white text-white hover:bg-white hover:text-primary-700"
              @click="goTo('downloads')"
            />
          </Stack>
        </Stack>
      </Container>
      <div class="absolute inset-0 opacity-30 pointer-events-none" aria-hidden="true">
        <div class="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
        <div class="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      </div>
    </section>

    <!-- Overview -->
    <section class="py-20">
      <Container size="xl">
        <Stack spacing="xl" align="center">
          <Heading variant="display-2" align="center">
            {{ t('services.overview.title') }}
          </Heading>
          <Grid :cols="{ base: 1, md: 3 }" gap="lg">
            <Card
              v-for="(item, index) in overviewItems"
              :key="item.title + index"
              variant="outlined"
              padding="lg"
            >
              <Stack spacing="sm">
                <Heading variant="heading-3">
                  {{ item.title }}
                </Heading>
                <Text color="muted">
                  {{ item.description }}
                </Text>
              </Stack>
            </Card>
          </Grid>
        </Stack>
      </Container>
    </section>

    <!-- Services -->
    <section class="py-20 bg-gray-50">
      <Container size="xl">
        <Stack spacing="lg" align="center">
          <Heading variant="display-2" color="default" align="center">
            {{ t('services.services.title') }}
          </Heading>
          <Text variant="lead" align="center" color="default" max-width="3xl">
            {{ t('services.services.subtitle') }}
          </Text>
        </Stack>

        <!-- Loading State -->
        <LoadingState
          v-if="servicesLoading"
          variant="skeleton"
          :count="6"
          :columns="3"
          class="mt-12"
        />

        <!-- Error State -->
        <ErrorState
          v-else-if="servicesError"
          variant="error"
          :message="servicesError"
          show-retry
          @retry="fetchServices"
          class="mt-12"
        />

        <!-- Empty State -->
        <div v-else-if="serviceItems.length === 0" class="mt-12 text-center py-16">
          <div class="max-w-md mx-auto">
            <div class="mb-4">
              <svg class="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
              </svg>
            </div>
            <Heading variant="heading-2" color="default" align="center" class="mb-2">
              {{ t('services.empty.title', 'No Services Available') }}
            </Heading>
            <Text color="muted" align="center" class="mb-6">
              {{ t('services.empty.description', 'Services will appear here once they are created and published in the admin panel.') }}
            </Text>
            <Stack direction="horizontal" spacing="sm" justify="center">
              <Button
                :text="t('services.empty.contact_cta', 'Contact Us')"
                variant="primary"
                @click="goTo('contact')"
              />
              <Button
                v-if="isDevelopment"
                text="Open Admin Panel"
                variant="outline"
                @click="openAdminPanel"
              />
            </Stack>
          </div>
        </div>

        <!-- Services Grid -->
        <Grid v-else :cols="{ base: 1, md: 2, xl: 3 }" gap="lg" class="mt-12">
          <Card
            v-for="service in serviceItems"
            :key="service.id || service.title"
            variant="elevated"
            padding="lg"
            interactive
            @click="navigateToService(service.slug)"
            class="cursor-pointer hover:shadow-lg transition-shadow"
          >
            <Stack spacing="md">
              <!-- Hero Image (if from CMS) -->
              <ResponsiveImage
                v-if="service.hero_asset"
                :asset="service.hero_asset"
                :alt="service.title"
                class="rounded-lg -mx-4 -mt-4 mb-2"
                object-fit="cover"
              />

              <Stack spacing="xs">
                <Heading variant="heading-3" color="default">
                  {{ service.title }}
                </Heading>
                <Text variant="caption" color="primary">
                  {{ service.subtitle }}
                </Text>
              </Stack>
              <Text color="default">
                {{ service.description }}
              </Text>
              <Stack v-if="service.benefits && service.benefits.length > 0" spacing="xs">
                <Text variant="caption" color="default" class="uppercase tracking-widest">
                  {{ t('services.services.benefits_label') }}
                </Text>
                <ul class="space-y-2 text-sm text-gray-800">
                  <li
                    v-for="benefit in service.benefits"
                    :key="benefit"
                    class="flex items-start gap-2"
                  >
                    <Icon name="check" class="mt-0.5 text-primary-600" />
                    <span>{{ benefit }}</span>
                  </li>
                </ul>
              </Stack>
            </Stack>
          </Card>
        </Grid>
      </Container>
    </section>

    <!-- Metrics -->
    <section class="py-20">
      <Container size="xl">
        <Stack spacing="lg" align="center">
          <Heading variant="display-2" color="default" align="center">
            {{ t('services.metrics.title') }}
          </Heading>
        </Stack>
        <Grid :cols="{ base: 1, md: 2, xl: 4 }" gap="lg" class="mt-12">
          <Card
            v-for="(metric, index) in metricItems"
            :key="metric.label + index"
            variant="outlined"
            padding="lg"
            class="text-center"
          >
            <Stack spacing="sm" align="center">
              <Heading variant="display-2" color="primary" align="center">
                {{ metric.value }}
              </Heading>
              <Heading variant="heading-4" color="default" align="center">
                {{ metric.label }}
              </Heading>
              <Text color="default" align="center">
                {{ metric.description }}
              </Text>
            </Stack>
          </Card>
        </Grid>
      </Container>
    </section>

    <!-- Enablement -->
    <section class="py-20 bg-primary-900 text-white">
      <Container size="xl">
        <Stack spacing="lg" align="center">
          <Heading variant="display-2" color="white" align="center">
            {{ t('services.enablement.title') }}
          </Heading>
          <Text variant="lead" color="white" align="center" max-width="3xl" class="text-white/85">
            {{ t('services.enablement.subtitle') }}
          </Text>
        </Stack>
        <Grid :cols="{ base: 1, md: 3 }" gap="lg" class="mt-12">
          <Card
            v-for="(item, index) in enablementItems"
            :key="item.title + index"
            variant="ghost"
            padding="lg"
            class="bg-white/10"
          >
            <Stack spacing="sm">
              <Heading variant="heading-3" color="white">
                {{ item.title }}
              </Heading>
              <Text color="white" class="text-white/85">
                {{ item.description }}
              </Text>
            </Stack>
          </Card>
        </Grid>
      </Container>
    </section>

    <!-- Process -->
    <section class="py-20">
      <Container size="xl">
        <Stack spacing="lg" align="center">
          <Heading variant="display-2" color="default" align="center">
            {{ t('services.process.title') }}
          </Heading>
          <Text variant="lead" align="center" color="default" max-width="3xl">
            {{ t('services.process.subtitle') }}
          </Text>
        </Stack>
        <Grid :cols="{ base: 1, md: 2, xl: 4 }" gap="lg" class="mt-12">
          <Card
            v-for="(step, index) in processSteps"
            :key="step.title + index"
            variant="outlined"
            padding="lg"
            class="text-center"
          >
            <Stack spacing="sm" align="center">
              <Badge variant="primary" size="lg" class="rounded-3xl">
                {{ index + 1 }}
              </Badge>
              <Heading variant="heading-3" color="default" align="center">
                {{ step.title }}
              </Heading>
              <Text color="default" align="center">
                {{ step.description }}
              </Text>
            </Stack>
          </Card>
        </Grid>
      </Container>
    </section>

    <!-- CTA -->
    <section class="py-24 bg-gray-50">
      <Container size="md">
        <Card variant="elevated" padding="xl" class="bg-white">
          <Stack spacing="lg" align="center">
            <Heading variant="display-2" color="default" align="center">
              {{ t('services.cta.title') }}
            </Heading>
            <Text variant="lead" align="center" color="default" max-width="3xl">
              {{ t('services.cta.subtitle') }}
            </Text>
            <Stack direction="horizontal" spacing="sm" align="center" wrap justify="center">
              <Button
                :text="t('services.cta.primary_cta')"
                variant="primary"
                size="lg"
                class="min-w-[180px]"
                @click="goTo('contact')"
              />
              <Button
                :text="t('services.cta.secondary_cta')"
                variant="outline"
                size="lg"
                class="min-w-[180px]"
                @click="goTo('downloads')"
              />
            </Stack>
          </Stack>
        </Card>
      </Container>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import Badge from '../components/ui/Badge.vue'
import Button from '../components/ui/Button.vue'
import Card from '../components/ui/Card.vue'
import Container from '../components/ui/Container.vue'
import Grid from '../components/ui/Grid.vue'
import Heading from '../components/ui/Heading.vue'
import Icon from '../components/ui/Icon.vue'
import Stack from '../components/ui/Stack.vue'
import Text from '../components/ui/Text.vue'
import LoadingState from '../components/cms/LoadingState.vue'
import ErrorState from '../components/cms/ErrorState.vue'
import ResponsiveImage from '../components/cms/ResponsiveImage.vue'
import { useCMSServices } from '@/composables/useCMSServices'
import { useSeo } from '@/composables/useSeo'
import { useSettingsStore } from '@/stores/settings'

interface OverviewItem {
  title: string
  description: string
}

interface MetricItem {
  value: string
  label: string
  description: string
}

interface EnablementItem {
  title: string
  description: string
}

interface ProcessStep {
  title: string
  description: string
}

const { t, tm, locale } = useI18n()
const router = useRouter()
const { setSeo } = useSeo()
const settingsStore = useSettingsStore()

const isRTL = computed(() => locale.value === 'fa')

// Use CMS for services data
const { services: cmsServices, loading: servicesLoading, error: servicesError, fetchServices } = useCMSServices()

// Update SEO helper
const updateSeo = () => {
  setSeo({
    title: `${t('services.hero.title')} | ${settingsStore.settings.site_name}`,
    description: t('services.hero.subtitle'),
    type: 'website'
  })
}

// Fetch services on mount
onMounted(async () => {
  updateSeo()
  await fetchServices({ limit: 20, locale: locale.value as 'en' | 'fa' })
})

// Refetch services and update SEO when locale changes
watch(locale, async (newLocale) => {
  updateSeo()
  await fetchServices({ limit: 20, locale: newLocale as 'en' | 'fa' })
})

// Static data for overview, metrics, etc. (keep in i18n for now)
const overviewItems = computed<OverviewItem[]>(() => {
  try {
    return tm('services.overview.items') as OverviewItem[]
  } catch (error) {
    console.error('Services: unable to load overview items', error)
    return []
  }
})

// CMS services ONLY - no fallback to static data
const serviceItems = computed(() => {
  // Always use CMS data, never fallback to static
  return cmsServices.value.map(service => ({
    id: service.id,
    title: service.title,
    subtitle: service.summary.substring(0, 100) + '...',
    description: service.summary,
    benefits: [], // Benefits can be extracted from body_rich if formatted properly
    slug: service.slug,
    hero_asset: service.hero_asset
  }))
})

const metricItems = computed<MetricItem[]>(() => {
  try {
    return tm('services.metrics.items') as MetricItem[]
  } catch (error) {
    console.error('Services: unable to load metrics', error)
    return []
  }
})

const enablementItems = computed<EnablementItem[]>(() => {
  try {
    return tm('services.enablement.items') as EnablementItem[]
  } catch (error) {
    console.error('Services: unable to load enablement items', error)
    return []
  }
})

const processSteps = computed<ProcessStep[]>(() => {
  try {
    return tm('services.process.steps') as ProcessStep[]
  } catch (error) {
    console.error('Services: unable to load process steps', error)
    return []
  }
})

const isDevelopment = import.meta.env.DEV

const goTo = (routeName: string) => {
  router.push({ name: `${locale.value}-${routeName}` })
}

const navigateToService = (slug: string) => {
  const routeName = isRTL.value ? 'fa-service-detail' : 'en-service-detail'
  router.push({ name: routeName, params: { slug } })
}

const openAdminPanel = () => {
  window.open('http://localhost:3001', '_blank')
}
</script>

<style scoped>
.services-hero {
  background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #1d4ed8 100%);
}

/* Ensure text colors are properly applied */
.services-page {
  color: #111827 !important;
}

.services-page h1,
.services-page h2,
.services-page h3,
.services-page h4,
.services-page h5,
.services-page h6 {
  color: #111827 !important;
}

.services-page p {
  color: #111827 !important;
}

.services-page .text-gray-900 {
  color: #111827 !important;
}
</style>
