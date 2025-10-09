<template>
  <router-view />
</template>

<script setup lang="ts">
import { useAuthStore } from './stores/auth'

const authStore = useAuthStore()
</script>

<style>
/* Global CSS reset to remove any gaps and toolbar */
html, body {
  margin: 0 !important;
  padding: 0 !important;
  overflow-x: hidden;
}

* {
  box-sizing: border-box;
}

/* Hide any Vuetify app bars or toolbars globally */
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

#app {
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
</style>
