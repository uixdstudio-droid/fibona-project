#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Starting Fibona Development Environment${NC}"
echo "═══════════════════════════════════════════════════════════"
echo ""

# Create PID directory
mkdir -p .dev-pids

# Start backend
echo -e "${GREEN}📦 Starting Backend (FastAPI)...${NC}"
cd "Fibona-website/backend" || exit
source venv/bin/activate
uvicorn app.main:app --reload --port 8000 > ../../logs/backend.log 2>&1 &
BACKEND_PID=$!
echo $BACKEND_PID > ../../.dev-pids/backend.pid
echo -e "   Backend PID: $BACKEND_PID"
cd ../..

# Start frontend
echo -e "${GREEN}🌐 Starting Frontend (Vite)...${NC}"
cd "Fibona-website" || exit
pnpm dev --port 5173 > ../logs/frontend.log 2>&1 &
FRONTEND_PID=$!
echo $FRONTEND_PID > ../.dev-pids/frontend.pid
echo -e "   Frontend PID: $FRONTEND_PID"
cd ..

# Start admin
echo -e "${GREEN}⚙️  Starting Admin Panel (Vuetify)...${NC}"
cd "admin" || exit
pnpm dev --port 3001 > ../logs/admin.log 2>&1 &
ADMIN_PID=$!
echo $ADMIN_PID > ../.dev-pids/admin.pid
echo -e "   Admin PID: $ADMIN_PID"
cd ..

echo ""
echo -e "${GREEN}✅ All services started successfully!${NC}"
echo "═══════════════════════════════════════════════════════════"
echo ""
echo -e "${BLUE}🌐 Service URLs:${NC}"
echo -e "   ${YELLOW}Frontend:${NC}    http://localhost:5173"
echo -e "   ${YELLOW}Admin Panel:${NC} http://localhost:3001"
echo -e "   ${YELLOW}Backend API:${NC} http://localhost:8000"
echo -e "   ${YELLOW}API Docs:${NC}    http://localhost:8000/docs"
echo ""
echo -e "${BLUE}📋 Commands:${NC}"
echo "   Stop servers:  ./scripts/stop-dev.sh"
echo "   Health check:  ./scripts/health-check.sh"
echo "   View logs:     tail -f logs/*.log"
echo ""
echo -e "${YELLOW}⏳ Services are starting up...${NC}"
echo "   Please wait 5-10 seconds for all services to be ready"
echo ""
