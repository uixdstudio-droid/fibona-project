<template>
  <v-dialog :model-value="modelValue" max-width="600px" persistent @update:model-value="$emit('update:modelValue', $event)">
    <v-card>
      <v-card-title class="d-flex justify-space-between align-center">
        <span class="text-h5">Upload Asset</span>
        <v-btn icon flat @click="closeDialog" :disabled="loading">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>

      <v-card-text>
        <div
          class="upload-area"
          :class="{ 'drag-over': isDragOver, 'has-file': selectedFile }"
          @drop.prevent="handleDrop"
          @dragover.prevent="isDragOver = true"
          @dragleave.prevent="isDragOver = false"
          @click="triggerFileInput"
        >
          <input
            ref="fileInput"
            type="file"
            class="d-none"
            accept="image/*,video/*,.pdf,.doc,.docx"
            @change="handleFileSelect"
          />

          <div v-if="!selectedFile" class="upload-placeholder">
            <v-icon size="64" color="primary" class="mb-4">
              {{ isDragOver ? 'mdi-cloud-download' : 'mdi-cloud-upload' }}
            </v-icon>
            <p class="text-h6 mb-2">{{ isDragOver ? 'Drop file here' : 'Drag and drop file here' }}</p>
            <p class="text-body-2 text-grey mb-4">or click to browse</p>
            <v-chip color="primary" variant="tonal" size="small">
              Supported: Images, Videos, PDF, Documents
            </v-chip>
          </div>

          <div v-else class="upload-preview">
            <v-avatar size="80" rounded class="mb-4">
              <template v-if="previewUrl && selectedFile.type.startsWith('image/')">
                <v-img :src="previewUrl" alt="Preview" cover />
              </template>
              <template v-else-if="selectedFile.type.startsWith('video/')">
                <v-icon size="48" color="primary">mdi-video</v-icon>
              </template>
              <template v-else-if="selectedFile.type === 'application/pdf'">
                <v-icon size="48" color="error">mdi-file-pdf-box</v-icon>
              </template>
              <template v-else>
                <v-icon size="48" color="primary">mdi-file-document</v-icon>
              </template>
            </v-avatar>

            <p class="text-h6 mb-1">{{ selectedFile.name }}</p>
            <p class="text-caption text-grey mb-3">{{ formatFileSize(selectedFile.size) }}</p>

            <v-btn
              v-if="!loading"
              variant="text"
              color="error"
              size="small"
              prepend-icon="mdi-close"
              @click.stop="clearFile"
            >
              Remove
            </v-btn>
          </div>
        </div>

        <v-alert v-if="errorMessage" type="error" class="mt-4" closable @click:close="errorMessage = null">
          {{ errorMessage }}
        </v-alert>

        <div v-if="selectedFile && !loading" class="mt-4">
          <p class="text-subtitle-2 mb-2">File Details:</p>
          <v-list density="compact">
            <v-list-item>
              <template #prepend>
                <v-icon size="small">mdi-file</v-icon>
              </template>
              <v-list-item-title>{{ selectedFile.name }}</v-list-item-title>
              <v-list-item-subtitle>Filename</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon size="small">mdi-weight</v-icon>
              </template>
              <v-list-item-title>{{ formatFileSize(selectedFile.size) }}</v-list-item-title>
              <v-list-item-subtitle>File Size</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon size="small">mdi-file-code</v-icon>
              </template>
              <v-list-item-title>{{ selectedFile.type || 'Unknown' }}</v-list-item-title>
              <v-list-item-subtitle>MIME Type</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </div>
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
          :disabled="!selectedFile"
          @click="handleUpload"
        >
          Upload
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface Props {
  modelValue: boolean
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
})

const emit = defineEmits(['update:modelValue', 'upload'])

const fileInput = ref<HTMLInputElement | null>(null)
const selectedFile = ref<File | null>(null)
const previewUrl = ref<string | null>(null)
const isDragOver = ref(false)
const errorMessage = ref<string | null>(null)

const MAX_FILE_SIZE = 100 * 1024 * 1024 // 100MB

const triggerFileInput = () => {
  if (!props.loading) {
    fileInput.value?.click()
  }
}

const validateFile = (file: File): boolean => {
  errorMessage.value = null

  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    errorMessage.value = `File size exceeds ${formatFileSize(MAX_FILE_SIZE)} limit.`
    return false
  }

  // Check file type
  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'image/svg+xml',
    'video/mp4',
    'video/webm',
    'video/ogg',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ]

  if (!allowedTypes.includes(file.type) && !file.type.startsWith('image/') && !file.type.startsWith('video/')) {
    errorMessage.value = 'Unsupported file type. Please upload an image, video, PDF, or document.'
    return false
  }

  return true
}

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    processFile(file)
  }
}

const handleDrop = (event: DragEvent) => {
  isDragOver.value = false
  const file = event.dataTransfer?.files?.[0]
  if (file) {
    processFile(file)
  }
}

const processFile = (file: File) => {
  if (validateFile(file)) {
    selectedFile.value = file

    // Generate preview for images
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        previewUrl.value = e.target?.result as string
      }
      reader.readAsDataURL(file)
    } else {
      previewUrl.value = null
    }
  }
}

const clearFile = () => {
  selectedFile.value = null
  previewUrl.value = null
  errorMessage.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const handleUpload = () => {
  if (selectedFile.value) {
    emit('upload', selectedFile.value)
  }
}

const closeDialog = () => {
  if (!props.loading) {
    emit('update:modelValue', false)
    clearFile()
  }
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

// Reset file when dialog closes
watch(() => props.modelValue, (newVal) => {
  if (!newVal) {
    clearFile()
  }
})
</script>

<style scoped>
.upload-area {
  border: 2px dashed #e0e0e0;
  border-radius: 8px;
  padding: 48px 24px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: #fafafa;
}

.upload-area:hover {
  border-color: #1976d2;
  background-color: #f5f5f5;
}

.upload-area.drag-over {
  border-color: #1976d2;
  background-color: #e3f2fd;
  transform: scale(1.02);
}

.upload-area.has-file {
  border-color: #4caf50;
  background-color: #f1f8e9;
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.upload-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>

