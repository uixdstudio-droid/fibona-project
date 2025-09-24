# Yekan Bakh Font Implementation

## Overview
Successfully implemented the Yekan Bakh Persian font family in the cnNBC website project.

## Fonts Installed

### Main Font Family
- **Yekan Bakh Regular** (400) - For body text
- **Yekan Bakh Light** (300) - For subtle text
- **Yekan Bakh SemiBold** (600) - For subheadings
- **Yekan Bakh Bold** (700) - For headings

### Persian Numerals (FaNum)
- **Yekan Bakh FaNum Regular** (400) - For Persian numerals in body text
- **Yekan Bakh FaNum Bold** (700) - For Persian numerals in headings

### Variable Fonts
- **Yekan Bakh VF** - Variable font for flexible weight usage
- **Yekan Bakh FaNum VF** - Variable font for Persian numerals

## File Structure
```
public/fonts/yekan-bakh/
├── YekanBakh-Regular.woff2
├── YekanBakh-Light.woff2
├── YekanBakh-SemiBold.woff2
├── YekanBakh-Bold.woff2
├── YekanBakh-VF.woff2
├── YekanBakhFaNum-Regular.woff2
├── YekanBakhFaNum-Bold.woff2
└── YekanBakhFaNum-VF.woff2
```

## Implementation Details

### CSS Classes Available
- `.font-yekan` - Main Yekan Bakh font
- `.font-yekan-fanum` - Yekan Bakh with Persian numerals
- `.font-yekan-vf` - Variable font version
- `.font-yekan-fanum-vf` - Variable font with Persian numerals

### Tailwind Classes
- `font-yekan` - Main font family
- `font-yekan-fanum` - Persian numerals font
- `font-yekan-vf` - Variable font
- `font-yekan-fanum-vf` - Variable font with Persian numerals

### Global Implementation
- Applied `font-yekan` class to the main app container
- Updated Tailwind config to use Yekan Bakh as default sans-serif font
- Added fallback fonts: Vazirmatn, Tahoma, Arial, sans-serif

## Usage Examples

### Basic Text
```html
<p class="font-yekan">متن فارسی با فونت یکان‌بخ</p>
```

### Persian Numerals
```html
<p class="font-yekan-fanum">قیمت: ۱,۵۰۰,۰۰۰ تومان</p>
```

### Different Weights
```html
<p class="font-light">متن نازک</p>
<p class="font-normal">متن معمولی</p>
<p class="font-semibold">متن نیمه‌ضخیم</p>
<p class="font-bold">متن ضخیم</p>
```

## Font Loading
- Uses `font-display: swap` for optimal loading performance
- WOFF2 format for best compression and browser support
- Fallback fonts ensure text remains readable during font loading

## Testing
- Font test page available at: `/font-test.html`
- All font files are accessible via HTTP
- Persian numerals display correctly with FaNum variants

## Cleanup
- Removed unused font variants (NoEn)
- Removed OTF and TTF files (kept only web fonts)
- Removed WOFF files (kept only WOFF2 for efficiency)
- Kept original Pro 4 directory with remaining web fonts for backup

## License
- Commercial/Proprietary Software
- Author: Reza Bakhtiarifard, Majan Jafarzadeh
- Vendor: http://fontiran.com
- Used under project license
