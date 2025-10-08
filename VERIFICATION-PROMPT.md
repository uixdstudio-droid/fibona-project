# 🔍 Fibona Project Verification Prompt for AI Assistant

## Context
This project is a production-ready marketing platform called **Fibona** with an integrated CMS. It consists of three main components: a public-facing Vue.js website, an admin panel (Vuetify), and a FastAPI backend. The project has undergone comprehensive cleanup, organization, and documentation.

## Your Task
Please verify and validate the following aspects of this project. For each section, confirm whether the implementation is correct, complete, and follows best practices.

---

## 1️⃣ **Repository Structure & Organization**

### Verify:
- [ ] `.gitignore` properly excludes development files, logs, databases, and temporary documentation
- [ ] Root `README.md` exists with:
  - GitHub Actions status badges
  - Quick start instructions
  - Service URLs (local and production)
  - Tech stack documentation
  - Links to all other documentation
- [ ] `CONTRIBUTING.md` exists with:
  - Contribution workflow
  - Commit message conventions (Conventional Commits)
  - Code style guidelines
  - PR process
- [ ] Documentation structure:
  ```
  docs/
  ├── DEPLOYMENT.md
  ├── TROUBLESHOOTING.md
  ├── PROJECT-SUMMARY.md
  ├── Business information/
  └── archive/
  ```

### Expected Files to Check:
```bash
ls -la .gitignore
ls -la README.md
ls -la CONTRIBUTING.md
ls -la docs/DEPLOYMENT.md
ls -la docs/TROUBLESHOOTING.md
ls -la docs/PROJECT-SUMMARY.md
```

### Questions to Answer:
1. Does `.gitignore` exclude `node_modules/`, `*.log`, `*.db`, and `dist/` directories?
2. Does `README.md` have status badges from GitHub Actions?
3. Are all documentation files properly formatted in Markdown?
4. Is the `/docs/archive` directory present for temporary documentation?

---

## 2️⃣ **Development Scripts & Automation**

### Verify:
- [ ] `scripts/start-dev.sh` exists and is executable
- [ ] `scripts/stop-dev.sh` exists and is executable
- [ ] `scripts/health-check.sh` exists and is executable
- [ ] Scripts properly manage PIDs in `.dev-pids/` directory
- [ ] Scripts create logs in `logs/` directory
- [ ] All scripts have proper error handling

### Test Commands:
```bash
# Check scripts exist and are executable
ls -lah scripts/

# Expected output should show:
# -rwxr-xr-x  start-dev.sh
# -rwxr-xr-x  stop-dev.sh
# -rwxr-xr-x  health-check.sh
```

### Script Functionality to Verify:

#### `start-dev.sh` should:
1. Create `.dev-pids/` directory
2. Start backend on port 8000 (FastAPI)
3. Start frontend on port 5173 (Vite)
4. Start admin on port 3001 (Vuetify)
5. Save PIDs to `.dev-pids/backend.pid`, `.dev-pids/frontend.pid`, `.dev-pids/admin.pid`
6. Redirect logs to `logs/backend.log`, `logs/frontend.log`, `logs/admin.log`
7. Display colored output with service URLs

#### `stop-dev.sh` should:
1. Read PIDs from `.dev-pids/` files
2. Gracefully kill processes
3. Remove PID files
4. Display status of stopped services

#### `health-check.sh` should:
1. Check backend at `http://localhost:8000/docs`
2. Check frontend at `http://localhost:5173`
3. Check admin at `http://localhost:3001`
4. Display colored status (green for healthy, red for unhealthy)
5. Exit with code 0 if all healthy, code 1 otherwise

### Questions to Answer:
1. Can you run `./scripts/start-dev.sh` successfully?
2. Does `./scripts/health-check.sh` show all services as healthy after waiting 10 seconds?
3. Does `./scripts/stop-dev.sh` properly terminate all processes?
4. Are log files created in the `logs/` directory?

---

## 3️⃣ **Documentation Quality**

### Verify Each Document:

#### `README.md`
- [ ] Has project title and description
- [ ] Includes GitHub Actions badges (CI/CD status)
- [ ] Contains table of contents
- [ ] Lists all services with URLs (local and production)
- [ ] Provides quick start instructions
- [ ] Documents prerequisites (Node 20+, Python 3.11+, pnpm 10+)
- [ ] Explains tech stack
- [ ] Links to all other documentation
- [ ] Has contributing section

#### `CONTRIBUTING.md`
- [ ] Explains contribution workflow
- [ ] Documents commit message format (Conventional Commits)
- [ ] Provides code style guidelines
- [ ] Explains testing requirements
- [ ] Details PR process
- [ ] Includes bug report template guidance
- [ ] Has feature request guidance

#### `docs/DEPLOYMENT.md`
- [ ] Documents production environment details
- [ ] Explains automated deployment via GitHub Actions
- [ ] Lists required GitHub Secrets
- [ ] Provides manual deployment steps
- [ ] Includes nginx configuration examples
- [ ] Has rollback procedure
- [ ] Provides post-deployment checklist
- [ ] Includes troubleshooting section

#### `docs/TROUBLESHOOTING.md`
- [ ] Covers development issues (services won't start, health check fails, database issues)
- [ ] Covers deployment issues (GitHub Actions fails, push fails, deployment doesn't update)
- [ ] Covers production issues (404 errors, admin panel not loading, slow performance)
- [ ] Lists common error messages with solutions
- [ ] Provides debugging tips
- [ ] Includes useful debug commands
- [ ] Links to other resources

#### `docs/PROJECT-SUMMARY.md`
- [ ] Provides project overview
- [ ] Shows architecture diagram
- [ ] Documents project structure
- [ ] Lists key technologies
- [ ] Shows development status (completed, in progress, planned)
- [ ] Documents security measures
- [ ] Lists performance targets
- [ ] Includes resource links

### Questions to Answer:
1. Is all documentation written in clear, professional English?
2. Are code blocks properly formatted with syntax highlighting?
3. Are all internal links working?
4. Is the information accurate and up-to-date?

---

## 4️⃣ **Git History & Commits**

### Verify:
- [ ] Recent commits follow Conventional Commits format
- [ ] Commit messages are descriptive
- [ ] Changes are logically grouped
- [ ] All changes are pushed to `master` branch

### Expected Recent Commits:
```
1. docs: Phase 3 & 4 - comprehensive documentation and optimization
2. feat: Phase 2 - local development environment setup
3. docs: Phase 1 - repository cleanup and organization
```

### Test Commands:
```bash
# Check recent commits
git log --oneline -5

# Check commit messages format
git log --pretty=format:"%s" -5

# Verify on master branch
git branch --show-current
```

### Questions to Answer:
1. Do commit messages start with valid prefixes (feat:, docs:, fix:, etc.)?
2. Are commit messages descriptive and clear?
3. Is the repository on the `master` branch?
4. Have all changes been pushed to GitHub?

---

## 5️⃣ **GitHub Actions & CI/CD**

### Verify Workflows Exist:
```bash
ls -la Fibona-website/.github/workflows/
```

### Expected Workflows:
- [ ] `ci.yml` - Continuous Integration
- [ ] `deploy-server.yml` - Server Deployment
- [ ] `deploy.yml` - Alternative Deployment
- [ ] `security.yml` - Security Scanning
- [ ] `dependency-update.yml` - Dependency Management
- [ ] `backend-ci.yml` - Backend Tests
- [ ] `admin-ci.yml` - Admin Panel Tests
- [ ] `reusable-pnpm-setup.yml` - Reusable Workflow

### Verify in Each Workflow:
- [ ] Uses pnpm v10
- [ ] Triggers on `master` branch
- [ ] Has proper permissions
- [ ] Uses updated actions (v4 for cache, etc.)
- [ ] Has correct working directories

### Questions to Answer:
1. Do all workflows trigger on push to `master` branch?
2. Are GitHub Secrets properly referenced (SERVER_HOST, SERVER_USER, SERVER_PASSWORD)?
3. Are workflows using the latest action versions?
4. Is the deployment workflow configured for the correct server (5.223.41.183)?

---

## 6️⃣ **Production Deployment**

### Verify:
- [ ] Production website is accessible at `http://5.223.41.183`
- [ ] Admin panel is accessible at `http://5.223.41.183/panel`
- [ ] Nginx configuration exists for `/panel` path
- [ ] Deployment happens automatically on push to `master`

### Test Commands:
```bash
# Check if production site responds
curl -I http://5.223.41.183

# Check if admin panel responds
curl -I http://5.223.41.183/panel
```

### Questions to Answer:
1. Does the production website load without errors?
2. Is the admin panel accessible at the `/panel` path?
3. Are static assets loading correctly?
4. Does GitHub Actions deploy successfully?

---

## 7️⃣ **Project Structure**

### Verify Directory Structure:
```
New-Fibona/
├── .gitignore
├── README.md
├── CONTRIBUTING.md
├── VERIFICATION-PROMPT.md (this file)
├── Fibona-website/          # Frontend + Backend
│   ├── .github/workflows/   # CI/CD workflows
│   ├── backend/            # FastAPI backend
│   │   ├── app/
│   │   ├── alembic/
│   │   ├── requirements.txt
│   │   └── venv/
│   ├── src/               # Vue frontend
│   ├── public/
│   ├── package.json
│   └── pnpm-lock.yaml
├── admin/                  # Admin panel (Vuetify)
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── pnpm-lock.yaml
├── scripts/
│   ├── start-dev.sh
│   ├── stop-dev.sh
│   └── health-check.sh
├── docs/
│   ├── DEPLOYMENT.md
│   ├── TROUBLESHOOTING.md
│   ├── PROJECT-SUMMARY.md
│   ├── Business information/
│   └── archive/
└── logs/
    └── .gitkeep
```

### Questions to Answer:
1. Does the directory structure match the expected layout?
2. Are all key directories present?
3. Is the `admin/` directory at the root level?
4. Is the backend inside `Fibona-website/backend/`?

---

## 8️⃣ **Local Services (If Running)**

### Verify Running Services:
```bash
# Check if services are running
lsof -i :8000  # Backend
lsof -i :5173  # Frontend
lsof -i :3001  # Admin
```

### Test Service Health:
```bash
# Backend API docs
curl http://localhost:8000/docs

# Frontend
curl http://localhost:5173

# Admin
curl http://localhost:3001
```

### Questions to Answer:
1. Are all three services running?
2. Can you access the API docs at `http://localhost:8000/docs`?
3. Does the frontend load at `http://localhost:5173`?
4. Does the admin panel load at `http://localhost:3001`?

---

## 9️⃣ **Final Validation Checklist**

Please confirm:
- [ ] All documentation is present and complete
- [ ] All scripts are executable and functional
- [ ] Git history is clean and follows conventions
- [ ] GitHub Actions workflows are properly configured
- [ ] Production deployment is working
- [ ] Local development environment can be started/stopped easily
- [ ] Project structure is organized and logical
- [ ] All services can communicate with each other

---

## 🎯 **Expected Outcomes**

After verification, you should be able to:

1. ✅ Start all services with one command: `./scripts/start-dev.sh`
2. ✅ Check service health with: `./scripts/health-check.sh`
3. ✅ Stop all services with: `./scripts/stop-dev.sh`
4. ✅ Find answers to any question in the documentation
5. ✅ Deploy to production by pushing to `master` branch
6. ✅ Understand the project architecture from `docs/PROJECT-SUMMARY.md`
7. ✅ Troubleshoot issues using `docs/TROUBLESHOOTING.md`
8. ✅ Contribute following guidelines in `CONTRIBUTING.md`

---

## 📝 **Verification Report Template**

Please provide your findings in this format:

```markdown
# Fibona Project Verification Report

## Executive Summary
[Overall assessment: Pass/Fail and key findings]

## Detailed Findings

### 1. Repository Structure & Organization
- Status: ✅ Pass / ❌ Fail
- Issues Found: [list any issues]
- Recommendations: [list recommendations]

### 2. Development Scripts & Automation
- Status: ✅ Pass / ❌ Fail
- Issues Found: [list any issues]
- Recommendations: [list recommendations]

### 3. Documentation Quality
- Status: ✅ Pass / ❌ Fail
- Issues Found: [list any issues]
- Recommendations: [list recommendations]

### 4. Git History & Commits
- Status: ✅ Pass / ❌ Fail
- Issues Found: [list any issues]
- Recommendations: [list recommendations]

### 5. GitHub Actions & CI/CD
- Status: ✅ Pass / ❌ Fail
- Issues Found: [list any issues]
- Recommendations: [list recommendations]

### 6. Production Deployment
- Status: ✅ Pass / ❌ Fail
- Issues Found: [list any issues]
- Recommendations: [list recommendations]

### 7. Project Structure
- Status: ✅ Pass / ❌ Fail
- Issues Found: [list any issues]
- Recommendations: [list recommendations]

### 8. Local Services
- Status: ✅ Pass / ❌ Fail / ⚠️ N/A (not running)
- Issues Found: [list any issues]
- Recommendations: [list recommendations]

## Overall Score
[X/8 sections passed]

## Critical Issues
[List any critical issues that need immediate attention]

## Nice-to-Have Improvements
[List optional improvements]

## Conclusion
[Final verdict and overall recommendations]
```

---

## 🔗 **Reference Information**

- **Repository**: https://github.com/oshaghisina/New-Fibona
- **Production Website**: http://5.223.41.183
- **Production Admin**: http://5.223.41.183/panel
- **GitHub Actions**: https://github.com/oshaghisina/New-Fibona/actions

---

## 📞 **Questions to Ask the Original AI**

If you find any issues or have questions, please ask:

1. What was the specific problem being solved in [section]?
2. Why was [decision] made instead of [alternative]?
3. Are there any known limitations in [component]?
4. What should be prioritized for future improvements?
5. Are there any missing pieces that should be documented?

---

**Last Updated**: October 2025  
**Verification Version**: 1.0  
**Project Status**: Production Ready

