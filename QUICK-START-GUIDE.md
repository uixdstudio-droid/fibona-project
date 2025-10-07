# Fibona CI/CD Quick Start Guide

**Last Updated:** October 7, 2025  
**For:** Developers & DevOps

---

## 🚀 Quick Commands

### Backend Testing
```bash
cd Fibona-website/backend
source venv/bin/activate

# Install dev dependencies (first time only)
pip install -r requirements-dev.txt

# Run all tests
pytest

# Run with coverage
pytest --cov

# Run specific tests
pytest tests/test_services.py -v

# Run by marker
pytest -m unit          # Fast unit tests only
pytest -m integration   # Integration tests only
pytest -m "not slow"    # Skip slow tests
```

### Frontend Linting
```bash
cd Fibona-website

# Check for issues (CI-safe, no mutations)
pnpm lint

# Fix issues automatically
pnpm lint:fix
```

### Admin Panel Linting
```bash
cd admin

# Check for issues (CI-safe, no mutations)
pnpm lint

# Fix issues automatically
pnpm lint:fix
```

### Full Stack E2E Testing
```bash
cd Fibona-website/backend

# Start all services (PostgreSQL, MinIO, Backend)
docker-compose -f docker-compose.ci.yml up

# In another terminal, run E2E tests
cd Fibona-website
pnpm test:e2e

# Stop services
docker-compose -f docker-compose.ci.yml down -v
```

---

## 📋 CI/CD Workflows

### Automatic Triggers

| Workflow | Trigger | Purpose |
|----------|---------|---------|
| **Backend CI** | Push to `backend/**` | Lint, test, security scan |
| **Admin CI** | Push to `admin/**` | Lint, type-check, build |
| **Frontend CI** | Push to `Fibona-website/**` | Full frontend pipeline |
| **Security** | Daily at 2 AM UTC | Security scans |
| **Dependency Update** | Weekly (Monday 9 AM) | Check for updates |
| **PR Preview** | PR opened/updated | Deploy preview |
| **Deploy** | Push to `main` or manual | Deploy to staging/prod |

### Manual Triggers

#### Deploy to Production
```bash
# Via GitHub UI:
Actions → Deploy Pipeline → Run workflow
  Environment: production
```

#### Run Dependency Updates
```bash
# Via GitHub UI:
Actions → Dependency Update → Run workflow
  Update type: patch/minor/major
```

---

## 🔧 Local Development Setup

### First Time Setup

```bash
# 1. Backend
cd Fibona-website/backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
pip install -r requirements-dev.txt

# 2. Frontend
cd Fibona-website
pnpm install

# 3. Admin
cd admin
pnpm install
```

### Daily Development

```bash
# Terminal 1: Backend
cd Fibona-website/backend
source venv/bin/activate
uvicorn app.main:app --reload

# Terminal 2: Frontend
cd Fibona-website
pnpm dev

# Terminal 3: Admin
cd admin
pnpm dev
```

**Access:**
- Backend API: http://localhost:8000
- Frontend: http://localhost:5173
- Admin: http://localhost:3001

---

## 🧪 Testing Strategy

### Backend Tests

```python
# tests/test_example.py
import pytest

@pytest.mark.unit
def test_fast_unit():
    """Fast tests with no dependencies"""
    assert 1 + 1 == 2

@pytest.mark.integration
def test_database_integration(test_db):
    """Tests that use database"""
    # ...

@pytest.mark.e2e
def test_full_flow():
    """End-to-end tests"""
    # ...

@pytest.mark.slow
def test_expensive_operation():
    """Long-running tests"""
    # ...
```

**Run strategically:**
```bash
# Fast feedback loop
pytest -m "unit and not slow"

# Before commit
pytest -m "unit or integration"

# Full suite (CI does this)
pytest
```

### Frontend E2E Tests

```bash
# Run all E2E tests
pnpm test:e2e

# Run specific browser
pnpm test:e2e --project=chromium

# Debug mode
pnpm test:e2e --debug

# UI mode
pnpm test:e2e --ui
```

---

## 🔐 Required Secrets

### GitHub Repository Secrets

Navigate to: **Settings → Secrets and variables → Actions**

| Secret Name | Purpose | Where to Get |
|-------------|---------|--------------|
| `CODECOV_TOKEN` | Coverage reporting | [codecov.io](https://codecov.io) → Repository Settings |
| `NETLIFY_AUTH_TOKEN` | Netlify deployments | Netlify → User Settings → Applications |
| `NETLIFY_SITE_ID_STAGING` | Staging site | Netlify → Site Settings → Site ID |
| `NETLIFY_SITE_ID_PRODUCTION` | Production site | Netlify → Site Settings → Site ID |
| `VERCEL_TOKEN` | Vercel deployments | Vercel → Settings → Tokens |
| `VERCEL_ORG_ID` | Vercel organization | Vercel → Settings → General |
| `VERCEL_PROJECT_ID` | Vercel project | Vercel → Project Settings |
| `SLACK_WEBHOOK_URL` | Notifications (optional) | Slack → Apps → Incoming Webhooks |

---

## 🐛 Troubleshooting

### Backend Tests Failing

```bash
# Check Python version
python --version  # Should be 3.11+

# Reinstall dependencies
pip install -r requirements.txt -r requirements-dev.txt --force-reinstall

# Clear pytest cache
pytest --cache-clear

# Run with verbose output
pytest -vv --tb=long
```

### Frontend Build Failing

```bash
# Clear node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Clear Vite cache
rm -rf .vite node_modules/.vite

# Check Node version
node --version  # Should be 20+
```

### Docker Compose Issues

```bash
# Clean up everything
docker-compose -f docker-compose.ci.yml down -v --remove-orphans

# Remove all images
docker-compose -f docker-compose.ci.yml down --rmi all -v

# Check Docker status
docker ps
docker images

# View service logs
docker-compose -f docker-compose.ci.yml logs -f [service-name]
```

### CI Workflow Failing

1. **Check workflow runs:** GitHub → Actions tab
2. **View logs:** Click on failed workflow → Expand failed step
3. **Common issues:**
   - Missing secrets → Add in Settings
   - Syntax errors → Check YAML with linter
   - Dependency conflicts → Update lockfiles
   - Test failures → Fix tests locally first

---

## 📊 Code Quality Tools

### Black (Code Formatter)

```bash
# Check formatting
black --check app/ tests/

# Auto-format
black app/ tests/

# Config: pyproject.toml [tool.black]
```

### isort (Import Sorter)

```bash
# Check imports
isort --check-only app/ tests/

# Sort imports
isort app/ tests/

# Config: pyproject.toml [tool.isort]
```

### Ruff (Fast Linter)

```bash
# Check code
ruff check app/ tests/

# Auto-fix
ruff check app/ tests/ --fix

# Config: pyproject.toml [tool.ruff]
```

### mypy (Type Checker)

```bash
# Type check
mypy app/

# Strict mode
mypy app/ --strict

# Config: pyproject.toml [tool.mypy]
```

### Pre-commit Hook (Recommended)

```bash
# Install pre-commit
pip install pre-commit

# Create .pre-commit-config.yaml
cat > .pre-commit-config.yaml << 'EOF'
repos:
  - repo: https://github.com/psf/black
    rev: 23.12.1
    hooks:
      - id: black
  
  - repo: https://github.com/pycqa/isort
    rev: 5.13.2
    hooks:
      - id: isort
  
  - repo: https://github.com/astral-sh/ruff-pre-commit
    rev: v0.1.8
    hooks:
      - id: ruff
        args: [--fix, --exit-non-zero-on-fix]
EOF

# Install hooks
pre-commit install

# Run manually
pre-commit run --all-files
```

---

## 🎯 Best Practices

### Before Committing

```bash
# 1. Run linters
pnpm lint          # Frontend
pnpm lint          # Admin (in admin/)
black app/ tests/  # Backend
ruff check app/    # Backend

# 2. Run type checks
pnpm type-check    # Frontend/Admin
mypy app/          # Backend

# 3. Run tests
pytest -m unit     # Backend (fast)
pnpm test:unit     # Frontend (if exists)

# 4. Check git status
git status
git diff
```

### Creating PRs

1. **Write descriptive title:** `feat: add user profile page` or `fix: resolve login issue`
2. **Add description:** What changed, why, and how to test
3. **Link issues:** `Closes #123` or `Fixes #456`
4. **Wait for CI:** All checks must pass
5. **Review preview:** Check Netlify preview deployment
6. **Request review:** Tag appropriate reviewers

### Reviewing PRs

1. **Check CI status:** All workflows green
2. **Review preview:** Test in Netlify preview
3. **Review code:** Check logic, tests, documentation
4. **Test locally:** `git checkout feature-branch && ...`
5. **Approve or request changes**

---

## 📚 Additional Resources

### Documentation
- [CI/CD Implementation Summary](CI-CD-IMPLEMENTATION-SUMMARY.md)
- [Phase 2 Summary](PHASE-2-SUMMARY.md)
- [Backend README](backend/README.md) _(create if needed)_

### Tools
- [pytest Documentation](https://docs.pytest.org/)
- [Playwright Documentation](https://playwright.dev/)
- [Black Documentation](https://black.readthedocs.io/)
- [Ruff Documentation](https://docs.astral.sh/ruff/)

### GitHub Actions
- [Workflow Runs](../../actions)
- [Security Alerts](../../security)
- [Dependabot](../../security/dependabot)

---

## 🆘 Getting Help

1. **Check documentation:** Start with this guide
2. **Search issues:** GitHub Issues tab
3. **Check CI logs:** Actions tab → Failed workflow
4. **Ask team:** Slack #fibona-dev channel
5. **Create issue:** Detailed description + reproduction steps

---

**Quick Links:**
- [Backend API Docs](http://localhost:8000/docs) (local)
- [Codecov Dashboard](https://codecov.io/gh/YOUR_ORG/fibona)
- [Netlify Dashboard](https://app.netlify.com/)
- [Vercel Dashboard](https://vercel.com/dashboard)

---

**Happy Coding! 🚀**

