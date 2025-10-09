<template>
  <div class="bg-white text-gray-900">
    <!-- Hero -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-600 text-white about-hero">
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
            class="text-white/85"
          >
            {{ hero.subtitle }}
          </Text>
          <Text
            color="white"
            :align="isRTL ? 'right' : 'left'"
            max-width="3xl"
            class="text-white/75"
          >
            {{ hero.description }}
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
              @click="goTo('services')"
            />
          </Stack>
        </Stack>
      </Container>
      <div class="absolute inset-0 opacity-30 pointer-events-none" aria-hidden="true">
        <div class="absolute -left-40 -top-32 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
        <div class="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      </div>
    </section>

    <!-- Stats -->
    <section class="py-16 bg-gray-50">
      <Container size="xl">
        <Grid :cols="{ base: 1, sm: 2, xl: 4 }" gap="lg">
          <Card
            v-for="(stat, index) in stats.items"
            :key="stat.label + index"
            variant="outlined"
            padding="lg"
            class="text-center"
          >
            <Heading variant="display-2" color="primary" align="center">
              {{ stat.value }}
            </Heading>
            <Text color="muted" align="center">
              {{ stat.label }}
            </Text>
          </Card>
        </Grid>
      </Container>
    </section>

    <!-- Pillars -->
    <section class="py-20">
      <Container size="xl">
        <Stack spacing="lg" align="center">
          <Heading variant="display-2" align="center">
            {{ pillars.title }}
          </Heading>
        </Stack>
        <Grid :cols="{ base: 1, md: 3 }" gap="lg" class="mt-12">
          <Card
            v-for="(item, index) in pillars.items"
            :key="item.title + index"
            variant="elevated"
            padding="lg"
          >
            <Stack spacing="md">
              <Icon :name="item.icon" class="text-3xl text-primary-600" />
              <Heading variant="heading-3">
                {{ item.title }}
              </Heading>
              <Text color="muted">
                {{ item.description }}
              </Text>
            </Stack>
          </Card>
        </Grid>
      </Container>
    </section>

    <!-- Values -->
    <section class="py-20 bg-gray-50">
      <Container size="xl">
        <Heading variant="display-2" align="center">
          {{ values.title }}
        </Heading>
        <Grid :cols="{ base: 1, md: 2, xl: 4 }" gap="lg" class="mt-12">
          <Card
            v-for="(value, index) in values.items"
            :key="value.title + index"
            variant="outlined"
            padding="lg"
            class="text-center"
          >
            <Stack spacing="sm" align="center">
              <Heading variant="heading-3" align="center">
                {{ value.title }}
              </Heading>
              <Text color="muted" align="center">
                {{ value.description }}
              </Text>
            </Stack>
          </Card>
        </Grid>
      </Container>
    </section>

    <!-- Timeline -->
    <section class="py-20">
      <Container size="xl">
        <Stack spacing="lg" align="center">
          <Heading variant="display-2" align="center">
            {{ timeline.title }}
          </Heading>
        </Stack>
        <Stack spacing="lg" class="mt-12">
          <Card
            v-for="(entry, index) in timeline.entries"
            :key="entry.year + index"
            variant="elevated"
            padding="lg"
          >
            <Stack direction="horizontal" spacing="md" align="center" wrap>
              <Badge variant="primary" size="lg" class="rounded-3xl">
                {{ entry.year }}
              </Badge>
              <Stack spacing="xs">
                <Heading variant="heading-3">
                  {{ entry.title }}
                </Heading>
                <Text color="muted">
                  {{ entry.description }}
                </Text>
              </Stack>
            </Stack>
          </Card>
        </Stack>
      </Container>
    </section>

    <!-- Culture -->
    <section class="py-20 bg-primary-900 text-white">
      <Container size="xl">
        <Stack spacing="lg" align="center">
          <Heading variant="display-2" color="white" align="center">
            {{ culture.title }}
          </Heading>
          <Text variant="lead" color="white" align="center" max-width="3xl" class="text-white/85">
            {{ culture.subtitle }}
          </Text>
        </Stack>
        <Grid :cols="{ base: 1, md: 3 }" gap="lg" class="mt-12">
          <Card
            v-for="(item, index) in culture.items"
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
// Future: Import CMS components when About page data moves to CMS
// import LoadingState from '../components/cms/LoadingState.vue'
// import ErrorState from '../components/cms/ErrorState.vue'
// import { useCMSContent } from '@/composables/useCMSContent'

interface HeroContent {
  eyebrow: string
  title: string
  subtitle: string
  description: string
  primary_cta: string
  secondary_cta: string
}

interface StatItem {
  value: string
  label: string
}

interface PillarItem {
  icon: string
  title: string
  description: string
}

interface ValueItem {
  title: string
  description: string
}

interface TimelineEntry {
  year: string
  title: string
  description: string
}

interface CultureItem {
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

const hero = computed(() => tm('about.hero') as HeroContent)

// Update SEO helper
const updateSeo = () => {
  const heroData = tm('about.hero') as HeroContent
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

const stats = computed(() => tm('about.stats') as { items: StatItem[] })

const pillars = computed(() => tm('about.pillars') as { title: string; items: PillarItem[] })

const values = computed(() => tm('about.values') as { title: string; items: ValueItem[] })

const timeline = computed(() => tm('about.timeline') as { title: string; entries: TimelineEntry[] })

const culture = computed(() => tm('about.culture') as { title: string; subtitle: string; items: CultureItem[] })

const cta = computed(() => tm('about.cta') as CTAContent)

const goTo = (routeName: string) => {
  router.push({ name: `${locale.value}-${routeName}` })
}
</script>

<style scoped>
.about-hero {
  background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #1d4ed8 100%);
}
</style>
