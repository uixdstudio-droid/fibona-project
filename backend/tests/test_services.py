import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, select
from app.main import app
from app.database import get_db
from app.models import User, UserRole, Service, Locale, Status
from app.auth import get_password_hash

client = TestClient(app)


@pytest.fixture
def test_db():
    """Create test database session"""
    from app.database import SessionLocal
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@pytest.fixture
def test_user(test_db):
    """Create test user"""
    user = User(
        email="test@example.com",
        role=UserRole.EDITOR,
        password_hash=get_password_hash("test123")
    )
    test_db.add(user)
    test_db.commit()
    test_db.refresh(user)
    return user


@pytest.fixture
def auth_headers(test_user):
    """Get authentication headers"""
    response = client.post("/api/v1/auth/login", json={
        "email": "test@example.com",
        "password": "test123"
    })
    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_create_service(test_db, auth_headers):
    """Test creating a service"""
    service_data = {
        "slug": "test-service",
        "locale": "en",
        "title": "Test Service",
        "summary": "A test service",
        "body_rich": "<p>Test service content</p>",
        "seo": {"title": "Test Service"}
    }
    
    response = client.post(
        "/api/v1/admin/services",
        headers=auth_headers,
        json=service_data
    )
    
    assert response.status_code == 200
    data = response.json()
    assert data["slug"] == "test-service"
    assert data["title"] == "Test Service"
    assert data["status"] == "draft"


def test_get_services_public(test_db):
    """Test getting services via public endpoint"""
    # Create a published service
    service = Service(
        slug="public-service",
        locale=Locale.EN,
        title="Public Service",
        summary="A public service",
        body_rich="<p>Public service content</p>",
        status=Status.PUBLISHED
    )
    test_db.add(service)
    test_db.commit()
    
    response = client.get("/api/v1/services")
    
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["slug"] == "public-service"


def test_get_service_by_slug(test_db):
    """Test getting service by slug"""
    # Create a published service
    service = Service(
        slug="test-service",
        locale=Locale.EN,
        title="Test Service",
        summary="A test service",
        body_rich="<p>Test service content</p>",
        status=Status.PUBLISHED
    )
    test_db.add(service)
    test_db.commit()
    
    response = client.get("/api/v1/services/test-service")
    
    assert response.status_code == 200
    data = response.json()
    assert data["slug"] == "test-service"
    assert data["title"] == "Test Service"


def test_update_service(test_db, auth_headers):
    """Test updating a service"""
    # Create a service first
    service = Service(
        slug="update-service",
        locale=Locale.EN,
        title="Original Title",
        summary="Original summary",
        body_rich="<p>Original content</p>",
        status=Status.DRAFT
    )
    test_db.add(service)
    test_db.commit()
    test_db.refresh(service)
    
    # Update the service
    update_data = {
        "title": "Updated Title",
        "summary": "Updated summary"
    }
    
    response = client.put(
        f"/api/v1/admin/services/{service.id}",
        headers=auth_headers,
        json=update_data
    )
    
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Updated Title"
    assert data["summary"] == "Updated summary"


def test_delete_service(test_db, auth_headers):
    """Test deleting a service"""
    # Create a service first
    service = Service(
        slug="delete-service",
        locale=Locale.EN,
        title="Delete Service",
        summary="A service to delete",
        body_rich="<p>Content to delete</p>",
        status=Status.DRAFT
    )
    test_db.add(service)
    test_db.commit()
    test_db.refresh(service)
    
    # Delete the service
    response = client.delete(
        f"/api/v1/admin/services/{service.id}",
        headers=auth_headers
    )
    
    assert response.status_code == 200
    data = response.json()
    assert "deleted successfully" in data["message"]
    
    # Verify service is deleted
    response = client.get(f"/api/v1/admin/services/{service.id}", headers=auth_headers)
    assert response.status_code == 404
