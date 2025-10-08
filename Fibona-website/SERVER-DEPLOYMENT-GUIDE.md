# 🚀 Direct Server Deployment Guide

**For deploying to your own server (VPS, dedicated server, etc.)**

---

## 📋 Required GitHub Secrets

Add these in: **GitHub → Settings → Secrets and variables → Actions**

### **Minimal Required (4 secrets)**

| Secret Name | Description | Example |
|-------------|-------------|---------|
| `SSH_PRIVATE_KEY` | Your SSH private key | Contents of `~/.ssh/id_rsa` |
| `SERVER_HOST` | Your server IP or domain | `123.45.67.89` or `fibona.com` |
| `SSH_USER` | SSH username | `ubuntu` or `root` |
| `FRONTEND_DEPLOY_PATH` | Frontend destination path | `/var/www/fibona-frontend` |

### **Optional Secrets**

| Secret Name | Description | Default/Example |
|-------------|-------------|-----------------|
| `SSH_PORT` | SSH port if not 22 | `22` |
| `ADMIN_DEPLOY_PATH` | Admin panel path | `/var/www/fibona-admin` |
| `BACKEND_DEPLOY_PATH` | Backend code path (optional) | `/var/www/fibona-backend` |
| `POST_DEPLOY_COMMANDS` | Commands to run after deploy | See examples below |
| `HEALTH_CHECK_URL` | URL to verify deployment | `https://fibona.com/api/health` |

---

## 🔐 Step 1: Generate SSH Key for GitHub Actions

On your **local machine**:

```bash
# Generate a dedicated SSH key for GitHub Actions
ssh-keygen -t ed25519 -C "github-actions@fibona" -f ~/.ssh/github_actions_fibona

# Copy the PUBLIC key
cat ~/.ssh/github_actions_fibona.pub
```

On your **server**:

```bash
# SSH into your server
ssh your-user@your-server

# Add the public key to authorized_keys
echo "YOUR_PUBLIC_KEY_HERE" >> ~/.ssh/authorized_keys

# Set correct permissions
chmod 600 ~/.ssh/authorized_keys
chmod 700 ~/.ssh
```

Back on your **local machine**:

```bash
# Copy the PRIVATE key (to add as GitHub secret)
cat ~/.ssh/github_actions_fibona
# Copy the entire output including -----BEGIN/END-----
```

---

## 🔧 Step 2: Add GitHub Secrets

1. Go to: **https://github.com/oshaghisina/New-Fibona/settings/secrets/actions**
2. Click **New repository secret**
3. Add each secret:

### Example Configuration

```
Name: SSH_PRIVATE_KEY
Value: 
-----BEGIN OPENSSH PRIVATE KEY-----
... (paste your entire private key here) ...
-----END OPENSSH PRIVATE KEY-----

Name: SERVER_HOST
Value: fibona.yourserver.com

Name: SSH_USER
Value: ubuntu

Name: SSH_PORT (optional)
Value: 22

Name: FRONTEND_DEPLOY_PATH
Value: /var/www/html/fibona

Name: ADMIN_DEPLOY_PATH
Value: /var/www/html/fibona-admin

Name: BACKEND_DEPLOY_PATH (optional)
Value: /var/www/fibona-backend

Name: POST_DEPLOY_COMMANDS (optional)
Value: cd /var/www/fibona-backend && source venv/bin/activate && pip install -r requirements.txt && alembic upgrade head && sudo systemctl restart fibona-backend

Name: HEALTH_CHECK_URL (optional)
Value: https://fibona.com/api/v1/health
```

---

## 🖥️ Step 3: Server Setup

### Install Required Software

```bash
# SSH into your server
ssh your-user@your-server

# Update system
sudo apt update && sudo apt upgrade -y

# Install Nginx (or Apache)
sudo apt install nginx -y

# Install Node.js (for backend services if needed)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install Python (for backend)
sudo apt install python3.11 python3.11-venv python3-pip -y

# Install rsync (usually pre-installed)
sudo apt install rsync -y
```

### Create Deployment Directories

```bash
# Create directories
sudo mkdir -p /var/www/html/fibona
sudo mkdir -p /var/www/html/fibona-admin
sudo mkdir -p /var/www/fibona-backend

# Set ownership to your SSH user
sudo chown -R $USER:$USER /var/www/html/fibona
sudo chown -R $USER:$USER /var/www/html/fibona-admin
sudo chown -R $USER:$USER /var/www/fibona-backend

# Set permissions
chmod 755 /var/www/html/fibona
chmod 755 /var/www/html/fibona-admin
chmod 755 /var/www/fibona-backend
```

---

## 🌐 Step 4: Configure Nginx

### Frontend Configuration

```bash
sudo nano /etc/nginx/sites-available/fibona-frontend
```

```nginx
server {
    listen 80;
    server_name fibona.com www.fibona.com;
    
    root /var/www/html/fibona;
    index index.html;
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Admin Panel Configuration

```bash
sudo nano /etc/nginx/sites-available/fibona-admin
```

```nginx
server {
    listen 80;
    server_name admin.fibona.com;
    
    root /var/www/html/fibona-admin;
    index index.html;
    
    # Basic auth for extra security (optional)
    # auth_basic "Admin Access";
    # auth_basic_user_file /etc/nginx/.htpasswd;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Backend API Configuration

```bash
sudo nano /etc/nginx/sites-available/fibona-backend
```

```nginx
upstream fibona_backend {
    server 127.0.0.1:8000;
}

server {
    listen 80;
    server_name api.fibona.com;
    
    client_max_body_size 100M;
    
    location / {
        proxy_pass http://fibona_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Enable Sites

```bash
# Enable sites
sudo ln -s /etc/nginx/sites-available/fibona-frontend /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/fibona-admin /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/fibona-backend /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

---

## 🔒 Step 5: Setup SSL (Let's Encrypt)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificates
sudo certbot --nginx -d fibona.com -d www.fibona.com
sudo certbot --nginx -d admin.fibona.com
sudo certbot --nginx -d api.fibona.com

# Auto-renewal is configured automatically
# Test renewal
sudo certbot renew --dry-run
```

---

## 🐍 Step 6: Setup Backend Service (SystemD)

```bash
sudo nano /etc/systemd/system/fibona-backend.service
```

```ini
[Unit]
Description=Fibona Backend API
After=network.target

[Service]
Type=simple
User=ubuntu
WorkingDirectory=/var/www/fibona-backend
Environment="PATH=/var/www/fibona-backend/venv/bin"
ExecStart=/var/www/fibona-backend/venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

```bash
# Initial backend setup
cd /var/www/fibona-backend
python3.11 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Run migrations
alembic upgrade head

# Start and enable service
sudo systemctl daemon-reload
sudo systemctl start fibona-backend
sudo systemctl enable fibona-backend

# Check status
sudo systemctl status fibona-backend
```

---

## 📊 Step 7: Post-Deploy Commands Examples

### Example 1: Backend Only

```bash
# Set as POST_DEPLOY_COMMANDS secret:
cd /var/www/fibona-backend && source venv/bin/activate && pip install -r requirements.txt && alembic upgrade head && sudo systemctl restart fibona-backend
```

### Example 2: Full Stack

```bash
# Set as POST_DEPLOY_COMMANDS secret:
cd /var/www/fibona-backend && source venv/bin/activate && pip install -r requirements.txt && alembic upgrade head && sudo systemctl restart fibona-backend && sudo systemctl reload nginx && echo "Deployment complete at $(date)" >> /var/log/fibona-deploy.log
```

### Example 3: With Cache Clear

```bash
# Set as POST_DEPLOY_COMMANDS secret:
cd /var/www/fibona-backend && source venv/bin/activate && pip install -r requirements.txt && alembic upgrade head && sudo systemctl restart fibona-backend && sudo rm -rf /var/cache/nginx/* && sudo systemctl reload nginx
```

---

## 🚀 Step 8: Deploy!

### Automatic Deployment (on push to master)

```bash
# Just push to master
git push origin master

# GitHub Actions will automatically:
# 1. Build frontend
# 2. Build admin
# 3. Deploy to your server
# 4. Run post-deploy commands
# 5. Verify health check
```

### Manual Deployment (workflow_dispatch)

1. Go to: **https://github.com/oshaghisina/New-Fibona/actions**
2. Click **Deploy to Server** workflow
3. Click **Run workflow**
4. Select environment (staging/production)
5. Click **Run workflow**

---

## 🧪 Step 9: Verify Deployment

### Check Frontend

```bash
curl -I https://fibona.com
# Should return 200 OK
```

### Check Admin

```bash
curl -I https://admin.fibona.com
# Should return 200 OK
```

### Check Backend API

```bash
curl https://api.fibona.com/api/v1/health
# Should return {"status": "healthy"}
```

### Check Server Logs

```bash
# SSH into server
ssh your-user@your-server

# Nginx access logs
sudo tail -f /var/log/nginx/access.log

# Nginx error logs
sudo tail -f /var/log/nginx/error.log

# Backend logs
sudo journalctl -u fibona-backend -f
```

---

## 🔧 Troubleshooting

### Deployment Fails: SSH Connection

```bash
# Test SSH connection locally
ssh -i ~/.ssh/github_actions_fibona your-user@your-server

# Check SSH key permissions
chmod 600 ~/.ssh/github_actions_fibona
```

### Frontend/Admin Not Loading

```bash
# Check Nginx status
sudo systemctl status nginx

# Check file permissions
ls -la /var/www/html/fibona
ls -la /var/www/html/fibona-admin

# Check Nginx error logs
sudo tail -f /var/log/nginx/error.log
```

### Backend Not Running

```bash
# Check service status
sudo systemctl status fibona-backend

# Check logs
sudo journalctl -u fibona-backend -n 50

# Restart service
sudo systemctl restart fibona-backend

# Check if port is listening
sudo netstat -tulpn | grep 8000
```

### Permission Denied

```bash
# Fix directory ownership
sudo chown -R $USER:$USER /var/www/html/fibona
sudo chown -R $USER:$USER /var/www/html/fibona-admin
sudo chown -R $USER:$USER /var/www/fibona-backend

# Fix permissions
chmod -R 755 /var/www/html/fibona
chmod -R 755 /var/www/html/fibona-admin
```

---

## 📊 Monitoring & Maintenance

### Setup Log Rotation

```bash
sudo nano /etc/logrotate.d/fibona
```

```
/var/log/fibona-deploy.log {
    daily
    missingok
    rotate 14
    compress
    notifempty
    create 0644 ubuntu ubuntu
}
```

### Monitor Disk Space

```bash
# Check disk usage
df -h

# Check largest directories
du -sh /var/www/* | sort -h

# Clean old deployments if needed
# (GitHub artifacts are automatically cleaned after 1 day)
```

### Database Backups

```bash
# Add to crontab
crontab -e

# Backup database daily at 2 AM
0 2 * * * cd /var/www/fibona-backend && source venv/bin/activate && python -c "import shutil; shutil.copy('fibona_cms.db', 'backups/fibona_cms_$(date +\%Y\%m\%d).db')"
```

---

## ✅ Deployment Checklist

- [ ] SSH key generated and added to server
- [ ] GitHub secrets configured (SSH_PRIVATE_KEY, SERVER_HOST, etc.)
- [ ] Server directories created with correct permissions
- [ ] Nginx installed and configured
- [ ] SSL certificates obtained (Let's Encrypt)
- [ ] Backend systemd service created and running
- [ ] Post-deploy commands configured
- [ ] Health check URL configured
- [ ] First deployment tested and successful
- [ ] Logs monitoring setup
- [ ] Backup strategy implemented

---

## 🎯 Quick Reference

### Required Secrets (Minimal)
1. `SSH_PRIVATE_KEY` - Your SSH private key
2. `SERVER_HOST` - Server IP/domain
3. `SSH_USER` - SSH username
4. `FRONTEND_DEPLOY_PATH` - Where to deploy frontend

### Optional But Recommended
5. `ADMIN_DEPLOY_PATH` - Where to deploy admin
6. `BACKEND_DEPLOY_PATH` - Where to deploy backend
7. `POST_DEPLOY_COMMANDS` - Commands after deployment
8. `HEALTH_CHECK_URL` - Verify deployment success

### Server Setup
- Ubuntu 20.04+ or similar
- Nginx or Apache
- Python 3.11+ for backend
- rsync installed
- Proper firewall rules (80, 443, SSH port)

---

**Your direct server deployment is now ready!** 🚀

No Netlify, No Vercel - Just your own server with full control!
