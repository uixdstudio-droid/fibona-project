<template>
  <v-container class="fill-height">
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card>
          <v-card-title class="text-center">
            <h2>{{ $t('common.appName') }}</h2>
          </v-card-title>
          
          <v-card-text>
            <v-form @submit.prevent="handleLogin">
              <v-text-field
                v-model="email"
                label="Email"
                type="email"
                required
                :error-messages="emailErrors"
              ></v-text-field>
              
              <v-text-field
                v-model="password"
                label="Password"
                type="password"
                required
                :error-messages="passwordErrors"
              ></v-text-field>
              
              <v-btn
                type="submit"
                color="primary"
                block
                :loading="loading"
                class="mt-4"
              >
                Login
              </v-btn>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const emailErrors = ref<string[]>([])
const passwordErrors = ref<string[]>([])

const loading = computed(() => authStore.loading)

const handleLogin = async () => {
  // Clear previous errors
  emailErrors.value = []
  passwordErrors.value = []
  
  // Basic validation
  if (!email.value) {
    emailErrors.value.push('Email is required')
  }
  if (!password.value) {
    passwordErrors.value.push('Password is required')
  }
  
  if (emailErrors.value.length > 0 || passwordErrors.value.length > 0) {
    return
  }
  
  try {
    await authStore.login(email.value, password.value)
    router.push('/dashboard')
  } catch (error: any) {
    // Handle login error
    console.error('Login failed:', error)
  }
}
</script>
