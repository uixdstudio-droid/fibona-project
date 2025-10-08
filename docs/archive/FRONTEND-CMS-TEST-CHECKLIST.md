# Frontend CMS Integration Test Checklist

**Date:** October 3, 2025  
**Status:** ✅ Backend Ready | ✅ Frontend Running | 🧪 Testing Now  
**URLs Opened:** 
- http://localhost:5173/en/services
- http://localhost:5173/ (Home)

---

## ✅ Pre-Test Verification

### Backend Status
- [x] API running on port 8000
- [x] Health check passing: `{"status":"healthy"}`
- [x] Services endpoint returning data
- [x] Hero assets included in response
- [x] Image variants (320w, 960w, 1600w) available
- [x] CORS configured for port 5173

### Frontend Status
- [x] Dev server running on port 5173
- [x] Alternative instance on port 5178 (backup)
- [x] Site accessible via browser

### Sample Data Available
- [x] 2 English services (Marine Services, Technical Support)
- [x] 2 Persian services (خدمات دریایی, پشتیبانی فنی)
- [x] 1 English use case (Tehran Port Optimization)
- [x] 3 assets with image variants

---

## 🧪 Test 1: Services Page (`/en/services`)

**URL:** http://localhost:5173/en/services

### Visual Tests

#### Loading State
- [ ] **Loading skeleton appears** (6 cards in 3-column grid)
- [ ] Duration: ~200-500ms
- [ ] Skeleton has proper spacing and shape
- [ ] No content flash before skeleton

#### Content Display
- [ ] **Services load** (should show 2 services)
- [ ] **Service 1: "Marine Services"**
  - [ ] Title displays correctly
  - [ ] Summary/description shows
  - [ ] Hero image loads
  - [ ] Image has blur-to-sharp transition
- [ ] **Service 2: "Technical Support"**
  - [ ] Title displays correctly
  - [ ] Summary/description shows
  - [ ] No hero image (expected)
  - [ ] No broken image icon

#### Image Behavior
- [ ] Hero image loads progressively
- [ ] Blur placeholder visible first
- [ ] Smooth fade-in transition
- [ ] Image is lazy-loaded (check Network tab)
- [ ] Correct image variant loaded for viewport size

#### Layout & Styling
- [ ] No layout shift (CLS)
- [ ] Cards have proper spacing
- [ ] Responsive grid (3 cols on desktop, 2 on tablet, 1 on mobile)
- [ ] Text is readable
- [ ] No overflow issues

### Browser Console Tests (F12)

#### Expected Logs
```
[API Config] { baseURL: "http://localhost:8000/api/v1", ... }
[API Request] GET /services { params: { locale: "en", limit: 20, status: "published" } }
[Cache MISS] /services?locale=en&limit=20&status=published
[API Response] GET /services { status: 200, data: [2 items] }
[Cache SET] /services?locale=en&limit=20&status=published (TTL: 300000ms)
```

#### Check For
- [ ] **No JavaScript errors**
- [ ] **No CORS errors**
- [ ] **API request logged**
- [ ] **Cache SET logged** (first load)
- [ ] **Status 200** response
- [ ] **Axios request** visible in Network tab

### Network Tab Tests

#### API Call
- [ ] Request to `http://localhost:8000/api/v1/services?locale=en&limit=20&status=published`
- [ ] Status: 200 OK
- [ ] Response Time: < 200ms
- [ ] Response includes `hero_asset` objects
- [ ] JSON format correct

#### Image Requests
- [ ] Images load from `http://localhost:9000/fibona-assets/...`
- [ ] Correct variant loaded (check width in URL)
  - Desktop: `1600w.webp`
  - Tablet: `960w.webp`
  - Mobile: `320w.webp`
- [ ] Images lazy-load (not all load immediately)
- [ ] Status: 200 or 304 (cached)

### Error Handling Test

**Stop Backend:**
```bash
cd backend && docker compose stop api
```

Then reload page:
- [ ] Error state component appears
- [ ] Error message displayed
- [ ] "Try Again" button visible
- [ ] Falls back to static JSON data (if enabled)

**Restart Backend:**
```bash
docker compose start api
```

---

## 🧪 Test 2: Home Page Services Section (`/`)

**URL:** http://localhost:5173/ (default Persian) or http://localhost:5173/en/home

### Visual Tests

#### Loading State
- [ ] Scroll to "Services" section
- [ ] Loading skeleton appears (6 cards)
- [ ] Duration: ~200-500ms

#### Content Display
- [ ] **6 services displayed** (or fewer if < 6 in DB)
- [ ] **Each card shows:**
  - [ ] Badge with subtitle
  - [ ] Service title
  - [ ] Description text
  - [ ] Hero image (if available)

#### Image Behavior
- [ ] Images load with blur placeholder
- [ ] Aspect ratio: 1.5:1 (as configured)
- [ ] No layout shift when images load
- [ ] Progressive loading

### Browser Console Tests

#### Expected Logs
```
[API Request] GET /services { params: { locale: "en", limit: 6, status: "published" } }
[Cache HIT - Memory] /services?locale=en&limit=6&status=published
(May be cache HIT if Services page was visited first)
```

#### Check For
- [ ] API request for 6 services
- [ ] Cache behavior (HIT or MISS)
- [ ] No errors

---

## 🧪 Test 3: Home Page Case Studies Section

**URL:** http://localhost:5173/

### Visual Tests

#### Loading State
- [ ] Scroll to "Case Studies" section
- [ ] Loading skeleton appears (3 cards)
- [ ] Duration: ~200-500ms

#### Content Display
- [ ] **Use cases displayed** (should show 1)
- [ ] **Each card shows:**
  - [ ] Category badge
  - [ ] Use case title
  - [ ] Result/metric (if available)
  - [ ] Summary text

### Browser Console Tests

#### Expected Logs
```
[API Request] GET /use-cases { params: { locale: "en", limit: 6 } }
[Cache SET] /use-cases?locale=en&limit=6
```

#### Check For
- [ ] API request to `/use-cases` endpoint
- [ ] Status: 200
- [ ] Cache SET logged
- [ ] No errors

---

## 🧪 Test 4: Cache Behavior

### First Visit (Cache MISS)
1. Open Services page (fresh)
2. Check console:
   - [ ] `[Cache MISS]` logged
   - [ ] `[Cache SET]` logged
   - [ ] TTL displayed (300000ms = 5 minutes)

### Second Visit (Cache HIT)
1. Navigate away (go to Home)
2. Return to Services page
3. Check console:
   - [ ] `[Cache HIT - Memory]` logged
   - [ ] No API request made
   - [ ] Page loads instantly

### Check localStorage
Open DevTools Console:
```javascript
Object.keys(localStorage).filter(k => k.startsWith('fibona_cms_'))
```

- [ ] Cache entries exist in localStorage
- [ ] Keys include endpoint paths
- [ ] Values are JSON strings

---

## 🧪 Test 5: Responsive Images

### Desktop Test (>1280px)
1. Open Services page
2. Open DevTools Network tab
3. Filter by "Img"
4. Check loaded images:
   - [ ] URL includes `1600w.webp` or `1600.webp`
   - [ ] Images are high resolution

### Tablet Test (768-1280px)
1. Resize browser to ~1000px width
2. Reload page
3. Check loaded images:
   - [ ] URL includes `960w.webp` or `960.webp`
   - [ ] Different from desktop variant

### Mobile Test (<768px)
1. Resize browser to ~400px width (or use mobile DevTools mode)
2. Reload page
3. Check loaded images:
   - [ ] URL includes `320w.webp` or `320.webp`
   - [ ] Smallest variant loaded

### Inspect Image Element
Right-click image → Inspect:
- [ ] `srcset` attribute present with all 3 variants
- [ ] `sizes` attribute present
- [ ] `loading="lazy"` attribute present
- [ ] `alt` text present

---

## 🧪 Test 6: Locale Switching

### English to Persian
1. Load English version: http://localhost:5173/en/services
2. Note services displayed
3. Switch to Persian: http://localhost:5173/fa/services

**Check:**
- [ ] Services refetch with `locale=fa`
- [ ] Persian services display
- [ ] Layout changes to RTL
- [ ] No English content mixed in
- [ ] Cache is separate (new Cache SET)

### Persian to English
Reverse test:
- [ ] English services load
- [ ] Layout changes to LTR
- [ ] Separate cache entry

---

## 🧪 Test 7: Error Scenarios

### Backend Down
Stop backend, reload page:
- [ ] Error state component shows
- [ ] Error message is user-friendly
- [ ] "Try Again" button works
- [ ] Falls back to static data (dev mode)

### Network Error
Simulate slow network (DevTools → Network → Slow 3G):
- [ ] Loading skeleton appears longer
- [ ] Eventually loads or shows error
- [ ] No app crash

### Invalid Data
(Backend would need to return invalid data - skip for now)

---

## 🧪 Test 8: Performance

### Load Time
- [ ] Initial page load < 2.5s (LCP)
- [ ] First Contentful Paint < 1.5s (FCP)
- [ ] No layout shift (CLS < 0.1)

### Image Optimization
- [ ] Images use WebP format
- [ ] Appropriate variant for viewport
- [ ] Lazy loading working
- [ ] Blur placeholder improves perceived performance

### Cache Performance
- [ ] Second load much faster
- [ ] No unnecessary API requests
- [ ] Cache expires after 5 minutes (can test by waiting)

---

## 📋 Summary Checklist

### Critical Tests ✅
- [ ] Services page loads CMS data
- [ ] Home services section loads CMS data
- [ ] Home case studies section loads CMS data
- [ ] No JavaScript errors
- [ ] No CORS errors
- [ ] Images load correctly

### Important Tests
- [ ] Loading skeletons work
- [ ] Cache behavior correct
- [ ] Responsive images work
- [ ] Error handling works
- [ ] Locale switching works

### Nice to Have
- [ ] Performance metrics acceptable
- [ ] Mobile responsive
- [ ] RTL layout works (Persian)

---

## 🐛 Issues to Report

### Template for Issues
```
**Issue:** [Description]
**Page:** [URL]
**Browser:** [Chrome/Safari/Firefox]
**Console Error:** [Copy error message]
**Expected:** [What should happen]
**Actual:** [What actually happens]
**Screenshot:** [If helpful]
```

### Common Issues to Watch For
- [ ] CORS errors (should not happen, but check)
- [ ] Images not loading (check MinIO)
- [ ] API timeout (check backend logs)
- [ ] Cache not working (check localStorage)
- [ ] Layout shift (images loading without blur)

---

## ✅ Test Results

### Overall Status
- [ ] All critical tests passed
- [ ] All important tests passed
- [ ] Ready for production

### Next Steps
- [ ] Fix any issues found
- [ ] Document any bugs
- [ ] Test on different browsers
- [ ] Test on actual mobile devices
- [ ] Debug admin panel (separate task)

---

**Current Focus:** Frontend CMS Integration  
**Test URL:** http://localhost:5173/en/services  
**Expected:** Services load from CMS with images and proper loading states

**Status:** 🧪 **TESTING IN PROGRESS**

---

## Quick Command Reference

```bash
# Check backend health
curl http://localhost:8000/health

# Check services API
curl "http://localhost:8000/api/v1/services?locale=en"

# Check frontend port
lsof -i :5173 | grep LISTEN

# View backend logs
cd backend && docker compose logs -f api

# Restart backend
cd backend && docker compose restart api
```

---

**Happy Testing!** 🚀

Report back with:
1. ✅ What works
2. ❌ What doesn't work
3. 📊 Screenshots if helpful

