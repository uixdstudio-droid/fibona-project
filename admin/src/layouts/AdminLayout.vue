<template>
  <v-app style="background-color: #f5f5f7; margin: 0; padding: 0;">
    <!-- Sidebar Navigation -->
    <v-navigation-drawer
      v-model="drawer"
      :permanent="!isMobile"
      :temporary="isMobile"
      color="white"
      width="220"
      class="sidebar-drawer"
      fixed
    >
      <!-- Logo -->
      <div class="pa-6 d-flex align-center">
        <v-avatar size="32" color="primary" class="mr-3">
          <v-icon color="white">mdi-hexagon-multiple</v-icon>
        </v-avatar>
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
          class="mb-1 rounded-lg"
          :class="{ 'menu-item-active': $route.path === item.to }"
        ></v-list-item>
      </v-list>

      <!-- Bottom Icons -->
      <template v-slot:append>
        <div class="pa-4">
          <v-btn icon variant="text" size="small" class="mb-2">
            <v-icon>mdi-message-outline</v-icon>
          </v-btn>
          <v-btn icon variant="text" size="small" class="mb-2">
            <v-icon>mdi-white-balance-sunny</v-icon>
          </v-btn>
          <v-btn icon variant="text" size="small">
            <v-icon>mdi-star-outline</v-icon>
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <!-- Main Content Area -->
    <v-main style="background-color: #f5f5f7;">
      <!-- Top Bar -->
      <div class="top-bar px-6 py-4 d-flex align-center" style="background-color: #f5f5f7;">
        <v-app-bar-nav-icon
          v-if="isMobile"
          @click="drawer = !drawer"
          variant="text"
        ></v-app-bar-nav-icon>

        <h2 class="text-h5 font-weight-bold">Dashboard</h2>

        <v-spacer></v-spacer>

        <!-- Search Bar -->
        <v-text-field
          density="compact"
          variant="solo"
          placeholder="Search anything..."
          prepend-inner-icon="mdi-magnify"
          hide-details
          flat
          class="search-field mx-4"
          style="max-width: 400px;"
          bg-color="white"
          rounded="lg"
        ></v-text-field>

        <!-- Action Buttons -->
        <v-btn
          color="black"
          variant="flat"
          rounded="lg"
          class="text-none mr-3"
          size="default"
        >
          Create
        </v-btn>

        <v-btn icon variant="text" class="mr-2">
          <v-icon>mdi-bell-outline</v-icon>
        </v-btn>

        <v-btn icon variant="text" class="mr-2">
          <v-icon>mdi-message-outline</v-icon>
        </v-btn>

        <!-- User Menu -->
        <v-menu>
          <template v-slot:activator="{ props }">
            <v-avatar
              v-bind="props"
              size="36"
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

      <!-- Page Content -->
      <v-container fluid class="pa-6">
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useDisplay } from 'vuetify'

const router = useRouter()
const authStore = useAuthStore()
const { mobile } = useDisplay()

const drawer = ref(true)
const isMobile = computed(() => mobile.value)

const menuItems = computed(() => [
  { icon: 'mdi-view-dashboard', title: 'Dashboard', value: 'dashboard', to: '/dashboard' },
  { icon: 'mdi-briefcase', title: 'Services', value: 'services', to: '/services' },
  { icon: 'mdi-book-open-variant', title: 'Use Cases', value: 'use-cases', to: '/use-cases' },
  { icon: 'mdi-image-multiple', title: 'Assets', value: 'assets', to: '/assets' },
  { icon: 'mdi-account-group', title: 'Users', value: 'users', to: '/users' },
  { icon: 'mdi-cog', title: 'Settings', value: 'settings', to: '/settings' },
])

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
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
.sidebar-drawer {
  border-right: 1px solid #e0e0e0 !important;
  position: fixed !important;
  height: 100vh !important;
  overflow-y: auto !important;
}

.menu-item-active {
  background-color: #f5f5f7 !important;
  color: #000 !important;
}

.search-field :deep(.v-field) {
  box-shadow: none !important;
  border: 1px solid #e0e0e0;
}

.cursor-pointer {
  cursor: pointer;
}

.top-bar {
  border-bottom: 1px solid #e0e0e0;
  position: sticky;
  top: 0;
  z-index: 10;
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

