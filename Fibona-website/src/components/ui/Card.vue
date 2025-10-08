<template>
  <article :class="cardClasses">
    <slot />
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Variant = 'elevated' | 'outlined' | 'ghost'

type Padding = 'none' | 'sm' | 'md' | 'lg' | 'xl'

interface Props {
  variant?: Variant
  interactive?: boolean
  padding?: Padding
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'elevated',
  interactive: false,
  padding: 'md'
})

const cardClasses = computed(() => {
  const base = 'rounded-2xl transition-shadow border border-transparent bg-white/80 backdrop-blur-sm'

  const variants: Record<Variant, string> = {
    elevated: 'shadow-lg',
    outlined: 'border-gray-200 bg-white',
    ghost: 'bg-transparent border-transparent'
  }

  const paddings: Record<Padding, string> = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10'
  }

  const interactive = props.interactive ? 'hover:shadow-xl hover:-translate-y-0.5' : ''

  return [base, variants[props.variant], paddings[props.padding], interactive].join(' ')
})
</script>
