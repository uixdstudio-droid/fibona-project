# Fibona CMS API Contract

## Overview

This document provides a comprehensive API contract for frontend consumption of the Fibona Headless CMS backend. It focuses on preventing image-related crashes, ensuring SEO/i18n parity, and providing clear error handling patterns.

## Base URL

- **Development**: `http://localhost:8000`
- **Production**: `https://api.fibona.com`

## Content Types

- **Services**: `application/json`
- **Use Cases**: `application/json`
- **Assets**: `application/json` (metadata), `image/*` (binary)
- **Search**: `application/json`

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <access_token>
```

### Token Endpoints

#### Login
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "token_type": "bearer"
}
```

#### Refresh Token
```http
POST /api/v1/auth/refresh
Content-Type: application/json

{
  "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

## Error Contract

All errors follow a consistent format to prevent frontend crashes:

### Error Response Format
```json
{
  "error": {
    "code": 400,
    "message": "Human-readable error message",
    "details": {
      "field": "specific_field_name",
      "reason": "Detailed error reason",
      "suggestion": "How to fix the error"
    }
  }
}
```

### Common Error Examples

#### 404 Not Found
```json
{
  "error": {
    "code": 404,
    "message": "Service not found",
    "details": {
      "resource": "service",
      "identifier": "marine-services",
      "suggestion": "Check the slug or ensure the service is published"
    }
  }
}
```

#### 422 Validation Error
```json
{
  "error": {
    "code": 422,
    "message": "Validation failed",
    "details": {
      "field": "locale",
      "reason": "Invalid locale value",
      "suggestion": "Use 'fa' or 'en' as locale value"
    }
  }
}
```

#### 500 Internal Server Error
```json
{
  "error": {
    "code": 500,
    "message": "Internal server error",
    "details": {
      "request_id": "req_123456789",
      "suggestion": "Please try again later or contact support"
    }
  }
}
```

#### Image Processing Error
```json
{
  "error": {
    "code": 400,
    "message": "Image processing failed",
    "details": {
      "field": "file",
      "reason": "Unsupported image format",
      "suggestion": "Use JPEG, PNG, WebP, or AVIF format",
      "supported_formats": ["image/jpeg", "image/png", "image/webp", "image/avif"]
    }
  }
}
```

## Content Models

### Service (English Example)

```json
{
  "id": 1,
  "slug": "marine-services",
  "locale": "en",
  "title": "Marine Services",
  "summary": "Professional marine services with the highest international standards",
  "body_rich": "<h2>Professional Marine Services</h2><p>With over 20 years of experience in the marine industry, we provide comprehensive and specialized services.</p><h3>Our services include:</h3><ul><li>Ship repair and maintenance</li><li>Parts and equipment supply</li><li>Marine technical consulting</li><li>Safety and security services</li></ul>",
  "hero_asset_id": 1,
  "seo": {
    "title": "Professional Marine Services | Fibona",
    "description": "Professional marine services with the highest international standards",
    "canonical": "https://fibona.com/en/services/marine-services",
    "og": {
      "title": "Professional Marine Services",
      "description": "Professional marine services with the highest international standards",
      "image": "https://cdn.fibona.com/hero-marine-services.jpg"
    }
  },
  "status": "published",
  "publish_at": "2024-12-19T10:00:00Z",
  "created_at": "2024-12-19T09:00:00Z",
  "updated_at": "2024-12-19T10:00:00Z",
  "hero_asset": {
    "id": 1,
    "filename": "hero-marine-services.jpg",
    "mime_type": "image/jpeg",
    "size": 1024000,
    "width": 1920,
    "height": 1080,
    "variants": {
      "webp_320": {
        "url": "https://cdn.fibona.com/hero-marine-services-320.webp",
        "width": 320,
        "height": 180,
        "size": 50000
      },
      "webp_960": {
        "url": "https://cdn.fibona.com/hero-marine-services-960.webp",
        "width": 960,
        "height": 540,
        "size": 200000
      },
      "webp_1600": {
        "url": "https://cdn.fibona.com/hero-marine-services-1600.webp",
        "width": 1600,
        "height": 900,
        "size": 400000
      },
      "avif_320": {
        "url": "https://cdn.fibona.com/hero-marine-services-320.avif",
        "width": 320,
        "height": 180,
        "size": 40000
      },
      "avif_960": {
        "url": "https://cdn.fibona.com/hero-marine-services-960.avif",
        "width": 960,
        "height": 540,
        "size": 150000
      },
      "avif_1600": {
        "url": "https://cdn.fibona.com/hero-marine-services-1600.avif",
        "width": 1600,
        "height": 900,
        "size": 300000
      }
    },
    "checksum": "abc123def456",
    "cdn_url": "https://cdn.fibona.com/hero-marine-services.jpg",
    "blur_data_url": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=",
    "created_at": "2024-12-19T09:00:00Z"
  }
}
```

### Service (Persian Example)

```json
{
  "id": 2,
  "slug": "marine-services",
  "locale": "fa",
  "title": "خدمات دریایی",
  "summary": "ارائه خدمات تخصصی دریایی با بالاترین استانداردهای بین‌المللی",
  "body_rich": "<h2>خدمات دریایی تخصصی</h2><p>ما با بیش از 20 سال تجربه در صنعت دریایی، خدمات جامع و تخصصی ارائه می‌دهیم.</p><h3>خدمات ما شامل:</h3><ul><li>تعمیرات و نگهداری کشتی</li><li>تأمین قطعات و تجهیزات</li><li>مشاوره فنی دریایی</li><li>خدمات ایمنی و امنیت</li></ul>",
  "hero_asset_id": 1,
  "seo": {
    "title": "خدمات دریایی تخصصی | فیبونا",
    "description": "ارائه خدمات تخصصی دریایی با بالاترین استانداردهای بین‌المللی",
    "canonical": "https://fibona.com/fa/services/marine-services",
    "og": {
      "title": "خدمات دریایی تخصصی",
      "description": "ارائه خدمات تخصصی دریایی با بالاترین استانداردهای بین‌المللی",
      "image": "https://cdn.fibona.com/hero-marine-services.jpg"
    }
  },
  "status": "published",
  "publish_at": "2024-12-19T10:00:00Z",
  "created_at": "2024-12-19T09:00:00Z",
  "updated_at": "2024-12-19T10:00:00Z",
  "hero_asset": {
    "id": 1,
    "filename": "hero-marine-services.jpg",
    "mime_type": "image/jpeg",
    "size": 1024000,
    "width": 1920,
    "height": 1080,
    "variants": {
      "webp_320": {
        "url": "https://cdn.fibona.com/hero-marine-services-320.webp",
        "width": 320,
        "height": 180,
        "size": 50000
      },
      "webp_960": {
        "url": "https://cdn.fibona.com/hero-marine-services-960.webp",
        "width": 960,
        "height": 540,
        "size": 200000
      },
      "webp_1600": {
        "url": "https://cdn.fibona.com/hero-marine-services-1600.webp",
        "width": 1600,
        "height": 900,
        "size": 400000
      }
    },
    "checksum": "abc123def456",
    "cdn_url": "https://cdn.fibona.com/hero-marine-services.jpg",
    "blur_data_url": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=",
    "created_at": "2024-12-19T09:00:00Z"
  }
}
```

### UseCase (English Example)

```json
{
  "id": 1,
  "project": "port-optimization",
  "event": "tehran-2024",
  "slug": "port-optimization-tehran-2024",
  "locale": "en",
  "title": "Tehran Port Operations Optimization",
  "category": "Port Management",
  "metrics": [
    "30% reduction in unloading time",
    "25% increase in customer satisfaction",
    "40% cost savings"
  ],
  "body_rich": "<h2>Tehran Port Operations Optimization Project</h2><p>This project was implemented to improve efficiency and reduce waiting time at Tehran Port. Using advanced technologies and modern management methods, we achieved remarkable results.</p><h3>Achieved Results:</h3><ul><li>30% reduction in cargo unloading time</li><li>25% increase in customer satisfaction</li><li>40% savings in operational costs</li><li>50% improvement in planning accuracy</li></ul>",
  "gallery": [1, 2, 3],
  "seo": {
    "title": "Tehran Port Operations Optimization | Fibona",
    "description": "Successful port operations optimization project with 30% reduction in unloading time",
    "canonical": "https://fibona.com/en/use-cases/port-optimization/tehran-2024",
    "og": {
      "title": "Tehran Port Operations Optimization",
      "description": "Successful port operations optimization project with 30% reduction in unloading time",
      "image": "https://cdn.fibona.com/usecase-gallery-1.jpg"
    }
  },
  "status": "published",
  "publish_at": "2024-12-19T10:00:00Z",
  "created_at": "2024-12-19T09:00:00Z",
  "updated_at": "2024-12-19T10:00:00Z"
}
```

### UseCase (Persian Example)

```json
{
  "id": 2,
  "project": "port-optimization",
  "event": "tehran-2024",
  "slug": "port-optimization-tehran-2024",
  "locale": "fa",
  "title": "بهینه‌سازی عملیات بندری تهران",
  "category": "مدیریت بندر",
  "metrics": [
    "کاهش 30% زمان تخلیه",
    "افزایش 25% رضایت مشتریان",
    "صرفه‌جویی 40% در هزینه‌ها"
  ],
  "body_rich": "<h2>پروژه بهینه‌سازی عملیات بندری تهران</h2><p>این پروژه با هدف بهبود کارایی و کاهش زمان انتظار در بندر تهران اجرا شد. با استفاده از تکنولوژی‌های پیشرفته و روش‌های نوین مدیریت، موفق به دستیابی به نتایج چشمگیری شدیم.</p><h3>نتایج حاصل:</h3><ul><li>کاهش 30% زمان تخلیه کالا</li><li>افزایش 25% رضایت مشتریان</li><li>صرفه‌جویی 40% در هزینه‌های عملیاتی</li><li>بهبود 50% در دقت برنامه‌ریزی</li></ul>",
  "gallery": [1, 2, 3],
  "seo": {
    "title": "بهینه‌سازی عملیات بندری تهران | فیبونا",
    "description": "پروژه موفق بهینه‌سازی عملیات بندری با کاهش 30% زمان تخلیه",
    "canonical": "https://fibona.com/fa/use-cases/port-optimization/tehran-2024",
    "og": {
      "title": "بهینه‌سازی عملیات بندری تهران",
      "description": "پروژه موفق بهینه‌سازی عملیات بندری با کاهش 30% زمان تخلیه",
      "image": "https://cdn.fibona.com/usecase-gallery-1.jpg"
    }
  },
  "status": "published",
  "publish_at": "2024-12-19T10:00:00Z",
  "created_at": "2024-12-19T09:00:00Z",
  "updated_at": "2024-12-19T10:00:00Z"
}
```

### Asset (Complete Image Schema)

```json
{
  "id": 1,
  "filename": "hero-marine-services.jpg",
  "mime_type": "image/jpeg",
  "size": 1024000,
  "width": 1920,
  "height": 1080,
  "variants": {
    "webp_320": {
      "url": "https://cdn.fibona.com/hero-marine-services-320.webp",
      "width": 320,
      "height": 180,
      "size": 50000
    },
    "webp_960": {
      "url": "https://cdn.fibona.com/hero-marine-services-960.webp",
      "width": 960,
      "height": 540,
      "size": 200000
    },
    "webp_1600": {
      "url": "https://cdn.fibona.com/hero-marine-services-1600.webp",
      "width": 1600,
      "height": 900,
      "size": 400000
    },
    "avif_320": {
      "url": "https://cdn.fibona.com/hero-marine-services-320.avif",
      "width": 320,
      "height": 180,
      "size": 40000
    },
    "avif_960": {
      "url": "https://cdn.fibona.com/hero-marine-services-960.avif",
      "width": 960,
      "height": 540,
      "size": 150000
    },
    "avif_1600": {
      "url": "https://cdn.fibona.com/hero-marine-services-1600.avif",
      "width": 1600,
      "height": 900,
      "size": 300000
    }
  },
  "checksum": "abc123def456",
  "cdn_url": "https://cdn.fibona.com/hero-marine-services.jpg",
  "blur_data_url": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=",
  "created_at": "2024-12-19T09:00:00Z"
}
```

### Image Schema for Gallery Items

Each item in the `gallery` array follows the same Asset schema above. When fetching UseCase with gallery, each gallery item will be populated with the full Asset object.

### SEO Block Schema

All content models include a standardized SEO block:

```json
{
  "seo": {
    "title": "Page Title | Site Name",
    "description": "Meta description for search engines",
    "canonical": "https://fibona.com/en/path/to/page",
    "og": {
      "title": "Open Graph title",
      "description": "Open Graph description",
      "image": "https://cdn.fibona.com/og-image.jpg"
    }
  }
}
```

### i18n Locale Field

All content models include a `locale` field with values:
- `"fa"` - Persian (RTL)
- `"en"` - English (LTR)

## Public Endpoints

### Services

#### List Services
```http
GET /api/v1/services?locale=en&status=published&limit=10&offset=0
```

**Query Parameters:**
- `locale` (optional): Filter by locale (`fa` or `en`) - **MUST** return only that locale
- `status` (optional): Filter by status (default: `published`)
- `limit` (optional): Number of results (default: 10, max: 100)
- `offset` (optional): Number of results to skip (default: 0)

**Response Headers:**
```
Cache-Control: public, max-age=300, s-maxage=3600
Content-Type: application/json
```

**Response:**
```json
[
  {
    "id": 1,
    "slug": "marine-services",
    "locale": "en",
    "title": "Marine Services",
    "summary": "Professional marine services with the highest international standards",
    "status": "published",
    "publish_at": "2024-12-19T10:00:00Z",
    "created_at": "2024-12-19T09:00:00Z",
    "updated_at": "2024-12-19T10:00:00Z",
    "hero_asset": {
      "id": 1,
      "filename": "hero-marine-services.jpg",
      "width": 1920,
      "height": 1080,
      "variants": {
        "webp_320": {
          "url": "https://cdn.fibona.com/hero-marine-services-320.webp",
          "width": 320,
          "height": 180,
          "size": 50000
        },
        "webp_960": {
          "url": "https://cdn.fibona.com/hero-marine-services-960.webp",
          "width": 960,
          "height": 540,
          "size": 200000
        },
        "webp_1600": {
          "url": "https://cdn.fibona.com/hero-marine-services-1600.webp",
          "width": 1600,
          "height": 900,
          "size": 400000
        }
      },
      "cdn_url": "https://cdn.fibona.com/hero-marine-services.jpg",
      "blur_data_url": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD..."
    }
  }
]
```

#### Get Service by Slug
```http
GET /api/v1/services/{slug}
```

**Response Headers:**
```
Cache-Control: public, max-age=600, s-maxage=3600
Content-Type: application/json
```

**Response:** Full service object with complete hero_asset and SEO data (see Service model above)

### Use Cases

#### Get Use Case
```http
GET /api/v1/use-cases/{project}/{event}
```

**Response Headers:**
```
Cache-Control: public, max-age=600, s-maxage=3600
Content-Type: application/json
```

**Response:** Full use case object with populated gallery assets and SEO data (see UseCase model above)

### Assets

#### Get Asset
```http
GET /api/v1/assets/{id}
```

**Response Headers:**
```
Cache-Control: public, max-age=86400, s-maxage=31536000
Content-Type: application/json
```

**Response:** Full asset object with all variants and blur data URL (see Asset model above)

### Search

#### Search Content
```http
GET /api/v1/search?q=marine&locale=en&limit=10&offset=0
```

**Query Parameters:**
- `q` (required): Search query
- `locale` (optional): Filter by locale (`fa` or `en`) - **MUST** return only that locale
- `limit` (optional): Number of results (default: 10, max: 100)
- `offset` (optional): Number of results to skip (default: 0)

**Response Headers:**
```
Cache-Control: public, max-age=300, s-maxage=1800
Content-Type: application/json
```

**Response:**
```json
{
  "services": [
    {
      "id": 1,
      "slug": "marine-services",
      "locale": "en",
      "title": "Marine Services",
      "summary": "Professional marine services with the highest international standards",
      "status": "published",
      "hero_asset": {
        "id": 1,
        "width": 1920,
        "height": 1080,
        "variants": {
          "webp_320": {
            "url": "https://cdn.fibona.com/hero-marine-services-320.webp",
            "width": 320,
            "height": 180
          }
        },
        "cdn_url": "https://cdn.fibona.com/hero-marine-services.jpg",
        "blur_data_url": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD..."
      }
    }
  ],
  "use_cases": [
    {
      "id": 1,
      "project": "port-optimization",
      "event": "tehran-2024",
      "locale": "en",
      "title": "Tehran Port Operations Optimization",
      "status": "published",
      "gallery": [1, 2, 3]
    }
  ],
  "total": 2
}
```

### Settings

#### Get Site Settings
```http
GET /api/v1/settings
```

**Response Headers:**
```
Cache-Control: public, max-age=300, s-maxage=3600
Content-Type: application/json
```

**Response:**
```json
{
  "site_name": "Fibona CMS",
  "site_tagline": "Your Digital Solutions Partner",
  "default_locale": "en",
  "timezone": "UTC",
  "primary_color": "#1976D2",
  "secondary_color": "#424242",
  "dark_mode_default": false,
  "logo_asset_id": 1,
  "favicon_url": "https://cdn.fibona.com/favicon.ico",
  "company_name": "Fibona",
  "support_email": "support@fibona.com",
  "phone_number": "+1 (555) 123-4567",
  "office_address": "123 Business St, Tech City, TC 12345",
  "twitter_url": "https://twitter.com/fibona",
  "linkedin_url": "https://linkedin.com/company/fibona",
  "youtube_url": "https://youtube.com/@fibona",
  "instagram_url": "https://instagram.com/fibona",
  "default_seo_title": "Fibona - Digital Solutions Partner",
  "default_seo_description": "Leading provider of innovative digital solutions for businesses worldwide.",
  "open_graph_image_url": "https://cdn.fibona.com/og-image.jpg",
  "google_analytics_id": "GA-XXXXXXXXX",
  "google_tag_manager_id": "GTM-XXXXXXX",
  "facebook_pixel_id": "123456789012345",
  "show_newsletter_cta": true,
  "show_client_logos": true,
  "show_testimonials": true,
  "enable_blog": false,
  "enable_comments": false
}
```

**Notes:**
- This endpoint provides public site configuration that can be consumed by frontend applications
- All fields are optional and may be null if not configured
- The endpoint automatically creates default settings if none exist
- Sensitive admin metadata (id, updated_at, updated_by) is excluded from the response
- Frontend applications should cache this data with appropriate TTL (recommended: 5 minutes)

## Admin Endpoints

### Services

#### Create Service
```http
POST /api/v1/admin/services
Authorization: Bearer <token>
Content-Type: application/json

{
  "slug": "new-service",
  "locale": "en",
  "title": "New Service",
  "summary": "Service summary",
  "body_rich": "<h2>Service Content</h2><p>Content...</p>",
  "hero_asset_id": 1,
  "seo": {
    "title": "New Service | Fibona",
    "description": "Service description"
  }
}
```

#### List All Services
```http
GET /api/v1/admin/services?limit=10&offset=0
Authorization: Bearer <token>
```

#### Get Service
```http
GET /api/v1/admin/services/{id}
Authorization: Bearer <token>
```

#### Update Service
```http
PUT /api/v1/admin/services/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "summary": "Updated summary",
  "status": "published"
}
```

#### Delete Service
```http
DELETE /api/v1/admin/services/{id}
Authorization: Bearer <token>
```

### Assets

#### Upload Asset
```http
POST /api/v1/admin/assets
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <binary_image_data>
```

**Response:** Full asset object with generated variants

#### List Assets
```http
GET /api/v1/admin/assets?limit=10&offset=0
Authorization: Bearer <token>
```

#### Delete Asset
```http
DELETE /api/v1/admin/assets/{id}
Authorization: Bearer <token>
```

### Workflow

#### Publish Content
```http
POST /api/v1/admin/publish
Authorization: Bearer <token>
Content-Type: application/json

{
  "content_type": "service",
  "content_id": 1,
  "status": "published"
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Internal Server Error

## Caching Strategy

### Recommended Cache-Control Headers

#### Public Content Endpoints
- **Services List**: `Cache-Control: public, max-age=300, s-maxage=3600`
- **Service Detail**: `Cache-Control: public, max-age=600, s-maxage=3600`
- **Use Case Detail**: `Cache-Control: public, max-age=600, s-maxage=3600`
- **Asset Metadata**: `Cache-Control: public, max-age=86400, s-maxage=31536000`
- **Search Results**: `Cache-Control: public, max-age=300, s-maxage=1800`

#### Image Assets
- **Original Images**: `Cache-Control: public, max-age=31536000, immutable`
- **WebP/AVIF Variants**: `Cache-Control: public, max-age=31536000, immutable`

### Cache Invalidation
- Content changes trigger cache invalidation via webhook
- Asset updates invalidate all related content caches
- Manual cache purge available via admin API

## Rate Limiting

### Public Endpoints
- **General**: 100 requests per minute per IP
- **Search**: 50 requests per minute per IP
- **Asset Metadata**: 200 requests per minute per IP

### Admin Endpoints
- **Content Management**: 1000 requests per minute per user
- **Asset Upload**: 10 requests per minute per user
- **Bulk Operations**: 5 requests per minute per user

### Rate Limit Headers
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640995200
```

## CORS

The API supports CORS for the configured frontend origin:

```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

## Frontend Integration Examples

### Safe Image Handling

#### Responsive Image Component (Vue 3)
```vue
<template>
  <div v-if="!asset || !asset.variants" class="image-placeholder">
    Image not available
  </div>
  <picture v-else>
    <source 
      :srcset="asset.variants.avif_1600?.url" 
      media="(min-width: 1024px)" 
      type="image/avif" 
    />
    <source 
      :srcset="asset.variants.webp_1600?.url" 
      media="(min-width: 1024px)" 
      type="image/webp" 
    />
    <source 
      :srcset="asset.variants.avif_960?.url" 
      media="(min-width: 640px)" 
      type="image/avif" 
    />
    <source 
      :srcset="asset.variants.webp_960?.url" 
      media="(min-width: 640px)" 
      type="image/webp" 
    />
    <source 
      :srcset="asset.variants.avif_320?.url" 
      type="image/avif" 
    />
    <source 
      :srcset="asset.variants.webp_320?.url" 
      type="image/webp" 
    />
    <img
      :src="asset.cdn_url"
      :alt="alt"
      :width="asset.width"
      :height="asset.height"
      :class="className"
      loading="lazy"
      :style="imageStyle"
      @error="handleImageError"
    />
    <div 
      v-show="imageError" 
      class="image-fallback"
    >
      Image failed to load
    </div>
  </picture>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface Asset {
  id: number
  width: number
  height: number
  variants: {
    [key: string]: {
      url: string
      width: number
      height: number
      size: number
    }
  }
  cdn_url: string
  blur_data_url: string
}

interface Props {
  asset: Asset | null
  alt: string
  className?: string
}

const props = withDefaults(defineProps<Props>(), {
  className: ''
})

const imageError = ref(false)

const imageStyle = computed(() => ({
  backgroundImage: `url(${props.asset?.blur_data_url})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center'
}))

const handleImageError = () => {
  imageError.value = true
}
</script>
```

#### Gallery Component (Vue 3)
```vue
<template>
  <div v-if="!gallery || gallery.length === 0" class="no-images">
    No images available
  </div>
  <div v-else class="gallery">
    <ResponsiveImage
      v-for="(asset, index) in gallery"
      :key="asset.id || index"
      :asset="asset"
      :alt="`Gallery image ${index + 1}`"
      class="gallery-item"
    />
  </div>
</template>

<script setup lang="ts">
import ResponsiveImage from './ResponsiveImage.vue'

interface Asset {
  id: number
  width: number
  height: number
  variants: {
    [key: string]: {
      url: string
      width: number
      height: number
      size: number
    }
  }
  cdn_url: string
  blur_data_url: string
}

interface Props {
  gallery: Asset[]
}

defineProps<Props>()
</script>
```

### i18n-Aware Data Fetching

#### Vue 3 Composable for API Calls
```typescript
// composables/useApi.ts
import { ref, computed } from 'vue'

interface Service {
  id: number
  slug: string
  locale: 'fa' | 'en'
  title: string
  summary: string
  hero_asset: Asset | null
}

interface UseCase {
  id: number
  project: string
  event: string
  locale: 'fa' | 'en'
  title: string
  gallery: Asset[]
}

interface SearchResponse {
  services: Service[]
  use_cases: UseCase[]
  total: number
}

export function useApi() {
  const loading = ref(false)
  const error = ref<string | null>(null)

  const safeApiCall = async <T>(url: string, options: RequestInit = {}): Promise<T | null> => {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        }
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || `HTTP ${response.status}`)
      }

      return await response.json()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unknown error'
      console.error('API call failed:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    safeApiCall
  }
}

export function useServices() {
  const { loading, error, safeApiCall } = useApi()
  const services = ref<Service[]>([])

  const fetchServices = async (locale: 'fa' | 'en' = 'en') => {
    const result = await safeApiCall<Service[]>(
      `http://localhost:8000/api/v1/services?locale=${locale}&limit=6`
    )
    services.value = result || []
    return services.value
  }

  return {
    services: computed(() => services.value),
    loading,
    error,
    fetchServices
  }
}

export function useSearch() {
  const { loading, error, safeApiCall } = useApi()
  const searchResults = ref<SearchResponse>({ services: [], use_cases: [], total: 0 })

  const searchContent = async (query: string, locale: 'fa' | 'en' = 'en') => {
    const result = await safeApiCall<SearchResponse>(
      `http://localhost:8000/api/v1/search?q=${encodeURIComponent(query)}&locale=${locale}`
    )
    searchResults.value = result || { services: [], use_cases: [], total: 0 }
    return searchResults.value
  }

  return {
    searchResults: computed(() => searchResults.value),
    loading,
    error,
    searchContent
  }
}
```

#### Usage in Vue Components
```vue
<template>
  <div>
    <div v-if="loading" class="loading">Loading services...</div>
    <div v-else-if="error" class="error">Error: {{ error }}</div>
    <div v-else class="services">
      <div 
        v-for="service in services" 
        :key="service.id"
        class="service-card"
      >
        <h3>{{ service.title }}</h3>
        <p>{{ service.summary }}</p>
        <ResponsiveImage 
          v-if="service.hero_asset"
          :asset="service.hero_asset"
          :alt="service.title"
          class="service-image"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useServices } from '@/composables/useApi'
import ResponsiveImage from '@/components/ResponsiveImage.vue'

const { services, loading, error, fetchServices } = useServices()

onMounted(() => {
  fetchServices('en')
})
</script>
```

### SEO Integration

#### Vue 3 SEO Composable
```typescript
// composables/useSEO.ts
import { ref, watch } from 'vue'

interface SEO {
  title: string
  description: string
  canonical: string
  og: {
    title: string
    description: string
    image: string
  }
}

export function useSEO() {
  const seo = ref<SEO | null>(null)

  const updatePageMeta = (service: { seo?: SEO }) => {
    if (!service?.seo) return

    seo.value = service.seo
    const { title, description, canonical, og } = service.seo

    // Update document title
    document.title = title

    // Update meta description
    updateMetaTag('name', 'description', description)

    // Update canonical URL
    updateLinkTag('rel', 'canonical', canonical)

    // Update Open Graph tags
    if (og) {
      updateMetaTag('property', 'og:title', og.title)
      updateMetaTag('property', 'og:description', og.description)
      updateMetaTag('property', 'og:image', og.image)
    }
  }

  const updateMetaTag = (attribute: string, value: string, content: string) => {
    let meta = document.querySelector(`meta[${attribute}="${value}"]`)
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute(attribute, value)
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', content)
  }

  const updateLinkTag = (attribute: string, value: string, href: string) => {
    let link = document.querySelector(`link[${attribute}="${value}"]`)
    if (!link) {
      link = document.createElement('link')
      link.setAttribute(attribute, value)
      document.head.appendChild(link)
    }
    link.setAttribute('href', href)
  }

  return {
    seo: computed(() => seo.value),
    updatePageMeta
  }
}
```

#### Usage in Vue Components
```vue
<template>
  <div class="service-page">
    <h1>{{ service.title }}</h1>
    <div v-html="service.body_rich"></div>
    <ResponsiveImage 
      v-if="service.hero_asset"
      :asset="service.hero_asset"
      :alt="service.title"
      class="hero-image"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useSEO } from '@/composables/useSEO'
import { useServices } from '@/composables/useApi'

const { updatePageMeta } = useSEO()
const { fetchService } = useServices()

const service = ref(null)

onMounted(async () => {
  service.value = await fetchService('marine-services')
  if (service.value) {
    updatePageMeta(service.value)
  }
})

// Watch for service changes and update SEO
watch(service, (newService) => {
  if (newService) {
    updatePageMeta(newService)
  }
})
</script>
```

### Error Handling

#### Vue 3 Error Handling Composable
```typescript
// composables/useErrorHandler.ts
import { ref, computed } from 'vue'

export function useErrorHandler() {
  const errors = ref<Map<string, string>>(new Map())

  const setError = (key: string, message: string) => {
    errors.value.set(key, message)
  }

  const clearError = (key: string) => {
    errors.value.delete(key)
  }

  const clearAllErrors = () => {
    errors.value.clear()
  }

  const hasError = (key: string) => {
    return errors.value.has(key)
  }

  const getError = (key: string) => {
    return errors.value.get(key)
  }

  const hasAnyError = computed(() => errors.value.size > 0)

  return {
    errors: computed(() => Object.fromEntries(errors.value)),
    setError,
    clearError,
    clearAllErrors,
    hasError,
    getError,
    hasAnyError
  }
}
```

#### Admin Asset Upload Component
```vue
<template>
  <div class="asset-upload">
    <input 
      ref="fileInput"
      type="file" 
      accept="image/*"
      @change="handleFileSelect"
      class="file-input"
    />
    
    <div v-if="loading" class="loading">
      Uploading asset...
    </div>
    
    <div v-else-if="error" class="error">
      Upload failed: {{ error }}
    </div>
    
    <div v-else-if="asset" class="success">
      Asset uploaded successfully!
      <ResponsiveImage 
        :asset="asset"
        :alt="asset.filename"
        class="uploaded-image"
      />
    </div>
    
    <button 
      @click="uploadFile"
      :disabled="!selectedFile || loading"
      class="upload-btn"
    >
      Upload Asset
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useErrorHandler } from '@/composables/useErrorHandler'
import ResponsiveImage from '@/components/ResponsiveImage.vue'

const { setError, clearError, hasError, getError } = useErrorHandler()

const fileInput = ref<HTMLInputElement>()
const selectedFile = ref<File | null>(null)
const loading = ref(false)
const asset = ref(null)
const error = ref<string | null>(null)

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  selectedFile.value = target.files?.[0] || null
  clearError('upload')
}

const uploadFile = async () => {
  if (!selectedFile.value) return

  loading.value = true
  error.value = null
  clearError('upload')

  try {
    const formData = new FormData()
    formData.append('file', selectedFile.value)

    const response = await fetch('http://localhost:8000/api/v1/admin/assets', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.error?.message || 'Upload failed')
    }

    asset.value = await response.json()
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Upload failed'
    error.value = errorMessage
    setError('upload', errorMessage)
  } finally {
    loading.value = false
  }
}
</script>
```

#### Admin Service Creation Component
```vue
<template>
  <form @submit.prevent="createService" class="service-form">
    <div class="form-group">
      <label for="title">Title</label>
      <input 
        v-model="form.title"
        type="text" 
        id="title"
        required
        class="form-input"
        :class="{ 'error': hasError('title') }"
      />
      <div v-if="hasError('title')" class="error-message">
        {{ getError('title') }}
      </div>
    </div>

    <div class="form-group">
      <label for="locale">Locale</label>
      <select 
        v-model="form.locale"
        id="locale"
        required
        class="form-select"
      >
        <option value="en">English</option>
        <option value="fa">Persian</option>
      </select>
    </div>

    <div class="form-group">
      <label for="summary">Summary</label>
      <textarea 
        v-model="form.summary"
        id="summary"
        required
        class="form-textarea"
        :class="{ 'error': hasError('summary') }"
      ></textarea>
    </div>

    <div class="form-group">
      <label for="body_rich">Content</label>
      <textarea 
        v-model="form.body_rich"
        id="body_rich"
        required
        class="form-textarea"
        rows="10"
      ></textarea>
    </div>

    <button 
      type="submit" 
      :disabled="loading"
      class="submit-btn"
    >
      {{ loading ? 'Creating...' : 'Create Service' }}
    </button>

    <div v-if="hasAnyError" class="form-errors">
      <div v-for="(error, key) in errors" :key="key" class="error-item">
        {{ key }}: {{ error }}
      </div>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useErrorHandler } from '@/composables/useErrorHandler'

const { setError, clearError, hasError, getError, hasAnyError, errors } = useErrorHandler()

const loading = ref(false)
const form = reactive({
  title: '',
  locale: 'en' as 'fa' | 'en',
  summary: '',
  body_rich: '',
  slug: ''
})

const createService = async () => {
  loading.value = true
  clearError('form')

  try {
    // Generate slug from title
    form.slug = form.title.toLowerCase().replace(/\s+/g, '-')

    const response = await fetch('http://localhost:8000/api/v1/admin/services', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(form)
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.error?.message || 'Service creation failed')
    }

    const service = await response.json()
    console.log('Service created:', service)
    
    // Reset form
    Object.assign(form, {
      title: '',
      locale: 'en',
      summary: '',
      body_rich: '',
      slug: ''
    })
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Service creation failed'
    setError('form', errorMessage)
  } finally {
    loading.value = false
  }
}
</script>
```

## Vue 3 TypeScript SDK

### Complete Vue 3 Composable SDK
```typescript
// types/api.ts
export interface Asset {
  id: number
  filename: string
  mime_type: string
  size: number
  width: number
  height: number
  variants: {
    [key: string]: {
      url: string
      width: number
      height: number
      size: number
    }
  }
  checksum: string
  cdn_url: string
  blur_data_url: string
  created_at: string
}

export interface SEO {
  title: string
  description: string
  canonical: string
  og: {
    title: string
    description: string
    image: string
  }
}

export interface Service {
  id: number
  slug: string
  locale: 'fa' | 'en'
  title: string
  summary: string
  body_rich: string
  hero_asset_id: number | null
  seo: SEO
  status: 'draft' | 'review' | 'published'
  publish_at: string | null
  created_at: string
  updated_at: string
  hero_asset: Asset | null
}

export interface UseCase {
  id: number
  project: string
  event: string
  slug: string
  locale: 'fa' | 'en'
  title: string
  category: string
  metrics: string[]
  body_rich: string
  gallery: number[]
  seo: SEO
  status: 'draft' | 'review' | 'published'
  publish_at: string | null
  created_at: string
  updated_at: string
}

export interface SearchResponse {
  services: Service[]
  use_cases: UseCase[]
  total: number
}

// composables/useFibonaCMS.ts
import { ref, computed } from 'vue'
import type { Asset, Service, UseCase, SearchResponse } from '@/types/api'

export function useFibonaCMS(baseUrl: string, token?: string) {
  const loading = ref(false)
  const error = ref<string | null>(null)

  const safeRequest = async <T>(endpoint: string, options: RequestInit = {}): Promise<T | null> => {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(`${baseUrl}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
          ...options.headers
        }
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || `HTTP ${response.status}`)
      }

      return await response.json()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Request failed'
      console.error('API request failed:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    safeRequest
  }
}

export function useServices(baseUrl: string, token?: string) {
  const { loading, error, safeRequest } = useFibonaCMS(baseUrl, token)
  const services = ref<Service[]>([])

  const fetchServices = async (locale?: 'fa' | 'en') => {
    const params = new URLSearchParams()
    if (locale) params.append('locale', locale)
    
    const result = await safeRequest<Service[]>(`/api/v1/services?${params}`)
    services.value = result || []
    return services.value
  }

  const getService = async (slug: string) => {
    return await safeRequest<Service>(`/api/v1/services/${slug}`)
  }

  return {
    services: computed(() => services.value),
    loading,
    error,
    fetchServices,
    getService
  }
}

export function useUseCases(baseUrl: string, token?: string) {
  const { loading, error, safeRequest } = useFibonaCMS(baseUrl, token)

  const getUseCase = async (project: string, event: string) => {
    return await safeRequest<UseCase>(`/api/v1/use-cases/${project}/${event}`)
  }

  return {
    loading,
    error,
    getUseCase
  }
}

export function useAssets(baseUrl: string, token?: string) {
  const { loading, error, safeRequest } = useFibonaCMS(baseUrl, token)

  const getAsset = async (id: number) => {
    return await safeRequest<Asset>(`/api/v1/assets/${id}`)
  }

  const uploadAsset = async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)

    return await safeRequest<Asset>('/api/v1/admin/assets', {
      method: 'POST',
      body: formData
    })
  }

  return {
    loading,
    error,
    getAsset,
    uploadAsset
  }
}

export function useSearch(baseUrl: string, token?: string) {
  const { loading, error, safeRequest } = useFibonaCMS(baseUrl, token)
  const searchResults = ref<SearchResponse>({ services: [], use_cases: [], total: 0 })

  const search = async (query: string, locale?: 'fa' | 'en') => {
    const params = new URLSearchParams({ q: query })
    if (locale) params.append('locale', locale)
    
    const result = await safeRequest<SearchResponse>(`/api/v1/search?${params}`)
    searchResults.value = result || { services: [], use_cases: [], total: 0 }
    return searchResults.value
  }

  return {
    searchResults: computed(() => searchResults.value),
    loading,
    error,
    search
  }
}

// Usage in Vue components
// const { services, loading, error, fetchServices } = useServices('http://localhost:8000')
// const { searchResults, search } = useSearch('http://localhost:8000')
```

## Vue 3 Best Practices

### Image Optimization
1. **Always check for asset existence** before rendering with `v-if`
2. **Use blur placeholders** for better UX during loading
3. **Implement progressive enhancement** with WebP/AVIF fallbacks using `<picture>`
4. **Handle image load errors** gracefully with `@error` handlers
5. **Use appropriate image sizes** based on viewport with responsive variants

### i18n Implementation
1. **Always specify locale** in API calls using composables
2. **Handle RTL/LTR** layout differences with CSS and Vue directives
3. **Validate locale values** before API calls with TypeScript
4. **Cache content per locale** separately using reactive refs
5. **Use Vue i18n** for frontend translations alongside API data

### Error Prevention
1. **Implement safe API calls** with composables and fallbacks
2. **Validate response data** before using with TypeScript interfaces
3. **Handle network errors** gracefully with error composables
4. **Provide user feedback** for errors with reactive error states
5. **Log errors** for debugging with Vue devtools

### Performance
1. **Use appropriate cache headers** for different content types
2. **Implement lazy loading** for images with `loading="lazy"`
3. **Preload critical assets** with `<link rel="preload">`
4. **Use CDN URLs** for image delivery
5. **Minimize API calls** with smart caching and computed properties
6. **Use Vue's reactivity** efficiently with `computed()` and `watch()`
7. **Implement virtual scrolling** for large lists
8. **Use `v-memo`** for expensive template computations

### Vue 3 Specific Patterns
1. **Use Composition API** for better code organization
2. **Leverage TypeScript** for type safety throughout
3. **Implement proper component composition** with slots and props
4. **Use provide/inject** for dependency injection
5. **Implement proper lifecycle management** with `onMounted`, `onUnmounted`
6. **Use `nextTick`** for DOM updates when needed
7. **Implement proper state management** with Pinia for complex state
8. **Use `defineAsyncComponent`** for code splitting
