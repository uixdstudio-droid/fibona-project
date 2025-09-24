<template>
  <div class="space-y-6">
    <div class="text-center mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">
        {{ $t('rfq.attachments.title') }}
      </h2>
      <p class="text-gray-600">
        {{ $t('rfq.attachments.subtitle') }}
      </p>
    </div>

    <div class="space-y-8">
      <!-- CSV Upload Section -->
      <div class="border border-gray-200 rounded-lg p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">
          {{ $t('rfq.attachments.csv_upload') }}
        </h3>
        <p class="text-sm text-gray-600 mb-4">
          {{ $t('rfq.attachments.csv_description') }}
        </p>
        <p class="text-xs text-gray-500 mb-4">
          {{ $t('rfq.attachments.csv_format') }}
        </p>

        <FileUpload
          v-model:file="localData.csvFile"
          accept=".csv"
          :max-size="10 * 1024 * 1024"
          @error="handleFileError"
        />
      </div>

      <!-- Image Upload Section -->
      <div class="border border-gray-200 rounded-lg p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">
          {{ $t('rfq.attachments.image_upload') }}
        </h3>
        <p class="text-sm text-gray-600 mb-4">
          {{ $t('rfq.attachments.image_description') }}
        </p>

        <FileUpload
          v-model:files="localData.images"
          accept=".jpg,.jpeg,.png,.pdf"
          :max-size="10 * 1024 * 1024"
          multiple
          @error="handleFileError"
        />
      </div>

      <!-- Uploaded Files Summary -->
      <div v-if="hasFiles" class="bg-gray-50 rounded-lg p-4">
        <h4 class="font-semibold text-gray-900 mb-2">
          {{ $t('rfq.attachments.uploaded_files') }}
        </h4>
        <div class="space-y-2">
          <div v-if="localData.csvFile" class="flex items-center justify-between text-sm">
            <span class="text-gray-700">📄 {{ localData.csvFile.name }}</span>
            <Button
              :text="$t('common.buttons.delete')"
              variant="ghost"
              size="sm"
              @click="removeCsvFile"
            />
          </div>
          <div
            v-for="(file, index) in localData.images"
            :key="index"
            class="flex items-center justify-between text-sm"
          >
            <span class="text-gray-700">🖼️ {{ file.name }}</span>
            <Button
              :text="$t('common.buttons.delete')"
              variant="ghost"
              size="sm"
              @click="removeImage(index)"
            />
          </div>
        </div>
      </div>

      <!-- File Requirements -->
      <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 class="font-semibold text-blue-900 mb-2">
          {{ $t('rfq.attachments.requirements_title') }}
        </h4>
        <ul class="text-sm text-blue-800 space-y-1">
          <li>• {{ $t('rfq.attachments.max_file_size') }}</li>
          <li>• {{ $t('rfq.attachments.supported_formats') }}</li>
          <li>• {{ $t('rfq.attachments.optional_note') }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Button from '../../ui/Button.vue'
import FileUpload from '../../ui/FileUpload.vue'

interface AttachmentsInfo {
  csvFile: File | null
  images: File[]
}

interface Props {
  attachments: AttachmentsInfo
}

interface Emits {
  (e: 'update:attachments', value: AttachmentsInfo): void
  (e: 'next'): void
  (e: 'previous'): void
  (e: 'validate', isValid: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const { t } = useI18n()

const localData = reactive({ ...props.attachments })

const hasFiles = computed(() => {
  return localData.csvFile !== null || localData.images.length > 0
})

// Watch for changes and emit updates
watch(localData, (newData) => {
  emit('update:attachments', { ...newData })
  validateForm()
}, { deep: true })

const validateForm = () => {
  // Attachments are optional, so this step is always valid
  emit('validate', true)
}

const handleFileError = (error: string) => {
  console.error('File upload error:', error)
  // You could show a notification here
}

const removeCsvFile = () => {
  localData.csvFile = null
}

const removeImage = (index: number) => {
  localData.images.splice(index, 1)
}

// Initial validation
validateForm()
</script>
