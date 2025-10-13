# ✅ Direct Server Deployment - Ready to Deploy

## 📦 Deployment Package Created

**File**: `fibona-deployment-20251012-131348.tar.gz` (2.7 MB)
**Location**: `/Users/sinaoshaghi/Projects/Fibona Website/`

---

## 🚀 Quick Deployment Steps

### Option 1: Automated Deployment (If you have SSH access)

```bash
# From your local machine
cd "/Users/sinaoshaghi/Projects/Fibona Website"

# Upload deployment package
scp fibona-deployment-20251012-131348.tar.gz root@5.223.41.183:/tmp/

# SSH into server and deploy
ssh root@5.223.41.183

# On the server:
cd /tmp
tar -xzf fibona-deployment-20251012-131348.tar.gz

# Deploy frontend
rm -rf /var/www/html/fibona/*
cp -r dist/* /var/www/html/fibona/

# Deploy admin panel
rm -rf /var/www/html/fibona-admin/*
cp -r admin/dist/* /var/www/html/fibona-admin/

# Deploy backend
rm -rf /var/www/fibona-backend/*
cp -r backend/* /var/www/fibona-backend/

# Set permissions
chown -R www-data:www-data /var/www/html/fibona
chown -R www-data:www-data /var/www/html/fibona-admin
chmod -R 755 /var/www/html/fibona
chmod -R 755 /var/www/html/fibona-admin

# Restart backend service (if configured)
systemctl restart fibona-backend || echo "Backend service not configured"

# Check status
systemctl status fibona-backend || echo "Backend service not configured"
```

---

### Option 2: Manual Deployment via Web Panel

If your server has a control panel (cPanel, Plesk, etc.):

1. **Upload the package**:
   - Go to File Manager
   - Upload `fibona-deployment-20251012-131348.tar.gz` to `/tmp/`

2. **Extract**:
   ```bash
   cd /tmp
   tar -xzf fibona-deployment-20251012-131348.tar.gz
   ```

3. **Deploy files**:
   ```bash
   # Frontend
   rm -rf /var/www/html/fibona/*
   cp -r dist/* /var/www/html/fibona/
   
   # Admin Panel
   rm -rf /var/www/html/fibona-admin/*
   cp -r admin/dist/* /var/www/html/fibona-admin/
   
   # Backend
   rm -rf /var/www/fibona-backend/*
   cp -r backend/* /var/www/fibona-backend/
   ```

---

## 📁 Deployment Structure

After deployment, your server should have:

```
/var/www/html/fibona/              # Frontend (Vue 3)
├── assets/                        # CSS, JS, images
├── index.html                     # Main HTML
└── favicon.ico

/var/www/html/fibona-admin/        # Admin Panel (Vue 3 + Vuetify)
├── panel/                         # Admin app
├── assets/                        # Admin assets
└── index.html

/var/www/fibona-backend/           # Backend (FastAPI)
├── app/                           # Python application
│   ├── main.py
│   ├── models.py
│   ├── routers/
│   └── ...
├── .env                           # Environment variables
├── requirements.txt               # Python dependencies
└── seed_data.py                   # Database seeding script
```

---

## 🔧 Server Configuration Required

### 1. Install Python Dependencies

```bash
cd /var/www/fibona-backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 2. Configure Environment Variables

Create `/var/www/fibona-backend/.env`:

```env
# Backend API Configuration
APP_NAME="Fibona CMS"
APP_VERSION="1.0.0"
DEBUG=false

# Server
HOST=0.0.0.0
PORT=8000

# Frontend Origin (CORS)
FRONTEND_ORIGIN=https://5.223.41.183,https://fibona.com

# Database
DATABASE_URL=sqlite:///./fibona_cms.db

# JWT Authentication
JWT_SECRET_KEY=CHANGE_THIS_TO_A_SECURE_RANDOM_KEY
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7

# Storage (MinIO/S3)
STORAGE_ENDPOINT=http://localhost:9000
STORAGE_ACCESS_KEY=minioadmin
STORAGE_SECRET_KEY=minioadmin123
STORAGE_BUCKET=fibona-assets
STORAGE_REGION=us-east-1

# Image Processing
MAX_IMAGE_SIZE=10485760
ALLOWED_IMAGE_TYPES=image/jpeg,image/png,image/webp,image/avif
IMAGE_VARIANTS=320,960,1600
```

### 3. Seed Database

```bash
cd /var/www/fibona-backend
source venv/bin/activate
python seed_data.py
```

### 4. Create Systemd Service

Create `/etc/systemd/system/fibona-backend.service`:

```ini
[Unit]
Description=Fibona Backend API
After=network.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/var/www/fibona-backend
Environment="PATH=/var/www/fibona-backend/venv/bin"
ExecStart=/var/www/fibona-backend/venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000
Restart=always
RestartSec=5
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
```

Enable and start:

```bash
systemctl daemon-reload
systemctl enable fibona-backend
systemctl start fibona-backend
systemctl status fibona-backend
```

### 5. Configure Nginx

Create `/etc/nginx/sites-available/fibona`:

```nginx
server {
    listen 80;
    server_name 5.223.41.183 fibona.com;

    # Frontend
    location / {
        root /var/www/html/fibona;
        try_files $uri $uri/ /index.html;
        index index.html;
    }

    # Admin Panel
    location /panel {
        alias /var/www/html/fibona-admin;
        try_files $uri $uri/ /panel/index.html;
        index index.html;
    }

    # Backend API
    location /api/v1/ {
        proxy_pass http://127.0.0.1:8000/api/v1/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # API Health Check
    location /health {
        proxy_pass http://127.0.0.1:8000/health;
    }

    # API Docs (optional, for development)
    location /docs {
        proxy_pass http://127.0.0.1:8000/docs;
    }

    # Static files cache
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Enable and test:

```bash
ln -s /etc/nginx/sites-available/fibona /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

---

## ✅ Verification Steps

### 1. Check Frontend
```bash
curl http://5.223.41.183/ | grep -o "<title>.*</title>"
# Expected: <title>Fibona Website</title>
```

### 2. Check Admin Panel
```bash
curl http://5.223.41.183/panel/ | grep -o "<title>.*</title>"
# Expected: <title>Fibona Admin</title>
```

### 3. Check Backend API
```bash
curl http://5.223.41.183/health
# Expected: {"status":"healthy"}
```

### 4. Check Backend Service
```bash
systemctl status fibona-backend
# Expected: active (running)
```

### 5. Test Admin Login
```bash
curl -X POST http://5.223.41.183/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@fibona.com","password":"admin123"}'
# Expected: {"access_token":"...","token_type":"bearer"}
```

---

## 🌐 Access URLs

After deployment, access your applications at:

- **Frontend**: http://5.223.41.183/
- **Admin Panel**: http://5.223.41.183/panel/
- **Backend API**: http://5.223.41.183/api/v1/
- **API Docs**: http://5.223.41.183/docs
- **Health Check**: http://5.223.41.183/health

### Admin Credentials

- **Email**: `admin@fibona.com`
- **Password**: `admin123`

---

## 📊 What's Included in the Deployment

### Frontend ✅
- Production build with optimized assets
- Minified JavaScript and CSS
- Persian and English language support
- SEO meta tags
- Lazy-loaded routes

### Admin Panel ✅
- Production build with Vuetify components
- Dashboard with statistics
- Services management
- Assets management
- Use cases management
- Users management
- Settings management
- Responsive design (mobile, tablet, desktop)

### Backend ✅
- FastAPI application
- SQLite database (ready for PostgreSQL)
- JWT authentication
- Admin/Editor/Viewer roles
- Settings API
- Services API
- Assets API
- Use cases API
- Image processing utilities
- Database migrations (Alembic)
- Seeding script

---

## 🔒 Security Checklist

After deployment:

- [ ] Change default admin password
- [ ] Update JWT secret key in `.env`
- [ ] Configure firewall (allow ports 80, 443, 22 only)
- [ ] Set up SSL certificate (Let's Encrypt)
- [ ] Configure fail2ban for SSH protection
- [ ] Set up regular database backups
- [ ] Configure log rotation
- [ ] Update all system packages
- [ ] Disable root SSH login
- [ ] Create non-root deploy user

---

## 🛠️ Troubleshooting

### Frontend not loading
```bash
# Check nginx error log
tail -f /var/log/nginx/error.log

# Check file permissions
ls -la /var/www/html/fibona/
```

### Admin panel 404
```bash
# Check nginx configuration
nginx -t

# Check admin files exist
ls -la /var/www/html/fibona-admin/
```

### Backend API not responding
```bash
# Check backend service status
systemctl status fibona-backend

# Check backend logs
journalctl -u fibona-backend -f

# Test backend directly
curl http://127.0.0.1:8000/health
```

### Database errors
```bash
# Check database file exists
ls -la /var/www/fibona-backend/fibona_cms.db

# Re-seed database
cd /var/www/fibona-backend
source venv/bin/activate
python seed_data.py
```

---

## 📝 Next Steps

1. **Upload deployment package** to server
2. **Extract files** to correct locations
3. **Install Python dependencies**
4. **Configure environment variables**
5. **Seed database**
6. **Setup systemd service**
7. **Configure Nginx**
8. **Test all URLs**
9. **Configure SSL** (optional but recommended)
10. **Set up monitoring** (optional)

---

## 🎉 Deployment Summary

**Status**: ✅ Ready to Deploy
**Package**: fibona-deployment-20251012-131348.tar.gz (2.7 MB)
**Build Time**: October 12, 2025 - 13:13:48
**Includes**:
- Frontend: ✅ Built
- Admin Panel: ✅ Built
- Backend: ✅ Included
- Documentation: ✅ Complete

**Server**: 5.223.41.183
**Deploy Paths**:
- Frontend: /var/www/html/fibona
- Admin: /var/www/html/fibona-admin
- Backend: /var/www/fibona-backend

---

For questions or issues, refer to:
- `SERVER-DEPLOYMENT-GUIDE.md`
- `SETUP-YOUR-SERVER.md`
- `DEPLOYMENT-PASSWORD-GUIDE.md`

**Deployment Date**: October 12, 2025
**Prepared By**: AI Assistant

