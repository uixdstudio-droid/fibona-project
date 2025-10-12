<template>
  <div>
    <!-- Page Header -->
    <v-row class="mb-4">
      <v-col cols="12" md="6">
        <h1 class="text-h4 font-weight-bold">Services</h1>
        <p class="text-subtitle-1">Manage your service offerings</p>
      </v-col>
      <v-col cols="12" md="6" class="text-md-right">
        <v-btn color="primary" prepend-icon="mdi-plus" @click="openCreateDialog">
          Create Service
        </v-btn>
      </v-col>
    </v-row>

    <!-- Filters -->
    <v-card class="mb-4" elevation="1">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="6">
            <v-select
              v-model="filters.status"
              label="Status"
              :items="statusFilterOptions"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-select
              v-model="filters.locale"
              label="Locale"
              :items="localeFilterOptions"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12" class="text-right">
            <v-btn variant="text" color="grey" @click="resetFilters">
              Reset Filters
            </v-btn>
            <v-btn color="primary" @click="loadServices">
              Apply Filters
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Data Table -->
    <v-card elevation="2">
      <v-data-table
        :headers="headers"
        :items="services"
        :loading="loading"
        :items-per-page="pagination.per_page"
        :page="pagination.page"
        hide-default-footer
      >
        <!-- Locale Column -->
        <template #[`item.locale`]="{ item }">
          <v-chip size="small" :color="item.locale === 'en' ? 'primary' : 'success'">
            {{ item.locale.toUpperCase() }}
          </v-chip>
        </template>

        <!-- Status Column -->
        <template #[`item.status`]="{ item }">
          <v-chip
            size="small"
            :color="
              item.status === 'published'
                ? 'success'
                : item.status === 'review'
                  ? 'warning'
                  : 'grey'
            "
          >
            {{ item.status.charAt(0).toUpperCase() + item.status.slice(1) }}
          </v-chip>
        </template>

        <!-- Created At Column -->
        <template #[`item.created_at`]="{ item }">
          {{ formatDate(item.created_at) }}
        </template>

        <!-- Actions Column -->
        <template #[`item.actions`]="{ item }">
          <v-btn icon="mdi-pencil" size="small" variant="text" @click="openEditDialog(item)" />
          <v-btn
            icon="mdi-delete"
            size="small"
            variant="text"
            color="error"
            @click="confirmDelete(item)"
          />
        </template>

        <!-- Loading State -->
        <template #loading>
          <v-skeleton-loader type="table-row@5" />
        </template>

        <!-- Empty State -->
        <template #no-data>
          <v-container class="text-center py-8">
            <v-icon size="64" color="grey-lighten-1" class="mb-4">mdi-briefcase-off</v-icon>
            <p class="text-h6 text-grey">No services found</p>
            <p class="text-body-2 text-grey mb-4">Create your first service to get started</p>
            <v-btn color="primary" prepend-icon="mdi-plus" @click="openCreateDialog">
              Create Service
            </v-btn>
          </v-container>
        </template>
      </v-data-table>

      <!-- Pagination -->
      <v-divider />
      <v-card-text class="pagination-controls">
        <div class="text-caption text-grey mb-2 mb-md-0">
          Showing {{ (pagination.page - 1) * pagination.per_page + 1 }} to
          {{ Math.min(pagination.page * pagination.per_page, pagination.total) }} of
          {{ pagination.total }} services
        </div>
        <v-pagination
          v-model="pagination.page"
          :length="pagination.pages"
          :total-visible="$vuetify.display.mobile ? 3 : 7"
          @update:model-value="loadServices"
          size="small"
          class="my-2"
        />
        <v-select
          v-model="pagination.per_page"
          :items="[10, 25, 50, 100]"
          label="Per page"
          variant="outlined"
          density="compact"
          hide-details
          style="max-width: 120px"
          @update:model-value="loadServices"
        />
      </v-card-text>
    </v-card>

    <!-- Service Form Dialog -->
    <ServiceForm
      v-model="dialogOpen"
      :service="selectedService"
      :mode="dialogMode"
      @submit="handleFormSubmit"
    />

    <!-- Delete Confirmation Dialog -->
    <v-dialog v-model="deleteDialogOpen" max-width="500px">
      <v-card>
        <v-card-title class="text-h5">Confirm Delete</v-card-title>
        <v-card-text>
          Are you sure you want to delete "<strong>{{ serviceToDelete?.title }}</strong>"? This
          action cannot be undone.
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn color="grey" variant="text" @click="deleteDialogOpen = false">Cancel</v-btn>
          <v-btn color="error" variant="elevated" @click="handleDelete" :loading="deleting">
            Delete
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { useServices } from '../composables/useServices'
import type { Service, ServiceCreate, ServiceUpdate, Locale, Status } from '../types/api'
import ServiceForm from '../components/ServiceForm.vue'

const toast = useToast()
const servicesComposable = useServices()

// Data
const services = ref<Service[]>([])
const loading = ref(false)
const deleting = ref(false)

// Pagination
const pagination = ref({
  page: 1,
  per_page: 10,
  total: 0,
  pages: 0,
})

// Filters
const filters = ref<{
  status?: Status
  locale?: Locale
}>({})

const statusFilterOptions = [
  { title: 'All Statuses', value: undefined },
  { title: 'Draft', value: 'draft' },
  { title: 'Review', value: 'review' },
  { title: 'Published', value: 'published' },
]

const localeFilterOptions = [
  { title: 'All Locales', value: undefined },
  { title: 'English', value: 'en' },
  { title: 'فارسی', value: 'fa' },
]

// Dialogs
const dialogOpen = ref(false)
const dialogMode = ref<'create' | 'edit'>('create')
const selectedService = ref<Service | null>(null)

const deleteDialogOpen = ref(false)
const serviceToDelete = ref<Service | null>(null)

// Table Headers
const headers = [
  { title: 'Title', key: 'title', align: 'start' as const },
  { title: 'Slug', key: 'slug', align: 'start' as const },
  { title: 'Locale', key: 'locale', align: 'center' as const },
  { title: 'Status', key: 'status', align: 'center' as const },
  { title: 'Created', key: 'created_at', align: 'start' as const },
  { title: 'Actions', key: 'actions', align: 'center' as const, sortable: false },
]

// Methods
const loadServices = async () => {
  loading.value = true
  try {
    await servicesComposable.list({
      page: pagination.value.page,
      per_page: pagination.value.per_page,
      status: filters.value.status,
      locale: filters.value.locale,
    })

    services.value = servicesComposable.data.value || []
    pagination.value = {
      page: servicesComposable.pagination.value.page,
      per_page: servicesComposable.pagination.value.per_page,
      total: servicesComposable.pagination.value.total,
      pages: servicesComposable.pagination.value.pages,
    }
  } catch (error) {
    toast.error('Failed to load services')
    console.error('Load services error:', error)
  } finally {
    loading.value = false
  }
}

const resetFilters = () => {
  filters.value = {}
  pagination.value.page = 1
  loadServices()
}

const openCreateDialog = () => {
  dialogMode.value = 'create'
  selectedService.value = null
  dialogOpen.value = true
}

const openEditDialog = (service: Service) => {
  dialogMode.value = 'edit'
  selectedService.value = service
  dialogOpen.value = true
}

const handleFormSubmit = async (data: ServiceCreate | ServiceUpdate) => {
  try {
    if (dialogMode.value === 'create') {
      const result = await servicesComposable.create(data as ServiceCreate)
      if (result) {
        toast.success('Service created successfully!')
        dialogOpen.value = false
        await loadServices()
      } else {
        toast.error(servicesComposable.error.value || 'Failed to create service')
      }
    } else if (dialogMode.value === 'edit' && selectedService.value) {
      const result = await servicesComposable.update(selectedService.value.id, data as ServiceUpdate)
      if (result) {
        toast.success('Service updated successfully!')
        dialogOpen.value = false
        await loadServices()
      } else {
        toast.error(servicesComposable.error.value || 'Failed to update service')
      }
    }
  } catch (error) {
    toast.error('An error occurred')
    console.error('Form submit error:', error)
  }
}

const confirmDelete = (service: Service) => {
  serviceToDelete.value = service
  deleteDialogOpen.value = true
}

const handleDelete = async () => {
  if (!serviceToDelete.value) return

  deleting.value = true
  try {
    const success = await servicesComposable.remove(serviceToDelete.value.id)
    if (success) {
      toast.success('Service deleted successfully!')
      deleteDialogOpen.value = false
      serviceToDelete.value = null
      await loadServices()
    } else {
      toast.error(servicesComposable.error.value || 'Failed to delete service')
    }
  } catch (error) {
    toast.error('An error occurred')
    console.error('Delete error:', error)
  } finally {
    deleting.value = false
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

// Lifecycle
onMounted(() => {
  loadServices()
})
</script>

<style scoped>
.text-md-right {
  text-align: right;
}

.pagination-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

@media (max-width: 960px) {
  .text-md-right {
    text-align: left;
  }

  .pagination-controls {
    flex-direction: column;
    align-items: stretch;
  }

  .pagination-controls > * {
    width: 100%;
    justify-content: center;
  }
}
</style>
