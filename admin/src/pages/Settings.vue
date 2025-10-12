<template>
  <v-container fluid>
    <v-row align="center" class="mb-4">
      <v-col cols="12" md="6">
        <h1 class="text-h4 font-weight-bold">Settings</h1>
        <p class="text-subtitle-1 text-grey-darken-1">Configure global CMS settings</p>
      </v-col>
      <v-col cols="12" md="6" class="d-flex justify-end align-center">
        <v-chip v-if="lastSaved" color="success" variant="outlined" size="small" class="mr-2">
          <v-icon start size="small">mdi-check-circle</v-icon>
          Saved {{ formatLastSaved(lastSaved) }}
        </v-chip>
        <v-btn
          color="grey"
          variant="outlined"
          class="mr-2"
          @click="handleReset"
          :disabled="!hasChanges || submitting"
        >
          <v-icon start>mdi-refresh</v-icon>
          Reset
        </v-btn>
        <v-btn
          color="primary"
          @click="handleSubmit"
          :loading="submitting"
          :disabled="!hasChanges || !isValid"
        >
          <v-icon start>mdi-content-save</v-icon>
          Save Changes
        </v-btn>
      </v-col>
    </v-row>

    <!-- Access Denied Message -->
    <v-alert v-if="!isAdmin" type="warning" variant="tonal" class="mb-4">
      <v-alert-title>Access Denied</v-alert-title>
      <div>You must be an administrator to access this page.</div>
    </v-alert>

    <!-- Loading Skeleton -->
    <v-card v-if="loading && !form" elevation="1">
      <v-skeleton-loader type="article, article, article"></v-skeleton-loader>
    </v-card>

    <!-- Error Alert -->
    <v-alert v-if="error" type="error" variant="tonal" closable class="mb-4">
      <v-alert-title>Error</v-alert-title>
      <div>{{ error }}</div>
    </v-alert>

    <!-- Unsaved Changes Warning -->
    <v-alert v-if="hasChanges" type="info" variant="tonal" class="mb-4">
      <v-alert-title>Unsaved Changes</v-alert-title>
      <div>You have unsaved changes. Click "Save Changes" to persist your changes.</div>
    </v-alert>

    <!-- Settings Form -->
    <v-form v-if="isAdmin && form" ref="formRef" v-model="isValid" @submit.prevent="handleSubmit">
      <v-tabs v-model="activeTab" color="primary">
        <v-tab value="general">
          <v-icon start>mdi-cog</v-icon>
          General
        </v-tab>
        <v-tab value="branding">
          <v-icon start>mdi-palette</v-icon>
          Branding
        </v-tab>
        <v-tab value="contact">
          <v-icon start>mdi-email</v-icon>
          Contact
        </v-tab>
        <v-tab value="seo">
          <v-icon start>mdi-search-web</v-icon>
          SEO Defaults
        </v-tab>
        <v-tab value="integrations">
          <v-icon start>mdi-puzzle</v-icon>
          Integrations
        </v-tab>
        <v-tab value="features">
          <v-icon start>mdi-toggle-switch</v-icon>
          Features
        </v-tab>
      </v-tabs>

      <v-window v-model="activeTab" class="mt-4">
        <!-- General Tab -->
        <v-window-item value="general">
          <v-card elevation="1">
            <v-card-text>
              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.site_name"
                    label="Site Name"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.site_name"
                    counter
                    maxlength="100"
                    hint="The name of your website"
                    persistent-hint
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.site_tagline"
                    label="Site Tagline"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.site_tagline"
                    counter
                    maxlength="200"
                    hint="A short tagline or slogan"
                    persistent-hint
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-select
                    v-model="form.default_locale"
                    label="Default Locale"
                    :items="localeOptions"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.default_locale"
                    hint="Default language for content"
                    persistent-hint
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-select
                    v-model="form.timezone"
                    label="Timezone"
                    :items="timezoneOptions"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.timezone"
                    hint="Default timezone for timestamps"
                    persistent-hint
                  />
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-window-item>

        <!-- Branding Tab -->
        <v-window-item value="branding">
          <v-card elevation="1">
            <v-card-text>
              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.primary_color"
                    label="Primary Color"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.primary_color"
                    hint="Hex color code (e.g., #1976D2)"
                    persistent-hint
                  >
                    <template #prepend-inner>
                      <input
                        type="color"
                        :value="form.primary_color"
                        @input="form.primary_color = ($event.target as HTMLInputElement).value"
                        style="width: 40px; height: 40px; border: none; cursor: pointer"
                      />
                    </template>
                  </v-text-field>
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.secondary_color"
                    label="Secondary Color"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.secondary_color"
                    hint="Hex color code (e.g., #424242)"
                    persistent-hint
                  >
                    <template #prepend-inner>
                      <input
                        type="color"
                        :value="form.secondary_color"
                        @input="form.secondary_color = ($event.target as HTMLInputElement).value"
                        style="width: 40px; height: 40px; border: none; cursor: pointer"
                      />
                    </template>
                  </v-text-field>
                </v-col>

                <v-col cols="12" md="6">
                  <v-switch
                    v-model="form.dark_mode_default"
                    label="Dark Mode by Default"
                    color="primary"
                    hint="Enable dark mode by default for new visitors"
                    persistent-hint
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model.number="form.logo_asset_id"
                    label="Logo Asset ID"
                    type="number"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.logo_asset_id"
                    hint="Asset ID of the logo image"
                    persistent-hint
                    clearable
                  >
                    <template #append>
                      <v-btn
                        icon="mdi-folder-open"
                        variant="text"
                        size="small"
                        @click="$router.push('/assets')"
                      />
                    </template>
                  </v-text-field>
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.favicon_url"
                    label="Favicon URL"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.favicon_url"
                    counter
                    maxlength="500"
                    hint="URL to favicon image"
                    persistent-hint
                    clearable
                  />
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-window-item>

        <!-- Contact Tab -->
        <v-window-item value="contact">
          <v-card elevation="1">
            <v-card-text>
              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.company_name"
                    label="Company Name"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.company_name"
                    counter
                    maxlength="100"
                    hint="Official company name"
                    persistent-hint
                    clearable
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.support_email"
                    label="Support Email"
                    type="email"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.support_email"
                    counter
                    maxlength="255"
                    hint="Email for customer support"
                    persistent-hint
                    clearable
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.phone_number"
                    label="Phone Number"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.phone_number"
                    counter
                    maxlength="50"
                    hint="Main contact phone number"
                    persistent-hint
                    clearable
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-textarea
                    v-model="form.office_address"
                    label="Office Address"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.office_address"
                    counter
                    maxlength="500"
                    rows="3"
                    hint="Physical office address"
                    persistent-hint
                    clearable
                  />
                </v-col>

                <v-col cols="12">
                  <h3 class="text-h6 mb-4">Social Media Links</h3>
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.twitter_url"
                    label="Twitter URL"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.twitter_url"
                    counter
                    maxlength="255"
                    hint="Full URL to Twitter profile"
                    persistent-hint
                    clearable
                  >
                    <template #prepend-inner>
                      <v-icon color="blue">mdi-twitter</v-icon>
                    </template>
                  </v-text-field>
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.linkedin_url"
                    label="LinkedIn URL"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.linkedin_url"
                    counter
                    maxlength="255"
                    hint="Full URL to LinkedIn profile"
                    persistent-hint
                    clearable
                  >
                    <template #prepend-inner>
                      <v-icon color="blue-darken-3">mdi-linkedin</v-icon>
                    </template>
                  </v-text-field>
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.youtube_url"
                    label="YouTube URL"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.youtube_url"
                    counter
                    maxlength="255"
                    hint="Full URL to YouTube channel"
                    persistent-hint
                    clearable
                  >
                    <template #prepend-inner>
                      <v-icon color="red">mdi-youtube</v-icon>
                    </template>
                  </v-text-field>
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.instagram_url"
                    label="Instagram URL"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.instagram_url"
                    counter
                    maxlength="255"
                    hint="Full URL to Instagram profile"
                    persistent-hint
                    clearable
                  >
                    <template #prepend-inner>
                      <v-icon color="purple">mdi-instagram</v-icon>
                    </template>
                  </v-text-field>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-window-item>

        <!-- SEO Defaults Tab -->
        <v-window-item value="seo">
          <v-card elevation="1">
            <v-card-text>
              <v-row>
                <v-col cols="12">
                  <v-text-field
                    v-model="form.default_seo_title"
                    label="Default SEO Title"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.default_seo_title"
                    counter
                    maxlength="60"
                    hint="Default title for SEO meta tags (60 characters max)"
                    persistent-hint
                    clearable
                  />
                </v-col>

                <v-col cols="12">
                  <v-textarea
                    v-model="form.default_seo_description"
                    label="Default SEO Description"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.default_seo_description"
                    counter
                    maxlength="160"
                    rows="3"
                    hint="Default description for SEO meta tags (160 characters max)"
                    persistent-hint
                    clearable
                  />
                </v-col>

                <v-col cols="12">
                  <v-text-field
                    v-model="form.open_graph_image_url"
                    label="Open Graph Image URL"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.open_graph_image_url"
                    counter
                    maxlength="500"
                    hint="Default image for social media sharing"
                    persistent-hint
                    clearable
                  />
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-window-item>

        <!-- Integrations Tab -->
        <v-window-item value="integrations">
          <v-card elevation="1">
            <v-card-text>
              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.google_analytics_id"
                    label="Google Analytics ID"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.google_analytics_id"
                    counter
                    maxlength="50"
                    hint="Google Analytics tracking ID (e.g., GA-XXXXXXXXXX)"
                    persistent-hint
                    clearable
                  >
                    <template #prepend-inner>
                      <v-icon color="orange">mdi-google-analytics</v-icon>
                    </template>
                  </v-text-field>
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.google_tag_manager_id"
                    label="Google Tag Manager ID"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.google_tag_manager_id"
                    counter
                    maxlength="50"
                    hint="Google Tag Manager ID (e.g., GTM-XXXXXX)"
                    persistent-hint
                    clearable
                  >
                    <template #prepend-inner>
                      <v-icon color="blue">mdi-tag</v-icon>
                    </template>
                  </v-text-field>
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.facebook_pixel_id"
                    label="Facebook Pixel ID"
                    variant="outlined"
                    density="comfortable"
                    :error-messages="validationErrors.facebook_pixel_id"
                    counter
                    maxlength="50"
                    hint="Facebook Pixel tracking ID"
                    persistent-hint
                    clearable
                  >
                    <template #prepend-inner>
                      <v-icon color="blue-darken-2">mdi-facebook</v-icon>
                    </template>
                  </v-text-field>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-window-item>

        <!-- Features Tab -->
        <v-window-item value="features">
          <v-card elevation="1">
            <v-card-text>
              <v-row>
                <v-col cols="12" md="6">
                  <v-switch
                    v-model="form.show_newsletter_cta"
                    label="Show Newsletter CTA"
                    color="primary"
                    hint="Display newsletter signup call-to-action"
                    persistent-hint
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-switch
                    v-model="form.show_client_logos"
                    label="Show Client Logos"
                    color="primary"
                    hint="Display client logos section"
                    persistent-hint
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-switch
                    v-model="form.show_testimonials"
                    label="Show Testimonials"
                    color="primary"
                    hint="Display testimonials section"
                    persistent-hint
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-switch
                    v-model="form.enable_blog"
                    label="Enable Blog"
                    color="primary"
                    hint="Enable blog functionality"
                    persistent-hint
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-switch
                    v-model="form.enable_comments"
                    label="Enable Comments"
                    color="primary"
                    hint="Enable comment functionality"
                    persistent-hint
                  />
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-window-item>
      </v-window>
    </v-form>
  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, watch, onBeforeUnmount } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useSettings } from '../composables/useSettings'
import { useAuthStore } from '../stores/auth'
import { settingsSchema } from '../validation/settingsSchema'
import type { SiteSettings } from '../types/api'
import { Locale } from '../types/api'
const toast = useToast()
const authStore = useAuthStore()
const { data: settingsData, loading, error, fetchSettings, updateSettings } = useSettings()

// Form state
const formRef = ref()
const isValid = ref(false)
const submitting = ref(false)
const activeTab = ref('general')
const lastSaved = ref<string | null>(null)
const initialFormData = ref<SiteSettings | null>(null)

// Check if user is admin
const isAdmin = computed(() => authStore.user?.role === 'admin')

// Form data
const form = reactive<Partial<SiteSettings>>({
  site_name: '',
  site_tagline: '',
  default_locale: Locale.EN,
  timezone: 'UTC',
  primary_color: '#1976D2',
  secondary_color: '#424242',
  dark_mode_default: false,
  logo_asset_id: undefined,
  favicon_url: '',
  company_name: '',
  support_email: '',
  phone_number: '',
  office_address: '',
  twitter_url: '',
  linkedin_url: '',
  youtube_url: '',
  instagram_url: '',
  default_seo_title: '',
  default_seo_description: '',
  open_graph_image_url: '',
  google_analytics_id: '',
  google_tag_manager_id: '',
  facebook_pixel_id: '',
  show_newsletter_cta: true,
  show_client_logos: true,
  show_testimonials: true,
  enable_blog: false,
  enable_comments: false,
})

// Validation errors
const validationErrors = reactive<Record<string, string>>({})

// Options
const localeOptions = [
  { title: 'English', value: 'en' },
  { title: 'Persian (Farsi)', value: 'fa' },
]

const timezoneOptions = [
  'UTC',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Asia/Dubai',
  'Asia/Tehran',
  'Asia/Tokyo',
]

// Computed
const hasChanges = computed(() => {
  if (!initialFormData.value) return false
  return JSON.stringify(form) !== JSON.stringify(extractFormData(initialFormData.value))
})

// Helper to extract form data from settings
function extractFormData(settings: SiteSettings) {
  return {
    site_name: settings.site_name,
    site_tagline: settings.site_tagline ?? '',
    default_locale: settings.default_locale,
    timezone: settings.timezone,
    primary_color: settings.primary_color,
    secondary_color: settings.secondary_color,
    dark_mode_default: settings.dark_mode_default,
    logo_asset_id: settings.logo_asset_id,
    favicon_url: settings.favicon_url ?? '',
    company_name: settings.company_name ?? '',
    support_email: settings.support_email ?? '',
    phone_number: settings.phone_number ?? '',
    office_address: settings.office_address ?? '',
    twitter_url: settings.twitter_url ?? '',
    linkedin_url: settings.linkedin_url ?? '',
    youtube_url: settings.youtube_url ?? '',
    instagram_url: settings.instagram_url ?? '',
    default_seo_title: settings.default_seo_title ?? '',
    default_seo_description: settings.default_seo_description ?? '',
    open_graph_image_url: settings.open_graph_image_url ?? '',
    google_analytics_id: settings.google_analytics_id ?? '',
    google_tag_manager_id: settings.google_tag_manager_id ?? '',
    facebook_pixel_id: settings.facebook_pixel_id ?? '',
    show_newsletter_cta: settings.show_newsletter_cta,
    show_client_logos: settings.show_client_logos,
    show_testimonials: settings.show_testimonials,
    enable_blog: settings.enable_blog,
    enable_comments: settings.enable_comments,
  }
}

// Format last saved time
function formatLastSaved(timestamp: string) {
  const date = new Date(timestamp)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)

  if (diffMins < 1) return 'just now'
  if (diffMins === 1) return '1 minute ago'
  if (diffMins < 60) return `${diffMins} minutes ago`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours === 1) return '1 hour ago'
  if (diffHours < 24) return `${diffHours} hours ago`
  return date.toLocaleDateString()
}

// Validate form
async function validateForm() {
  Object.keys(validationErrors).forEach((key) => delete validationErrors[key])
  try {
    await settingsSchema.validate(form, { abortEarly: false })
    return true
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'inner' in err) {
      const yupError = err as { inner: Array<{ path?: string; message: string }> }
      yupError.inner.forEach((error) => {
        if (error.path) {
          validationErrors[error.path] = error.message
        }
      })
    }
    return false
  }
}

// Handle submit
async function handleSubmit() {
  const valid = await validateForm()
  if (!valid) {
    toast.error('Please fix validation errors before saving')
    return
  }

  submitting.value = true
  try {
    // Convert empty strings to undefined for optional fields
    const payload: Record<string, unknown> = {}
    Object.entries(form).forEach(([key, value]) => {
      if (value === '') {
        payload[key] = undefined
      } else {
        payload[key] = value
      }
    })

    await updateSettings(payload)
    toast.success('Settings saved successfully')
    lastSaved.value = new Date().toISOString()

    // Update initial form data
    if (settingsData.value) {
      initialFormData.value = { ...settingsData.value }
    }
  } catch (err) {
    console.error('Error saving settings:', err)
    toast.error('Failed to save settings')
  } finally {
    submitting.value = false
  }
}

// Handle reset
function handleReset() {
  if (initialFormData.value) {
    Object.assign(form, extractFormData(initialFormData.value))
    Object.keys(validationErrors).forEach((key) => delete validationErrors[key])
    toast.info('Changes reset')
  }
}

// Watch form for validation
watch(
  form,
  () => {
    validateForm()
  },
  { deep: true }
)

// Clear validation errors when optional fields go blank
watch(() => form.favicon_url, (newVal) => {
  if (!newVal || newVal.trim() === '') {
    delete validationErrors.favicon_url
  }
})

watch(() => form.support_email, (newVal) => {
  if (!newVal || newVal.trim() === '') {
    delete validationErrors.support_email
  }
})

watch(() => form.twitter_url, (newVal) => {
  if (!newVal || newVal.trim() === '') {
    delete validationErrors.twitter_url
  }
})

watch(() => form.linkedin_url, (newVal) => {
  if (!newVal || newVal.trim() === '') {
    delete validationErrors.linkedin_url
  }
})

watch(() => form.youtube_url, (newVal) => {
  if (!newVal || newVal.trim() === '') {
    delete validationErrors.youtube_url
  }
})

watch(() => form.instagram_url, (newVal) => {
  if (!newVal || newVal.trim() === '') {
    delete validationErrors.instagram_url
  }
})

watch(() => form.open_graph_image_url, (newVal) => {
  if (!newVal || newVal.trim() === '') {
    delete validationErrors.open_graph_image_url
  }
})

// Unsaved changes confirmation
onBeforeRouteLeave((to, from, next) => {
  if (hasChanges.value) {
    const answer = window.confirm(
      'You have unsaved changes. Are you sure you want to leave this page?'
    )
    if (answer) {
      next()
    } else {
      next(false)
    }
  } else {
    next()
  }
})

// Browser close confirmation
const handleBeforeUnload = (e: BeforeUnloadEvent) => {
  if (hasChanges.value) {
    e.preventDefault()
    e.returnValue = ''
  }
}

onMounted(async () => {
  if (!isAdmin.value) {
    return
  }

  try {
    await fetchSettings()
    if (settingsData.value) {
      Object.assign(form, extractFormData(settingsData.value))
      initialFormData.value = { ...settingsData.value }
      lastSaved.value = settingsData.value.updated_at
    }
  } catch (err) {
    console.error('Error loading settings:', err)
    toast.error('Failed to load settings')
  }

  window.addEventListener('beforeunload', handleBeforeUnload)
})

onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', handleBeforeUnload)
})
</script>

<style scoped>
.v-window {
  min-height: 500px;
}

/* Mobile responsive tabs and buttons */
@media (max-width: 960px) {
  .v-tabs {
    flex-wrap: wrap;
  }

  .v-btn {
    width: 100%;
    margin-bottom: 8px;
  }

  .d-flex.justify-end {
    flex-direction: column !important;
  }
}

@media (max-width: 600px) {
  .v-window {
    min-height: 300px;
  }

  .text-h4 {
    font-size: 1.5rem !important;
  }

  .v-tabs {
    overflow-x: auto;
  }
}
</style>
