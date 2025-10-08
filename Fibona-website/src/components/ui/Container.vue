<template>
  <div :class="containerClasses">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Size = 'sm' | 'md' | 'lg' | 'xl'

type Align = 'left' | 'center'

interface Props {
  size?: Size
  align?: Align
  padding?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'lg',
  align: 'left',
  padding: true
})

const containerClasses = computed(() => {
  const base = 'w-full'

  const sizes: Record<Size, string> = {
    sm: 'max-w-3xl',
    md: 'max-w-4xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl'
  }

  const alignments: Record<Align, string> = {
    left: 'mx-auto',
    center: 'mx-auto text-center'
  }

  const padding = props.padding ? 'px-4 sm:px-6 lg:px-8' : ''

  return [base, sizes[props.size], alignments[props.align], padding].join(' ')
})
</script>
