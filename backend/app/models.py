from sqlmodel import SQLModel, Field, Relationship
from sqlalchemy import JSON
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum


class Locale(str, Enum):
    FA = "fa"
    EN = "en"


class Status(str, Enum):
    DRAFT = "draft"
    REVIEW = "review"
    PUBLISHED = "published"


class UserRole(str, Enum):
    ADMIN = "admin"
    EDITOR = "editor"
    VIEWER = "viewer"


class TaxonomyType(str, Enum):
    SERVICE_CAT = "service-cat"
    USECASE_TAG = "usecase-tag"


# SEO Models
class SEOData(SQLModel):
    title: Optional[str] = None
    description: Optional[str] = None
    canonical: Optional[str] = None
    og_title: Optional[str] = None
    og_description: Optional[str] = None
    og_image: Optional[str] = None


# User Model
class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)
    role: UserRole = Field(default=UserRole.VIEWER)
    password_hash: str
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    is_active: bool = Field(default=True)
    last_login: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


# Asset Model
class Asset(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    filename: str
    original_filename: str
    file_size: int
    mime_type: str
    asset_type: str = Field(default="image")
    width: Optional[int] = None
    height: Optional[int] = None
    alt_text: Optional[str] = None
    description: Optional[str] = None
    tags: List[str] = Field(default_factory=list, sa_type=JSON)
    variants: Dict[str, Any] = Field(default_factory=dict, sa_type=JSON)  # WebP/AVIF variants
    checksum: str = Field(unique=True, index=True)
    cdn_url: str
    blur_data_url: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


# Taxonomy Model
class Taxonomy(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    type: TaxonomyType
    name: str
    slug: str = Field(unique=True, index=True)


# Service Model
class Service(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    slug: str = Field(index=True)
    locale: Locale = Field(index=True)
    title: str
    summary: str
    body_rich: str  # Rich text content
    hero_asset_id: Optional[int] = Field(default=None, foreign_key="asset.id")
    seo: Dict[str, Any] = Field(default_factory=dict, sa_type=JSON)  # SEO data
    status: Status = Field(default=Status.DRAFT)
    publish_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    # Relationships
    hero_asset: Optional[Asset] = Relationship()


# UseCase Model
class UseCase(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    project: str
    event: str
    slug: str = Field(index=True)
    locale: Locale = Field(index=True)
    title: str
    summary: str
    category: str
    metrics: List[str] = Field(default_factory=list, sa_type=JSON)
    body_rich: str  # Rich text content
    gallery: List[int] = Field(default_factory=list, sa_type=JSON)  # Asset IDs
    seo: Dict[str, Any] = Field(default_factory=dict, sa_type=JSON)  # SEO data
    status: Status = Field(default=Status.DRAFT)
    publish_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


# SiteSettings Model (single row configuration)
class SiteSettings(SQLModel, table=True):
    __tablename__ = "site_settings"
    
    id: Optional[int] = Field(default=None, primary_key=True)
    
    # General Settings
    site_name: str = Field(default="Fibona CMS")
    site_tagline: Optional[str] = Field(default="Your Digital Solutions Partner")
    default_locale: Locale = Field(default=Locale.EN)
    timezone: str = Field(default="UTC")
    
    # Branding
    primary_color: str = Field(default="#1976D2")  # Blue
    secondary_color: str = Field(default="#424242")  # Dark Gray
    dark_mode_default: bool = Field(default=False)
    logo_asset_id: Optional[int] = Field(default=None, foreign_key="asset.id")
    favicon_url: Optional[str] = None
    
    # Contact Information
    company_name: Optional[str] = Field(default="Fibona")
    support_email: Optional[str] = None
    phone_number: Optional[str] = None
    office_address: Optional[str] = None
    
    # Social Links
    twitter_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    youtube_url: Optional[str] = None
    instagram_url: Optional[str] = None
    
    # SEO Defaults
    default_seo_title: Optional[str] = None
    default_seo_description: Optional[str] = None
    open_graph_image_url: Optional[str] = None
    
    # Integrations
    google_analytics_id: Optional[str] = None
    google_tag_manager_id: Optional[str] = None
    facebook_pixel_id: Optional[str] = None
    
    # Feature Toggles
    show_newsletter_cta: bool = Field(default=True)
    show_client_logos: bool = Field(default=True)
    show_testimonials: bool = Field(default=True)
    enable_blog: bool = Field(default=False)
    enable_comments: bool = Field(default=False)
    
    # Metadata
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    updated_by: Optional[int] = Field(default=None, foreign_key="user.id")  # User who last updated
    
    # Relationships
    logo_asset: Optional[Asset] = Relationship()
