<template>
  <v-dialog v-model="dialogModel" max-width="1200px" persistent scrollable>
    <v-card>
      <v-card-title class="pa-4 bg-primary">
        <span class="text-h5 text-white">
          {{ multiple ? 'Select Assets' : 'Select Asset' }}
        </span>
        <v-spacer />
        <v-btn icon="mdi-close" variant="text" color="white" @click="close" />
      </v-card-title>

      <v-card-text class="pa-6" style="max-height: 70vh">
        <!-- Filters -->
        <v-row class="mb-4">
          <v-col cols="12" md="4">
            <v-select
              v-model="filters.asset_type"
              label="Asset Type"
              :items="assetTypeOptions"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="filters.search"
              label="Search by filename"
              prepend-inner-icon="mdi-magnify"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>
          <v-col cols="12" md="4" class="d-flex align-end justify-end">
            <v-btn variant="text" color="grey" class="mr-2" @click="resetFilters">
              Reset
            </v-btn>
            <v-btn color="primary" @click="loadAssets">
              Apply Filters
            </v-btn>
          </v-col>
        </v-row>

        <!-- Selected Assets Preview -->
        <div v-if="selectedAssets.length > 0" class="mb-4">
          <v-card variant="outlined" class="pa-3">
            <div class="d-flex align-center mb-2">
              <v-icon class="mr-2">mdi-check-circle</v-icon>
              <span class="text-subtitle-2">
                {{ selectedAssets.length }} asset{{ selectedAssets.length > 1 ? 's' : '' }} selected
              </span>
            </div>
            <div class="d-flex flex-wrap gap-2">
              <v-chip
                v-for="asset in selectedAssets"
                :key="asset.id"
                closable
                @click:close="removeAsset(asset.id)"
                class="ma-1"
              >
                <v-avatar size="24" class="mr-2">
                  <v-img
                    v-if="asset.asset_type === 'image'"
                    :src="asset.cdn_url || FALLBACK_IMAGE"
                    alt="Preview"
                    @error="handleImageError"
                  />
                  <v-icon v-else-if="asset.asset_type === 'video'" size="16">mdi-video</v-icon>
                  <v-icon v-else size="16">mdi-file-document</v-icon>
                </v-avatar>
                {{ asset.filename }}
              </v-chip>
            </div>
          </v-card>
        </div>

        <!-- Assets Table -->
        <v-data-table
          v-model="tableSelection"
          :headers="headers"
          :items="assets"
          :loading="loading"
          :items-per-page="pagination.per_page"
          :page="pagination.page"
          :show-select="multiple"
          :single-select="!multiple"
          hide-default-footer
          @update:model-value="handleSelectionChange"
        >
          <!-- Preview -->
          <template #[`item.preview`]="{ item }">
            <div class="d-flex align-center">
              <v-avatar size="56" rounded>
                <template v-if="item.asset_type === 'image'">
                  <v-img :src="item.cdn_url || FALLBACK_IMAGE" alt="Asset preview" cover @error="handleImageError" />
                </template>
                <template v-else-if="item.asset_type === 'video'">
                  <v-icon size="32" color="primary">mdi-video</v-icon>
                </template>
                <template v-else>
                  <v-icon size="32" color="primary">mdi-file-document</v-icon>
                </template>
              </v-avatar>
              <div class="ml-3">
                <div class="font-weight-medium text-truncate" style="max-width: 220px">
                  {{ item.filename }}
                </div>
                <div class="text-caption text-grey">
                  {{ formatFileSize(item.file_size) }}
                </div>
              </div>
            </div>
          </template>

          <!-- Type -->
          <template #[`item.asset_type`]="{ item }">
            <v-chip size="small" color="primary" variant="tonal" class="text-capitalize">
              {{ item.asset_type || 'unknown' }}
            </v-chip>
          </template>

          <!-- Tags -->
          <template #[`item.tags`]="{ item }">
            <div class="d-flex flex-wrap gap-1">
              <v-chip v-for="tag in item.tags" :key="tag" size="small" color="primary" variant="tonal">
                {{ tag }}
              </v-chip>
              <span v-if="item.tags.length === 0" class="text-caption text-grey">No tags</span>
            </div>
          </template>

          <!-- Created At -->
          <template #[`item.created_at`]="{ item }">
            {{ formatDate(item.created_at) }}
          </template>

          <!-- Single Select Action -->
          <template v-if="!multiple" #[`item.actions`]="{ item }">
            <v-btn
              color="primary"
              size="small"
              variant="text"
              @click="selectSingleAsset(item)"
            >
              Select
            </v-btn>
          </template>

          <!-- Loading -->
          <template #loading>
            <v-skeleton-loader type="table-row@5" />
          </template>

          <!-- Empty State -->
          <template #no-data>
            <v-container class="text-center py-8">
              <v-icon size="64" color="grey-lighten-1" class="mb-4">mdi-image-off</v-icon>
              <p class="text-h6 text-grey">No assets found</p>
              <p class="text-body-2 text-grey mb-4">Try adjusting filters or upload a new asset.</p>
            </v-container>
          </template>
        </v-data-table>

        <!-- Pagination -->
        <v-divider class="my-4" />
        <div class="d-flex justify-space-between align-center">
          <div class="text-caption text-grey">
            Showing {{ (pagination.page - 1) * pagination.per_page + 1 }}-
            {{ Math.min(pagination.page * pagination.per_page, pagination.total) }} of
            {{ pagination.total }} assets
          </div>
          <v-pagination
            v-model="pagination.page"
            :length="pagination.pages"
            :total-visible="5"
            @update:model-value="loadAssets"
          />
        </div>
      </v-card-text>

      <v-card-actions class="pa-4">
        <v-spacer />
        <v-btn variant="text" @click="close">Cancel</v-btn>
        <v-btn
          color="primary"
          :disabled="selectedAssets.length === 0"
          @click="confirmSelection"
        >
          {{ multiple ? `Select ${selectedAssets.length} Assets` : 'Select Asset' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useAssets } from '../composables/useAssets'
import type { Asset } from '../types/api'
import { useImageFallback } from '../utils/imageFallback'

interface Props {
  modelValue: boolean
  selectedIds: number[]
  multiple?: boolean
  assetType?: string
  maxSelections?: number
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'update:selectedIds', value: number[]): void
  (e: 'confirm', assets: Asset[]): void
}

const props = withDefaults(defineProps<Props>(), {
  multiple: false,
  maxSelections: 10,
})

const emit = defineEmits<Emits>()

const assetsComposable = useAssets()
const { FALLBACK_IMAGE, handleImageError } = useImageFallback()

// Local state
const tableSelection = ref<Asset[]>([])
const selectedAssets = ref<Asset[]>([])

const assets = computed(() => assetsComposable.data.value || [])
const loading = computed(() => assetsComposable.loading.value)

const dialogModel = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const filters = reactive<{
  asset_type?: string
  search?: string
}>({
  asset_type: props.assetType,
})

const pagination = reactive({
  page: 1,
  per_page: 10,
  total: 0,
  pages: 0,
})

const headers = [
  { title: 'Asset', key: 'preview', sortable: false, width: '320px' },
  { title: 'Type', key: 'asset_type', align: 'start' as const },
  { title: 'Tags', key: 'tags', sortable: false },
  { title: 'Created', key: 'created_at', align: 'start' as const },
  ...(props.multiple ? [] : [{ title: 'Actions', key: 'actions', align: 'center' as const, sortable: false }]),
]

const assetTypeOptions = [
  { title: 'All Types', value: undefined },
  { title: 'Images', value: 'image' },
  { title: 'Videos', value: 'video' },
  { title: 'Documents', value: 'document' },
]

// Load assets
const loadAssets = async () => {
  const params: Record<string, unknown> = {
    page: pagination.page,
    per_page: pagination.per_page,
  }

  if (filters.asset_type) {
    params.asset_type = filters.asset_type
  }

  if (filters.search) {
    params.search = filters.search
  }

  await assetsComposable.list(params)

  if (assetsComposable.pagination.value) {
    pagination.total = assetsComposable.pagination.value.total
    pagination.pages = assetsComposable.pagination.value.pages
  }
}

// Reset filters
const resetFilters = () => {
  filters.asset_type = props.assetType
  filters.search = ''
  pagination.page = 1
  loadAssets()
}

// Handle selection changes
const handleSelectionChange = (selection: Asset[]) => {
  if (props.multiple) {
    // For multiple selection, limit to maxSelections
    if (selection.length > props.maxSelections) {
      selection = selection.slice(0, props.maxSelections)
    }
    selectedAssets.value = selection
  } else {
    // For single selection, take the first item
    selectedAssets.value = selection.length > 0 ? [selection[0]] : []
  }
}

// Select single asset (for single selection mode)
const selectSingleAsset = (asset: Asset) => {
  selectedAssets.value = [asset]
  confirmSelection()
}

// Remove asset from selection
const removeAsset = (assetId: number) => {
  selectedAssets.value = selectedAssets.value.filter(asset => asset.id !== assetId)
  tableSelection.value = tableSelection.value.filter(asset => asset.id !== assetId)
}

// Confirm selection
const confirmSelection = () => {
  const selectedIds = selectedAssets.value.map(asset => asset.id)
  emit('update:selectedIds', selectedIds)
  emit('confirm', selectedAssets.value)
  close()
}

// Close dialog
const close = () => {
  emit('update:modelValue', false)
  // Reset state
  selectedAssets.value = []
  tableSelection.value = []
}

// Utility functions
const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

// Watch for dialog opening
watch(() => props.modelValue, (isOpen) => {
  if (isOpen) {
    loadAssets()
  }
})

// Watch for selectedIds changes from parent
watch(() => props.selectedIds, (newIds) => {
  if (newIds.length > 0) {
    // Find assets that match the selected IDs
    const matchingAssets = assets.value.filter(asset => newIds.includes(asset.id))
    selectedAssets.value = matchingAssets
    tableSelection.value = matchingAssets
  } else {
    selectedAssets.value = []
    tableSelection.value = []
  }
}, { immediate: true })
</script>
