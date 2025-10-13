import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Icon from './Icon.vue'

const meta: Meta<typeof Icon> = {
  title: 'Design System/Icon',
  component: Icon,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
      description: 'Icon name from the icon map',
    },
    class: {
      control: 'text',
      description: 'Additional CSS classes',
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
Icon component using emoji-based icons for simplicity.

**Usage**:
\`\`\`vue
<Icon name="star" />
<Icon name="heart" class="text-red-500" />
\`\`\`

**Available Icons**:
Common icons include: star, heart, check, clock, globe, users, calendar, briefcase, and many more.

**Styling**:
Use Tailwind classes to customize size, color, and spacing:
- Size: \`text-2xl\`, \`text-3xl\`, \`text-4xl\`
- Color: \`text-primary-600\`, \`text-red-500\`
- Spacing: \`mr-2\`, \`ml-4\`
        `
      }
    }
  }
}

export default meta

type Story = StoryObj<typeof meta>

// Basic examples
export const Star: Story = {
  args: {
    name: 'star',
  },
}

export const Heart: Story = {
  args: {
    name: 'heart',
  },
}

export const Check: Story = {
  args: {
    name: 'check',
  },
}

// Size variants
export const Sizes: Story = {
  render: () => ({
    components: { Icon },
    template: `
      <div class="flex gap-4 items-center p-6">
        <Icon name="star" class="text-base" />
        <Icon name="star" class="text-2xl" />
        <Icon name="star" class="text-3xl" />
        <Icon name="star" class="text-4xl" />
        <Icon name="star" class="text-5xl" />
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Icons at different sizes using Tailwind text classes.'
      }
    }
  }
}

// All available icons
export const AllIcons: Story = {
  render: () => ({
    components: { Icon },
    template: `
      <div class="grid grid-cols-4 md:grid-cols-8 gap-4 p-6">
        <div class="flex flex-col items-center gap-1">
          <Icon name="star" class="text-3xl" />
          <span class="text-xs text-gray-600">star</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="heart" class="text-3xl" />
          <span class="text-xs text-gray-600">heart</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="check" class="text-3xl" />
          <span class="text-xs text-gray-600">check</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="clock" class="text-3xl" />
          <span class="text-xs text-gray-600">clock</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="globe" class="text-3xl" />
          <span class="text-xs text-gray-600">globe</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="users" class="text-3xl" />
          <span class="text-xs text-gray-600">users</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="calendar" class="text-3xl" />
          <span class="text-xs text-gray-600">calendar</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="briefcase" class="text-3xl" />
          <span class="text-xs text-gray-600">briefcase</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="flag-iran" class="text-3xl" />
          <span class="text-xs text-gray-600">flag-iran</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="flag-us" class="text-3xl" />
          <span class="text-xs text-gray-600">flag-us</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="document-text" class="text-3xl" />
          <span class="text-xs text-gray-600">document</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="shield-check" class="text-3xl" />
          <span class="text-xs text-gray-600">shield</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="truck" class="text-3xl" />
          <span class="text-xs text-gray-600">truck</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="building" class="text-3xl" />
          <span class="text-xs text-gray-600">building</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="cog" class="text-3xl" />
          <span class="text-xs text-gray-600">cog</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Icon name="target" class="text-3xl" />
          <span class="text-xs text-gray-600">target</span>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of commonly used icons in the system.'
      }
    }
  }
}

// Usage examples
export const WithText: Story = {
  render: () => ({
    components: { Icon },
    template: `
      <div class="flex flex-col gap-3 p-6">
        <div class="flex items-center gap-2">
          <Icon name="star" />
          <span>Featured Item</span>
        </div>

        <div class="flex items-center gap-2">
          <Icon name="check" class="text-green-600" />
          <span>Verified Account</span>
        </div>

        <div class="flex items-center gap-2">
          <Icon name="clock" class="text-gray-500" />
          <span>5 minutes ago</span>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Icons combined with text for labels and indicators.'
      }
    }
  }
}

export const InButtons: Story = {
  render: () => ({
    components: { Icon },
    template: `
      <div class="flex gap-4 p-6">
        <button class="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
          <Icon name="check" />
          <span>Confirm</span>
        </button>

        <button class="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          <Icon name="calendar" />
          <span>Schedule</span>
        </button>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Icons used in button components.'
      }
    }
  }
}

export const FeatureList: Story = {
  render: () => ({
    components: { Icon },
    template: `
      <div class="max-w-md p-6">
        <h3 class="text-2xl font-bold mb-6">Key Features</h3>

        <div class="space-y-4">
          <div class="flex items-start gap-3">
            <Icon name="check" class="text-green-600 text-xl mt-0.5" />
            <div>
              <h4 class="font-semibold mb-1">Fast Performance</h4>
              <p class="text-sm text-gray-600">Lightning-fast load times for the best experience.</p>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <Icon name="shield-check" class="text-blue-600 text-xl mt-0.5" />
            <div>
              <h4 class="font-semibold mb-1">Secure by Default</h4>
              <p class="text-sm text-gray-600">Enterprise-grade security protects your data.</p>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <Icon name="users" class="text-purple-600 text-xl mt-0.5" />
            <div>
              <h4 class="font-semibold mb-1">Team Collaboration</h4>
              <p class="text-sm text-gray-600">Work together seamlessly with your team.</p>
            </div>
          </div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Icons used in a feature list layout.'
      }
    }
  }
}

