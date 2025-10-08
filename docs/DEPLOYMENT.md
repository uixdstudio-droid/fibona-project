# Deployment Guide

This guide covers deploying the Fibona platform to production.

## 🌐 Production Environment

- **Website**: http://5.223.41.183
- **Admin Panel**: http://5.223.41.183/panel
- **Server**: Ubuntu 20.04 LTS

## 🚀 Automated Deployment (Recommended)

GitHub Actions automatically deploys on push to `master` branch.

### Prerequisites

1. GitHub Secrets configured:
   - `SERVER_HOST`: 5.223.41.183
   - `SERVER_USER`: root
   - `SERVER_PASSWORD`: [configured]
   - `SERVER_PORT`: 22

2. Workflow triggers:
   - Push to `master` or `main`
   - Manual workflow dispatch

### Deployment Process

1. Push changes to master:
   ```bash
   git push origin master
   ```

2. Monitor deployment:
   - Go to: https://github.com/oshaghisina/New-Fibona/actions
   - Check workflow status
   - Review logs if needed

3. Verify deployment:
   - Frontend: http://5.223.41.183
   - Admin: http://5.223.41.183/panel

## 📦 Manual Deployment

### Build Locally

```bash
# Frontend
cd Fibona-website
pnpm build

# Admin
cd ../admin
pnpm build

# Backend
cd ../Fibona-website/backend
pip install -r requirements.txt
```

### Deploy to Server

```bash
# Copy files
sshpass -p "PASSWORD" rsync -avz ./Fibona-website/dist/ root@5.223.41.183:/var/www/html/fibona/
sshpass -p "PASSWORD" rsync -avz ./admin/dist/ root@5.223.41.183:/var/www/html/fibona-admin/

# Set permissions
ssh root@5.223.41.183 "chown -R www-data:www-data /var/www/html/fibona /var/www/html/fibona-admin"

# Reload nginx
ssh root@5.223.41.183 "systemctl reload nginx"
```

## 🔧 Server Configuration

### Nginx Configuration

Frontend (`/etc/nginx/sites-available/fibona-frontend`):
```nginx
server {
    listen 80;
    server_name 5.223.41.183;
    
    root /var/www/html/fibona;
    index index.html;
    
    location /panel {
        alias /var/www/html/fibona-admin;
        try_files $uri $uri/ /panel/index.html;
    }
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### SSL/HTTPS (Future)

1. Install Certbot
2. Obtain certificate
3. Update nginx configuration
4. Configure auto-renewal

## 🔄 Rollback Procedure

If deployment fails:

1. Check GitHub Actions logs
2. Identify the issue
3. Fix and redeploy, or:
4. Revert to previous commit:
   ```bash
   git revert HEAD
   git push origin master
   ```

## 📊 Post-Deployment Checks

- [ ] Website loads (http://5.223.41.183)
- [ ] Admin panel accessible (/panel)
- [ ] API responding (if applicable)
- [ ] No console errors
- [ ] All pages load correctly
- [ ] Forms submit successfully

## 🐛 Troubleshooting

### Deployment Failed
- Check GitHub Actions logs
- Verify server credentials
- Check server disk space
- Review nginx error logs

### Website Not Loading
- Check nginx status: `systemctl status nginx`
- Review nginx logs: `/var/log/nginx/error.log`
- Verify file permissions
- Check DNS/firewall

### Admin Panel 404
- Verify nginx configuration
- Check file paths
- Reload nginx
- Review deployment logs

## 📝 Maintenance

### Regular Tasks
- Update dependencies monthly
- Review security advisories
- Monitor disk space
- Backup database weekly
- Review logs for errors

### Emergency Contacts
- DevOps Lead: [contact info]
- Server Provider: [contact info]
