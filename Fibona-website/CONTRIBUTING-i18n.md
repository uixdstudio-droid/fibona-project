# i18n Contributing Guide

## Overview

This project uses Vue i18n v9 with composition API for internationalization. All translations are stored in JSON files under `src/locales/` and assembled in `src/plugins/i18n.ts`.

## Source of Truth

- **Primary**: `src/locales/en/` (English - base locale)
- **Secondary**: `src/locales/fa/` (Persian - target locale)
- **Assembly**: `src/plugins/i18n.ts` (imports and assembles, no inline edits)

## Directory Structure

```
src/locales/
├── en/
│   ├── index.ts          # Aggregates all English JSON files
│   ├── common.json       # Navigation, buttons, status, validation
│   ├── home.json         # Home page content
│   ├── rfq.json          # RFQ wizard content
│   ├── process.json      # Process page content
│   ├── services.json     # Services page content
│   ├── suppliers.json    # Suppliers page content
│   ├── about.json        # About page content
│   ├── contact.json      # Contact page content
│   ├── track.json        # Track RFQ content
│   └── downloads.json    # Downloads page content
└── fa/
    └── (same structure as en/)
```

## Key Naming Convention

### Top-Level Domains
- `common.*` - Shared UI elements (nav, buttons, status, validation)
- `home.*` - Home page specific content
- `rfq.*` - RFQ wizard and related forms
- `process.*` - Process/workflow pages
- `services.*` - Services catalog
- `suppliers.*` - Supplier directory
- `about.*` - About company/team
- `contact.*` - Contact information and forms
- `track.*` - Order tracking
- `downloads.*` - Downloads and resources

### Naming Patterns
- Use snake_case for keys: `company_info`, `shipping_options`
- Use descriptive names: `company_name_placeholder` not `placeholder1`
- Group related keys: `rfq.company_info.*`, `common.buttons.*`
- Be consistent across locales

## API Usage Rules

### ✅ Correct Usage

```typescript
// String translation
const title = t('home.hero.title')

// Object/array translation (use tm)
const steps = tm('process.steps') as Record<string, any>
const options = tm('rfq.logistics.shipping_options') as Record<string, string>

// With safe fallbacks
const trustIndicators = computed(() => {
  try {
    const indicators = tm('home.trust_indicators') as string[]
    return indicators || []
  } catch (error) {
    console.error('Error loading trust indicators', error)
    return []
  }
})
```

### ❌ Incorrect Usage

```typescript
// DON'T: Use t() with returnObjects
const steps = t('process.steps', { returnObjects: true })

// DON'T: Use empty array parameter
const options = t('rfq.logistics.shipping_options', [])

// DON'T: Edit messages inline in i18n.ts
const messages = {
  en: {
    title: 'My Title'  // Put this in JSON files instead
  }
}
```

## Workflow

### Adding New Keys

1. **Add to base locale** (`src/locales/en/[domain].json`):
   ```json
   {
     "new_section": {
       "title": "New Feature",
       "description": "Feature description"
     }
   }
   ```

2. **Add to target locale** (`src/locales/fa/[domain].json`):
   ```json
   {
     "new_section": {
       "title": "ویژگی جدید",
       "description": "توضیحات ویژگی"
     }
   }
   ```

3. **Use in components**:
   ```vue
   <template>
     <h1>{{ $t('domain.new_section.title') }}</h1>
     <p>{{ $t('domain.new_section.description') }}</p>
   </template>
   ```

### Updating Existing Keys

1. **Update both locales simultaneously**
2. **Never rename keys in only one locale**
3. **Test in both languages**

### Validation

Run the validation script to ensure key parity:

```bash
node scripts/validate-i18n-keys.js
```

This checks for:
- Missing keys in target locale
- Extra keys in target locale  
- Deprecated API usage (`returnObjects`, empty arrays)

## Common Patterns

### Dynamic Keys
```typescript
// ✅ Good: Use computed with known steps
const stepTitle = computed(() => t(`rfq.steps.${currentStep.value}`))

// ❌ Avoid: Arbitrary dynamic keys without validation
const title = t(`unknown.${userInput}`)
```

### Pluralization
```json
{
  "items": "item | items"
}
```

```typescript
const itemText = t('items', itemCount)
```

### Interpolation
```json
{
  "welcome": "Welcome {name}!"
}
```

```typescript
const message = t('welcome', { name: userName })
```

## Troubleshooting

### Missing Key Warnings
```
[intlify] Not found 'rfq.company_info.title' key in 'fa' locale
```

**Solution**: Add the missing key to `src/locales/fa/rfq.json`

### Type Errors with tm()
```typescript
// Add type assertions for safety
const options = tm('config.options') as Record<string, string>
const items = tm('config.items') as Array<{ title: string; value: string }>
```

### Fallback Handling
```typescript
// Always provide fallbacks for tm() usage
const data = tm('config.data') as any[]
return data?.length > 0 ? data : []
```

## Best Practices

1. **Keep keys identical** across locales (structure and naming)
2. **Use tm() for objects/arrays**, t() for strings only
3. **Provide error handling** for tm() calls
4. **Group related content** in the same JSON file
5. **Use descriptive key names** that indicate content purpose
6. **Test in both languages** before committing
7. **Run validation script** as part of CI/CD

## Aliases (Backward Compatibility)

The following top-level aliases exist for backward compatibility:

- `nav.*` → `common.nav.*`
- `buttons.*` → `common.buttons.*`
- `meta.*` → `common.meta.*`
- `status.*` → `common.status.*`
- `validation.*` → `common.validation.*`

New code should use the `common.*` prefix directly.
