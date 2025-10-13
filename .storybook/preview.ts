import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'

// Import global styles
import '../src/assets/main.css'

// Import design tokens
import { tokens } from '../src/design/tokens'

// Setup Pinia
const pinia = createPinia()

// Setup i18n
const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en: {},
    fa: {}
  }
})

setup((app) => {
  app.use(pinia)
  app.use(i18n)
})

const preview: Preview = {
  parameters: {
    // Background colors from design tokens
    backgrounds: {
      default: 'light',
      values: [
        { name: 'Light', value: '#ffffff' },
        { name: 'Neutral 50', value: tokens.color.neutral[50] },
        { name: 'Neutral 100', value: tokens.color.neutral[100] },
        { name: 'Primary 50', value: tokens.color.primary[50] },
        { name: 'Dark', value: tokens.color.neutral[900] },
      ],
    },
    // Viewport presets
    viewport: {
      viewports: {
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
};

export default preview;
