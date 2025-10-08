<template>
  <component :is="tag" :class="textClasses" :style="customStyles">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Variant = 'body' | 'lead' | 'caption' | 'overline'

type Align = 'left' | 'center' | 'right'

type Color = 'default' | 'muted' | 'primary' | 'white'

interface Props {
  as?: string
  variant?: Variant
  align?: Align
  color?: Color
  maxWidth?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
}

const props = withDefaults(defineProps<Props>(), {
  as: 'p',
  variant: 'body',
  align: 'left',
  color: 'default',
  maxWidth: 'none'
})

const tag = computed(() => props.as)

const textClasses = computed(() => {
  const base = 'leading-relaxed'

  const variants: Record<Variant, string> = {
    body: 'text-base',
    lead: 'text-lg md:text-xl',
    caption: 'text-sm',
    overline: 'text-xs uppercase tracking-widest'
  }

  const alignments: Record<Align, string> = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }

  const colors: Record<Color, string> = {
    default: 'text-gray-900',
    muted: 'text-gray-600',
    primary: 'text-primary-600',
    white: 'text-white'
  }

  return [base, variants[props.variant], alignments[props.align], colors[props.color]].join(' ')
})

const customStyles = computed(() => {
  const widths: Record<NonNullable<Props['maxWidth']>, string | undefined> = {
    none: undefined,
    sm: '20rem',
    md: '28rem',
    lg: '32rem',
    xl: '36rem',
    '2xl': '42rem',
    '3xl': '48rem'
  }

  const width = widths[props.maxWidth]
  return width ? { maxWidth: width, marginInline: 'auto' } : undefined
})
</script>
