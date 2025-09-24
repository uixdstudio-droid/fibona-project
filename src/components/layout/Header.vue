<template>
  <header 
    ref="headerRef"
    class="bg-white border-b transition-all duration-200 ease-in-out"
    :class="[
      isScrolled ? 'shadow-lg' : 'shadow-sm',
      isScrolled ? 'h-14' : 'h-16'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-full" :dir="isRTL ? 'rtl' : 'ltr'">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <RouterLink 
            :to="{ name: `${locale}-home` }" 
            class="flex items-center focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-lg p-1"
          >
            <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              C
            </div>
            <span class="text-xl font-bold text-primary-900" :class="isRTL ? 'mr-2' : 'ml-2'">
              {{ $t('meta.company_name') }}
            </span>
          </RouterLink>
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex" :class="isRTL ? 'space-x-reverse space-x-8' : 'space-x-8'">
          <RouterLink
            v-for="item in navigation"
            :key="item.key"
            :to="{ name: `${locale}-${item.routeName}` }"
            class="text-gray-700 hover:text-primary-600 px-4 py-3 text-sm font-medium transition-colors rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 min-h-[44px] flex items-center"
            :class="{ 'text-primary-600 font-semibold': isActiveRoute(item.routeName) }"
          >
            {{ $t(`nav.${item.key}`) }}
          </RouterLink>
        </nav>

        <!-- Desktop CTA Buttons -->
        <div class="hidden md:flex items-center" :class="isRTL ? 'space-x-reverse space-x-4' : 'space-x-4'">
          <LanguageSwitcher />
          <Button
            :text="$t('nav.rfq')"
            variant="primary"
            size="sm"
            @click="$router.push({ name: `${locale}-rfq` })"
          />
          <Button
            :text="$t('nav.track')"
            variant="outline"
            size="sm"
            @click="$router.push({ name: `${locale}-track` })"
          />
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden flex items-center" :class="isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'">
          <LanguageSwitcher />
          <button
            ref="menuToggleRef"
            @click="toggleMobileMenu"
            class="p-3 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
            :aria-expanded="isMobileMenuOpen"
            :aria-controls="'mobile-menu'"
            :aria-label="isMobileMenuOpen ? $t('nav.close_menu') : $t('nav.open_menu')"
          >
            <Icon :name="isMobileMenuOpen ? 'close' : 'menu'" class="w-6 h-6" />
          </button>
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
        <!-- Backdrop -->
        <div 
          class="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ease-in-out"
          :class="isMobileMenuOpen ? 'opacity-100' : 'opacity-0'"
        ></div>
        
        <!-- Mobile Menu Drawer -->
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
          <div class="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 class="text-lg font-semibold text-gray-900">{{ $t('nav.menu') }}</h2>
            <button
              @click="closeMobileMenu"
              class="p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-[44px] min-w-[44px] flex items-center justify-center"
              :aria-label="$t('nav.close_menu')"
            >
              <Icon name="close" class="w-6 h-6" />
            </button>
          </div>

          <!-- Menu Content -->
          <div class="flex flex-col h-full">
            <nav class="flex-1 px-4 py-6 space-y-2" role="navigation" aria-label="Main navigation">
              <RouterLink
                v-for="item in navigation"
                :key="item.key"
                :to="{ name: `${locale}-${item.routeName}` }"
                class="block px-4 py-3 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 min-h-[44px] flex items-center"
                :class="{ 'text-primary-600 font-semibold bg-primary-50': isActiveRoute(item.routeName) }"
                @click="closeMobileMenu"
              >
                {{ $t(`nav.${item.key}`) }}
              </RouterLink>
            </nav>
            
            <!-- Mobile CTA Buttons -->
            <div class="p-4 border-t border-gray-200 space-y-3">
              <Button
                :text="$t('nav.rfq')"
                variant="primary"
                size="sm"
                class="w-full min-h-[44px]"
                @click="navigateTo('rfq')"
              />
              <Button
                :text="$t('nav.track')"
                variant="outline"
                size="sm"
                class="w-full min-h-[44px]"
                @click="navigateTo('track')"
              />
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import Button from '../ui/Button.vue'
import LanguageSwitcher from '../ui/LanguageSwitcher.vue'
import Icon from '../ui/Icon.vue'

const router = useRouter()
const route = useRoute()
const { locale } = useI18n()

// Refs
const headerRef = ref<HTMLElement>()
const menuToggleRef = ref<HTMLButtonElement>()
const mobileMenuRef = ref<HTMLElement>()
const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)

// Computed
const isRTL = computed(() => locale.value === 'fa')

// Navigation data
const navigation = [
  { key: 'home', routeName: 'home' },
  { key: 'process', routeName: 'process' },
  { key: 'services', routeName: 'services' },
  { key: 'suppliers', routeName: 'suppliers' },
  { key: 'about', routeName: 'about' },
  { key: 'contact', routeName: 'contact' },
  { key: 'downloads', routeName: 'downloads' }
]

// Check if route is active
const isActiveRoute = (routeName: string) => {
  const currentRouteName = route.name as string
  return currentRouteName === `${locale.value}-${routeName}`
}

// Scroll handling
const handleScroll = () => {
  isScrolled.value = window.scrollY > 8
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
  const firstLink = mobileMenuRef.value?.querySelector('a[href]') as HTMLElement
  if (firstLink) {
    firstLink.focus()
  }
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
  isMobileMenuOpen.value = false
  unlockBodyScroll()
  returnFocusToToggle()
}

// Navigation function
const navigateTo = (routeName: string) => {
  const currentLocale = locale.value
  const fullRouteName = `${currentLocale}-${routeName}`
  router.push({ name: fullRouteName })
  closeMobileMenu()
}

// Keyboard event handling
const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

// Watch for route changes to close mobile menu
watch(() => route.path, () => {
  if (isMobileMenuOpen.value) {
    closeMobileMenu()
  }
})

// Lifecycle
onMounted(() => {
  // Add scroll listener with passive option for performance
  window.addEventListener('scroll', handleScroll, { passive: true })
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('keydown', handleKeydown)
  // Ensure body scroll is unlocked on unmount
  unlockBodyScroll()
})
</script>
