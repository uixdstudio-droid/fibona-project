<template>
  <v-app>
    <v-app-bar
      app
      color="primary"
      dark
    >
      <v-toolbar-title>{{ $t('common.appName') }}</v-toolbar-title>
      
      <v-spacer></v-spacer>
      
      <v-btn
        v-if="!authStore.isAuthenticated"
        to="/login"
        text
      >
        Login
      </v-btn>
      
      <v-menu v-else>
        <template v-slot:activator="{ props }">
          <v-btn
            icon
            v-bind="props"
          >
            <v-icon>mdi-account</v-icon>
          </v-btn>
        </template>
        
        <v-list>
          <v-list-item @click="authStore.logout">
            <v-list-item-title>Logout</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { useAuthStore } from './stores/auth'

const authStore = useAuthStore()
</script>
