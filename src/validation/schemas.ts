/**
 * Validation Schemas for Frontend
 *
 * These schemas provide client-side validation for forms and API interactions.
 */

import type { AssetUpdate } from '../types/cms'

interface ValidationError extends Error {
  errors: Record<string, string>
}

// Asset Update Schema
export const assetUpdateSchema = {
  validate: async (data: AssetUpdate) => {
    const errors: Record<string, string> = {}

    if (data.alt_text && data.alt_text.length > 255) {
      errors.alt_text = 'Alt text must be less than 255 characters'
    }

    if (data.description && data.description.length > 1000) {
      errors.description = 'Description must be less than 1000 characters'
    }

    if (data.tags && data.tags.length > 10) {
      errors.tags = 'Maximum 10 tags allowed'
    }

    if (Object.keys(errors).length > 0) {
      const error: ValidationError = Object.assign(new Error('Validation failed'), { errors })
      throw error
    }

    return data
  }
}

// Generic validation helpers
export const validateRequired = (value: unknown, fieldName: string): string | true => {
  if (!value || (typeof value === 'string' && !value.trim())) {
    return `${fieldName} is required`
  }
  return true
}

export const validateEmail = (value: string): string | true => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(value)) {
    return 'Please enter a valid email address'
  }
  return true
}

export const validateUrl = (value: string): string | true => {
  try {
    new URL(value)
    return true
  } catch {
    return 'Please enter a valid URL'
  }
}

export const validateMinLength = (value: string, minLength: number, fieldName: string): string | true => {
  if (value.length < minLength) {
    return `${fieldName} must be at least ${minLength} characters long`
  }
  return true
}

export const validateMaxLength = (value: string, maxLength: number, fieldName: string): string | true => {
  if (value.length > maxLength) {
    return `${fieldName} must be less than ${maxLength} characters long`
  }
  return true
}
