<template>
  <v-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)" max-width="500px" persistent>
    <v-card :loading="loading">
      <v-card-title class="d-flex justify-space-between align-center">
        <span class="text-h5">Change Password</span>
        <v-btn icon flat @click="close" :disabled="loading">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>
      <v-card-text>
        <v-alert
          v-if="user"
          type="info"
          variant="tonal"
          class="mb-4"
          density="compact"
        >
          Changing password for: <strong>{{ user.email }}</strong>
        </v-alert>

        <v-form ref="formRef" @submit.prevent="submitForm">
          <v-text-field
            v-model="newPassword"
            label="New Password"
            :type="showPassword ? 'text' : 'password'"
            :rules="[v => !!v || 'Password is required', v => v.length >= 8 || 'Password must be at least 8 characters']"
            required
            variant="outlined"
            density="comfortable"
            :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
            @click:append-inner="showPassword = !showPassword"
            :error-messages="errorMessage"
          />
          <p class="text-caption text-grey">
            Minimum 8 characters required.
          </p>
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn color="blue-darken-1" variant="text" @click="close" :disabled="loading">Cancel</v-btn>
        <v-btn color="primary" variant="elevated" @click="submitForm" :loading="loading">
          Change Password
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { User } from '../types/api'
import { passwordChangeSchema } from '../validation/schemas'

interface Props {
  modelValue: boolean
  user: User | null
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
})

const emit = defineEmits(['update:modelValue', 'submit'])

const formRef = ref<HTMLFormElement | null>(null)
const newPassword = ref('')
const showPassword = ref(false)
const errorMessage = ref<string | undefined>(undefined)

const resetForm = () => {
  newPassword.value = ''
  showPassword.value = false
  errorMessage.value = undefined
}

const close = () => {
  emit('update:modelValue', false)
  resetForm()
}

const submitForm = async () => {
  errorMessage.value = undefined
  try {
    await passwordChangeSchema.validate({ password: newPassword.value }, { abortEarly: false })
    emit('submit', newPassword.value)
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'errors' in err && Array.isArray((err as { errors: string[] }).errors)) {
      const yupError = err as { errors: string[] }
      if (yupError.errors.length > 0) {
        errorMessage.value = yupError.errors[0]
      }
    }
    console.error('Validation error:', err)
  }
}


// Reset form when dialog is closed
watch(() => props.modelValue, (newVal) => {
  if (!newVal) {
    resetForm()
  }
})

defineExpose({
  close,
  resetForm,
})
</script>

<style scoped>
</style>

