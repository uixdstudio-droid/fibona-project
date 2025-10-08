<template>
  <div :class="gridClasses">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Gap = 'sm' | 'md' | 'lg'

interface BreakpointConfig {
  base?: number
  sm?: number
  md?: number
  lg?: number
  xl?: number
}

interface Props {
  cols?: BreakpointConfig
  gap?: Gap
}

const props = withDefaults(defineProps<Props>(), {
  cols: () => ({ base: 1, md: 2 }),
  gap: 'md'
})

const gridClasses = computed(() => {
  const base = 'grid'

  const gaps: Record<Gap, string> = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8'
  }

  const colClasses: string[] = []

  if (props.cols.base) {
    colClasses.push(`grid-cols-${props.cols.base}`)
  }
  if (props.cols.sm) {
    colClasses.push(`sm:grid-cols-${props.cols.sm}`)
  }
  if (props.cols.md) {
    colClasses.push(`md:grid-cols-${props.cols.md}`)
  }
  if (props.cols.lg) {
    colClasses.push(`lg:grid-cols-${props.cols.lg}`)
  }
  if (props.cols.xl) {
    colClasses.push(`xl:grid-cols-${props.cols.xl}`)
  }

  return [base, gaps[props.gap], ...colClasses].join(' ')
})
</script>
