#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Service name parameter
SERVICE=$1

if [ -z "$SERVICE" ]; then
    echo -e "${RED}❌ Error: Service name required${NC}"
    echo ""
    echo "Usage: ./scripts/restart-service.sh [backend|frontend|admin]"
    echo ""
    echo "Examples:"
    echo "  ./scripts/restart-service.sh backend"
    echo "  ./scripts/restart-service.sh frontend"
    echo "  ./scripts/restart-service.sh admin"
    exit 1
fi

echo -e "${BLUE}🔄 Restarting $SERVICE service${NC}"
echo "═══════════════════════════════════════════════════════════"
echo ""

# Function to stop a service
stop_service() {
    local service_name=$1
    local pid_file=".dev-pids/${service_name}.pid"
    
    if [ -f "$pid_file" ]; then
        PID=$(cat "$pid_file")
        if kill -0 $PID 2>/dev/null; then
            kill $PID 2>/dev/null
            rm "$pid_file"
            echo -e "${GREEN}✅ Stopped $service_name (PID: $PID)${NC}"
            return 0
        else
            rm "$pid_file"
            echo -e "${YELLOW}⚠️  $service_name was not running${NC}"
            return 1
        fi
    else
        echo -e "${YELLOW}⚠️  No PID file found for $service_name${NC}"
        return 1
    fi
}

# Function to start a service
start_service() {
    local service_name=$1
    
    case $service_name in
        backend)
            echo -e "${GREEN}📦 Starting Backend...${NC}"
            cd "Fibona-website/backend" || exit 1
            source venv/bin/activate
            uvicorn app.main:app --reload --port 8000 > ../../logs/backend.log 2>&1 &
            BACKEND_PID=$!
            echo $BACKEND_PID > ../../.dev-pids/backend.pid
            echo -e "   Backend PID: $BACKEND_PID"
            cd ../..
            ;;
        frontend)
            echo -e "${GREEN}🌐 Starting Frontend...${NC}"
            cd "Fibona-website" || exit 1
            pnpm dev --port 5173 > ../logs/frontend.log 2>&1 &
            FRONTEND_PID=$!
            echo $FRONTEND_PID > ../.dev-pids/frontend.pid
            echo -e "   Frontend PID: $FRONTEND_PID"
            cd ..
            ;;
        admin)
            echo -e "${GREEN}⚙️  Starting Admin Panel...${NC}"
            cd "admin" || exit 1
            pnpm dev --port 3001 > ../logs/admin.log 2>&1 &
            ADMIN_PID=$!
            echo $ADMIN_PID > ../.dev-pids/admin.pid
            echo -e "   Admin PID: $ADMIN_PID"
            cd ..
            ;;
        *)
            echo -e "${RED}❌ Unknown service: $service_name${NC}"
            exit 1
            ;;
    esac
}

# Main restart logic
stop_service "$SERVICE"
sleep 2
start_service "$SERVICE"

echo ""
echo -e "${GREEN}✅ $SERVICE restarted successfully${NC}"
echo ""
echo -e "${YELLOW}⏳ Waiting for service to be ready (5 seconds)...${NC}"
sleep 5
echo ""

# Quick health check
case $SERVICE in
    backend)
        if curl -s -f http://localhost:8000/docs > /dev/null 2>&1; then
            echo -e "${GREEN}✅ Backend is healthy: http://localhost:8000${NC}"
        else
            echo -e "${RED}⚠️  Backend may still be starting...${NC}"
        fi
        ;;
    frontend)
        if curl -s -f http://localhost:5173 > /dev/null 2>&1; then
            echo -e "${GREEN}✅ Frontend is healthy: http://localhost:5173${NC}"
        else
            echo -e "${RED}⚠️  Frontend may still be starting...${NC}"
        fi
        ;;
    admin)
        if curl -s -f http://localhost:3001 > /dev/null 2>&1; then
            echo -e "${GREEN}✅ Admin is healthy: http://localhost:3001${NC}"
        else
            echo -e "${RED}⚠️  Admin may still be starting...${NC}"
        fi
        ;;
esac

echo ""
