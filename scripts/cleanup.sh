#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}🧹 Fibona Cleanup Tool${NC}"
echo "═══════════════════════════════════════════════════════════"
echo ""

# Function to confirm action
confirm() {
    echo -e "${YELLOW}⚠️  Warning: This will delete temporary files and caches${NC}"
    echo ""
    echo "The following will be cleaned:"
    echo "  • Node modules caches"
    echo "  • Build artifacts"
    echo "  • Log files"
    echo "  • PID files"
    echo "  • Python cache files"
    echo ""
    read -p "Continue? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo -e "${RED}Cleanup cancelled${NC}"
        exit 0
    fi
}

confirm

echo -e "${GREEN}Starting cleanup...${NC}"
echo ""

CLEANED=0

# Stop all running services first
if [ -d ".dev-pids" ]; then
    echo "🛑 Stopping running services..."
    ./scripts/stop-dev.sh 2>/dev/null
    echo ""
fi

# Clean node_modules caches
if [ -d "Fibona-website/node_modules/.cache" ]; then
    echo "📦 Cleaning frontend cache..."
    rm -rf Fibona-website/node_modules/.cache
    CLEANED=$((CLEANED + 1))
fi

if [ -d "admin/node_modules/.cache" ]; then
    echo "📦 Cleaning admin cache..."
    rm -rf admin/node_modules/.cache
    CLEANED=$((CLEANED + 1))
fi

# Clean build artifacts
if [ -d "Fibona-website/dist" ]; then
    echo "🗑️  Removing frontend build..."
    rm -rf Fibona-website/dist
    CLEANED=$((CLEANED + 1))
fi

if [ -d "admin/dist" ]; then
    echo "🗑️  Removing admin build..."
    rm -rf admin/dist
    CLEANED=$((CLEANED + 1))
fi

# Clean log files
if [ -d "logs" ] && [ "$(ls -A logs/*.log 2>/dev/null)" ]; then
    echo "📋 Clearing log files..."
    rm -f logs/*.log
    CLEANED=$((CLEANED + 1))
fi

# Clean PID files
if [ -d ".dev-pids" ] && [ "$(ls -A .dev-pids/*.pid 2>/dev/null)" ]; then
    echo "🔢 Removing PID files..."
    rm -f .dev-pids/*.pid
    CLEANED=$((CLEANED + 1))
fi

# Clean Python cache
if [ -d "Fibona-website/backend/__pycache__" ]; then
    echo "🐍 Cleaning Python cache..."
    find Fibona-website/backend -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null
    find Fibona-website/backend -type f -name "*.pyc" -delete 2>/dev/null
    CLEANED=$((CLEANED + 1))
fi

# Clean test artifacts
if [ -d "Fibona-website/test-results" ]; then
    echo "🧪 Removing test results..."
    rm -rf Fibona-website/test-results
    CLEANED=$((CLEANED + 1))
fi

if [ -d "Fibona-website/playwright-report" ]; then
    echo "🎭 Removing Playwright reports..."
    rm -rf Fibona-website/playwright-report
    CLEANED=$((CLEANED + 1))
fi

# Clean Lighthouse CI artifacts
if [ -d "Fibona-website/.lighthouseci" ]; then
    echo "💡 Removing Lighthouse CI artifacts..."
    rm -rf Fibona-website/.lighthouseci
    CLEANED=$((CLEANED + 1))
fi

echo ""
echo "═══════════════════════════════════════════════════════════"
if [ $CLEANED -gt 0 ]; then
    echo -e "${GREEN}✅ Cleanup complete! Cleaned $CLEANED item(s)${NC}"
else
    echo -e "${YELLOW}✅ Nothing to clean${NC}"
fi
echo ""
echo -e "${BLUE}💡 Tip: Run './scripts/start-dev.sh' to restart services${NC}"
echo ""
