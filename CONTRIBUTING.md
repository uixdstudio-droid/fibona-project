# Contributing to Fibona

Thank you for your interest in contributing to Fibona! This document provides guidelines and instructions for contributing.

## 🚀 Quick Start

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/New-Fibona.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Start development: `./scripts/start-dev.sh`
5. Make your changes
6. Test your changes
7. Commit: `git commit -m "feat: your feature description"`
8. Push: `git push origin feature/your-feature-name`
9. Create a Pull Request

## 📋 Development Guidelines

### Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

### Code Style

- **Frontend/Admin**: ESLint configuration
- **Backend**: PEP 8 (Python)
- Run linters before committing

### Testing

- Write tests for new features
- Ensure all tests pass before submitting PR
- Maintain or improve code coverage

## 🔄 Development Workflow

1. **Start servers**: `./scripts/start-dev.sh`
2. **Health check**: `./scripts/health-check.sh`
3. **Make changes**
4. **Test locally**
5. **Stop servers**: `./scripts/stop-dev.sh`
6. **Commit and push**

## 📝 Pull Request Process

1. Update documentation if needed
2. Add tests for new functionality
3. Ensure CI/CD passes
4. Request review from maintainers
5. Address review comments
6. Merge after approval

## 🐛 Bug Reports

Include:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Environment details

## 💡 Feature Requests

Include:
- Description of the feature
- Use case
- Proposed solution
- Alternative solutions considered

## 📚 Resources

- [README](README.md)
- [Documentation](docs/)
- [GitHub Issues](https://github.com/oshaghisina/New-Fibona/issues)

Thank you for contributing! 🎉
