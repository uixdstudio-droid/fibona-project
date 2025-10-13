import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Badge from './Badge.vue'

const meta: Meta<typeof Badge> = {
  title: 'Design System/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline'],
      description: 'Visual style variant',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Badge size',
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
Badge component for labels, tags, and status indicators.

**Usage Guidelines**:
- Use \`primary\` for prominent badges (solid background)
- Use \`secondary\` for subtle badges (light background)
- Use \`outline\` for minimal badges (border only)
- Sizes: sm (text-xs), md (text-sm), lg (text-base)

**Common Use Cases**:
- Category labels
- Status indicators
- Counts and notifications
- Tags and filters
        `
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof meta>

// Variant examples
export const Primary: Story = {
  args: {
    variant: 'primary',
    size: 'md',
  },
  render: (args) => ({
    components: { Badge },
    setup() { return { args } },
    template: `<Badge v-bind="args">Primary Badge</Badge>`
  })
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    size: 'md',
  },
  render: (args) => ({
    components: { Badge },
    setup() { return { args } },
    template: `<Badge v-bind="args">Secondary Badge</Badge>`
  })
}

export const Outline: Story = {
  args: {
    variant: 'outline',
    size: 'md',
  },
  render: (args) => ({
    components: { Badge },
    setup() { return { args } },
    template: `<Badge v-bind="args">Outline Badge</Badge>`
  })
}

// Size variants
export const Small: Story = {
  args: {
    variant: 'primary',
    size: 'sm',
  },
  render: (args) => ({
    components: { Badge },
    setup() { return { args } },
    template: `<Badge v-bind="args">Small</Badge>`
  })
}

export const Medium: Story = {
  args: {
    variant: 'primary',
    size: 'md',
  },
  render: (args) => ({
    components: { Badge },
    setup() { return { args } },
    template: `<Badge v-bind="args">Medium</Badge>`
  })
}

export const Large: Story = {
  args: {
    variant: 'primary',
    size: 'lg',
  },
  render: (args) => ({
    components: { Badge },
    setup() { return { args } },
    template: `<Badge v-bind="args">Large</Badge>`
  })
}

// Composition examples
export const AllVariants: Story = {
  render: () => ({
    components: { Badge },
    template: `
      <div class="flex gap-4 flex-wrap items-center p-6">
        <Badge variant="primary">Primary</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'All badge variants displayed together for comparison.'
      }
    }
  }
}

export const AllSizes: Story = {
  render: () => ({
    components: { Badge },
    template: `
      <div class="flex gap-4 items-center p-6">
        <Badge variant="primary" size="sm">Small</Badge>
        <Badge variant="primary" size="md">Medium</Badge>
        <Badge variant="primary" size="lg">Large</Badge>
      </div>
    `
  })
}

export const WithCounts: Story = {
  render: () => ({
    components: { Badge },
    template: `
      <div class="flex gap-4 items-center p-6">
        <Badge variant="primary" size="sm">3</Badge>
        <Badge variant="primary" size="md">12</Badge>
        <Badge variant="primary" size="lg">99+</Badge>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Badges used for counts and notifications.'
      }
    }
  }
}

export const CategoryTags: Story = {
  render: () => ({
    components: { Badge },
    template: `
      <div class="p-6">
        <h3 class="text-lg font-bold mb-4">Article Categories</h3>
        <div class="flex gap-2 flex-wrap">
          <Badge variant="secondary">Technology</Badge>
          <Badge variant="secondary">Design</Badge>
          <Badge variant="secondary">Business</Badge>
          <Badge variant="secondary">Marketing</Badge>
          <Badge variant="secondary">Development</Badge>
          <Badge variant="secondary">UX/UI</Badge>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Badges used as category tags in content.'
      }
    }
  }
}

export const StatusIndicators: Story = {
  render: () => ({
    components: { Badge },
    template: `
      <div class="space-y-4 p-6">
        <div class="flex items-center gap-3">
          <Badge variant="primary" size="sm">Active</Badge>
          <span class="text-gray-700">User account is active</span>
        </div>

        <div class="flex items-center gap-3">
          <Badge variant="secondary" size="sm">Pending</Badge>
          <span class="text-gray-700">Payment is pending</span>
        </div>

        <div class="flex items-center gap-3">
          <Badge variant="outline" size="sm">Draft</Badge>
          <span class="text-gray-700">Article in draft status</span>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Badges used as status indicators.'
      }
    }
  }
}

export const WithContent: Story = {
  render: () => ({
    components: { Badge },
    template: `
      <div class="max-w-2xl p-6">
        <article class="bg-white p-6 rounded-lg shadow-md">
          <div class="flex items-center gap-2 mb-3">
            <Badge variant="secondary" size="sm">Technology</Badge>
            <Badge variant="outline" size="sm">Featured</Badge>
          </div>

          <h2 class="text-2xl font-bold mb-3">The Future of Web Development</h2>

          <p class="text-gray-600 mb-4">
            Exploring the latest trends, tools, and techniques shaping modern web development in 2025 and beyond.
          </p>

          <div class="flex items-center gap-4 text-sm text-gray-500">
            <span>Oct 13, 2025</span>
            <span>•</span>
            <span>5 min read</span>
            <span>•</span>
            <Badge variant="primary" size="sm">New</Badge>
          </div>
        </article>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Badges integrated with article content.'
      }
    }
  }
}

export const ProductCard: Story = {
  render: () => ({
    components: { Badge },
    template: `
      <div class="max-w-sm p-6">
        <div class="bg-white rounded-lg shadow-lg overflow-hidden">
          <div class="relative">
            <div class="h-48 bg-gradient-to-br from-primary-400 to-primary-600"></div>
            <div class="absolute top-3 right-3">
              <Badge variant="primary" size="sm">20% OFF</Badge>
            </div>
          </div>

          <div class="p-4">
            <div class="flex items-center gap-2 mb-2">
              <Badge variant="secondary" size="sm">New Arrival</Badge>
              <Badge variant="outline" size="sm">Limited</Badge>
            </div>

            <h3 class="text-xl font-bold mb-2">Premium Product</h3>
            <p class="text-gray-600 mb-3">High-quality product with amazing features.</p>

            <div class="flex items-center justify-between">
              <span class="text-2xl font-bold text-gray-900">$99</span>
              <button class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Badges used in a product card for promotions and labels.'
      }
    }
  }
}

export const UserProfile: Story = {
  render: () => ({
    components: { Badge },
    template: `
      <div class="max-w-md p-6">
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full"></div>
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-1">
                <h3 class="text-xl font-bold">John Doe</h3>
                <Badge variant="primary" size="sm">Pro</Badge>
              </div>
              <p class="text-gray-600 text-sm">Full Stack Developer</p>
            </div>
          </div>

          <div class="flex gap-2 flex-wrap">
            <Badge variant="secondary" size="sm">Vue.js</Badge>
            <Badge variant="secondary" size="sm">TypeScript</Badge>
            <Badge variant="secondary" size="sm">Node.js</Badge>
            <Badge variant="secondary" size="sm">Python</Badge>
          </div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Badges used in a user profile for skills and status.'
      }
    }
  }
}

