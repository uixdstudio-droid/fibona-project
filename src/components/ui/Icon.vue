<template>
  <span :class="iconClasses" v-html="iconComponent"></span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  name: string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  class: ''
})

const iconClasses = computed(() => {
  const baseClasses = 'w-5 h-5'
  return `${baseClasses} ${props.class}`
})

// Simple icon mapping - in a real project, you'd use Heroicons or similar
const iconComponent = computed(() => {
  const iconMap: Record<string, string> = {
    'flag-iran': '🇮🇷',
    'flag-us': '🇺🇸',
    'chevron-down': '▼',
    'check': '✓',
    'document-text': '📄',
    'shield-check': '🛡️',
    'eye': '👁️',
    'globe': '🌍',
    'heart': '❤️',
    'clock': '🕐',
    'star': '⭐',
    'map-pin': '📍',
    'users': '👥',
    'calendar': '📅',
    'warehouse': '🏭',
    'truck': '🚛',
    'location': '📍',
    'briefcase': '💼',
    'building': '🏢',
    'cog': '⚙️',
    'chip': '🔧',
    'car': '🚗',
    'shirt': '👕',
    'currency-dollar': '💰',
    'support': '🎧',
    'target': '🎯',
    'menu': '☰',
    'close': '✕',
    'phone': '📞',
    'envelope': '✉️'
  }
  
  return iconMap[props.name] || '?'
})
</script>
