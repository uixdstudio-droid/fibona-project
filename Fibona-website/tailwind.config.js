import tokens from './src/design/tokens.json' assert { type: 'json' }
import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      colors: {
        primary: tokens.color.primary,
        success: tokens.color.success,
        neutrals: tokens.color.neutral,
      },
      fontFamily: {
        sans: tokens.font.family.sans,
        yekan: tokens.font.family.yekan,
        'yekan-fanum': tokens.font.family.yekanFanum,
        'yekan-vf': tokens.font.family.yekanVF,
        'yekan-fanum-vf': tokens.font.family.yekanFanumVF,
      },
      borderRadius: tokens.radius,
      boxShadow: tokens.shadow,
    },
  },
  plugins: [
    forms,
  ],
}
