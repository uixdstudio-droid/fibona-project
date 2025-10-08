#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${BLUE}📊 Fibona Status Report${NC}"
echo "═══════════════════════════════════════════════════════════"
date
echo "═══════════════════════════════════════════════════════════"
echo ""

# Check git status
echo -e "${CYAN}📁 Repository Status:${NC}"
echo "-----------------------------------------------------------"
BRANCH=$(git branch --show-current 2>/dev/null || echo "unknown")
echo -e "  Branch: ${GREEN}$BRANCH${NC}"

UNCOMMITTED=$(git status --short 2>/dev/null | wc -l | tr -d ' ')
if [ "$UNCOMMITTED" -gt 0 ]; then
    echo -e "  Uncommitted changes: ${YELLOW}$UNCOMMITTED file(s)${NC}"
else
    echo -e "  Uncommitted changes: ${GREEN}None${NC}"
fi

UNPUSHED=$(git log @{u}.. --oneline 2>/dev/null | wc -l | tr -d ' ')
if [ "$UNPUSHED" -gt 0 ]; then
    echo -e "  Unpushed commits: ${YELLOW}$UNPUSHED${NC}"
else
    echo -e "  Unpushed commits: ${GREEN}0${NC}"
fi

LAST_COMMIT=$(git log -1 --pretty=format:"%h - %s" 2>/dev/null || echo "none")
echo -e "  Last commit: ${CYAN}$LAST_COMMIT${NC}"
echo ""

# Check running services
echo -e "${CYAN}🌐 Local Services:${NC}"
echo "-----------------------------------------------------------"

check_service() {
    local name=$1
    local port=$2
    local url=$3
    
    if lsof -i :"$port" > /dev/null 2>&1; then
        if curl -s -f "$url" > /dev/null 2>&1; then
            echo -e "  $name: ${GREEN}✅ Running & Healthy${NC} (http://localhost:$port)"
        else
            echo -e "  $name: ${YELLOW}⚠️  Running but not responding${NC}"
        fi
    else
        echo -e "  $name: ${RED}❌ Not Running${NC}"
    fi
}

check_service "Backend API" "8000" "http://localhost:8000/docs"
check_service "Frontend" "5173" "http://localhost:5173"
check_service "Admin Panel" "3001" "http://localhost:3001"
echo ""

# Check production status
echo -e "${CYAN}🚀 Production Services:${NC}"
echo "-----------------------------------------------------------"

if curl -s -f --max-time 5 http://5.223.41.183 > /dev/null 2>&1; then
    echo -e "  Website: ${GREEN}✅ Online${NC} (http://5.223.41.183)"
else
    echo -e "  Website: ${RED}❌ Offline or unreachable${NC}"
fi

if curl -s -f --max-time 5 http://5.223.41.183/panel > /dev/null 2>&1; then
    echo -e "  Admin Panel: ${GREEN}✅ Online${NC} (http://5.223.41.183/panel)"
else
    echo -e "  Admin Panel: ${RED}❌ Offline or unreachable${NC}"
fi
echo ""

# Check disk space
echo -e "${CYAN}💾 Disk Usage:${NC}"
echo "-----------------------------------------------------------"
DISK_USAGE=$(df -h . | tail -1 | awk '{print $5}' | sed 's/%//')
if [ "$DISK_USAGE" -lt 80 ]; then
    echo -e "  Current directory: ${GREEN}${DISK_USAGE}% used${NC}"
elif [ "$DISK_USAGE" -lt 90 ]; then
    echo -e "  Current directory: ${YELLOW}${DISK_USAGE}% used${NC}"
else
    echo -e "  Current directory: ${RED}${DISK_USAGE}% used - WARNING!${NC}"
fi
echo ""

# Check log sizes
echo -e "${CYAN}📋 Log Files:${NC}"
echo "-----------------------------------------------------------"
if [ -d "logs" ]; then
    for log in logs/*.log; do
        if [ -f "$log" ]; then
            SIZE=$(du -h "$log" | cut -f1)
            LINES=$(wc -l < "$log" | tr -d ' ')
            echo "  $(basename "$log"): $SIZE ($LINES lines)"
        fi
    done
    if [ ! "$(ls -A logs/*.log 2>/dev/null)" ]; then
        echo -e "  ${YELLOW}No log files found${NC}"
    fi
else
    echo -e "  ${YELLOW}Logs directory not found${NC}"
fi
echo ""

# Check GitHub Actions
echo -e "${CYAN}🔄 GitHub Actions:${NC}"
echo "-----------------------------------------------------------"
echo "  Latest workflows: https://github.com/oshaghisina/New-Fibona/actions"
echo ""

# Summary
echo "═══════════════════════════════════════════════════════════"
echo -e "${GREEN}📊 Report Complete${NC}"
echo ""
echo -e "${BLUE}💡 Quick Actions:${NC}"
echo "  Start services:   ./scripts/start-dev.sh"
echo "  Check health:     ./scripts/health-check.sh"
echo "  View logs:        ./scripts/view-logs.sh [service]"
echo "  Cleanup:          ./scripts/cleanup.sh"
echo ""
