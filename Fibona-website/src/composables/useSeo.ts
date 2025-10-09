import { computed } from 'vue'
import { useSettingsStore } from '../stores/settings'

export interface SeoMeta {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: string
  siteName?: string
  locale?: string
}

export function useSeo() {
  const settingsStore = useSettingsStore()

  // Computed values from settings
  const siteName = computed(() => settingsStore.settings.site_name)
  const defaultTitle = computed(() => settingsStore.settings.default_seo_title || settingsStore.settings.site_name)
  const defaultDescription = computed(() => settingsStore.settings.default_seo_description || settingsStore.settings.site_tagline)
  const defaultImage = computed(() => settingsStore.settings.open_graph_image_url)
  const defaultLocale = computed(() => settingsStore.settings.default_locale)

  // Set page title
  const setTitle = (title?: string) => {
    const pageTitle = title || defaultTitle.value
    document.title = pageTitle
  }

  // Set meta tag
  const setMetaTag = (name: string, content: string) => {
    let meta = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = name
      document.head.appendChild(meta)
    }
    meta.content = content
  }

  // Set property tag (for Open Graph)
  const setPropertyTag = (property: string, content: string) => {
    let meta = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('property', property)
      document.head.appendChild(meta)
    }
    meta.content = content
  }

  // Set link tag
  const setLinkTag = (rel: string, href: string, type?: string) => {
    let link = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement
    if (!link) {
      link = document.createElement('link')
      link.rel = rel
      document.head.appendChild(link)
    }
    link.href = href
    if (type) {
      link.type = type
    }
  }

  // Main SEO setter
  const setSeo = (meta: SeoMeta = {}) => {
    const {
      title,
      description,
      image,
      url,
      type = 'website',
      siteName: customSiteName,
      locale
    } = meta

    // Set page title
    setTitle(title)

    // Basic meta tags
    setMetaTag('description', description || defaultDescription.value || '')
    setMetaTag('keywords', 'digital solutions, marketing, technology, business')
    setMetaTag('author', siteName.value || '')
    setMetaTag('robots', 'index, follow')

    // Open Graph tags
    setPropertyTag('og:title', title || defaultTitle.value || '')
    setPropertyTag('og:description', description || defaultDescription.value || '')
    setPropertyTag('og:type', type)
    setPropertyTag('og:site_name', customSiteName || siteName.value || '')
    setPropertyTag('og:locale', locale || defaultLocale.value || 'en')

    if (image || defaultImage.value) {
      setPropertyTag('og:image', image || defaultImage.value || '')
    }

    if (url) {
      setPropertyTag('og:url', url)
    }

    // Twitter Card tags
    setMetaTag('twitter:card', 'summary_large_image')
    setMetaTag('twitter:title', title || defaultTitle.value || '')
    setMetaTag('twitter:description', description || defaultDescription.value || '')

    if (image || defaultImage.value) {
      setMetaTag('twitter:image', image || defaultImage.value || '')
    }

    // Canonical URL
    if (url) {
      setLinkTag('canonical', url)
    }

    // Favicon
    if (settingsStore.settings.favicon_url) {
      setLinkTag('icon', settingsStore.settings.favicon_url, 'image/x-icon')
    }
  }

  // Clear all SEO tags (useful for cleanup)
  const clearSeo = () => {
    const metaTags = document.querySelectorAll('meta[name], meta[property]')
    metaTags.forEach(tag => {
      const name = tag.getAttribute('name') || tag.getAttribute('property')
      if (name && (
        name.startsWith('og:') ||
        name.startsWith('twitter:') ||
        ['description', 'keywords', 'author', 'robots'].includes(name)
      )) {
        tag.remove()
      }
    })
  }

  // Reset to defaults
  const resetToDefaults = () => {
    setSeo()
  }

  return {
    // Computed values
    siteName,
    defaultTitle,
    defaultDescription,
    defaultImage,
    defaultLocale,

    // Methods
    setSeo,
    setTitle,
    setMetaTag,
    setPropertyTag,
    setLinkTag,
    clearSeo,
    resetToDefaults,
  }
}
