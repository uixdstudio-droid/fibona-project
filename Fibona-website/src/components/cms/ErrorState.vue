<template>
  <div class="error-state" :class="{ 'error-state--fullscreen': fullscreen }">
    <div class="error-content">
      <!-- Icon -->
      <div class="error-icon" :class="`error-icon--${variant}`">
        <svg
          v-if="variant === 'error'"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        
        <svg
          v-else-if="variant === 'warning'"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        
        <svg
          v-else-if="variant === 'offline'"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 2.829a4.978 4.978 0 01-1.414-2.83m-1.414 5.658a9 9 0 01-2.167-9.238m7.824 2.167a1 1 0 111.414 1.414m-1.414-1.414L3 3m8.293 8.293l1.414 1.414"
          />
        </svg>
      </div>
      
      <!-- Title -->
      <h3 v-if="title" class="error-title">{{ title }}</h3>
      
      <!-- Message -->
      <p class="error-message">{{ message }}</p>
      
      <!-- Details (collapsible in debug mode) -->
      <details v-if="details && showDetails" class="error-details">
        <summary>Technical Details</summary>
        <pre>{{ details }}</pre>
      </details>
      
      <!-- Actions -->
      <div v-if="showRetry || showHome" class="error-actions">
        <button
          v-if="showRetry"
          type="button"
          class="btn btn-primary"
          @click="handleRetry"
        >
          {{ retryText }}
        </button>
        
        <button
          v-if="showHome"
          type="button"
          class="btn btn-secondary"
          @click="handleGoHome"
        >
          {{ homeText }}
        </button>
      </div>
      
      <!-- Custom slot for additional actions -->
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { apiConfig } from '@/config/api'

interface Props {
  variant?: 'error' | 'warning' | 'offline'
  title?: string
  message?: string
  details?: string | object
  showRetry?: boolean
  showHome?: boolean
  retryText?: string
  homeText?: string
  fullscreen?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'error',
  title: 'Oops! Something went wrong',
  message: 'We encountered an error while loading this content. Please try again.',
  showRetry: true,
  showHome: false,
  retryText: 'Try Again',
  homeText: 'Go Home',
  fullscreen: false,
})

const emit = defineEmits<{
  retry: []
}>()

const router = useRouter()

// Show details only in debug mode
const showDetails = apiConfig.debug && props.details

const handleRetry = () => {
  emit('retry')
}

const handleGoHome = () => {
  router.push({ name: 'home' })
}
</script>

<style scoped>
.error-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  min-height: 300px;
}

.error-state--fullscreen {
  position: fixed;
  inset: 0;
  background-color: white;
  z-index: 9999;
  min-height: 100vh;
}

.error-content {
  max-width: 500px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.error-icon {
  width: 4rem;
  height: 4rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.5rem;
}

.error-icon svg {
  width: 2.5rem;
  height: 2.5rem;
}

.error-icon--error {
  background-color: #fee2e2;
  color: #dc2626;
}

.error-icon--warning {
  background-color: #fef3c7;
  color: #f59e0b;
}

.error-icon--offline {
  background-color: #e0e7ff;
  color: #6366f1;
}

.error-title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
}

.error-message {
  margin: 0;
  font-size: 1rem;
  color: #6b7280;
  line-height: 1.5;
}

.error-details {
  width: 100%;
  margin-top: 0.5rem;
  text-align: left;
}

.error-details summary {
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  color: #6b7280;
  padding: 0.5rem;
  background-color: #f9fafb;
  border-radius: 0.25rem;
}

.error-details summary:hover {
  background-color: #f3f4f6;
}

.error-details pre {
  margin: 0.5rem 0 0;
  padding: 1rem;
  background-color: #1f2937;
  color: #f9fafb;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  overflow-x: auto;
  white-space: pre-wrap;
  word-wrap: break-word;
}

.error-actions {
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  border-radius: 0.375rem;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary {
  background-color: #3b82f6;
  color: white;
}

.btn-primary:hover {
  background-color: #2563eb;
}

.btn-secondary {
  background-color: #f3f4f6;
  color: #374151;
  border: 1px solid #d1d5db;
}

.btn-secondary:hover {
  background-color: #e5e7eb;
}
</style>

