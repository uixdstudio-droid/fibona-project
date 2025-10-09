<template>
  <v-container class="fill-height">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="6" class="text-center">
        <v-icon size="120" color="grey-lighten-1" class="mb-6">
          mdi-alert-circle-outline
        </v-icon>

        <h1 class="text-h3 font-weight-bold mb-4">404</h1>
        <h2 class="text-h5 mb-6">Page Not Found</h2>

        <p class="text-body-1 text-grey mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <v-btn
          color="primary"
          size="large"
          rounded="lg"
          @click="$router.push('/dashboard')"
        >
          <v-icon start>mdi-home</v-icon>
          Back to Dashboard
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
// 404 Not Found page
</script>

