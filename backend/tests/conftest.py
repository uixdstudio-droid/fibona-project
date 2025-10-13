import pytest
import os
import tempfile
from sqlmodel import create_engine, SQLModel, Session
from fastapi.testclient import TestClient
from app.main import app
from app.database import get_db

# Create a temporary test database
@pytest.fixture(scope="session")
def test_engine():
    # Use in-memory SQLite for tests
    engine = create_engine("sqlite:///:memory:", echo=False)
    SQLModel.metadata.create_all(bind=engine)
    return engine

@pytest.fixture
def test_db(test_engine):
    """Create test database session"""
    with Session(test_engine) as session:
        yield session

@pytest.fixture
def client(test_engine):
    """Create test client with overridden database dependency"""
    def get_test_db():
        with Session(test_engine) as session:
            yield session
    
    app.dependency_overrides[get_db] = get_test_db
    
    with TestClient(app) as test_client:
        yield test_client
    
    # Clean up
    app.dependency_overrides.clear()
