# GitLab CI/CD Setup Guide

Complete guide to set up and configure GitLab CI/CD for the Fibona project.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [GitLab Repository Setup](#gitlab-repository-setup)
3. [CI/CD Variables Configuration](#cicd-variables-configuration)
4. [Pipeline Overview](#pipeline-overview)
5. [First Deployment](#first-deployment)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Local Machine
- [x] Git installed
- [x] GitLab account with access to `sinaoshaghi-group/fibona`

### Server Requirements
- [x] SSH access to production server (5.223.41.183)
- [x] Nginx configured
- [x] Backend service (`fibona-backend`) configured
- [x] Directories created:
  - `/var/www/html/fibona` (frontend)
  - `/var/www/html/fibona-admin` (admin panel)
  - `/var/www/fibona-backend` (backend API)
  - `/var/backups/fibona` (backups)

---

## GitLab Repository Setup

### 1. Initialize Git Repository (if not already done)

```bash
cd "/Users/sinaoshaghi/Projects/Fibona Website"
git init
git remote add origin https://gitlab.com/sinaoshaghi-group/fibona.git
```

### 2. Configure Git User

```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

### 3. Create `.gitignore` (if needed)

The project should already have a `.gitignore`. Verify it includes:

```gitignore
# Dependencies
node_modules/
venv/
.pnpm-store/

# Build outputs
dist/
*.pyc
__pycache__/

# Environment files
.env
.env.local
.env.production.local

# Logs
*.log
logs/

# Test outputs
test-results/
playwright-report/
coverage/

# IDE
.idea/
.vscode/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Deployment artifacts
fibona-deployment-*.tar.gz
fibona-production-*.tar.gz
```

### 4. Commit and Push

```bash
# Add all files
git add .

# Commit
git commit -m "Initial commit: Setup GitLab CI/CD pipeline"

# Push to main branch
git branch -M main
git push -u origin main
```

---

## CI/CD Variables Configuration

### Navigate to GitLab Project Settings

1. Go to: https://gitlab.com/sinaoshaghi-group/fibona
2. Click **Settings** → **CI/CD**
3. Expand **Variables**

### Add Required Variables

Click **Add variable** for each of the following:

#### Production Server Variables

| Key | Value | Protected | Masked | Description |
|-----|-------|-----------|--------|-------------|
| `PRODUCTION_SERVER_HOST` | `5.223.41.183` | ✅ | ❌ | Production server IP |
| `PRODUCTION_SERVER_USER` | `root` | ✅ | ❌ | SSH user |
| `PRODUCTION_SERVER_PASSWORD` | `kjb9zb7egijreghk2shg` | ✅ | ✅ | SSH password |

#### Staging Server Variables (Optional)

If you have a staging server, add:

| Key | Value | Protected | Masked | Description |
|-----|-------|-----------|--------|-------------|
| `STAGING_SERVER_HOST` | `staging.example.com` | ❌ | ❌ | Staging server |
| `STAGING_SERVER_USER` | `root` | ❌ | ❌ | SSH user |
| `STAGING_SERVER_PASSWORD` | `your-staging-password` | ❌ | ✅ | SSH password |

### Variable Settings Explanation

- **Protected**: Only available to protected branches (main, develop)
- **Masked**: Value will be hidden in job logs
- **Environment scope**: Use `production` for production-only variables

---

## Pipeline Overview

### Pipeline Stages

The CI/CD pipeline consists of 5 stages:

```
┌─────────────┐
│  1. INSTALL │  Install dependencies (frontend, admin, backend)
└──────┬──────┘
       ↓
┌─────────────┐
│   2. LINT   │  Run linters (ESLint, Flake8, Black)
└──────┬──────┘
       ↓
┌─────────────┐
│   3. TEST   │  Run tests (unit, e2e, backend)
└──────┬──────┘
       ↓
┌─────────────┐
│  4. BUILD   │  Build frontend and admin panel
└──────┬──────┘
       ↓
┌─────────────┐
│  5. DEPLOY  │  Deploy to staging/production (manual)
└─────────────┘
```

### Jobs Breakdown

#### Stage 1: Install
- `install:frontend` - Install frontend dependencies
- `install:admin` - Install admin panel dependencies
- `install:backend` - Install Python dependencies

#### Stage 2: Lint
- `lint:frontend` - ESLint for frontend
- `lint:admin` - ESLint for admin panel
- `lint:backend` - Flake8 & Black for backend

#### Stage 3: Test
- `test:frontend:unit` - Vitest unit tests
- `test:frontend:e2e` - Playwright E2E tests
- `test:backend` - Pytest tests

#### Stage 4: Build
- `build:frontend` - Build production frontend
- `build:admin` - Build production admin panel

#### Stage 5: Deploy
- `deploy:staging` - Deploy to staging (manual, develop branch)
- `deploy:production` - Deploy to production (manual, main branch)
- `rollback:production` - Rollback to previous version (manual)

---

## First Deployment

### Step-by-Step Guide

#### 1. Push Code to GitLab

```bash
cd "/Users/sinaoshaghi/Projects/Fibona Website"
git add .
git commit -m "Setup CI/CD pipeline"
git push origin main
```

#### 2. Monitor Pipeline

1. Go to: https://gitlab.com/sinaoshaghi-group/fibona/-/pipelines
2. Click on the latest pipeline
3. Watch each stage complete:
   - ✅ Install (should complete in ~2-3 min)
   - ✅ Lint (should complete in ~1 min)
   - ✅ Test (should complete in ~3-5 min)
   - ✅ Build (should complete in ~2-3 min)
   - ⏸️ Deploy (waiting for manual trigger)

#### 3. Deploy to Production

Once all stages are green:

1. In the pipeline view, find the `deploy:production` job
2. Click the **Play** button (▶️)
3. Confirm the deployment
4. Monitor the deployment logs
5. Verify deployment at: http://5.223.41.183/

#### 4. Verify Deployment

Open your browser and check:

- **Frontend**: http://5.223.41.183/
- **Admin Panel**: http://5.223.41.183/panel/
- **Backend API**: http://5.223.41.183/health

---

## Branch Strategy

### Main Branch (`main`)
- Protected branch
- Production-ready code only
- Deploys to **production** server
- Requires manual deployment approval

### Develop Branch (`develop`)
- Development branch
- Deploys to **staging** server (if configured)
- Can be auto-deployed or manual

### Feature Branches
- Branch naming: `feature/feature-name`
- Create from `develop`
- Merge back to `develop` via Merge Request
- Pipeline runs tests but does not deploy

### Example Workflow

```bash
# Create feature branch
git checkout develop
git pull origin develop
git checkout -b feature/new-homepage

# Make changes and commit
git add .
git commit -m "Add new homepage design"
git push origin feature/new-homepage

# Create Merge Request on GitLab
# After approval, merge to develop
# develop branch pipeline runs

# When ready for production
git checkout main
git pull origin main
git merge develop
git push origin main

# Manually trigger production deployment in GitLab UI
```

---

## Rollback Procedure

If a deployment fails or causes issues:

### Option 1: Rollback via GitLab

1. Go to: https://gitlab.com/sinaoshaghi-group/fibona/-/pipelines
2. Find the `rollback:production` job
3. Click the **Play** button (▶️)
4. Monitor the rollback logs
5. Verify services are restored

### Option 2: Manual Rollback

```bash
ssh root@5.223.41.183

# Find latest backup
ls -lah /var/backups/fibona/

# Restore from backup (replace timestamp)
BACKUP="/var/backups/fibona/20251013-120000"

cp -r $BACKUP/fibona/* /var/www/html/fibona/
cp -r $BACKUP/fibona-admin/* /var/www/html/fibona-admin/

# Restart services
systemctl restart fibona-backend
nginx -t && systemctl reload nginx

# Verify
curl http://localhost/
curl http://localhost/panel/
curl http://localhost/health
```

---

## Troubleshooting

### Pipeline Fails at Install Stage

**Problem**: Dependencies fail to install

**Solutions**:
```bash
# Clear GitLab CI/CD cache
# Go to: Project → Settings → CI/CD → General pipelines
# Click "Clear runner caches"

# Or update lockfiles locally and push
pnpm install
cd admin && pnpm install
git add pnpm-lock.yaml admin/pnpm-lock.yaml
git commit -m "Update lockfiles"
git push
```

### Pipeline Fails at Lint Stage

**Problem**: ESLint errors

**Solutions**:
```bash
# Fix linting issues locally
pnpm lint --fix
cd admin && pnpm lint --fix

# Commit fixes
git add .
git commit -m "Fix linting issues"
git push
```

### Pipeline Fails at Test Stage

**Problem**: Tests failing

**Solutions**:
```bash
# Run tests locally
pnpm test:unit
pnpm test:e2e

# Fix failing tests
# Commit and push
```

### Pipeline Fails at Build Stage

**Problem**: Build errors

**Solutions**:
```bash
# Test build locally
pnpm build
cd admin && pnpm build

# Check for missing environment variables
# Verify all .env files are correctly configured
```

### Deployment Fails - SSH Connection

**Problem**: Cannot connect to server

**Solutions**:
1. Verify CI/CD variables are set correctly
2. Check server is accessible: `ping 5.223.41.183`
3. Verify SSH password is correct
4. Check server firewall settings

### Deployment Fails - Permission Denied

**Problem**: Cannot write to directories

**Solutions**:
```bash
# SSH to server
ssh root@5.223.41.183

# Fix permissions
chown -R www-data:www-data /var/www/html/fibona
chown -R www-data:www-data /var/www/html/fibona-admin
chown -R root:root /var/www/fibona-backend

chmod -R 755 /var/www/html/fibona
chmod -R 755 /var/www/html/fibona-admin

# Create backup directory if missing
mkdir -p /var/backups/fibona
```

### Services Not Starting After Deployment

**Problem**: Backend or Nginx fails to start

**Solutions**:
```bash
# SSH to server
ssh root@5.223.41.183

# Check backend service
systemctl status fibona-backend
journalctl -u fibona-backend -n 50

# Check Nginx
nginx -t
systemctl status nginx

# Restart services
systemctl restart fibona-backend
systemctl reload nginx
```

---

## Monitoring and Logs

### View Pipeline Logs

1. Go to: https://gitlab.com/sinaoshaghi-group/fibona/-/pipelines
2. Click on a pipeline
3. Click on any job to view logs

### View Server Logs

```bash
# SSH to server
ssh root@5.223.41.183

# Backend logs
journalctl -u fibona-backend -f

# Nginx access logs
tail -f /var/log/nginx/access.log

# Nginx error logs
tail -f /var/log/nginx/error.log
```

---

## Best Practices

### 1. Always Use Feature Branches
- Never commit directly to `main` or `develop`
- Create feature branches for all changes
- Use descriptive branch names

### 2. Write Good Commit Messages
```bash
# Good
git commit -m "Add user authentication feature"
git commit -m "Fix: Resolve login page crash on mobile"
git commit -m "Refactor: Optimize image loading performance"

# Bad
git commit -m "update"
git commit -m "fix bug"
git commit -m "changes"
```

### 3. Test Before Pushing
```bash
# Run locally before pushing
pnpm lint
pnpm test:unit
pnpm build
```

### 4. Monitor Deployments
- Always watch deployment logs
- Verify all services after deployment
- Keep an eye on error rates

### 5. Use Staging Environment
- Test on staging before production
- Verify all features work as expected
- Get stakeholder approval

---

## Quick Reference

### Common Commands

```bash
# Push to trigger pipeline
git push origin main

# View pipeline status
https://gitlab.com/sinaoshaghi-group/fibona/-/pipelines

# SSH to server
ssh root@5.223.41.183

# Restart backend
ssh root@5.223.41.183 "systemctl restart fibona-backend"

# View backend logs
ssh root@5.223.41.183 "journalctl -u fibona-backend -n 50"

# Clear GitLab cache
# Settings → CI/CD → Clear runner caches
```

### Important URLs

- **GitLab Project**: https://gitlab.com/sinaoshaghi-group/fibona
- **Pipelines**: https://gitlab.com/sinaoshaghi-group/fibona/-/pipelines
- **CI/CD Settings**: https://gitlab.com/sinaoshaghi-group/fibona/-/settings/ci_cd
- **Production Frontend**: http://5.223.41.183/
- **Production Admin**: http://5.223.41.183/panel/
- **Production API**: http://5.223.41.183/health

---

## Support

For issues or questions:
1. Check this guide first
2. Review GitLab pipeline logs
3. Check server logs via SSH
4. Review recent commits for breaking changes

---

## ✅ Setup Checklist

Before first deployment, ensure:

- [ ] GitLab repository created and accessible
- [ ] Local git configured and connected to GitLab
- [ ] All CI/CD variables configured in GitLab
- [ ] Server directories exist and have correct permissions
- [ ] Nginx configured correctly
- [ ] Backend service configured and running
- [ ] `.gitlab-ci.yml` file committed to repository
- [ ] Code pushed to `main` branch
- [ ] Pipeline runs successfully
- [ ] Manual deployment triggered and verified

---

**Ready to Deploy!** 🚀

Push your code to GitLab and let the CI/CD pipeline handle the rest!

