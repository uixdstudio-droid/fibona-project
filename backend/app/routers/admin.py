from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlmodel import Session, select
from typing import List, Optional
from datetime import datetime
from app.database import get_db
from app.models import Service, UseCase, Asset, Taxonomy, User, UserRole, Status, SiteSettings
from app.schemas import (
    ServiceCreate, ServiceUpdate, ServiceResponse,
    UseCaseCreate, UseCaseUpdate, UseCaseResponse,
    AssetResponse, TaxonomyCreate, TaxonomyResponse,
    UserCreate, UserResponse, PublishRequest, PaginatedResponse,
    SiteSettingsRead, SiteSettingsUpdate
)
from app.auth import require_role, get_current_user
# from app.storage import storage_client
from app.image_processing import (
    validate_image, generate_image_variants, calculate_checksum,
    get_image_dimensions, generate_blur_data_url
)
import uuid
from datetime import datetime

router = APIRouter(prefix="/api/v1/admin", tags=["admin"])


# Service endpoints
@router.post("/services", response_model=ServiceResponse)
async def create_service(
    service: ServiceCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.EDITOR))
):
    """Create a new service"""
    # Check if service with same slug and locale already exists
    statement = select(Service).where(
        Service.slug == service.slug,
        Service.locale == service.locale
    )
    existing = db.exec(statement).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Service with this slug and locale already exists"
        )
    
    db_service = Service(**service.dict())
    db.add(db_service)
    db.commit()
    db.refresh(db_service)
    return db_service


@router.get("/services", response_model=PaginatedResponse)
async def list_services(
    page: int = 1,
    per_page: int = 10,
    status: Optional[str] = None,
    locale: Optional[str] = None,
    sort: str = "created_at",
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.VIEWER))
):
    """List all services with pagination and filtering"""
    offset = (page - 1) * per_page
    
    # Build query
    statement = select(Service)
    
    # Apply filters
    if status:
        statement = statement.where(Service.status == status)
    if locale:
        statement = statement.where(Service.locale == locale)
    
    # Apply sorting
    if sort == "created_at":
        statement = statement.order_by(Service.created_at.desc())
    elif sort == "title":
        statement = statement.order_by(Service.title)
    elif sort == "status":
        statement = statement.order_by(Service.status)
    
    # Get total count
    count_statement = select(Service)
    if status:
        count_statement = count_statement.where(Service.status == status)
    if locale:
        count_statement = count_statement.where(Service.locale == locale)
    
    total = len(db.exec(count_statement).all())
    
    # Apply pagination
    statement = statement.offset(offset).limit(per_page)
    
    services = db.exec(statement).all()
    
    return {
        "items": services,
        "total": total,
        "page": page,
        "per_page": per_page,
        "pages": (total + per_page - 1) // per_page
    }


@router.get("/services/{service_identifier}", response_model=ServiceResponse)
async def get_service(
    service_identifier: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.VIEWER))
):
    """Get a specific service by ID or slug"""
    # Try to parse as ID first
    try:
        service_id = int(service_identifier)
        statement = select(Service).where(Service.id == service_id)
    except ValueError:
        # If not a number, treat as slug
        statement = select(Service).where(Service.slug == service_identifier)
    
    service = db.exec(statement).first()
    
    if not service:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Service not found"
        )
    
    return service


@router.put("/services/{service_id}", response_model=ServiceResponse)
async def update_service(
    service_id: int,
    service_update: ServiceUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.EDITOR))
):
    """Update a service"""
    statement = select(Service).where(Service.id == service_id)
    service = db.exec(statement).first()
    
    if not service:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Service not found"
        )
    
    update_data = service_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(service, field, value)
    
    service.updated_at = datetime.utcnow()
    db.add(service)
    db.commit()
    db.refresh(service)
    return service


@router.delete("/services/{service_id}")
async def delete_service(
    service_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Delete a service"""
    statement = select(Service).where(Service.id == service_id)
    service = db.exec(statement).first()
    
    if not service:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Service not found"
        )
    
    db.delete(service)
    db.commit()
    return {"message": "Service deleted successfully"}


# UseCase endpoints
@router.post("/use-cases", response_model=UseCaseResponse)
async def create_use_case(
    use_case: UseCaseCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.EDITOR))
):
    """Create a new use case"""
    db_use_case = UseCase(**use_case.dict())
    db.add(db_use_case)
    db.commit()
    db.refresh(db_use_case)
    return db_use_case


@router.get("/use-cases", response_model=PaginatedResponse)
async def list_use_cases(
    page: int = 1,
    per_page: int = 10,
    status: Optional[str] = None,
    locale: Optional[str] = None,
    sort: str = "created_at",
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.VIEWER))
):
    """List all use cases with pagination and filtering"""
    offset = (page - 1) * per_page
    
    # Build query
    statement = select(UseCase)
    
    # Apply filters
    if status:
        statement = statement.where(UseCase.status == status)
    if locale:
        statement = statement.where(UseCase.locale == locale)
    
    # Apply sorting
    if sort == "created_at":
        statement = statement.order_by(UseCase.created_at.desc())
    elif sort == "title":
        statement = statement.order_by(UseCase.title)
    elif sort == "status":
        statement = statement.order_by(UseCase.status)
    
    # Get total count
    count_statement = select(UseCase)
    if status:
        count_statement = count_statement.where(UseCase.status == status)
    if locale:
        count_statement = count_statement.where(UseCase.locale == locale)
    
    total = len(db.exec(count_statement).all())
    
    # Apply pagination
    statement = statement.offset(offset).limit(per_page)
    
    use_cases = db.exec(statement).all()

    # Enrich with first-gallery thumbnail URL to avoid client-side fetches
    enriched_items = []
    for uc in use_cases:
        thumb_url = None
        try:
            if uc.gallery and len(uc.gallery) > 0:
                first_asset_id = uc.gallery[0]
                asset_stmt = select(Asset).where(Asset.id == first_asset_id)
                asset = db.exec(asset_stmt).first()
                if asset:
                    # Prefer a thumbnail variant if present, otherwise fall back to cdn_url
                    variants = getattr(asset, "variants", {}) or {}
                    variant_thumb = variants.get("thumbnail") or variants.get("thumb")
                    thumb_url = (variant_thumb.get("url") if isinstance(variant_thumb, dict) else None) or asset.cdn_url
        except Exception:
            # If anything goes wrong, keep thumb_url as None
            pass

        # Convert SQLModel to dict and attach thumbnail_url
        try:
            uc_data = uc.dict()  # sqlmodel / pydantic friendly
        except Exception:
            uc_data = {k: v for k, v in uc.__dict__.items() if not k.startswith("_")}
        uc_data["thumbnail_url"] = thumb_url
        enriched_items.append(uc_data)

    return {
        "items": enriched_items,
        "total": total,
        "page": page,
        "per_page": per_page,
        "pages": (total + per_page - 1) // per_page
    }


@router.get("/use-cases/{use_case_identifier}", response_model=UseCaseResponse)
async def get_use_case(
    use_case_identifier: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.VIEWER))
):
    """Get a specific use case by ID or slug"""
    # Try to parse as ID first
    try:
        use_case_id = int(use_case_identifier)
        statement = select(UseCase).where(UseCase.id == use_case_id)
    except ValueError:
        # If not a number, treat as slug
        statement = select(UseCase).where(UseCase.slug == use_case_identifier)
    
    use_case = db.exec(statement).first()
    
    if not use_case:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Use case not found"
        )
    
    return use_case


@router.put("/use-cases/{use_case_identifier}", response_model=UseCaseResponse)
async def update_use_case(
    use_case_identifier: str,
    use_case_update: UseCaseUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.EDITOR))
):
    """Update a use case by ID or slug"""
    # Try to parse as ID first
    try:
        use_case_id = int(use_case_identifier)
        statement = select(UseCase).where(UseCase.id == use_case_id)
    except ValueError:
        # If not a number, treat as slug
        statement = select(UseCase).where(UseCase.slug == use_case_identifier)
    
    use_case = db.exec(statement).first()
    
    if not use_case:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Use case not found"
        )
    
    update_data = use_case_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(use_case, field, value)
    
    use_case.updated_at = datetime.utcnow()
    db.add(use_case)
    db.commit()
    db.refresh(use_case)
    return use_case


@router.delete("/use-cases/{use_case_id}")
async def delete_use_case(
    use_case_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Delete a use case"""
    statement = select(UseCase).where(UseCase.id == use_case_id)
    use_case = db.exec(statement).first()
    
    if not use_case:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Use case not found"
        )
    
    db.delete(use_case)
    db.commit()
    return {"message": "Use case deleted successfully"}


# Asset endpoints (temporarily disabled - requires MinIO)
# @router.post("/assets", response_model=AssetResponse)
# async def upload_asset(
#     file: UploadFile = File(...),
#     db: Session = Depends(get_db),
#     current_user: User = Depends(require_role(UserRole.EDITOR))
# ):
#     """Upload and process an asset"""
#     # Implementation requires MinIO storage
#     pass


@router.get("/assets", response_model=PaginatedResponse)
async def list_assets(
    asset_type: Optional[str] = None,
    q: Optional[str] = None,
    sort: str = "created_at",
    page: int = 1,
    per_page: int = 10,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.VIEWER))
):
    """List all assets with filtering and pagination"""
    offset = (page - 1) * per_page
    
    # Build query
    statement = select(Asset)
    
    # Apply filters
    if asset_type:
        statement = statement.where(Asset.asset_type == asset_type)
    if q:
        statement = statement.where(
            Asset.filename.contains(q) | 
            Asset.alt_text.contains(q) | 
            Asset.description.contains(q)
        )
    
    # Apply sorting
    if sort == "created_at":
        statement = statement.order_by(Asset.created_at.desc())
    elif sort == "created_at_asc":
        statement = statement.order_by(Asset.created_at.asc())
    elif sort == "filename":
        statement = statement.order_by(Asset.filename.asc())
    elif sort == "filename_desc":
        statement = statement.order_by(Asset.filename.desc())
    elif sort == "file_size":
        statement = statement.order_by(Asset.file_size.desc())
    elif sort == "file_size_asc":
        statement = statement.order_by(Asset.file_size.asc())
    
    # Get total count
    count_statement = select(Asset)
    if asset_type:
        count_statement = count_statement.where(Asset.asset_type == asset_type)
    if q:
        count_statement = count_statement.where(
            Asset.filename.contains(q) | 
            Asset.alt_text.contains(q) | 
            Asset.description.contains(q)
        )
    
    total = len(db.exec(count_statement).all())
    
    # Apply pagination
    statement = statement.offset(offset).limit(per_page)
    
    assets = db.exec(statement).all()
    
    return {
        "items": assets,
        "total": total,
        "page": page,
        "per_page": per_page,
        "pages": (total + per_page - 1) // per_page
    }


@router.get("/assets/{asset_id}", response_model=AssetResponse)
async def get_asset(
    asset_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.VIEWER))
):
    """Get a single asset by ID"""
    statement = select(Asset).where(Asset.id == asset_id)
    asset = db.exec(statement).first()
    
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    return asset


@router.put("/assets/{asset_id}", response_model=AssetResponse)
async def update_asset(
    asset_id: int,
    asset_update: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Update an asset's metadata"""
    statement = select(Asset).where(Asset.id == asset_id)
    asset = db.exec(statement).first()
    
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    # Update fields
    for field, value in asset_update.items():
        if field in ["filename", "alt_text", "description", "tags"]:
            setattr(asset, field, value)
    
    asset.updated_at = datetime.utcnow()
    
    db.add(asset)
    db.commit()
    db.refresh(asset)
    return asset


@router.post("/assets/{asset_id}/variants", response_model=AssetResponse)
async def generate_asset_variants(
    asset_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Generate variants for an asset"""
    statement = select(Asset).where(Asset.id == asset_id)
    asset = db.exec(statement).first()
    
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    # For now, just return the asset as-is
    # In a real implementation, this would generate image variants
    # and update the asset's variants field
    
    return asset


@router.post("/assets/upload", response_model=AssetResponse)
async def upload_asset(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Upload a new asset"""
    # For now, create a placeholder asset
    # In a real implementation, this would handle file upload to storage
    
    asset = Asset(
        filename=file.filename or "unknown",
        original_filename=file.filename or "unknown",
        file_size=0,  # Would be actual file size
        mime_type=file.content_type or "application/octet-stream",
        asset_type="image",  # Would be determined from file type
        alt_text="",
        description="",
        tags=[],
        variants={},
        checksum="placeholder",  # Would be actual checksum
        cdn_url="",  # Would be actual CDN URL
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow()
    )
    
    db.add(asset)
    db.commit()
    db.refresh(asset)
    return asset


@router.delete("/assets/{asset_id}")
async def delete_asset(
    asset_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Delete an asset"""
    statement = select(Asset).where(Asset.id == asset_id)
    asset = db.exec(statement).first()
    
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    
    # Delete from database only (storage disabled)
    db.delete(asset)
    db.commit()
    return {"message": "Asset deleted successfully"}


# Taxonomy endpoints
@router.post("/taxonomies", response_model=TaxonomyResponse)
async def create_taxonomy(
    taxonomy: TaxonomyCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.EDITOR))
):
    """Create a new taxonomy"""
    db_taxonomy = Taxonomy(**taxonomy.dict())
    db.add(db_taxonomy)
    db.commit()
    db.refresh(db_taxonomy)
    return db_taxonomy


@router.get("/taxonomies", response_model=List[TaxonomyResponse])
async def list_taxonomies(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.VIEWER))
):
    """List all taxonomies"""
    statement = select(Taxonomy)
    taxonomies = db.exec(statement).all()
    return taxonomies


# User endpoints
@router.get("/users", response_model=PaginatedResponse)
async def list_users(
    role: Optional[str] = None,
    status: Optional[str] = None,
    sort: str = "created_at",
    page: int = 1,
    per_page: int = 10,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """List all users with filtering and pagination"""
    offset = (page - 1) * per_page
    
    # Build query
    statement = select(User)
    
    # Apply filters
    if role:
        statement = statement.where(User.role == role)
    if status:
        if status == "active":
            statement = statement.where(User.is_active == True)
        elif status == "inactive":
            statement = statement.where(User.is_active == False)
    
    # Apply sorting
    if sort == "created_at":
        statement = statement.order_by(User.created_at.desc())
    elif sort == "email":
        statement = statement.order_by(User.email)
    elif sort == "role":
        statement = statement.order_by(User.role)
    
    # Get total count
    count_statement = select(User)
    if role:
        count_statement = count_statement.where(User.role == role)
    if status:
        if status == "active":
            count_statement = count_statement.where(User.is_active == True)
        elif status == "inactive":
            count_statement = count_statement.where(User.is_active == False)
    
    total = len(db.exec(count_statement).all())
    
    # Apply pagination
    statement = statement.offset(offset).limit(per_page)
    
    users = db.exec(statement).all()
    
    return {
        "items": users,
        "total": total,
        "page": page,
        "per_page": per_page,
        "pages": (total + per_page - 1) // per_page
    }


@router.get("/users/{user_id}", response_model=UserResponse)
async def get_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Get a specific user"""
    statement = select(User).where(User.id == user_id)
    user = db.exec(statement).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return user


@router.put("/users/{user_id}/change-password")
async def change_user_password(
    user_id: int,
    password_data: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Change a user's password"""
    statement = select(User).where(User.id == user_id)
    user = db.exec(statement).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    new_password = password_data.get("password")
    if not new_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Password is required"
        )
    
    # Hash the new password
    from app.auth import get_password_hash
    user.password_hash = get_password_hash(new_password)
    user.updated_at = datetime.utcnow()
    
    db.add(user)
    db.commit()
    
    return {"message": "Password updated successfully"}


@router.put("/users/{user_id}/toggle-status")
async def toggle_user_status(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Toggle a user's active status"""
    statement = select(User).where(User.id == user_id)
    user = db.exec(statement).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Prevent admin from deactivating themselves
    if user.id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot deactivate your own account"
        )
    
    user.is_active = not user.is_active
    user.updated_at = datetime.utcnow()
    
    db.add(user)
    db.commit()
    
    return {
        "message": f"User {'activated' if user.is_active else 'deactivated'} successfully",
        "is_active": user.is_active
    }


@router.post("/users", response_model=UserResponse)
async def create_user(
    user: UserCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Create a new user"""
    # Check if user with email already exists
    statement = select(User).where(User.email == user.email)
    existing = db.exec(statement).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )
    
    from app.auth import get_password_hash
    db_user = User(
        email=user.email,
        role=user.role,
        password_hash=get_password_hash(user.password)
    )
    
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


@router.put("/users/{user_id}", response_model=UserResponse)
async def update_user(
    user_id: int,
    user_update: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Update a user"""
    statement = select(User).where(User.id == user_id)
    user = db.exec(statement).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Update fields
    for field, value in user_update.items():
        if field == "password" and value:
            from app.auth import get_password_hash
            user.password_hash = get_password_hash(value)
        elif field in ["email", "role", "first_name", "last_name", "is_active"]:
            setattr(user, field, value)
    
    # Update the updated_at timestamp
    user.updated_at = datetime.utcnow()
    
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.delete("/users/{user_id}")
async def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Delete a user"""
    statement = select(User).where(User.id == user_id)
    user = db.exec(statement).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Prevent deleting yourself
    if user.id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot delete your own account"
        )
    
    db.delete(user)
    db.commit()
    return {"message": "User deleted successfully"}


# Workflow endpoints
@router.post("/publish")
async def publish_content(
    request: PublishRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.EDITOR))
):
    """Publish content (workflow endpoint)"""
    if request.content_type == "service":
        statement = select(Service).where(Service.id == request.content_id)
        content = db.exec(statement).first()
    elif request.content_type == "usecase":
        statement = select(UseCase).where(UseCase.id == request.content_id)
        content = db.exec(statement).first()
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid content type"
        )
    
    if not content:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Content not found"
        )
    
    # Update status
    content.status = request.status
    if request.status == Status.PUBLISHED:
        content.publish_at = datetime.utcnow()
    
    db.add(content)
    db.commit()
    
    return {"message": f"Content {request.content_type} {request.content_id} status updated to {request.status}"}


# Settings endpoints
@router.get("/settings", response_model=SiteSettingsRead)
async def get_settings(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Get site settings (admin only)"""
    settings = db.exec(select(SiteSettings)).first()
    
    if not settings:
        # Create default settings if they don't exist
        settings = SiteSettings()
        db.add(settings)
        db.commit()
        db.refresh(settings)
    
    return settings


@router.put("/settings", response_model=SiteSettingsRead)
async def update_settings(
    settings_update: SiteSettingsUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN))
):
    """Update site settings (admin only)"""
    settings = db.exec(select(SiteSettings)).first()
    
    if not settings:
        # Create if doesn't exist
        settings = SiteSettings()
        db.add(settings)
    
    # Update only provided fields
    update_data = settings_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(settings, key, value)
    
    # Update metadata
    settings.updated_at = datetime.utcnow()
    settings.updated_by = current_user.id
    
    db.add(settings)
    db.commit()
    db.refresh(settings)
    
    return settings
