#!/bin/bash

# Fibona Direct Server Deployment Script
# This script will deploy the application to your server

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

echo -e "${BLUE}════════════════════════════════════════════${NC}"
echo -e "${BLUE}  Fibona Direct Server Deployment${NC}"
echo -e "${BLUE}════════════════════════════════════════════${NC}"
echo ""

# Check if SSH access works
echo -e "${YELLOW}🔐 Testing SSH connection...${NC}"
if ssh -o ConnectTimeout=5 -o BatchMode=yes ${SERVER_USER}@${SERVER_HOST} "echo '✅ SSH Connected!'" 2>/dev/null; then
    echo -e "${GREEN}✅ SSH connection successful!${NC}"
    SSH_WORKS=true
else
    echo -e "${RED}❌ SSH connection failed${NC}"
    echo -e "${YELLOW}Please ensure you have SSH key access to the server${NC}"
    SSH_WORKS=false
fi

echo ""

if [ "$SSH_WORKS" = true ]; then
    echo -e "${YELLOW}🚀 Starting deployment...${NC}"
    echo ""

    # Deploy Frontend
    echo -e "${BLUE}📦 Deploying Frontend...${NC}"
    rsync -avz --delete dist/ ${SERVER_USER}@${SERVER_HOST}:${FRONTEND_PATH}/
    echo -e "${GREEN}✅ Frontend deployed${NC}"
    echo ""

    # Deploy Admin Panel
    echo -e "${BLUE}📦 Deploying Admin Panel...${NC}"
    rsync -avz --delete admin/dist/ ${SERVER_USER}@${SERVER_HOST}:${ADMIN_PATH}/
    echo -e "${GREEN}✅ Admin Panel deployed${NC}"
    echo ""

    # Deploy Backend
    echo -e "${BLUE}📦 Deploying Backend...${NC}"
    rsync -avz --delete \
        --exclude 'venv' \
        --exclude '__pycache__' \
        --exclude '*.pyc' \
        --exclude '.env' \
        --exclude '*.db' \
        backend/ ${SERVER_USER}@${SERVER_HOST}:${BACKEND_PATH}/
    echo -e "${GREEN}✅ Backend deployed${NC}"
    echo ""

    # Set Permissions
    echo -e "${BLUE}🔧 Setting permissions...${NC}"
    ssh ${SERVER_USER}@${SERVER_HOST} << 'EOF'
        chown -R www-data:www-data /var/www/html/fibona
        chown -R www-data:www-data /var/www/html/fibona-admin
        chmod -R 755 /var/www/html/fibona
        chmod -R 755 /var/www/html/fibona-admin
        echo "✅ Permissions set"
EOF
    echo ""

    # Restart Backend Service (if exists)
    echo -e "${BLUE}🔄 Restarting backend service...${NC}"
    ssh ${SERVER_USER}@${SERVER_HOST} "systemctl restart fibona-backend 2>/dev/null && echo '✅ Backend restarted' || echo '⚠️  Backend service not configured'"
    echo ""

    # Verify Deployment
    echo -e "${BLUE}🔍 Verifying deployment...${NC}"
    echo ""
    
    echo -e "${YELLOW}Frontend:${NC}"
    curl -s -o /dev/null -w "  Status: %{http_code}\n" http://${SERVER_HOST}/
    
    echo -e "${YELLOW}Admin Panel:${NC}"
    curl -s -o /dev/null -w "  Status: %{http_code}\n" http://${SERVER_HOST}/panel/
    
    echo -e "${YELLOW}Backend API:${NC}"
    curl -s -o /dev/null -w "  Status: %{http_code}\n" http://${SERVER_HOST}/health
    
    echo ""
    echo -e "${GREEN}════════════════════════════════════════════${NC}"
    echo -e "${GREEN}  ✅ Deployment Complete!${NC}"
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

else
    echo -e "${YELLOW}════════════════════════════════════════════${NC}"
    echo -e "${YELLOW}  Manual Deployment Required${NC}"
    echo -e "${YELLOW}════════════════════════════════════════════${NC}"
    echo ""
    echo -e "Since SSH connection failed, please use manual deployment:"
    echo ""
    echo -e "1. Upload the deployment package to your server:"
    echo -e "   ${BLUE}fibona-deployment-20251012-131348.tar.gz${NC}"
    echo ""
    echo -e "2. Extract and deploy on the server:"
    echo -e "   ${BLUE}cd /tmp${NC}"
    echo -e "   ${BLUE}tar -xzf fibona-deployment-20251012-131348.tar.gz${NC}"
    echo -e "   ${BLUE}cp -r dist/* ${FRONTEND_PATH}/${NC}"
    echo -e "   ${BLUE}cp -r admin/dist/* ${ADMIN_PATH}/${NC}"
    echo -e "   ${BLUE}cp -r backend/* ${BACKEND_PATH}/${NC}"
    echo ""
    echo -e "3. Follow the complete guide in:"
    echo -e "   ${BLUE}DIRECT-DEPLOYMENT-COMPLETE.md${NC}"
    echo ""
fi

