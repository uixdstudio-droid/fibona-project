<template>
  <div :class="stackClasses">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Direction = 'vertical' | 'horizontal'

type Align = 'start' | 'center' | 'end'

type Justify = 'start' | 'center' | 'end' | 'between'

type Gap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'

interface Props {
  direction?: Direction
  align?: Align
  justify?: Justify
  spacing?: Gap
  wrap?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  direction: 'vertical',
  align: 'start',
  justify: 'start',
  spacing: 'md',
  wrap: false
})

const stackClasses = computed(() => {
  const directionClass = props.direction === 'horizontal' ? 'flex flex-row' : 'flex flex-col'

  const alignments: Record<Align, string> = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end'
  }

  const justifications: Record<Justify, string> = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between'
  }

  const gaps: Record<Gap, string> = {
    none: 'gap-0',
    xs: 'gap-2',
    sm: 'gap-3',
    md: 'gap-4',
    lg: 'gap-6',
    xl: 'gap-8'
  }

  const wrap = props.wrap ? 'flex-wrap' : 'flex-nowrap'

  return [directionClass, alignments[props.align], justifications[props.justify], gaps[props.spacing], wrap].join(' ')
})
</script>
