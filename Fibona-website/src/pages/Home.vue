<template>
  <div class="min-h-screen bg-gradient-to-b from-white via-white to-primary-50/30">
    <!-- Hero Section -->
    <section class="relative overflow-hidden py-24 md:py-32 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-700 text-white">
      <div class="absolute inset-0" aria-hidden="true">
        <div class="absolute -top-32 -left-32 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div class="absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
      <Container size="xl" class="relative z-10">
        <div :class="isRTL ? 'max-w-3xl text-right' : 'max-w-3xl text-left'">
          <Text
            variant="overline"
            color="white"
            :align="isRTL ? 'right' : 'left'"
          >
            {{ t('home.hero.eyebrow') }}
          </Text>
          <Heading
            variant="display-1"
            weight="extrabold"
            color="white"
            :align="isRTL ? 'right' : 'left'"
            class="drop-shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
          >
            {{ t('home.hero.title') }}
          </Heading>
          <Text
            variant="lead"
            color="white"
            :align="isRTL ? 'right' : 'left'"
            class="mt-6 text-white/85"
          >
            {{ t('home.hero.subtitle') }}
          </Text>
          <Stack
            direction="horizontal"
            spacing="sm"
            wrap
            align="center"
            :justify="isRTL ? 'end' : 'start'"
            class="mt-10"
          >
            <Button
              :text="t('home.hero.primary_cta')"
              variant="primary"
              size="lg"
              class="min-w-[180px]"
              @click="goToRoute('contact')"
            />
            <Button
              :text="t('home.hero.secondary_cta')"
              variant="outline"
              size="lg"
              class="min-w-[180px] border-white text-white hover:bg-white hover:text-primary-600"
              @click="goToRoute('contact')"
            />
          </Stack>
        </div>
      </Container>
    </section>

    <!-- Awards Section -->
    <section class="py-16 bg-white">
      <Container size="xl">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AwardBox
            :award="award2024"
            to="/about"
            @learn-more="handleAwardLearnMore"
          />
          <AwardBox
            :award="award2025"
            to="/about"
            @learn-more="handleAwardLearnMore"
          />
        </div>
      </Container>
    </section>

    <!-- Trust Indicators -->
    <section v-if="showClientLogos" class="py-16">
      <Container size="xl">
        <Grid :cols="{ base: 1, sm: 2, lg: 4 }" gap="lg">
          <Card
            v-for="(indicator, index) in trustHighlights"
            :key="indicator.text + index"
            variant="ghost"
            padding="lg"
            class="bg-white/70 text-center shadow-sm"
          >
            <Stack align="center" spacing="sm">
              <div class="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
                <Icon :name="indicator.icon" class="text-2xl text-primary-600" />
              </div>
              <Heading variant="heading-3" align="center" weight="semibold">
                {{ indicator.text }}
              </Heading>
            </Stack>
          </Card>
        </Grid>
      </Container>
    </section>

    <!-- Services Section -->
    <section class="py-20 bg-white/80">
      <Container size="xl">
        <Stack spacing="lg" align="center">
          <Heading variant="display-2" align="center">
            {{ t('home.services.title') }}
          </Heading>
          <Text variant="lead" align="center" color="default" max-width="3xl">
            {{ t('home.services.subtitle') }}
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
          variant="warning"
          :message="servicesError"
          show-retry
          @retry="fetchServices"
          class="mt-12"
        />

        <!-- Services Grid -->
        <Grid v-else :cols="{ base: 1, md: 2, xl: 3 }" gap="lg" class="mt-12">
          <Card
            v-for="service in services"
            :key="service.id || service.title"
            variant="outlined"
            interactive
            padding="lg"
          >
            <Stack spacing="sm">
              <!-- Hero Image (if from CMS) -->
              <ResponsiveImage
                v-if="service.hero_asset"
                :asset="service.hero_asset"
                :alt="service.title"
                class="rounded-lg -mx-4 -mt-4 mb-2"
                object-fit="cover"
                :aspect-ratio="1.5"
              />

              <Badge variant="primary" size="sm" class="w-fit">
                {{ service.subtitle }}
              </Badge>
              <Heading variant="heading-3" color="default">
                {{ service.title }}
              </Heading>
              <Text color="default">
                {{ service.description }}
              </Text>
            </Stack>
          </Card>
        </Grid>
      </Container>
    </section>

    <!-- Case Studies Section -->
    <section class="py-20">
      <Container size="xl">
        <Stack spacing="lg" align="center">
          <Heading variant="display-2" align="center">
            {{ t('home.case_studies.title') }}
          </Heading>
          <Text variant="lead" align="center" color="default" max-width="3xl">
            {{ t('home.case_studies.subtitle') }}
          </Text>
        </Stack>

        <!-- Loading State -->
        <LoadingState
          v-if="useCasesLoading"
          variant="skeleton"
          :count="3"
          :columns="3"
          class="mt-12"
        />

        <!-- Error State -->
        <ErrorState
          v-else-if="useCasesError"
          variant="warning"
          :message="useCasesError"
          class="mt-12"
        />

        <!-- Case Studies Grid -->
        <Grid v-else :cols="{ base: 1, lg: 3 }" gap="lg" class="mt-12">
          <Card
            v-for="study in caseStudies"
            :key="study.id || study.title"
            variant="elevated"
            padding="lg"
            interactive
          >
            <Stack spacing="md">
              <Badge variant="secondary" size="sm" class="w-fit">
                {{ study.category }}
              </Badge>
              <Heading variant="heading-3">
                {{ study.title }}
              </Heading>
              <Text v-if="study.result" variant="lead" color="primary">
                {{ study.result }}
              </Text>
              <Text color="default">
                {{ study.summary }}
              </Text>
            </Stack>
          </Card>
        </Grid>
      </Container>
    </section>

    <!-- Process Section -->
    <section class="py-20 bg-white/90">
      <Container size="xl">
        <Stack spacing="lg" align="center">
          <Heading variant="display-2" align="center">
            {{ t('home.process.title') }}
          </Heading>
        </Stack>
        <Grid :cols="{ base: 1, md: 2, xl: 4 }" gap="lg" class="mt-12">
          <Card
            v-for="(step, index) in processSteps"
            :key="step.title + index"
            variant="ghost"
            padding="lg"
            class="text-center"
          >
            <Stack spacing="sm" align="center">
              <Badge variant="primary" size="lg" class="rounded-3xl">
                {{ index + 1 }}
              </Badge>
              <Heading variant="heading-3" align="center">
                {{ step.title }}
              </Heading>
              <Text color="default" align="center">
                {{ step.description }}
              </Text>
              <Text variant="caption" color="primary" align="center">
                {{ step.duration }}
              </Text>
            </Stack>
          </Card>
        </Grid>
        <div class="mt-12 text-center">
          <Button
            :text="t('home.process.cta')"
            variant="primary"
            size="lg"
            @click="goToRoute('process')"
          />
        </div>
      </Container>
    </section>

    <!-- Testimonials Section -->
    <section v-if="showTestimonials" class="py-20 bg-gray-50">
      <Container size="lg">
        <Stack spacing="xl">
          <Stack spacing="sm" align="center">
            <Heading variant="display-2" align="center">
              {{ t('home.testimonials.title') }}
            </Heading>
            <Text variant="lead" align="center" color="muted">
              {{ t('home.testimonials.subtitle') }}
            </Text>
          </Stack>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <Card
              v-for="(testimonial, index) in testimonials"
              :key="index"
              variant="elevated"
              padding="lg"
            >
              <Stack spacing="md">
                <div class="flex items-center gap-1">
                  <Icon v-for="star in 5" :key="star" name="star" class="w-5 h-5 text-yellow-400 fill-current" />
                </div>
                <Text variant="body" class="text-gray-700 italic">
                  "{{ testimonial.quote }}"
                </Text>
                <div class="border-t pt-4">
                  <Text variant="caption" class="font-semibold text-gray-900">
                    {{ testimonial.author }}
                  </Text>
                  <Text variant="caption" color="muted">
                    {{ testimonial.role }}, {{ testimonial.company }}
                  </Text>
                </div>
              </Stack>
            </Card>
          </div>
        </Stack>
      </Container>
    </section>

    <!-- Newsletter CTA Section -->
    <section v-if="showNewsletterCTA" class="py-20 bg-primary-50">
      <Container size="lg">
        <Card variant="elevated" padding="xl" class="bg-white">
          <Stack spacing="lg" align="center">
            <Stack spacing="sm" align="center">
              <Heading variant="display-2" align="center">
                {{ t('home.newsletter.title') }}
              </Heading>
              <Text variant="lead" align="center" color="muted">
                {{ t('home.newsletter.subtitle') }}
              </Text>
            </Stack>
            <div class="w-full max-w-md">
              <div class="flex gap-2">
                <input
                  type="email"
                  :placeholder="t('home.newsletter.email_placeholder')"
                  class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <Button
                  :text="t('home.newsletter.subscribe')"
                  variant="primary"
                  size="lg"
                  class="px-6"
                />
              </div>
            </div>
          </Stack>
        </Card>
      </Container>
    </section>

    <!-- Contact Section -->
    <section class="py-24">
      <Container size="md">
        <Card variant="elevated" padding="xl" class="bg-white">
          <Stack spacing="lg" align="center">
            <Stack spacing="sm" align="center">
              <Heading variant="display-2" align="center">
                {{ t('home.contact.title') }}
              </Heading>
              <Text variant="lead" align="center" color="default" max-width="3xl">
                {{ t('home.contact.subtitle') }}
              </Text>
            </Stack>
            <Stack direction="horizontal" spacing="sm" align="center" wrap justify="center">
              <Button
                :text="t('home.contact.primary_cta')"
                variant="primary"
                size="lg"
                class="min-w-[180px]"
                @click="goToRoute('contact')"
              />
              <Button
                :text="t('home.contact.secondary_cta')"
                variant="outline"
                size="lg"
                class="min-w-[180px]"
                @click="goToRoute('downloads')"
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
import AwardBox from '../components/sections/AwardBox.vue'
import { useCMSServices } from '@/composables/useCMSServices'
import { useCMSContent } from '@/composables/useCMSContent'
import { useSettingsStore } from '@/stores/settings'
import { useSeo } from '@/composables/useSeo'
import type { UseCase } from '@/types/cms'

interface ProcessStep {
  title: string
  description: string
  duration: string
}

const { t, tm, locale } = useI18n()
const router = useRouter()
const { setSeo } = useSeo()

const isRTL = computed(() => locale.value === 'fa')

// Settings store
const settingsStore = useSettingsStore()

// Use CMS for services
const { services: cmsServices, loading: servicesLoading, error: servicesError, fetchServices } = useCMSServices()

// Use CMS for use cases (case studies)
const {
  data: cmsUseCases,
  loading: useCasesLoading,
  error: useCasesError
} = useCMSContent<UseCase[]>({
  endpoint: '/use-cases',
  params: { locale: locale.value, limit: 6 },
  immediate: true
})

// Feature toggles (functional)
const showNewsletterCTA = computed(() => settingsStore.settings.show_newsletter_cta)
const showClientLogos = computed(() => settingsStore.settings.show_client_logos)
const showTestimonials = computed(() => settingsStore.settings.show_testimonials)

// NON-FUNCTIONAL TOGGLES - These exist in admin but have NO runtime effect:
// - enable_blog: Setting exists but has no effect. Blog nav is commented out in Header.vue.
//   To activate: Create blog routes, blog page components, and uncomment Header.vue:184
// - enable_comments: Setting exists but has no effect. No comment system implemented.
//   To activate: Build comment infrastructure (backend API, UI components, moderation)

// Update SEO helper
const updateSeo = () => {
  setSeo({
    title: `${t('home.hero.title')} | ${settingsStore.settings.site_name}`,
    description: t('home.hero.subtitle'),
    type: 'website'
  })
}

// Fetch services on mount
onMounted(async () => {
  updateSeo()
  await fetchServices({ limit: 6 })
})

// Update SEO when locale changes
watch(locale, () => {
  updateSeo()
})

const trustIndicators = computed(() => {
  try {
    return tm('home.trust_indicators') as string[]
  } catch (error) {
    console.error('Home: unable to load trust indicators', error)
    return []
  }
})

const trustIcons = ['shield-check', 'target', 'currency-dollar', 'heart']

const testimonials = computed(() => {
  try {
    return tm('home.testimonials.items') as Array<{ quote: string; author: string; role: string; company: string }>
  } catch (error) {
    console.error('Home: unable to load testimonials', error)
    return []
  }
})

const trustHighlights = computed(() =>
  trustIndicators.value.map((text, index) => ({
    text,
    icon: trustIcons[index] ?? 'star'
  }))
)

// Award data
const award2024 = computed(() => ({
  year: t('awards.iranRetail2024.year'),
  category: t('awards.iranRetail2024.category'),
  status: t('awards.iranRetail2024.status'),
  persianText: t('awards.iranRetail2024.persianText')
}))

const award2025 = computed(() => ({
  year: t('awards.iranRetail2025.year'),
  category: t('awards.iranRetail2025.category'),
  status: t('awards.iranRetail2025.status'),
  persianText: t('awards.iranRetail2025.persianText')
}))

// Award learn more handler (routing handled by Button component `to` prop)
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const handleAwardLearnMore = (_award: { year: string; category: string; status: string; persianText: string }) => {
  // Reserved for future analytics tracking
}

// Services with CMS data ONLY - no static fallback
const services = computed(() => {
  if (cmsServices.value.length > 0) {
    return cmsServices.value.map(service => ({
      id: service.id,
      title: service.title,
      subtitle: service.summary.substring(0, 50) + '...',
      description: service.summary,
      slug: service.slug,
      hero_asset: service.hero_asset
    }))
  }

  // No fallback - return empty array when CMS is empty
  return []
})

// Case Studies (Use Cases) with CMS data ONLY - no static fallback
const caseStudies = computed(() => {
  if (cmsUseCases.value && Array.isArray(cmsUseCases.value) && cmsUseCases.value.length > 0) {
    return cmsUseCases.value.map(useCase => ({
      id: useCase.id,
      title: useCase.title,
      category: useCase.category,
      result: useCase.metrics.length > 0 ? useCase.metrics[0] : '',
      summary: useCase.body_rich.substring(0, 150) + '...',
      project: useCase.project,
      event: useCase.event
    }))
  }

  // No fallback - return empty array when CMS is empty
  return []
})

const processSteps = computed<ProcessStep[]>(() => {
  try {
    return tm('home.process.steps') as ProcessStep[]
  } catch (error) {
    console.error('Home: unable to load process steps', error)
    return []
  }
})

const goToRoute = (routeName: string) => {
  router.push({ name: `${locale.value}-${routeName}` })
}
</script>
