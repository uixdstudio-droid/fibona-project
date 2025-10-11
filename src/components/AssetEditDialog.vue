<template>
  <v-dialog v-model="dialogModel" max-width="720px" persistent scrollable>
    <v-card>
      <v-card-title class="pa-4 bg-primary">
        <div class="d-flex align-center">
          <v-icon class="mr-2" color="white">mdi-image-edit</v-icon>
          <span class="text-h6 text-white">Edit Asset</span>
        </div>
      </v-card-title>

      <v-card-text class="pa-6">
        <v-row>
          <v-col cols="12" md="4" class="text-center">
            <div class="preview-wrapper mb-4">
              <template v-if="isImage">
                <v-img :src="asset?.cdn_url" :alt="asset?.alt_text" max-height="200" cover />
              </template>
              <template v-else-if="isVideo">
                <v-responsive aspect-ratio="16/9">
                  <video controls :src="asset?.cdn_url" class="w-100 h-100 rounded-lg" />
                </v-responsive>
              </template>
              <template v-else>
                <v-sheet class="pa-6 rounded-lg bg-grey-lighten-4 d-flex flex-column align-center">
                  <v-icon size="64" color="primary">mdi-file-document</v-icon>
                  <span class="text-subtitle-2 mt-2">{{ asset?.mime_type || 'Unknown file' }}</span>
                </v-sheet>
              </template>
            </div>

            <v-list density="compact">
              <v-list-item>
                <v-list-item-title>Filename</v-list-item-title>
                <v-list-item-subtitle>{{ asset?.original_filename }}</v-list-item-subtitle>
              </v-list-item>
              <v-list-item>
                <v-list-item-title>Size</v-list-item-title>
                <v-list-item-subtitle>{{ formatFileSize(asset?.file_size || 0) }}</v-list-item-subtitle>
              </v-list-item>
              <v-list-item>
                <v-list-item-title>MIME Type</v-list-item-title>
                <v-list-item-subtitle>{{ asset?.mime_type }}</v-list-item-subtitle>
              </v-list-item>
            </v-list>
          </v-col>

          <v-col cols="12" md="8">
            <v-form ref="formRef" @submit.prevent="handleSave">
              <v-text-field
                v-model="form.alt_text"
                label="Alt Text"
                :error-messages="errors.alt_text"
                variant="outlined"
                density="comfortable"
                hint="Describe the image for accessibility and SEO"
                persistent-hint
              />

              <v-textarea
                v-model="form.description"
                label="Description"
                :error-messages="errors.description"
                variant="outlined"
                density="comfortable"
                rows="3"
              />

              <v-combobox
                v-model="form.tags"
                label="Tags"
                :error-messages="errors.tags"
                variant="outlined"
                density="comfortable"
                chips
                multiple
                clearable
                hint="Press enter after each tag"
                persistent-hint
              />
            </v-form>
          </v-col>
        </v-row>

        <v-alert
          v-if="errorMessage"
          type="error"
          class="mt-4 mb-0"
          closable
          @click:close="errorMessage = ''"
        >
          {{ errorMessage }}
        </v-alert>
      </v-card-text>

      <v-card-actions class="pa-4">
        <v-btn
          variant="text"
          color="primary"
          @click="$emit('generate-variants')"
          :loading="variantsLoading"
          :disabled="loading || variantsLoading"
        >
          Generate Variants
        </v-btn>

        <v-spacer />

        <v-btn variant="text" color="grey" @click="closeDialog" :disabled="loading || variantsLoading">
          Cancel
        </v-btn>

        <v-btn
          color="primary"
          variant="elevated"
          :loading="loading"
          :disabled="loading || variantsLoading"
          @click="handleSave"
        >
          Save Changes
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Asset, AssetUpdate } from '../types/cms'
import { assetUpdateSchema } from '../validation/schemas'

const props = defineProps<{
  modelValue: boolean
  asset: Asset | null
  loading?: boolean
  variantsLoading?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'save', payload: AssetUpdate): void
  (e: 'generate-variants'): void
}>()

const dialogModel = computed({
  get: () => props.modelValue,
  set: value => emit('update:modelValue', value),
})

const formRef = ref()
const form = ref<AssetUpdate>({ tags: [] })
const errors = ref<Record<string, string>>({})
const errorMessage = ref('')

const isImage = computed(() => props.asset?.asset_type === 'image')
const isVideo = computed(() => props.asset?.asset_type === 'video')

watch(
  () => props.asset,
  asset => {
    if (asset) {
      form.value = {
        alt_text: asset.alt_text || '',
        description: asset.description || '',
        tags: [...(asset.tags || [])],
      }
    } else {
      form.value = { tags: [] }
    }
    errors.value = {}
    errorMessage.value = ''
  },
  { immediate: true }
)

const handleSave = async () => {
  errors.value = {}
  errorMessage.value = ''

  try {
    const payload = await assetUpdateSchema.validate(form.value)
    emit('save', payload)
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'inner' in err) {
      const validationErrors = err as { inner: Array<{ path: string; message: string }> }
      validationErrors.inner.forEach(error => {
        errors.value[error.path] = error.message
      })
      errorMessage.value = 'Please fix validation errors.'
    } else if (err instanceof Error) {
      errorMessage.value = err.message
    } else {
      errorMessage.value = 'Validation failed.'
    }
  }
}

const closeDialog = () => {
  if (props.loading || props.variantsLoading) return
  emit('update:modelValue', false)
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
</script>

<style scoped>
.preview-wrapper {
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  overflow: hidden;
  background-color: #fafafa;
}
</style>
