<template>
  <v-dialog :model-value="modelValue" max-width="800px" persistent scrollable @update:model-value="$emit('update:modelValue', $event)">
    <v-card v-if="asset">
      <v-card-title class="d-flex justify-space-between align-center">
        <span class="text-h5">Edit Asset</span>
        <v-btn icon flat @click="closeDialog" :disabled="loading">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>

      <v-card-text>
        <v-row>
          <!-- Preview Section -->
          <v-col cols="12" md="5">
            <div class="preview-container">
              <p class="text-subtitle-2 mb-3">Preview</p>
              <div class="preview-wrapper">
                <template v-if="asset.asset_type === 'image'">
                  <v-img
                    :src="asset.cdn_url || FALLBACK_IMAGE"
                    :alt="asset.alt_text || 'Asset preview'"
                    aspect-ratio="1"
                    cover
                    class="rounded"
                    @error="handleImageError"
                  >
                    <template #placeholder>
                      <v-row class="fill-height ma-0" align="center" justify="center">
                        <v-progress-circular indeterminate color="primary" />
                      </v-row>
                    </template>
                  </v-img>
                </template>
                <template v-else-if="asset.asset_type === 'video'">
                  <div class="video-placeholder">
                    <v-icon size="80" color="primary">mdi-video</v-icon>
                    <p class="text-caption text-grey mt-2">Video Preview</p>
                  </div>
                </template>
                <template v-else>
                  <div class="file-placeholder">
                    <v-icon size="80" color="primary">mdi-file-document</v-icon>
                    <p class="text-caption text-grey mt-2">{{ asset.mime_type }}</p>
                  </div>
                </template>
              </div>

              <!-- Asset Details -->
              <v-list density="compact" class="mt-4">
                <v-list-item>
                  <template #prepend>
                    <v-icon size="small">mdi-file</v-icon>
                  </template>
                  <v-list-item-title>{{ asset.filename }}</v-list-item-title>
                  <v-list-item-subtitle>Filename</v-list-item-subtitle>
                </v-list-item>
                <v-list-item>
                  <template #prepend>
                    <v-icon size="small">mdi-weight</v-icon>
                  </template>
                  <v-list-item-title>{{ formatFileSize(asset.file_size) }}</v-list-item-title>
                  <v-list-item-subtitle>File Size</v-list-item-subtitle>
                </v-list-item>
                <v-list-item v-if="asset.width && asset.height">
                  <template #prepend>
                    <v-icon size="small">mdi-resize</v-icon>
                  </template>
                  <v-list-item-title>{{ asset.width }} × {{ asset.height }}</v-list-item-title>
                  <v-list-item-subtitle>Dimensions</v-list-item-subtitle>
                </v-list-item>
                <v-list-item>
                  <template #prepend>
                    <v-icon size="small">mdi-calendar</v-icon>
                  </template>
                  <v-list-item-title>{{ formatDate(asset.created_at) }}</v-list-item-title>
                  <v-list-item-subtitle>Created</v-list-item-subtitle>
                </v-list-item>
              </v-list>

              <!-- Variant Generation -->
              <v-card v-if="asset.asset_type === 'image'" variant="outlined" class="mt-4">
                <v-card-text>
                  <div class="d-flex justify-space-between align-center">
                    <div>
                      <p class="text-subtitle-2 mb-1">Image Variants</p>
                      <p class="text-caption text-grey">
                        {{ Object.keys(asset.variants || {}).length }} variant(s)
                      </p>
                    </div>
                    <v-btn
                      color="primary"
                      variant="tonal"
                      size="small"
                      prepend-icon="mdi-image-multiple"
                      :loading="variantsLoading"
                      @click="$emit('generate-variants')"
                    >
                      Generate
                    </v-btn>
                  </div>
                </v-card-text>
              </v-card>
            </div>
          </v-col>

          <!-- Metadata Form -->
          <v-col cols="12" md="7">
            <v-form ref="formRef" @submit.prevent="handleSave">
              <p class="text-subtitle-2 mb-3">Metadata</p>

              <v-text-field
                v-model="form.alt_text"
                label="Alt Text"
                hint="Describe the image for accessibility"
                persistent-hint
                variant="outlined"
                density="comfortable"
                class="mb-4"
              />

              <v-textarea
                v-model="form.description"
                label="Description"
                hint="Optional description for internal reference"
                persistent-hint
                rows="3"
                variant="outlined"
                density="comfortable"
                class="mb-4"
              />

              <v-combobox
                v-model="form.tags"
                label="Tags"
                hint="Press Enter to add tags"
                persistent-hint
                chips
                multiple
                variant="outlined"
                density="comfortable"
                clearable
                class="mb-4"
              >
                <template #chip="{ item, props: chipProps }">
                  <v-chip v-bind="chipProps" closable>
                    {{ item.title }}
                  </v-chip>
                </template>
              </v-combobox>

              <!-- CDN URL (Read-only) -->
              <v-text-field
                :model-value="asset.cdn_url"
                label="CDN URL"
                variant="outlined"
                density="comfortable"
                readonly
                class="mb-2"
              >
                <template #append-inner>
                  <v-btn
                    icon="mdi-content-copy"
                    size="small"
                    variant="text"
                    @click="copyToClipboard(asset.cdn_url)"
                  />
                </template>
              </v-text-field>

              <v-alert v-if="validationError" type="error" class="mt-3" closable @click:close="validationError = null">
                {{ validationError }}
              </v-alert>
            </v-form>
          </v-col>
        </v-row>
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" color="grey" @click="closeDialog" :disabled="loading">
          Cancel
        </v-btn>
        <v-btn
          color="primary"
          variant="elevated"
          :loading="loading"
          @click="handleSave"
        >
          Save Changes
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Asset, AssetUpdate } from '../types/api'
import { assetUpdateSchema } from '../validation/schemas'
import { useToast } from 'vue-toastification'
import { useImageFallback } from '../utils/imageFallback'

interface Props {
  modelValue: boolean
  asset: Asset | null
  loading?: boolean
  variantsLoading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  variantsLoading: false,
})

const emit = defineEmits(['update:modelValue', 'save', 'generate-variants'])

const toast = useToast()
const { FALLBACK_IMAGE, handleImageError } = useImageFallback()
const formRef = ref<HTMLFormElement | null>(null)
const validationError = ref<string | null>(null)

const form = ref<AssetUpdate>({
  alt_text: undefined,
  description: undefined,
  tags: undefined,
})

const initializeForm = () => {
  if (props.asset) {
    form.value = {
      alt_text: props.asset.alt_text || undefined,
      description: props.asset.description || undefined,
      tags: props.asset.tags && props.asset.tags.length > 0 ? [...props.asset.tags] : undefined,
    }
  }
}

const handleSave = async () => {
  validationError.value = null

  try {
    // Validate with Yup schema
    await assetUpdateSchema.validate(form.value, { abortEarly: false })

    // Clean up undefined/null values
    const payload: AssetUpdate = {}
    if (form.value.alt_text !== undefined && form.value.alt_text !== null) {
      payload.alt_text = form.value.alt_text
    }
    if (form.value.description !== undefined && form.value.description !== null) {
      payload.description = form.value.description
    }
    if (form.value.tags !== undefined && form.value.tags !== null && form.value.tags.length > 0) {
      payload.tags = form.value.tags
    }

    emit('save', payload)
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'errors' in err) {
      validationError.value = (err as { errors: string[] }).errors.join(', ')
    } else {
      validationError.value = 'Validation failed. Please check your inputs.'
    }
    console.error('Validation error:', err)
  }
}

const closeDialog = () => {
  if (!props.loading) {
    emit('update:modelValue', false)
    validationError.value = null
  }
}

const copyToClipboard = async (text: string) => {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(text)
      toast.success('Copied to clipboard!')
    }
  } catch (error) {
    console.error('Failed to copy:', error)
    toast.error('Failed to copy to clipboard.')
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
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

// Watch for asset changes to reinitialize form
watch(() => props.asset, (newAsset) => {
  if (newAsset) {
    initializeForm()
  }
}, { immediate: true, deep: true })

// Reset validation error when dialog opens
watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    validationError.value = null
    initializeForm()
  }
})
</script>

<style scoped>
.preview-container {
  position: sticky;
  top: 20px;
}

.preview-wrapper {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  background-color: #f5f5f5;
}

.video-placeholder,
.file-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 240px;
  background-color: #fafafa;
}
</style>
