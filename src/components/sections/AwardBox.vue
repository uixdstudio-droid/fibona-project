<template>
  <div class="award-box relative bg-gray-100 rounded-3xl p-8 overflow-hidden min-h-[200px] shadow-md hover:shadow-xl hover:translate-y-[-2px] transition-all duration-200">
    <!-- Award Trophy (positioned in top right, overlapping) -->
    <div class="absolute -top-2 -right-2 w-24 h-24 md:w-40 md:h-40 z-10">
      <img 
        :src="trophyImage" 
        alt="Award Trophy" 
        class="w-full h-full object-contain drop-shadow-lg"
      />
    </div>
    
    <!-- Award Content -->
    <div class="relative z-20 pr-24 md:pr-44">
      <!-- English Text -->
      <div class="mb-6">
        <h3 class="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight uppercase tracking-wide">
          {{ award.year }}
        </h3>
        <p class="text-sm md:text-base text-gray-700 mb-4 font-medium uppercase tracking-wide">
          {{ award.category }}
        </p>
        <p class="text-3xl md:text-4xl font-extrabold text-gray-900 border-2 border-gray-900 px-3 py-1 inline-block">
          {{ award.status }}
        </p>
      </div>
      
      <!-- Persian Text with Divider -->
      <div class="mb-6 md:border-r-2 md:border-gray-300 md:pr-6 md:mr-6" :dir="isRTL ? 'rtl' : 'ltr'">
        <p class="text-sm md:text-base text-gray-700 leading-relaxed">
          {{ award.persianText }}
        </p>
      </div>
      
      <!-- Learn More Button -->
      <Button
        :text="learnMoreLabel"
        variant="dark"
        size="sm"
        :to="to"
        @click="handleLearnMore"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { RouteLocationRaw } from 'vue-router'
import Button from '../ui/Button.vue'
import trophyImageUrl from '@/assets/images/icons/star-award.png'

interface Award {
  year: string
  category: string
  status: string
  persianText: string
}

interface Props {
  award: Award
  to?: string | RouteLocationRaw
  learnMoreLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  to: undefined,
  learnMoreLabel: undefined
})

const emit = defineEmits<{
  'learn-more': [award: Award]
}>()

const { locale } = useI18n()

const trophyImage = trophyImageUrl

const isRTL = computed(() => locale.value === 'fa')

const learnMoreLabel = computed(() => {
  if (props.learnMoreLabel) {
    return props.learnMoreLabel
  }
  // Use Persian text for FA locale, English for others
  return isRTL.value ? 'بیشتر بدانید' : 'Read more'
})

const handleLearnMore = () => {
  if (!props.to) {
    emit('learn-more', props.award)
  }
  // If `to` is provided, the Button component will handle routing via RouterLink
}
</script>

<style scoped>
/* Ensure proper text alignment for RTL */
[dir="rtl"] {
  text-align: right;
}

[dir="ltr"] {
  text-align: left;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .award-box {
    min-height: 180px;
  }
}
</style>
