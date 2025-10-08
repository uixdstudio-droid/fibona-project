#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

SERVICE=$1
LINES=${2:-50}

if [ -z "$SERVICE" ]; then
    echo -e "${BLUE}📋 Fibona Log Viewer${NC}"
    echo "═══════════════════════════════════════════════════════════"
    echo ""
    echo "Usage: ./scripts/view-logs.sh [service] [lines]"
    echo ""
    echo "Services:"
    echo "  backend  - View backend logs"
    echo "  frontend - View frontend logs"
    echo "  admin    - View admin panel logs"
    echo "  all      - View all logs"
    echo ""
    echo "Examples:"
    echo "  ./scripts/view-logs.sh backend"
    echo "  ./scripts/view-logs.sh frontend 100"
    echo "  ./scripts/view-logs.sh all"
    echo ""
    exit 0
fi

echo -e "${BLUE}📋 Viewing $SERVICE logs (last $LINES lines)${NC}"
echo "═══════════════════════════════════════════════════════════"
echo ""

view_log() {
    local service=$1
    local log_file="logs/${service}.log"
    
    if [ -f "$log_file" ]; then
        echo -e "${GREEN}📄 $service.log:${NC}"
        echo "-----------------------------------------------------------"
        tail -n "$LINES" "$log_file"
        echo ""
    else
        echo -e "${RED}❌ Log file not found: $log_file${NC}"
        echo ""
    fi
}

case $SERVICE in
    backend)
        view_log "backend"
        ;;
    frontend)
        view_log "frontend"
        ;;
    admin)
        view_log "admin"
        ;;
    all)
        view_log "backend"
        view_log "frontend"
        view_log "admin"
        ;;
    *)
        echo -e "${RED}❌ Unknown service: $SERVICE${NC}"
        echo ""
        echo "Valid services: backend, frontend, admin, all"
        exit 1
        ;;
esac

echo -e "${BLUE}💡 Tip: Use 'tail -f logs/$SERVICE.log' for live logs${NC}"
echo ""
