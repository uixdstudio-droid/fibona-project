#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${BLUE}⚡ Fibona Performance Benchmark${NC}"
echo "═══════════════════════════════════════════════════════════"
date
echo "═══════════════════════════════════════════════════════════"
echo ""

# Check if services are running
echo -e "${CYAN}📋 Pre-flight Check:${NC}"
echo "-----------------------------------------------------------"

SERVICES_OK=true

if ! curl -s -f http://localhost:8000/docs > /dev/null 2>&1; then
    echo -e "${RED}❌ Backend not running${NC}"
    SERVICES_OK=false
else
    echo -e "${GREEN}✅ Backend running${NC}"
fi

if ! curl -s -f http://localhost:5173 > /dev/null 2>&1; then
    echo -e "${RED}❌ Frontend not running${NC}"
    SERVICES_OK=false
else
    echo -e "${GREEN}✅ Frontend running${NC}"
fi

if ! curl -s -f http://localhost:3001 > /dev/null 2>&1; then
    echo -e "${RED}❌ Admin not running${NC}"
    SERVICES_OK=false
else
    echo -e "${GREEN}✅ Admin running${NC}"
fi

if [ "$SERVICES_OK" = false ]; then
    echo ""
    echo -e "${RED}⚠️  Some services are not running${NC}"
    echo -e "${YELLOW}Run './scripts/start-dev.sh' first${NC}"
    echo ""
    exit 1
fi

echo ""

# Benchmark functions
benchmark_endpoint() {
    local name=$1
    local url=$2
    
    echo -e "${CYAN}Testing: $name${NC}"
    
    # Single request for response time
    START=$(date +%s%N)
    HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$url")
    END=$(date +%s%N)
    DURATION=$(echo "scale=2; ($END - $START) / 1000000" | bc)
    
    if [ "$HTTP_CODE" = "200" ]; then
        if (( $(echo "$DURATION < 100" | bc -l) )); then
            echo -e "  Response time: ${GREEN}${DURATION}ms ⚡${NC}"
        elif (( $(echo "$DURATION < 500" | bc -l) )); then
            echo -e "  Response time: ${YELLOW}${DURATION}ms${NC}"
        else
            echo -e "  Response time: ${RED}${DURATION}ms ⚠️${NC}"
        fi
    else
        echo -e "  ${RED}Failed (HTTP $HTTP_CODE)${NC}"
    fi
    
    # 10 rapid requests to test concurrency
    echo -n "  Concurrent requests (10x): "
    CONCURRENT_START=$(date +%s%N)
    for i in {1..10}; do
        curl -s -o /dev/null "$url" &
    done
    wait
    CONCURRENT_END=$(date +%s%N)
    CONCURRENT_DURATION=$(echo "scale=2; ($CONCURRENT_END - $CONCURRENT_START) / 1000000" | bc)
    AVG_DURATION=$(echo "scale=2; $CONCURRENT_DURATION / 10" | bc)
    
    if (( $(echo "$AVG_DURATION < 200" | bc -l) )); then
        echo -e "${GREEN}${AVG_DURATION}ms avg ⚡${NC}"
    elif (( $(echo "$AVG_DURATION < 1000" | bc -l) )); then
        echo -e "${YELLOW}${AVG_DURATION}ms avg${NC}"
    else
        echo -e "${RED}${AVG_DURATION}ms avg ⚠️${NC}"
    fi
    
    echo ""
}

# Run benchmarks
echo -e "${CYAN}⚡ Performance Benchmarks:${NC}"
echo "═══════════════════════════════════════════════════════════"
echo ""

benchmark_endpoint "Backend API Docs" "http://localhost:8000/docs"
benchmark_endpoint "Frontend Home" "http://localhost:5173"
benchmark_endpoint "Admin Panel" "http://localhost:3001"

# Production benchmarks (if accessible)
echo -e "${CYAN}🚀 Production Benchmarks:${NC}"
echo "═══════════════════════════════════════════════════════════"
echo ""

if curl -s -f --max-time 5 http://5.223.41.183 > /dev/null 2>&1; then
    benchmark_endpoint "Production Website" "http://5.223.41.183"
    benchmark_endpoint "Production Admin" "http://5.223.41.183/panel"
else
    echo -e "${YELLOW}⚠️  Production servers not accessible${NC}"
    echo ""
fi

# Summary
echo "═══════════════════════════════════════════════════════════"
echo -e "${GREEN}✅ Benchmark Complete${NC}"
echo ""
echo -e "${BLUE}💡 Performance Tips:${NC}"
echo "  • Response times < 100ms: Excellent ⚡"
echo "  • Response times < 500ms: Good"
echo "  • Response times > 500ms: Needs optimization ⚠️"
echo ""
