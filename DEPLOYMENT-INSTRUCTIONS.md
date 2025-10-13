# 🚀 Fibona Server Deployment Instructions

**Deployment Package**: `fibona-deployment-20251012-161029.tar.gz`  
**Date**: October 12, 2025  
**Server**: 5.223.41.183

---

## 📋 Recent Changes Included

This deployment includes the following improvements:

### ✅ Frontend Improvements
1. **Cache Management** 
   - Reduced cache TTL to 30 seconds in development
   - Added `FibonaCache.clear()` console command for debugging
   - Added pattern-based cache clearing
   
2. **Router Enhancements**
   - Auto-scroll to top on page navigation
   - Smooth scroll animation
   - Restore scroll position on back button

3. **i18n Completeness**
   - Added missing awards section translations (Persian & English)
   - Fixed all console warnings

### ✅ Admin Panel Improvements
1. **Enhanced Slug Validation**
   - Interactive slug helper component
   - Auto-generation from title
   - Clear format examples and feedback
   - Common mistakes prevention

2. **Responsive Design**
   - Mobile-optimized sidebar
   - Hamburger menu for tablets/laptops (<1280px)
   - Rail mode for tablet screens
   - Improved mobile layouts for all pages

3. **Toast Notifications**
   - Bold font for better visibility
   - Improved user feedback

### ✅ Backend Improvements
1. **CORS Configuration**
   - Supports all frontend development ports (5173-5177)
   - Supports all admin panel ports (3001-3005)

2. **Settings API**
   - Real data loading (no mock fallback)
   - Proper save functionality

---

## 🎯 Deployment Steps

### Step 1: Upload Package to Server

```bash
# From your local machine
scp fibona-deployment-20251012-161029.tar.gz root@5.223.41.183:/tmp/
```

### Step 2: SSH into Server

```bash
ssh root@5.223.41.183
```

### Step 3: Extract and Deploy

```bash
# Navigate to temp directory
cd /tmp

# Extract the package
tar -xzf fibona-deployment-20251012-161029.tar.gz

# Deploy Frontend
echo "📦 Deploying Frontend..."
rm -rf /var/www/html/fibona/*
cp -r dist/* /var/www/html/fibona/
chown -R www-data:www-data /var/www/html/fibona
chmod -R 755 /var/www/html/fibona
echo "✅ Frontend deployed"

# Deploy Admin Panel
echo "📦 Deploying Admin Panel..."
rm -rf /var/www/html/fibona-admin/*
cp -r admin/dist/* /var/www/html/fibona-admin/
chown -R www-data:www-data /var/www/html/fibona-admin
chmod -R 755 /var/www/html/fibona-admin
echo "✅ Admin Panel deployed"

# Deploy Backend
echo "📦 Deploying Backend..."
rsync -av --exclude='venv' --exclude='__pycache__' --exclude='*.pyc' --exclude='.env' --exclude='*.db' backend/ /var/www/fibona-backend/
chown -R root:root /var/www/fibona-backend
echo "✅ Backend deployed"
```

### Step 4: Restart Backend Service

```bash
systemctl restart fibona-backend
systemctl status fibona-backend
```

### Step 5: Verify Deployment

```bash
# Check Frontend
curl -I http://5.223.41.183/

# Check Admin Panel
curl -I http://5.223.41.183/panel/

# Check Backend API
curl http://5.223.41.183/api/v1/health
```

---

## 🔧 Post-Deployment Configuration

### Backend Environment Variables

Ensure `/var/www/fibona-backend/.env` has the correct production values:

```bash
# Edit the .env file
nano /var/www/fibona-backend/.env
```

Key variables to check:
```env
DEBUG=false
FRONTEND_ORIGIN=http://5.223.41.183,https://yourdomain.com
DATABASE_URL=sqlite:///./fibona_cms.db
JWT_SECRET_KEY=your-production-secret-key-here
```

After updating, restart the backend:
```bash
systemctl restart fibona-backend
```

---

## 📊 Verification Checklist

- [ ] Frontend loads at `http://5.223.41.183/`
- [ ] Admin panel loads at `http://5.223.41.183/panel/`
- [ ] Backend health check returns `{"status":"healthy"}`
- [ ] Can login to admin panel with `admin@fibona.com` / `admin123`
- [ ] Services display correctly on frontend
- [ ] No console errors in browser
- [ ] YekanBakh fonts load correctly
- [ ] Scroll-to-top works on navigation
- [ ] Cache expires after 30 seconds in development (5 minutes in production)

---

## 🆘 Troubleshooting

### Frontend/Admin Not Loading
```bash
# Check Nginx configuration
nginx -t
systemctl restart nginx
```

### Backend API Errors
```bash
# Check service logs
journalctl -u fibona-backend -n 50 --no-pager

# Check if service is running
systemctl status fibona-backend

# Restart if needed
systemctl restart fibona-backend
```

### Database Issues
```bash
cd /var/www/fibona-backend
source venv/bin/activate
python seed_data.py  # Re-seed if needed
```

---

## 📝 Important Notes

1. **Cache Clearing**: If changes don't appear immediately on the frontend, clear the browser cache or wait 30 seconds (development) or 5 minutes (production)

2. **Admin Access**: Default credentials are `admin@fibona.com` / `admin123` - **change these in production!**

3. **CORS**: The backend is configured to accept requests from the server IP. Update `FRONTEND_ORIGIN` if deploying to a custom domain.

4. **Fonts**: YekanBakh fonts are included and will load automatically.

---

## 🔗 Server URLs

- **Frontend**: http://5.223.41.183/
- **Admin Panel**: http://5.223.41.183/panel/
- **Backend API**: http://5.223.41.183/api/v1/
- **API Docs**: http://5.223.41.183/docs

---

## 📞 Support

For deployment issues, refer to:
- `DIRECT-DEPLOYMENT-COMPLETE.md`
- `SERVER-DEPLOYMENT-GUIDE.md`
- `TROUBLESHOOTING.md` in the docs folder

---

**Deployment prepared**: October 12, 2025, 4:10 PM  
**Package size**: 3.0 MB  
**Ready to deploy!** 🎉

