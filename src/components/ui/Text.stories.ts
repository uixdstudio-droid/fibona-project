import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Text from './Text.vue'

const meta: Meta<typeof Text> = {
  title: 'Design System/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    as: {
      control: 'text',
      description: 'HTML tag to render',
    },
    variant: {
      control: 'select',
      options: ['body', 'lead', 'caption', 'overline'],
      description: 'Text variant',
    },
    align: {
      control: 'radio',
      options: ['left', 'center', 'right'],
      description: 'Text alignment',
    },
    color: {
      control: 'select',
      options: ['default', 'muted', 'primary', 'white'],
      description: 'Text color',
    },
    maxWidth: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'],
      description: 'Maximum width constraint',
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
Text component for consistent typography and content styling.

**Usage Guidelines**:
- Use \`body\` (default) for standard paragraph text
- Use \`lead\` for introductory or emphasized paragraphs
- Use \`caption\` for small descriptive text
- Use \`overline\` for labels and metadata

**Features**:
- Responsive sizing (lead variant)
- Flexible HTML tags via \`as\` prop
- Maximum width constraints for readability
- Color variants for semantic meaning
        `
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof meta>

// Variant examples
export const Body: Story = {
  args: {
    variant: 'body',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <Text v-bind="args">
        This is standard body text. It uses the base font size and is perfect for paragraphs, descriptions, and general content. The leading-relaxed class ensures comfortable line height for readability.
      </Text>
    `
  })
}

export const Lead: Story = {
  args: {
    variant: 'lead',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <Text v-bind="args">
        This is lead text, slightly larger and more prominent. Perfect for introductory paragraphs, article summaries, or emphasizing key content. Responsive: text-lg on mobile, text-xl on desktop.
      </Text>
    `
  })
}

export const Caption: Story = {
  args: {
    variant: 'caption',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <Text v-bind="args">
        This is caption text, smaller and more subtle. Ideal for image captions, footnotes, helper text, or secondary information that supports the main content.
      </Text>
    `
  })
}

export const Overline: Story = {
  args: {
    variant: 'overline',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <Text v-bind="args">
        Category Label
      </Text>
    `
  })
}

// Color variants
export const Default: Story = {
  args: {
    variant: 'body',
    color: 'default',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <Text v-bind="args">
        This text uses the default color (gray-900). Best for primary content and body text.
      </Text>
    `
  })
}

export const Muted: Story = {
  args: {
    variant: 'body',
    color: 'muted',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <Text v-bind="args">
        This text uses the muted color (gray-600). Perfect for secondary information, descriptions, and supporting content.
      </Text>
    `
  })
}

export const Primary: Story = {
  args: {
    variant: 'body',
    color: 'primary',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <Text v-bind="args">
        This text uses the primary brand color. Use sparingly for links, CTAs, or highlighting important information.
      </Text>
    `
  })
}

export const WhiteOnDark: Story = {
  args: {
    variant: 'body',
    color: 'white',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <div class="bg-gray-900 p-8">
        <Text v-bind="args">
          White text on dark background. Essential for dark themes, hero sections, and high-contrast areas.
        </Text>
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
    variant: 'body',
    align: 'center',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <Text v-bind="args">
        This text is center-aligned. Perfect for hero sections, card content, or any centered layout design.
      </Text>
    `
  })
}

export const RightAligned: Story = {
  args: {
    variant: 'body',
    align: 'right',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <Text v-bind="args">
        This text is right-aligned. Useful for timestamps, metadata, or RTL language support.
      </Text>
    `
  })
}

// Max width variants
export const WithMaxWidth: Story = {
  args: {
    variant: 'body',
    maxWidth: '2xl',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <div class="bg-gray-50 p-8">
        <Text v-bind="args">
          This paragraph has a maximum width constraint (2xl = 42rem). This improves readability by preventing lines from becoming too long. Research shows optimal line length is 50-75 characters for body text. The text will automatically center within its container.
        </Text>
      </div>
    `
  })
}

// Tag variants
export const AsSpan: Story = {
  args: {
    as: 'span',
    variant: 'body',
    color: 'primary',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <p>
        This is a paragraph with <Text v-bind="args">inline text</Text> rendered as a span element.
      </p>
    `
  })
}

export const AsDiv: Story = {
  args: {
    as: 'div',
    variant: 'body',
  },
  render: (args) => ({
    components: { Text },
    setup() { return { args } },
    template: `
      <Text v-bind="args">
        This text is rendered as a div element instead of a paragraph. Useful for complex layouts.
      </Text>
    `
  })
}

// Composition examples
export const AllVariants: Story = {
  render: () => ({
    components: { Text },
    template: `
      <div class="space-y-6 p-6">
        <div>
          <Text variant="overline" color="muted">Overline</Text>
          <Text variant="lead">
            Lead paragraph - This is larger, more prominent text used for introductions and summaries.
          </Text>
        </div>

        <div>
          <Text variant="body">
            Body paragraph - Standard text size for general content, descriptions, and main copy.
          </Text>
        </div>

        <div>
          <Text variant="caption" color="muted">
            Caption text - Smaller text for footnotes, image captions, and helper information.
          </Text>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'All text variants displayed together for comparison.'
      }
    }
  }
}

export const ArticleLayout: Story = {
  render: () => ({
    components: { Text },
    template: `
      <div class="max-w-3xl mx-auto p-8">
        <Text variant="overline" color="primary" class="mb-2">Technology</Text>

        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          The Future of Web Development
        </h1>

        <Text variant="lead" color="muted" class="mb-6">
          Exploring the latest trends, tools, and techniques shaping modern web development in 2025 and beyond.
        </Text>

        <div class="space-y-4">
          <Text variant="body">
            The web development landscape continues to evolve at a rapid pace. New frameworks, tools, and best practices emerge constantly, challenging developers to stay current while delivering exceptional user experiences.
          </Text>

          <Text variant="body">
            This comprehensive guide explores the most significant trends shaping the industry, from improved developer experience to enhanced performance optimization techniques.
          </Text>

          <Text variant="body">
            Whether you're a seasoned developer or just starting your journey, understanding these trends will help you build better, faster, and more maintainable applications.
          </Text>
        </div>

        <Text variant="caption" color="muted" class="mt-8">
          Published on October 13, 2025 · 5 min read
        </Text>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a typical article layout using different text variants.'
      }
    }
  }
}

export const CardContent: Story = {
  render: () => ({
    components: { Text },
    template: `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        <div class="bg-white p-6 rounded-lg shadow-lg">
          <Text variant="overline" color="primary">Feature</Text>
          <h3 class="text-2xl font-bold text-gray-900 my-3">Fast Performance</h3>
          <Text variant="body" color="muted">
            Lightning-fast load times and smooth interactions ensure the best possible user experience across all devices.
          </Text>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-lg">
          <Text variant="overline" color="primary">Feature</Text>
          <h3 class="text-2xl font-bold text-gray-900 my-3">Secure by Default</h3>
          <Text variant="body" color="muted">
            Enterprise-grade security measures protect your data and ensure compliance with industry standards.
          </Text>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-lg">
          <Text variant="overline" color="primary">Feature</Text>
          <h3 class="text-2xl font-bold text-gray-900 my-3">Easy to Use</h3>
          <Text variant="body" color="muted">
            Intuitive interface designed for users of all skill levels to get started quickly and efficiently.
          </Text>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of text components used in feature cards.'
      }
    }
  }
}

export const ReadableContent: Story = {
  render: () => ({
    components: { Text },
    template: `
      <div class="bg-gray-50 p-12">
        <Text variant="lead" maxWidth="2xl" align="center" class="mb-8">
          Centered lead paragraph with optimal line length for readability. This text automatically constrains its width for comfortable reading.
        </Text>

        <Text variant="body" maxWidth="3xl">
          This body text uses the 3xl max-width constraint, which provides a comfortable reading experience for longer-form content. The constraint prevents lines from becoming too long, which can strain the eyes and reduce comprehension.
        </Text>

        <Text variant="body" maxWidth="3xl" class="mt-4">
          Multiple paragraphs maintain consistent width, creating a harmonious reading rhythm. The max-width ensures optimal character count per line (typically 50-75 characters for body text).
        </Text>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example showing how max-width constraints improve readability.'
      }
    }
  }
}

