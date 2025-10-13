<template>
  <v-card :loading="submitting">
    <v-card-title class="d-flex justify-space-between align-center">
      <span class="text-h5">{{ isEditMode ? 'Edit Use Case' : 'Create Use Case' }}</span>
      <v-btn icon flat @click="emit('cancel')" :disabled="submitting">
        <v-icon>mdi-close</v-icon>
      </v-btn>
    </v-card-title>
    <v-card-text>
      <v-form ref="formRef" @submit.prevent="submitForm">
        <v-row>
          <!-- Project & Event -->
          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.project"
              label="Project Name"
              :rules="[v => !!v || 'Project is required']"
              required
              variant="outlined"
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.event"
              label="Event"
              :rules="[v => !!v || 'Event is required']"
              required
              variant="outlined"
              density="comfortable"
            />
          </v-col>

          <!-- Title & Slug -->
          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.title"
              label="Title"
              :rules="[v => !!v || 'Title is required']"
              required
              variant="outlined"
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.slug"
              label="Slug *"
              placeholder="my-use-case-slug"
              :rules="[
                createSlugValidationRule('usecase')
              ]"
              required
              variant="outlined"
              density="comfortable"
            />
            <SlugHelper
              context="usecase"
              :title="form.title"
              @use-example="form.slug = $event"
              @generate-slug="form.slug = $event"
            />
          </v-col>

          <!-- Locale & Category -->
          <v-col cols="12" md="6">
            <v-select
              v-model="form.locale"
              :items="localeOptions"
              label="Locale"
              :rules="[v => !!v || 'Locale is required']"
              required
              variant="outlined"
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.category"
              label="Category"
              :rules="[v => !!v || 'Category is required']"
              required
              variant="outlined"
              density="comfortable"
            />
          </v-col>

          <!-- Summary -->
          <v-col cols="12">
            <v-textarea
              v-model="form.summary"
              label="Summary"
              :rules="[v => !!v || 'Summary is required']"
              required
              rows="3"
              variant="outlined"
              density="comfortable"
            />
          </v-col>

          <!-- Metrics -->
          <v-col cols="12">
            <v-combobox
              v-model="form.metrics"
              label="Metrics"
              hint="Press Enter to add metrics (e.g., '50% increase', '1M users')"
              persistent-hint
              chips
              multiple
              variant="outlined"
              density="comfortable"
              clearable
            >
              <template #chip="{ item, props: chipProps }">
                <v-chip v-bind="chipProps" closable>
                  {{ item.title }}
                </v-chip>
              </template>
            </v-combobox>
          </v-col>

          <!-- Body Content -->
          <v-col cols="12">
            <p class="text-subtitle-2 mb-2">Content *</p>
            <RichTextEditor
              v-model="form.body_rich"
              placeholder="Enter use case content..."
              :toolbar="['bold', 'italic', 'heading', 'bulletList', 'orderedList', 'link', 'image', 'undo', 'redo']"
            />
            <p v-if="formErrors.body_rich" class="text-error text-caption mt-1">{{ formErrors.body_rich }}</p>
          </v-col>

          <!-- Gallery -->
          <v-col cols="12">
            <label class="text-subtitle-2 mb-2 d-block">Gallery Assets</label>

            <!-- Asset Picker Button -->
            <v-btn
              color="primary"
              variant="outlined"
              prepend-icon="mdi-image-multiple"
              @click="openGalleryPicker"
              class="mb-3"
            >
              {{ selectedGalleryAssets.length > 0 ? 'Manage Gallery' : 'Select Gallery Assets' }}
            </v-btn>

            <!-- Selected Gallery Assets Preview -->
            <div v-if="selectedGalleryAssets.length > 0 || loadingGalleryAssets" class="mt-3">
              <v-card variant="outlined" class="pa-3">
                <div class="d-flex align-center justify-space-between mb-3">
                  <span class="text-subtitle-2">
                    <v-skeleton-loader v-if="loadingGalleryAssets" type="text" width="120" />
                    <span v-else>{{ selectedGalleryAssets.length }} asset{{ selectedGalleryAssets.length > 1 ? 's' : '' }} selected</span>
                  </span>
                  <v-btn
                    v-if="!loadingGalleryAssets"
                    color="error"
                    variant="text"
                    size="small"
                    @click="clearGalleryAssets"
                  >
                    Clear All
                  </v-btn>
                </div>

                <div class="d-flex flex-wrap gap-2">
                  <!-- Loading skeleton for gallery assets -->
                  <template v-if="loadingGalleryAssets">
                    <v-card
                      v-for="n in 3"
                      :key="`loading-${n}`"
                    variant="outlined"
                    class="pa-2"
                    style="width: 120px"
                  >
                      <div class="d-flex flex-column align-center">
                        <v-skeleton-loader type="image" width="80" height="80" />
                        <v-skeleton-loader type="text" width="100" class="mt-1" />
                      </div>
                    </v-card>
                  </template>

                  <!-- Actual gallery assets -->
                  <v-card
                    v-else
                    v-for="asset in selectedGalleryAssets"
                    :key="asset.id"
                    variant="outlined"
                    class="pa-2"
                    style="width: 120px"
                  >
                    <div class="d-flex flex-column align-center">
                      <v-avatar size="80" rounded>
                        <v-img
                          v-if="asset.asset_type === 'image'"
                          :src="resolveImageSrc(asset.cdn_url)"
                          alt="Gallery asset preview"
                          cover
                          @error="handleImageError"
                        />
                        <v-icon v-else size="40" color="primary">mdi-file-document</v-icon>
                      </v-avatar>
                      <div class="text-caption text-center mt-1" style="max-width: 100px; overflow: hidden; text-overflow: ellipsis;">
                        {{ asset.filename }}
                      </div>
                      <v-btn
                        icon="mdi-close"
                        size="x-small"
                        variant="text"
                        color="error"
                        @click="removeGalleryAsset(asset.id)"
                        class="mt-1"
                      />
                    </div>
                  </v-card>
                </div>
              </v-card>
            </div>

            <!-- Manual ID Input (Fallback) -->
            <v-combobox
              v-model="galleryItems"
              label="Or enter Asset IDs manually"
              hint="Enter asset IDs and press Enter. Example: 1, 2, 3"
              persistent-hint
              chips
              multiple
              variant="outlined"
              density="comfortable"
              clearable
              @update:model-value="updateGallery"
              class="mt-3"
            >
              <template #chip="{ item, props: chipProps }">
                <v-chip v-bind="chipProps" closable>
                  Asset ID: {{ item.title }}
                </v-chip>
              </template>
            </v-combobox>
          </v-col>

          <!-- Status & Publish Date (Edit mode only) -->
          <v-col cols="12" md="6" v-if="isEditMode">
            <v-select
              v-model="form.status"
              :items="statusOptions"
              label="Status"
              :rules="[v => !!v || 'Status is required']"
              required
              variant="outlined"
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" md="6" v-if="isEditMode">
            <v-text-field
              v-model="form.publish_at"
              label="Publish Date (YYYY-MM-DD HH:MM:SS)"
              type="datetime-local"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>

          <!-- SEO Settings -->
          <v-col cols="12">
            <v-expansion-panels variant="accordion" class="mt-4">
              <v-expansion-panel title="SEO Settings">
                <v-expansion-panel-text>
                  <v-text-field
                    v-model="form.seo.title"
                    label="SEO Title"
                    counter="60"
                    maxlength="60"
                    :error-messages="formErrors['seo.title']"
                    variant="outlined"
                    density="comfortable"
                  />
                  <v-textarea
                    v-model="form.seo.description"
                    label="SEO Description"
                    counter="160"
                    maxlength="160"
                    :error-messages="formErrors['seo.description']"
                    rows="2"
                    variant="outlined"
                    density="comfortable"
                  />
                  <v-text-field
                    v-model="form.seo.canonical"
                    label="Canonical URL"
                    :error-messages="formErrors['seo.canonical']"
                    variant="outlined"
                    density="comfortable"
                  />
                  <v-text-field
                    v-model="form.seo.og_title"
                    label="Open Graph Title"
                    counter="60"
                    maxlength="60"
                    :error-messages="formErrors['seo.og_title']"
                    variant="outlined"
                    density="comfortable"
                  />
                  <v-textarea
                    v-model="form.seo.og_description"
                    label="Open Graph Description"
                    counter="160"
                    maxlength="160"
                    :error-messages="formErrors['seo.og_description']"
                    rows="2"
                    variant="outlined"
                    density="comfortable"
                  />
                  <v-text-field
                    v-model="form.seo.og_image"
                    label="Open Graph Image URL"
                    :error-messages="formErrors['seo.og_image']"
                    variant="outlined"
                    density="comfortable"
                  />
                </v-expansion-panel-text>
              </v-expansion-panel>
            </v-expansion-panels>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
    <v-card-actions>
      <v-spacer />
      <v-btn color="blue-darken-1" variant="text" @click="emit('cancel')" :disabled="submitting">Cancel</v-btn>
      <v-btn color="primary" variant="elevated" @click="submitForm" :loading="submitting">Save Use Case</v-btn>
    </v-card-actions>
  </v-card>

  <!-- Asset Picker Dialog -->
  <AssetPickerDialog
    v-model="galleryPickerOpen"
    :selected-ids="selectedGalleryAssetIds"
    :multiple="true"
    :max-selections="10"
    @confirm="handleGallerySelection"
  />
</template>

<script setup lang="ts">
import { ref, reactive, watch, computed } from 'vue'
import type { UseCase, UseCaseCreate, UseCaseUpdate, SEO, Asset } from '../types/api'
import { Locale, Status } from '../types/api'
import { useCaseCreateSchema, useCaseUpdateSchema } from '../validation/schemas'
import RichTextEditor from './RichTextEditor.vue'
import AssetPickerDialog from './AssetPickerDialog.vue'
import * as yup from 'yup'
import axios from '../lib/axios'
import { useImageFallback } from '../utils/imageFallback'
import { createSlugValidationRule } from '../utils/slugValidation'
import SlugHelper from './SlugHelper.vue'

interface Props {
  useCase: UseCase | null
  isEditMode: boolean
}

const props = defineProps<Props>()
const emit = defineEmits(['submit', 'cancel'])

const formRef = ref<HTMLFormElement | null>(null)
const submitting = ref(false)
const formErrors = reactive<Record<string, string | undefined>>({})
const galleryItems = ref<{ title: string }[]>([])
const { handleImageError, resolveImageSrc } = useImageFallback()

// Gallery asset picker state
const galleryPickerOpen = ref(false)
const selectedGalleryAssets = ref<Asset[]>([])
const selectedGalleryAssetIds = computed(() => selectedGalleryAssets.value.map(asset => asset.id))
const loadingGalleryAssets = ref(false)
let latestFetchId = 0

const defaultForm: UseCaseCreate & { status?: Status; publish_at?: string; seo: SEO } = {
  project: '',
  event: '',
  slug: '',
  locale: Locale.EN,
  title: '',
  summary: '',
  category: '',
  metrics: undefined,
  body_rich: '',
  gallery: undefined,
  seo: {
    title: undefined,
    description: undefined,
    canonical: undefined,
    og_title: undefined,
    og_description: undefined,
    og_image: undefined,
  },
  status: Status.DRAFT,
  publish_at: undefined,
}

const form = ref<UseCaseCreate & { status?: Status; publish_at?: string; seo: SEO }>(
  JSON.parse(JSON.stringify(defaultForm))
)

const localeOptions = Object.values(Locale)
const statusOptions = Object.values(Status)

const updateGallery = (items: { title: string }[] | string[]) => {
  // Convert chip items to array of numbers
  const ids: number[] = []
  items.forEach((item) => {
    const id = typeof item === 'string' ? parseInt(item, 10) : parseInt(item.title, 10)
    if (!isNaN(id)) {
      ids.push(id)
    }
  })
  form.value.gallery = ids.length > 0 ? ids : undefined
}

const initializeForm = () => {
  if (props.useCase) {
    form.value = {
      project: props.useCase.project,
      event: props.useCase.event,
      slug: props.useCase.slug,
      locale: props.useCase.locale,
      title: props.useCase.title,
      summary: props.useCase.summary,
      category: props.useCase.category,
      metrics: props.useCase.metrics && props.useCase.metrics.length > 0 ? [...props.useCase.metrics] : undefined,
      body_rich: props.useCase.body_rich,
      gallery: props.useCase.gallery && props.useCase.gallery.length > 0 ? [...props.useCase.gallery] : undefined,
      seo: props.useCase.seo || JSON.parse(JSON.stringify(defaultForm.seo)),
      status: props.useCase.status,
      publish_at: props.useCase.publish_at ? new Date(props.useCase.publish_at).toISOString().slice(0, 16) : undefined,
    }

    // Initialize gallery items for chips
    if (props.useCase.gallery && props.useCase.gallery.length > 0) {
      galleryItems.value = props.useCase.gallery.map(id => ({ title: id.toString() }))

      // Fetch real asset details for preview using the new helper
      fetchMultipleAssets(props.useCase.gallery).then(assets => {
        if (assets.length > 0) {
          selectedGalleryAssets.value = assets
        } else {
          // Fallback to placeholders if all fetches failed
          if (props.useCase?.gallery) {
            selectedGalleryAssets.value = props.useCase.gallery.map(id => ({
              id,
              filename: `Asset ${id}`,
              original_filename: `asset-${id}`,
              asset_type: 'image',
              file_size: 0,
              mime_type: 'image/jpeg',
              cdn_url: '',
              tags: [],
              variants: {},
              checksum: '',
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            } as Asset))
          }
        }
      })
    } else {
      galleryItems.value = []
      selectedGalleryAssets.value = []
    }
  } else {
    form.value = JSON.parse(JSON.stringify(defaultForm))
    galleryItems.value = []
    selectedGalleryAssets.value = []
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
    const schema = props.isEditMode ? useCaseUpdateSchema : useCaseCreateSchema
    await schema.validate(form.value, { abortEarly: false })

    submitting.value = true

    // Prepare payload
    const payload: UseCaseCreate | UseCaseUpdate = {
      project: form.value.project,
      event: form.value.event,
      slug: form.value.slug,
      locale: form.value.locale,
      title: form.value.title,
      summary: form.value.summary,
      category: form.value.category,
      metrics: form.value.metrics && form.value.metrics.length > 0 ? form.value.metrics : undefined,
      body_rich: form.value.body_rich,
      gallery: form.value.gallery && form.value.gallery.length > 0 ? form.value.gallery : undefined,
      seo: form.value.seo,
    }

    // Add edit-only fields
    if (props.isEditMode) {
      ;(payload as UseCaseUpdate).status = form.value.status
      ;(payload as UseCaseUpdate).publish_at = form.value.publish_at ?? undefined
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
  galleryItems.value = []
  clearErrors()
  submitting.value = false
}

const resetSubmitting = () => {
  submitting.value = false
}

// Gallery asset picker methods
const openGalleryPicker = () => {
  galleryPickerOpen.value = true
}

const handleGallerySelection = (assets: Asset[]) => {
  selectedGalleryAssets.value = assets
  // Update the form gallery with the selected asset IDs
  form.value.gallery = assets.map(asset => asset.id)
  // Also update the gallery items for the manual input
  galleryItems.value = assets.map(asset => ({ title: asset.id.toString() }))
}

const removeGalleryAsset = (assetId: number) => {
  selectedGalleryAssets.value = selectedGalleryAssets.value.filter(asset => asset.id !== assetId)
  form.value.gallery = selectedGalleryAssets.value.map(asset => asset.id)
  galleryItems.value = selectedGalleryAssets.value.map(asset => ({ title: asset.id.toString() }))
}

const clearGalleryAssets = () => {
  selectedGalleryAssets.value = []
  form.value.gallery = undefined
  galleryItems.value = []
}

// Fetch asset details by ID (without managing loading state)
const fetchAssetDetails = async (assetId: number): Promise<Asset | null> => {
  try {
    const response = await axios.get<Asset>(`/api/v1/admin/assets/${assetId}`)
    return response.data
  } catch (error) {
    console.error('Failed to fetch asset details:', error)
    return null
  }
}

// Fetch multiple assets and manage loading state
const fetchMultipleAssets = async (assetIds: number[]): Promise<Asset[]> => {
  // Track this fetch request
  const currentFetchId = ++latestFetchId
  loadingGalleryAssets.value = true

  try {
    const assetPromises = assetIds.map(id => fetchAssetDetails(id))
    const assets = await Promise.all(assetPromises)
    return assets.filter(asset => asset !== null) as Asset[]
  } catch (error) {
    console.error('Failed to fetch gallery assets:', error)
    return []
  } finally {
    // Only clear loading state if this is still the most recent request
    if (currentFetchId === latestFetchId) {
      loadingGalleryAssets.value = false
    }
  }
}

defineExpose({
  resetForm,
  resetSubmitting,
})

// Watch for use case changes to reinitialize form
watch(() => props.useCase, (newUseCase) => {
  if (newUseCase) {
    initializeForm()
  }
}, { immediate: true, deep: true })
</script>

<style scoped>
.rich-text-editor {
  border: 1px solid #e0e0e0;
  border-radius: 4px;
}
</style>
