from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime
from app.models import Locale, Status, UserRole, TaxonomyType


# Base schemas
class ErrorResponse(BaseModel):
    error: Dict[str, Any]


class ErrorDetail(BaseModel):
    code: str
    message: str
    details: Optional[Dict[str, Any]] = None


# User schemas
class UserBase(BaseModel):
    email: str
    role: UserRole


class UserCreate(UserBase):
    password: str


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
    slug: str
    locale: Locale
    title: str
    summary: str
    body_rich: str
    hero_asset_id: Optional[int] = None
    seo: Dict[str, Any] = {}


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
    project: str
    event: str
    slug: str
    locale: Locale
    title: str
    category: str
    metrics: List[str] = []
    body_rich: str
    gallery: List[int] = []
    seo: Dict[str, Any] = {}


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
