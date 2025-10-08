#!/bin/bash

# Fibona Server Setup Script
# Run this on your server: 5.223.41.183

set -e

echo "🚀 Setting up Fibona server deployment..."

# Update system
echo "📦 Updating system packages..."
apt update && apt upgrade -y

# Install required software
echo "🔧 Installing required software..."
apt install -y nginx python3.11 python3.11-venv python3-pip rsync curl git

# Create deployment directories
echo "📁 Creating deployment directories..."
mkdir -p /var/www/html/fibona
mkdir -p /var/www/html/fibona-admin
mkdir -p /var/www/fibona-backend

# Set permissions
echo "🔐 Setting permissions..."
chown -R www-data:www-data /var/www/html/fibona
chown -R www-data:www-data /var/www/html/fibona-admin
chown -R root:root /var/www/fibona-backend
chmod -R 755 /var/www/html/fibona
chmod -R 755 /var/www/html/fibona-admin
chmod -R 755 /var/www/fibona-backend

# Create placeholder files
echo "📄 Creating placeholder files..."
echo "<h1>Fibona Frontend - Ready for Deployment</h1><p>Deployed at $(date)</p>" > /var/www/html/fibona/index.html
echo "<h1>Fibona Admin - Ready for Deployment</h1><p>Deployed at $(date)</p>" > /var/www/html/fibona-admin/index.html

# Configure Nginx
echo "🌐 Configuring Nginx..."

# Frontend config
cat > /etc/nginx/sites-available/fibona-frontend << 'EOF'
server {
    listen 80;
    server_name 5.223.41.183 fibona.com www.fibona.com;
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
    
    # Admin panel at /panel/
    location /panel/ {
        alias /var/www/html/fibona-admin/;
        try_files $uri $uri/ /panel/index.html;
        
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
    
    # Main frontend
    location / {
        root /var/www/html/fibona;
        index index.html;
        try_files $uri $uri/ /index.html;
        
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
EOF

# Admin config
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

# Backend config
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
echo "🔗 Enabling Nginx sites..."
ln -sf /etc/nginx/sites-available/fibona-frontend /etc/nginx/sites-enabled/
ln -sf /etc/nginx/sites-available/fibona-admin /etc/nginx/sites-enabled/
ln -sf /etc/nginx/sites-available/fibona-backend /etc/nginx/sites-enabled/

# Remove default site
rm -f /etc/nginx/sites-enabled/default

# Test and restart nginx
echo "🔄 Testing and restarting Nginx..."
nginx -t && systemctl restart nginx && systemctl enable nginx

# Generate SSH key for GitHub Actions
echo "🔑 Generating SSH key for GitHub Actions..."
ssh-keygen -t ed25519 -C "github-actions@fibona" -f /root/.ssh/github_actions_fibona -N ""

# Add to authorized_keys
cat /root/.ssh/github_actions_fibona.pub >> /root/.ssh/authorized_keys

# Set correct permissions
chmod 600 /root/.ssh/authorized_keys
chmod 600 /root/.ssh/github_actions_fibona
chmod 700 /root/.ssh

# Test server
echo "🧪 Testing server setup..."
curl -s -o /dev/null -w "Frontend: HTTP %{http_code}\n" http://5.223.41.183

echo ""
echo "✅ Server setup complete!"
echo ""
echo "🔑 COPY THIS PRIVATE KEY FOR GITHUB SECRET:"
echo "================================================"
cat /root/.ssh/github_actions_fibona
echo "================================================"
echo ""
echo "📋 GitHub Secrets to Add:"
echo "SSH_PRIVATE_KEY: [Paste the key above]"
echo "SERVER_HOST: 5.223.41.183"
echo "SSH_USER: root"
echo "FRONTEND_DEPLOY_PATH: /var/www/html/fibona"
echo "ADMIN_DEPLOY_PATH: /var/www/html/fibona-admin"
echo "BACKEND_DEPLOY_PATH: /var/www/fibona-backend"
echo "POST_DEPLOY_COMMANDS: cd /var/www/fibona-backend && python3.11 -m venv venv && source venv/bin/activate && pip install -r requirements.txt && alembic upgrade head && systemctl restart fibona-backend || echo 'Backend not ready yet'"
echo "HEALTH_CHECK_URL: http://5.223.41.183"
echo ""
echo "🌐 Your server is ready at: http://5.223.41.183"
echo "🚀 Add the secrets to GitHub and push to master to deploy!"
