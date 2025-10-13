import type { Meta, StoryObj } from '@storybook/vue3'
import Stack from './Stack.vue'

const meta: Meta<typeof Stack> = {
  title: 'Design System/Stack',
  component: Stack,
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'radio',
      options: ['vertical', 'horizontal'],
      description: 'Stack direction',
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end'],
      description: 'Cross-axis alignment',
    },
    justify: {
      control: 'select',
      options: ['start', 'center', 'end', 'between'],
      description: 'Main-axis justification',
    },
    spacing: {
      control: 'select',
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Gap between items',
    },
    wrap: {
      control: 'boolean',
      description: 'Allow items to wrap',
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
Stack component for consistent spacing and layout of child elements.

**Usage Guidelines**:
- Use \`vertical\` (default) for stacking content vertically
- Use \`horizontal\` for side-by-side layouts
- Spacing options: none (0), xs (0.5rem), sm (0.75rem), md (1rem), lg (1.5rem), xl (2rem)
- Combine with \`align\` and \`justify\` for precise control

**Design Tokens**:
- Spacing follows the design system's spacing scale
- Consistent gaps ensure visual rhythm
        `
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof meta>

// Helper component for demo boxes
const DemoBox = `<div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item</div>`

// Direction variants
export const Vertical: Story = {
  args: {
    direction: 'vertical',
    spacing: 'md',
  },
  render: (args) => ({
    components: { Stack },
    setup() { return { args } },
    template: `
      <Stack v-bind="args">
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 1</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 2</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 3</div>
      </Stack>
    `
  })
}

export const Horizontal: Story = {
  args: {
    direction: 'horizontal',
    spacing: 'md',
  },
  render: (args) => ({
    components: { Stack },
    setup() { return { args } },
    template: `
      <Stack v-bind="args">
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 1</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 2</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 3</div>
      </Stack>
    `
  })
}

// Spacing variants
export const NoSpacing: Story = {
  args: {
    direction: 'vertical',
    spacing: 'none',
  },
  render: (args) => ({
    components: { Stack },
    setup() { return { args } },
    template: `
      <Stack v-bind="args">
        <div class="bg-primary-200 p-4 border-b-2 border-primary-400 text-center font-semibold">No Gap</div>
        <div class="bg-primary-200 p-4 border-b-2 border-primary-400 text-center font-semibold">Between</div>
        <div class="bg-primary-200 p-4 text-center font-semibold">Items</div>
      </Stack>
    `
  })
}

export const ExtraSmallSpacing: Story = {
  args: {
    direction: 'vertical',
    spacing: 'xs',
  },
  render: (args) => ({
    components: { Stack },
    setup() { return { args } },
    template: `
      <Stack v-bind="args">
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">XS Gap (0.5rem)</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Tight spacing</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">For compact layouts</div>
      </Stack>
    `
  })
}

export const SmallSpacing: Story = {
  args: {
    direction: 'vertical',
    spacing: 'sm',
  },
  render: (args) => ({
    components: { Stack },
    setup() { return { args } },
    template: `
      <Stack v-bind="args">
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">SM Gap (0.75rem)</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Cozy spacing</div>
      </Stack>
    `
  })
}

export const LargeSpacing: Story = {
  args: {
    direction: 'vertical',
    spacing: 'lg',
  },
  render: (args) => ({
    components: { Stack },
    setup() { return { args } },
    template: `
      <Stack v-bind="args">
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">LG Gap (1.5rem)</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Generous spacing</div>
      </Stack>
    `
  })
}

export const ExtraLargeSpacing: Story = {
  args: {
    direction: 'vertical',
    spacing: 'xl',
  },
  render: (args) => ({
    components: { Stack },
    setup() { return { args } },
    template: `
      <Stack v-bind="args">
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">XL Gap (2rem)</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Maximum spacing</div>
      </Stack>
    `
  })
}

// Alignment variants
export const CenterAligned: Story = {
  args: {
    direction: 'vertical',
    align: 'center',
    spacing: 'md',
  },
  render: (args) => ({
    components: { Stack },
    setup() { return { args } },
    template: `
      <Stack v-bind="args">
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold w-32">Small</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold w-48">Medium Width</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold w-64">Larger Width Item</div>
      </Stack>
    `
  })
}

export const EndAligned: Story = {
  args: {
    direction: 'vertical',
    align: 'end',
    spacing: 'md',
  },
  render: (args) => ({
    components: { Stack },
    setup() { return { args } },
    template: `
      <Stack v-bind="args">
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold w-32">Small</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold w-48">Medium Width</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold w-64">Larger Width Item</div>
      </Stack>
    `
  })
}

// Justification variants
export const JustifyCenter: Story = {
  args: {
    direction: 'horizontal',
    justify: 'center',
    spacing: 'md',
  },
  render: (args) => ({
    components: { Stack },
    setup() { return { args } },
    template: `
      <Stack v-bind="args">
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 1</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 2</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 3</div>
      </Stack>
    `
  })
}

export const JustifyBetween: Story = {
  args: {
    direction: 'horizontal',
    justify: 'between',
    spacing: 'md',
  },
  render: (args) => ({
    components: { Stack },
    setup() { return { args } },
    template: `
      <Stack v-bind="args">
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Left</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Center</div>
        <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Right</div>
      </Stack>
    `
  })
}

// Wrap variant
export const WithWrap: Story = {
  args: {
    direction: 'horizontal',
    spacing: 'md',
    wrap: true,
  },
  render: (args) => ({
    components: { Stack },
    setup() { return { args } },
    template: `
      <div class="w-96 border-2 border-dashed border-gray-300 p-4">
        <p class="text-sm text-gray-600 mb-4">Container width limited to show wrapping</p>
        <Stack v-bind="args">
          <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 1</div>
          <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 2</div>
          <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 3</div>
          <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 4</div>
          <div class="bg-primary-200 p-4 rounded border-2 border-primary-400 text-center font-semibold">Item 5</div>
        </Stack>
      </div>
    `
  })
}

// Composition examples
export const AllSpacings: Story = {
  render: () => ({
    components: { Stack },
    template: `
      <div class="space-y-8 p-6">
        <div>
          <h4 class="font-semibold mb-4 text-gray-700">None (gap-0)</h4>
          <Stack spacing="none" direction="vertical">
            <div class="bg-primary-100 p-3 border-b border-primary-300">Item</div>
            <div class="bg-primary-100 p-3 border-b border-primary-300">Item</div>
            <div class="bg-primary-100 p-3">Item</div>
          </Stack>
        </div>
        
        <div>
          <h4 class="font-semibold mb-4 text-gray-700">XS (gap-2 / 0.5rem)</h4>
          <Stack spacing="xs" direction="vertical">
            <div class="bg-primary-200 p-3 rounded">Item</div>
            <div class="bg-primary-200 p-3 rounded">Item</div>
          </Stack>
        </div>
        
        <div>
          <h4 class="font-semibold mb-4 text-gray-700">SM (gap-3 / 0.75rem)</h4>
          <Stack spacing="sm" direction="vertical">
            <div class="bg-primary-200 p-3 rounded">Item</div>
            <div class="bg-primary-200 p-3 rounded">Item</div>
          </Stack>
        </div>
        
        <div>
          <h4 class="font-semibold mb-4 text-gray-700">MD (gap-4 / 1rem) - Default</h4>
          <Stack spacing="md" direction="vertical">
            <div class="bg-primary-200 p-3 rounded">Item</div>
            <div class="bg-primary-200 p-3 rounded">Item</div>
          </Stack>
        </div>
        
        <div>
          <h4 class="font-semibold mb-4 text-gray-700">LG (gap-6 / 1.5rem)</h4>
          <Stack spacing="lg" direction="vertical">
            <div class="bg-primary-200 p-3 rounded">Item</div>
            <div class="bg-primary-200 p-3 rounded">Item</div>
          </Stack>
        </div>
        
        <div>
          <h4 class="font-semibold mb-4 text-gray-700">XL (gap-8 / 2rem)</h4>
          <Stack spacing="xl" direction="vertical">
            <div class="bg-primary-200 p-3 rounded">Item</div>
            <div class="bg-primary-200 p-3 rounded">Item</div>
          </Stack>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'All spacing options displayed together for comparison.'
      }
    }
  }
}

export const FormLayout: Story = {
  render: () => ({
    components: { Stack },
    template: `
      <div class="max-w-md">
        <Stack spacing="lg" direction="vertical">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Enter your name" />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" class="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Enter your email" />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea class="w-full px-3 py-2 border border-gray-300 rounded-md" rows="4" placeholder="Your message"></textarea>
          </div>
          
          <Stack spacing="md" direction="horizontal" justify="end">
            <button class="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Cancel</button>
            <button class="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700">Submit</button>
          </Stack>
        </Stack>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of using Stack for form layouts with consistent spacing.'
      }
    }
  }
}

export const ButtonGroup: Story = {
  render: () => ({
    components: { Stack },
    template: `
      <Stack spacing="md" direction="horizontal">
        <button class="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700">Primary Action</button>
        <button class="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Secondary</button>
        <button class="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Tertiary</button>
      </Stack>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Common button group pattern with consistent spacing.'
      }
    }
  }
}

