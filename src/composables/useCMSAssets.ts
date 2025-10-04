/**
 * useCMSAssets Composable
 * 
 * Vue 3 composable for working with CMS assets (images).
 * Provides utilities for responsive images, srcset generation, and blur placeholders.
 */

import type { Asset, UseCMSAssetsReturn, ResponsiveImageProps } from '@/types/cms'

export function useCMSAssets(): UseCMSAssetsReturn {
  /**
   * Get asset URL (original or specific variant)
   */
  const getAssetUrl = (asset: Asset, variant?: string): string => {
    if (!asset) return ''
    
    // Return specific variant if requested and available
    if (variant && asset.variants && asset.variants[variant]) {
      return asset.variants[variant].url
    }
    
    // Return original URL
    return asset.cdn_url
  }

  /**
   * Get blur data URL for lazy loading placeholder
   */
  const getBlurDataUrl = (asset: Asset): string | undefined => {
    return asset?.blur_data_url
  }

  /**
   * Generate srcset string for responsive images
   */
  const generateSrcSet = (asset: Asset): string => {
    if (!asset?.variants) return asset?.cdn_url || ''
    
    const srcsetParts: string[] = []
    
    // Add variants to srcset
    Object.entries(asset.variants).forEach(([key, variant]) => {
      if (variant && variant.url && variant.width) {
        srcsetParts.push(`${variant.url} ${variant.width}w`)
      }
    })
    
    // Add original if no variants
    if (srcsetParts.length === 0 && asset.cdn_url) {
      return asset.cdn_url
    }
    
    return srcsetParts.join(', ')
  }

  /**
   * Generate responsive image props for <img> or <source> elements
   */
  const getResponsiveImageProps = (asset: Asset, alt?: string): ResponsiveImageProps => {
    if (!asset) {
      return {
        src: '',
        srcset: '',
        sizes: '',
        alt: alt || '',
      }
    }

    // Get best quality variant or original for src
    const src = asset.variants?.['1600w']?.url || 
                 asset.variants?.['960w']?.url || 
                 asset.cdn_url

    // Generate srcset from all variants
    const srcset = generateSrcSet(asset)

    // Default sizes attribute for responsive behavior
    // Assumes: mobile full width, tablet/desktop 50% width
    const sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 800px'

    return {
      src,
      srcset,
      sizes,
      alt: alt || asset.filename || '',
      blurDataUrl: asset.blur_data_url,
      width: asset.width,
      height: asset.height,
    }
  }

  /**
   * Get optimal variant for a given viewport width
   */
  const getOptimalVariant = (asset: Asset, viewportWidth: number): string => {
    if (!asset?.variants) return asset?.cdn_url || ''

    // Find the smallest variant that's larger than the viewport
    const variantKeys = Object.keys(asset.variants).sort((a, b) => {
      const widthA = parseInt(a.replace('w', ''))
      const widthB = parseInt(b.replace('w', ''))
      return widthA - widthB
    })

    for (const key of variantKeys) {
      const variant = asset.variants[key]
      if (variant && variant.width >= viewportWidth) {
        return variant.url
      }
    }

    // If no variant is large enough, use the largest
    const largestKey = variantKeys[variantKeys.length - 1]
    return asset.variants[largestKey]?.url || asset.cdn_url
  }

  /**
   * Format file size for display
   */
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  /**
   * Get aspect ratio for an asset
   */
  const getAspectRatio = (asset: Asset): number | null => {
    if (!asset?.width || !asset?.height) return null
    return asset.width / asset.height
  }

  /**
   * Get padding-bottom percentage for aspect ratio boxes
   */
  const getAspectRatioPadding = (asset: Asset): string => {
    const ratio = getAspectRatio(asset)
    if (!ratio) return '56.25%' // Default to 16:9
    return `${(1 / ratio) * 100}%`
  }

  return {
    // Core methods (required by type)
    getAssetUrl,
    getResponsiveImageProps,
    getBlurDataUrl,
    
    // Additional utilities
    generateSrcSet,
    getOptimalVariant,
    formatFileSize,
    getAspectRatio,
    getAspectRatioPadding,
  }
}

export type { UseCMSAssetsReturn }

