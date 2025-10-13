<template>
  <v-dialog v-model="dialogModel" max-width="900px" persistent scrollable>
    <v-card>
      <v-card-title class="pa-4 bg-primary">
        <span class="text-h5 text-white">{{ isEditMode ? 'Edit Service' : 'Create Service' }}</span>
      </v-card-title>

      <v-card-text class="pa-6" style="max-height: 70vh">
        <v-form ref="formRef" @submit.prevent="handleSubmit">
          <v-row>
            <!-- Basic Fields -->
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.slug"
                label="Slug *"
                placeholder="my-service-slug"
                :error-messages="errors.slug"
                :rules="[createSlugValidationRule('service')]"
                variant="outlined"
                density="comfortable"
              />
              <SlugHelper
                context="service"
                :title="form.title"
                @use-example="form.slug = $event"
                @generate-slug="form.slug = $event"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-select
                v-model="form.locale"
                label="Locale *"
                :items="localeOptions"
                :error-messages="errors.locale"
                variant="outlined"
                density="comfortable"
              />
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="form.title"
                label="Title *"
                :error-messages="errors.title"
                variant="outlined"
                density="comfortable"
              />
            </v-col>

            <v-col cols="12">
              <v-textarea
                v-model="form.summary"
                label="Summary *"
                :error-messages="errors.summary"
                variant="outlined"
                density="comfortable"
                rows="3"
                counter="500"
              />
            </v-col>

            <v-col cols="12">
              <label class="text-subtitle-2 mb-2 d-block">Content *</label>
              <RichTextEditor
                v-model="form.body_rich"
                placeholder="Enter service content..."
                :toolbar="['bold', 'italic', 'heading', 'bulletList', 'orderedList', 'link', 'image', 'undo', 'redo']"
              />
              <span v-if="errors.body_rich" class="text-error text-caption">{{ errors.body_rich }}</span>
            </v-col>

            <v-col cols="12" md="6">
              <label class="text-subtitle-2 mb-2 d-block">Hero Asset</label>

              <!-- Asset Picker Button -->
              <v-btn
                color="primary"
                variant="outlined"
                prepend-icon="mdi-image"
                @click="openAssetPicker"
                class="mb-2"
              >
                {{ selectedHeroAsset ? 'Change Hero Asset' : 'Select Hero Asset' }}
              </v-btn>

              <!-- Selected Asset Preview -->
              <div v-if="selectedHeroAsset || loadingAsset" class="mt-3">
                <v-card variant="outlined" class="pa-3">
                  <div class="d-flex align-center">
                    <v-avatar size="64" rounded>
                      <v-skeleton-loader v-if="loadingAsset" type="image" />
                      <v-img
                        v-else-if="selectedHeroAsset?.asset_type === 'image'"
                        :src="resolveImageSrc(selectedHeroAsset.cdn_url)"
                        alt="Hero asset preview"
                        cover
                        @error="handleImageError"
                      />
                      <v-icon v-else size="32" color="primary">mdi-file-document</v-icon>
                    </v-avatar>
                    <div class="ml-3 flex-grow-1">
                      <v-skeleton-loader v-if="loadingAsset" type="text" width="120" />
                      <div v-else class="font-weight-medium">{{ selectedHeroAsset?.filename }}</div>
                      <v-skeleton-loader v-if="loadingAsset" type="text" width="80" />
                      <div v-else class="text-caption text-grey">{{ formatFileSize(selectedHeroAsset?.file_size || 0) }}</div>
                    </div>
                    <v-btn
                      v-if="!loadingAsset"
                      icon="mdi-close"
                      size="small"
                      variant="text"
                      color="error"
                      @click="clearHeroAsset"
                    />
                  </div>
                </v-card>
              </div>

              <!-- Manual ID Input (Fallback) -->
              <v-text-field
                v-model.number="form.hero_asset_id"
                label="Or enter Asset ID manually"
                type="number"
                :error-messages="errors.hero_asset_id"
                variant="outlined"
                density="comfortable"
                hint="Optional: ID of the hero image"
                persistent-hint
                class="mt-2"
              />
            </v-col>

            <!-- Edit Mode Only: Status & Publish Date -->
            <template v-if="isEditMode">
              <v-col cols="12" md="6">
                <v-select
                  v-model="form.status"
                  label="Status"
                  :items="statusOptions"
                  :error-messages="errors.status"
                  variant="outlined"
                  density="comfortable"
                />
              </v-col>

              <v-col cols="12" md="6">
                <v-text-field
                  v-model="form.publish_at"
                  label="Publish At"
                  type="datetime-local"
                  :error-messages="errors.publish_at"
                  variant="outlined"
                  density="comfortable"
                  hint="Optional: Schedule publish date"
                  persistent-hint
                />
              </v-col>
            </template>

            <!-- SEO Section -->
            <v-col cols="12">
              <v-expansion-panels variant="accordion">
                <v-expansion-panel>
                  <v-expansion-panel-title>
                    <v-icon start>mdi-magnify</v-icon>
                    SEO Settings (Optional)
                  </v-expansion-panel-title>
                  <v-expansion-panel-text>
                    <v-row>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="form.seo.title"
                          label="SEO Title"
                          :error-messages="errors['seo.title']"
                          variant="outlined"
                          density="comfortable"
                          counter="60"
                        />
                      </v-col>

                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="form.seo.canonical"
                          label="Canonical URL"
                          :error-messages="errors['seo.canonical']"
                          variant="outlined"
                          density="comfortable"
                        />
                      </v-col>

                      <v-col cols="12">
                        <v-textarea
                          v-model="form.seo.description"
                          label="SEO Description"
                          :error-messages="errors['seo.description']"
                          variant="outlined"
                          density="comfortable"
                          rows="2"
                          counter="160"
                        />
                      </v-col>

                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="form.seo.og_title"
                          label="OG Title"
                          :error-messages="errors['seo.og_title']"
                          variant="outlined"
                          density="comfortable"
                          counter="60"
                        />
                      </v-col>

                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="form.seo.og_image"
                          label="OG Image URL"
                          :error-messages="errors['seo.og_image']"
                          variant="outlined"
                          density="comfortable"
                        />
                      </v-col>

                      <v-col cols="12">
                        <v-textarea
                          v-model="form.seo.og_description"
                          label="OG Description"
                          :error-messages="errors['seo.og_description']"
                          variant="outlined"
                          density="comfortable"
                          rows="2"
                          counter="160"
                        />
                      </v-col>
                    </v-row>
                  </v-expansion-panel-text>
                </v-expansion-panel>
              </v-expansion-panels>
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>

      <v-divider />

      <v-card-actions class="pa-4">
        <v-spacer />
        <v-btn color="grey" variant="text" @click="handleCancel" :disabled="submitting">
          Cancel
        </v-btn>
        <v-btn color="primary" variant="elevated" @click="handleSubmit" :loading="submitting">
          {{ isEditMode ? 'Update' : 'Create' }}
        </v-btn>
      </v-card-actions>
    </v-card>

    <!-- Asset Picker Dialog -->
    <AssetPickerDialog
      v-model="assetPickerOpen"
      :selected-ids="selectedAssetIds"
      :multiple="false"
      asset-type="image"
      @confirm="handleAssetSelection"
    />
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useToast } from 'vue-toastification'
import type { Service, ServiceCreate, ServiceUpdate, Locale, Status, Asset } from '../types/api'
import { serviceCreateSchema, serviceUpdateSchema } from '../validation/schemas'
import RichTextEditor from './RichTextEditor.vue'
import AssetPickerDialog from './AssetPickerDialog.vue'
import axios from '../lib/axios'
import { useImageFallback } from '../utils/imageFallback'
import { createSlugValidationRule } from '../utils/slugValidation'
import SlugHelper from './SlugHelper.vue'

const props = defineProps<{
  modelValue: boolean
  service?: Service | null
  mode: 'create' | 'edit'
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', data: ServiceCreate | ServiceUpdate): void
}>()

const toast = useToast()
const { handleImageError, resolveImageSrc } = useImageFallback()

const dialogModel = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const isEditMode = computed(() => props.mode === 'edit')

const formRef = ref()
const submitting = ref(false)

const localeOptions = [
  { title: 'English', value: 'en' },
  { title: 'فارسی', value: 'fa' },
]

const statusOptions = [
  { title: 'Draft', value: 'draft' },
  { title: 'Review', value: 'review' },
  { title: 'Published', value: 'published' },
]

interface FormData {
  slug: string
  locale: Locale
  title: string
  summary: string
  body_rich: string
  hero_asset_id: number | null
  status?: Status
  publish_at?: string | null
  seo: {
    title?: string
    description?: string
    canonical?: string
    og_title?: string
    og_description?: string
    og_image?: string
  }
}

const defaultForm: FormData = {
  slug: '',
  locale: 'en' as Locale,
  title: '',
  summary: '',
  body_rich: '',
  hero_asset_id: null,
  seo: {},
}

const form = ref<FormData>({ ...defaultForm })
const errors = ref<Record<string, string>>({})

// Asset picker state
const assetPickerOpen = ref(false)
const selectedHeroAsset = ref<Asset | null>(null)
const selectedAssetIds = computed(() => selectedHeroAsset.value ? [selectedHeroAsset.value.id] : [])
const loadingAsset = ref(false)

// Watch for service prop changes to populate form in edit mode
watch(
  () => props.service,
  (service) => {
    if (service && isEditMode.value) {
      form.value = {
        slug: service.slug,
        locale: service.locale,
        title: service.title,
        summary: service.summary,
        body_rich: service.body_rich,
        hero_asset_id: service.hero_asset_id ?? null,
        status: service.status,
        publish_at: service.publish_at ?? null,
        seo: service.seo || {},
      }

      // Set selected hero asset if it exists
      if (service.hero_asset_id) {
        // Fetch real asset details
        fetchAssetDetails(service.hero_asset_id).then(asset => {
          if (asset) {
            selectedHeroAsset.value = asset
          } else {
            // Fallback to placeholder if fetch fails
            selectedHeroAsset.value = {
              id: service.hero_asset_id,
              filename: `Asset ${service.hero_asset_id}`,
              original_filename: `asset-${service.hero_asset_id}`,
              asset_type: 'image',
              file_size: 0,
              mime_type: 'image/jpeg',
              cdn_url: '',
              tags: [],
              variants: {},
              checksum: '',
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            } as Asset
          }
        })
      } else {
        selectedHeroAsset.value = null
      }
    } else {
      form.value = { ...defaultForm }
      selectedHeroAsset.value = null
    }
    errors.value = {}
  },
  { immediate: true }
)

const handleSubmit = async () => {
  errors.value = {}

  try {
    // Validate
    const schema = isEditMode.value ? serviceUpdateSchema : serviceCreateSchema
    await schema.validate(form.value, { abortEarly: false })

    submitting.value = true

    const sanitizeSeo = (seo: FormData['seo']) => {
      const entries = Object.entries(seo || {}).filter(([, value]) => {
        if (value === undefined || value === null) return false
        if (typeof value === 'string' && value.trim() === '') return false
        return true
      })
      return Object.fromEntries(entries)
    }

    // Prepare payload
    const payload: ServiceCreate | ServiceUpdate = {
      slug: form.value.slug.trim(),
      locale: form.value.locale,
      title: form.value.title.trim(),
      summary: form.value.summary.trim(),
      body_rich: form.value.body_rich,
      hero_asset_id: form.value.hero_asset_id ?? undefined,
      seo: sanitizeSeo(form.value.seo),
    }

    // Add edit-only fields
    if (isEditMode.value) {
      ;(payload as ServiceUpdate).status = form.value.status
      ;(payload as ServiceUpdate).publish_at = form.value.publish_at ?? undefined
    }

    // Emit to parent
    emit('submit', payload)
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'inner' in err) {
      const validationErrors = err as { inner: Array<{ path: string; message: string }> }
      validationErrors.inner.forEach((error) => {
        errors.value[error.path] = error.message
      })
      toast.error('Please fix validation errors')
    } else {
      toast.error('Validation failed')
    }
  } finally {
    submitting.value = false
  }
}

const handleCancel = () => {
  form.value = { ...defaultForm }
  errors.value = {}
  selectedHeroAsset.value = null
  emit('update:modelValue', false)
}

// Asset picker methods
const openAssetPicker = () => {
  assetPickerOpen.value = true
}

const handleAssetSelection = (assets: Asset[]) => {
  if (assets.length > 0) {
    selectedHeroAsset.value = assets[0]
    form.value.hero_asset_id = assets[0].id
  }
}

const clearHeroAsset = () => {
  selectedHeroAsset.value = null
  form.value.hero_asset_id = null
}

// Fetch asset details by ID
const fetchAssetDetails = async (assetId: number): Promise<Asset | null> => {
  loadingAsset.value = true
  try {
    const response = await axios.get<Asset>(`/api/v1/admin/assets/${assetId}`)
    return response.data
  } catch (error) {
    console.error('Failed to fetch asset details:', error)
    return null
  } finally {
    loadingAsset.value = false
  }
}

// Utility function for file size formatting
const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

// Expose method for parent to reset submitting state
const resetSubmitting = () => {
  submitting.value = false
}

defineExpose({ resetSubmitting })
</script>

<style scoped>
.text-error {
  color: rgb(var(--v-theme-error));
}
</style>
