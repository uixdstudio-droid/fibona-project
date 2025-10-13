import type { Meta, StoryObj } from '@storybook/vue3'
import Card from './Card.vue'

const meta: Meta<typeof Card> = {
  title: 'Design System/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['elevated', 'outlined', 'ghost'],
      description: 'Visual style variant',
    },
    interactive: {
      control: 'boolean',
      description: 'Add hover effects for clickable cards',
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'xl'],
      description: 'Internal padding',
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
Card component for grouping related content with consistent styling.

**Usage Guidelines**:
- Use \`elevated\` (default) for prominent content cards with shadow
- Use \`outlined\` for subtle cards with border
- Use \`ghost\` for minimal styling
- Enable \`interactive\` for clickable/hoverable cards
- Padding options: none (0), sm (1rem), md (1.5rem), lg (2rem), xl (2.5rem)

**Design Features**:
- Rounded corners (rounded-2xl)
- Backdrop blur effect for depth
- Smooth transitions
- Interactive hover states
        `
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof meta>

// Variant examples
export const Elevated: Story = {
  args: {
    variant: 'elevated',
    padding: 'md',
  },
  render: (args) => ({
    components: { Card },
    setup() { return { args } },
    template: `
      <Card v-bind="args">
        <h3 class="text-xl font-bold mb-2">Elevated Card</h3>
        <p class="text-gray-600">
          Default card style with shadow elevation. Great for prominent content that needs to stand out from the background.
        </p>
      </Card>
    `
  })
}

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    padding: 'md',
  },
  render: (args) => ({
    components: { Card },
    setup() { return { args } },
    template: `
      <Card v-bind="args">
        <h3 class="text-xl font-bold mb-2">Outlined Card</h3>
        <p class="text-gray-600">
          Subtle card with border. Perfect for content that needs structure without heavy visual weight.
        </p>
      </Card>
    `
  })
}

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    padding: 'md',
  },
  render: (args) => ({
    components: { Card },
    setup() { return { args } },
    template: `
      <div class="bg-gray-50 p-8">
        <Card v-bind="args">
          <h3 class="text-xl font-bold mb-2">Ghost Card</h3>
          <p class="text-gray-600">
            Minimal styling with transparent background. Useful for grouping content without visual boundaries.
          </p>
        </Card>
      </div>
    `
  })
}

// Interactive variant
export const Interactive: Story = {
  args: {
    variant: 'elevated',
    interactive: true,
    padding: 'md',
  },
  render: (args) => ({
    components: { Card },
    setup() { return { args } },
    template: `
      <Card v-bind="args" class="cursor-pointer">
        <h3 class="text-xl font-bold mb-2">Interactive Card</h3>
        <p class="text-gray-600">
          Hover over this card to see the interactive effect. Perfect for clickable cards like blog posts or product listings.
        </p>
        <p class="text-primary-600 font-semibold mt-4">Click to learn more →</p>
      </Card>
    `
  })
}

// Padding variants
export const NoPadding: Story = {
  args: {
    variant: 'elevated',
    padding: 'none',
  },
  render: (args) => ({
    components: { Card },
    setup() { return { args } },
    template: `
      <Card v-bind="args">
        <img src="https://via.placeholder.com/400x200/6366f1/ffffff?text=Image" alt="Card image" class="w-full rounded-t-2xl" />
        <div class="p-6">
          <h3 class="text-xl font-bold mb-2">Card with Image</h3>
          <p class="text-gray-600">
            No padding allows full-width images. Add padding to inner content as needed.
          </p>
        </div>
      </Card>
    `
  })
}

export const SmallPadding: Story = {
  args: {
    variant: 'elevated',
    padding: 'sm',
  },
  render: (args) => ({
    components: { Card },
    setup() { return { args } },
    template: `
      <Card v-bind="args">
        <h3 class="text-lg font-bold mb-1">Small Padding (1rem)</h3>
        <p class="text-sm text-gray-600">Compact card for dense layouts.</p>
      </Card>
    `
  })
}

export const LargePadding: Story = {
  args: {
    variant: 'elevated',
    padding: 'lg',
  },
  render: (args) => ({
    components: { Card },
    setup() { return { args } },
    template: `
      <Card v-bind="args">
        <h3 class="text-xl font-bold mb-2">Large Padding (2rem)</h3>
        <p class="text-gray-600">Spacious card for featured content.</p>
      </Card>
    `
  })
}

export const ExtraLargePadding: Story = {
  args: {
    variant: 'elevated',
    padding: 'xl',
  },
  render: (args) => ({
    components: { Card },
    setup() { return { args } },
    template: `
      <Card v-bind="args">
        <h3 class="text-2xl font-bold mb-3">Extra Large Padding (2.5rem)</h3>
        <p class="text-gray-600">Maximum padding for hero cards or important announcements.</p>
      </Card>
    `
  })
}

// Composition examples
export const AllVariants: Story = {
  render: () => ({
    components: { Card },
    template: `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        <Card variant="elevated" padding="md">
          <h4 class="font-bold mb-2">Elevated</h4>
          <p class="text-sm text-gray-600">Shadow elevation</p>
        </Card>
        
        <Card variant="outlined" padding="md">
          <h4 class="font-bold mb-2">Outlined</h4>
          <p class="text-sm text-gray-600">Border style</p>
        </Card>
        
        <Card variant="ghost" padding="md">
          <h4 class="font-bold mb-2">Ghost</h4>
          <p class="text-sm text-gray-600">Minimal style</p>
        </Card>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'All card variants displayed together for comparison.'
      }
    }
  }
}

export const ProductCard: Story = {
  render: () => ({
    components: { Card },
    template: `
      <div class="max-w-sm">
        <Card variant="elevated" padding="none" interactive>
          <img src="https://via.placeholder.com/400x300/6366f1/ffffff?text=Product" alt="Product" class="w-full rounded-t-2xl" />
          <div class="p-6">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-primary-600 uppercase">Category</span>
              <span class="text-2xl font-bold text-gray-900">$99</span>
            </div>
            <h3 class="text-xl font-bold mb-2">Product Name</h3>
            <p class="text-gray-600 mb-4">
              High-quality product with amazing features. Perfect for your needs.
            </p>
            <button class="w-full bg-primary-600 text-white py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
              Add to Cart
            </button>
          </div>
        </Card>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a product card with image, pricing, and call-to-action.'
      }
    }
  }
}

export const BlogPostCard: Story = {
  render: () => ({
    components: { Card },
    template: `
      <div class="max-w-2xl">
        <Card variant="elevated" padding="lg" interactive>
          <div class="flex items-start gap-4">
            <img src="https://via.placeholder.com/100/6366f1/ffffff?text=👤" alt="Author" class="w-16 h-16 rounded-full" />
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-2">
                <span class="text-sm font-semibold text-gray-900">John Doe</span>
                <span class="text-sm text-gray-500">•</span>
                <span class="text-sm text-gray-500">5 min read</span>
                <span class="text-sm text-gray-500">•</span>
                <span class="text-sm text-gray-500">Jan 15, 2024</span>
              </div>
              <h3 class="text-2xl font-bold mb-3">How to Build Better Products</h3>
              <p class="text-gray-600 mb-4">
                Learn the essential principles of product development and how to create solutions that users love. This comprehensive guide covers everything from ideation to launch.
              </p>
              <div class="flex gap-2">
                <span class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">Design</span>
                <span class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">Product</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a blog post card with author info, metadata, and tags.'
      }
    }
  }
}

export const FeatureCard: Story = {
  render: () => ({
    components: { Card },
    template: `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        <Card variant="outlined" padding="lg" class="text-center">
          <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="text-3xl">🚀</span>
          </div>
          <h3 class="text-xl font-bold mb-2">Fast Performance</h3>
          <p class="text-gray-600">
            Lightning-fast load times and smooth interactions for the best user experience.
          </p>
        </Card>
        
        <Card variant="outlined" padding="lg" class="text-center">
          <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="text-3xl">🔒</span>
          </div>
          <h3 class="text-xl font-bold mb-2">Secure by Default</h3>
          <p class="text-gray-600">
            Enterprise-grade security to protect your data and privacy at all times.
          </p>
        </Card>
        
        <Card variant="outlined" padding="lg" class="text-center">
          <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="text-3xl">💡</span>
          </div>
          <h3 class="text-xl font-bold mb-2">Easy to Use</h3>
          <p class="text-gray-600">
            Intuitive interface designed for users of all skill levels to get started quickly.
          </p>
        </Card>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of feature cards in a grid layout with icons and descriptions.'
      }
    }
  }
}

export const StatCard: Story = {
  render: () => ({
    components: { Card },
    template: `
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 p-6">
        <Card variant="elevated" padding="md">
          <div class="text-sm font-medium text-gray-500 mb-1">Total Users</div>
          <div class="text-3xl font-bold text-gray-900">12,543</div>
          <div class="text-sm text-green-600 font-medium mt-2">↑ 12% from last month</div>
        </Card>
        
        <Card variant="elevated" padding="md">
          <div class="text-sm font-medium text-gray-500 mb-1">Revenue</div>
          <div class="text-3xl font-bold text-gray-900">$45.2K</div>
          <div class="text-sm text-green-600 font-medium mt-2">↑ 8% from last month</div>
        </Card>
        
        <Card variant="elevated" padding="md">
          <div class="text-sm font-medium text-gray-500 mb-1">Active Projects</div>
          <div class="text-3xl font-bold text-gray-900">89</div>
          <div class="text-sm text-red-600 font-medium mt-2">↓ 3% from last month</div>
        </Card>
        
        <Card variant="elevated" padding="md">
          <div class="text-sm font-medium text-gray-500 mb-1">Satisfaction</div>
          <div class="text-3xl font-bold text-gray-900">98%</div>
          <div class="text-sm text-green-600 font-medium mt-2">↑ 2% from last month</div>
        </Card>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of stat cards for dashboard metrics and KPIs.'
      }
    }
  }
}

export const TestimonialCard: Story = {
  render: () => ({
    components: { Card },
    template: `
      <div class="max-w-2xl mx-auto">
        <Card variant="elevated" padding="xl">
          <div class="flex items-center gap-1 mb-4">
            <span class="text-yellow-400 text-2xl">★</span>
            <span class="text-yellow-400 text-2xl">★</span>
            <span class="text-yellow-400 text-2xl">★</span>
            <span class="text-yellow-400 text-2xl">★</span>
            <span class="text-yellow-400 text-2xl">★</span>
          </div>
          <p class="text-xl text-gray-700 mb-6 italic">
            "This product has completely transformed how we work. The team is more productive, and our customers are happier than ever. Highly recommended!"
          </p>
          <div class="flex items-center gap-4">
            <img src="https://via.placeholder.com/60/6366f1/ffffff?text=JD" alt="Customer" class="w-12 h-12 rounded-full" />
            <div>
              <div class="font-bold text-gray-900">Jane Doe</div>
              <div class="text-sm text-gray-500">CEO, Company Inc.</div>
            </div>
          </div>
        </Card>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a testimonial card with rating, quote, and customer info.'
      }
    }
  }
}

