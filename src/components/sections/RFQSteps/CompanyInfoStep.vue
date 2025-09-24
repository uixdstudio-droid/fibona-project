<template>
  <div class="space-y-6">
    <div class="text-center mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">
        {{ $t('rfq.company_info.title') }}
      </h2>
      <p class="text-gray-600">
        {{ $t('rfq.company_info.subtitle') }}
      </p>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Company Name -->
        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('rfq.company_info.company_name') }} *
          </label>
          <input
            v-model="localData.companyName"
            type="text"
            :placeholder="$t('rfq.company_info.company_name_placeholder')"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            :class="{ 'border-red-500': errors.companyName }"
            @blur="validateField('companyName')"
          />
          <p v-if="errors.companyName" class="mt-1 text-sm text-red-600">
            {{ errors.companyName }}
          </p>
        </div>

        <!-- Contact Person -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('rfq.company_info.contact_person') }} *
          </label>
          <input
            v-model="localData.contactPerson"
            type="text"
            :placeholder="$t('rfq.company_info.contact_person_placeholder')"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            :class="{ 'border-red-500': errors.contactPerson }"
            @blur="validateField('contactPerson')"
          />
          <p v-if="errors.contactPerson" class="mt-1 text-sm text-red-600">
            {{ errors.contactPerson }}
          </p>
        </div>

        <!-- Email -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('rfq.company_info.email') }} *
          </label>
          <input
            v-model="localData.email"
            type="email"
            :placeholder="$t('rfq.company_info.email_placeholder')"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            :class="{ 'border-red-500': errors.email }"
            @blur="validateField('email')"
          />
          <p v-if="errors.email" class="mt-1 text-sm text-red-600">
            {{ errors.email }}
          </p>
        </div>

        <!-- Phone -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('rfq.company_info.phone') }} *
          </label>
          <input
            v-model="localData.phone"
            type="tel"
            :placeholder="$t('rfq.company_info.phone_placeholder')"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            :class="{ 'border-red-500': errors.phone }"
            @blur="validateField('phone')"
          />
          <p v-if="errors.phone" class="mt-1 text-sm text-red-600">
            {{ errors.phone }}
          </p>
        </div>

        <!-- Website -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('rfq.company_info.website') }}
          </label>
          <input
            v-model="localData.website"
            type="url"
            :placeholder="$t('rfq.company_info.website_placeholder')"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>

        <!-- Address -->
        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('rfq.company_info.address') }} *
          </label>
          <textarea
            v-model="localData.address"
            :placeholder="$t('rfq.company_info.address_placeholder')"
            rows="3"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            :class="{ 'border-red-500': errors.address }"
            @blur="validateField('address')"
          />
          <p v-if="errors.address" class="mt-1 text-sm text-red-600">
            {{ errors.address }}
          </p>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'

interface CompanyInfo {
  companyName: string
  contactPerson: string
  email: string
  phone: string
  website: string
  address: string
}

interface Props {
  formData: CompanyInfo
}

interface Emits {
  (e: 'update:formData', value: CompanyInfo): void
  (e: 'next'): void
  (e: 'validate', isValid: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const { t } = useI18n()

const localData = reactive({ ...props.formData })

const errors = reactive({
  companyName: '',
  contactPerson: '',
  email: '',
  phone: '',
  address: ''
})

// Watch for changes and emit updates
watch(localData, (newData) => {
  emit('update:formData', { ...newData })
  validateForm()
}, { deep: true })

const validateField = (field: keyof typeof errors) => {
  const value = localData[field]
  
  switch (field) {
    case 'companyName':
    case 'contactPerson':
    case 'address':
      errors[field] = value.trim() ? '' : t('rfq.validation.required')
      break
    case 'email':
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      errors[field] = value.trim() ? (emailRegex.test(value) ? '' : t('rfq.validation.email_invalid')) : t('rfq.validation.required')
      break
    case 'phone':
      const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/
      errors[field] = value.trim() ? (phoneRegex.test(value) ? '' : t('rfq.validation.phone_invalid')) : t('rfq.validation.required')
      break
  }
}

const validateForm = () => {
  const requiredFields = ['companyName', 'contactPerson', 'email', 'phone', 'address']
  const isValid = requiredFields.every(field => {
    const value = localData[field as keyof CompanyInfo]
    return value.trim() !== '' && !errors[field as keyof typeof errors]
  })
  
  emit('validate', isValid)
}

const handleSubmit = () => {
  validateForm()
  if (Object.values(errors).every(error => !error)) {
    emit('next')
  }
}
</script>
