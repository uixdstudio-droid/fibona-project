import type { Meta, StoryObj } from '@storybook/vue3'
import Container from './Container.vue'

const meta: Meta<typeof Container> = {
  title: 'Design System/Container',
  component: Container,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Maximum width of container',
    },
    align: {
      control: 'radio',
      options: ['left', 'center'],
      description: 'Content alignment',
    },
    padding: {
      control: 'boolean',
      description: 'Apply responsive horizontal padding',
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
Container component for consistent page layouts and content width constraints.

**Usage Guidelines**:
- Use \`sm\` (max-w-3xl) for narrow content like articles
- Use \`md\` (max-w-4xl) for standard content
- Use \`lg\` (max-w-6xl) for wide content sections (default)
- Use \`xl\` (max-w-7xl) for maximum width layouts

**Responsive Behavior**:
- Automatically centers content with \`mx-auto\`
- Applies responsive padding: px-4 (mobile), px-6 (tablet), px-8 (desktop)
- Adapts to viewport width
        `
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof meta>

// Size variants
export const Small: Story = {
  args: {
    size: 'sm',
  },
  render: (args) => ({
    components: { Container },
    setup() { return { args } },
    template: `
      <Container v-bind="args">
        <div class="bg-primary-100 p-8 rounded-lg">
          <h3 class="text-xl font-bold mb-2">Small Container (max-w-3xl)</h3>
          <p class="text-gray-600">Perfect for articles, blog posts, and narrow content that benefits from shorter line lengths for better readability.</p>
        </div>
      </Container>
    `
  })
}

export const Medium: Story = {
  args: {
    size: 'md',
  },
  render: (args) => ({
    components: { Container },
    setup() { return { args } },
    template: `
      <Container v-bind="args">
        <div class="bg-primary-100 p-8 rounded-lg">
          <h3 class="text-xl font-bold mb-2">Medium Container (max-w-4xl)</h3>
          <p class="text-gray-600">Standard width for most content sections. Provides good balance between content width and whitespace.</p>
        </div>
      </Container>
    `
  })
}

export const Large: Story = {
  args: {
    size: 'lg',
  },
  render: (args) => ({
    components: { Container },
    setup() { return { args } },
    template: `
      <Container v-bind="args">
        <div class="bg-primary-100 p-8 rounded-lg">
          <h3 class="text-xl font-bold mb-2">Large Container (max-w-6xl) - Default</h3>
          <p class="text-gray-600">Wide layout for feature sections, grids, and content that needs more horizontal space.</p>
        </div>
      </Container>
    `
  })
}

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
  },
  render: (args) => ({
    components: { Container },
    setup() { return { args } },
    template: `
      <Container v-bind="args">
        <div class="bg-primary-100 p-8 rounded-lg">
          <h3 class="text-xl font-bold mb-2">Extra Large Container (max-w-7xl)</h3>
          <p class="text-gray-600">Maximum width for dashboards, data tables, and content that requires full horizontal space.</p>
        </div>
      </Container>
    `
  })
}

// Alignment variants
export const CenterAligned: Story = {
  args: {
    size: 'md',
    align: 'center',
  },
  render: (args) => ({
    components: { Container },
    setup() { return { args } },
    template: `
      <Container v-bind="args">
        <div class="bg-primary-100 p-8 rounded-lg">
          <h3 class="text-xl font-bold mb-2">Center Aligned Content</h3>
          <p class="text-gray-600">Content is centered within the container. Great for hero sections and call-to-action areas.</p>
        </div>
      </Container>
    `
  })
}

// Padding control
export const NoPadding: Story = {
  args: {
    size: 'lg',
    padding: false,
  },
  render: (args) => ({
    components: { Container },
    setup() { return { args } },
    template: `
      <Container v-bind="args">
        <div class="bg-primary-100 p-8 rounded-lg">
          <h3 class="text-xl font-bold mb-2">No Padding</h3>
          <p class="text-gray-600">Container without horizontal padding. Useful when child elements need to handle their own spacing.</p>
        </div>
      </Container>
    `
  })
}

// Composition examples
export const AllSizes: Story = {
  render: () => ({
    components: { Container },
    template: `
      <div class="space-y-8 bg-gray-50 p-8">
        <Container size="sm">
          <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h4 class="font-semibold mb-2">Small (max-w-3xl)</h4>
            <p class="text-sm text-gray-600">Narrow content container</p>
          </div>
        </Container>
        
        <Container size="md">
          <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h4 class="font-semibold mb-2">Medium (max-w-4xl)</h4>
            <p class="text-sm text-gray-600">Standard content container</p>
          </div>
        </Container>
        
        <Container size="lg">
          <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h4 class="font-semibold mb-2">Large (max-w-6xl)</h4>
            <p class="text-sm text-gray-600">Wide content container</p>
          </div>
        </Container>
        
        <Container size="xl">
          <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h4 class="font-semibold mb-2">Extra Large (max-w-7xl)</h4>
            <p class="text-sm text-gray-600">Maximum width container</p>
          </div>
        </Container>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'All container sizes displayed together for comparison.'
      }
    }
  }
}

export const TypicalPage: Story = {
  render: () => ({
    components: { Container },
    template: `
      <div>
        <!-- Hero Section -->
        <div class="bg-gradient-to-br from-primary-900 to-primary-700 py-20">
          <Container size="lg" align="center">
            <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
              Welcome to Our Platform
            </h1>
            <p class="text-xl text-white/90 mb-8">
              Build amazing things with our design system
            </p>
            <button class="bg-white text-primary-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
              Get Started
            </button>
          </Container>
        </div>
        
        <!-- Content Section -->
        <div class="py-16 bg-white">
          <Container size="md">
            <h2 class="text-3xl font-bold mb-6">About Our Service</h2>
            <p class="text-gray-600 mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <p class="text-gray-600">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </Container>
        </div>
        
        <!-- Features Grid -->
        <div class="py-16 bg-gray-50">
          <Container size="xl">
            <h2 class="text-3xl font-bold mb-12 text-center">Features</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div class="bg-white p-6 rounded-lg shadow-sm">
                <h3 class="font-semibold mb-2">Feature 1</h3>
                <p class="text-sm text-gray-600">Description of feature</p>
              </div>
              <div class="bg-white p-6 rounded-lg shadow-sm">
                <h3 class="font-semibold mb-2">Feature 2</h3>
                <p class="text-sm text-gray-600">Description of feature</p>
              </div>
              <div class="bg-white p-6 rounded-lg shadow-sm">
                <h3 class="font-semibold mb-2">Feature 3</h3>
                <p class="text-sm text-gray-600">Description of feature</p>
              </div>
            </div>
          </Container>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a typical page layout using different container sizes for different sections.'
      }
    }
  }
}

