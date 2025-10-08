from pydantic_settings import BaseSettings
from pydantic import field_validator
from typing import List, Union
import os
import json


class Settings(BaseSettings):
    # Database
    database_url: str = "sqlite:///./fibona_cms.db"
    dev_database_url: str = "sqlite:///./fibona_cms.db"
    
    # JWT
    jwt_secret_key: str = "your-super-secret-jwt-key-change-in-production"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    refresh_token_expire_days: int = 7
    
    # CORS
    frontend_origin: str = "http://localhost:5173,http://localhost:3001,http://localhost:5176,http://localhost:4000"
    
    # Storage
    storage_endpoint: str = "http://localhost:9000"
    storage_access_key: str = "minioadmin"
    storage_secret_key: str = "minioadmin123"
    storage_bucket: str = "fibona-assets"
    storage_region: str = "us-east-1"
    
    # App
    app_name: str = "Fibona CMS"
    app_version: str = "1.0.0"
    debug: bool = True
    host: str = "0.0.0.0"
    port: int = 8000
    
    # Image Processing
    max_image_size: int = 10485760  # 10MB
    allowed_image_types: Union[List[str], str] = ["image/jpeg", "image/png", "image/webp", "image/avif"]
    image_variants: Union[List[int], str] = [320, 960, 1600]
    
    @field_validator('allowed_image_types', mode='before')
    @classmethod
    def parse_allowed_image_types(cls, v):
        if isinstance(v, str):
            return [item.strip() for item in v.split(',')]
        return v
    
    @field_validator('image_variants', mode='before')
    @classmethod
    def parse_image_variants(cls, v):
        if isinstance(v, str):
            return [int(item.strip()) for item in v.split(',')]
        return v
    
    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
