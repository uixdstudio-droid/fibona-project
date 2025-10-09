<template>
  <v-card :loading="submitting">
    <v-card-title class="d-flex justify-space-between align-center">
      <span class="text-h5">{{ isEditMode ? 'Edit User' : 'Create User' }}</span>
      <v-btn icon flat @click="emit('cancel')" :disabled="submitting">
        <v-icon>mdi-close</v-icon>
      </v-btn>
    </v-card-title>
    <v-card-text>
      <v-form ref="formRef" @submit.prevent="submitForm">
        <v-row>
          <!-- Email -->
          <v-col cols="12">
            <v-text-field
              v-model="form.email"
              label="Email"
              type="email"
              :rules="[v => !!v || 'Email is required', v => /.+@.+\..+/.test(v) || 'Email must be valid']"
              required
              variant="outlined"
              density="comfortable"
              :disabled="isEditMode"
              :hint="isEditMode ? 'Email cannot be changed after creation' : ''"
              :persistent-hint="isEditMode"
            />
          </v-col>

          <!-- Password (Create mode only) -->
          <v-col cols="12" v-if="!isEditMode">
            <v-text-field
              v-model="form.password"
              label="Password"
              :type="showPassword ? 'text' : 'password'"
              :rules="[v => !!v || 'Password is required', v => v.length >= 8 || 'Password must be at least 8 characters']"
              required
              variant="outlined"
              density="comfortable"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              @click:append-inner="showPassword = !showPassword"
            />
            <p class="text-caption text-grey">
              Note: To change password for existing users, use the "Change Password" action in the table.
            </p>
          </v-col>

          <!-- Role -->
          <v-col cols="12" md="6">
            <v-select
              v-model="form.role"
              :items="roleOptions"
              label="Role"
              :rules="[v => !!v || 'Role is required']"
              required
              variant="outlined"
              density="comfortable"
            />
          </v-col>

          <!-- Active Status (Edit mode only) -->
          <v-col cols="12" md="6" v-if="isEditMode">
            <v-switch
              v-model="form.is_active"
              label="Active"
              color="primary"
              :hint="form.is_active ? 'User can log in' : 'User cannot log in'"
              persistent-hint
            />
          </v-col>

          <!-- First Name -->
          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.first_name"
              label="First Name (Optional)"
              variant="outlined"
              density="comfortable"
            />
          </v-col>

          <!-- Last Name -->
          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.last_name"
              label="Last Name (Optional)"
              variant="outlined"
              density="comfortable"
            />
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
    <v-card-actions>
      <v-spacer />
      <v-btn color="blue-darken-1" variant="text" @click="emit('cancel')" :disabled="submitting">Cancel</v-btn>
      <v-btn color="primary" variant="elevated" @click="submitForm" :loading="submitting">
        {{ isEditMode ? 'Update User' : 'Create User' }}
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import type { User, UserCreate, UserUpdate } from '../types/api'
import { UserRole } from '../types/api'
import { userCreateSchema, userUpdateSchema } from '../validation/schemas'
import * as yup from 'yup'

interface Props {
  user: User | null
  isEditMode: boolean
}

const props = defineProps<Props>()
const emit = defineEmits(['submit', 'cancel'])

const formRef = ref<HTMLFormElement | null>(null)
const submitting = ref(false)
const showPassword = ref(false)
const formErrors = reactive<Record<string, string | undefined>>({})

const defaultForm: UserCreate & { is_active?: boolean; first_name?: string; last_name?: string } = {
  email: '',
  password: '',
  role: UserRole.VIEWER,
  first_name: undefined,
  last_name: undefined,
  is_active: true,
}

const form = ref<UserCreate & { is_active?: boolean; first_name?: string; last_name?: string }>(
  JSON.parse(JSON.stringify(defaultForm))
)

const roleOptions = Object.values(UserRole).map(role => ({
  title: role.charAt(0).toUpperCase() + role.slice(1),
  value: role,
}))

const initializeForm = () => {
  if (props.user) {
    form.value = {
      email: props.user.email,
      password: '', // Password not shown in edit mode
      role: props.user.role,
      first_name: props.user.first_name || undefined,
      last_name: props.user.last_name || undefined,
      is_active: props.user.is_active,
    }
  } else {
    form.value = JSON.parse(JSON.stringify(defaultForm))
  }
  clearErrors()
}

const clearErrors = () => {
  for (const key in formErrors) {
    formErrors[key] = undefined
  }
}

const submitForm = async () => {
  clearErrors()
  try {
    const schema = props.isEditMode ? userUpdateSchema : userCreateSchema
    await schema.validate(form.value, { abortEarly: false })

    submitting.value = true

    // Prepare payload
    let payload: UserCreate | UserUpdate

    if (props.isEditMode) {
      // Edit mode: only send changed fields
      payload = {
        email: form.value.email !== props.user?.email ? form.value.email : undefined,
        role: form.value.role !== props.user?.role ? form.value.role : undefined,
        first_name: form.value.first_name || undefined,
        last_name: form.value.last_name || undefined,
        is_active: form.value.is_active,
      }
    } else {
      // Create mode: send all required fields
      payload = {
        email: form.value.email,
        password: form.value.password!,
        role: form.value.role,
      }
    }

    // Emit to parent
    emit('submit', payload)
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'inner' in err) {
      (err as yup.ValidationError).inner.forEach(error => {
        if (error.path) {
          formErrors[error.path] = error.message
        }
      })
    }
    console.error('Validation error:', err)
  }
}

const resetForm = () => {
  form.value = JSON.parse(JSON.stringify(defaultForm))
  showPassword.value = false
  clearErrors()
  submitting.value = false
}

const resetSubmitting = () => {
  submitting.value = false
}

defineExpose({
  resetForm,
  resetSubmitting,
})

// Watch for user changes to reinitialize form
watch(() => props.user, () => {
  initializeForm()
}, { immediate: true, deep: true })
</script>

<style scoped>
</style>

