<template>
  <div>
    <!-- Header -->
    <v-row class="mb-4">
      <v-col cols="12" md="7">
        <h1 class="text-h4 font-weight-bold">Assets</h1>
        <p class="text-subtitle-1">Manage uploaded media and documents</p>
      </v-col>
      <v-col cols="12" md="5" class="text-md-right">
        <v-btn color="primary" prepend-icon="mdi-upload" @click="openUploadDialog">
          Upload Asset
        </v-btn>
      </v-col>
    </v-row>

    <!-- Filters -->
    <v-card class="mb-4" elevation="1">
      <v-card-text>
        <v-row>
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
              label="Search"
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
      </v-card-text>
    </v-card>

    <!-- Assets Table -->
    <v-card elevation="2">
      <v-data-table
        :headers="headers"
        :items="assets"
        :loading="loading"
        :items-per-page="pagination.per_page"
        :page="pagination.page"
        hide-default-footer
      >
        <!-- Preview -->
<template #[`item.preview`]="{ item }">
  <div class="d-flex align-center">
    <v-avatar size="56" rounded>
      <template v-if="item.asset_type === 'image'">
        <v-img :src="resolveImageSrc(item.cdn_url)" alt="Asset preview" cover @error="handleImageError" />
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

        <!-- Actions -->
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
            <v-btn color="primary" prepend-icon="mdi-upload" @click="openUploadDialog">
              Upload Asset
            </v-btn>
          </v-container>
        </template>
      </v-data-table>

      <!-- Pagination -->
      <v-divider />
      <v-card-text class="pagination-controls">
        <div class="text-caption text-grey mb-2 mb-md-0">
          Showing {{ (pagination.page - 1) * pagination.per_page + 1 }}-
          {{ Math.min(pagination.page * pagination.per_page, pagination.total) }} of
          {{ pagination.total }} assets
        </div>
        <v-pagination
          v-model="pagination.page"
          :length="pagination.pages"
          :total-visible="$vuetify.display.mobile ? 3 : 7"
          @update:model-value="loadAssets"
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
          @update:model-value="handlePerPageChange"
        />
      </v-card-text>
    </v-card>

    <!-- Upload Dialog -->
    <AssetUploadDialog
      v-model="uploadDialogOpen"
      :loading="uploading"
      @upload="handleUpload"
    />

    <!-- Edit Dialog -->
    <AssetEditDialog
      v-model="editDialogOpen"
      :asset="selectedAsset"
      :loading="saving"
      :variants-loading="variantsLoading"
      @save="handleSave"
      @generate-variants="handleGenerateVariants"
    />

    <!-- Delete Confirmation -->
    <v-dialog v-model="deleteDialogOpen" max-width="480px">
      <v-card>
        <v-card-title class="text-h6">Delete Asset</v-card-title>
        <v-card-text>
          Are you sure you want to delete
          <strong>{{ assetToDelete?.original_filename || 'this asset' }}</strong>? This action cannot
          be undone.
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" color="grey" @click="deleteDialogOpen = false" :disabled="deleting">
            Cancel
          </v-btn>
          <v-btn color="error" variant="elevated" :loading="deleting" @click="handleDelete">
            Delete
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useToast } from 'vue-toastification'
import { useAssets } from '../composables/useAssets'
import type { Asset, AssetUpdate } from '../types/api'
import AssetUploadDialog from '../components/AssetUploadDialog.vue'
import AssetEditDialog from '../components/AssetEditDialog.vue'
import { useImageFallback } from '../utils/imageFallback'

const toast = useToast()
const { handleImageError, resolveImageSrc } = useImageFallback()
const assetsComposable = useAssets()

const assets = computed(() => assetsComposable.data.value || [])
const loading = computed(() => assetsComposable.loading.value)

const filters = reactive<{
  asset_type?: string
  search?: string
}>({})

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
  { title: 'Actions', key: 'actions', align: 'center' as const, sortable: false },
]

const assetTypeOptions = [
  { title: 'All Types', value: undefined },
  { title: 'Images', value: 'image' },
  { title: 'Videos', value: 'video' },
  { title: 'Documents', value: 'document' },
]

const uploadDialogOpen = ref(false)
const editDialogOpen = ref(false)
const deleteDialogOpen = ref(false)

const selectedAsset = ref<Asset | null>(null)
const assetToDelete = ref<Asset | null>(null)

const uploading = ref(false)
const saving = ref(false)
const variantsLoading = ref(false)
const deleting = ref(false)

const loadAssets = async () => {
  try {
    await assetsComposable.list({
      page: pagination.page,
      per_page: pagination.per_page,
      asset_type: filters.asset_type,
      q: filters.search,
    })

    pagination.page = assetsComposable.pagination.value.page
    pagination.per_page = assetsComposable.pagination.value.per_page
    pagination.total = assetsComposable.pagination.value.total
    pagination.pages = assetsComposable.pagination.value.pages
  } catch (error) {
    toast.error('Failed to load assets.')
    console.error('Load assets error:', error)
  }
}

const handlePerPageChange = () => {
  pagination.page = 1
  loadAssets()
}

const resetFilters = () => {
  filters.asset_type = undefined
  filters.search = ''
  pagination.page = 1
  loadAssets()
}

const openUploadDialog = () => {
  uploadDialogOpen.value = true
}

const handleUpload = async (file: File) => {
  uploading.value = true
  try {
    const result = await assetsComposable.upload(file)
    if (result) {
      toast.success('Asset uploaded successfully.')
      uploadDialogOpen.value = false
      await loadAssets()
    } else {
      toast.error(assetsComposable.error.value || 'Failed to upload asset.')
    }
  } catch (error) {
    toast.error('Failed to upload asset.')
    console.error('Upload asset error:', error)
  } finally {
    uploading.value = false
  }
}

const openEditDialog = (asset: Asset) => {
  selectedAsset.value = asset
  editDialogOpen.value = true
}

const handleSave = async (payload: AssetUpdate) => {
  if (!selectedAsset.value) return
  saving.value = true
  try {
    const result = await assetsComposable.update(selectedAsset.value.id, payload)
    if (result) {
      toast.success('Asset updated successfully.')
      editDialogOpen.value = false
      await loadAssets()
    } else {
      toast.error(assetsComposable.error.value || 'Failed to update asset.')
    }
  } catch (error) {
    toast.error('Failed to update asset.')
    console.error('Update asset error:', error)
  } finally {
    saving.value = false
  }
}

const handleGenerateVariants = async () => {
  if (!selectedAsset.value) return
  variantsLoading.value = true
  try {
    const result = await assetsComposable.generateVariants(selectedAsset.value.id)
    if (result) {
      toast.success('Variants generated successfully.')
      await loadAssets()
    } else {
      toast.error(assetsComposable.error.value || 'Failed to generate variants.')
    }
  } catch (error) {
    toast.error('Failed to generate variants.')
    console.error('Generate variants error:', error)
  } finally {
    variantsLoading.value = false
  }
}

const confirmDelete = (asset: Asset) => {
  assetToDelete.value = asset
  deleteDialogOpen.value = true
}

const handleDelete = async () => {
  if (!assetToDelete.value) return
  deleting.value = true
  try {
    const success = await assetsComposable.remove(assetToDelete.value.id)
    if (success) {
      toast.success('Asset deleted successfully.')
      deleteDialogOpen.value = false
      assetToDelete.value = null
      await loadAssets()
    } else {
      toast.error(assetsComposable.error.value || 'Failed to delete asset.')
    }
  } catch (error) {
    toast.error('Failed to delete asset.')
    console.error('Delete asset error:', error)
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

const formatFileSize = (size: number) => {
  const units = ['B', 'KB', 'MB', 'GB']
  let index = 0
  let currentSize = size

  while (currentSize >= 1024 && index < units.length - 1) {
    currentSize /= 1024
    index++
  }

  return `${currentSize.toFixed(1)} ${units[index]}`
}

onMounted(() => {
  loadAssets()
})
</script>

<style scoped>
.ml-3 {
  margin-left: 12px;
}

.gap-1 {
  gap: 4px;
}

.pagination-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

@media (max-width: 960px) {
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
