<template>
  <v-app style="background-color: #f5f5f7; margin: 0; padding: 0;">
    <!-- Mobile Overlay -->
    <v-overlay
      v-if="isMobile && drawer"
      :model-value="isMobile && drawer"
      @update:model-value="drawer = false"
      class="mobile-overlay"
    ></v-overlay>

    <!-- Sidebar Navigation -->
    <v-navigation-drawer
      v-model="drawer"
      :permanent="isDesktop"
      :temporary="!isDesktop"
      :scrim="isMobile"
      color="white"
      :width="sidebarWidth"
      class="sidebar-drawer"
    >
      <!-- Logo Section -->
      <div class="logo-section pa-4 d-flex align-center">
        <v-avatar
          size="32"
          color="primary"
          class="mr-3"
        >
          <v-icon color="white">mdi-hexagon-multiple</v-icon>
        </v-avatar>
        <div class="logo-text">
          <div class="text-subtitle-2 font-weight-bold text-primary">Fibona</div>
          <div class="text-caption text-grey">Admin Panel</div>
        </div>
      </div>

      <!-- Navigation Items -->
      <v-list density="compact" class="px-3">
        <v-list-item
          v-for="item in menuItems"
          :key="item.value"
          :to="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          :value="item.value"
          class="mb-1 rounded-lg menu-item"
          :class="{ 'menu-item-active': $route.path === item.to }"
          @click="handleMenuItemClick"
        >
        </v-list-item>
      </v-list>

      <!-- Bottom Section -->
      <template v-slot:append>
        <div class="pa-4">
          <div class="d-flex flex-column">
            <v-btn
              icon
              variant="text"
              size="default"
              class="mb-2"
            >
              <v-icon size="20">mdi-message-outline</v-icon>
            </v-btn>
            <v-btn
              icon
              variant="text"
              size="default"
              class="mb-2"
            >
              <v-icon size="20">mdi-white-balance-sunny</v-icon>
            </v-btn>
            <v-btn
              icon
              variant="text"
              size="default"
            >
              <v-icon size="20">mdi-star-outline</v-icon>
            </v-btn>
          </div>
        </div>
      </template>
    </v-navigation-drawer>

    <!-- Main Content Area -->
    <v-main :style="mainStyles">
      <!-- Top Bar -->
      <div class="top-bar d-flex align-center" :class="topBarPadding">
        <!-- Mobile/Tablet Menu Button -->
        <v-btn
          v-if="isMobile || isTablet"
          icon
          variant="text"
          class="mr-2"
          @click="toggleDrawer"
        >
          <v-icon>
            {{ drawer ? 'mdi-menu-open' : 'mdi-menu' }}
          </v-icon>
        </v-btn>

        <!-- Page Title -->
        <h2 class="text-h5 font-weight-bold" :class="{ 'text-h6': isMobile }">
          {{ getPageTitle() }}
          <span class="text-caption text-grey ml-2" v-if="!isDesktop">
            ({{ isMobile ? 'Mobile' : 'Tablet/Laptop' }})
          </span>
        </h2>

        <v-spacer></v-spacer>

        <!-- Search Bar (Hidden on mobile) -->
        <v-text-field
          v-if="!isMobile"
          density="compact"
          variant="solo"
          placeholder="Search anything..."
          prepend-inner-icon="mdi-magnify"
          hide-details
          flat
          class="search-field mx-4"
          :style="{ maxWidth: isTablet ? '250px' : '400px' }"
          bg-color="white"
          rounded="lg"
        ></v-text-field>

        <!-- Mobile Search Button -->
        <v-btn
          v-if="isMobile"
          icon
          variant="text"
          @click="showMobileSearch = !showMobileSearch"
          class="mr-2"
        >
          <v-icon>mdi-magnify</v-icon>
        </v-btn>

        <!-- Action Buttons -->
        <v-btn
          color="black"
          variant="flat"
          rounded="lg"
          class="text-none mr-3"
          :size="isMobile ? 'small' : 'default'"
          :class="{ 'd-none': isMobile }"
        >
          Create
        </v-btn>

        <!-- Mobile Create Button -->
        <v-btn
          v-if="isMobile"
          icon
          color="black"
          variant="flat"
          class="mr-2"
        >
          <v-icon>mdi-plus</v-icon>
        </v-btn>

        <!-- Notification Button -->
        <v-btn icon variant="text" class="mr-2">
          <v-icon>mdi-bell-outline</v-icon>
        </v-btn>

        <!-- User Menu -->
        <v-menu>
          <template v-slot:activator="{ props }">
            <v-avatar
              v-bind="props"
              :size="isMobile ? 32 : 36"
              color="grey-lighten-2"
              class="cursor-pointer"
            >
              <v-icon>mdi-account</v-icon>
            </v-avatar>
          </template>

          <v-card min-width="200" class="mt-2">
            <v-list>
              <v-list-item>
                <v-list-item-title class="font-weight-medium">
                  {{ authStore.user?.email }}
                </v-list-item-title>
                <v-list-item-subtitle>
                  {{ authStore.user?.role }}
                </v-list-item-subtitle>
              </v-list-item>
              <v-divider></v-divider>
              <v-list-item @click="handleLogout" class="text-error">
                <template v-slot:prepend>
                  <v-icon>mdi-logout</v-icon>
                </template>
                <v-list-item-title>Logout</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-card>
        </v-menu>
      </div>

      <!-- Mobile Search Bar -->
      <v-expand-transition>
        <div v-if="showMobileSearch" class="mobile-search-bar px-4 pb-4">
          <v-text-field
            density="compact"
            variant="solo"
            placeholder="Search anything..."
            prepend-inner-icon="mdi-magnify"
            hide-details
            flat
            bg-color="white"
            rounded="lg"
            autofocus
            @blur="showMobileSearch = false"
          ></v-text-field>
        </div>
      </v-expand-transition>

      <!-- Page Content -->
      <v-container
        fluid
        :class="containerPadding"
        class="page-container"
      >
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useDisplay } from 'vuetify'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const { smAndDown, lgAndUp } = useDisplay()

// Responsive state
const drawer = ref(false) // Initial state; responsive watcher will adjust after mount
const showMobileSearch = ref(false)

// Device detection - adjusted for better responsive behavior
const isMobile = computed(() => smAndDown.value)
const isDesktop = computed(() => lgAndUp.value)
const isTablet = computed(() => !isMobile.value && !isDesktop.value)

// Sidebar width based on device
const sidebarWidth = computed(() => {
  if (isMobile.value) return 280
  if (isDesktop.value) return 240
  return drawer.value ? 240 : 0
})

// Dynamic padding classes
const topBarPadding = computed(() => {
  if (isMobile.value) return 'px-4 py-3'
  if (isTablet.value) return 'px-4 py-4'
  return 'px-6 py-4'
})

const containerPadding = computed(() => {
  if (isMobile.value) return 'pa-4'
  if (isTablet.value) return 'pa-4'
  return 'pa-6'
})

const mainStyles = computed(() => ({
  backgroundColor: '#f5f5f7'
}))

// Menu items
const menuItems = computed(() => [
  { icon: 'mdi-view-dashboard', title: 'Dashboard', value: 'dashboard', to: '/dashboard' },
  { icon: 'mdi-briefcase', title: 'Services', value: 'services', to: '/services' },
  { icon: 'mdi-book-open-variant', title: 'Use Cases', value: 'use-cases', to: '/use-cases' },
  { icon: 'mdi-image-multiple', title: 'Assets', value: 'assets', to: '/assets' },
  { icon: 'mdi-account-group', title: 'Users', value: 'users', to: '/users' },
  { icon: 'mdi-cog', title: 'Settings', value: 'settings', to: '/settings' },
])

// Dynamic page title
const getPageTitle = () => {
  const currentRoute = route.path
  const item = menuItems.value.find(item => item.to === currentRoute)
  return item?.title || 'Dashboard'
}

// Toggle drawer based on device type
const toggleDrawer = () => {
  console.log('Toggle drawer clicked:', {
    isMobile: isMobile.value,
    isTablet: isTablet.value,
    isDesktop: isDesktop.value,
    currentDrawer: drawer.value
  })

  if (isDesktop.value) return

  drawer.value = !drawer.value
}

// Handle menu item click
const handleMenuItemClick = () => {
  if (isMobile.value) {
    drawer.value = false
  }
}

// Handle logout
const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

const applyResponsiveLayout = () => {
  drawer.value = !isMobile.value
}

// Auto-close mobile drawer on route change
const handleRouteChange = () => {
  if (isMobile.value || isTablet.value) {
    drawer.value = false
  }
  showMobileSearch.value = false
}

// Forcefully remove any Vuetify toolbars
const removeToolbars = () => {
  // Remove any app bars or toolbars
  const toolbars = document.querySelectorAll('.v-app-bar, .v-toolbar, .v-toolbar__content, .v-app-bar__content')
  toolbars.forEach(toolbar => {
    if (toolbar instanceof HTMLElement) {
      toolbar.style.display = 'none'
      toolbar.style.visibility = 'hidden'
      toolbar.style.height = '0'
      toolbar.style.minHeight = '0'
      toolbar.style.maxHeight = '0'
      toolbar.remove()
    }
  })

  // Also try to remove by class names
  const toolbarClasses = ['.v-app-bar', '.v-toolbar', '.v-toolbar__content', '.v-app-bar__content']
  toolbarClasses.forEach(className => {
    const elements = document.querySelectorAll(className)
    elements.forEach(el => {
      if (el instanceof HTMLElement) {
        el.style.display = 'none'
        el.style.visibility = 'hidden'
        el.style.height = '0'
        el.remove()
      }
    })
  })
}

// Watch for route changes
router.afterEach(handleRouteChange)

watch([isMobile, isTablet, isDesktop], () => {
  applyResponsiveLayout()
}, { immediate: true })

onMounted(() => {
  // Remove toolbars immediately
  removeToolbars()

  // Also remove after a short delay to catch any dynamically created ones
  setTimeout(removeToolbars, 100)
  setTimeout(removeToolbars, 500)
  setTimeout(removeToolbars, 1000)
})
</script>

<style scoped>
/* Sidebar Styles */
.sidebar-drawer {
  border-right: 1px solid #e0e0e0 !important;
  position: fixed !important;
  height: 100vh !important;
  overflow-y: auto !important;
  transition: width 0.3s ease !important;
}

.logo-section {
  border-bottom: 1px solid #e0e0e0;
  min-height: 64px;
}

.logo-text {
  opacity: 1;
  transition: opacity 0.3s ease;
}

/* Menu Item Styles */
.menu-item {
  transition: all 0.2s ease;
  min-height: 40px;
}

.menu-item-active {
  background-color: #f5f5f7 !important;
  color: #000 !important;
  font-weight: 600;
}

.menu-item:hover {
  background-color: #f8f8f8 !important;
}

/* Search Field */
.search-field :deep(.v-field) {
  box-shadow: none !important;
  border: 1px solid #e0e0e0;
  transition: all 0.2s ease;
}

.search-field :deep(.v-field):focus-within {
  border-color: #1976d2;
  box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.1) !important;
}

/* Top Bar */
.top-bar {
  border-bottom: 1px solid #e0e0e0;
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: #f5f5f7;
  backdrop-filter: blur(10px);
}

/* Mobile Search Bar */
.mobile-search-bar {
  background-color: #f5f5f7;
  border-bottom: 1px solid #e0e0e0;
}

.mobile-search-bar :deep(.v-field) {
  box-shadow: none !important;
  border: 1px solid #e0e0e0;
}

/* Mobile Overlay */
.mobile-overlay {
  z-index: 999 !important;
}

/* Page Container */
.page-container {
  min-height: calc(100vh - 80px);
  transition: padding 0.3s ease;
}

/* Responsive Adjustments */
@media (max-width: 1280px) {
  .top-bar {
    padding-left: 16px !important;
    padding-right: 16px !important;
  }

  .page-container {
    padding: 16px !important;
  }

}

@media (max-width: 600px) {
  .top-bar {
    padding-top: 12px !important;
    padding-bottom: 12px !important;
  }

  .sidebar-drawer {
    width: 280px !important;
  }
}

/* Force hamburger menu to be visible */
/* Animations */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Utility Classes */
.cursor-pointer {
  cursor: pointer;
}

/* Smooth Transitions */
.v-navigation-drawer {
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

.v-list-item {
  transition: all 0.2s ease !important;
}

/* Hide any Vuetify app bars or toolbars */
.v-app-bar,
.v-toolbar,
.v-toolbar__content,
.v-app-bar__content {
  display: none !important;
  visibility: hidden !important;
  height: 0 !important;
  min-height: 0 !important;
  max-height: 0 !important;
  position: absolute !important;
  top: -9999px !important;
  left: -9999px !important;
}

/* Global CSS to hide any toolbar that might be created */
:deep(.v-toolbar__content) {
  display: none !important;
  visibility: hidden !important;
  height: 0 !important;
  min-height: 0 !important;
  max-height: 0 !important;
}

:deep(.v-app-bar) {
  display: none !important;
  visibility: hidden !important;
  height: 0 !important;
  min-height: 0 !important;
  max-height: 0 !important;
}

/* Target the specific element you mentioned */
div[class*="v-toolbar__content"] {
  display: none !important;
  visibility: hidden !important;
  height: 0 !important;
  min-height: 0 !important;
  max-height: 0 !important;
  position: absolute !important;
  top: -9999px !important;
  left: -9999px !important;
}

/* Global CSS to hide any toolbar */
*[class*="v-toolbar"] {
  display: none !important;
  visibility: hidden !important;
  height: 0 !important;
  min-height: 0 !important;
  max-height: 0 !important;
}

*[class*="v-app-bar"] {
  display: none !important;
  visibility: hidden !important;
  height: 0 !important;
  min-height: 0 !important;
  max-height: 0 !important;
}

/* Remove any top gap or margin */
html, body {
  margin: 0 !important;
  padding: 0 !important;
}

.v-application {
  margin: 0 !important;
  padding: 0 !important;
}

.v-application__wrap {
  margin: 0 !important;
  padding: 0 !important;
}

/* Global reset to remove any gaps */
* {
  box-sizing: border-box;
}

body, html {
  margin: 0 !important;
  padding: 0 !important;
  overflow-x: hidden;
}

#app {
  margin: 0 !important;
  padding: 0 !important;
}
</style>
