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
                variant="outlined"
                density="comfortable"
                hint="Lowercase, alphanumeric, hyphenated"
                persistent-hint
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
              <v-text-field
                v-model.number="form.hero_asset_id"
                label="Hero Asset ID"
                type="number"
                :error-messages="errors.hero_asset_id"
                variant="outlined"
                density="comfortable"
                hint="Optional: ID of the hero image"
                persistent-hint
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
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useToast } from 'vue-toastification'
import type { Service, ServiceCreate, ServiceUpdate, Locale, Status } from '../types/api'
import { serviceCreateSchema, serviceUpdateSchema } from '../validation/schemas'
import RichTextEditor from './RichTextEditor.vue'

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
    } else {
      form.value = { ...defaultForm }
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

    // Prepare payload
    const payload: ServiceCreate | ServiceUpdate = {
      slug: form.value.slug,
      locale: form.value.locale,
      title: form.value.title,
      summary: form.value.summary,
      body_rich: form.value.body_rich,
      hero_asset_id: form.value.hero_asset_id ?? undefined,
      seo: form.value.seo,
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
  emit('update:modelValue', false)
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

