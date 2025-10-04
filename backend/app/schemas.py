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
    created_at: datetime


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
    mime_type: str
    size: int
    width: Optional[int] = None
    height: Optional[int] = None
    variants: Dict[str, Any]
    checksum: str
    cdn_url: str
    blur_data_url: Optional[str] = None
    created_at: datetime


class AssetCreate(BaseModel):
    filename: str
    mime_type: str
    size: int
    width: Optional[int] = None
    height: Optional[int] = None
    variants: Dict[str, Any]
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
