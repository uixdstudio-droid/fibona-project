# 🚀 Quick Server Setup for Your Fibona Deployment

**Your Server Details:**
- **IP:** `5.223.41.183`
- **Username:** `root`
- **Password:** `kjb9zb7egijreghk2shg`

---

## 🔧 Step 1: Connect to Your Server

```bash
ssh root@5.223.41.183
# Password: kjb9zb7egijreghk2shg
```

---

## 🛠️ Step 2: Run Server Setup Script

Once connected to your server, run these commands:

```bash
# Update system
apt update && apt upgrade -y

# Install required software
apt install -y nginx python3.11 python3.11-venv python3-pip rsync curl git

# Create deployment directories
mkdir -p /var/www/html/fibona
mkdir -p /var/www/html/fibona-admin
mkdir -p /var/www/fibona-backend

# Set permissions
chown -R www-data:www-data /var/www/html/fibona
chown -R www-data:www-data /var/www/html/fibona-admin
chown -R root:root /var/www/fibona-backend
chmod -R 755 /var/www/html/fibona
chmod -R 755 /var/www/html/fibona-admin
chmod -R 755 /var/www/fibona-backend

# Create a placeholder index.html for testing
echo "<h1>Fibona Frontend - Ready for Deployment</h1>" > /var/www/html/fibona/index.html
echo "<h1>Fibona Admin - Ready for Deployment</h1>" > /var/www/html/fibona-admin/index.html

echo "✅ Server setup complete!"
```

---

## 🌐 Step 3: Configure Nginx

```bash
# Create frontend site config
cat > /etc/nginx/sites-available/fibona-frontend << 'EOF'
server {
    listen 80;
    server_name 5.223.41.183 fibona.com www.fibona.com;
    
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
EOF

# Create admin site config
cat > /etc/nginx/sites-available/fibona-admin << 'EOF'
server {
    listen 80;
    server_name admin.5.223.41.183 admin.fibona.com;
    
    root /var/www/html/fibona-admin;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

# Create backend API config
cat > /etc/nginx/sites-available/fibona-backend << 'EOF'
upstream fibona_backend {
    server 127.0.0.1:8000;
}

server {
    listen 80;
    server_name api.5.223.41.183 api.fibona.com;
    
    client_max_body_size 100M;
    
    location / {
        proxy_pass http://fibona_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
EOF

# Enable sites
ln -sf /etc/nginx/sites-available/fibona-frontend /etc/nginx/sites-enabled/
ln -sf /etc/nginx/sites-available/fibona-admin /etc/nginx/sites-enabled/
ln -sf /etc/nginx/sites-available/fibona-backend /etc/nginx/sites-enabled/

# Remove default site
rm -f /etc/nginx/sites-enabled/default

# Test and restart nginx
nginx -t && systemctl restart nginx && systemctl enable nginx

echo "✅ Nginx configured!"
```

---

## 🔑 Step 4: Generate SSH Key for GitHub Actions

```bash
# Generate SSH key for GitHub Actions
ssh-keygen -t ed25519 -C "github-actions@fibona" -f /root/.ssh/github_actions_fibona -N ""

# Add to authorized_keys
cat /root/.ssh/github_actions_fibona.pub >> /root/.ssh/authorized_keys

# Set correct permissions
chmod 600 /root/.ssh/authorized_keys
chmod 600 /root/.ssh/github_actions_fibona
chmod 700 /root/.ssh

# Display the private key (copy this for GitHub secret)
echo "=== COPY THIS PRIVATE KEY FOR GITHUB SECRET ==="
cat /root/.ssh/github_actions_fibona
echo "=== END OF PRIVATE KEY ==="

echo "✅ SSH key generated!"
```

---

## 🧪 Step 5: Test Server Setup

```bash
# Test nginx
curl -I http://5.223.41.183
# Should return 200 OK

# Test admin
curl -I http://5.223.41.183:8080
# Should return 200 OK (if you want admin on different port)

echo "✅ Server tests complete!"
```

---

## 📋 Step 6: GitHub Secrets Configuration

Go to: **https://github.com/oshaghisina/New-Fibona/settings/secrets/actions**

Add these secrets:

### Required Secrets:

```
Name: SSH_PRIVATE_KEY
Value: [Paste the private key from Step 4]

Name: SERVER_HOST
Value: 5.223.41.183

Name: SSH_USER
Value: root

Name: FRONTEND_DEPLOY_PATH
Value: /var/www/html/fibona

Name: ADMIN_DEPLOY_PATH
Value: /var/www/html/fibona-admin

Name: BACKEND_DEPLOY_PATH
Value: /var/www/fibona-backend

Name: POST_DEPLOY_COMMANDS
Value: cd /var/www/fibona-backend && python3.11 -m venv venv && source venv/bin/activate && pip install -r requirements.txt && alembic upgrade head && systemctl restart fibona-backend || echo "Backend not ready yet"

Name: HEALTH_CHECK_URL
Value: http://5.223.41.183
```

---

## 🚀 Step 7: Deploy!

Once secrets are added:

```bash
# From your local machine
cd "/Users/sinaoshaghi/Projects/Fibona Website/Fibona-website"
git add .
git commit -m "test: trigger server deployment"
git push origin master
```

**GitHub Actions will automatically:**
1. Build frontend and admin
2. Deploy to your server via SSH
3. Run post-deploy commands
4. Verify health check

---

## 🔍 Step 8: Verify Deployment

After deployment completes:

```bash
# Check frontend
curl http://5.223.41.183
# Should show your Fibona website

# Check admin
curl http://5.223.41.183/admin
# Should show your admin panel

# Check GitHub Actions
# Go to: https://github.com/oshaghisina/New-Fibona/actions
# Look for "Deploy to Server" workflow
```

---

## 🛡️ Step 9: Security (Optional but Recommended)

```bash
# Change SSH password
passwd

# Setup firewall
ufw allow ssh
ufw allow 80
ufw allow 443
ufw --force enable

# Install fail2ban
apt install fail2ban -y
systemctl enable fail2ban
systemctl start fail2ban

echo "✅ Security hardening complete!"
```

---

## 📊 Quick Reference

### Your Server URLs:
- **Frontend:** http://5.223.41.183
- **Admin:** http://5.223.41.183/admin (or separate subdomain)
- **API:** http://5.223.41.183/api (when backend is deployed)

### GitHub Actions:
- **Workflow:** https://github.com/oshaghisina/New-Fibona/actions
- **Manual Deploy:** Actions → Deploy to Server → Run workflow

### Server Management:
```bash
# SSH into server
ssh root@5.223.41.183

# Check nginx status
systemctl status nginx

# Check logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log

# Restart nginx
systemctl restart nginx
```

---

## ✅ Checklist

- [ ] Connected to server via SSH
- [ ] Ran server setup commands
- [ ] Configured Nginx
- [ ] Generated SSH key
- [ ] Added GitHub secrets
- [ ] Triggered deployment
- [ ] Verified deployment works
- [ ] Applied security hardening (optional)

---

**Your server is ready for automated deployment!** 🎉

**Next:** Add the GitHub secrets and push to master to trigger your first deployment!
