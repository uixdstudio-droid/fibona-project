<template>
  <span :class="badgeClasses">
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Variant = 'primary' | 'secondary' | 'outline'

type Size = 'sm' | 'md' | 'lg'

interface Props {
  variant?: Variant
  size?: Size
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md'
})

const badgeClasses = computed(() => {
  const base = 'inline-flex items-center justify-center rounded-full font-medium'

  const variants: Record<Variant, string> = {
    primary: 'bg-primary-600 text-white',
    secondary: 'bg-primary-50 text-primary-700',
    outline: 'border border-primary-600 text-primary-600'
  }

  const sizes: Record<Size, string> = {
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2'
  }

  return [base, variants[props.variant], sizes[props.size]].join(' ')
})
</script>
