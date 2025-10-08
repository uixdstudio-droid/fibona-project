#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

SERVICE=$1

if [ -z "$SERVICE" ]; then
    echo -e "${BLUE}📺 Fibona Real-Time Log Viewer${NC}"
    echo "═══════════════════════════════════════════════════════════"
    echo ""
    echo "Usage: ./scripts/watch-logs.sh [service]"
    echo ""
    echo "Services:"
    echo "  backend  - Watch backend logs"
    echo "  frontend - Watch frontend logs"
    echo "  admin    - Watch admin panel logs"
    echo ""
    echo "Examples:"
    echo "  ./scripts/watch-logs.sh backend"
    echo "  ./scripts/watch-logs.sh frontend"
    echo ""
    echo "Press Ctrl+C to stop watching"
    echo ""
    exit 0
fi

LOG_FILE="logs/${SERVICE}.log"

if [ ! -f "$LOG_FILE" ]; then
    echo -e "${RED}❌ Log file not found: $LOG_FILE${NC}"
    echo ""
    echo -e "${YELLOW}💡 Make sure the service is running:${NC}"
    echo "   ./scripts/start-dev.sh"
    echo ""
    exit 1
fi

echo -e "${BLUE}📺 Watching $SERVICE logs (real-time)${NC}"
echo "═══════════════════════════════════════════════════════════"
echo -e "${YELLOW}Press Ctrl+C to stop${NC}"
echo "═══════════════════════════════════════════════════════════"
echo ""

tail -f "$LOG_FILE"
