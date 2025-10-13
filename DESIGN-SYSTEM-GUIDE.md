# Fibona Design System Management with Storybook

## 🎨 Current Setup

Your project already has Storybook configured for design system management! Here's what's available:

### **📚 Storybook Access:**
- **Main Interface**: http://localhost:6006/
- **Button Component**: http://localhost:6006/?path=/story/example-button--primary
- **Header Component**: http://localhost:6006/?path=/story/example-header--logged-in
- **Page Component**: http://localhost:6006/?path=/story/example-page--logged-out

### **🔧 Configuration Files:**
- `.storybook/main.ts` - Storybook configuration
- `.storybook/preview.ts` - Global preview settings
- `src/design/tokens.json` - Design tokens (colors, fonts, spacing)
- `src/design/tokens.ts` - TypeScript types for tokens

## 🎯 Design Tokens System

### **Current Tokens Available:**

#### **Colors:**
- **Primary**: Blue palette (50, 500, 600, 700, 900)
- **Success**: Green palette (500, 600)
- **Neutral**: Gray scale (50-900)

#### **Typography:**
- **Yekan Bakh**: Primary font family with multiple variants
- **Fallbacks**: Vazirmatn, Tahoma, Arial, sans-serif

#### **Spacing:**
- **xs**: 0.5rem, **sm**: 0.75rem, **md**: 1rem, **lg**: 1.5rem, **xl**: 2rem

#### **Border Radius:**
- **sm**: 0.375rem, **md**: 0.5rem, **lg**: 0.75rem, **xl**: 1rem, **full**: 9999px

#### **Shadows:**
- **sm**: Subtle shadow, **md**: Medium shadow, **lg**: Large shadow

## 📝 How to Use Design Tokens

### **In Vue Components:**
```typescript
import { tokens } from '@/design/tokens'

// Use in template
<div :style="{ backgroundColor: tokens.color.primary[500] }">
  Content
</div>

// Use in computed properties
const primaryColor = tokens.color.primary[600]
```

### **In Tailwind CSS:**
```html
<!-- Colors are automatically available -->
<div class="bg-primary-500 text-neutral-900">
  Content
</div>

<!-- Spacing tokens -->
<div class="p-lg m-xl">
  Content
</div>

<!-- Border radius -->
<div class="rounded-lg shadow-md">
  Content
</div>
```

## 🚀 Storybook Commands

### **Development:**
```bash
pnpm storybook          # Start Storybook dev server
pnpm build-storybook    # Build static Storybook
```

### **Adding New Components:**

1. **Create Component Story:**
```typescript
// src/components/MyComponent.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3'
import MyComponent from './MyComponent.vue'

const meta: Meta<typeof MyComponent> = {
  title: 'Components/MyComponent',
  component: MyComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'danger'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    variant: 'primary',
    label: 'Button',
  },
}
```

2. **Add to Storybook:**
```typescript
// .storybook/main.ts - Add new story patterns if needed
stories: [
  "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  "../src/components/**/*.stories.@(js|jsx|mjs|ts|tsx)"
]
```

## 🎨 Design System Best Practices

### **1. Token Usage:**
- Always use design tokens instead of hardcoded values
- Create semantic color names (e.g., `primary`, `success`, `danger`)
- Maintain consistent spacing scale

### **2. Component Documentation:**
- Write comprehensive stories for each component
- Include all variants and states
- Add interactive controls for testing

### **3. Design System Updates:**
- Update tokens in `src/design/tokens.json`
- Run `pnpm lint` to validate TypeScript types
- Test changes in Storybook before implementing

## 🔄 Workflow for Design System Changes

1. **Update Tokens**: Modify `src/design/tokens.json`
2. **Validate Types**: Run `pnpm lint` to check TypeScript
3. **Test in Storybook**: Start Storybook to see changes
4. **Update Components**: Modify components to use new tokens
5. **Document Changes**: Update component stories
6. **Commit Changes**: Git commit with descriptive message

## 📊 Current Component Library

### **Available Stories:**
- ✅ **Button**: Primary, Secondary, Large, Small variants
- ✅ **Header**: Logged in/out states
- ✅ **Page**: Complete page layouts
- ✅ **Configuration Guide**: Setup instructions

### **Missing Components to Add:**
- Input fields
- Cards
- Navigation components
- Form elements
- Modal/Dialog components
- Loading states
- Error states

## 🎯 Next Steps for Design System

1. **Audit Existing Components**: Identify reusable components in your app
2. **Create Component Stories**: Document each component with variants
3. **Expand Token System**: Add more semantic colors and spacing
4. **Add Design Guidelines**: Create visual style guide documentation
5. **Component Testing**: Add visual regression testing

## 🔗 Resources

- **Storybook Docs**: https://storybook.js.org/docs/vue/get-started/introduction
- **Design Tokens**: https://spectrum.adobe.com/page/design-tokens/
- **Vue 3 + Storybook**: https://storybook.js.org/docs/vue/get-started/vue3

---

**Current Status**: ✅ Storybook is running and ready for design system management!
**Access**: http://localhost:6006/
