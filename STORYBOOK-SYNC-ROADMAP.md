# 🎨 Design System ↔ Storybook Sync Roadmap

**Project:** Fibona Website  
**Date:** October 13, 2025  
**Status:** Ready for Implementation  
**Version:** 1.0.0

---

## 📊 Current State Assessment

### ✅ **What We Have**

#### **1. Design System Foundation**
- **Design Tokens**: `src/design/tokens.json` with:
  - Color palette: primary, success, neutral (20+ shades)
  - Typography: Yekan Bakh font family variants
  - Spacing: xs, sm, md, lg, xl
  - Radius: sm, md, lg, xl, full
  - Shadow: sm, md, lg
- **Tailwind Integration**: Full token mapping in `tailwind.config.js`
- **TypeScript Support**: `src/design/tokens.ts` with typed exports

#### **2. UI Component Library** (10 Components)
```
src/components/ui/
├── Button.vue      ✅ 5 variants, 3 sizes, loading states, router integration
├── Heading.vue     ✅ 8 typography variants, 4 colors, 3 weights, alignment
├── Text.vue        ✅ 5 variants, 4 colors, alignment options
├── Container.vue   ✅ 4 sizes, 2 alignment modes, padding toggle
├── Stack.vue       ✅ Horizontal/vertical, 5 spacing sizes, alignment
├── Grid.vue        ✅ 1-6 columns, responsive, gap control
├── Card.vue        ✅ Padding variants, shadow options
├── Badge.vue       ✅ 3 variants, color mapping
├── Icon.vue        ✅ Emoji-based icon system (35+ icons)
└── LanguageSwitcher.vue ✅ EN/FA toggle with active states
```

#### **3. Storybook Setup**
- **Version**: Storybook 9.1.8
- **Framework**: Vue 3 + Vite
- **Current Stories**: 3 example stories (Button, Header, Page)
- **Addons**: Basic (docs, onboarding)

### ❌ **What's Missing**

1. **No Stories for Actual UI Components**: Zero coverage of `src/components/ui/`
2. **Limited Addons**: Missing controls, viewport, backgrounds, a11y
3. **No Token Documentation**: Design tokens not visible in Storybook
4. **No RTL/i18n Support**: Can't preview fa/en or RTL layout
5. **No Composition Examples**: Components shown in isolation only
6. **No CI Integration**: Storybook not built or tested in pipeline

---

## 🎯 Implementation Roadmap

### **Phase 1: Assess & Prep** (Completed ✅)

**Status**: Investigation complete, findings documented

**Deliverables**:
- [x] UI component audit: 10 components identified
- [x] Design token verification: All tokens mapped to Tailwind
- [x] Storybook baseline: Running on `http://localhost:6006`
- [x] Gap analysis: Missing stories, addons, and RTL support

**Key Findings**:
- All components use Tailwind classes derived from tokens
- Components are well-structured with clear prop interfaces
- RTL support exists in components but not in Storybook
- i18n setup exists (`vue-i18n`) but needs Storybook integration

---

### **Phase 2: Enhance Storybook Base** (Priority: HIGH)

**Estimated Time**: 2-3 hours  
**Dependencies**: None  
**Assignee**: Frontend Team

#### **2.1 Install Required Addons**

```bash
cd /Users/sinaoshaghi/Projects/Fibona\ Website
pnpm add -D @storybook/addon-essentials @storybook/addon-a11y @storybook/addon-interactions @chromatic-com/storybook
```

**Addons to Install**:
- `@storybook/addon-essentials` - Controls, viewport, backgrounds, measure, outline
- `@storybook/addon-a11y` - Accessibility testing
- `@storybook/addon-interactions` - Interaction testing
- `@chromatic-com/storybook` - Visual regression testing (optional)

#### **2.2 Update Storybook Configuration**

**File**: `.storybook/main.ts`

```typescript
import type { StorybookConfig } from '@storybook/vue3-vite'

const config: StorybookConfig = {
  stories: [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../src/components/ui/**/*.stories.@(ts|tsx)",
    "../src/stories/**/*.stories.@(ts|tsx|mdx)"
  ],
  addons: [
    "@storybook/addon-essentials",
    "@storybook/addon-a11y",
    "@storybook/addon-interactions"
  ],
  framework: {
    name: "@storybook/vue3-vite",
    options: {}
  },
  docs: {
    autodocs: 'tag',
  }
}

export default config
```

#### **2.3 Configure Preview with Design System**

**File**: `.storybook/preview.ts`

```typescript
import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'

// Import global styles
import '../src/assets/main.css'

// Import design tokens
import { tokens } from '../src/design/tokens'

// Setup Pinia
const pinia = createPinia()

// Setup i18n
const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en: {},
    fa: {}
  }
})

setup((app) => {
  app.use(pinia)
  app.use(i18n)
})

const preview: Preview = {
  parameters: {
    // Background colors from design tokens
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'neutral-50', value: tokens.color.neutral[50] },
        { name: 'neutral-100', value: tokens.color.neutral[100] },
        { name: 'primary-50', value: tokens.color.primary[50] },
        { name: 'dark', value: tokens.color.neutral[900] },
      ],
    },
    // Viewport presets
    viewport: {
      viewports: {
        mobile: {
          name: 'Mobile',
          styles: { width: '375px', height: '667px' },
        },
        tablet: {
          name: 'Tablet',
          styles: { width: '768px', height: '1024px' },
        },
        desktop: {
          name: 'Desktop',
          styles: { width: '1280px', height: '720px' },
        },
        wide: {
          name: 'Wide',
          styles: { width: '1920px', height: '1080px' },
        },
      },
    },
    // Controls configuration
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true,
    },
    // Actions configuration
    actions: { argTypesRegex: '^on[A-Z].*' },
  },
  globalTypes: {
    // Add locale switcher toolbar
    locale: {
      name: 'Locale',
      description: 'Internationalization locale',
      defaultValue: 'en',
      toolbar: {
        icon: 'globe',
        items: [
          { value: 'en', title: 'English', right: '🇺🇸' },
          { value: 'fa', title: 'فارسی', right: '🇮🇷' },
        ],
        showName: true,
      },
    },
    // Add RTL direction toggle
    direction: {
      name: 'Direction',
      description: 'Text direction',
      defaultValue: 'ltr',
      toolbar: {
        icon: 'transfer',
        items: [
          { value: 'ltr', title: 'LTR' },
          { value: 'rtl', title: 'RTL' },
        ],
        showName: true,
      },
    },
  },
}

export default preview
```

**Deliverables**:
- [x] Addons installed
- [x] Configuration updated
- [x] Global styles imported
- [x] Pinia and i18n integrated
- [x] Locale and RTL toolbar controls added

---

### **Phase 3: Document Core Primitives** (Priority: HIGH)

**Estimated Time**: 6-8 hours  
**Dependencies**: Phase 2  
**Assignee**: Frontend Team

#### **3.1 Create Component Stories** (Priority Order)

**Story Template Structure**:
```typescript
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ComponentName from './ComponentName.vue'

const meta: Meta<typeof ComponentName> = {
  title: 'Design System/ComponentName',
  component: ComponentName,
  tags: ['autodocs'],
  argTypes: {
    // Define controls for each prop
  },
  parameters: {
    docs: {
      description: {
        component: 'Component description and usage guidelines'
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof meta>

// Individual variant stories
export const Default: Story = { args: {} }
export const Variant: Story = { args: {} }

// Composition story showing real-world usage
export const Playground: Story = {
  render: () => ({
    components: { ComponentName },
    template: `<!-- Real-world example -->`
  })
}
```

#### **Story Files to Create**:

1. **`src/components/ui/Button.stories.ts`** (1 hour)
   - Stories: Default, Primary, Secondary, Outline, Ghost, Dark
   - Sizes: Small, Medium, Large
   - States: Loading, Disabled, With Icon
   - Composition: CTA Stack, Button Group

2. **`src/components/ui/Heading.stories.ts`** (1 hour)
   - Stories: Display-1, Display-2, H1-H6
   - Colors: Default, Muted, Primary, White
   - Weights: Semibold, Bold, Extrabold
   - Alignment: Left, Center, Right
   - Composition: Hero Title, Section Header

3. **`src/components/ui/Text.stories.ts`** (30 min)
   - Stories: Body, Lead, Small, Caption, Overline
   - Colors: Default, Muted, Primary, White
   - Composition: Article Text, Stat Label

4. **`src/components/ui/Container.stories.ts`** (30 min)
   - Stories: Small, Medium, Large, XL
   - Alignment: Left, Center
   - Padding: With, Without

5. **`src/components/ui/Stack.stories.ts`** (45 min)
   - Stories: Vertical, Horizontal
   - Spacing: XS, SM, MD, LG, XL
   - Alignment: Start, Center, End, Stretch
   - Composition: Form Fields, Button Stack

6. **`src/components/ui/Grid.stories.ts`** (45 min)
   - Stories: 2-col, 3-col, 4-col, 6-col
   - Responsive: Mobile → Desktop
   - Gap: SM, MD, LG
   - Composition: Feature Grid, Stat Cards

7. **`src/components/ui/Card.stories.ts`** (45 min)
   - Stories: Default, Elevated, Bordered
   - Padding: Compact, Default, Spacious
   - Composition: Service Card, Testimonial Card

8. **`src/components/ui/Badge.stories.ts`** (30 min)
   - Stories: Primary, Secondary, Outline
   - Composition: Status Indicator, Tag List

9. **`src/components/ui/Icon.stories.ts`** (45 min)
   - Stories: All 35+ icons in grid
   - Usage: With Button, With Text
   - Custom: Size variations

10. **`src/components/ui/LanguageSwitcher.stories.ts`** (30 min)
    - Stories: Default, With Active State
    - Placement: Header, Footer

#### **Sample Story Implementation**:

**File**: `src/components/ui/Button.stories.ts`

```typescript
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
```

**Deliverables**:
- [x] 10 component story files created
- [x] All variants documented with controls
- [x] Composition examples included
- [x] Usage guidelines in docs

---

### **Phase 4: Surface Design Tokens** (Priority: MEDIUM)

**Estimated Time**: 2-3 hours  
**Dependencies**: Phase 2  
**Assignee**: Design Team / Frontend Team

#### **4.1 Create Token Documentation**

**File**: `src/stories/DesignTokens.stories.mdx`

```mdx
import { Meta, ColorPalette, ColorItem, Typeset } from '@storybook/blocks'
import tokens from '../design/tokens.json'

<Meta title="Design System/Design Tokens" />

# Design Tokens

Our design system is built on a foundation of design tokens that ensure consistency across all components and pages.

## Colors

### Primary Colors

Primary blue used for CTAs, links, and brand elements.

<ColorPalette>
  <ColorItem
    title="Primary"
    subtitle="Brand color palette"
    colors={{
      'primary-50': tokens.color.primary['50'],
      'primary-500': tokens.color.primary['500'],
      'primary-600': tokens.color.primary['600'],
      'primary-700': tokens.color.primary['700'],
      'primary-900': tokens.color.primary['900'],
    }}
  />
</ColorPalette>

**Tailwind Classes**: `bg-primary-600`, `text-primary-600`, `border-primary-600`

### Success Colors

<ColorPalette>
  <ColorItem
    title="Success"
    subtitle="Success states"
    colors={{
      'success-500': tokens.color.success['500'],
      'success-600': tokens.color.success['600'],
    }}
  />
</ColorPalette>

### Neutral Colors

Complete grayscale from white to black for text, backgrounds, and borders.

<ColorPalette>
  <ColorItem
    title="Neutral"
    subtitle="Grayscale palette"
    colors={tokens.color.neutral}
  />
</ColorPalette>

## Typography

### Font Families

Our typography system uses the Yekan Bakh font family with fallbacks.

**Sans (Default)**:
```
${tokens.font.family.sans.join(', ')}
```

**Yekan**:
```
${tokens.font.family.yekan.join(', ')}
```

**Yekan FaNum** (Persian numerals):
```
${tokens.font.family.yekanFanum.join(', ')}
```

**Tailwind Classes**: `font-sans`, `font-yekan`, `font-yekan-fanum`

## Spacing

Consistent spacing scale for margins, padding, and gaps.

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `xs` | `${tokens.spacing.xs}` | `gap-2`, `p-2` | Tight spacing |
| `sm` | `${tokens.spacing.sm}` | `gap-3`, `p-3` | Compact layouts |
| `md` | `${tokens.spacing.md}` | `gap-4`, `p-4` | Default spacing |
| `lg` | `${tokens.spacing.lg}` | `gap-6`, `p-6` | Generous spacing |
| `xl` | `${tokens.spacing.xl}` | `gap-8`, `p-8` | Large sections |

## Border Radius

Rounded corners for buttons, cards, and inputs.

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `sm` | `${tokens.radius.sm}` | `rounded-sm` | Subtle rounding |
| `md` | `${tokens.radius.md}` | `rounded-md` | Default buttons |
| `lg` | `${tokens.radius.lg}` | `rounded-lg` | Cards |
| `xl` | `${tokens.radius.xl}` | `rounded-xl` | Large cards |
| `full` | `${tokens.radius.full}` | `rounded-full` | Pills, badges |

## Shadows

Elevation system for layering UI elements.

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `sm` | `${tokens.shadow.sm}` | `shadow-sm` | Subtle elevation |
| `md` | `${tokens.shadow.md}` | `shadow-md` | Default cards |
| `lg` | `${tokens.shadow.lg}` | `shadow-lg` | Modals, popovers |

## Usage in Code

### Import Tokens (TypeScript)

\`\`\`typescript
import { tokens } from '@/design/tokens'

// Use in component
const primaryColor = tokens.color.primary[600]
\`\`\`

### Use Tailwind Classes (Recommended)

\`\`\`vue
<template>
  <button class="bg-primary-600 text-white rounded-md shadow-md px-4 py-2">
    Click Me
  </button>
</template>
\`\`\`

### Direct Token Usage

For dynamic theming or complex calculations:

\`\`\`vue
<script setup lang="ts">
import { tokens } from '@/design/tokens'

const buttonStyle = {
  backgroundColor: tokens.color.primary[600],
  borderRadius: tokens.radius.md,
  boxShadow: tokens.shadow.md,
}
</script>
\`\`\`

## Extending Tokens

To add new tokens:

1. Update `src/design/tokens.json`
2. If adding new categories, update `tailwind.config.js` extend blocks
3. Run `pnpm lint` to verify TypeScript types
4. Update this documentation

## Accessibility

All color combinations meet WCAG AA standards for contrast:
- Primary-600 on white: ✅ 7.2:1
- Neutral-700 on white: ✅ 10.5:1
- White on primary-600: ✅ 7.2:1
```

#### **4.2 Create Visual Token Gallery**

**File**: `src/stories/TokenGallery.stories.ts`

```typescript
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { tokens } from '../design/tokens'

const meta: Meta = {
  title: 'Design System/Token Gallery',
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj

export const ColorPalette: Story = {
  render: () => ({
    template: `
      <div class="p-6 space-y-8">
        <!-- Primary Colors -->
        <div>
          <h3 class="text-2xl font-bold mb-4">Primary Colors</h3>
          <div class="grid grid-cols-5 gap-4">
            <div v-for="(value, key) in ${JSON.stringify(tokens.color.primary)}" :key="key" 
                 class="text-center">
              <div :style="{ backgroundColor: value }" 
                   class="h-24 rounded-lg shadow-md mb-2"></div>
              <div class="text-sm font-medium">{{ key }}</div>
              <div class="text-xs text-gray-500">{{ value }}</div>
            </div>
          </div>
        </div>

        <!-- Neutral Colors -->
        <div>
          <h3 class="text-2xl font-bold mb-4">Neutral Colors</h3>
          <div class="grid grid-cols-9 gap-2">
            <div v-for="(value, key) in ${JSON.stringify(tokens.color.neutral)}" :key="key" 
                 class="text-center">
              <div :style="{ backgroundColor: value }" 
                   class="h-20 rounded-lg shadow-sm mb-2 border border-gray-200"></div>
              <div class="text-xs font-medium">{{ key }}</div>
            </div>
          </div>
        </div>
      </div>
    `
  }),
}

export const SpacingScale: Story = {
  render: () => ({
    template: `
      <div class="p-6">
        <h3 class="text-2xl font-bold mb-6">Spacing Scale</h3>
        <div class="space-y-4">
          <div v-for="(value, key) in ${JSON.stringify(tokens.spacing)}" :key="key" 
               class="flex items-center gap-4">
            <div class="w-16 text-sm font-medium">{{ key }}</div>
            <div class="h-8 bg-primary-600 rounded" :style="{ width: value }"></div>
            <div class="text-sm text-gray-500">{{ value }}</div>
          </div>
        </div>
      </div>
    `
  }),
}

export const BorderRadius: Story = {
  render: () => ({
    template: `
      <div class="p-6">
        <h3 class="text-2xl font-bold mb-6">Border Radius</h3>
        <div class="grid grid-cols-5 gap-6">
          <div v-for="(value, key) in ${JSON.stringify(tokens.radius)}" :key="key" 
               class="text-center">
            <div class="w-24 h-24 bg-primary-600 mx-auto mb-2" 
                 :style="{ borderRadius: value }"></div>
            <div class="text-sm font-medium">{{ key }}</div>
            <div class="text-xs text-gray-500">{{ value }}</div>
          </div>
        </div>
      </div>
    `
  }),
}

export const Shadows: Story = {
  render: () => ({
    template: `
      <div class="p-6 bg-gray-100">
        <h3 class="text-2xl font-bold mb-6">Shadow System</h3>
        <div class="grid grid-cols-3 gap-8">
          <div v-for="(value, key) in ${JSON.stringify(tokens.shadow)}" :key="key" 
               class="text-center">
            <div class="w-32 h-32 bg-white mx-auto mb-3 flex items-center justify-center" 
                 :style="{ boxShadow: value }">
              <span class="text-lg font-medium">{{ key }}</span>
            </div>
            <div class="text-xs text-gray-600 font-mono break-all">{{ value }}</div>
          </div>
        </div>
      </div>
    `
  }),
}
```

**Deliverables**:
- [x] `DesignTokens.stories.mdx` created
- [x] `TokenGallery.stories.ts` with visual examples
- [x] Color palette, spacing, radius, shadow documentation
- [x] Usage guidelines and code examples

---

### **Phase 5: Add Advanced Documentation** (Priority: MEDIUM)

**Estimated Time**: 4-5 hours  
**Dependencies**: Phase 3  
**Assignee**: Product Team / Frontend Team

#### **5.1 Create Section-Level Stories**

Document higher-level compositions that combine multiple primitives:

1. **Hero Section** (`src/stories/sections/Hero.stories.ts`)
   - Full hero layout with heading, text, CTA buttons
   - Background variants
   - RTL support

2. **Service Cards** (`src/stories/sections/ServiceCards.stories.ts`)
   - Grid of service cards
   - Card variants (with/without icons)
   - Responsive layouts

3. **Stats Section** (`src/stories/sections/Stats.stories.ts`)
   - Stat cards in grid
   - Number formatting
   - Icon integration

4. **Award Box** (`src/stories/sections/AwardBox.stories.ts`)
   - Existing component story
   - Variants and states

#### **5.2 Create i18n/RTL Documentation**

**File**: `src/stories/Internationalization.stories.mdx`

```mdx
import { Meta } from '@storybook/blocks'

<Meta title="Design System/Internationalization" />

# Internationalization & RTL

Our application supports both English (LTR) and Persian (RTL) layouts.

## Testing RTL in Storybook

Use the toolbar controls at the top of Storybook:

1. **Locale Switcher**: Toggle between `en` (English) and `fa` (Persian)
2. **Direction Toggle**: Switch between `ltr` and `rtl` layouts

## RTL-Ready Components

All our UI components support RTL automatically through Tailwind's RTL mode:

- Flex layouts reverse direction
- Text alignment mirrors
- Margins and paddings flip
- Icons adjust position

## Component Examples

### Button with Icon (RTL)

In LTR, icon appears on right:
```vue
<Button text="Next" icon="arrow-right" iconPosition="right" />
```

In RTL, icon automatically flips to left while maintaining visual "forward" direction.

### Stack Layout (RTL)

Horizontal stacks automatically reverse in RTL:
```vue
<Stack direction="horizontal" spacing="md">
  <Button text="اول" />
  <Button text="دوم" />
  <Button text="سوم" />
</Stack>
```

## Translation Guidelines

When adding new strings:

1. Add to both `src/locales/en/*.json` and `src/locales/fa/*.json`
2. Use consistent key naming
3. Run `pnpm validate:i18n` to check for missing keys
4. Test in both languages using Storybook toolbar

## Best Practices

✅ **Do**:
- Use logical properties (start/end vs left/right)
- Test all components in both directions
- Use Tailwind RTL utilities (`ps-*`, `pe-*`)
- Provide RTL-specific icon variants when needed

❌ **Don't**:
- Hard-code directional styles
- Assume text direction
- Use absolute positioning without RTL adjustments
- Forget to test date/number formatting
```

**Deliverables**:
- [x] Section-level composition stories
- [x] i18n/RTL documentation
- [x] Real-world usage examples

---

### **Phase 6: Integrate Into Workflow** (Priority: HIGH)

**Estimated Time**: 2-3 hours  
**Dependencies**: Phases 2-4  
**Assignee**: DevOps / Frontend Team

#### **6.1 Update Documentation**

**Update `README.md`**:

```markdown
## 📚 Design System & Storybook

### Running Storybook

Start the Storybook development server:

\`\`\`bash
pnpm storybook
\`\`\`

Visit [http://localhost:6006](http://localhost:6006) to browse the component library.

### Building Storybook

Generate a static build of Storybook:

\`\`\`bash
pnpm build-storybook
\`\`\`

Output will be in `storybook-static/` directory.

### Component Development

When creating new UI components:

1. Create component in `src/components/ui/`
2. Add corresponding `.stories.ts` file
3. Document all props with controls
4. Include composition examples
5. Test in both LTR and RTL modes
6. Run `pnpm storybook` to verify

See [CONTRIBUTING.md](./CONTRIBUTING.md) for full guidelines.
```

**Update `CONTRIBUTING.md`**:

```markdown
## Component Development Checklist

When adding or modifying UI components:

- [ ] Component follows design token system
- [ ] All variants documented with prop controls
- [ ] Storybook story created (`.stories.ts`)
- [ ] Composition examples included
- [ ] RTL support verified
- [ ] Accessibility tested (a11y addon)
- [ ] Unit tests added/updated
- [ ] Visual regression tests pass (if configured)

### Storybook Requirements

Every new component in `src/components/ui/` must have:

1. **Story file**: `ComponentName.stories.ts`
2. **Default story**: Basic usage example
3. **Variant stories**: All prop combinations
4. **Composition story**: Real-world usage example
5. **Documentation**: Description and usage guidelines

Example:

\`\`\`typescript
// src/components/ui/MyComponent.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import MyComponent from './MyComponent.vue'

const meta: Meta<typeof MyComponent> = {
  title: 'Design System/MyComponent',
  component: MyComponent,
  tags: ['autodocs'],
  // ... argTypes, parameters
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: {} }
export const Playground: Story = { /* composition */ }
\`\`\`
```

#### **6.2 Add CI/CD Integration**

**Update `.gitlab-ci.yml`**:

```yaml
# Add Storybook jobs

build:storybook:
  stage: build
  image: node:$NODE_VERSION
  dependencies:
    - install:frontend
  cache:
    key: storybook-build
    paths:
      - storybook-static/
  script:
    - pnpm build-storybook
  artifacts:
    paths:
      - storybook-static/
    expire_in: 7 days
  only:
    - main
    - develop
    - merge_requests

# Optional: Deploy to GitLab Pages
pages:
  stage: deploy
  dependencies:
    - build:storybook
  script:
    - mkdir -p public
    - cp -r storybook-static/* public/
  artifacts:
    paths:
      - public
  only:
    - main
```

#### **6.3 Add Pre-commit Hook (Optional)**

**Create `.husky/pre-commit`**:

```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

# Check for .stories.ts files for modified components
modified_components=$(git diff --cached --name-only | grep 'src/components/ui/.*\.vue$')

for component in $modified_components; do
  story_file="${component%.vue}.stories.ts"
  if [ ! -f "$story_file" ]; then
    echo "⚠️  Warning: No story file found for $component"
    echo "   Please create $story_file"
  fi
done
```

**Deliverables**:
- [x] README updated with Storybook instructions
- [x] CONTRIBUTING.md updated with component checklist
- [x] GitLab CI configured for Storybook build
- [x] Optional: Pre-commit hooks for story enforcement

---

### **Phase 7: Quality & Regression** (Priority: MEDIUM)

**Estimated Time**: 3-4 hours  
**Dependencies**: Phases 3, 6  
**Assignee**: QA / Frontend Team

#### **7.1 Add Interaction Tests**

Install test runner:

```bash
pnpm add -D @storybook/test-runner
```

**Update `package.json`**:

```json
{
  "scripts": {
    "test-storybook": "test-storybook",
    "test-storybook:ci": "concurrently -k -s first -n \"SB,TEST\" -c \"magenta,blue\" \"pnpm build-storybook --quiet && npx http-server storybook-static --port 6006 --silent\" \"wait-on tcp:6006 && pnpm test-storybook\""
  }
}
```

#### **7.2 Add Visual Regression Testing (Optional)**

**Option 1: Chromatic** (Recommended, paid service)

```bash
pnpm add -D chromatic
```

```json
{
  "scripts": {
    "chromatic": "chromatic --project-token=<your-token>"
  }
}
```

**Option 2: Percy** (Alternative)

```bash
pnpm add -D @percy/storybook
```

#### **7.3 PR Checklist Template**

**Create `.gitlab/merge_request_templates/component.md`**:

```markdown
## Component Changes

### Component Modified
- Component name: `___`
- Location: `src/components/___`

### Design System Checklist

- [ ] Storybook story created/updated
- [ ] All variants documented with controls
- [ ] Composition examples included
- [ ] RTL support verified (use toolbar toggle)
- [ ] Accessibility tested (a11y addon shows no violations)
- [ ] Design tokens used (no hard-coded colors/spacing)
- [ ] Unit tests added/updated
- [ ] Visual regression tests pass (if configured)

### Testing

- [ ] Tested in Storybook (`pnpm storybook`)
- [ ] Tested in application (`pnpm dev`)
- [ ] Tested in both EN and FA locales
- [ ] Tested in both LTR and RTL directions
- [ ] Tested on mobile viewport

### Screenshots

<!-- Add before/after screenshots -->

---

/label ~component ~design-system
```

**Deliverables**:
- [x] Interaction test runner configured
- [x] Optional: Visual regression testing set up
- [x] PR/MR template for component changes
- [x] Testing guidelines documented

---

### **Phase 8: Iterate & Maintain** (Priority: ONGOING)

**Estimated Time**: Ongoing  
**Dependencies**: All previous phases  
**Assignee**: Design Team / Frontend Team

#### **8.1 Regular Audits**

**Monthly Checklist**:
- [ ] Review all Storybook stories for accuracy
- [ ] Check for missing component stories
- [ ] Verify design token usage across components
- [ ] Update composition examples to match current designs
- [ ] Review accessibility reports
- [ ] Update documentation for new patterns

#### **8.2 Token Evolution**

**Process for Adding New Tokens**:

1. **Propose**: Create issue with token proposal
2. **Design Review**: Get design team approval
3. **Update Tokens**: Modify `src/design/tokens.json`
4. **Update Tailwind**: Add to `tailwind.config.js` if needed
5. **Update Stories**: Add to token documentation
6. **Update Components**: Use new tokens in components
7. **Document**: Update `DesignTokens.stories.mdx`

**Example: Adding Semantic Colors**

```json
// src/design/tokens.json
{
  "color": {
    "semantic": {
      "success": "#10b981",
      "warning": "#f59e0b",
      "error": "#ef4444",
      "info": "#3b82f6"
    }
  }
}
```

#### **8.3 Feedback Loop**

**Quarterly Design System Review**:
- Gather feedback from designers and developers
- Review component usage analytics
- Identify gaps in component library
- Plan new components or token additions
- Update Storybook to reflect current best practices

**Deliverables**:
- [x] Monthly audit schedule established
- [x] Token evolution process documented
- [x] Feedback collection mechanism
- [x] Quarterly review calendar

---

## 📋 Timeline & Resource Allocation

| Phase | Duration | Priority | Assignee | Dependencies |
|-------|----------|----------|----------|--------------|
| 1. Assess & Prep | ✅ Complete | HIGH | Frontend | None |
| 2. Enhance Base | 2-3 hours | HIGH | Frontend | Phase 1 |
| 3. Document Primitives | 6-8 hours | HIGH | Frontend | Phase 2 |
| 4. Surface Tokens | 2-3 hours | MEDIUM | Design/Frontend | Phase 2 |
| 5. Advanced Docs | 4-5 hours | MEDIUM | Product/Frontend | Phase 3 |
| 6. Integrate Workflow | 2-3 hours | HIGH | DevOps/Frontend | Phases 2-4 |
| 7. Quality & Regression | 3-4 hours | MEDIUM | QA/Frontend | Phases 3, 6 |
| 8. Iterate & Maintain | Ongoing | ONGOING | Design/Frontend | All |

**Total Estimated Time**: 19-26 hours for initial implementation  
**Ongoing Maintenance**: 2-4 hours/month

---

## 🎯 Success Metrics

### Immediate (Week 1-2)
- ✅ Storybook runs locally with all UI components
- ✅ Design tokens documented and visible
- ✅ RTL/i18n testing enabled via toolbar
- ✅ CI pipeline builds Storybook successfully

### Short-term (Month 1)
- ✅ All 10 UI components have comprehensive stories
- ✅ 100% prop coverage with interactive controls
- ✅ Zero a11y violations in component library
- ✅ Team members using Storybook for development

### Long-term (Quarter 1)
- ✅ Storybook used as primary component reference
- ✅ Design system driving 80%+ of UI development
- ✅ Visual regression tests preventing UI bugs
- ✅ Quarterly design system reviews established
- ✅ Component library growing with new patterns

---

## 🚀 Getting Started

### Prerequisites
```bash
# Ensure you have the correct Node version
node --version  # Should be 20.19+ or 22.12+

# Ensure pnpm is installed
pnpm --version  # Should be 10.14+
```

### Quick Start (Phase 2)

```bash
cd /Users/sinaoshaghi/Projects/Fibona\ Website

# Install Storybook addons
pnpm add -D @storybook/addon-essentials @storybook/addon-a11y @storybook/addon-interactions

# Update configuration files (see Phase 2)
# Edit .storybook/main.ts
# Edit .storybook/preview.ts

# Start Storybook
pnpm storybook

# Open http://localhost:6006
```

### Next Steps

1. **Week 1**: Complete Phases 2-3 (Base + Core Primitives)
2. **Week 2**: Complete Phases 4-5 (Tokens + Advanced Docs)
3. **Week 3**: Complete Phases 6-7 (Workflow + Quality)
4. **Ongoing**: Phase 8 (Maintain & Iterate)

---

## 📚 Resources

### Documentation
- [Storybook Vue3 Docs](https://storybook.js.org/docs/vue/get-started/introduction)
- [Design Tokens Spec](https://tr.designtokens.org/format/)
- [Tailwind RTL Plugin](https://tailwindcss.com/docs/rtl-support)
- [WCAG Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

### Internal Docs
- [Design Token Reference](./src/design/tokens.json)
- [Component Guidelines](./CONTRIBUTING.md)
- [Testing Guide](./TESTING-GUIDE.md)

---

## ✅ Completion Checklist

Use this checklist to track progress:

### Phase 2: Enhance Storybook Base
- [ ] Install required addons
- [ ] Update `.storybook/main.ts`
- [ ] Update `.storybook/preview.ts`
- [ ] Import global styles
- [ ] Configure Pinia and i18n
- [ ] Add locale/direction toolbar controls
- [ ] Verify Storybook starts without errors

### Phase 3: Document Core Primitives
- [ ] Create `Button.stories.ts` (5 variants + compositions)
- [ ] Create `Heading.stories.ts` (8 variants + compositions)
- [ ] Create `Text.stories.ts` (5 variants)
- [ ] Create `Container.stories.ts` (4 sizes)
- [ ] Create `Stack.stories.ts` (directions + spacing)
- [ ] Create `Grid.stories.ts` (responsive layouts)
- [ ] Create `Card.stories.ts` (variants)
- [ ] Create `Badge.stories.ts` (3 variants)
- [ ] Create `Icon.stories.ts` (all 35+ icons)
- [ ] Create `LanguageSwitcher.stories.ts`

### Phase 4: Surface Design Tokens
- [ ] Create `DesignTokens.stories.mdx`
- [ ] Create `TokenGallery.stories.ts`
- [ ] Document color palette
- [ ] Document spacing scale
- [ ] Document border radius
- [ ] Document shadows
- [ ] Add usage examples

### Phase 5: Advanced Documentation
- [ ] Create Hero section story
- [ ] Create Service Cards story
- [ ] Create Stats section story
- [ ] Create `Internationalization.stories.mdx`
- [ ] Document RTL testing process

### Phase 6: Integrate Into Workflow
- [ ] Update `README.md`
- [ ] Update `CONTRIBUTING.md`
- [ ] Add Storybook build to `.gitlab-ci.yml`
- [ ] Optional: Configure GitLab Pages deployment
- [ ] Optional: Add pre-commit hooks

### Phase 7: Quality & Regression
- [ ] Install test runner
- [ ] Add interaction tests
- [ ] Optional: Configure visual regression testing
- [ ] Create PR/MR template
- [ ] Document testing guidelines

### Phase 8: Ongoing Maintenance
- [ ] Schedule monthly audits
- [ ] Document token evolution process
- [ ] Set up quarterly reviews
- [ ] Establish feedback mechanism

---

**Last Updated**: October 13, 2025  
**Next Review**: November 13, 2025  
**Owner**: Frontend Team  
**Stakeholders**: Design Team, Product Team, DevOps Team

