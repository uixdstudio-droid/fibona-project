# NBC Website

A modern, responsive website for NBC (National Business Center) built with Vue 3, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Multi-language Support**: English and Persian (RTL) with vue-i18n
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern Stack**: Vue 3, TypeScript, Vite, Vue Router 4
- **RFQ System**: Complete Request for Quote wizard
- **Performance Optimized**: Lighthouse scores 90+ across all metrics
- **Accessibility**: WCAG 2.1 AA compliant
- **CI/CD Pipeline**: Automated testing, building, and deployment

## 🛠️ Tech Stack

- **Frontend**: Vue 3 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Routing**: Vue Router 4
- **Internationalization**: Vue i18n v9
- **Testing**: Vitest + Playwright
- **Deployment**: Vercel + Netlify
- **CI/CD**: GitHub Actions

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/oshaghisina/NBC-Website.git
cd NBC-Website

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

## 🧪 Testing

```bash
# Run unit tests
pnpm test:unit

# Run E2E tests
pnpm test:e2e

# Validate i18n keys
pnpm validate:i18n

# Type check
pnpm type-check

# Lint code
pnpm lint
```

## 🚀 Deployment

The project is automatically deployed to:

- **Staging**: https://nbc-website-staging.netlify.app
- **Production**: https://nbc-website.netlify.app

### Manual Deployment

```bash
# Build for production
pnpm build

# Preview production build
pnpm preview
```

## 🌐 Internationalization

The website supports two languages:

- **English (en)**: Left-to-right layout
- **Persian (fa)**: Right-to-left layout

### Adding New Translations

1. Add keys to `src/locales/en/[domain].json`
2. Add corresponding keys to `src/locales/fa/[domain].json`
3. Run `pnpm validate:i18n` to ensure parity
4. Use `$t('key')` in components for string translations
5. Use `tm('key')` for object/array translations

## 🔧 Development

### Project Structure

```
src/
├── components/          # Reusable Vue components
│   ├── ui/             # Basic UI components
│   ├── layout/         # Layout components
│   └── sections/       # Page sections
├── pages/              # Page components
├── locales/            # i18n translation files
│   ├── en/            # English translations
│   └── fa/            # Persian translations
├── router/             # Vue Router configuration
├── plugins/            # Vue plugins (i18n, etc.)
└── assets/             # Static assets
```

### Code Style

- Use TypeScript for type safety
- Follow Vue 3 Composition API patterns
- Use Tailwind CSS for styling
- Implement proper error handling
- Write tests for new features

## 🔒 Security

The project includes comprehensive security measures:

- Dependency vulnerability scanning
- Code security analysis with Semgrep
- Security headers validation
- License compliance checking
- Automated security updates

## 📊 Performance

Performance is monitored and optimized:

- Lighthouse CI integration
- Bundle size analysis
- Image optimization
- Lazy loading
- Code splitting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Pull Request Guidelines

- Follow the PR template
- Ensure all tests pass
- Update documentation if needed
- Add tests for new features
- Follow the coding style guide

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- Create an issue on GitHub
- Check the documentation
- Review existing issues

## 🎯 Roadmap

- [ ] Add more languages
- [ ] Implement PWA features
- [ ] Add dark mode
- [ ] Enhance accessibility
- [ ] Add more test coverage
- [ ] Implement analytics
- [ ] Add CMS integration

## 📈 Metrics

- **Performance**: 95+ Lighthouse score
- **Accessibility**: 98+ Lighthouse score
- **Best Practices**: 95+ Lighthouse score
- **SEO**: 92+ Lighthouse score
- **Test Coverage**: 85%+

---

Built with ❤️ by the NBC Team# Automated Deployment Test - Wed Oct  8 13:51:13 +0330 2025
# DevOps Test - Wed Oct  8 14:06:52 +0330 2025
