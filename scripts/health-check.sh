#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}🔍 Fibona Health Check${NC}"
echo "═══════════════════════════════════════════════════════════"
echo ""

HEALTHY=0
TOTAL=3

# Check backend
echo -n "Backend (http://localhost:8000):     "
if curl -s -f http://localhost:8000/docs > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Healthy${NC}"
    HEALTHY=$((HEALTHY + 1))
else
    echo -e "${RED}❌ Unhealthy${NC}"
fi

# Check frontend
echo -n "Frontend (http://localhost:5173):    "
if curl -s -f http://localhost:5173 > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Healthy${NC}"
    HEALTHY=$((HEALTHY + 1))
else
    echo -e "${RED}❌ Unhealthy${NC}"
fi

# Check admin
echo -n "Admin Panel (http://localhost:3001): "
if curl -s -f http://localhost:3001 > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Healthy${NC}"
    HEALTHY=$((HEALTHY + 1))
else
    echo -e "${RED}❌ Unhealthy${NC}"
fi

echo ""
echo "═══════════════════════════════════════════════════════════"
if [ $HEALTHY -eq $TOTAL ]; then
    echo -e "${GREEN}✅ All services healthy ($HEALTHY/$TOTAL)${NC}"
    exit 0
else
    echo -e "${YELLOW}⚠️  $HEALTHY/$TOTAL services healthy${NC}"
    exit 1
fi
