from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlmodel import Session, select
from typing import List, Optional
from app.database import get_db
from app.models import Service, UseCase, Asset, Taxonomy, User, UserRole, Status
from app.schemas import (
    ServiceCreate, ServiceUpdate, ServiceResponse,
    UseCaseCreate, UseCaseUpdate, UseCaseResponse,
    AssetResponse, TaxonomyCreate, TaxonomyResponse,
    UserCreate, UserResponse, PublishRequest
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


@router.get("/services", response_model=List[ServiceResponse])
async def list_services(
    limit: int = 10,
    offset: int = 0,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.VIEWER))
):
    """List all services"""
    statement = select(Service).offset(offset).limit(limit)
    services = db.exec(statement).all()
    return services


@router.get("/services/{service_id}", response_model=ServiceResponse)
async def get_service(
    service_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.VIEWER))
):
    """Get a specific service"""
    statement = select(Service).where(Service.id == service_id)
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


@router.get("/use-cases", response_model=List[UseCaseResponse])
async def list_use_cases(
    limit: int = 10,
    offset: int = 0,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.VIEWER))
):
    """List all use cases"""
    statement = select(UseCase).offset(offset).limit(limit)
    use_cases = db.exec(statement).all()
    return use_cases


@router.get("/use-cases/{use_case_id}", response_model=UseCaseResponse)
async def get_use_case(
    use_case_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.VIEWER))
):
    """Get a specific use case"""
    statement = select(UseCase).where(UseCase.id == use_case_id)
    use_case = db.exec(statement).first()
    
    if not use_case:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Use case not found"
        )
    
    return use_case


@router.put("/use-cases/{use_case_id}", response_model=UseCaseResponse)
async def update_use_case(
    use_case_id: int,
    use_case_update: UseCaseUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.EDITOR))
):
    """Update a use case"""
    statement = select(UseCase).where(UseCase.id == use_case_id)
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


@router.get("/assets", response_model=List[AssetResponse])
async def list_assets(
    limit: int = 10,
    offset: int = 0,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.VIEWER))
):
    """List all assets"""
    statement = select(Asset).offset(offset).limit(limit)
    assets = db.exec(statement).all()
    return assets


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
@router.get("/users", response_model=List[UserResponse])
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
    
    # Apply sorting
    if sort == "created_at":
        statement = statement.order_by(User.created_at.desc())
    elif sort == "email":
        statement = statement.order_by(User.email)
    elif sort == "role":
        statement = statement.order_by(User.role)
    
    # Apply pagination
    statement = statement.offset(offset).limit(per_page)
    
    users = db.exec(statement).all()
    return users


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
        elif field in ["email", "role"]:
            setattr(user, field, value)
    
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
