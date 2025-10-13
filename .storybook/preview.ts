import type { Preview } from '@storybook/vue3-vite'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import type { App } from 'vue'

// Import global styles
import '../src/assets/main.css'

// Import design tokens
import { tokens } from '../src/design/tokens'

// Import locale messages
import enMessages from '../src/locales/en/index'
import faMessages from '../src/locales/fa/index'

// Create Pinia store instance
const pinia = createPinia()

// Create i18n instance with full translations
const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en: enMessages,
    fa: faMessages
  }
})

const preview: Preview = {
  parameters: {
    // Background colors from design tokens
    backgrounds: {
      options: {
        light: { name: 'Light', value: '#ffffff' },
        neutral_50: { name: 'Neutral 50', value: tokens.color.neutral[50] },
        neutral_100: { name: 'Neutral 100', value: tokens.color.neutral[100] },
        primary_50: { name: 'Primary 50', value: tokens.color.primary[50] },
        dark: { name: 'Dark', value: tokens.color.neutral[900] }
      }
    },
    // Viewport presets
    viewport: {
      options: {
        mobile: {
          name: 'Mobile',
          styles: { width: '375px', height: '667px' },
        },
        tablet: {
          name: 'Tablet',
          styles: { width: '768px', height: '1024px' },
        },
        desktop: {
          name: 'Desktop',
          styles: { width: '1280px', height: '720px' },
        },
        wide: {
          name: 'Wide',
          styles: { width: '1920px', height: '1080px' },
        },
      },
    },
    // Controls configuration
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true,
    },
    // Actions configuration
    actions: { argTypesRegex: '^on[A-Z].*' },
    // A11y configuration
    a11y: {
      config: {
        rules: [
          {
            // Allow color contrast to be flexible for design tokens
            id: 'color-contrast',
            enabled: true,
          },
        ],
      },
    },
  },

  globalTypes: {
    // Add locale switcher toolbar
    locale: {
      name: 'Locale',
      description: 'Internationalization locale',
      defaultValue: 'en',
      toolbar: {
        icon: 'globe',
        items: [
          { value: 'en', title: 'English', right: '🇺🇸' },
          { value: 'fa', title: 'فارسی', right: '🇮🇷' },
        ],
        showName: true,
      },
    },
    // Add RTL direction toggle
    direction: {
      name: 'Direction',
      description: 'Text direction',
      defaultValue: 'ltr',
      toolbar: {
        icon: 'transfer',
        items: [
          { value: 'ltr', title: 'LTR' },
          { value: 'rtl', title: 'RTL' },
        ],
        showName: true,
      },
    },
  },

  // Add decorator to install plugins and sync locale/direction changes
  decorators: [
    (story, context) => {
      const locale = context.globals.locale || 'en'
      const direction = context.globals.direction || 'ltr'

      // Update i18n locale
      i18n.global.locale.value = locale

      // Update HTML attributes
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('lang', locale)
        document.documentElement.setAttribute('dir', direction)
      }

      return {
        components: { story },
        setup() {
          // Return direction so template can access it
          return { direction }
        },
        template: '<div :dir="direction"><story /></div>',
        beforeCreate() {
          // Install Pinia and i18n on the Vue app instance
          const app = this.$.appContext.app as App
          if (!app.config.globalProperties.$pinia) {
            app.use(pinia)
          }
          if (!app.config.globalProperties.$i18n) {
            app.use(i18n)
          }
        },
      }
    },
  ],

  initialGlobals: {
    backgrounds: {
      value: 'light'
    }
  }
};

export default preview;
