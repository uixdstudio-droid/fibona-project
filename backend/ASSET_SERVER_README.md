# 🖼️ Asset Server Setup Guide

## Problem
The admin panel shows `net::ERR_CONNECTION_REFUSED` errors for asset thumbnails because assets are stored on MinIO (S3-compatible storage) which runs on `http://localhost:9000`.

## Solutions

### Option 1: Simple Python Server (Current - Development Only)

**Quick Start:**
```bash
cd backend
python3 serve_assets.py
```

This starts a simple HTTP server on port 9000 that serves placeholder images.

**Features:**
- ✅ No Docker required
- ✅ Works immediately for development
- ✅ CORS enabled
- ✅ Serves all required placeholder assets
- ⚠️  **Development only** - do not use in production

**Files Created:**
- `backend/serve_assets.py` - Simple HTTP server script
- `backend/dev_assets/fibona-assets/` - Directory with placeholder images

---

### Option 2: MinIO with Docker (Recommended for Production-like Development)

**Prerequisites:**
- Docker Desktop installed and running

**Start MinIO:**
```bash
cd backend
docker-compose -f docker-compose.dev.yml up -d
```

**Access MinIO Console:**
- URL: http://localhost:9001
- Username: `minioadmin`
- Password: `minioadmin123`

**Stop MinIO:**
```bash
cd backend
docker-compose -f docker-compose.dev.yml down
```

**Features:**
- ✅ Production-like environment
- ✅ Actual S3-compatible storage
- ✅ Supports file uploads
- ✅ Web-based management console
- ❌ Requires Docker

---

## Configuration

### Backend Config (`backend/app/config.py`)
```python
storage_endpoint: str = "http://localhost:9000"
storage_access_key: str = "minioadmin"
storage_secret_key: str = "minioadmin123"
storage_bucket: str = "fibona-assets"
```

### Seed Data (`backend/seed_data.py`)
Creates placeholder assets with URLs pointing to:
- `http://localhost:9000/fibona-assets/hero-marine-services.jpg`
- `http://localhost:9000/fibona-assets/usecase-gallery-1.jpg`
- `http://localhost:9000/fibona-assets/usecase-gallery-2.jpg`
- Plus WebP variants

---

## Current Setup (Development)

### Running Servers:
1. **Backend API** - http://localhost:8000
2. **Admin Panel** - http://localhost:3001/panel/
3. **Main Website** - http://localhost:5173
4. **Asset Server** - http://localhost:9000/fibona-assets/

### Start All Servers:
```bash
# Terminal 1: Asset Server
cd backend
python3 serve_assets.py

# Terminal 2: Backend API
cd backend
source venv/bin/activate
python run.py

# Terminal 3: Admin Panel
cd admin
pnpm dev

# Terminal 4: Main Website
cd ../
pnpm dev
```

Or use background processes:
```bash
# Start asset server
cd backend && python3 serve_assets.py > /tmp/assets.log 2>&1 &

# Start backend
cd backend && source venv/bin/activate && python run.py > /tmp/backend.log 2>&1 &

# Start admin panel
cd admin && pnpm dev > /tmp/admin.log 2>&1 &

# Start website
pnpm dev > /tmp/website.log 2>&1 &
```

---

## Troubleshooting

### Check if Asset Server is Running:
```bash
lsof -ti :9000
# Should return a process ID
```

### Test Asset Access:
```bash
curl http://localhost:9000/fibona-assets/hero-marine-services.jpg
# Should return image data (not an error)
```

### View Asset Server Logs:
```bash
cat /tmp/assets.log
```

### Kill Asset Server:
```bash
lsof -ti :9000 | xargs kill -9
```

---

## Production Deployment

For production, use one of these:
1. **MinIO** - Self-hosted S3-compatible storage
2. **AWS S3** - Amazon's object storage service
3. **DigitalOcean Spaces** - S3-compatible storage
4. **Cloudflare R2** - S3-compatible storage with zero egress fees

Update `backend/.env`:
```env
STORAGE_ENDPOINT=https://your-minio-server.com
STORAGE_ACCESS_KEY=your_access_key
STORAGE_SECRET_KEY=your_secret_key
STORAGE_BUCKET=fibona-assets
```

