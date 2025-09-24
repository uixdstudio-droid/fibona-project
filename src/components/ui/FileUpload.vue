<template>
  <div class="file-upload">
    <div
      class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-400 transition-colors"
      :class="{ 'border-primary-400 bg-primary-50': isDragOver }"
      @drop="handleDrop"
      @dragover="handleDragOver"
      @dragleave="handleDragLeave"
      @click="triggerFileInput"
    >
      <input
        ref="fileInput"
        type="file"
        :accept="accept"
        :multiple="multiple"
        class="hidden"
        @change="handleFileSelect"
      />
      
      <div v-if="!hasFiles" class="space-y-2">
        <Icon name="document-text" class="w-12 h-12 text-gray-400 mx-auto" />
        <p class="text-sm text-gray-600">
          {{ $t('rfq.attachments.drag_drop') }}
        </p>
        <p class="text-xs text-gray-500">
          {{ $t('rfq.attachments.max_file_size') }}
        </p>
      </div>

      <div v-else class="space-y-2">
        <Icon name="check" class="w-12 h-12 text-green-500 mx-auto" />
        <p class="text-sm text-green-600">
          {{ $t('rfq.attachments.upload_success') }}
        </p>
        <p class="text-xs text-gray-500">
          {{ filesCount }} {{ $t('rfq.attachments.files_selected') }}
        </p>
      </div>
    </div>

    <!-- Upload Progress -->
    <div v-if="isUploading" class="mt-4">
      <div class="bg-gray-200 rounded-full h-2">
        <div
          class="bg-primary-600 h-2 rounded-full transition-all duration-300"
          :style="{ width: `${uploadProgress}%` }"
        />
      </div>
      <p class="text-xs text-gray-600 mt-1 text-center">
        {{ $t('rfq.attachments.upload_progress') }} {{ uploadProgress }}%
      </p>
    </div>

    <!-- Error Message -->
    <div v-if="errorMessage" class="mt-2 text-sm text-red-600 text-center">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from './Icon.vue'

interface Props {
  file?: File | null
  files?: File[]
  accept?: string
  multiple?: boolean
  maxSize?: number
}

interface Emits {
  (e: 'update:file', value: File | null): void
  (e: 'update:files', value: File[]): void
  (e: 'error', message: string): void
}

const props = withDefaults(defineProps<Props>(), {
  accept: '*/*',
  multiple: false,
  maxSize: 10 * 1024 * 1024 // 10MB
})

const emit = defineEmits<Emits>()

const { t } = useI18n()

const fileInput = ref<HTMLInputElement>()
const isDragOver = ref(false)
const isUploading = ref(false)
const uploadProgress = ref(0)
const errorMessage = ref('')

const hasFiles = computed(() => {
  if (props.multiple) {
    return props.files && props.files.length > 0
  } else {
    return props.file !== null
  }
})

const filesCount = computed(() => {
  if (props.multiple) {
    return props.files?.length || 0
  } else {
    return props.file ? 1 : 0
  }
})

const validateFile = (file: File): boolean => {
  // Check file size
  if (file.size > props.maxSize) {
    errorMessage.value = t('rfq.validation.file_too_large')
    emit('error', errorMessage.value)
    return false
  }

  // Check file type
  if (props.accept !== '*/*') {
    const acceptedTypes = props.accept.split(',').map(type => type.trim())
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
    const mimeType = file.type

    const isAccepted = acceptedTypes.some(type => {
      if (type.startsWith('.')) {
        return fileExtension === type
      } else if (type.includes('/')) {
        return mimeType === type
      }
      return false
    })

    if (!isAccepted) {
      errorMessage.value = t('rfq.validation.file_type_invalid')
      emit('error', errorMessage.value)
      return false
    }
  }

  return true
}

const processFiles = (files: FileList) => {
  const fileArray = Array.from(files)
  const validFiles = fileArray.filter(validateFile)

  if (validFiles.length === 0) {
    return
  }

  if (props.multiple) {
    const currentFiles = props.files || []
    emit('update:files', [...currentFiles, ...validFiles])
  } else {
    emit('update:file', validFiles[0])
  }

  errorMessage.value = ''
}

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files) {
    processFiles(target.files)
  }
}

const handleDrop = (event: DragEvent) => {
  event.preventDefault()
  isDragOver.value = false

  if (event.dataTransfer?.files) {
    processFiles(event.dataTransfer.files)
  }
}

const handleDragOver = (event: DragEvent) => {
  event.preventDefault()
  isDragOver.value = true
}

const handleDragLeave = () => {
  isDragOver.value = false
}

const triggerFileInput = () => {
  fileInput.value?.click()
}

// Watch for changes in props to clear error messages
watch(() => [props.file, props.files], () => {
  errorMessage.value = ''
}, { deep: true })
</script>
