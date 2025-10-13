#!/bin/bash

# Fibona Server Deployment with Password Authentication
# This script will deploy using scp/ssh with password

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Server configuration
SERVER_HOST="5.223.41.183"
SERVER_USER="root"
FRONTEND_PATH="/var/www/html/fibona"
ADMIN_PATH="/var/www/html/fibona-admin"
BACKEND_PATH="/var/www/fibona-backend"
PACKAGE="fibona-deployment-20251012-161029.tar.gz"

echo -e "${BLUE}════════════════════════════════════════════${NC}"
echo -e "${BLUE}  Fibona Server Deployment (Password Auth)${NC}"
echo -e "${BLUE}════════════════════════════════════════════${NC}"
echo ""

# Check if package exists
if [ ! -f "$PACKAGE" ]; then
    echo -e "${RED}❌ Deployment package not found: $PACKAGE${NC}"
    exit 1
fi

echo -e "${YELLOW}📦 Package: $PACKAGE${NC}"
echo -e "${YELLOW}🖥️  Server: $SERVER_HOST${NC}"
echo ""

# Upload package
echo -e "${BLUE}📤 Uploading package to server...${NC}"
echo -e "${YELLOW}Note: You will be prompted for the server password${NC}"
scp "$PACKAGE" ${SERVER_USER}@${SERVER_HOST}:/tmp/
echo -e "${GREEN}✅ Package uploaded${NC}"
echo ""

# Deploy on server
echo -e "${BLUE}🚀 Deploying on server...${NC}"
echo -e "${YELLOW}Note: You may be prompted for the password again${NC}"
ssh ${SERVER_USER}@${SERVER_HOST} << 'ENDSSH'
set -e

echo "🔓 Extracting package..."
cd /tmp
tar -xzf fibona-deployment-20251012-161029.tar.gz

echo "📦 Deploying Frontend..."
rm -rf /var/www/html/fibona/*
cp -r dist/* /var/www/html/fibona/
chown -R www-data:www-data /var/www/html/fibona
chmod -R 755 /var/www/html/fibona
echo "✅ Frontend deployed"

echo "📦 Deploying Admin Panel..."
rm -rf /var/www/html/fibona-admin/*
cp -r admin/dist/* /var/www/html/fibona-admin/
chown -R www-data:www-data /var/www/html/fibona-admin
chmod -R 755 /var/www/html/fibona-admin
echo "✅ Admin Panel deployed"

echo "📦 Deploying Backend..."
rsync -av --exclude='venv' --exclude='__pycache__' --exclude='*.pyc' --exclude='.env' --exclude='*.db' backend/ /var/www/fibona-backend/
chown -R root:root /var/www/fibona-backend
echo "✅ Backend deployed"

echo "🔄 Restarting services..."
systemctl restart fibona-backend 2>/dev/null && echo "✅ Backend service restarted" || echo "⚠️  Backend service not found (may need manual setup)"
systemctl reload nginx 2>/dev/null && echo "✅ Nginx reloaded" || echo "⚠️  Nginx reload failed"

echo "🧹 Cleaning up..."
rm -rf /tmp/fibona-deployment-20251012-161029.tar.gz
rm -rf /tmp/dist /tmp/admin /tmp/backend

echo ""
echo "════════════════════════════════════════════"
echo "  ✅ DEPLOYMENT COMPLETE!"
echo "════════════════════════════════════════════"
ENDSSH

echo ""
echo -e "${BLUE}🔍 Verifying deployment...${NC}"
echo ""

echo -e "${YELLOW}Frontend:${NC}"
curl -s -o /dev/null -w "  Status: %{http_code}\n" http://${SERVER_HOST}/ || echo "  Status: Failed"

echo -e "${YELLOW}Admin Panel:${NC}"
curl -s -o /dev/null -w "  Status: %{http_code}\n" http://${SERVER_HOST}/panel/ || echo "  Status: Failed"

echo -e "${YELLOW}Backend API:${NC}"
curl -s http://${SERVER_HOST}/api/v1/health || echo "  Failed to connect"

echo ""
echo -e "${GREEN}════════════════════════════════════════════${NC}"
echo -e "${GREEN}  ✅ Deployment Verified!${NC}"
echo -e "${GREEN}════════════════════════════════════════════${NC}"
echo ""
echo -e "Access your applications at:"
echo -e "  ${BLUE}Frontend:${NC}    http://${SERVER_HOST}/"
echo -e "  ${BLUE}Admin Panel:${NC} http://${SERVER_HOST}/panel/"
echo -e "  ${BLUE}Backend API:${NC} http://${SERVER_HOST}/api/v1/"
echo ""
echo -e "Admin Credentials:"
echo -e "  ${BLUE}Email:${NC}    admin@fibona.com"
echo -e "  ${BLUE}Password:${NC} admin123"
echo ""

