import * as yup from 'yup'
import { Locale, Status } from '../types/api'

// ============================================================================
// Service Schemas
// ============================================================================

export const serviceCreateSchema = yup.object().shape({
  slug: yup
    .string()
    .required('Slug is required')
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must contain only lowercase letters, numbers, and hyphens. Examples: "my-service", "project-2024", "web-development"'),
  locale: yup
    .mixed<Locale>()
    .oneOf(Object.values(Locale), 'Invalid locale')
    .required('Locale is required'),
  title: yup.string().required('Title is required').min(3, 'Title must be at least 3 characters'),
  summary: yup
    .string()
    .required('Summary is required')
    .min(10, 'Summary must be at least 10 characters')
    .max(500, 'Summary must not exceed 500 characters'),
  body_rich: yup.string().required('Content is required'),
  hero_asset_id: yup.number().nullable().positive('Asset ID must be positive'),
  seo: yup.object().shape({
    title: yup.string().max(60, 'SEO title should not exceed 60 characters'),
    description: yup.string().max(160, 'SEO description should not exceed 160 characters'),
    canonical: yup.string().url('Must be a valid URL'),
    og_title: yup.string().max(60, 'OG title should not exceed 60 characters'),
    og_description: yup.string().max(160, 'OG description should not exceed 160 characters'),
    og_image: yup.string().url('Must be a valid URL'),
  }),
})

export const serviceUpdateSchema = yup.object().shape({
  slug: yup
    .string()
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must contain only lowercase letters, numbers, and hyphens. Examples: "my-service", "project-2024", "web-development"'),
  locale: yup.mixed<Locale>().oneOf(Object.values(Locale), 'Invalid locale'),
  title: yup.string().min(3, 'Title must be at least 3 characters'),
  summary: yup
    .string()
    .min(10, 'Summary must be at least 10 characters')
    .max(500, 'Summary must not exceed 500 characters'),
  body_rich: yup.string(),
  hero_asset_id: yup.number().nullable().positive('Asset ID must be positive'),
  status: yup.mixed<Status>().oneOf(Object.values(Status), 'Invalid status'),
  publish_at: yup.string().nullable(),
  seo: yup.object().shape({
    title: yup.string().max(60, 'SEO title should not exceed 60 characters'),
    description: yup.string().max(160, 'SEO description should not exceed 160 characters'),
    canonical: yup.string().url('Must be a valid URL'),
    og_title: yup.string().max(60, 'OG title should not exceed 60 characters'),
    og_description: yup.string().max(160, 'OG description should not exceed 160 characters'),
    og_image: yup.string().url('Must be a valid URL'),
  }),
})

// ============================================================================
// UseCase Schemas
// ============================================================================

export const useCaseCreateSchema = yup.object().shape({
  project: yup.string().required('Project name is required'),
  event: yup.string().required('Event name is required'),
  slug: yup
    .string()
    .required('Slug is required')
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must contain only lowercase letters, numbers, and hyphens. Examples: "my-service", "project-2024", "web-development"'),
  locale: yup
    .mixed<Locale>()
    .oneOf(Object.values(Locale), 'Invalid locale')
    .required('Locale is required'),
  title: yup.string().required('Title is required').min(3, 'Title must be at least 3 characters'),
  summary: yup
    .string()
    .required('Summary is required')
    .min(10, 'Summary must be at least 10 characters')
    .max(500, 'Summary must not exceed 500 characters'),
  category: yup.string().required('Category is required'),
  metrics: yup.array().of(yup.string().required()),
  body_rich: yup.string().required('Content is required'),
  gallery: yup.array().of(yup.number().required().positive()),
  seo: yup.object().shape({
    title: yup.string().max(60, 'SEO title should not exceed 60 characters'),
    description: yup.string().max(160, 'SEO description should not exceed 160 characters'),
    canonical: yup.string().url('Must be a valid URL'),
    og_title: yup.string().max(60, 'OG title should not exceed 60 characters'),
    og_description: yup.string().max(160, 'OG description should not exceed 160 characters'),
    og_image: yup.string().url('Must be a valid URL'),
  }),
})

export const useCaseUpdateSchema = yup.object().shape({
  project: yup.string(),
  event: yup.string(),
  slug: yup
    .string()
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must contain only lowercase letters, numbers, and hyphens. Examples: "my-service", "project-2024", "web-development"'),
  locale: yup.mixed<Locale>().oneOf(Object.values(Locale), 'Invalid locale'),
  title: yup.string().min(3, 'Title must be at least 3 characters'),
  summary: yup
    .string()
    .min(10, 'Summary must be at least 10 characters')
    .max(500, 'Summary must not exceed 500 characters'),
  category: yup.string(),
  metrics: yup.array().of(yup.string().required()),
  body_rich: yup.string(),
  gallery: yup.array().of(yup.number().required().positive()),
  status: yup.mixed<Status>().oneOf(Object.values(Status), 'Invalid status'),
  publish_at: yup.string().nullable(),
  seo: yup.object().shape({
    title: yup.string().max(60, 'SEO title should not exceed 60 characters'),
    description: yup.string().max(160, 'SEO description should not exceed 160 characters'),
    canonical: yup.string().url('Must be a valid URL'),
    og_title: yup.string().max(60, 'OG title should not exceed 60 characters'),
    og_description: yup.string().max(160, 'OG description should not exceed 160 characters'),
    og_image: yup.string().url('Must be a valid URL'),
  }),
})

// ============================================================================
// Asset Schemas
// ============================================================================

export const assetUpdateSchema = yup.object().shape({
  filename: yup.string(),
  alt_text: yup.string().max(255, 'Alt text should not exceed 255 characters'),
  description: yup.string().max(1000, 'Description should not exceed 1000 characters'),
  tags: yup.array().of(yup.string().required()),
})

// ============================================================================
// User Schemas
// ============================================================================

export const userCreateSchema = yup.object().shape({
  email: yup.string().required('Email is required').email('Must be a valid email'),
  password: yup.string().required('Password is required').min(8, 'Password must be at least 8 characters'),
  role: yup.string().required('Role is required').oneOf(['admin', 'editor', 'viewer'], 'Invalid role'),
})

export const userUpdateSchema = yup.object().shape({
  email: yup.string().email('Must be a valid email'),
  role: yup.string().oneOf(['admin', 'editor', 'viewer'], 'Invalid role'),
  first_name: yup.string().max(100, 'First name should not exceed 100 characters'),
  last_name: yup.string().max(100, 'Last name should not exceed 100 characters'),
  is_active: yup.boolean(),
})

export const passwordChangeSchema = yup.object().shape({
  password: yup.string().required('Password is required').min(8, 'Password must be at least 8 characters'),
})

