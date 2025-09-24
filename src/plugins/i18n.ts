import { createI18n } from 'vue-i18n'
import en from '@/locales/en'
import fa from '@/locales/fa'

// Build messages with aliasing for backward compatibility
const messages = {
  fa: {
    ...fa,
    // Aliases for backward compatibility
    nav: {
      ...fa.common.nav,
      // Add menu keys that were missing
      menu: 'منو',
      open_menu: 'باز کردن منو',
      close_menu: 'بستن منو'
    },
    buttons: fa.common.buttons,
    meta: fa.common.meta,
    status: fa.common.status,
    validation: fa.common.validation
  },
  en: {
    ...en,
    // Aliases for backward compatibility
    nav: {
      ...en.common.nav,
      // Add menu keys that were missing
      menu: 'Menu',
      open_menu: 'Open menu',
      close_menu: 'Close menu'
    },
    buttons: en.common.buttons,
    meta: en.common.meta,
    status: en.common.status,
    validation: en.common.validation
  }
}

export default createI18n({
  legacy: false,
  locale: 'fa',
  fallbackLocale: 'en',
  messages,
  numberFormat: {
    fa: {
      currency: {
        style: 'currency',
        currency: 'IRR',
        notation: 'standard'
      }
    },
    en: {
      currency: {
        style: 'currency',
        currency: 'USD',
        notation: 'standard'
      }
    }
  }
})
