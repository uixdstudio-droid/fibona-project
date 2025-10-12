<template>
  <router-view />
</template>

<script setup lang="ts">
// App.vue - Main application component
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

/* Toast notifications - bold font */
.Vue-Toastification__toast {
  font-weight: 600 !important;
}

.Vue-Toastification__toast-body {
  font-weight: 600 !important;
}
</style>
