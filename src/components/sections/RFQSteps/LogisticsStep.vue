<template>
  <div class="space-y-6">
    <div class="text-center mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">
        {{ $t('rfq.logistics.title') }}
      </h2>
      <p class="text-gray-600">
        {{ $t('rfq.logistics.subtitle') }}
      </p>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Shipping Mode -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('rfq.logistics.shipping_mode') }} *
          </label>
          <select
            v-model="localData.shippingMode"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            :class="{ 'border-red-500': errors.shippingMode }"
            @blur="validateField('shippingMode')"
          >
            <option value="">{{ $t('rfq.logistics.shipping_mode_placeholder') }}</option>
            <option
              v-for="(label, key) in shippingOptions"
              :key="key"
              :value="key"
            >
              {{ label }}
            </option>
          </select>
          <p v-if="errors.shippingMode" class="mt-1 text-sm text-red-600">
            {{ errors.shippingMode }}
          </p>
        </div>

        <!-- Urgency -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('rfq.logistics.urgency') }} *
          </label>
          <select
            v-model="localData.urgency"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            :class="{ 'border-red-500': errors.urgency }"
            @blur="validateField('urgency')"
          >
            <option value="">{{ $t('rfq.logistics.urgency_placeholder') }}</option>
            <option
              v-for="(label, key) in urgencyOptions"
              :key="key"
              :value="key"
            >
              {{ label }}
            </option>
          </select>
          <p v-if="errors.urgency" class="mt-1 text-sm text-red-600">
            {{ errors.urgency }}
          </p>
        </div>

        <!-- Port Preference -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('rfq.logistics.port_preference') }}
          </label>
          <input
            v-model="localData.portPreference"
            type="text"
            :placeholder="$t('rfq.logistics.port_preference_placeholder')"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>

        <!-- Delivery Address -->
        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('rfq.logistics.delivery_address') }} *
          </label>
          <textarea
            v-model="localData.deliveryAddress"
            :placeholder="$t('rfq.logistics.delivery_address_placeholder')"
            rows="3"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            :class="{ 'border-red-500': errors.deliveryAddress }"
            @blur="validateField('deliveryAddress')"
          />
          <p v-if="errors.deliveryAddress" class="mt-1 text-sm text-red-600">
            {{ errors.deliveryAddress }}
          </p>
        </div>

        <!-- Special Requirements -->
        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            {{ $t('rfq.logistics.special_requirements') }}
          </label>
          <textarea
            v-model="localData.specialRequirements"
            :placeholder="$t('rfq.logistics.special_requirements_placeholder')"
            rows="3"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>

      <!-- Shipping Mode Info -->
      <div v-if="localData.shippingMode" class="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 class="font-semibold text-blue-900 mb-2">
          {{ $t('rfq.logistics.shipping_info_title') }}
        </h4>
        <p class="text-sm text-blue-800">
          {{ getShippingInfo(localData.shippingMode) }}
        </p>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'

interface LogisticsInfo {
  shippingMode: string
  portPreference: string
  deliveryAddress: string
  urgency: string
  specialRequirements: string
}

interface Props {
  logistics: LogisticsInfo
}

interface Emits {
  (e: 'update:logistics', value: LogisticsInfo): void
  (e: 'next'): void
  (e: 'previous'): void
  (e: 'validate', isValid: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const { t, tm } = useI18n()

const localData = reactive({ ...props.logistics })

const errors = reactive({
  shippingMode: '',
  deliveryAddress: '',
  urgency: ''
})

const shippingOptions = computed(() => {
  try {
    const options = tm('rfq.logistics.shipping_options') as Record<string, string>
    return options || {}
  } catch (error) {
    console.error('Logistics: Error loading shipping options', error)
    return {}
  }
})

const urgencyOptions = computed(() => {
  try {
    const options = tm('rfq.logistics.urgency_options') as Record<string, string>
    return options || {}
  } catch (error) {
    console.error('Logistics: Error loading urgency options', error)
    return {}
  }
})

const getShippingInfo = (mode: string) => {
  const infoMap: Record<string, string> = {
    fcl: t('rfq.logistics.shipping_info.fcl'),
    lcl: t('rfq.logistics.shipping_info.lcl'),
    air: t('rfq.logistics.shipping_info.air'),
    land: t('rfq.logistics.shipping_info.land')
  }
  return infoMap[mode] || ''
}

// Watch for changes and emit updates
watch(localData, (newData) => {
  emit('update:logistics', { ...newData })
  validateForm()
}, { deep: true })

const validateField = (field: keyof typeof errors) => {
  const value = localData[field as keyof LogisticsInfo]
  
  switch (field) {
    case 'shippingMode':
    case 'deliveryAddress':
    case 'urgency':
      errors[field] = value.trim() ? '' : t('rfq.validation.required')
      break
  }
}

const validateForm = () => {
  const requiredFields = ['shippingMode', 'deliveryAddress', 'urgency']
  const isValid = requiredFields.every(field => {
    const value = localData[field as keyof LogisticsInfo]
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
