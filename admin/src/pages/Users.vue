<template>
  <v-container fluid>
    <v-row align="center" class="mb-4">
      <v-col cols="12" md="6">
        <h1 class="text-h4 font-weight-bold">Users</h1>
      </v-col>
      <v-col cols="12" md="6" class="d-flex justify-end">
        <v-btn color="primary" @click="openForm()">
          <v-icon start>mdi-plus</v-icon>
          Create User
        </v-btn>
      </v-col>
    </v-row>

    <!-- Filters -->
    <v-card class="mb-4" elevation="1">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-select
              v-model="filters.role"
              label="Role"
              :items="roleFilterOptions"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>

          <v-col cols="12" md="4">
            <v-select
              v-model="filters.is_active"
              label="Status"
              :items="statusFilterOptions"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>

          <v-col cols="12" md="4" class="d-flex align-end justify-end">
            <v-btn variant="text" color="grey" class="mr-2" @click="resetFilters">
              Reset
            </v-btn>
            <v-btn color="primary" @click="applyFilters">
              Apply Filters
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Users Table -->
    <v-card elevation="2">
      <v-data-table-server
        v-model:items-per-page="itemsPerPage"
        :headers="headers"
        :items="usersComposable.data.value || []"
        :items-length="usersComposable.pagination.value.total"
        :loading="usersComposable.loading.value"
        item-value="id"
        @update:options="loadItems"
        class="elevation-1"
        no-data-text="No users found."
      >
        <template #loading>
          <v-skeleton-loader type="table-row@5" />
        </template>

        <!-- Role -->
        <template #[`item.role`]="{ item }">
          <v-chip :color="getRoleColor(item.role)" size="small" label>
            {{ item.role.toUpperCase() }}
          </v-chip>
        </template>

        <!-- Active Status -->
        <template #[`item.is_active`]="{ item }">
          <v-chip :color="item.is_active ? 'success' : 'error'" size="small" label>
            {{ item.is_active ? 'Active' : 'Inactive' }}
          </v-chip>
        </template>

        <!-- Created At -->
        <template #[`item.created_at`]="{ item }">
          {{ formatDate(item.created_at) }}
        </template>

        <!-- Actions -->
        <template #[`item.actions`]="{ item }">
          <v-btn icon flat size="small" @click="openForm(item)" :disabled="isSelfEdit(item)">
            <v-icon>mdi-pencil</v-icon>
          </v-btn>
          <v-btn icon flat size="small" @click="openPasswordDialog(item)" :disabled="isSelfEdit(item)">
            <v-icon>mdi-key</v-icon>
          </v-btn>
          <v-btn icon flat size="small" @click="confirmDelete(item)" :disabled="isSelfEdit(item)">
            <v-icon>mdi-delete</v-icon>
          </v-btn>
          <v-tooltip v-if="isSelfEdit(item)" activator="parent" location="top">
            You cannot modify your own account
          </v-tooltip>
        </template>

        <!-- Empty State -->
        <template #no-data>
          <v-sheet class="pa-4 text-center">
            <v-icon size="64" color="grey-lighten-1">mdi-account-off</v-icon>
            <p class="text-h6 mt-2">No users found.</p>
            <p class="text-body-2 text-grey">
              It looks like you haven't created any users yet.
            </p>
            <v-btn color="primary" class="mt-4" @click="openForm()">
              Create Your First User
            </v-btn>
          </v-sheet>
        </template>
      </v-data-table-server>
    </v-card>

    <!-- User Form Dialog -->
    <v-dialog v-model="formDialog" max-width="700px" persistent scrollable>
      <UserForm
        :user="selectedUser"
        :is-edit-mode="!!selectedUser"
        @submit="handleFormSubmit"
        @cancel="closeForm"
        ref="userFormRef"
      />
    </v-dialog>

    <!-- Password Change Dialog -->
    <PasswordChangeDialog
      v-model="passwordDialog"
      :user="userForPasswordChange"
      :loading="changingPassword"
      @submit="handlePasswordChange"
    />

    <!-- Delete Confirmation Dialog -->
    <v-dialog v-model="deleteDialog" max-width="500px">
      <v-card>
        <v-card-title class="text-h5">Confirm Deletion</v-card-title>
        <v-card-text>
          Are you sure you want to delete the user "{{ userToDelete?.email }}"? This action cannot be
          undone.
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn color="blue-darken-1" variant="text" @click="deleteDialog = false">Cancel</v-btn>
          <v-btn color="red-darken-1" variant="text" @click="deleteUser">Delete</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted, computed } from 'vue'
import { useUsers } from '../composables/useUsers'
import type { User, UserCreate, UserUpdate } from '../types/api'
import { UserRole } from '../types/api'
import UserForm from '../components/UserForm.vue'
import PasswordChangeDialog from '../components/PasswordChangeDialog.vue'
import { useToast } from 'vue-toastification'
import { useAuthStore } from '../stores/auth'

const usersComposable = useUsers()
const toast = useToast()
const authStore = useAuthStore()

const formDialog = ref(false)
const passwordDialog = ref(false)
const deleteDialog = ref(false)
const selectedUser = ref<User | null>(null)
const userForPasswordChange = ref<User | null>(null)
const userToDelete = ref<User | null>(null)
const userFormRef = ref<InstanceType<typeof UserForm> | null>(null)
const changingPassword = ref(false)

const itemsPerPage = ref(10)
const headers = [
  { title: 'Email', key: 'email', sortable: true },
  { title: 'First Name', key: 'first_name', sortable: true },
  { title: 'Last Name', key: 'last_name', sortable: true },
  { title: 'Role', key: 'role', sortable: true },
  { title: 'Status', key: 'is_active', sortable: true },
  { title: 'Created Date', key: 'created_at', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false },
]

// Filters
const filters = reactive<{
  role?: UserRole
  is_active?: boolean
}>({})

const roleFilterOptions = [
  { title: 'All Roles', value: undefined },
  ...Object.values(UserRole).map(r => ({
    title: r.charAt(0).toUpperCase() + r.slice(1),
    value: r,
  }))
]

const statusFilterOptions = [
  { title: 'All Statuses', value: undefined },
  { title: 'Active', value: true },
  { title: 'Inactive', value: false },
]

const currentUserId = computed(() => authStore.user?.id)

const isSelfEdit = (user: User) => {
  return user.id === currentUserId.value
}

const loadItems = async ({ page, itemsPerPage, sortBy }: { page: number; itemsPerPage: number; sortBy: Array<{ key: string; order: string }> }) => {
  const params = {
    page,
    per_page: itemsPerPage,
    role: filters.role || undefined,
    is_active: filters.is_active,
    sort: sortBy.length ? sortBy[0].key : undefined,
    order: sortBy.length ? (sortBy[0].order === 'desc' ? 'desc' : 'asc') : undefined,
  }
  await usersComposable.list(params)
}

const applyFilters = () => {
  loadItems({ page: 1, itemsPerPage: itemsPerPage.value, sortBy: [] })
}

const resetFilters = () => {
  filters.role = undefined
  filters.is_active = undefined
  applyFilters()
}

const openForm = (user: User | null = null) => {
  selectedUser.value = user
  formDialog.value = true
}

const closeForm = () => {
  formDialog.value = false
  selectedUser.value = null
  if (userFormRef.value) {
    userFormRef.value.resetForm()
  }
}

const handleFormSubmit = async (payload: UserCreate | UserUpdate) => {
  try {
    if (selectedUser.value) {
      // Update existing user
      await usersComposable.update(selectedUser.value.id, payload as UserUpdate)
      toast.success('User updated successfully!')
    } else {
      // Create new user
      await usersComposable.create(payload as UserCreate)
      toast.success('User created successfully!')
    }
    closeForm()
    await usersComposable.list({ page: usersComposable.pagination.value.page, per_page: itemsPerPage.value })
  } catch (error: unknown) {
    console.error('User form submission error:', error)
    const errorMessage = error && typeof error === 'object' && 'detail' in error && typeof error.detail === 'string'
      ? error.detail
      : 'Failed to save user.'
    toast.error(errorMessage)
  } finally {
    if (userFormRef.value) {
      userFormRef.value.resetSubmitting()
    }
  }
}

const openPasswordDialog = (user: User) => {
  userForPasswordChange.value = user
  passwordDialog.value = true
}

const handlePasswordChange = async (newPassword: string) => {
  if (!userForPasswordChange.value) return

  changingPassword.value = true
  try {
    await usersComposable.changePassword(userForPasswordChange.value.id, newPassword)
    toast.success('Password changed successfully!')
    passwordDialog.value = false
    userForPasswordChange.value = null
  } catch (error: unknown) {
    console.error('Password change error:', error)
    const errorMessage = error && typeof error === 'object' && 'detail' in error && typeof error.detail === 'string'
      ? error.detail
      : 'Failed to change password.'
    toast.error(errorMessage)
  } finally {
    changingPassword.value = false
  }
}

const confirmDelete = (user: User) => {
  userToDelete.value = user
  deleteDialog.value = true
}

const deleteUser = async () => {
  if (userToDelete.value) {
    try {
      await usersComposable.remove(userToDelete.value.id)
      toast.success('User deleted successfully!')
      deleteDialog.value = false
      userToDelete.value = null
      await usersComposable.list({ page: usersComposable.pagination.value.page, per_page: itemsPerPage.value })
    } catch (error: unknown) {
      console.error('User deletion error:', error)
      const errorMessage = error && typeof error === 'object' && 'detail' in error && typeof error.detail === 'string'
        ? error.detail
        : 'Failed to delete user.'
      toast.error(errorMessage)
    }
  }
}

const getRoleColor = (role: UserRole) => {
  switch (role) {
    case UserRole.ADMIN:
      return 'error'
    case UserRole.EDITOR:
      return 'warning'
    case UserRole.VIEWER:
      return 'primary'
    default:
      return 'grey'
  }
}

const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' }
  return new Date(dateString).toLocaleDateString(undefined, options)
}

// Initial load
onMounted(() => {
  usersComposable.list({ page: 1, per_page: itemsPerPage.value })
})

// Watch for changes in itemsPerPage and reload
watch(itemsPerPage, (newVal, oldVal) => {
  if (newVal !== oldVal) {
    loadItems({ page: 1, itemsPerPage: newVal, sortBy: [] })
  }
})
</script>

<style scoped>
/* Mobile responsive styles */
@media (max-width: 960px) {
  .d-flex.justify-end {
    justify-content: flex-start !important;
    margin-top: 8px;
  }

  .d-flex.align-end.justify-end {
    flex-direction: column !important;
    align-items: stretch !important;
  }

  .v-btn {
    width: 100%;
  }
}

@media (max-width: 600px) {
  .text-h4 {
    font-size: 1.5rem !important;
  }

  .v-dialog {
    margin: 0 !important;
  }
}
</style>
