<template>
  <div class="bg-white text-gray-900">
    <!-- Hero -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-600 text-white process-hero">
      <Container size="xl" class="relative z-10 py-24 md:py-32">
        <Stack spacing="lg" :align="isRTL ? 'end' : 'start'">
          <Badge variant="secondary" size="sm" class="text-primary-900">
            {{ hero.eyebrow }}
          </Badge>
          <Heading
            variant="display-1"
            weight="extrabold"
            color="white"
            :align="isRTL ? 'right' : 'left'"
            class="leading-tight"
          >
            {{ hero.title }}
          </Heading>
          <Text
            variant="lead"
            color="white"
            :align="isRTL ? 'right' : 'left'"
            max-width="3xl"
            class="text-white/90"
          >
            {{ hero.subtitle }}
          </Text>
          <Stack
            direction="horizontal"
            spacing="sm"
            wrap
            align="center"
            :justify="isRTL ? 'end' : 'start'"
          >
            <Button
              :text="hero.primary_cta"
              variant="primary"
              size="lg"
              class="min-w-[170px]"
              @click="goTo('contact')"
            />
            <Button
              :text="hero.secondary_cta"
              variant="outline"
              size="lg"
              class="min-w-[170px] border-white text-white hover:bg-white hover:text-primary-700"
              @click="goTo('contact')"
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
            {{ overview.title }}
          </Heading>
          <Grid :cols="{ base: 1, md: 3 }" gap="lg">
            <Card
              v-for="(item, index) in overview.items"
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

    <!-- Steps -->
    <section class="py-20 bg-gray-50">
      <Container size="xl">
        <Stack spacing="lg" align="center">
          <Heading variant="display-2" align="center">
            {{ stepsContent.title }}
          </Heading>
          <Text variant="lead" align="center" color="muted" max-width="3xl">
            {{ stepsContent.subtitle }}
          </Text>
        </Stack>
        <Stack spacing="lg" class="mt-12">
          <Card
            v-for="(step, index) in stepsContent.items"
            :key="step.key"
            variant="elevated"
            padding="xl"
          >
            <Stack spacing="lg">
              <Stack direction="horizontal" spacing="sm" align="center" wrap>
                <Badge variant="primary" size="lg" class="rounded-3xl">
                  {{ index + 1 }}
                </Badge>
                <Icon :name="step.icon" class="text-2xl text-primary-600" />
                <Stack spacing="xs">
                  <Heading variant="heading-2">
                    {{ step.title }}
                  </Heading>
                  <Text variant="caption" color="primary">
                    {{ step.subtitle }}
                  </Text>
                </Stack>
                <Text variant="caption" color="muted" class="ms-auto">
                  {{ step.duration }}
                </Text>
              </Stack>

              <Text color="muted">
                {{ step.details?.description }}
              </Text>

              <Grid :cols="{ base: 1, md: 3 }" gap="lg">
                <Card variant="ghost" padding="lg" class="bg-primary-50">
                  <Heading variant="heading-4" color="primary">
                    {{ $t('process.activities_title') }}
                  </Heading>
                  <ul class="mt-4 space-y-2 text-sm text-primary-900">
                    <li
                      v-for="activity in step.details?.activities || []"
                      :key="activity"
                      class="flex items-start gap-2"
                    >
                      <Icon name="check" class="mt-0.5 text-primary-600" />
                      <span>{{ activity }}</span>
                    </li>
                  </ul>
                </Card>

                <Card variant="ghost" padding="lg" class="bg-white">
                  <Heading variant="heading-4">
                    {{ $t('process.deliverables_title') }}
                  </Heading>
                  <ul class="mt-4 space-y-2 text-sm text-gray-700">
                    <li
                      v-for="deliverable in step.details?.deliverables || []"
                      :key="deliverable"
                      class="flex items-start gap-2"
                    >
                      <Icon name="document-text" class="mt-0.5 text-primary-500" />
                      <span>{{ deliverable }}</span>
                    </li>
                  </ul>
                </Card>

                <Card variant="ghost" padding="lg" class="bg-gray-50">
                  <Heading variant="heading-4">
                    {{ $t('process.required_documents') }}
                  </Heading>
                  <ul class="mt-4 space-y-2 text-sm text-gray-700">
                    <li
                      v-for="doc in step.details?.required_documents || []"
                      :key="doc"
                      class="flex items-start gap-2"
                    >
                      <Icon name="document-text" class="mt-0.5 text-gray-500" />
                      <span>{{ doc }}</span>
                    </li>
                  </ul>
                </Card>
              </Grid>
            </Stack>
          </Card>
        </Stack>
      </Container>
    </section>

    <!-- Timeline -->
    <section class="py-20">
      <Container size="xl">
        <Stack spacing="lg" align="center">
          <Heading variant="display-2" align="center">
            {{ timeline.title }}
          </Heading>
          <Text variant="lead" align="center" color="muted" max-width="3xl">
            {{ timeline.note }}
          </Text>
        </Stack>
        <Grid :cols="{ base: 1, md: 2, xl: 4 }" gap="lg" class="mt-12">
          <Card
            v-for="(item, index) in timeline.items"
            :key="item.label + index"
            variant="outlined"
            padding="lg"
            class="text-center"
          >
            <Stack spacing="sm" align="center">
              <Heading variant="display-2" color="primary" align="center">
                {{ item.value }}
              </Heading>
              <Heading variant="heading-4" align="center">
                {{ item.label }}
              </Heading>
              <Text color="muted" align="center">
                {{ item.description }}
              </Text>
            </Stack>
          </Card>
        </Grid>
      </Container>
    </section>

    <!-- Benefits -->
    <section class="py-20 bg-gray-50">
      <Container size="xl">
        <Heading variant="display-2" align="center">
          {{ benefits.title }}
        </Heading>
        <Grid :cols="{ base: 1, md: 2, xl: 4 }" gap="lg" class="mt-12">
          <Card
            v-for="(benefit, index) in benefits.items"
            :key="benefit.title + index"
            variant="elevated"
            padding="lg"
            class="text-center"
          >
            <Stack spacing="sm" align="center">
              <Icon name="star" class="text-3xl text-primary-600" />
              <Heading variant="heading-3" align="center">
                {{ benefit.title }}
              </Heading>
              <Text color="muted" align="center">
                {{ benefit.description }}
              </Text>
            </Stack>
          </Card>
        </Grid>
      </Container>
    </section>

    <!-- CTA -->
    <section class="py-24">
      <Container size="md">
        <Card variant="elevated" padding="xl" class="bg-white">
          <Stack spacing="lg" align="center">
            <Heading variant="display-2" align="center">
              {{ cta.title }}
            </Heading>
            <Text variant="lead" align="center" color="muted" max-width="3xl">
              {{ cta.subtitle }}
            </Text>
            <Stack direction="horizontal" spacing="sm" align="center" wrap justify="center">
              <Button
                :text="cta.primary_cta"
                variant="primary"
                size="lg"
                class="min-w-[180px]"
                @click="goTo('contact')"
              />
              <Button
                :text="cta.secondary_cta"
                variant="outline"
                size="lg"
                class="min-w-[180px]"
                @click="goTo('contact')"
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
import { useSeo } from '../composables/useSeo'
import { useSettingsStore } from '../stores/settings'
import Badge from '../components/ui/Badge.vue'
import Button from '../components/ui/Button.vue'
import Card from '../components/ui/Card.vue'
import Container from '../components/ui/Container.vue'
import Grid from '../components/ui/Grid.vue'
import Heading from '../components/ui/Heading.vue'
import Icon from '../components/ui/Icon.vue'
import Stack from '../components/ui/Stack.vue'
import Text from '../components/ui/Text.vue'

interface HeroContent {
  eyebrow: string
  title: string
  subtitle: string
  primary_cta: string
  secondary_cta: string
}

interface OverviewItem {
  title: string
  description: string
}

interface ProcessStepDetails {
  description?: string
  activities?: string[]
  deliverables?: string[]
  required_documents?: string[]
}

interface ProcessStepItem {
  key: string
  title: string
  subtitle: string
  duration: string
  icon: string
  details?: ProcessStepDetails
}

interface TimelineItem {
  value: string
  label: string
  description: string
}

interface BenefitItem {
  title: string
  description: string
}

interface CTAContent {
  title: string
  subtitle: string
  primary_cta: string
  secondary_cta: string
}

const { tm, locale } = useI18n()
const router = useRouter()
const { setSeo } = useSeo()
const settingsStore = useSettingsStore()

const isRTL = computed(() => locale.value === 'fa')

const hero = computed(() => tm('process.hero') as HeroContent)

// Update SEO helper
const updateSeo = () => {
  const heroData = tm('process.hero') as HeroContent
  setSeo({
    title: `${heroData.title} | ${settingsStore.settings.site_name}`,
    description: heroData.subtitle,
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

const overview = computed(() => ({
  title: tm('process.overview.title') as string,
  items: tm('process.overview.items') as OverviewItem[]
}))

const stepsContent = computed(() => ({
  title: tm('process.steps.title') as string,
  subtitle: tm('process.steps.subtitle') as string,
  items: tm('process.steps.items') as ProcessStepItem[]
}))

const timeline = computed(() => ({
  title: tm('process.timeline.title') as string,
  note: tm('process.timeline.note') as string,
  items: tm('process.timeline.items') as TimelineItem[]
}))

const benefits = computed(() => ({
  title: tm('process.benefits.title') as string,
  items: tm('process.benefits.items') as BenefitItem[]
}))

const cta = computed(() => tm('process.cta') as CTAContent)

const goTo = (routeName: string) => {
  router.push({ name: `${locale.value}-${routeName}` })
}
</script>

<style scoped>
.process-hero {
  background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #1d4ed8 100%);
}
</style>
