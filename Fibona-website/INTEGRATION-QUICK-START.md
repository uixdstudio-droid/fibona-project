# CMS Integration Quick Start Guide

Quick reference for using the CMS API integration layer in the Fibona website.

---

## 🚀 Quick Start

### 1. Fetch Services

```typescript
import { useCMSServices } from '@/composables/useCMSServices'

const { services, loading, error, fetchServices } = useCMSServices()

// Fetch on mount
onMounted(() => fetchServices())
```

### 2. Display Responsive Images

```vue
<ResponsiveImage
  :asset="service.hero_asset"
  :alt="service.title"
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

### 3. Show Loading State

```vue
<LoadingState v-if="loading" variant="skeleton" :columns="3" />
```

### 4. Handle Errors

```vue
<ErrorState
  v-if="error"
  :message="error"
  show-retry
  @retry="fetchServices"
/>
```

---

## 📚 Available Composables

### useCMSServices()
Fetch and manage services from CMS.

```typescript
const {
  services,           // ref<Service[]>
  loading,            // ref<boolean>
  error,              // ref<string | null>
  fetchServices,      // (params?) => Promise<void>
  fetchServiceBySlug, // (slug: string) => Promise<Service | null>
  clearCache,         // () => void
} = useCMSServices()
```

### useCMSContent<T>()
Generic content fetcher for any endpoint.

```typescript
const { data, loading, error, refetch } = useCMSContent<Service>({
  endpoint: '/services/my-service',
  immediate: true,
})
```

### useCMSAssets()
Image utilities for responsive images.

```typescript
const {
  getAssetUrl,
  getResponsiveImageProps,
  getBlurDataUrl,
} = useCMSAssets()
```

---

## 🎨 Available Components

### `<ResponsiveImage>`
Optimized image component with blur placeholder and error handling.

**Props:**
- `asset` - Asset object from API
- `alt` - Alt text
- `sizes` - Responsive sizes attribute
- `loading` - 'lazy' | 'eager' (default: 'lazy')
- `object-fit` - CSS object-fit value (default: 'cover')

### `<LoadingState>`
Loading indicators with multiple variants.

**Variants:**
- `spinner` - Spinning circle
- `skeleton` - Grid of cards
- `skeleton-list` - List items
- `progress` - Progress bar
- `dots` - Animated dots

### `<ErrorState>`
Error display with retry functionality.

**Props:**
- `variant` - 'error' | 'warning' | 'offline'
- `message` - Error message
- `show-retry` - Show retry button
- `@retry` - Retry callback

---

## ⚙️ Configuration

### Environment Variables

Create `.env.development` or `.env.production`:

```bash
# API URL
VITE_API_URL=http://localhost:8000/api/v1

# Cache TTL (milliseconds)
VITE_CACHE_TTL=300000

# Debug logging
VITE_DEBUG=true

# Enable static fallback
VITE_ENABLE_STATIC_FALLBACK=true
```

### API Config

Located in `src/config/api.ts`:

```typescript
import { apiConfig } from '@/config/api'

console.log(apiConfig.baseURL)      // API base URL
console.log(apiConfig.cacheTTL)     // Cache TTL
console.log(apiConfig.debug)        // Debug mode
```

---

## 🔧 Common Patterns

### Pattern 1: List Page with Loading

```vue
<script setup lang="ts">
import { onMounted } from 'vue'
import { useCMSServices } from '@/composables/useCMSServices'
import LoadingState from '@/components/cms/LoadingState.vue'
import ErrorState from '@/components/cms/ErrorState.vue'

const { services, loading, error, fetchServices } = useCMSServices()

onMounted(() => fetchServices())
</script>

<template>
  <div>
    <LoadingState v-if="loading" variant="skeleton" :columns="3" />
    <ErrorState v-else-if="error" :message="error" show-retry @retry="fetchServices" />
    <div v-else class="grid grid-cols-3 gap-6">
      <div v-for="service in services" :key="service.id">
        <!-- Service card -->
      </div>
    </div>
  </div>
</template>
```

### Pattern 2: Detail Page with Single Item

```vue
<script setup lang="ts">
import { useCMSContent } from '@/composables/useCMSContent'
import { useRoute } from 'vue-router'
import type { Service } from '@/types/cms'

const route = useRoute()
const slug = route.params.slug as string

const { data: service, loading, error } = useCMSContent<Service>({
  endpoint: `/services/${slug}`,
  immediate: true,
})
</script>

<template>
  <div>
    <LoadingState v-if="loading" variant="spinner" />
    <ErrorState v-else-if="error" :message="error" show-home />
    <article v-else-if="service">
      <h1>{{ service.title }}</h1>
      <ResponsiveImage :asset="service.hero_asset" :alt="service.title" />
      <div v-html="service.body_rich" />
    </article>
  </div>
</template>
```

### Pattern 3: Conditional Loading with Static Fallback

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { useCMSServices } from '@/composables/useCMSServices'
import { useI18n } from 'vue-i18n'

const { tm } = useI18n()
const { services, loading, fetchServices } = useCMSServices()

// Try API first, fall back to static
const displayServices = computed(() => {
  return services.value.length > 0
    ? services.value
    : tm('home.services.items')
})

onMounted(() => fetchServices())
</script>
```

---

## 🐛 Debugging

### Enable Debug Mode

```bash
# .env.development
VITE_DEBUG=true
```

**Console output:**
```
[API Config] { baseURL: "...", cacheTTL: 300000, ... }
[API Request] GET /services { params: { locale: "en" } }
[Cache MISS] /services?locale=en
[API Response] GET /services { status: 200, data: [...] }
[Cache SET] /services?locale=en (TTL: 300000ms)
[Cache HIT] /services?locale=en
```

### Check Cache

```typescript
import { cache } from '@/utils/cache'

// Get cache stats
console.log(cache.getStats())
// { memorySize: 5, keys: ['/services?locale=en', ...] }

// Clear cache
cache.clear()
```

### View API Errors

```typescript
const { error } = useCMSServices()

watchEffect(() => {
  if (error.value) {
    console.error('CMS Error:', error.value)
  }
})
```

---

## 📖 Full Documentation

- **Investigation Report:** `docs/CMS-WEB-INTEGRATION-INVESTIGATION.md`
- **Phase 1 Completion:** `docs/PHASE-1-COMPLETION.md`
- **API Contract:** `docs/api-contract.md`
- **Backend README:** `backend/README.md`
- **Admin README:** `admin/README.md`

---

## 🆘 Troubleshooting

### API requests fail with CORS error
**Solution:** Check backend `FRONTEND_ORIGIN` includes frontend URL

### Cache not working
**Solution:** Enable debug mode and check console logs

### Images not loading
**Solution:** Verify MinIO is running (`http://localhost:9000`)

### Static fallback not working
**Solution:** Ensure `VITE_ENABLE_STATIC_FALLBACK=true`

---

**Questions?** See `docs/PHASE-1-COMPLETION.md` for detailed documentation.

