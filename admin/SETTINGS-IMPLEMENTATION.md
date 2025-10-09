# Settings Page Implementation

## Overview

The Settings page has been successfully transformed from a placeholder into a fully functional "Control Center" for managing global CMS configuration. This implementation allows administrators (role = ADMIN) to configure site identity, branding, contact information, SEO defaults, integrations, and feature toggles.

---

## 📋 Implementation Summary

### ✅ Backend Implementation

#### 1. **Database Schema** (`backend/app/models.py`)
- Added `SiteSettings` SQLModel with comprehensive fields:
  - **General Settings**: site_name, site_tagline, default_locale, timezone
  - **Branding**: primary_color, secondary_color, dark_mode_default, logo_asset_id, favicon_url
  - **Contact Information**: company_name, support_email, phone_number, office_address
  - **Social Links**: twitter_url, linkedin_url, youtube_url, instagram_url
  - **SEO Defaults**: default_seo_title, default_seo_description, open_graph_image_url
  - **Integrations**: google_analytics_id, google_tag_manager_id, facebook_pixel_id
  - **Feature Toggles**: show_newsletter_cta, show_client_logos, show_testimonials, enable_blog, enable_comments
  - **Metadata**: updated_at, updated_by (tracks last admin who made changes)

#### 2. **Pydantic Schemas** (`backend/app/schemas.py`)
- `SiteSettingsRead`: Response schema with all fields
- `SiteSettingsUpdate`: Update schema with all fields optional
- **Built-in validation**:
  - Hex color format (#RRGGBB) for primary_color and secondary_color
  - Email format for support_email
  - URL format (http:// or https://) for all URL fields
  - Length constraints for all string fields

#### 3. **Database Migration** (`backend/alembic/versions/aaa8235653a0_add_site_settings_table.py`)
- Alembic migration to create the `site_settings` table
- Foreign key relationships to `asset` and `user` tables
- Server defaults for all required fields

#### 4. **Seed Data** (`backend/seed_data.py`)
- Added `create_default_settings()` function
- Creates sensible default settings on first run
- Ensures a single-row settings record exists

#### 5. **API Endpoints** (`backend/app/routers/admin.py`)
- **GET `/api/v1/admin/settings`**: Retrieve current settings (admin only)
  - Auto-creates default settings if none exist
- **PUT `/api/v1/admin/settings`**: Update settings (admin only)
  - Partial update support (only provided fields are updated)
  - Automatically tracks `updated_at` and `updated_by`

---

### ✅ Frontend Implementation

#### 1. **TypeScript Types** (`admin/src/types/api.ts`)
- `SiteSettings`: Full settings interface matching backend
- `SiteSettingsUpdate`: Partial update interface
- All fields properly typed with TypeScript

#### 2. **Composable** (`admin/src/composables/useSettings.ts`)
- `fetchSettings()`: Load current settings
- `updateSettings(payload)`: Update settings
- Reactive state: `data`, `loading`, `error`
- Proper error handling and type safety

#### 3. **Validation Schema** (`admin/src/validation/settingsSchema.ts`)
- Comprehensive Yup validation schema mirroring backend constraints
- Hex color validation
- URL validation (http:// or https://)
- Email validation
- Length constraints (max characters)
- Custom error messages for better UX

#### 4. **Settings Page** (`admin/src/pages/Settings.vue`)
A production-ready page with:

##### **UI Structure**
- **Header**: Page title, last saved indicator, Reset and Save buttons
- **Tabs**: 6 organized sections (General, Branding, Contact, SEO Defaults, Integrations, Features)
- **Access Control**: Only admins can view/edit; non-admins see a warning message

##### **Features**
- ✅ **Loading State**: Skeleton loader while fetching settings
- ✅ **Error Handling**: Alert displays if settings fail to load
- ✅ **Unsaved Changes Detection**: Tracks form modifications
- ✅ **Unsaved Changes Warning**: Alerts on route navigation and browser close
- ✅ **Real-time Validation**: Inline error messages as user types
- ✅ **Color Pickers**: Native HTML5 color inputs for primary/secondary colors
- ✅ **Character Counters**: Shows remaining characters for text fields
- ✅ **Hints**: Helpful hints for each field
- ✅ **Toast Notifications**: Success/error feedback on save
- ✅ **Reset to Last Saved**: Discard changes and restore original values
- ✅ **Last Saved Timestamp**: Shows when settings were last updated
- ✅ **Asset Browser Link**: Quick link to Assets page for logo selection

##### **Form Fields by Tab**

**General Tab**
- Site Name (required, 1-100 chars)
- Site Tagline (optional, max 200 chars)
- Default Locale (dropdown: English or Persian)
- Timezone (dropdown: UTC, America/*, Europe/*, Asia/*)

**Branding Tab**
- Primary Color (hex color picker)
- Secondary Color (hex color picker)
- Dark Mode Default (switch)
- Logo Asset ID (number input with link to Assets page)
- Favicon URL (URL input)

**Contact Tab**
- Company Name
- Support Email
- Phone Number
- Office Address (textarea)
- Twitter URL (with icon)
- LinkedIn URL (with icon)
- YouTube URL (with icon)
- Instagram URL (with icon)

**SEO Defaults Tab**
- Default SEO Title (max 60 chars)
- Default SEO Description (max 160 chars, textarea)
- Open Graph Image URL

**Integrations Tab**
- Google Analytics ID (with icon)
- Google Tag Manager ID (with icon)
- Facebook Pixel ID (with icon)

**Features Tab**
- Show Newsletter CTA (switch)
- Show Client Logos (switch)
- Show Testimonials (switch)
- Enable Blog (switch)
- Enable Comments (switch)

---

## 🧪 Testing Results

### Backend Tests
✅ **GET `/api/v1/admin/settings`**: Successfully retrieves settings  
✅ **PUT `/api/v1/admin/settings`**: Successfully updates settings  
✅ **Admin Authorization**: Endpoint requires admin role  
✅ **Partial Updates**: Only provided fields are updated  
✅ **Metadata Tracking**: `updated_at` and `updated_by` correctly set  

### Frontend Tests
✅ **Type Check**: `pnpm type-check` passes (0 errors)  
✅ **Linting**: `pnpm lint` passes (0 warnings)  
✅ **Validation**: Yup schema correctly validates all fields  
✅ **Unsaved Changes**: Route guard and browser close warning work  

---

## 📊 Database Schema

```sql
CREATE TABLE site_settings (
  id INTEGER PRIMARY KEY,
  -- General
  site_name VARCHAR NOT NULL DEFAULT 'Fibona CMS',
  site_tagline VARCHAR,
  default_locale VARCHAR NOT NULL DEFAULT 'en',
  timezone VARCHAR NOT NULL DEFAULT 'UTC',
  -- Branding
  primary_color VARCHAR NOT NULL DEFAULT '#1976D2',
  secondary_color VARCHAR NOT NULL DEFAULT '#424242',
  dark_mode_default BOOLEAN NOT NULL DEFAULT 0,
  logo_asset_id INTEGER REFERENCES asset(id),
  favicon_url VARCHAR,
  -- Contact
  company_name VARCHAR,
  support_email VARCHAR,
  phone_number VARCHAR,
  office_address VARCHAR,
  -- Social
  twitter_url VARCHAR,
  linkedin_url VARCHAR,
  youtube_url VARCHAR,
  instagram_url VARCHAR,
  -- SEO
  default_seo_title VARCHAR,
  default_seo_description VARCHAR,
  open_graph_image_url VARCHAR,
  -- Integrations
  google_analytics_id VARCHAR,
  google_tag_manager_id VARCHAR,
  facebook_pixel_id VARCHAR,
  -- Features
  show_newsletter_cta BOOLEAN NOT NULL DEFAULT 1,
  show_client_logos BOOLEAN NOT NULL DEFAULT 1,
  show_testimonials BOOLEAN NOT NULL DEFAULT 1,
  enable_blog BOOLEAN NOT NULL DEFAULT 0,
  enable_comments BOOLEAN NOT NULL DEFAULT 0,
  -- Metadata
  updated_at DATETIME NOT NULL,
  updated_by INTEGER REFERENCES user(id)
);
```

**Storage Strategy**: Single-row table (only ID=1 exists)

---

## 🔐 Security & Validation

### Backend Validation (Pydantic)
- Hex color regex: `^#[0-9A-Fa-f]{6}$`
- Email regex: `^[^@]+@[^@]+\.[^@]+$`
- URL regex: `^https?://.+`
- String length constraints

### Frontend Validation (Yup)
- Same validation rules as backend
- Real-time feedback with inline error messages
- Custom error messages for better UX

### Access Control
- **Backend**: `require_role(UserRole.ADMIN)` dependency on both endpoints
- **Frontend**: Role check before rendering form; non-admins see warning message

---

## 🚀 Usage

### For Administrators

1. **Navigate to Settings**:
   - Go to `http://localhost:3001/panel/settings`

2. **Edit Settings**:
   - Switch between tabs to configure different sections
   - Use color pickers for branding
   - Toggle feature switches
   - Fill in contact and integration details

3. **Save Changes**:
   - Click "Save Changes" button (top right)
   - Wait for success toast notification
   - "Last saved" timestamp updates

4. **Reset Changes**:
   - Click "Reset" to discard unsaved changes

### For Operations Team

**To manually update settings via CLI**:
```python
from sqlmodel import Session, select
from app.database import engine
from app.models import SiteSettings

with Session(engine) as db:
    settings = db.exec(select(SiteSettings)).first()
    settings.site_name = "New Name"
    db.add(settings)
    db.commit()
```

**To seed/recreate default settings**:
```bash
cd backend
python seed_data.py
```

---

## 🎯 Future Enhancements (Not in Current Scope)

1. **Logo Upload Integration**:
   - Asset picker dialog to select logo directly from Assets page
   - Thumbnail preview of selected logo

2. **Per-Locale Overrides**:
   - Allow different settings per locale (e.g., different site name for FA vs EN)

3. **Audit Log**:
   - Track full history of who changed what settings and when
   - Revert to previous settings

4. **Environment-Specific Overrides**:
   - Allow feature flags to be overridden by environment variables
   - Useful for staging vs production differences

5. **Public API Endpoint**:
   - Non-admin endpoint to fetch public settings (site_name, colors, etc.) for the main website

6. **Settings Export/Import**:
   - Export settings as JSON for backup
   - Import settings from JSON file

7. **Multi-Tenant Support**:
   - Support multiple sites with separate settings rows

---

## 📄 Files Changed

### Backend
- `backend/app/models.py` - Added `SiteSettings` model
- `backend/app/schemas.py` - Added `SiteSettingsRead` and `SiteSettingsUpdate` schemas
- `backend/app/routers/admin.py` - Added GET/PUT `/admin/settings` endpoints
- `backend/alembic/versions/aaa8235653a0_add_site_settings_table.py` - Migration
- `backend/seed_data.py` - Added `create_default_settings()` function

### Frontend
- `admin/src/types/api.ts` - Added `SiteSettings` and `SiteSettingsUpdate` interfaces
- `admin/src/composables/useSettings.ts` - Created composable
- `admin/src/validation/settingsSchema.ts` - Created Yup schema
- `admin/src/pages/Settings.vue` - Replaced placeholder with full implementation

### Documentation
- `admin/SETTINGS-IMPLEMENTATION.md` - This file

---

## ✅ Checklist (All Complete)

- [x] Backend: SiteSettings model added
- [x] Backend: Pydantic schemas (Read, Update) added
- [x] Backend: Alembic migration created and applied
- [x] Backend: Seed data function added
- [x] Backend: GET/PUT endpoints created with admin auth
- [x] Frontend: TypeScript interfaces added
- [x] Frontend: useSettings composable created
- [x] Frontend: Yup validation schema created
- [x] Frontend: Settings.vue page fully implemented
- [x] Frontend: Tabs, forms, validation, UX enhancements
- [x] Testing: Type check passes
- [x] Testing: Linting passes
- [x] Testing: Backend endpoints tested with curl
- [x] Testing: Unsaved changes warnings work
- [x] Documentation: Implementation guide created

---

## 🎉 Result

The Settings page is now a **production-ready admin panel page** that allows administrators to:
- Configure global CMS settings in a centralized location
- Manage branding, contact info, SEO defaults, integrations, and features
- Enjoy a modern, user-friendly UI with real-time validation and helpful hints
- Track changes with last saved timestamps and updated_by metadata

All endpoints are secured, validated, and fully tested. The implementation aligns with the existing CRUD patterns used in Services, Assets, Use Cases, and Users pages.

