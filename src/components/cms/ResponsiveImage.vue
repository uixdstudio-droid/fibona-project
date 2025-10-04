<template>
  <div
    v-if="asset"
    class="responsive-image-wrapper"
    :class="{ 'is-loading': isLoading }"
    :style="wrapperStyle"
  >
    <!-- Blur placeholder -->
    <img
      v-if="blurDataUrl"
      :src="blurDataUrl"
      :alt="alt"
      class="blur-placeholder"
      aria-hidden="true"
    />
    
    <!-- Main image -->
    <img
      v-show="!isLoading && imageProps"
      ref="imgRef"
      :src="imageProps?.src"
      :srcset="imageProps?.srcset"
      :sizes="sizes || imageProps?.sizes"
      :alt="alt || imageProps?.alt"
      :width="imageProps?.width"
      :height="imageProps?.height"
      :loading="loading"
      :decoding="decoding"
      class="responsive-image"
      @load="handleLoad"
      @error="handleError"
    />
    
    <!-- Loading skeleton -->
    <div v-if="isLoading && !blurDataUrl" class="loading-skeleton" />
    
    <!-- Error state -->
    <div v-if="hasError" class="error-state">
      <slot name="error">
        <svg
          class="error-icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <span class="error-text">{{ errorText }}</span>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useCMSAssets } from '@/composables/useCMSAssets'
import type { Asset } from '@/types/cms'

interface Props {
  asset?: Asset | null
  alt?: string
  sizes?: string
  loading?: 'lazy' | 'eager'
  decoding?: 'async' | 'sync' | 'auto'
  aspectRatio?: number
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down'
  errorText?: string
}

const props = withDefaults(defineProps<Props>(), {
  loading: 'lazy',
  decoding: 'async',
  objectFit: 'cover',
  errorText: 'Image failed to load',
})

const emit = defineEmits<{
  load: [event: Event]
  error: [event: Event]
}>()

// Composables
const { getResponsiveImageProps, getBlurDataUrl, getAspectRatioPadding } = useCMSAssets()

// State
const isLoading = ref(true)
const hasError = ref(false)
const imgRef = ref<HTMLImageElement>()

// Computed
const imageProps = computed(() => {
  if (!props.asset) return null
  return getResponsiveImageProps(props.asset, props.alt)
})

const blurDataUrl = computed(() => {
  if (!props.asset) return null
  return getBlurDataUrl(props.asset)
})

const wrapperStyle = computed(() => {
  const styles: Record<string, string> = {}
  
  // Set aspect ratio if provided or calculated from asset
  if (props.aspectRatio) {
    styles.paddingBottom = `${(1 / props.aspectRatio) * 100}%`
  } else if (props.asset) {
    styles.paddingBottom = getAspectRatioPadding(props.asset)
  }
  
  return styles
})

// Methods
const handleLoad = (event: Event) => {
  isLoading.value = false
  hasError.value = false
  emit('load', event)
}

const handleError = (event: Event) => {
  isLoading.value = false
  hasError.value = true
  emit('error', event)
  console.error('[ResponsiveImage] Failed to load image:', props.asset?.cdn_url)
}

// Lifecycle
onMounted(() => {
  // If image is already cached, it might load before the @load event
  if (imgRef.value?.complete) {
    isLoading.value = false
  }
})
</script>

<style scoped>
.responsive-image-wrapper {
  position: relative;
  width: 100%;
  overflow: hidden;
  background-color: #f3f4f6;
}

.blur-placeholder {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: v-bind(objectFit);
  filter: blur(20px);
  transform: scale(1.1);
  opacity: 1;
  transition: opacity 0.3s ease-out;
  pointer-events: none;
}

.responsive-image-wrapper:not(.is-loading) .blur-placeholder {
  opacity: 0;
}

.responsive-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: v-bind(objectFit);
  opacity: 0;
  transition: opacity 0.3s ease-in;
}

.responsive-image-wrapper:not(.is-loading) .responsive-image {
  opacity: 1;
}

.loading-skeleton {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    #f3f4f6 25%,
    #e5e7eb 50%,
    #f3f4f6 75%
  );
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
}

@keyframes skeleton-loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.error-state {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  background-color: #fee;
  color: #991b1b;
}

.error-icon {
  width: 2rem;
  height: 2rem;
}

.error-text {
  font-size: 0.875rem;
  text-align: center;
}
</style>

