from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlmodel import Session, select
from typing import List, Optional
from app.database import get_db
from app.models import Service, UseCase, Asset, Locale, SiteSettings
from app.schemas import ServiceResponse, UseCaseResponse, AssetResponse, SearchResponse, SearchRequest, SiteSettingsPublicRead

router = APIRouter(prefix="/api/v1", tags=["public"])


@router.get("/services", response_model=List[ServiceResponse])
async def get_services(
    locale: Optional[Locale] = Query(None, description="Filter by locale"),
    status: str = Query("published", description="Filter by status"),
    limit: int = Query(10, ge=1, le=100),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db)
):
    """Get published services"""
    statement = select(Service).where(Service.status == "published")
    
    if locale:
        statement = statement.where(Service.locale == locale)
    
    statement = statement.offset(offset).limit(limit)
    services = db.exec(statement).all()
    return services


@router.get("/services/{slug}", response_model=ServiceResponse)
async def get_service(slug: str, db: Session = Depends(get_db)):
    """Get a specific service by slug"""
    statement = select(Service).where(
        Service.slug == slug,
        Service.status == "published"
    )
    service = db.exec(statement).first()
    
    if not service:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Service not found"
        )
    
    return service


@router.get("/use-cases", response_model=List[UseCaseResponse])
async def get_use_cases(
    locale: Optional[Locale] = Query(None, description="Filter by locale"),
    status: str = Query("published", description="Filter by status"),
    limit: int = Query(10, ge=1, le=100),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db)
):
    """Get published use cases"""
    statement = select(UseCase).where(UseCase.status == "published")
    
    if locale:
        statement = statement.where(UseCase.locale == locale)
    
    statement = statement.offset(offset).limit(limit)
    use_cases = db.exec(statement).all()
    return use_cases


@router.get("/use-cases/{project}/{event}", response_model=UseCaseResponse)
async def get_use_case(
    project: str, 
    event: str, 
    db: Session = Depends(get_db)
):
    """Get a specific use case by project and event"""
    statement = select(UseCase).where(
        UseCase.project == project,
        UseCase.event == event,
        UseCase.status == "published"
    )
    use_case = db.exec(statement).first()
    
    if not use_case:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Use case not found"
        )
    
    return use_case


@router.get("/assets/{asset_id}", response_model=AssetResponse)
async def get_asset(asset_id: int, db: Session = Depends(get_db)):
    """Get a specific asset by ID"""
    statement = select(Asset).where(Asset.id == asset_id)
    asset = db.exec(statement).first()
    
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    return asset


@router.get("/search", response_model=SearchResponse)
async def search_content(
    q: str = Query(..., description="Search query"),
    locale: Optional[Locale] = Query(None, description="Filter by locale"),
    limit: int = Query(10, ge=1, le=100),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db)
):
    """Search services and use cases"""
    # Search services
    service_statement = select(Service).where(
        Service.status == "published",
        Service.title.contains(q) | Service.summary.contains(q) | Service.body_rich.contains(q)
    )
    
    if locale:
        service_statement = service_statement.where(Service.locale == locale)
    
    services = db.exec(service_statement.offset(offset).limit(limit)).all()
    
    # Search use cases
    usecase_statement = select(UseCase).where(
        UseCase.status == "published",
        UseCase.title.contains(q) | UseCase.body_rich.contains(q)
    )
    
    if locale:
        usecase_statement = usecase_statement.where(UseCase.locale == locale)
    
    use_cases = db.exec(usecase_statement.offset(offset).limit(limit)).all()
    
    total = len(services) + len(use_cases)
    
    return SearchResponse(
        services=services,
        use_cases=use_cases,
        total=total
    )


@router.get("/settings", response_model=SiteSettingsPublicRead)
async def get_public_settings(db: Session = Depends(get_db)):
    """Get site settings (public read-only)"""
    settings = db.exec(select(SiteSettings)).first()
    
    if not settings:
        # Create default settings if they don't exist
        from datetime import datetime
        settings = SiteSettings(
            site_name="Fibona CMS",
            site_tagline="Your Digital Solutions Partner",
            default_locale=Locale.EN,
            timezone="UTC",
            primary_color="#1976D2",
            secondary_color="#424242",
            dark_mode_default=False,
            company_name="Fibona",
            support_email="support@fibona.com",
            phone_number="+1 (555) 123-4567",
            office_address="123 Business St, Tech City, TC 12345",
            twitter_url="https://twitter.com/fibona",
            linkedin_url="https://linkedin.com/company/fibona",
            default_seo_title="Fibona - Digital Solutions Partner",
            default_seo_description="Leading provider of innovative digital solutions for businesses worldwide.",
            show_newsletter_cta=True,
            show_client_logos=True,
            show_testimonials=True,
            enable_blog=False,
            enable_comments=False,
            updated_at=datetime.utcnow()
        )
        db.add(settings)
        db.commit()
        db.refresh(settings)
    
    return settings
