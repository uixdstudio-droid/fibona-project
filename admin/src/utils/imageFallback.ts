export const FALLBACK_IMAGE = new URL('../assets/image-placeholder.svg', import.meta.url).href

export const useImageFallback = () => {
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
    handleImageError,
  }
}
