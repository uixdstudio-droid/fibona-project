import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Grid from './Grid.vue'

const meta: Meta<typeof Grid> = {
  title: 'Design System/Grid',
  component: Grid,
  tags: ['autodocs'],
  argTypes: {
    cols: {
      control: 'object',
      description: 'Responsive column configuration',
    },
    gap: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Gap between grid items',
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
Grid component for responsive layouts with flexible column configurations.

**Usage Guidelines**:
- Define columns for different breakpoints: base, sm, md, lg, xl
- Default: 1 column (mobile), 2 columns (tablet+)
- Gap options: sm (1rem), md (1.5rem), lg (2rem)

**Responsive Breakpoints**:
- base: All sizes (default)
- sm: 640px and up
- md: 768px and up
- lg: 1024px and up
- xl: 1280px and up

**Common Patterns**:
- \`{ base: 1, md: 2, lg: 3 }\` - 1, 2, then 3 columns
- \`{ base: 2, md: 3, lg: 4 }\` - 2, 3, then 4 columns
- \`{ base: 1, lg: 2 }\` - 1, then 2 columns
        `
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof meta>

// Helper for demo boxes
const DemoBox = (num: number) => `
  <div class="bg-primary-200 p-6 rounded-lg border-2 border-primary-400 text-center font-semibold">
    Item ${num}
  </div>
`

// Basic examples
export const TwoColumns: Story = {
  args: {
    cols: { base: 1, md: 2 },
    gap: 'md',
  },
  render: (args) => ({
    components: { Grid },
    setup() { return { args } },
    template: `
      <Grid v-bind="args">
        ${[1, 2, 3, 4].map(DemoBox).join('\n        ')}
      </Grid>
    `
  })
}

export const ThreeColumns: Story = {
  args: {
    cols: { base: 1, md: 2, lg: 3 },
    gap: 'md',
  },
  render: (args) => ({
    components: { Grid },
    setup() { return { args } },
    template: `
      <Grid v-bind="args">
        ${[1, 2, 3, 4, 5, 6].map(DemoBox).join('\n        ')}
      </Grid>
    `
  })
}

export const FourColumns: Story = {
  args: {
    cols: { base: 1, sm: 2, md: 3, lg: 4 },
    gap: 'md',
  },
  render: (args) => ({
    components: { Grid },
    setup() { return { args } },
    template: `
      <Grid v-bind="args">
        ${[1, 2, 3, 4, 5, 6, 7, 8].map(DemoBox).join('\n        ')}
      </Grid>
    `
  })
}

// Gap variants
export const SmallGap: Story = {
  args: {
    cols: { base: 1, md: 3 },
    gap: 'sm',
  },
  render: (args) => ({
    components: { Grid },
    setup() { return { args } },
    template: `
      <Grid v-bind="args">
        ${[1, 2, 3, 4, 5, 6].map(DemoBox).join('\n        ')}
      </Grid>
    `
  })
}

export const LargeGap: Story = {
  args: {
    cols: { base: 1, md: 2 },
    gap: 'lg',
  },
  render: (args) => ({
    components: { Grid },
    setup() { return { args } },
    template: `
      <Grid v-bind="args">
        ${[1, 2, 3, 4].map(DemoBox).join('\n        ')}
      </Grid>
    `
  })
}

// Composition examples
export const ProductGrid: Story = {
  render: () => ({
    components: { Grid },
    template: `
      <Grid :cols="{ base: 1, sm: 2, lg: 4 }" gap="md">
        <div class="bg-white p-4 rounded-lg shadow-md">
          <div class="w-full h-40 bg-gradient-to-br from-primary-400 to-primary-600 rounded mb-3"></div>
          <h3 class="font-bold mb-1">Product 1</h3>
          <p class="text-sm text-gray-600 mb-2">Description of product</p>
          <p class="text-xl font-bold text-primary-600">$99</p>
        </div>

        <div class="bg-white p-4 rounded-lg shadow-md">
          <div class="w-full h-40 bg-gradient-to-br from-primary-400 to-primary-600 rounded mb-3"></div>
          <h3 class="font-bold mb-1">Product 2</h3>
          <p class="text-sm text-gray-600 mb-2">Description of product</p>
          <p class="text-xl font-bold text-primary-600">$149</p>
        </div>

        <div class="bg-white p-4 rounded-lg shadow-md">
          <div class="w-full h-40 bg-gradient-to-br from-primary-400 to-primary-600 rounded mb-3"></div>
          <h3 class="font-bold mb-1">Product 3</h3>
          <p class="text-sm text-gray-600 mb-2">Description of product</p>
          <p class="text-xl font-bold text-primary-600">$199</p>
        </div>

        <div class="bg-white p-4 rounded-lg shadow-md">
          <div class="w-full h-40 bg-gradient-to-br from-primary-400 to-primary-600 rounded mb-3"></div>
          <h3 class="font-bold mb-1">Product 4</h3>
          <p class="text-sm text-gray-600 mb-2">Description of product</p>
          <p class="text-xl font-bold text-primary-600">$249</p>
        </div>
      </Grid>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a product grid: 1 column (mobile), 2 (tablet), 4 (desktop).'
      }
    }
  }
}

export const FeatureGrid: Story = {
  render: () => ({
    components: { Grid },
    template: `
      <Grid :cols="{ base: 1, md: 3 }" gap="lg">
        <div class="text-center">
          <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="text-3xl">🚀</span>
          </div>
          <h3 class="text-xl font-bold mb-2">Fast Performance</h3>
          <p class="text-gray-600">
            Lightning-fast load times ensure the best user experience.
          </p>
        </div>

        <div class="text-center">
          <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="text-3xl">🔒</span>
          </div>
          <h3 class="text-xl font-bold mb-2">Secure by Default</h3>
          <p class="text-gray-600">
            Enterprise-grade security protects your data at all times.
          </p>
        </div>

        <div class="text-center">
          <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="text-3xl">💡</span>
          </div>
          <h3 class="text-xl font-bold mb-2">Easy to Use</h3>
          <p class="text-gray-600">
            Intuitive interface for users of all skill levels.
          </p>
        </div>
      </Grid>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a feature grid with icons and descriptions.'
      }
    }
  }
}

export const BlogPostGrid: Story = {
  render: () => ({
    components: { Grid },
    template: `
      <Grid :cols="{ base: 1, md: 2, lg: 3 }" gap="md">
        <article class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="h-48 bg-gradient-to-br from-primary-500 to-primary-700"></div>
          <div class="p-6">
            <span class="text-xs text-primary-600 font-semibold uppercase">Technology</span>
            <h3 class="text-xl font-bold mt-2 mb-3">The Future of Web Dev</h3>
            <p class="text-gray-600 text-sm mb-4">
              Exploring the latest trends and tools shaping modern development.
            </p>
            <div class="flex items-center justify-between text-sm text-gray-500">
              <span>5 min read</span>
              <span>Oct 13, 2025</span>
            </div>
          </div>
        </article>

        <article class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="h-48 bg-gradient-to-br from-primary-500 to-primary-700"></div>
          <div class="p-6">
            <span class="text-xs text-primary-600 font-semibold uppercase">Design</span>
            <h3 class="text-xl font-bold mt-2 mb-3">UI/UX Best Practices</h3>
            <p class="text-gray-600 text-sm mb-4">
              Essential guidelines for creating exceptional user experiences.
            </p>
            <div class="flex items-center justify-between text-sm text-gray-500">
              <span>7 min read</span>
              <span>Oct 12, 2025</span>
            </div>
          </div>
        </article>

        <article class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="h-48 bg-gradient-to-br from-primary-500 to-primary-700"></div>
          <div class="p-6">
            <span class="text-xs text-primary-600 font-semibold uppercase">Business</span>
            <h3 class="text-xl font-bold mt-2 mb-3">Startup Growth Strategies</h3>
            <p class="text-gray-600 text-sm mb-4">
              Proven methods for scaling your business effectively.
            </p>
            <div class="flex items-center justify-between text-sm text-gray-500">
              <span>10 min read</span>
              <span>Oct 11, 2025</span>
            </div>
          </div>
        </article>
      </Grid>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a blog post grid with responsive columns.'
      }
    }
  }
}

export const TeamGrid: Story = {
  render: () => ({
    components: { Grid },
    template: `
      <Grid :cols="{ base: 1, sm: 2, lg: 4 }" gap="md">
        <div class="text-center">
          <div class="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4"></div>
          <h3 class="font-bold text-lg">John Doe</h3>
          <p class="text-sm text-gray-600">CEO & Founder</p>
        </div>

        <div class="text-center">
          <div class="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4"></div>
          <h3 class="font-bold text-lg">Jane Smith</h3>
          <p class="text-sm text-gray-600">CTO</p>
        </div>

        <div class="text-center">
          <div class="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4"></div>
          <h3 class="font-bold text-lg">Mike Johnson</h3>
          <p class="text-sm text-gray-600">Lead Designer</p>
        </div>

        <div class="text-center">
          <div class="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4"></div>
          <h3 class="font-bold text-lg">Sarah Williams</h3>
          <p class="text-sm text-gray-600">Product Manager</p>
        </div>
      </Grid>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a team member grid with avatars and titles.'
      }
    }
  }
}

export const DashboardGrid: Story = {
  render: () => ({
    components: { Grid },
    template: `
      <Grid :cols="{ base: 1, md: 2, lg: 4 }" gap="md">
        <div class="bg-white p-6 rounded-lg shadow-md">
          <div class="text-sm text-gray-600 mb-1">Total Users</div>
          <div class="text-3xl font-bold mb-2">12,543</div>
          <div class="text-sm text-green-600">↑ 12% from last month</div>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-md">
          <div class="text-sm text-gray-600 mb-1">Revenue</div>
          <div class="text-3xl font-bold mb-2">$45.2K</div>
          <div class="text-sm text-green-600">↑ 8% from last month</div>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-md">
          <div class="text-sm text-gray-600 mb-1">Active Projects</div>
          <div class="text-3xl font-bold mb-2">89</div>
          <div class="text-sm text-red-600">↓ 3% from last month</div>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-md">
          <div class="text-sm text-gray-600 mb-1">Satisfaction</div>
          <div class="text-3xl font-bold mb-2">98%</div>
          <div class="text-sm text-green-600">↑ 2% from last month</div>
        </div>
      </Grid>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a dashboard metrics grid with KPI cards.'
      }
    }
  }
}

