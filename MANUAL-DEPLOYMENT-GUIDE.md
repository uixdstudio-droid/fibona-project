# 🚀 Manual Deployment Guide

**Package**: `fibona-deployment-20251013-111045.tar.gz`  
**Size**: 55 MB  
**Date**: October 13, 2025  
**Server**: 5.223.41.183

---

## 📋 What's Included in This Deployment

### ✅ Latest Fixes & Features

**Frontend:**
- ✅ I18n contact email fix (`info{'@'}fibona.com`)
- ✅ Auto scroll-to-top on navigation
- ✅ 30-second cache in development
- ✅ FibonaCache.clear() debug tool
- ✅ All i18n translations (awards, contact)
- ✅ YekanBakh fonts included
- ✅ No console errors

**Admin Panel:**
- ✅ Responsive design (mobile/tablet/desktop)
- ✅ Hamburger menu at <1280px
- ✅ Enhanced slug validation with helper
- ✅ Bold toast notifications
- ✅ Real API data (no mocks)
- ✅ Production API URL configured (`/api`)

**Backend:**
- ✅ CORS configured for server IP
- ✅ Asset URLs updated to `/assets/`
- ✅ Settings API functional
- ✅ All endpoints operational

---

## 🔑 Authentication Issue

The SSH password appears to have changed or authentication is failing. You have two options:

### Option 1: Update Password & Deploy via Script

If you know the current password, you can use the automated deployment script:

```bash
# Update the password in deploy-password.sh, then run:
./deploy-password.sh
```

### Option 2: Manual Deployment (Recommended)

Follow the steps below to manually deploy the package.

---

## 📤 Manual Deployment Steps

### Step 1: Upload Package to Server

**Using SCP (will prompt for password):**
```bash
scp fibona-deployment-20251013-111045.tar.gz root@5.223.41.183:/tmp/
```

**Or using SFTP client:**
- Connect to: `5.223.41.183`
- User: `root`
- Upload `fibona-deployment-20251013-111045.tar.gz` to `/tmp/`

---

### Step 2: Extract and Deploy on Server

SSH into your server:
```bash
ssh root@5.223.41.183
```

Then run these commands:

```bash
# Extract the package
cd /tmp
tar -xzf fibona-deployment-20251013-111045.tar.gz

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

# Sync Backend (optional - only if backend changed)
echo "📦 Syncing Backend..."
rsync -av --exclude='venv' --exclude='__pycache__' --exclude='*.pyc' backend/ /var/www/fibona-backend/
chown -R root:root /var/www/fibona-backend
echo "✅ Backend synced"

# Restart Backend Service
echo "🔄 Restarting backend service..."
systemctl restart fibona-backend
systemctl status fibona-backend --no-pager
echo "✅ Backend restarted"

# Reload Nginx
echo "🔄 Reloading Nginx..."
nginx -t && systemctl reload nginx
echo "✅ Nginx reloaded"

# Cleanup
echo "🧹 Cleaning up..."
rm -rf /tmp/fibona-deployment-20251013-111045.tar.gz
rm -rf /tmp/dist /tmp/admin /tmp/backend
echo "✅ Cleanup complete"

echo ""
echo "════════════════════════════════════════════"
echo "  ✅ DEPLOYMENT COMPLETE!"
echo "════════════════════════════════════════════"
```

---

### Step 3: Verify Deployment

**Check Frontend:**
```bash
curl -I http://5.223.41.183/
```
Should return: `HTTP/1.1 200 OK`

**Check Admin Panel:**
```bash
curl -I http://5.223.41.183/panel/
```
Should return: `HTTP/1.1 200 OK`

**Check Backend:**
```bash
curl http://5.223.41.183/health
```
Should return: `{"status":"healthy"}`

**Check Assets:**
```bash
curl -I http://5.223.41.183/assets/hero-marine-services.jpg
```
Should return: `HTTP/1.1 200 OK`

---

## 🌐 Your Live Applications

After deployment, your applications will be available at:

**Frontend:**
- http://5.223.41.183/
- http://5.223.41.183/fa/contact ← Email i18n fixed!
- http://5.223.41.183/en/contact

**Admin Panel:**
- http://5.223.41.183/panel/
- Login: `admin@fibona.com` / `admin123`

**Backend API:**
- http://5.223.41.183/api/v1/
- http://5.223.41.183/health
- http://5.223.41.183/docs

---

## 🔐 Security Reminder

After deployment, remember to:

1. **Change Admin Password:**
   - Login to admin panel
   - Go to Users → Edit admin user
   - Change from `admin123` to a strong password

2. **Update JWT Secret Key:**
   ```bash
   ssh root@5.223.41.183
   nano /var/www/fibona-backend/.env
   # Update: JWT_SECRET_KEY=your-secure-random-key
   systemctl restart fibona-backend
   ```

---

## 🆘 Troubleshooting

### If Frontend Shows Old Content:
1. Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
2. Clear browser cache
3. Check Nginx logs: `tail -f /var/log/nginx/error.log`

### If Admin Panel Can't Connect to API:
1. Check backend is running: `systemctl status fibona-backend`
2. Check backend logs: `journalctl -u fibona-backend -f`
3. Verify CORS in `/var/www/fibona-backend/.env`

### If Images Don't Load:
1. Verify assets directory: `ls -la /var/www/html/fibona/assets/`
2. Check permissions: `ls -la /var/www/html/fibona/`
3. Check Nginx config: `nginx -t`

---

## 📞 Need Help?

If you encounter any issues during deployment, the local development servers are still running:

- **Local Frontend**: http://localhost:5173
- **Local Admin**: http://localhost:3001/panel/
- **Local Backend**: http://localhost:8000

All changes are already active in your local environment for testing!

---

## 🎉 Summary

This deployment package contains all the latest fixes including:
- I18n email format corrections
- Asset loading improvements
- Cache management
- Responsive design
- Enhanced slug validation
- And all previous improvements

Once deployed, your production server will have feature parity with your local development environment.

