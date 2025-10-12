export const FALLBACK_IMAGE = new URL('../assets/image-placeholder.svg', import.meta.url).href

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

  const handleImageError = (event: Event | { target?: unknown }) => {
    const target = (event as Event).target as HTMLImageElement | undefined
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
