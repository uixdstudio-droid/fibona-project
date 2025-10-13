import pytest
import os
import tempfile
from sqlmodel import create_engine, SQLModel, Session
from sqlalchemy import text
from fastapi.testclient import TestClient
from app.main import app
from app.database import get_db

# Create a temporary test database
@pytest.fixture(scope="session")
def test_engine():
    # Use a temporary file-based SQLite database for tests
    # This avoids threading issues with in-memory databases
    db_fd, db_path = tempfile.mkstemp()
    engine = create_engine(f"sqlite:///{db_path}", echo=False)
    yield engine
    os.close(db_fd)
    os.unlink(db_path)

@pytest.fixture
def test_db(test_engine):
    """Create test database session"""
    # Ensure tables are created for each test
    SQLModel.metadata.create_all(bind=test_engine)
    with Session(test_engine) as session:
        # Clear all data before each test
        session.execute(text("DELETE FROM usecase"))
        session.execute(text("DELETE FROM service"))
        session.execute(text("DELETE FROM asset"))
        session.execute(text("DELETE FROM user"))
        session.execute(text("DELETE FROM taxonomy"))
        session.execute(text("DELETE FROM site_settings"))
        session.commit()
        yield session

@pytest.fixture
def client(test_engine):
    """Create test client with overridden database dependency"""
    # Ensure tables are created
    SQLModel.metadata.create_all(bind=test_engine)
    
    def get_test_db():
        with Session(test_engine) as session:
            yield session
    
    app.dependency_overrides[get_db] = get_test_db
    
    with TestClient(app) as test_client:
        yield test_client
    
    # Clean up
    app.dependency_overrides.clear()
