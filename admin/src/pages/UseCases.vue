<template>
  <v-container fluid>
    <v-row align="center" class="mb-4">
      <v-col cols="12" md="6">
        <h1 class="text-h4 font-weight-bold">Use Cases</h1>
      </v-col>
      <v-col cols="12" md="6" class="d-flex justify-end">
        <v-btn color="primary" @click="openForm()">
          <v-icon start>mdi-plus</v-icon>
          Create Use Case
        </v-btn>
      </v-col>
    </v-row>

    <!-- Filters -->
    <v-card class="mb-4" elevation="1">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-select
              v-model="filters.status"
              label="Status"
              :items="statusFilterOptions"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>

          <v-col cols="12" md="4">
            <v-select
              v-model="filters.locale"
              label="Locale"
              :items="localeFilterOptions"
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

    <!-- Use Cases Table -->
    <v-card elevation="2">
      <v-data-table-server
        v-model:items-per-page="itemsPerPage"
        :headers="headers"
        :items="useCasesComposable.data.value || []"
        :items-length="useCasesComposable.pagination.value.total"
        :loading="useCasesComposable.loading.value"
        item-value="id"
        @update:options="loadItems"
        class="elevation-1"
        no-data-text="No use cases found."
      >
        <template #loading>
          <v-skeleton-loader type="table-row@5" />
        </template>

        <!-- Thumbnail -->
        <template #[`item.thumbnail`]="{ item }">
          <v-avatar size="56" rounded>
            <v-img
              v-if="item.thumbnail_url"
              :src="resolveImageSrc(item.thumbnail_url)"
              alt="Gallery thumbnail"
              cover
              @error="handleImageError"
            />
            <v-icon v-else color="grey-lighten-1">mdi-image-off</v-icon>
          </v-avatar>
        </template>

        <!-- Status -->
        <template #[`item.status`]="{ item }">
          <v-chip :color="getStatusColor(item.status)" size="small" label>
            {{ item.status }}
          </v-chip>
        </template>

        <!-- Locale -->
        <template #[`item.locale`]="{ item }">
          <v-chip size="small" label>
            {{ item.locale.toUpperCase() }}
          </v-chip>
        </template>

        <!-- Created At -->
        <template #[`item.created_at`]="{ item }">
          {{ formatDate(item.created_at) }}
        </template>

        <!-- Actions -->
        <template #[`item.actions`]="{ item }">
          <v-btn icon flat size="small" @click="openForm(item)">
            <v-icon>mdi-pencil</v-icon>
          </v-btn>
          <v-btn icon flat size="small" @click="confirmDelete(item)">
            <v-icon>mdi-delete</v-icon>
          </v-btn>
        </template>

        <!-- Empty State -->
        <template #no-data>
          <v-sheet class="pa-4 text-center">
            <v-icon size="64" color="grey-lighten-1">mdi-briefcase-off</v-icon>
            <p class="text-h6 mt-2">No use cases found.</p>
            <p class="text-body-2 text-grey">
              It looks like you haven't created any use cases yet.
            </p>
            <v-btn color="primary" class="mt-4" @click="openForm()">
              Create Your First Use Case
            </v-btn>
          </v-sheet>
        </template>
      </v-data-table-server>
    </v-card>

    <!-- Use Case Form Dialog -->
    <v-dialog v-model="formDialog" max-width="900px" persistent scrollable>
      <UseCaseForm
        :use-case="selectedUseCase"
        :is-edit-mode="!!selectedUseCase"
        @submit="handleFormSubmit"
        @cancel="closeForm"
        ref="useCaseFormRef"
      />
    </v-dialog>

    <!-- Delete Confirmation Dialog -->
    <v-dialog v-model="deleteDialog" max-width="500px">
      <v-card>
        <v-card-title class="text-h5">Confirm Deletion</v-card-title>
        <v-card-text>
          Are you sure you want to delete the use case "{{ useCaseToDelete?.title }}"? This action cannot be
          undone.
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn color="blue-darken-1" variant="text" @click="deleteDialog = false">Cancel</v-btn>
          <v-btn color="red-darken-1" variant="text" @click="deleteUseCase">Delete</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted } from 'vue'
import { useUseCases } from '../composables/useUseCases'
import type { UseCase, UseCaseCreate, UseCaseUpdate } from '../types/api'
import { Locale, Status } from '../types/api'
import UseCaseForm from '../components/UseCaseForm.vue'
import { useToast } from 'vue-toastification'
import { useImageFallback } from '../utils/imageFallback'

const useCasesComposable = useUseCases()
const toast = useToast()
const { handleImageError, resolveImageSrc } = useImageFallback()

const formDialog = ref(false)
const deleteDialog = ref(false)
const selectedUseCase = ref<UseCase | null>(null)
const useCaseToDelete = ref<UseCase | null>(null)
const useCaseFormRef = ref<InstanceType<typeof UseCaseForm> | null>(null)

const itemsPerPage = ref(10)
const headers = [
  { title: 'Thumbnail', key: 'thumbnail', sortable: false, width: '80px' },
  { title: 'Title', key: 'title', sortable: true },
  { title: 'Project', key: 'project', sortable: true },
  { title: 'Category', key: 'category', sortable: true },
  { title: 'Locale', key: 'locale', sortable: true },
  { title: 'Status', key: 'status', sortable: true },
  { title: 'Created Date', key: 'created_at', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false },
]

// Filters
const filters = reactive<{
  status?: Status
  locale?: Locale
}>({})

const statusFilterOptions = [
  { title: 'All Statuses', value: undefined },
  ...Object.values(Status).map(s => ({ title: s, value: s }))
]

const localeFilterOptions = [
  { title: 'All Locales', value: undefined },
  ...Object.values(Locale).map(l => ({ title: l.toUpperCase(), value: l }))
]

const loadItems = async ({ page, itemsPerPage, sortBy }: { page: number; itemsPerPage: number; sortBy: Array<{ key: string; order: string }> }) => {
  const params = {
    page,
    per_page: itemsPerPage,
    status: filters.status || undefined,
    locale: filters.locale || undefined,
    sort: sortBy.length ? sortBy[0].key : undefined,
    order: sortBy.length ? (sortBy[0].order === 'desc' ? 'desc' : 'asc') : undefined,
  }
  await useCasesComposable.list(params)
}

const applyFilters = () => {
  loadItems({ page: 1, itemsPerPage: itemsPerPage.value, sortBy: [] })
}

const resetFilters = () => {
  filters.status = undefined
  filters.locale = undefined
  applyFilters()
}

const openForm = (useCase: UseCase | null = null) => {
  selectedUseCase.value = useCase
  formDialog.value = true
}

const closeForm = () => {
  formDialog.value = false
  selectedUseCase.value = null
  if (useCaseFormRef.value) {
    useCaseFormRef.value.resetForm()
  }
}

const handleFormSubmit = async (payload: UseCaseCreate | UseCaseUpdate) => {
  try {
    if (selectedUseCase.value) {
      // Update existing use case
      await useCasesComposable.update(selectedUseCase.value.id, payload as UseCaseUpdate)
      toast.success('Use case updated successfully!')
    } else {
      // Create new use case
      await useCasesComposable.create(payload as UseCaseCreate)
      toast.success('Use case created successfully!')
    }
    closeForm()
    await useCasesComposable.list({ page: useCasesComposable.pagination.value.page, per_page: itemsPerPage.value })
  } catch (error: unknown) {
    console.error('Use case form submission error:', error)
    const errorMessage = error && typeof error === 'object' && 'detail' in error && typeof error.detail === 'string'
      ? error.detail
      : 'Failed to save use case.'
    toast.error(errorMessage)
  } finally {
    if (useCaseFormRef.value) {
      useCaseFormRef.value.resetSubmitting()
    }
  }
}

const confirmDelete = (useCase: UseCase) => {
  useCaseToDelete.value = useCase
  deleteDialog.value = true
}

const deleteUseCase = async () => {
  if (useCaseToDelete.value) {
    try {
      await useCasesComposable.remove(useCaseToDelete.value.id)
      toast.success('Use case deleted successfully!')
      deleteDialog.value = false
      useCaseToDelete.value = null
      await useCasesComposable.list({ page: useCasesComposable.pagination.value.page, per_page: itemsPerPage.value })
    } catch (error: unknown) {
      console.error('Use case deletion error:', error)
      const errorMessage = error && typeof error === 'object' && 'detail' in error && typeof error.detail === 'string'
        ? error.detail
        : 'Failed to delete use case.'
      toast.error(errorMessage)
    }
  }
}

const getStatusColor = (status: Status) => {
  switch (status) {
    case Status.DRAFT:
      return 'grey'
    case Status.REVIEW:
      return 'warning'
    case Status.PUBLISHED:
      return 'success'
    default:
      return 'primary'
  }
}

const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' }
  return new Date(dateString).toLocaleDateString(undefined, options)
}

// Initial load
onMounted(() => {
  useCasesComposable.list({ page: 1, per_page: itemsPerPage.value })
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
