from pydantic import BaseModel, validator, Field
from typing import Optional, List, Dict, Any
from datetime import datetime
from app.models import Locale, Status, UserRole, TaxonomyType
import re


# Base schemas
class ErrorResponse(BaseModel):
    error: Dict[str, Any]


class ErrorDetail(BaseModel):
    code: str
    message: str
    details: Optional[Dict[str, Any]] = None


# User schemas
class UserBase(BaseModel):
    email: str = Field(..., min_length=5, max_length=255, pattern=r'^[^@]+@[^@]+\.[^@]+$')
    role: UserRole


class UserCreate(UserBase):
    password: str = Field(..., min_length=8, max_length=128)
    
    @validator('password')
    def validate_password(cls, v):
        if len(v) < 8:
            raise ValueError('Password must be at least 8 characters long')
        if not re.search(r'[A-Za-z]', v):
            raise ValueError('Password must contain at least one letter')
        if not re.search(r'\d', v):
            raise ValueError('Password must contain at least one number')
        return v


class UserResponse(UserBase):
    id: int
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    is_active: bool = True
    last_login: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime


class PaginatedResponse(BaseModel):
    items: List[Any]
    total: int
    page: int
    per_page: int
    pages: int


class UserLogin(BaseModel):
    email: str
    password: str


class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


# Asset schemas
class AssetResponse(BaseModel):
    id: int
    filename: str
    original_filename: str
    file_size: int
    mime_type: str
    asset_type: str
    width: Optional[int] = None
    height: Optional[int] = None
    alt_text: Optional[str] = None
    description: Optional[str] = None
    tags: List[str]
    variants: Dict[str, Any]
    checksum: str
    cdn_url: str
    blur_data_url: Optional[str] = None
    created_at: datetime
    updated_at: datetime


class AssetCreate(BaseModel):
    filename: str
    original_filename: str
    file_size: int
    mime_type: str
    asset_type: str = "image"
    width: Optional[int] = None
    height: Optional[int] = None
    alt_text: Optional[str] = None
    description: Optional[str] = None
    tags: List[str] = []
    variants: Dict[str, Any] = {}
    checksum: str
    cdn_url: str
    blur_data_url: Optional[str] = None


# Taxonomy schemas
class TaxonomyBase(BaseModel):
    type: TaxonomyType
    name: str
    slug: str


class TaxonomyCreate(TaxonomyBase):
    pass


class TaxonomyResponse(TaxonomyBase):
    id: int


# Service schemas
class ServiceBase(BaseModel):
    slug: str = Field(..., min_length=3, max_length=100, pattern=r'^[a-z0-9-]+$')
    locale: Locale
    title: str = Field(..., min_length=3, max_length=200)
    summary: str = Field(..., min_length=10, max_length=500)
    body_rich: str = Field(..., min_length=20, max_length=10000)
    hero_asset_id: Optional[int] = None
    seo: Dict[str, Any] = Field(default_factory=dict)

    @validator('slug')
    def validate_slug(cls, v):
        if not re.match(r'^[a-z0-9-]+$', v):
            raise ValueError('Slug must contain only lowercase letters, numbers, and hyphens')
        if v.startswith('-') or v.endswith('-'):
            raise ValueError('Slug cannot start or end with a hyphen')
        if '--' in v:
            raise ValueError('Slug cannot contain consecutive hyphens')
        return v

    @validator('title')
    def validate_title(cls, v):
        if len(v.strip()) < 3:
            raise ValueError('Title must be at least 3 characters long')
        return v.strip()

    @validator('summary')
    def validate_summary(cls, v):
        if len(v.strip()) < 10:
            raise ValueError('Summary must be at least 10 characters long')
        return v.strip()

    @validator('body_rich')
    def validate_body_rich(cls, v):
        if len(v.strip()) < 20:
            raise ValueError('Body content must be at least 20 characters long')
        return v.strip()


class ServiceCreate(ServiceBase):
    pass


class ServiceUpdate(BaseModel):
    slug: Optional[str] = None
    title: Optional[str] = None
    summary: Optional[str] = None
    body_rich: Optional[str] = None
    hero_asset_id: Optional[int] = None
    seo: Optional[Dict[str, Any]] = None
    status: Optional[Status] = None
    publish_at: Optional[datetime] = None


class ServiceResponse(ServiceBase):
    id: int
    status: Status
    publish_at: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime
    hero_asset: Optional[AssetResponse] = None


# UseCase schemas
class UseCaseBase(BaseModel):
    project: str = Field(..., min_length=2, max_length=100)
    event: str = Field(..., min_length=2, max_length=50)
    slug: str = Field(..., min_length=3, max_length=100, pattern=r'^[a-z0-9-]+$')
    locale: Locale
    title: str = Field(..., min_length=3, max_length=200)
    summary: str = Field(..., min_length=10, max_length=500)
    category: str = Field(..., min_length=2, max_length=50)
    metrics: List[str] = Field(default_factory=list, max_items=10)
    body_rich: str = Field(..., min_length=20, max_length=10000)
    gallery: List[int] = Field(default_factory=list, max_items=20)
    seo: Dict[str, Any] = Field(default_factory=dict)

    @validator('slug')
    def validate_slug(cls, v):
        if not re.match(r'^[a-z0-9-]+$', v):
            raise ValueError('Slug must contain only lowercase letters, numbers, and hyphens')
        if v.startswith('-') or v.endswith('-'):
            raise ValueError('Slug cannot start or end with a hyphen')
        if '--' in v:
            raise ValueError('Slug cannot contain consecutive hyphens')
        return v

    @validator('title')
    def validate_title(cls, v):
        if len(v.strip()) < 3:
            raise ValueError('Title must be at least 3 characters long')
        return v.strip()

    @validator('summary')
    def validate_summary(cls, v):
        if len(v.strip()) < 10:
            raise ValueError('Summary must be at least 10 characters long')
        return v.strip()

    @validator('body_rich')
    def validate_body_rich(cls, v):
        if len(v.strip()) < 20:
            raise ValueError('Body content must be at least 20 characters long')
        return v.strip()

    @validator('metrics')
    def validate_metrics(cls, v):
        if len(v) > 10:
            raise ValueError('Maximum 10 metrics allowed')
        for metric in v:
            if len(metric.strip()) < 3:
                raise ValueError('Each metric must be at least 3 characters long')
        return [metric.strip() for metric in v]


class UseCaseCreate(UseCaseBase):
    pass


class UseCaseUpdate(BaseModel):
    project: Optional[str] = None
    event: Optional[str] = None
    slug: Optional[str] = None
    title: Optional[str] = None
    summary: Optional[str] = None
    category: Optional[str] = None
    metrics: Optional[List[str]] = None
    body_rich: Optional[str] = None
    gallery: Optional[List[int]] = None
    seo: Optional[Dict[str, Any]] = None
    status: Optional[Status] = None
    publish_at: Optional[datetime] = None


class UseCaseResponse(UseCaseBase):
    id: int
    status: Status
    publish_at: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime


# Search schemas
class SearchRequest(BaseModel):
    q: str
    locale: Optional[Locale] = None


class SearchResponse(BaseModel):
    services: List[ServiceResponse]
    use_cases: List[UseCaseResponse]
    total: int


# Workflow schemas
class PublishRequest(BaseModel):
    content_type: str  # "service" or "usecase"
    content_id: int
    status: Status


# SiteSettings schemas
class SiteSettingsRead(BaseModel):
    id: int
    # General Settings
    site_name: str
    site_tagline: Optional[str]
    default_locale: Locale
    timezone: str
    # Branding
    primary_color: str
    secondary_color: str
    dark_mode_default: bool
    logo_asset_id: Optional[int]
    favicon_url: Optional[str]
    # Contact Information
    company_name: Optional[str]
    support_email: Optional[str]
    phone_number: Optional[str]
    office_address: Optional[str]
    # Social Links
    twitter_url: Optional[str]
    linkedin_url: Optional[str]
    youtube_url: Optional[str]
    instagram_url: Optional[str]
    # SEO Defaults
    default_seo_title: Optional[str]
    default_seo_description: Optional[str]
    open_graph_image_url: Optional[str]
    # Integrations
    google_analytics_id: Optional[str]
    google_tag_manager_id: Optional[str]
    facebook_pixel_id: Optional[str]
    # Feature Toggles
    show_newsletter_cta: bool
    show_client_logos: bool
    show_testimonials: bool
    enable_blog: bool
    enable_comments: bool
    # Metadata
    updated_at: datetime
    updated_by: Optional[int]

    @validator('primary_color', 'secondary_color')
    def validate_color(cls, v):
        if v and not re.match(r'^#[0-9A-Fa-f]{6}$', v):
            raise ValueError('Color must be in hex format #RRGGBB')
        return v

    @validator('support_email')
    def validate_email(cls, v):
        if v and not re.match(r'^[^@]+@[^@]+\.[^@]+$', v):
            raise ValueError('Invalid email format')
        return v

    @validator('twitter_url', 'linkedin_url', 'youtube_url', 'instagram_url', 'favicon_url', 'open_graph_image_url')
    def validate_url(cls, v):
        if v and not re.match(r'^https?://.+', v):
            raise ValueError('URL must start with http:// or https://')
        return v


class SiteSettingsPublicRead(BaseModel):
    # General Settings
    site_name: str
    site_tagline: Optional[str]
    default_locale: Locale
    timezone: str
    # Branding
    primary_color: str
    secondary_color: str
    dark_mode_default: bool
    logo_asset_id: Optional[int]
    favicon_url: Optional[str]
    # Contact Information
    company_name: Optional[str]
    support_email: Optional[str]
    phone_number: Optional[str]
    office_address: Optional[str]
    # Social Links
    twitter_url: Optional[str]
    linkedin_url: Optional[str]
    youtube_url: Optional[str]
    instagram_url: Optional[str]
    # SEO Defaults
    default_seo_title: Optional[str]
    default_seo_description: Optional[str]
    open_graph_image_url: Optional[str]
    # Integrations
    google_analytics_id: Optional[str]
    google_tag_manager_id: Optional[str]
    facebook_pixel_id: Optional[str]
    # Feature Toggles
    show_newsletter_cta: bool
    show_client_logos: bool
    show_testimonials: bool
    enable_blog: bool
    enable_comments: bool
    # Note: Excludes admin metadata (id, updated_at, updated_by)

    @validator('primary_color', 'secondary_color')
    def validate_color(cls, v):
        if v and not re.match(r'^#[0-9A-Fa-f]{6}$', v):
            raise ValueError('Color must be in hex format #RRGGBB')
        return v

    @validator('support_email')
    def validate_email(cls, v):
        if v and not re.match(r'^[^@]+@[^@]+\.[^@]+$', v):
            raise ValueError('Invalid email format')
        return v

    @validator('twitter_url', 'linkedin_url', 'youtube_url', 'instagram_url', 'favicon_url', 'open_graph_image_url')
    def validate_url(cls, v):
        if v and not re.match(r'^https?://.+', v):
            raise ValueError('URL must start with http:// or https://')
        return v


class SiteSettingsUpdate(BaseModel):
    # General Settings
    site_name: Optional[str] = Field(None, min_length=1, max_length=100)
    site_tagline: Optional[str] = Field(None, max_length=200)
    default_locale: Optional[Locale] = None
    timezone: Optional[str] = None
    # Branding
    primary_color: Optional[str] = None
    secondary_color: Optional[str] = None
    dark_mode_default: Optional[bool] = None
    logo_asset_id: Optional[int] = None
    favicon_url: Optional[str] = None
    # Contact Information
    company_name: Optional[str] = Field(None, max_length=100)
    support_email: Optional[str] = Field(None, max_length=255)
    phone_number: Optional[str] = Field(None, max_length=50)
    office_address: Optional[str] = Field(None, max_length=500)
    # Social Links
    twitter_url: Optional[str] = Field(None, max_length=255)
    linkedin_url: Optional[str] = Field(None, max_length=255)
    youtube_url: Optional[str] = Field(None, max_length=255)
    instagram_url: Optional[str] = Field(None, max_length=255)
    # SEO Defaults
    default_seo_title: Optional[str] = Field(None, max_length=60)
    default_seo_description: Optional[str] = Field(None, max_length=160)
    open_graph_image_url: Optional[str] = Field(None, max_length=500)
    # Integrations
    google_analytics_id: Optional[str] = Field(None, max_length=50)
    google_tag_manager_id: Optional[str] = Field(None, max_length=50)
    facebook_pixel_id: Optional[str] = Field(None, max_length=50)
    # Feature Toggles
    show_newsletter_cta: Optional[bool] = None
    show_client_logos: Optional[bool] = None
    show_testimonials: Optional[bool] = None
    enable_blog: Optional[bool] = None
    enable_comments: Optional[bool] = None

    @validator('primary_color', 'secondary_color')
    def validate_color(cls, v):
        if v and not re.match(r'^#[0-9A-Fa-f]{6}$', v):
            raise ValueError('Color must be in hex format #RRGGBB')
        return v

    @validator('support_email')
    def validate_email(cls, v):
        if v and not re.match(r'^[^@]+@[^@]+\.[^@]+$', v):
            raise ValueError('Invalid email format')
        return v

    @validator('twitter_url', 'linkedin_url', 'youtube_url', 'instagram_url', 'favicon_url', 'open_graph_image_url')
    def validate_url(cls, v):
        if v and not re.match(r'^https?://.+', v):
            raise ValueError('URL must start with http:// or https://')
        return v
