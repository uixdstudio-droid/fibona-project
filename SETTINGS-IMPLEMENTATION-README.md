# Settings Implementation - Complete Guide

## Overview

This document provides a comprehensive guide to the Settings (Control Center) implementation in the Fibona CMS Admin panel. The implementation includes both backend and frontend components that work together to provide dynamic site configuration management.

## Architecture

### Backend Components

1. **Database Schema** (`backend/app/models.py`)
   - `SiteSettings` SQLModel with comprehensive configuration fields
   - Foreign key relationships to `Asset` and `User` models
   - Support for general, branding, contact, social, SEO, and feature toggle settings

2. **API Schemas** (`backend/app/schemas.py`)
   - `SiteSettingsRead` - Full admin access schema
   - `SiteSettingsUpdate` - Update payload schema
   - `SiteSettingsPublicRead` - Public read-only schema (excludes admin metadata)

3. **API Endpoints**
   - `GET /api/v1/admin/settings` - Admin read/update settings
   - `PUT /api/v1/admin/settings` - Admin update settings
   - `GET /api/v1/settings` - Public read-only settings

4. **Database Migration** (`backend/alembic/versions/`)
   - Creates `site_settings` table with all required fields
   - Includes foreign key constraints and default values

5. **Data Seeding** (`backend/seed_data.py`)
   - Automatically creates default settings on first run
   - Ensures settings always exist for the application

### Frontend Components

1. **Admin Panel** (`admin/src/`)
   - `pages/Settings.vue` - Full Control Center interface
   - `composables/useSettings.ts` - API integration
   - `validation/settingsSchema.ts` - Form validation
   - `types/api.ts` - TypeScript interfaces

2. **Public Website** (`Fibona-website/src/`)
   - `stores/settings.ts` - Pinia store with caching
   - `composables/useSeo.ts` - SEO meta tag management
   - `types/settings.ts` - TypeScript interfaces
   - Layout components updated to use dynamic settings

## Key Features

### Admin Panel Features

- **Tabbed Interface**: Organized into General, Branding, Contact, SEO Defaults, Integrations, and Features sections
- **Real-time Validation**: Client-side validation with Yup schemas
- **Unsaved Changes Warning**: Prevents accidental data loss
- **Last Saved Timestamp**: Shows when settings were last updated
- **Reset to Defaults**: One-click reset functionality
- **Toast Notifications**: User feedback for all actions
- **Admin-Only Access**: Restricted to users with ADMIN role

### Public Website Features

- **Dynamic Content**: Header, Footer, and meta tags update based on settings
- **Offline Resilience**: Graceful fallback to defaults when API unavailable
- **Caching**: localStorage caching with 5-minute TTL
- **SEO Management**: Dynamic meta tags based on settings
- **Locale Support**: RTL/LTR support with fallbacks

### Asset Picker Integration

- **Visual Asset Selection**: Replace manual ID inputs with visual pickers
- **Preview Thumbnails**: Show selected assets with file details
- **Multi-select Support**: Gallery management for Use Cases
- **Fallback Options**: Manual ID input still available
- **Type Filtering**: Filter assets by type (image, video, document)

## API Usage

### Admin Endpoints

```bash
# Get current settings
GET /api/v1/admin/settings
Authorization: Bearer <admin_token>

# Update settings
PUT /api/v1/admin/settings
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "site_name": "New Site Name",
  "primary_color": "#ff0000",
  "support_email": "new@example.com"
}
```

### Public Endpoint

```bash
# Get public settings (no auth required)
GET /api/v1/settings

# Response includes all public configuration
{
  "site_name": "Fibona CMS",
  "site_tagline": "Your Digital Solutions Partner",
  "primary_color": "#1976D2",
  "support_email": "support@fibona.com",
  // ... other public fields
}
```

## Frontend Integration

### Admin Panel

```typescript
import { useSettings } from '@/composables/useSettings'

const { data, loading, error, updateSettings } = useSettings()

// Update settings
await updateSettings({
  site_name: 'New Name',
  primary_color: '#ff0000'
})
```

### Public Website

```typescript
import { useSettingsStore } from '@/stores/settings'
import { useSeo } from '@/composables/useSeo'

// Initialize settings store
const settingsStore = useSettingsStore()
await settingsStore.initialize()

// Use in components
const siteName = computed(() => settingsStore.settings.site_name)

// Set SEO meta tags
const { setSeo } = useSeo()
setSeo({
  title: 'Page Title',
  description: 'Page Description'
})
```

## Validation Rules

### Backend Validation (Pydantic)

- **Colors**: Must be valid hex format (#RRGGBB)
- **Emails**: Must be valid email format
- **URLs**: Must start with http:// or https://
- **String Lengths**: Enforced based on database constraints

### Frontend Validation (Yup)

- **Optional Fields**: Empty strings are transformed to undefined
- **URL Fields**: Custom validation for optional URLs
- **Email Fields**: Proper email validation with empty string handling
- **Real-time Feedback**: Validation errors clear when fields become blank

## Caching Strategy

### Admin Panel
- No caching (always fresh data)
- Real-time updates

### Public Website
- **Memory Cache**: Settings stored in Pinia store
- **localStorage Cache**: 5-minute TTL with automatic refresh
- **Fallback Chain**: API → Cache → Defaults
- **Error Handling**: Graceful degradation on API failures

## Security Considerations

- **Admin Endpoints**: Require ADMIN role authentication
- **Public Endpoint**: Read-only, no sensitive data exposed
- **Input Validation**: Both client and server-side validation
- **XSS Prevention**: Proper escaping of user input
- **CSRF Protection**: JWT-based authentication

## Performance Optimizations

- **Lazy Loading**: Settings loaded only when needed
- **Caching**: Reduces API calls for public website
- **Validation Debouncing**: Prevents excessive validation calls
- **Optimistic Updates**: UI updates before API confirmation
- **Error Boundaries**: Graceful error handling

## Testing

### Manual Testing Checklist

- [ ] Admin can access Settings page
- [ ] Non-admin users see access denied
- [ ] All form fields validate correctly
- [ ] Settings save successfully
- [ ] Unsaved changes warning works
- [ ] Reset to defaults works
- [ ] Public website reflects changes
- [ ] Asset picker works in forms
- [ ] Offline fallback works
- [ ] Caching works correctly

### API Testing

```bash
# Test public endpoint
curl http://localhost:8000/api/v1/settings

# Test admin endpoint (with auth)
curl -H "Authorization: Bearer <token>" http://localhost:8000/api/v1/admin/settings
```

## Deployment Notes

1. **Database Migration**: Run `alembic upgrade head` to create settings table
2. **Default Settings**: Will be created automatically on first API call
3. **Environment Variables**: No additional configuration required
4. **Caching**: Consider CDN caching for public settings endpoint
5. **Monitoring**: Monitor API response times for settings endpoints

## Troubleshooting

### Common Issues

1. **Settings not updating**: Check admin role permissions
2. **Public site not reflecting changes**: Clear browser cache
3. **Validation errors**: Check field format requirements
4. **Asset picker not working**: Verify asset IDs exist
5. **Offline mode issues**: Check localStorage availability

### Debug Commands

```bash
# Check database
sqlite3 fibona_cms.db "SELECT * FROM site_settings;"

# Test API endpoints
curl -v http://localhost:8000/api/v1/settings

# Check admin panel
# Open browser dev tools and check network tab
```

## Recent Updates (PR 1 & PR 2)

### PR 1: Critical Integration Fixes
- ✅ Added newsletter translation keys (EN/FA)
- ✅ Moved CSS color variables from scoped to global context
- ✅ Added loading states to ServiceForm and UseCaseForm asset fetching
- ✅ Created comprehensive unit tests (24 tests) for settings schema validation
- ✅ Fixed gallery asset loading race conditions with request tracking

### PR 2: Settings Integration
- ✅ Integrated dynamic settings into Contact page (email, phone, address)
- ✅ Added testimonials section with `show_testimonials` toggle
- ✅ Implemented per-route SEO meta tags (Home, Contact, Services)
- ✅ Infrastructure ready for `enable_blog` toggle (awaiting blog routes)
- ✅ Documented `enable_comments` as future feature

### Feature Toggles Status
| Toggle | Status | Implementation | Notes |
|--------|--------|----------------|-------|
| `show_newsletter_cta` | ✅ **Functional** | Controls newsletter CTA section in Home.vue | Fully working |
| `show_client_logos` | ✅ **Functional** | Controls trust indicators section in Home.vue | Fully working |
| `show_testimonials` | ✅ **Functional** | Controls testimonials section in Home.vue | Fully working |
| `enable_blog` | ❌ **Non-Functional** | Admin UI exists, no runtime effect | Blog nav item commented out in Header.vue:184. Requires blog routes and pages to be built. |
| `enable_comments` | ❌ **Non-Functional** | Admin UI exists, no runtime effect | Only documented in code comments (Home.vue:439-441). Requires comment system implementation. |

### Per-Route SEO
Pages now set custom meta tags using `useSeo().setSeo()`:
```typescript
// Example from Contact.vue
onMounted(() => {
  setSeo({
    title: `${t('contact.title')} | ${settingsStore.settings.site_name}`,
    description: t('contact.subtitle'),
    type: 'website'
  })
})
```

Pages with per-route SEO (all update on locale change):
- ✅ Home.vue - Hero title + subtitle
- ✅ Contact.vue - Contact title + subtitle  
- ✅ Services.vue - Services title + subtitle
- ✅ About.vue - About hero title + subtitle
- ✅ Downloads.vue - Downloads title + subtitle
- ✅ Process.vue - Process hero title + subtitle
- ✅ ServiceDetail.vue - Dynamic per-service title, summary, og_image (updates on route/locale change)

## Future Enhancements

1. **Blog Feature**: Create blog routes, pages, and CMS integration to activate `enable_blog` toggle
2. **Comment System**: Implement comment infrastructure to activate `enable_comments` toggle
3. **Audit Logging**: Track who changed what settings (admin activity log)
4. **Environment Overrides**: Different settings per environment (staging vs production)
5. **Bulk Import/Export**: Settings backup and restore functionality
6. **Real-time Updates**: WebSocket updates for live setting changes
7. **Advanced Caching**: Redis-based caching for high traffic scenarios
8. **Image Optimization**: Dynamic CDN integration for asset delivery
9. **Settings Templates**: Pre-configured setting sets
10. **A/B Testing**: Feature flag integration
11. **Analytics Integration**: Track settings usage

## Support

For issues or questions regarding the Settings implementation:

1. Check this documentation first
2. Review the API contract in `docs/api-contract.md`
3. Check the admin panel implementation in `admin/src/pages/Settings.vue`
4. Review the public website integration in `Fibona-website/src/`

The implementation is designed to be robust, user-friendly, and maintainable. All components include proper error handling and fallback mechanisms to ensure the application continues to function even if the settings API is unavailable.
