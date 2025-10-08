#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🛑 Stopping Fibona Development Environment${NC}"
echo "═══════════════════════════════════════════════════════════"
echo ""

STOPPED=0

# Stop backend
if [ -f .dev-pids/backend.pid ]; then
    BACKEND_PID=$(cat .dev-pids/backend.pid)
    if kill -0 $BACKEND_PID 2>/dev/null; then
        kill $BACKEND_PID 2>/dev/null
        echo -e "${GREEN}✅ Backend stopped (PID: $BACKEND_PID)${NC}"
        STOPPED=$((STOPPED + 1))
    else
        echo -e "${RED}⚠️  Backend not running${NC}"
    fi
    rm .dev-pids/backend.pid
else
    echo -e "${RED}⚠️  Backend PID file not found${NC}"
fi

# Stop frontend
if [ -f .dev-pids/frontend.pid ]; then
    FRONTEND_PID=$(cat .dev-pids/frontend.pid)
    if kill -0 $FRONTEND_PID 2>/dev/null; then
        kill $FRONTEND_PID 2>/dev/null
        echo -e "${GREEN}✅ Frontend stopped (PID: $FRONTEND_PID)${NC}"
        STOPPED=$((STOPPED + 1))
    else
        echo -e "${RED}⚠️  Frontend not running${NC}"
    fi
    rm .dev-pids/frontend.pid
else
    echo -e "${RED}⚠️  Frontend PID file not found${NC}"
fi

# Stop admin
if [ -f .dev-pids/admin.pid ]; then
    ADMIN_PID=$(cat .dev-pids/admin.pid)
    if kill -0 $ADMIN_PID 2>/dev/null; then
        kill $ADMIN_PID 2>/dev/null
        echo -e "${GREEN}✅ Admin Panel stopped (PID: $ADMIN_PID)${NC}"
        STOPPED=$((STOPPED + 1))
    else
        echo -e "${RED}⚠️  Admin Panel not running${NC}"
    fi
    rm .dev-pids/admin.pid
else
    echo -e "${RED}⚠️  Admin Panel PID file not found${NC}"
fi

echo ""
if [ $STOPPED -gt 0 ]; then
    echo -e "${GREEN}✅ Stopped $STOPPED service(s)${NC}"
else
    echo -e "${RED}⚠️  No services were running${NC}"
fi
echo ""
