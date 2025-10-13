import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LanguageSwitcher from './LanguageSwitcher.vue'

const meta: Meta<typeof LanguageSwitcher> = {
  title: 'Design System/LanguageSwitcher',
  component: LanguageSwitcher,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Language switcher component for i18n support.

**Features**:
- Dropdown menu with available languages
- Flag icons for visual identification
- Persists selection to localStorage
- Updates document direction (LTR/RTL)
- Integrated with vue-i18n and vue-router

**Languages**:
- English (🇺🇸)
- فارسی (🇮🇷)

**Usage**:
Typically placed in the header or navigation area. Automatically handles:
- Route navigation to preserve current page
- Direction (RTL for Persian, LTR for English)
- HTML lang attribute
- Local storage persistence

**Note**: Requires vue-i18n and vue-router to be configured in your app.
        `
      }
    }
  }
}

export default meta

type Story = StoryObj<typeof meta>

// Default state
export const Default: Story = {
  render: () => ({
    components: { LanguageSwitcher },
    template: `
      <div class="p-6 flex justify-center">
        <LanguageSwitcher />
      </div>
    `
  })
}

// In header context
export const InHeader: Story = {
  render: () => ({
    components: { LanguageSwitcher },
    template: `
      <header class="bg-white shadow-sm">
        <div class="max-w-7xl mx-auto px-4 py-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-8">
              <div class="text-2xl font-bold text-primary-600">Fibona</div>
              <nav class="hidden md:flex gap-6">
                <a href="#" class="text-gray-700 hover:text-primary-600">Home</a>
                <a href="#" class="text-gray-700 hover:text-primary-600">Services</a>
                <a href="#" class="text-gray-700 hover:text-primary-600">About</a>
                <a href="#" class="text-gray-700 hover:text-primary-600">Contact</a>
              </nav>
            </div>

            <div class="flex items-center gap-4">
              <LanguageSwitcher />
              <button class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </header>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Language switcher in a typical header layout.'
      }
    }
  }
}

// Mobile header
export const MobileHeader: Story = {
  render: () => ({
    components: { LanguageSwitcher },
    template: `
      <header class="bg-white shadow-sm">
        <div class="px-4 py-4">
          <div class="flex items-center justify-between">
            <div class="text-xl font-bold text-primary-600">Fibona</div>

            <div class="flex items-center gap-3">
              <LanguageSwitcher />
              <button class="p-2">
                <span class="text-2xl">☰</span>
              </button>
            </div>
          </div>
        </div>
      </header>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Language switcher in a mobile header layout.'
      }
    }
  }
}

// In footer
export const InFooter: Story = {
  render: () => ({
    components: { LanguageSwitcher },
    template: `
      <footer class="bg-gray-900 text-white py-12">
        <div class="max-w-7xl mx-auto px-4">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 class="text-lg font-bold mb-4">Company</h3>
              <ul class="space-y-2 text-gray-400">
                <li><a href="#" class="hover:text-white">About Us</a></li>
                <li><a href="#" class="hover:text-white">Careers</a></li>
                <li><a href="#" class="hover:text-white">Press</a></li>
              </ul>
            </div>

            <div>
              <h3 class="text-lg font-bold mb-4">Resources</h3>
              <ul class="space-y-2 text-gray-400">
                <li><a href="#" class="hover:text-white">Blog</a></li>
                <li><a href="#" class="hover:text-white">Help Center</a></li>
                <li><a href="#" class="hover:text-white">Guides</a></li>
              </ul>
            </div>

            <div>
              <h3 class="text-lg font-bold mb-4">Legal</h3>
              <ul class="space-y-2 text-gray-400">
                <li><a href="#" class="hover:text-white">Privacy</a></li>
                <li><a href="#" class="hover:text-white">Terms</a></li>
                <li><a href="#" class="hover:text-white">Security</a></li>
              </ul>
            </div>

            <div>
              <h3 class="text-lg font-bold mb-4">Language</h3>
              <LanguageSwitcher />
            </div>
          </div>

          <div class="pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2025 Fibona. All rights reserved.</p>
          </div>
        </div>
      </footer>
    `
  }),

  parameters: {
    docs: {
      description: {
        story: 'Language switcher in a footer layout.'
      }
    }
  },

  globals: {
    backgrounds: {
      value: "dark"
    }
  }
}

// Standalone
export const Standalone: Story = {
  render: () => ({
    components: { LanguageSwitcher },
    template: `
      <div class="p-12 bg-gray-50 flex flex-col items-center gap-6">
        <h2 class="text-2xl font-bold text-gray-900">Select Your Language</h2>
        <p class="text-gray-600 text-center max-w-md">
          Choose your preferred language to continue. This selection will be saved and applied across the site.
        </p>
        <LanguageSwitcher />
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Language switcher as a standalone element for language selection pages.'
      }
    }
  }
}

// With context
export const WithContext: Story = {
  render: () => ({
    components: { LanguageSwitcher },
    template: `
      <div class="max-w-4xl mx-auto p-8">
        <div class="bg-white rounded-lg shadow-lg p-8">
          <div class="flex items-start justify-between mb-6">
            <div>
              <h1 class="text-3xl font-bold text-gray-900 mb-2">
                Welcome to Fibona
              </h1>
              <p class="text-gray-600">
                Your global technology partner
              </p>
            </div>

            <LanguageSwitcher />
          </div>

          <div class="prose max-w-none">
            <p class="text-gray-700 leading-relaxed">
              We provide innovative solutions to businesses worldwide. Our platform supports multiple languages to serve our global community. Select your preferred language from the dropdown above.
            </p>
          </div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Language switcher with contextual content showing its practical use.'
      }
    }
  }
}

