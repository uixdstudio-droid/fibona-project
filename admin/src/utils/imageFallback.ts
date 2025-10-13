export const FALLBACK_IMAGE = new globalThis.URL('../assets/image-placeholder.svg', import.meta.url).href

const shouldBypassRemoteAsset = (url?: string) => {
  if (!url) return true
  if (import.meta.env.DEV && url.includes('localhost:9000')) {
    return true
  }
  return false
}

export const useImageFallback = () => {
  const resolveImageSrc = (url?: string) => {
    return shouldBypassRemoteAsset(url) ? FALLBACK_IMAGE : url
  }

  const handleImageError = (event?: globalThis.Event | string | { target?: unknown }) => {
    // Handle Vuetify's v-img @error event (string or undefined)
    if (!event || typeof event === 'string') {
      return
    }

    // Handle native Event object
    const target = (event as globalThis.Event).target as globalThis.HTMLImageElement | undefined
    if (!target) {
      const maybeTarget = (event as { target?: unknown }).target as { src?: string } | undefined
      if (maybeTarget && maybeTarget.src !== FALLBACK_IMAGE) {
        maybeTarget.src = FALLBACK_IMAGE
      }
      return
    }

    if (target.src !== FALLBACK_IMAGE) {
      target.src = FALLBACK_IMAGE
    }
  }

  return {
    FALLBACK_IMAGE,
    resolveImageSrc,
    handleImageError,
  }
}
