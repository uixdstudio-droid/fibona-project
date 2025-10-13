import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Heading from './Heading.vue'

const meta: Meta<typeof Heading> = {
  title: 'Design System/Heading',
  component: Heading,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['display-1', 'display-2', 'heading-1', 'heading-2', 'heading-3', 'heading-4', 'heading-5', 'heading-6'],
      description: 'Typography variant',
    },
    align: {
      control: 'radio',
      options: ['left', 'center', 'right'],
      description: 'Text alignment',
    },
    weight: {
      control: 'select',
      options: ['semibold', 'bold', 'extrabold'],
      description: 'Font weight',
    },
    color: {
      control: 'select',
      options: ['default', 'muted', 'primary', 'white'],
      description: 'Text color',
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
Heading component for typography hierarchy.

**Usage Guidelines**:
- Use \`display-1\` and \`display-2\` for hero sections
- Use \`heading-1\` through \`heading-6\` for content hierarchy
- Maintain semantic HTML structure (h1 for page title, etc.)
- Use \`weight\` to adjust visual emphasis

**Responsive Behavior**:
- All variants have responsive font sizes
- Automatically adjusts on mobile, tablet, and desktop
        `
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof meta>

// Display variants
export const Display1: Story = {
  args: {
    variant: 'display-1',
  },
  render: (args) => ({
    components: { Heading },
    setup() { return { args } },
    template: `<Heading v-bind="args">The Future of Technology</Heading>`
  })
}

export const Display2: Story = {
  args: {
    variant: 'display-2',
  },
  render: (args) => ({
    components: { Heading },
    setup() { return { args } },
    template: `<Heading v-bind="args">Innovation at Scale</Heading>`
  })
}

// Heading variants
export const Heading1: Story = {
  args: {
    variant: 'heading-1',
  },
  render: (args) => ({
    components: { Heading },
    setup() { return { args } },
    template: `<Heading v-bind="args">Page Title</Heading>`
  })
}

export const Heading2: Story = {
  args: {
    variant: 'heading-2',
  },
  render: (args) => ({
    components: { Heading },
    setup() { return { args } },
    template: `<Heading v-bind="args">Section Heading</Heading>`
  })
}

export const Heading3: Story = {
  args: {
    variant: 'heading-3',
  },
  render: (args) => ({
    components: { Heading },
    setup() { return { args } },
    template: `<Heading v-bind="args">Subsection Title</Heading>`
  })
}

export const Heading4: Story = {
  args: {
    variant: 'heading-4',
  },
  render: (args) => ({
    components: { Heading },
    setup() { return { args } },
    template: `<Heading v-bind="args">Minor Heading</Heading>`
  })
}

// Color variants
export const Primary: Story = {
  args: {
    variant: 'heading-2',
    color: 'primary',
  },
  render: (args) => ({
    components: { Heading },
    setup() { return { args } },
    template: `<Heading v-bind="args">Primary Color Heading</Heading>`
  })
}

export const Muted: Story = {
  args: {
    variant: 'heading-2',
    color: 'muted',
  },
  render: (args) => ({
    components: { Heading },
    setup() { return { args } },
    template: `<Heading v-bind="args">Muted Color Heading</Heading>`
  })
}

export const WhiteOnDark: Story = {
  args: {
    variant: 'heading-2',
    color: 'white',
  },
  render: (args) => ({
    components: { Heading },
    setup() { return { args } },
    template: `
      <div class="bg-gray-900 p-8">
        <Heading v-bind="args">White Heading on Dark Background</Heading>
      </div>
    `
  }),
  globals: {
    backgrounds: {
      value: "dark"
    }
  },
}

// Alignment variants
export const CenterAligned: Story = {
  args: {
    variant: 'heading-2',
    align: 'center',
  },
  render: (args) => ({
    components: { Heading },
    setup() { return { args } },
    template: `<Heading v-bind="args">Center Aligned Heading</Heading>`
  })
}

export const RightAligned: Story = {
  args: {
    variant: 'heading-2',
    align: 'right',
  },
  render: (args) => ({
    components: { Heading },
    setup() { return { args } },
    template: `<Heading v-bind="args">Right Aligned Heading</Heading>`
  })
}

// Weight variants
export const Extrabold: Story = {
  args: {
    variant: 'heading-2',
    weight: 'extrabold',
  },
  render: (args) => ({
    components: { Heading },
    setup() { return { args } },
    template: `<Heading v-bind="args">Extrabold Weight</Heading>`
  })
}

// Composition examples
export const TypographyHierarchy: Story = {
  render: () => ({
    components: { Heading },
    template: `
      <div class="space-y-6 p-6">
        <Heading variant="display-1">Display 1</Heading>
        <Heading variant="display-2">Display 2</Heading>
        <Heading variant="heading-1">Heading 1</Heading>
        <Heading variant="heading-2">Heading 2</Heading>
        <Heading variant="heading-3">Heading 3</Heading>
        <Heading variant="heading-4">Heading 4</Heading>
        <Heading variant="heading-5">Heading 5</Heading>
        <Heading variant="heading-6">Heading 6</Heading>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete typography hierarchy from largest to smallest.'
      }
    }
  }
}

export const HeroSection: Story = {
  render: () => ({
    components: { Heading },
    template: `
      <div class="bg-gradient-to-br from-primary-900 via-primary-700 to-primary-600 p-12 text-center">
        <Heading variant="display-1" color="white" align="center" weight="extrabold">
          Transform Your Business
        </Heading>
        <p class="mt-4 text-xl text-white/90">
          with cutting-edge technology solutions
        </p>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Common hero section pattern with display heading.'
      }
    }
  }
}

