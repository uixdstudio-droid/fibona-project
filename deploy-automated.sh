#!/bin/bash

# Automated Fibona Deployment Script
# This script deploys the application to the server in one command

set -e

SERVER_HOST="5.223.41.183"
SERVER_USER="root"
SERVER_PASS="kjb9zb7egijreghk2shg"
PACKAGE_NAME="fibona-deployment-20251013-111045.tar.gz"

echo "════════════════════════════════════════════════════════════════════"
echo "  🚀 Starting Automated Deployment"
echo "════════════════════════════════════════════════════════════════════"
echo ""

# Check if sshpass is installed
if ! command -v sshpass &> /dev/null; then
    echo "❌ sshpass is not installed. Installing..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
        echo "Installing sshpass via Homebrew..."
        brew install hudochenkov/sshpass/sshpass || {
            echo "❌ Failed to install sshpass. Please run:"
            echo "   brew install hudochenkov/sshpass/sshpass"
            exit 1
        }
    else
        echo "Please install sshpass manually"
        exit 1
    fi
fi

echo "📤 Uploading deployment package..."
sshpass -p "$SERVER_PASS" scp -o StrictHostKeyChecking=no "$PACKAGE_NAME" "$SERVER_USER@$SERVER_HOST:/tmp/" || {
    echo "❌ Upload failed"
    exit 1
}
echo "✅ Package uploaded"
echo ""

echo "🚀 Deploying on server..."
sshpass -p "$SERVER_PASS" ssh -o StrictHostKeyChecking=no "$SERVER_USER@$SERVER_HOST" << 'ENDSSH'
set -e

echo "📦 Extracting package..."
cd /tmp && tar -xzf fibona-deployment-20251013-111045.tar.gz

echo "🌐 Deploying frontend..."
rm -rf /var/www/html/fibona/*
cp -r dist/* /var/www/html/fibona/
chown -R www-data:www-data /var/www/html/fibona
chmod -R 755 /var/www/html/fibona

echo "🎨 Deploying admin panel..."
rm -rf /var/www/html/fibona-admin/*
cp -r admin/dist/* /var/www/html/fibona-admin/
chown -R www-data:www-data /var/www/html/fibona-admin
chmod -R 755 /var/www/html/fibona-admin

echo "📁 Setting up assets..."
mkdir -p /var/www/html/fibona/assets
cp -r dist/assets/* /var/www/html/fibona/assets/ 2>/dev/null || true
chown -R www-data:www-data /var/www/html/fibona/assets
chmod -R 755 /var/www/html/fibona/assets

echo "🔄 Restarting backend..."
systemctl restart fibona-backend

echo "🔧 Reloading Nginx..."
nginx -t && systemctl reload nginx

echo "🧹 Cleaning up..."
rm -rf /tmp/fibona-deployment-20251013-111045.tar.gz /tmp/dist /tmp/admin /tmp/backend

echo ""
echo "✅ Deployment complete!"
echo ""
echo "Verifying services..."
curl -s -o /dev/null -w "Frontend: %{http_code}\n" http://5.223.41.183/
curl -s -o /dev/null -w "Admin Panel: %{http_code}\n" http://5.223.41.183/panel/
curl -s -o /dev/null -w "Backend API: %{http_code}\n" http://5.223.41.183/health

ENDSSH

echo ""
echo "════════════════════════════════════════════════════════════════════"
echo "  ✅ DEPLOYMENT COMPLETE!"
echo "════════════════════════════════════════════════════════════════════"
echo ""
echo "Your applications are live:"
echo "  Frontend:    http://5.223.41.183/"
echo "  Admin Panel: http://5.223.41.183/panel/"
echo "  Backend API: http://5.223.41.183/health"
echo ""

