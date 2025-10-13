/**
 * Slug validation utilities with detailed feedback
 */

export interface SlugValidationResult {
  isValid: boolean
  error?: string
  suggestions?: string[]
}

/**
 * Validates a slug and provides detailed feedback
 */
export function validateSlug(slug: string): SlugValidationResult {
  if (!slug) {
    return {
      isValid: false,
      error: 'Slug is required'
    }
  }

  // Check for common issues and provide specific feedback
  const issues: string[] = []
  const suggestions: string[] = []

  // Check for uppercase letters
  if (/[A-Z]/.test(slug)) {
    issues.push('contains uppercase letters')
    suggestions.push(slug.toLowerCase())
  }

  // Check for spaces
  if (/\s/.test(slug)) {
    issues.push('contains spaces')
    suggestions.push(slug.replace(/\s+/g, '-'))
  }

  // Check for special characters (except hyphens)
  if (/[^a-z0-9-]/.test(slug)) {
    issues.push('contains invalid characters')
    suggestions.push(slug.replace(/[^a-z0-9-]/g, ''))
  }

  // Check for leading/trailing hyphens
  if (slug.startsWith('-') || slug.endsWith('-')) {
    issues.push('starts or ends with a hyphen')
    suggestions.push(slug.replace(/^-+|-+$/g, ''))
  }

  // Check for consecutive hyphens
  if (/--/.test(slug)) {
    issues.push('contains consecutive hyphens')
    suggestions.push(slug.replace(/--+/g, '-'))
  }

  // If there are issues, provide detailed feedback
  if (issues.length > 0) {
    return {
      isValid: false,
      error: `Slug ${issues.join(', ')}. Use only lowercase letters, numbers, and hyphens.`,
      suggestions: suggestions.length > 0 ? [suggestions[0]] : []
    }
  }

  // Final regex check
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return {
      isValid: false,
      error: 'Invalid slug format. Use only lowercase letters, numbers, and hyphens.'
    }
  }

  // Check length
  if (slug.length < 3) {
    return {
      isValid: false,
      error: 'Slug must be at least 3 characters long'
    }
  }

  if (slug.length > 100) {
    return {
      isValid: false,
      error: 'Slug must be no more than 100 characters long'
    }
  }

  return {
    isValid: true
  }
}

/**
 * Generate a valid slug from a title or text
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, '') // Remove leading/trailing hyphens
    .substring(0, 100) // Limit length
}

/**
 * Get slug examples based on context
 */
export function getSlugExamples(context: 'service' | 'usecase' | 'general' = 'general'): string[] {
  const examples: Record<string, string[]> = {
    service: [
      'web-development',
      'mobile-app-design',
      'digital-marketing',
      'cloud-consulting',
      'ui-ux-design'
    ],
    usecase: [
      'ecommerce-platform',
      'mobile-app-development',
      'digital-transformation',
      'case-study-2024',
      'startup-website'
    ],
    general: [
      'my-project',
      'example-slug',
      'project-2024',
      'web-development',
      'digital-solution'
    ]
  }

  return examples[context] || examples.general
}

/**
 * Vuetify validation rule for slugs
 */
export function createSlugValidationRule(context: 'service' | 'usecase' | 'general' = 'general') {
  const examples = getSlugExamples(context).join('", "')

  return (value: string) => {
    const result = validateSlug(value)

    if (result.isValid) {
      return true
    }

    if (result.suggestions && result.suggestions.length > 0) {
      return `Try: "${result.suggestions[0]}"`
    }

    return `${result.error}. Examples: "${examples}"`
  }
}
