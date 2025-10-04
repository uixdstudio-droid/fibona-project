<template>
  <component :is="tag" :class="headingClasses">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Variant =
  | 'display-1'
  | 'display-2'
  | 'heading-1'
  | 'heading-2'
  | 'heading-3'
  | 'heading-4'
  | 'heading-5'
  | 'heading-6'

type Align = 'left' | 'center' | 'right'

type Weight = 'semibold' | 'bold' | 'extrabold'

interface Props {
  variant?: Variant
  align?: Align
  weight?: Weight
  color?: 'default' | 'muted' | 'primary' | 'white'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'heading-2',
  align: 'left',
  weight: 'bold',
  color: 'default'
})

const tag = computed(() => {
  const map: Record<Variant, string> = {
    'display-1': 'h1',
    'display-2': 'h2',
    'heading-1': 'h1',
    'heading-2': 'h2',
    'heading-3': 'h3',
    'heading-4': 'h4',
    'heading-5': 'h5',
    'heading-6': 'h6'
  }

  return map[props.variant]
})

const headingClasses = computed(() => {
  const base = 'tracking-tight'

  const variants: Record<Variant, string> = {
    'display-1': 'text-4xl md:text-5xl lg:text-6xl',
    'display-2': 'text-3xl md:text-4xl lg:text-5xl',
    'heading-1': 'text-3xl md:text-4xl',
    'heading-2': 'text-2xl md:text-3xl',
    'heading-3': 'text-xl md:text-2xl',
    'heading-4': 'text-lg md:text-xl',
    'heading-5': 'text-base md:text-lg',
    'heading-6': 'text-sm md:text-base'
  }

  const alignments: Record<Align, string> = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }

  const weights: Record<Weight, string> = {
    semibold: 'font-semibold',
    bold: 'font-bold',
    extrabold: 'font-extrabold'
  }

  const colors: Record<NonNullable<Props['color']>, string> = {
    default: 'text-gray-900',
    muted: 'text-gray-600',
    primary: 'text-primary-600',
    white: 'text-white'
  }

  return [base, variants[props.variant], alignments[props.align], weights[props.weight], colors[props.color]].join(' ')
})
</script>
