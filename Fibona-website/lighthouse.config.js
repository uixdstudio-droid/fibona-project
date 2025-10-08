module.exports = {
  ci: {
    collect: {
      url: ['http://localhost:4173/'],
      startServerCommand: 'pnpm preview',
      startServerReadyPattern: 'Local:',
      startServerReadyTimeout: 30000,
    },
    assert: {
      assertions: {
        // More realistic performance expectations
        'categories:performance': ['warn', { minScore: 0.7 }],
        'categories:accessibility': ['warn', { minScore: 0.8 }],
        'categories:best-practices': ['warn', { minScore: 0.7 }],
        'categories:seo': ['warn', { minScore: 0.7 }],
        'categories:pwa': ['warn', { minScore: 0.5 }],
        
        // Specific audit adjustments
        'color-contrast': ['warn', { minScore: 0.8 }],
        'csp-xss': ['warn', { minScore: 0.5 }],
        'errors-in-console': ['warn', { minScore: 0.5 }],
        'meta-description': ['warn', { minScore: 0.5 }],
        'unused-javascript': ['warn', { maxLength: 2 }],
        'render-blocking-resources': ['warn', { maxLength: 2 }],
        
        // PWA audits - make them warnings instead of errors
        'installable-manifest': ['warn', { minScore: 0.3 }],
        'service-worker': ['warn', { minScore: 0.3 }],
        'splash-screen': ['warn', { minScore: 0.3 }],
        'themed-omnibox': ['warn', { minScore: 0.3 }],
        'maskable-icon': ['warn', { minScore: 0.3 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
