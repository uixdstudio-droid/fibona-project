# 🔧 Admin Panel Deployment Fix Guide

## 🚨 Issue
Admin panel at http://5.223.41.183/panel/ is not loading (blank page).

## 🔍 Root Cause
The GitHub Actions deployment workflow is configured but hasn't run successfully because required GitHub Secrets are not set.

## ✅ Solution

### Step 1: Configure GitHub Secrets

Go to your GitHub repository and add these secrets:
https://github.com/oshaghisina/New-Fibona/settings/secrets/actions

**Required Secrets:**

| Secret Name | Value | Description |
|-------------|-------|-------------|
| `SERVER_HOST` | `5.223.41.183` | Production server IP |
| `SSH_USER` | `root` | SSH username |
| `SSH_PORT` | `22` | SSH port (default) |
| `SERVER_PASSWORD` | `[your password]` | Server password |
| `FRONTEND_DEPLOY_PATH` | `/var/www/html/fibona` | Frontend deployment path |
| `ADMIN_DEPLOY_PATH` | `/var/www/html/fibona-admin` | Admin panel deployment path |

**Optional Secrets:**

| Secret Name | Value | Description |
|-------------|-------|-------------|
| `BACKEND_DEPLOY_PATH` | `/var/www/html/fibona-backend` | Backend deployment path (optional) |
| `POST_DEPLOY_COMMANDS` | `chown -R www-data:www-data /var/www/html/fibona /var/www/html/fibona-admin && systemctl reload nginx` | Commands to run after deployment |
| `HEALTH_CHECK_URL` | `http://5.223.41.183` | URL to check after deployment |

### Step 2: How to Add GitHub Secrets

1. Go to: https://github.com/oshaghisina/New-Fibona/settings/secrets/actions
2. Click **"New repository secret"**
3. Enter **Name** (e.g., `SERVER_HOST`)
4. Enter **Value** (e.g., `5.223.41.183`)
5. Click **"Add secret"**
6. Repeat for all required secrets

### Step 3: Trigger Deployment

After adding secrets, trigger deployment by either:

**Option A: Push to Master (Automatic)**
```bash
cd "/Users/sinaoshaghi/Projects/Fibona Website"
git commit --allow-empty -m "fix: trigger admin panel deployment"
git push origin master
```

**Option B: Manual Workflow Dispatch**
1. Go to: https://github.com/oshaghisina/New-Fibona/actions/workflows/deploy-server.yml
2. Click **"Run workflow"**
3. Select environment (staging/production)
4. Click **"Run workflow"**

### Step 4: Monitor Deployment

1. Go to: https://github.com/oshaghisina/New-Fibona/actions
2. Click on the latest "Deploy to Server" workflow
3. Watch the progress:
   - ✅ Build Frontend
   - ✅ Build Admin Panel
   - ✅ Deploy to Server

### Step 5: Verify Admin Panel

After deployment completes:
1. Visit: http://5.223.41.183/panel/
2. Admin panel should load correctly
3. You should see the login page

## 🔧 Alternative: Manual Deployment (If GitHub Actions Fails)

If you need to deploy manually right now:

```bash
# 1. Build admin panel locally
cd "/Users/sinaoshaghi/Projects/Fibona Website/admin"
pnpm install
pnpm build

# 2. Deploy to server (you'll need sshpass or use SCP)
# Replace PASSWORD with your actual password
sshpass -p "PASSWORD" rsync -avz --delete ./dist/ root@5.223.41.183:/var/www/html/fibona-admin/

# 3. Set permissions
sshpass -p "PASSWORD" ssh root@5.223.41.183 "chown -R www-data:www-data /var/www/html/fibona-admin && systemctl reload nginx"
```

## 🧪 Testing

After deployment, test:

1. **Admin Panel Loads:**
   ```bash
   curl -I http://5.223.41.183/panel/
   # Should return: HTTP/1.1 200 OK
   ```

2. **Assets Load:**
   ```bash
   curl -I http://5.223.41.183/assets/index-[hash].js
   # Should return: HTTP/1.1 200 OK
   ```

3. **Login Page:**
   - Open http://5.223.41.183/panel/ in browser
   - Should see Vuetify login form
   - No console errors

## 🔍 Troubleshooting

### Issue: Deployment fails with "Permission denied"
**Solution:** Check `SERVER_PASSWORD` secret is correct

### Issue: Files deployed but page still blank
**Solution:** Check nginx configuration:
```bash
ssh root@5.223.41.183 "nginx -t && systemctl status nginx"
```

### Issue: Assets not loading (404 errors)
**Solution:** Check file permissions:
```bash
ssh root@5.223.41.183 "ls -la /var/www/html/fibona-admin"
```

### Issue: Admin panel shows 404
**Solution:** Check nginx `/panel` location block exists

## 📋 Checklist

- [ ] All GitHub Secrets configured
- [ ] Deployment workflow triggered
- [ ] Workflow completed successfully
- [ ] Admin panel loads at http://5.223.41.183/panel/
- [ ] Login page appears
- [ ] No console errors
- [ ] Assets load correctly

## 🎯 Expected Result

After following these steps:
- ✅ http://5.223.41.183 → Frontend website (working)
- ✅ http://5.223.41.183/panel/ → Admin panel login (working)
- ✅ Automatic deployment on every push to master

## 🔗 Resources

- **GitHub Actions**: https://github.com/oshaghisina/New-Fibona/actions
- **Workflow File**: `.github/workflows/deploy-server.yml`
- **Deployment Docs**: `docs/DEPLOYMENT.md`
- **Server Setup**: nginx configuration at `/etc/nginx/sites-available/fibona-frontend`

---

**Need Help?**
Check the deployment logs in GitHub Actions or run `./scripts/status-report.sh` locally.

