# Admin Panel Status & Troubleshooting

**Date:** October 3, 2025  
**Issue:** Admin panel not starting on expected port 4000  
**User Report:** Admin was accessible on port 3001

---

## Current Situation

### Port 3001
- **Process:** Python process (PID 56850) listening on port 3001
- **Not:** Admin panel Vite dev server
- **Service:** `redwood-broker` (some other application)

### Port 4000
- **Status:** Not in use
- **Expected:** Admin panel should run here per `admin/vite.config.ts`
- **Actual:** Admin panel not starting

---

## Troubleshooting Steps Taken

### 1. Check Dependencies ✅
```bash
$ cd admin && test -d node_modules
Dependencies installed ✅
```

### 2. Try Starting Admin
```bash
$ cd admin && pnpm dev
> fibona-cms-admin@1.0.0 dev
> vite

(No output, process doesn't seem to start properly)
```

### 3. Check Ports
```bash
$ lsof -i :4000
(Nothing - port 4000 is free)

$ lsof -i :3001  
Python  56850  ...  TCP *:redwood-broker (LISTEN)
```

### 4. Try Direct Vite Command
```bash
$ cd admin && npx vite --port 4000 --host
(No output, no server starts)
```

---

## Possible Causes

1. **Vite Configuration Issue**
   - Something wrong in `admin/vite.config.ts`
   - Vuetify plugin causing silent failure
   - Import errors in entry file

2. **Missing Dependencies**
   - Some peer dependency not installed
   - Version mismatch

3. **Entry File Error**
   - Error in `admin/src/main.ts` preventing startup
   - Import cycle or syntax error

4. **Another Process**
   - User mentioned admin was on 3001
   - May be running via different method (not pnpm dev)
   - Possibly manually started Python server?

---

## Recommended Solutions

### Option 1: Check for Errors in Main Files

**Check `admin/src/main.ts` for errors:**
```bash
cd admin
npx vue-tsc --noEmit
```

### Option 2: Reinstall Dependencies
```bash
cd "/Users/sinaoshaghi/Projects/Fibona Website/admin"
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm dev
```

### Option 3: Simplify Vite Config (Debug)
Temporarily simplify `admin/vite.config.ts` to:
```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 4000,
    host: true
  }
})
```

### Option 4: Manual Start with Logging
```bash
cd admin
DEBUG=* pnpm dev
# or
NODE_OPTIONS='--trace-warnings' pnpm dev
```

### Option 5: Use the Existing Port 3001
If there's already an admin running on 3001:
1. Find and document what's running there
2. Use that port for admin access
3. Update CORS to include it (already done)

---

## Current CORS Configuration

Backend already includes port 3001:
```python
# backend/app/config.py
frontend_origin: str = "http://localhost:5173,http://localhost:3001,http://localhost:5176"
```

So if admin IS running on 3001, it should work without CORS issues.

---

## Workaround: Access Existing Admin

If the user can access admin on 3001, they might have:

1. **Separate Admin Server**
   - Running outside of this workspace
   - Different implementation
   - Direct Python server

2. **Different Admin Instance**
   - Started manually earlier
   - Running in tmux/screen session
   - Background process

**To find it:**
```bash
# Find all processes on 3001
lsof -i :3001

# Find all vite processes
ps aux | grep vite

# Find all node processes
ps aux | grep node | grep -i admin
```

---

## Quick Test: Alternative Ports

Try starting admin on different ports:

```bash
# Try port 4001
cd admin
PORT=4001 pnpm dev

# Try port 5000
PORT=5000 pnpm dev

# Try auto-assign
cd admin
npx vite --port 0  # Will use any available port
```

---

## Backend Configuration Summary

**Current backend CORS includes:**
- `http://localhost:5173` (frontend default)
- `http://localhost:3001` (where user said admin is)
- `http://localhost:5176` (frontend fallback)

**To add more ports if needed:**
```python
# backend/app/config.py
frontend_origin: str = "http://localhost:5173,http://localhost:3001,http://localhost:4000,http://localhost:5176"
```

Then restart backend:
```bash
cd backend
docker compose restart api
```

---

## User Action Required

### Please provide:

1. **How are you accessing admin on 3001?**
   - Direct URL you're using
   - Method of starting (command/script)
   - Is it a different admin app?

2. **Check what's on 3001:**
   ```bash
   curl http://localhost:3001
   # What does it return?
   ```

3. **Try admin on 4000 from a NEW terminal:**
   ```bash
   cd "/Users/sinaoshaghi/Projects/Fibona Website/admin"
   pnpm dev
   # Copy and paste ALL output
   ```

4. **Check existing processes:**
   ```bash
   ps aux | grep -E "(vite|admin|4000|3001)" | grep -v grep
   ```

---

## Temporary Solution

### Use Frontend Port for CMS Testing

Since the frontend is working on port 5173, you can:

1. **Test CMS integration on frontend:**
   - http://localhost:5173/en/services
   - Should load data from backend

2. **Use backend API directly:**
   - http://localhost:8000/docs
   - Test API endpoints interactively

3. **Wait for admin panel resolution:**
   - Current focus: Verify frontend CMS integration works
   - Admin panel can be debugged separately

---

## Current Working Services

| Service | Port | Status | URL |
|---------|------|--------|-----|
| Backend API | 8000 | ✅ Working | http://localhost:8000 |
| Frontend | 5173 | ✅ Working | http://localhost:5173 |
| Database | 5432 | ✅ Working | Internal |
| MinIO | 9000 | ✅ Working | http://localhost:9000 |
| **Admin Panel** | **?** | ❓ **Issue** | **Unknown** |

---

## Next Steps

1. **Priority: Test frontend integration**
   - Frontend is working
   - Backend is working
   - CMS data should load
   - Test: http://localhost:5173/en/services

2. **Debug admin separately**
   - Investigate vite startup issue
   - Find what's on port 3001
   - Get admin working on 4000 or another port

3. **Document resolution**
   - Once admin works, document the solution
   - Update port configuration docs

---

**Status:** Frontend ✅ | Backend ✅ | Admin ❓  
**Priority:** Test frontend CMS integration first, debug admin second

**Test now:** http://localhost:5173/en/services 🚀

