import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, select
from app.main import app
from app.database import get_db
from app.models import User, UserRole, Asset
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


def test_upload_asset(test_db, auth_headers):
    """Test asset upload"""
    # Create a test image file
    test_image_data = b"fake_image_data"
    
    response = client.post(
        "/api/v1/admin/assets",
        headers=auth_headers,
        files={"file": ("test.jpg", test_image_data, "image/jpeg")}
    )
    
    assert response.status_code == 200
    data = response.json()
    assert data["filename"] == "test.jpg"
    assert data["mime_type"] == "image/jpeg"
    assert "variants" in data
    assert "cdn_url" in data


def test_list_assets(test_db, auth_headers):
    """Test listing assets"""
    response = client.get("/api/v1/admin/assets", headers=auth_headers)
    
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)


def test_get_asset_public(test_db):
    """Test getting asset via public endpoint"""
    # First create an asset
    asset = Asset(
        filename="test.jpg",
        mime_type="image/jpeg",
        size=1000,
        width=100,
        height=100,
        variants={},
        checksum="test123",
        cdn_url="http://test.com/test.jpg"
    )
    test_db.add(asset)
    test_db.commit()
    test_db.refresh(asset)
    
    response = client.get(f"/api/v1/assets/{asset.id}")
    
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == asset.id
    assert data["filename"] == "test.jpg"


def test_upload_invalid_file(auth_headers):
    """Test uploading invalid file"""
    response = client.post(
        "/api/v1/admin/assets",
        headers=auth_headers,
        files={"file": ("test.txt", b"not an image", "text/plain")}
    )
    
    assert response.status_code == 400
    data = response.json()
    assert "error" in data
    assert "Invalid image file" in data["error"]["message"]
