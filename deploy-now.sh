#!/bin/bash

# Fibona Direct Deployment Script
# This script will prompt for your server password and deploy automatically

set -e

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
SERVER="5.223.41.183"
PACKAGE="fibona-deployment-20251013-111045.tar.gz"

echo -e "${BLUE}════════════════════════════════════════════${NC}"
echo -e "${BLUE}  Fibona Server Deployment${NC}"
echo -e "${BLUE}════════════════════════════════════════════${NC}"
echo ""

# Check if package exists
if [ ! -f "$PACKAGE" ]; then
    echo -e "${YELLOW}❌ Package not found: $PACKAGE${NC}"
    exit 1
fi

echo -e "${GREEN}📦 Package: $PACKAGE${NC}"
echo -e "${GREEN}🌐 Server: $SERVER${NC}"
echo ""
echo "This will:"
echo "  1. Upload package to server"
echo "  2. Extract files"
echo "  3. Deploy frontend, admin panel, and backend"
echo "  4. Restart services"
echo ""
echo "You'll be prompted for the server password."
echo ""
read -p "Press Enter to continue or Ctrl+C to cancel..."
echo ""

# Upload package
echo -e "${BLUE}📤 Step 1/4: Uploading package...${NC}"
scp -o StrictHostKeyChecking=no "$PACKAGE" "root@$SERVER:/tmp/"
echo -e "${GREEN}✅ Package uploaded${NC}"
echo ""

# Deploy on server
echo -e "${BLUE}🚀 Step 2/4: Deploying on server...${NC}"
ssh -o StrictHostKeyChecking=no "root@$SERVER" << 'ENDSSH'
set -e

cd /tmp
echo "📦 Extracting package..."
tar -xzf fibona-deployment-20251013-111045.tar.gz

echo "🌐 Deploying Frontend..."
rm -rf /var/www/html/fibona/*
cp -r dist/* /var/www/html/fibona/
chown -R www-data:www-data /var/www/html/fibona
chmod -R 755 /var/www/html/fibona
echo "✅ Frontend deployed"

echo "🔧 Deploying Admin Panel..."
rm -rf /var/www/html/fibona-admin/*
cp -r admin/dist/* /var/www/html/fibona-admin/
chown -R www-data:www-data /var/www/html/fibona-admin
chmod -R 755 /var/www/html/fibona-admin
echo "✅ Admin Panel deployed"

echo "📡 Syncing Backend..."
rsync -av --exclude='venv' --exclude='__pycache__' --exclude='*.pyc' backend/ /var/www/fibona-backend/
chown -R root:root /var/www/fibona-backend
echo "✅ Backend synced"

echo "🔄 Restarting backend service..."
systemctl restart fibona-backend
echo "✅ Backend restarted"

echo "🔄 Reloading Nginx..."
nginx -t && systemctl reload nginx
echo "✅ Nginx reloaded"

echo "🧹 Cleaning up..."
rm -rf /tmp/fibona-deployment-20251013-111045.tar.gz
rm -rf /tmp/dist /tmp/admin /tmp/backend
echo "✅ Cleanup complete"

ENDSSH

echo ""
echo -e "${BLUE}🔍 Step 3/4: Verifying deployment...${NC}"

# Verify deployment
echo -n "Frontend: "
if curl -s -o /dev/null -w "%{http_code}" "http://$SERVER/" | grep -q "200"; then
    echo -e "${GREEN}✅ OK${NC}"
else
    echo -e "${YELLOW}⚠️ Check manually${NC}"
fi

echo -n "Admin Panel: "
if curl -s -o /dev/null -w "%{http_code}" "http://$SERVER/panel/" | grep -q "200"; then
    echo -e "${GREEN}✅ OK${NC}"
else
    echo -e "${YELLOW}⚠️ Check manually${NC}"
fi

echo -n "Backend API: "
if curl -s "http://$SERVER/health" | grep -q "healthy"; then
    echo -e "${GREEN}✅ OK${NC}"
else
    echo -e "${YELLOW}⚠️ Check manually${NC}"
fi

echo ""
echo -e "${GREEN}════════════════════════════════════════════${NC}"
echo -e "${GREEN}  ✅ DEPLOYMENT COMPLETE!${NC}"
echo -e "${GREEN}════════════════════════════════════════════${NC}"
echo ""
echo "🌐 Your applications are live at:"
echo "   Frontend:    http://$SERVER/"
echo "   Admin Panel: http://$SERVER/panel/"
echo "   Backend API: http://$SERVER/api/v1/"
echo ""
echo -e "${BLUE}🎉 All latest fixes deployed and active!${NC}"
echo ""

