<template>
  <header
    ref="headerRef"
    :class="[
      'sticky top-0 z-50 border-b bg-white/90 backdrop-blur transition-shadow duration-200 ease-in-out',
      isScrolled ? 'shadow-lg' : 'shadow-sm'
    ]"
  >
    <div class="bg-white/95">
      <div class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div
          :dir="isRTL ? 'rtl' : 'ltr'"
          :class="['flex items-center justify-between gap-4', isScrolled ? 'py-3' : 'py-4']"
        >
          <!-- Logo + Tagline -->
          <div class="flex items-center gap-3 min-w-0">
            <RouterLink
              :to="{ name: `${locale}-home` }"
              class="flex items-center gap-3 rounded-lg p-1 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-lg font-bold text-white">
                F
              </div>
              <div
                class="flex min-w-0 flex-col"
                :class="isRTL ? 'items-end text-right' : 'items-start text-left'"
                :dir="isRTL ? 'rtl' : 'ltr'"
              >
                <span
                  class="text-lg font-semibold text-primary-900 tracking-tight"
                  :class="isRTL ? 'text-right' : 'text-left'"
                >
                  {{ companyName }}
                </span>
                <span
                  class="hidden text-xs font-medium text-gray-500 lg:block"
                  :class="isRTL ? 'text-right' : 'text-left'"
                >
                  {{ tagline }}
                </span>
              </div>
            </RouterLink>
          </div>

          <!-- Desktop Navigation -->
          <nav class="hidden flex-1 items-center justify-center gap-6 md:flex">
            <RouterLink
              v-for="item in navigation"
              :key="item.key"
              :to="{ name: `${locale}-${item.routeName}` }"
              class="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium leading-none text-gray-700 transition-colors hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              :class="{ 'text-primary-600 font-semibold': isActiveRoute(item.routeName) }"
            >
              {{ $t(`nav.${item.key}`) }}
            </RouterLink>
          </nav>

          <!-- Desktop CTA + Language -->
          <div class="hidden items-center gap-3 md:flex">
            <LanguageSwitcher />
          </div>

          <!-- Mobile Controls -->
          <div class="flex items-center gap-2 md:hidden">
            <LanguageSwitcher />
            <button
              ref="menuToggleRef"
              @click="toggleMobileMenu"
              class="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-gray-700 transition-colors hover:bg-gray-200 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              :aria-expanded="isMobileMenuOpen"
              :aria-controls="'mobile-menu'"
              :aria-label="isMobileMenuOpen ? $t('nav.close_menu') : $t('nav.open_menu')"
            >
              <Icon :name="isMobileMenuOpen ? 'close' : 'menu'" class="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <Teleport to="body">
      <div
        v-if="isMobileMenuOpen"
        class="fixed inset-0 z-50 md:hidden"
        @click="closeMobileMenu"
      >
        <div class="absolute inset-0 bg-black/50 transition-opacity" :class="isMobileMenuOpen ? 'opacity-100' : 'opacity-0'"></div>

        <div
          ref="mobileMenuRef"
          id="mobile-menu"
          class="absolute top-0 h-full w-80 max-w-[85vw] bg-white shadow-xl transition-transform duration-300 ease-in-out"
          :class="[
            isRTL ? 'right-0' : 'left-0',
            isMobileMenuOpen ? 'translate-x-0' : (isRTL ? 'translate-x-full' : '-translate-x-full')
          ]"
          @click.stop
        >
          <!-- Menu Header -->
          <div class="flex items-center justify-between border-b border-gray-200 px-5 py-4">
            <div
              class="flex flex-col"
              :class="isRTL ? 'items-end text-right' : 'items-start text-left'"
              :dir="isRTL ? 'rtl' : 'ltr'"
            >
              <span
                class="text-sm font-semibold text-primary-900"
                :class="isRTL ? 'text-right' : 'text-left'"
              >
                {{ companyName }}
              </span>
              <span
                class="text-xs text-gray-500"
                :class="isRTL ? 'text-right' : 'text-left'"
              >
                {{ tagline }}
              </span>
            </div>
            <button
              @click="closeMobileMenu"
              class="flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-gray-100 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              :aria-label="$t('nav.close_menu')"
            >
              <Icon name="close" class="h-5 w-5" />
            </button>
          </div>

          <!-- Menu Content -->
          <div class="flex h-full flex-col">
            <nav class="flex-1 space-y-1 overflow-y-auto px-5 py-6" role="navigation" aria-label="Main navigation">
              <RouterLink
                v-for="item in navigation"
                :key="item.key"
                :to="{ name: `${locale}-${item.routeName}` }"
                class="inline-flex min-h-[44px] items-center rounded-md px-3 py-3 text-base font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                :class="{ 'bg-primary-50 text-primary-600 font-semibold': isActiveRoute(item.routeName) }"
                @click="closeMobileMenu"
              >
                {{ $t(`nav.${item.key}`) }}
              </RouterLink>
            </nav>

            <!-- Mobile CTA Buttons -->
            <div class="space-y-3 border-t border-gray-200 px-5 py-5" />
          </div>
        </div>
      </div>
    </Teleport>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useSettingsStore } from '../../stores/settings'
import LanguageSwitcher from '../ui/LanguageSwitcher.vue'
import Icon from '../ui/Icon.vue'

const route = useRoute()
const { locale, t } = useI18n()
const settingsStore = useSettingsStore()

// Refs
const headerRef = ref<HTMLElement>()
const menuToggleRef = ref<HTMLButtonElement>()
const mobileMenuRef = ref<HTMLElement>()
const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)

// Computed
const isRTL = computed(() => locale.value === 'fa')
const companyName = computed(() => settingsStore.settings.site_name || t('meta.company_name'))
const tagline = computed(() => settingsStore.settings.site_tagline || t('meta.tagline'))

// Navigation data
// Full navigation (some items controlled by feature toggles)
const allNavItems = [
  { key: 'services', routeName: 'services', alwaysShow: true },
  { key: 'process', routeName: 'process', alwaysShow: true },
  { key: 'about', routeName: 'about', alwaysShow: true },
  // Blog is disabled until blog routes are created
  // { key: 'blog', routeName: 'blog', alwaysShow: false, toggleKey: 'enable_blog' },
  { key: 'contact', routeName: 'contact', alwaysShow: true },
  { key: 'downloads', routeName: 'downloads', alwaysShow: true }
]

// Filter navigation based on feature toggles
const navigation = computed(() => {
  return allNavItems.filter(item => {
    if (item.alwaysShow) return true
    // Future: when blog routes exist, uncomment and add toggleKey logic
    // if (item.toggleKey === 'enable_blog') return settingsStore.settings.enable_blog
    return true
  })
})

// Check if route is active
const isActiveRoute = (routeName: string) => {
  const currentRouteName = route.name as string
  return currentRouteName === `${locale.value}-${routeName}`
}

// Scroll handling
const handleScroll = () => {
  isScrolled.value = window.scrollY > 12
}

// Body scroll lock
const lockBodyScroll = () => {
  document.body.style.overflow = 'hidden'
}

const unlockBodyScroll = () => {
  document.body.style.overflow = ''
}

// Focus management
const focusFirstMenuItem = async () => {
  await nextTick()
  const firstLink = mobileMenuRef.value?.querySelector('a[href]') as HTMLElement | undefined
  firstLink?.focus()
}

const returnFocusToToggle = () => {
  menuToggleRef.value?.focus()
}

// Mobile menu functions
const toggleMobileMenu = async () => {
  if (isMobileMenuOpen.value) {
    closeMobileMenu()
  } else {
    isMobileMenuOpen.value = true
    lockBodyScroll()
    await focusFirstMenuItem()
  }
}

const closeMobileMenu = () => {
  if (!isMobileMenuOpen.value) {
    return
  }
  isMobileMenuOpen.value = false
  unlockBodyScroll()
  returnFocusToToggle()
}

// Keyboard event handling
const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

// Watch for route changes to close mobile menu
watch(
  () => route.path,
  () => {
    if (isMobileMenuOpen.value) {
      closeMobileMenu()
    }
  }
)

// Lifecycle
onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('keydown', handleKeydown)
  unlockBodyScroll()
})
</script>
