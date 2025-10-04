<template>
  <div class="loading-state" :class="[`loading-state--${variant}`, { 'loading-state--fullscreen': fullscreen }]">
    <!-- Spinner -->
    <div v-if="variant === 'spinner'" class="spinner-wrapper">
      <div class="spinner" />
      <p v-if="message" class="loading-message">{{ message }}</p>
    </div>
    
    <!-- Skeleton (card grid) -->
    <div v-else-if="variant === 'skeleton'" class="skeleton-grid" :class="`skeleton-grid--${columns}`">
      <div v-for="i in count" :key="i" class="skeleton-card">
        <div class="skeleton-image" />
        <div class="skeleton-content">
          <div class="skeleton-title" />
          <div class="skeleton-text" />
          <div class="skeleton-text skeleton-text--short" />
        </div>
      </div>
    </div>
    
    <!-- Skeleton (list) -->
    <div v-else-if="variant === 'skeleton-list'" class="skeleton-list">
      <div v-for="i in count" :key="i" class="skeleton-list-item">
        <div class="skeleton-avatar" />
        <div class="skeleton-list-content">
          <div class="skeleton-title" />
          <div class="skeleton-text skeleton-text--short" />
        </div>
      </div>
    </div>
    
    <!-- Progress bar -->
    <div v-else-if="variant === 'progress'" class="progress-wrapper">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: `${progress}%` }" />
      </div>
      <p v-if="message" class="loading-message">{{ message }}</p>
    </div>
    
    <!-- Dots -->
    <div v-else-if="variant === 'dots'" class="dots-wrapper">
      <div class="dot" />
      <div class="dot" />
      <div class="dot" />
      <p v-if="message" class="loading-message">{{ message }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  variant?: 'spinner' | 'skeleton' | 'skeleton-list' | 'progress' | 'dots'
  message?: string
  fullscreen?: boolean
  count?: number
  columns?: 1 | 2 | 3 | 4
  progress?: number
}

withDefaults(defineProps<Props>(), {
  variant: 'spinner',
  fullscreen: false,
  count: 6,
  columns: 3,
  progress: 0,
})
</script>

<style scoped>
.loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  min-height: 200px;
}

.loading-state--fullscreen {
  position: fixed;
  inset: 0;
  background-color: rgba(255, 255, 255, 0.95);
  z-index: 9999;
  min-height: 100vh;
}

/* Spinner */
.spinner-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.spinner {
  width: 3rem;
  height: 3rem;
  border: 4px solid #e5e7eb;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-message {
  margin: 0;
  color: #6b7280;
  font-size: 0.875rem;
}

/* Skeleton Grid */
.skeleton-grid {
  display: grid;
  gap: 1.5rem;
  width: 100%;
}

.skeleton-grid--1 { grid-template-columns: 1fr; }
.skeleton-grid--2 { grid-template-columns: repeat(2, 1fr); }
.skeleton-grid--3 { grid-template-columns: repeat(3, 1fr); }
.skeleton-grid--4 { grid-template-columns: repeat(4, 1fr); }

@media (max-width: 1024px) {
  .skeleton-grid--3,
  .skeleton-grid--4 {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .skeleton-grid {
    grid-template-columns: 1fr !important;
  }
}

.skeleton-card {
  border-radius: 0.5rem;
  overflow: hidden;
  background: white;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
}

.skeleton-image {
  width: 100%;
  padding-bottom: 60%;
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
}

.skeleton-content {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.skeleton-title,
.skeleton-text {
  height: 1rem;
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
  border-radius: 0.25rem;
}

.skeleton-title {
  width: 70%;
  height: 1.25rem;
}

.skeleton-text--short {
  width: 50%;
}

/* Skeleton List */
.skeleton-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
}

.skeleton-list-item {
  display: flex;
  gap: 1rem;
  align-items: center;
  padding: 1rem;
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
}

.skeleton-avatar {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
  flex-shrink: 0;
}

.skeleton-list-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

@keyframes skeleton-loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* Progress Bar */
.progress-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 400px;
}

.progress-bar {
  width: 100%;
  height: 0.5rem;
  background-color: #e5e7eb;
  border-radius: 9999px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background-color: #3b82f6;
  transition: width 0.3s ease;
  border-radius: 9999px;
}

/* Dots */
.dots-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.dots-wrapper .dot {
  width: 0.75rem;
  height: 0.75rem;
  margin: 0 0.25rem;
  background-color: #3b82f6;
  border-radius: 50%;
  display: inline-block;
  animation: dot-pulse 1.4s infinite ease-in-out both;
}

.dots-wrapper .dot:nth-child(1) {
  animation-delay: -0.32s;
}

.dots-wrapper .dot:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes dot-pulse {
  0%, 80%, 100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}
</style>

