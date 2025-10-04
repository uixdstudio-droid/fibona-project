# Design Tokens

Our Tailwind theme is now sourced from `src/design/tokens.json`. The token map exposes:

- `color.primary` / `color.success` / `color.neutral`
- `font.family` stacks for sans and Yekan variants
- `radius` for component corners
- `shadow` utilities
- `spacing` primitives used in Stack/Grid spacing props

## Usage

### In Tailwind
Colors, fonts, radius, and shadows are extended automatically. Use semantic utilities such as `bg-primary-600`, `shadow-lg`, and `rounded-xl`; they stay in sync with the token sheet.

### In Vue/TypeScript
Import the typed token object:

```ts
import { tokens } from '@/design/tokens'
```

Use tokens for inline styles, dynamic theming, or to derive additional variants. Tokens are typed (readonly) so TypeScript flags unknown keys.

### Adding/Editing Tokens
1. Update `src/design/tokens.json`.
2. If you add new categories, update Tailwind `extend` blocks to expose matching utilities.
3. Re-run `pnpm lint` to ensure generated types remain valid.

## Future Enhancements
- Generate CSS custom properties from tokens for runtime theming.
- Add Storybook documentation referencing the same token file.
