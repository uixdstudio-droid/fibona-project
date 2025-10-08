# CMS Integration Testing Guide

Quick guide for testing the CMS-integrated pages in the Fibona website.

---

## Prerequisites

### 1. Backend Running
```bash
cd "/Users/sinaoshaghi/Projects/Fibona Website/Fibona-website/backend"
docker compose up -d
```

**Verify backend is running:**
```bash
curl http://localhost:8000/health
# Should return: {"status":"healthy"}
```

### 2. Database Seeded
```bash
cd "/Users/sinaoshaghi/Projects/Fibona Website/Fibona-website/backend"
docker compose exec api python seed_data.py
```

**Verify services exist:**
```bash
curl http://localhost:8000/api/v1/services
# Should return array of services
```

### 3. Frontend Running
```bash
cd "/Users/sinaoshaghi/Projects/Fibona Website/Fibona-website"
pnpm dev
```

---

## Test Scenarios

### ✅ Scenario 1: Services Page with CMS Data

**URL:** `http://localhost:5173/en/services` (or current port)

**Expected Behavior:**
1. Page loads with loading skeleton (6 cards, 3 columns)
2. After ~200-500ms, skeleton is replaced with real service cards
3. Each service card shows:
   - Hero image (if available) with blur placeholder
   - Service title
   - Short subtitle
   - Description
   - Benefits list (if available)
4. Images should lazy load as you scroll
5. Check browser console: Should see `[Cache SET]` or `[Cache HIT]` messages

**Test Checklist:**
- [ ] Loading skeleton appears briefly
- [ ] Services load from API
- [ ] Hero images display correctly
- [ ] No console errors
- [ ] Cache logs visible (debug mode)
- [ ] Responsive (try mobile view)

---

### ✅ Scenario 2: Home Page Services Section

**URL:** `http://localhost:5173/` (default: Persian) or `http://localhost:5173/en/home`

**Expected Behavior:**
1. Scroll to "Services" section
2. Should see loading skeleton (6 cards, 3 columns)
3. After ~200-500ms, skeleton is replaced with service cards
4. Each card shows:
   - Hero image with blur placeholder
   - Badge with subtitle
   - Service title
   - Description

**Test Checklist:**
- [ ] Loading skeleton in services section
- [ ] Services load from API
- [ ] Hero images with aspect ratio 1.5:1
- [ ] Blur placeholder visible during load
- [ ] Smooth transition from loading to content

---

### ✅ Scenario 3: Home Page Case Studies Section

**URL:** `http://localhost:5173/` or `http://localhost:5173/en/home`

**Expected Behavior:**
1. Scroll to "Case Studies" section
2. Should see loading skeleton (3 cards, 3 columns)
3. After ~200-500ms, skeleton is replaced with use case cards
4. Each card shows:
   - Category badge
   - Use case title
   - Result metric (if available)
   - Summary text

**Test Checklist:**
- [ ] Loading skeleton in case studies section
- [ ] Use cases load from API
- [ ] Category badges display
- [ ] Metrics shown (if data available)
- [ ] No layout shift

---

### ✅ Scenario 4: Error Handling (Backend Down)

**Setup:**
```bash
# Stop backend
cd "/Users/sinaoshaghi/Projects/Fibona Website/Fibona-website/backend"
docker compose down
```

**Test:**
1. Reload Services page: `http://localhost:5173/en/services`
2. Should see error state component

**Expected Behavior:**
- Error icon and message displayed
- "Try Again" button visible
- Console shows API error
- Fallback to static JSON data (if enabled in dev mode)

**Test Checklist:**
- [ ] Error state component appears
- [ ] Error message is user-friendly
- [ ] Retry button works
- [ ] Fallback data displays (dev mode)
- [ ] No app crash

**Cleanup:**
```bash
# Restart backend
docker compose up -d
```

---

### ✅ Scenario 5: Cache Behavior

**Test:**
1. Open Services page: `http://localhost:5173/en/services`
2. Wait for data to load
3. Check console: Should see `[Cache SET] /services?locale=en...`
4. Navigate to Home, then back to Services
5. Check console: Should see `[Cache HIT] /services?locale=en...`
6. Data loads instantly (no skeleton)

**Test Checklist:**
- [ ] First load: Cache SET
- [ ] Second load: Cache HIT
- [ ] Instant load on cache hit
- [ ] Cache expires after 5 minutes (dev)
- [ ] localStorage contains cache data

**Check localStorage:**
```javascript
// In browser console
Object.keys(localStorage).filter(k => k.startsWith('fibona_cms_'))
// Should show cached keys
```

---

### ✅ Scenario 6: Responsive Images

**Test:**
1. Open Services page with browser DevTools (Network tab)
2. Filter by "Img"
3. Clear cache and reload
4. Check image requests

**Expected Behavior:**
- **Mobile (<768px):** Loads 320w variant
- **Tablet (768-1280px):** Loads 960w variant
- **Desktop (>1280px):** Loads 1600w variant
- All images have blur placeholder first
- Images lazy load as you scroll

**Test Checklist:**
- [ ] Correct variant loaded per viewport
- [ ] Blur placeholder visible during load
- [ ] Smooth fade-in transition
- [ ] Lazy loading works (scroll to trigger)
- [ ] srcset attribute present
- [ ] No layout shift

**Check Image Element:**
```html
<!-- Should see in inspector -->
<img
  src="https://.../image-1600w.webp"
  srcset="https://.../320w.webp 320w, https://.../960w.webp 960w, https://.../1600w.webp 1600w"
  sizes="(max-width: 768px) 100vw, 50vw"
  alt="Service Title"
  loading="lazy"
/>
```

---

### ✅ Scenario 7: Locale Switching

**Test:**
1. Load English version: `http://localhost:5173/en/services`
2. Wait for services to load
3. Switch to Persian: `http://localhost:5173/fa/services`
4. Services should reload with Persian locale

**Expected Behavior:**
- Services refetch with `locale=fa` parameter
- UI text changes to Persian (RTL)
- Cache is separate per locale
- No mixed language content

**Test Checklist:**
- [ ] English services load
- [ ] Persian services load on switch
- [ ] Separate cache per locale
- [ ] RTL layout for Persian
- [ ] No language mixing

---

## Debug Mode

### Enable Debug Logging

Create `.env.development` (if not exists):
```bash
cd "/Users/sinaoshaghi/Projects/Fibona Website/Fibona-website"
cat > .env.development << EOF
VITE_API_URL=http://localhost:8000/api/v1
VITE_CACHE_TTL=300000
VITE_DEBUG=true
VITE_ENABLE_STATIC_FALLBACK=true
EOF
```

**Restart dev server:**
```bash
pnpm dev
```

### Console Logs to Expect

**API Configuration:**
```
[API Config] {
  baseURL: "http://localhost:8000/api/v1",
  cacheTTL: "300000ms",
  debug: true,
  enableStaticFallback: true,
  environment: "development"
}
```

**API Requests:**
```
[API Request] GET /services { params: { locale: "en", limit: 20, status: "published" } }
[Cache MISS] /services?locale=en&limit=20&status=published
[API Response] GET /services { status: 200, data: [...] }
[Cache SET] /services?locale=en&limit=20&status=published (TTL: 300000ms)
```

**Cache Hits:**
```
[Cache HIT - Memory] /services?locale=en&limit=20&status=published
```

**Errors:**
```
[API Response Error] {
  url: "/services",
  status: 500,
  message: "Internal server error"
}
[useCMSServices] Falling back to static content
```

---

## Performance Testing

### Lighthouse Test

1. Open Chrome DevTools
2. Go to "Lighthouse" tab
3. Select "Performance" + "Accessibility"
4. Run audit

**Target Scores:**
- Performance: > 85
- Accessibility: > 90
- Best Practices: > 90

### Core Web Vitals

**Targets:**
- **LCP (Largest Contentful Paint):** < 2.5s
- **FID (First Input Delay):** < 100ms
- **CLS (Cumulative Layout Shift):** < 0.1

**Check in DevTools:**
1. Open Performance tab
2. Record page load
3. Check "Web Vitals" markers

---

## Common Issues

### Issue: "Network Error" on all API calls
**Solution:**
```bash
# Check backend is running
curl http://localhost:8000/health

# Check CORS is configured
curl -H "Origin: http://localhost:5173" http://localhost:8000/api/v1/services

# Restart backend if needed
cd backend && docker compose restart api
```

### Issue: Images not loading
**Solution:**
```bash
# Check MinIO is running
curl http://localhost:9000/minio/health/live

# Check MinIO console
open http://localhost:9001
# Login: minioadmin / minioadmin123

# Verify bucket exists: "fibona-assets"
```

### Issue: Cache not working
**Solution:**
1. Check `VITE_DEBUG=true` in `.env.development`
2. Clear localStorage: `localStorage.clear()`
3. Hard refresh: Cmd+Shift+R (Mac) / Ctrl+Shift+R (Win)
4. Check console for cache logs

### Issue: Fallback to static data always
**Solution:**
1. Verify backend URL: Check `.env.development`
2. Check API response: `curl http://localhost:8000/api/v1/services`
3. Check browser console for errors
4. Verify `VITE_ENABLE_STATIC_FALLBACK=true`

---

## Test Completion Checklist

### Functionality
- [ ] Services page loads CMS data
- [ ] Home services section loads CMS data
- [ ] Home case studies section loads CMS data
- [ ] Loading skeletons appear and disappear
- [ ] Error states display correctly
- [ ] Retry button works
- [ ] Fallback to static data works (dev mode)

### Images
- [ ] Hero images display
- [ ] Blur placeholders visible
- [ ] Smooth fade-in transition
- [ ] Lazy loading works
- [ ] Correct variant per viewport
- [ ] No broken images

### Performance
- [ ] Initial load < 2.5s
- [ ] Cache hits are instant
- [ ] No layout shift (CLS < 0.1)
- [ ] Images optimized (WebP/AVIF)
- [ ] Bundle size reasonable

### Responsive
- [ ] Mobile view (< 768px)
- [ ] Tablet view (768-1280px)
- [ ] Desktop view (> 1280px)
- [ ] RTL layout (Persian)

### Error Handling
- [ ] Backend down: Shows error
- [ ] Network error: Shows error
- [ ] Invalid data: Handles gracefully
- [ ] No console errors

---

## Next Steps After Testing

1. **If all tests pass:**
   - Populate CMS with real content via admin panel
   - Create more services and use cases
   - Upload high-quality hero images
   - Test with real data

2. **If issues found:**
   - Document issues in GitHub Issues
   - Check `docs/PHASE-2-COMPLETION.md` for troubleshooting
   - Review browser console errors
   - Check backend logs: `docker compose logs api`

3. **Production deployment:**
   - Update `.env.production` with production API URL
   - Set `VITE_ENABLE_STATIC_FALLBACK=false`
   - Build: `pnpm build`
   - Test production build: `pnpm preview`

---

**Happy Testing!** 🚀

