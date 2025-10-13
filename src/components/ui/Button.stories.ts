import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Button from './Button.vue'
import { fn } from '@storybook/test'

const meta: Meta<typeof Button> = {
  title: 'Design System/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Button text content',
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'dark'],
      description: 'Visual style variant',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Button size',
    },
    icon: {
      control: 'text',
      description: 'Icon name (optional)',
    },
    iconPosition: {
      control: 'radio',
      options: ['left', 'right'],
      description: 'Icon position',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
    loading: {
      control: 'boolean',
      description: 'Loading state',
    },
  },
  args: {
    onClick: fn(),
  },
  parameters: {
    docs: {
      description: {
        component: `
Primary action button component with multiple variants, sizes, and states.

**Usage Guidelines**:
- Use \`primary\` for main call-to-action
- Use \`secondary\` for less prominent actions
- Use \`outline\` for tertiary actions
- Use \`ghost\` for subtle actions
- Use \`dark\` for light backgrounds

**Accessibility**:
- Always provide meaningful text
- Use loading state for async actions
- Respect disabled state
        `
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    text: 'Primary Button',
    variant: 'primary',
    size: 'md',
  },
}

export const Secondary: Story = {
  args: {
    text: 'Secondary Button',
    variant: 'secondary',
    size: 'md',
  },
}

export const Outline: Story = {
  args: {
    text: 'Outline Button',
    variant: 'outline',
    size: 'md',
  },
}

export const Ghost: Story = {
  args: {
    text: 'Ghost Button',
    variant: 'ghost',
    size: 'md',
  },
}

export const Dark: Story = {
  args: {
    text: 'Dark Button',
    variant: 'dark',
    size: 'md',
  },
  parameters: {
    backgrounds: { default: 'light' },
  },
}

export const Small: Story = {
  args: {
    text: 'Small Button',
    variant: 'primary',
    size: 'sm',
  },
}

export const Large: Story = {
  args: {
    text: 'Large Button',
    variant: 'primary',
    size: 'lg',
  },
}

export const WithIcon: Story = {
  args: {
    text: 'With Icon',
    variant: 'primary',
    size: 'md',
    icon: 'arrow-right',
    iconPosition: 'right',
  },
}

export const Loading: Story = {
  args: {
    text: 'Loading...',
    variant: 'primary',
    size: 'md',
    loading: true,
  },
}

export const Disabled: Story = {
  args: {
    text: 'Disabled',
    variant: 'primary',
    size: 'md',
    disabled: true,
  },
}

// Composition examples
export const AllVariants: Story = {
  render: () => ({
    components: { Button },
    template: `
      <div class="space-y-4 p-6">
        <div class="flex gap-4 flex-wrap">
          <Button text="Primary" variant="primary" />
          <Button text="Secondary" variant="secondary" />
          <Button text="Outline" variant="outline" />
          <Button text="Ghost" variant="ghost" />
          <Button text="Dark" variant="dark" />
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'All button variants displayed together for comparison.'
      }
    }
  }
}

export const AllSizes: Story = {
  render: () => ({
    components: { Button },
    template: `
      <div class="flex gap-4 items-center p-6">
        <Button text="Small" variant="primary" size="sm" />
        <Button text="Medium" variant="primary" size="md" />
        <Button text="Large" variant="primary" size="lg" />
      </div>
    `
  }),
}

export const CTAStack: Story = {
  render: () => ({
    components: { Button },
    template: `
      <div class="flex gap-4 p-6">
        <Button text="Get Started" variant="primary" size="lg" />
        <Button text="Learn More" variant="outline" size="lg" />
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Common CTA pattern: primary action + secondary action'
      }
    }
  }
}

