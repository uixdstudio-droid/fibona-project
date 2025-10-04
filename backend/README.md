# Fibona Headless CMS Backend

A production-ready headless CMS built with FastAPI, SQLAlchemy, and PostgreSQL for the Fibona project.

## Features

- **FastAPI** - Modern, fast web framework for building APIs
- **SQLAlchemy/SQLModel** - Database ORM with type safety
- **PostgreSQL** - Production database with SQLite for development
- **JWT Authentication** - Secure token-based authentication with roles
- **Image Processing** - Automatic WebP/AVIF variant generation
- **MinIO/S3 Storage** - Scalable object storage for assets
- **i18n Support** - Built-in support for Persian (RTL) and English (LTR)
- **Docker Ready** - Complete containerization with docker-compose

## Quick Start

### Prerequisites

- Docker and Docker Compose
- Python 3.11+ (for local development)

### Using Docker (Recommended)

1. **Clone and navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Start all services:**
   ```bash
   docker compose up -d
   ```

3. **Seed sample data:**
   ```bash
   docker compose exec api python seed_data.py
   ```

4. **Access the API:**
   - API Documentation: http://localhost:8000/docs
   - Health Check: http://localhost:8000/health
   - MinIO Console: http://localhost:9001 (minioadmin/minioadmin123)

### Local Development

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Set up environment:**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

3. **Run database migrations:**
   ```bash
   alembic upgrade head
   ```

4. **Start the development server:**
   ```bash
   uvicorn app.main:app --reload
   ```

5. **Seed sample data:**
   ```bash
   python seed_data.py
   ```

## API Endpoints

### Public Endpoints

- `GET /api/v1/services` - List published services
- `GET /api/v1/services/{slug}` - Get service by slug
- `GET /api/v1/use-cases/{project}/{event}` - Get use case
- `GET /api/v1/assets/{id}` - Get asset by ID
- `GET /api/v1/search` - Search content

### Admin Endpoints

- `POST /api/v1/admin/services` - Create service
- `GET /api/v1/admin/services` - List all services
- `PUT /api/v1/admin/services/{id}` - Update service
- `DELETE /api/v1/admin/services/{id}` - Delete service
- `POST /api/v1/admin/assets` - Upload asset
- `GET /api/v1/admin/assets` - List all assets
- `POST /api/v1/admin/publish` - Publish content

### Authentication

- `POST /api/v1/auth/register` - Register user
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/refresh` - Refresh token
- `GET /api/v1/auth/me` - Get current user

## Data Models

### Service
- `id`, `slug`, `locale` (fa|en)
- `title`, `summary`, `body_rich`
- `hero_asset_id`, `seo` metadata
- `status` (draft|review|published)
- `publish_at`, `created_at`, `updated_at`

### UseCase
- `id`, `project`, `event`, `slug`, `locale`
- `title`, `category`, `metrics[]`
- `body_rich`, `gallery[]` (asset IDs)
- `seo` metadata, `status`, `publish_at`

### Asset
- `id`, `filename`, `mime_type`, `size`
- `width`, `height`, `variants` (WebP/AVIF)
- `checksum`, `cdn_url`, `blur_data_url`

### User
- `id`, `email`, `role` (admin|editor|viewer)
- `password_hash`, `created_at`

## Image Processing

The CMS automatically processes uploaded images:

- **Validation**: File type, size, and format validation
- **Variants**: WebP and AVIF generation at 320px, 960px, 1600px
- **Optimization**: Quality optimization and compression
- **Blur Placeholder**: Base64-encoded blur data URL for lazy loading
- **Storage**: Upload to MinIO/S3 with CDN URLs

## Authentication & Authorization

### JWT Tokens
- **Access Token**: 30 minutes expiry
- **Refresh Token**: 7 days expiry
- **Algorithm**: HS256

### User Roles
- **Admin**: Full access to all resources
- **Editor**: Create, update, delete content
- **Viewer**: Read-only access

## Environment Variables

```bash
# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/fibona_cms
DEV_DATABASE_URL=sqlite:///./fibona_cms.db

# JWT
JWT_SECRET_KEY=your-secret-key
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7

# CORS
FRONTEND_ORIGIN=http://localhost:5173

# Storage
STORAGE_ENDPOINT=http://localhost:9000
STORAGE_ACCESS_KEY=minioadmin
STORAGE_SECRET_KEY=minioadmin123
STORAGE_BUCKET=fibona-assets

# Image Processing
MAX_IMAGE_SIZE=10485760  # 10MB
ALLOWED_IMAGE_TYPES=image/jpeg,image/png,image/webp,image/avif
IMAGE_VARIANTS=320,960,1600
```

## Testing

Run tests with pytest:

```bash
# Run all tests
pytest

# Run specific test file
pytest tests/test_services.py

# Run with coverage
pytest --cov=app tests/
```

## Database Migrations

Using Alembic for database migrations:

```bash
# Create new migration
alembic revision --autogenerate -m "Description"

# Apply migrations
alembic upgrade head

# Rollback migration
alembic downgrade -1
```

## Sample Data

The seed script creates:

- **3 Users**: admin@fibona.com, editor@fibona.com, viewer@fibona.com
- **6 Taxonomies**: Service categories and use case tags
- **3 Assets**: Sample images with variants
- **4 Services**: 2 in Persian, 2 in English
- **2 Use Cases**: 1 in Persian, 1 in English

Default passwords: `admin123`, `editor123`, `viewer123`

## Production Deployment

1. **Set production environment variables**
2. **Use PostgreSQL in production**
3. **Configure proper S3/MinIO credentials**
4. **Set secure JWT secret key**
5. **Configure CORS for production domain**
6. **Use reverse proxy (nginx)**
7. **Enable HTTPS**

## API Contract

See `docs/api-contract.md` for detailed API documentation and examples.

## License

MIT License - see LICENSE file for details.
