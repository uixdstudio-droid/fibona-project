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
              label="Slug"
              :rules="[v => !!v || 'Slug is required', v => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v) || 'Invalid slug format']"
              required
              variant="outlined"
              density="comfortable"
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
            <v-combobox
              v-model="galleryItems"
              label="Gallery (Asset IDs)"
              hint="Enter asset IDs and press Enter. Example: 1, 2, 3"
              persistent-hint
              chips
              multiple
              variant="outlined"
              density="comfortable"
              clearable
              @update:model-value="updateGallery"
            >
              <template #chip="{ item, props: chipProps }">
                <v-chip v-bind="chipProps" closable>
                  Asset ID: {{ item.title }}
                </v-chip>
              </template>
            </v-combobox>
            <p class="text-caption text-grey mt-1">
              Tip: Add assets in the Assets page, then use their IDs here
            </p>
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
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import type { UseCase, UseCaseCreate, UseCaseUpdate, SEO } from '../types/api'
import { Locale, Status } from '../types/api'
import { useCaseCreateSchema, useCaseUpdateSchema } from '../validation/schemas'
import RichTextEditor from './RichTextEditor.vue'
import * as yup from 'yup'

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
    } else {
      galleryItems.value = []
    }
  } else {
    form.value = JSON.parse(JSON.stringify(defaultForm))
    galleryItems.value = []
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

