# 🚀 Fibona Website & CMS

End-to-end marketing solutions platform with integrated content management system for regulated industries.

[![CI/CD](https://github.com/oshaghisina/New-Fibona/actions/workflows/ci.yml/badge.svg)](https://github.com/oshaghisina/New-Fibona/actions)
[![Deploy](https://github.com/oshaghisina/New-Fibona/actions/workflows/deploy-server.yml/badge.svg)](https://github.com/oshaghisina/New-Fibona/actions)

## 📋 Table of Contents
- [Quick Start](#-quick-start)
- [Services](#-services)
- [Development Scripts](#-development-scripts)
- [Development](#-development)
- [Production](#-production)
- [Documentation](#-documentation)
- [Contributing](#-contributing)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/oshaghisina/New-Fibona.git
cd New-Fibona

# Start all development servers
./scripts/start-dev.sh

# Health check (wait 10 seconds)
./scripts/health-check.sh

# Stop all servers
./scripts/stop-dev.sh
```

## 🌐 Services

### Local Development
| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:5173 | Public website |
| **Admin Panel** | http://localhost:3001 | CMS interface |
| **Backend API** | http://localhost:8000 | REST API |
| **API Docs** | http://localhost:8000/docs | Swagger UI |

### Production
| Service | URL | Status |
|---------|-----|--------|
| **Website** | http://5.223.41.183 | ✅ Live |
| **Admin Panel** | http://5.223.41.183/panel | ✅ Live |

## 🛠️ Development Scripts

All scripts are located in `./scripts/` directory:

### Core Scripts
| Script | Description | Usage |
|--------|-------------|-------|
| **start-dev.sh** | Start all services | `./scripts/start-dev.sh` |
| **stop-dev.sh** | Stop all services | `./scripts/stop-dev.sh` |
| **health-check.sh** | Check service health | `./scripts/health-check.sh` |

### Monitoring & Debugging
| Script | Description | Usage |
|--------|-------------|-------|
| **status-report.sh** | Complete system status | `./scripts/status-report.sh` |
| **view-logs.sh** | View service logs | `./scripts/view-logs.sh [service]` |
| **watch-logs.sh** | Real-time log monitoring | `./scripts/watch-logs.sh [service]` |
| **restart-service.sh** | Restart individual service | `./scripts/restart-service.sh [service]` |

### Maintenance
| Script | Description | Usage |
|--------|-------------|-------|
| **cleanup.sh** | Clean caches and artifacts | `./scripts/cleanup.sh` |
| **benchmark.sh** | Performance testing | `./scripts/benchmark.sh` |

### Examples

```bash
# View backend logs (last 50 lines)
./scripts/view-logs.sh backend

# Watch frontend logs in real-time
./scripts/watch-logs.sh frontend

# Get complete system status
./scripts/status-report.sh

# Restart a specific service
./scripts/restart-service.sh admin

# Run performance benchmarks
./scripts/benchmark.sh

# Clean up temporary files
./scripts/cleanup.sh
```

## 💻 Development

### Prerequisites
- Node.js 20+
- Python 3.11+
- pnpm 10+

### Installation

```bash
# Frontend
cd Fibona-website
pnpm install

# Admin
cd ../admin
pnpm install

# Backend
cd ../Fibona-website/backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Running Services

**Option 1: Automated (Recommended)**
```bash
./scripts/start-dev.sh    # Start all
./scripts/health-check.sh # Verify
./scripts/stop-dev.sh     # Stop all
```

**Option 2: Manual**
```bash
# Backend
cd Fibona-website/backend
source venv/bin/activate
uvicorn app.main:app --reload

# Frontend
cd Fibona-website
pnpm dev

# Admin
cd admin
pnpm dev
```

## 🚀 Production

### Automated Deployment
Push to `master` branch triggers automatic deployment:
```bash
git push origin master
```

Monitor at: https://github.com/oshaghisina/New-Fibona/actions

### Manual Deployment
See [Deployment Guide](docs/DEPLOYMENT.md)

## 📚 Documentation

- **[Project Summary](docs/PROJECT-SUMMARY.md)** - Architecture & overview
- **[Deployment Guide](docs/DEPLOYMENT.md)** - Production deployment
- **[Troubleshooting](docs/TROUBLESHOOTING.md)** - Common issues & solutions
- **[Contributing](CONTRIBUTING.md)** - Development guidelines
- **[Verification Prompt](VERIFICATION-PROMPT.md)** - AI verification guide
- **[Business Information](docs/Business%20information/)** - Business docs

## 🔧 Tech Stack

### Frontend
- Vue 3 + TypeScript
- Vite
- TailwindCSS
- Vue Router
- Vue I18n (English/Persian)

### Admin Panel
- Vue 3 + TypeScript
- Vuetify 3
- Vite
- Axios

### Backend
- FastAPI (Python)
- SQLModel
- SQLite / PostgreSQL
- Pydantic
- Alembic (migrations)

### DevOps
- GitHub Actions (CI/CD)
- Nginx
- Ubuntu 20.04 LTS

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 🐛 Issues & Support

- **Bugs**: [GitHub Issues](https://github.com/oshaghisina/New-Fibona/issues)
- **Questions**: [Discussions](https://github.com/oshaghisina/New-Fibona/discussions)
- **Troubleshooting**: [Guide](docs/TROUBLESHOOTING.md)

## 📊 Project Status

| Component | Status |
|-----------|--------|
| Frontend | ✅ Production Ready |
| Admin Panel | ✅ Production Ready |
| Backend API | ✅ Production Ready |
| CI/CD | ✅ Automated |
| Documentation | ✅ Complete |
| Development Tools | ✅ Complete |

## 🎯 Quick Commands Cheat Sheet

```bash
# Development
./scripts/start-dev.sh          # Start everything
./scripts/stop-dev.sh           # Stop everything
./scripts/restart-service.sh    # Restart one service

# Monitoring
./scripts/health-check.sh       # Quick health check
./scripts/status-report.sh      # Full status report
./scripts/view-logs.sh all      # View all logs

# Debugging
./scripts/watch-logs.sh backend # Live backend logs
./scripts/benchmark.sh          # Performance test

# Maintenance
./scripts/cleanup.sh            # Clean temporary files
git push origin master          # Deploy to production
```

## 📝 License

Copyright © 2025 Fibona. All rights reserved.

---

**Built with ❤️ by the Fibona team**

For more information, visit our [documentation](docs/).
