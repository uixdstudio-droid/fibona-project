# GitLab CI/CD Variables Configuration Checklist

## Required CI/CD Variables for Fibona Pipeline

### 🔐 Server Credentials (REQUIRED for deployment)
These variables must be set in GitLab Project Settings > CI/CD > Variables:

#### Staging Environment:
- `STAGING_SERVER_HOST` - Staging server IP/hostname (e.g., `staging.fibona.com`)
- `STAGING_SERVER_USER` - SSH username for staging (e.g., `root` or `ubuntu`)
- `STAGING_SERVER_PASSWORD` - SSH password for staging server

#### Production Environment:
- `PRODUCTION_SERVER_HOST` - Production server IP/hostname (e.g., `5.223.41.183`)
- `PRODUCTION_SERVER_USER` - SSH username for production (e.g., `root`)
- `PRODUCTION_SERVER_PASSWORD` - SSH password for production server

### 🔧 Optional Environment Variables
These can be set if you want to override defaults:

- `NODE_VERSION` - Node.js version (default: `20`)
- `PYTHON_VERSION` - Python version (default: `3.11`)

### 📋 Variable Configuration Steps:

1. **Go to GitLab Project**: https://gitlab.com/sinaoshaghi-group/fibona
2. **Navigate to**: Settings > CI/CD > Variables
3. **Add each variable** with these settings:
   - **Type**: Variable
   - **Environment scope**: All (default)
   - **Protect variable**: ✅ (for passwords)
   - **Mask variable**: ✅ (for passwords)
   - **Expand variable reference**: ✅

### 🚀 Pipeline Stages Overview:

1. **Install Stage**: ✅ Configured
   - Frontend dependencies (pnpm)
   - Admin panel dependencies (pnpm)
   - Backend dependencies (pip)

2. **Lint Stage**: ✅ Configured
   - Frontend ESLint
   - Admin panel ESLint
   - Backend flake8/black

3. **Test Stage**: ✅ Configured (Fixed)
   - Frontend unit tests
   - Frontend e2e tests (Playwright)
   - Backend tests (pytest with coverage)

4. **Build Stage**: ✅ Configured
   - Frontend production build
   - Admin panel production build
   - Backend (no build needed)

5. **Deploy Stage**: ⚠️ Requires Variables
   - Staging deployment (manual trigger on `develop` branch)
   - Production deployment (manual trigger on `main` branch)
   - Production rollback (manual trigger)

### 🔍 How to Check Pipeline Status:

1. **View Pipelines**: https://gitlab.com/sinaoshaghi-group/fibona/-/pipelines
2. **Check Latest Run**: Look for the most recent pipeline
3. **Review Job Logs**: Click on any failed job to see detailed logs

### ⚠️ Common Issues:

1. **Missing Variables**: Deployment jobs will fail if server credentials aren't set
2. **Runner Availability**: Ensure GitLab shared runners are enabled
3. **Branch Protection**: Make sure `main` and `develop` branches exist

### 🎯 Next Steps:

1. Set up the required CI/CD variables in GitLab
2. Run a test pipeline to verify all stages work
3. Test deployment to staging environment
4. Test deployment to production environment

---

**Current Status**: Pipeline configuration is complete, but deployment variables need to be configured in GitLab project settings.
