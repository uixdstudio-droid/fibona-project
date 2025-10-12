<template>
  <div>
    <!-- Welcome Header -->
    <v-row class="mb-6">
      <v-col cols="12">
        <h1 class="text-h4 font-weight-bold mb-2">Dashboard</h1>
        <p class="text-subtitle-1">Welcome back, {{ authStore.user?.first_name || authStore.user?.email }}!</p>
      </v-col>
    </v-row>

    <!-- Statistics Cards -->
    <v-row class="mb-6">
      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4" elevation="2">
          <div class="d-flex align-center justify-space-between">
            <div>
              <p class="text-subtitle-2 text-grey">Total Services</p>
              <h2 class="text-h4 font-weight-bold">{{ stats.services }}</h2>
            </div>
            <v-icon size="48" color="primary">mdi-briefcase</v-icon>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4" elevation="2">
          <div class="d-flex align-center justify-space-between">
            <div>
              <p class="text-subtitle-2 text-grey">Total Assets</p>
              <h2 class="text-h4 font-weight-bold">{{ stats.assets }}</h2>
            </div>
            <v-icon size="48" color="success">mdi-folder-multiple-image</v-icon>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4" elevation="2">
          <div class="d-flex align-center justify-space-between">
            <div>
              <p class="text-subtitle-2 text-grey">Use Cases</p>
              <h2 class="text-h4 font-weight-bold">{{ stats.useCases }}</h2>
            </div>
            <v-icon size="48" color="warning">mdi-lightbulb</v-icon>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4" elevation="2">
          <div class="d-flex align-center justify-space-between">
            <div>
              <p class="text-subtitle-2 text-grey">Total Users</p>
              <h2 class="text-h4 font-weight-bold">{{ stats.users }}</h2>
            </div>
            <v-icon size="48" color="info">mdi-account-group</v-icon>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Quick Actions -->
    <v-row class="mt-6">
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold mb-4">Quick Actions</h2>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card hover @click="$router.push('/services')">
          <v-card-text class="text-center pa-6">
            <v-icon size="64" color="primary" class="mb-4">mdi-briefcase</v-icon>
            <h3 class="text-h6">Manage Services</h3>
            <p class="text-caption text-grey">View all services</p>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card hover @click="$router.push('/assets')">
          <v-card-text class="text-center pa-6">
            <v-icon size="64" color="success" class="mb-4">mdi-folder-multiple-image</v-icon>
            <h3 class="text-h6">Manage Assets</h3>
            <p class="text-caption text-grey">View all assets</p>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card hover @click="$router.push('/use-cases')">
          <v-card-text class="text-center pa-6">
            <v-icon size="64" color="warning" class="mb-4">mdi-lightbulb</v-icon>
            <h3 class="text-h6">Manage Use Cases</h3>
            <p class="text-caption text-grey">View all use cases</p>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card hover @click="$router.push('/users')">
          <v-card-text class="text-center pa-6">
            <v-icon size="64" color="info" class="mb-4">mdi-account-plus</v-icon>
            <h3 class="text-h6">Manage Users</h3>
            <p class="text-caption text-grey">User administration</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- System Status -->
    <v-row class="mt-6">
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <h3 class="text-h6 font-weight-bold">System Status</h3>
          </v-card-title>
          <v-card-text>
            <div class="d-flex align-center justify-space-between mb-3">
              <span>Backend API</span>
              <v-chip size="small" color="success">Online</v-chip>
            </div>
            <div class="d-flex align-center justify-space-between mb-3">
              <span>Database</span>
              <v-chip size="small" color="success">Healthy</v-chip>
            </div>
            <div class="d-flex align-center justify-space-between">
              <span>Storage</span>
              <v-chip size="small" color="success">Available</v-chip>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useServices } from '../composables/useServices'
import { useAssets } from '../composables/useAssets'
import { useUseCases } from '../composables/useUseCases'
import { useUsers } from '../composables/useUsers'

const authStore = useAuthStore()
const servicesComposable = useServices()
const assetsComposable = useAssets()
const useCasesComposable = useUseCases()
const usersComposable = useUsers()

const stats = ref({
  services: 0,
  assets: 0,
  useCases: 0,
  users: 0
})

const loadStats = async () => {
  try {
    // Load services count using pagination.total
    await servicesComposable.list({ per_page: 1 })
    stats.value.services = servicesComposable.pagination.value.total

    // Load assets count using pagination.total
    await assetsComposable.list({ per_page: 1 })
    stats.value.assets = assetsComposable.pagination.value.total

    // Load use cases count using pagination.total
    await useCasesComposable.list({ per_page: 1 })
    stats.value.useCases = useCasesComposable.pagination.value.total

    // Load users count (admin only) using pagination.total
    if (authStore.user?.role === 'ADMIN') {
      await usersComposable.list({ per_page: 1 })
      stats.value.users = usersComposable.pagination.value.total
    }
  } catch (error) {
    console.error('Failed to load stats:', error)
  }
}

onMounted(() => {
  loadStats()
})
</script>

<style scoped>
/* Mobile responsive cards */
@media (max-width: 600px) {
  .v-card {
    padding: 12px !important;
  }

  .text-h4 {
    font-size: 1.5rem !important;
  }

  .v-icon[size="48"] {
    font-size: 36px !important;
  }

  .v-icon[size="64"] {
    font-size: 48px !important;
  }
}
</style>
