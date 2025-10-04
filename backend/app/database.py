from sqlalchemy import create_engine
from sqlmodel import SQLModel, Session
from app.config import settings

# Create engine
if settings.debug:
    database_url = settings.dev_database_url
else:
    database_url = settings.database_url

engine = create_engine(database_url, echo=settings.debug)


def get_db():
    """Dependency to get database session"""
    with Session(engine) as session:
        yield session


def create_tables():
    """Create all tables"""
    SQLModel.metadata.create_all(bind=engine)
