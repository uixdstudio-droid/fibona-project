/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          900: '#1e3a8a',
        },
        success: {
          500: '#10b981',
          600: '#059669',
        }
      },
      fontFamily: {
        sans: ['Yekan Bakh', 'Vazirmatn', 'Tahoma', 'Arial', 'sans-serif'],
        'yekan': ['Yekan Bakh', 'Vazirmatn', 'Tahoma', 'sans-serif'],
        'yekan-fanum': ['Yekan Bakh FaNum', 'Yekan Bakh', 'Vazirmatn', 'Tahoma', 'sans-serif'],
        'yekan-vf': ['Yekan Bakh VF', 'Yekan Bakh', 'Vazirmatn', 'Tahoma', 'sans-serif'],
        'yekan-fanum-vf': ['Yekan Bakh FaNum VF', 'Yekan Bakh FaNum', 'Yekan Bakh', 'Vazirmatn', 'Tahoma', 'sans-serif'],
      },
      direction: {
        rtl: 'rtl',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
