# 🚀 Fibona Website & CMS

End-to-end marketing solutions platform with integrated content management system.

## 📋 Table of Contents
- [Quick Start](#quick-start)
- [Services](#services)
- [Development](#development)
- [Production](#production)
- [Documentation](#documentation)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/oshaghisina/New-Fibona.git
cd New-Fibona

# Start all development servers
./scripts/start-dev.sh

# Health check
./scripts/health-check.sh

# Stop all servers
./scripts/stop-dev.sh
```

## 🌐 Services

### Local Development
- **Frontend**: http://localhost:5173
- **Admin Panel**: http://localhost:3001
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

### Production
- **Website**: http://5.223.41.183
- **Admin Panel**: http://5.223.41.183/panel
- **Backend API**: http://5.223.41.183:8000

## 💻 Development

### Prerequisites
- Node.js 20+
- Python 3.11+
- pnpm 10+

### Installation

#### Frontend & Admin
```bash
cd Fibona-website
pnpm install

cd ../admin
pnpm install
```

#### Backend
```bash
cd Fibona-website/backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Running Services

#### Option 1: Use Scripts (Recommended)
```bash
./scripts/start-dev.sh  # Start all services
./scripts/stop-dev.sh   # Stop all services
```

#### Option 2: Manual Start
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

### Manual Deployment
```bash
# Build frontend
cd Fibona-website
pnpm build

# Build admin
cd ../admin
pnpm build

# Deploy to server
./scripts/deploy.sh
```

### Automated Deployment
Push to `master` branch triggers automatic deployment via GitHub Actions.

## 📚 Documentation

- **Business Information**: `docs/Business information/`
- **Setup Guide**: Coming soon
- **API Documentation**: http://localhost:8000/docs
- **Troubleshooting**: Coming soon

## 🔧 Tech Stack

### Frontend
- Vue 3 + TypeScript
- Vite
- TailwindCSS
- Vue Router
- Vue I18n

### Admin Panel
- Vue 3 + TypeScript
- Vuetify 3
- Vite
- Vue Router

### Backend
- FastAPI (Python)
- SQLModel
- SQLite
- Pydantic

## 📝 License

Copyright © 2025 Fibona

---

**Built with ❤️ by the Fibona team**
