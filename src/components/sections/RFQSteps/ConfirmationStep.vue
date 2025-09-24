<template>
  <div class="space-y-6">
    <div class="text-center mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">
        {{ $t('rfq.confirmation.title') }}
      </h2>
      <p class="text-gray-600">
        {{ $t('rfq.confirmation.review_info') }}
      </p>
    </div>

    <div class="space-y-8">
      <!-- Company Information Review -->
      <div class="border border-gray-200 rounded-lg p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">
          {{ $t('rfq.company_info.title') }}
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span class="font-medium text-gray-700">{{ $t('rfq.company_info.company_name') }}:</span>
            <p class="text-gray-900">{{ formData.companyInfo.companyName }}</p>
          </div>
          <div>
            <span class="font-medium text-gray-700">{{ $t('rfq.company_info.contact_person') }}:</span>
            <p class="text-gray-900">{{ formData.companyInfo.contactPerson }}</p>
          </div>
          <div>
            <span class="font-medium text-gray-700">{{ $t('rfq.company_info.email') }}:</span>
            <p class="text-gray-900">{{ formData.companyInfo.email }}</p>
          </div>
          <div>
            <span class="font-medium text-gray-700">{{ $t('rfq.company_info.phone') }}:</span>
            <p class="text-gray-900">{{ formData.companyInfo.phone }}</p>
          </div>
          <div v-if="formData.companyInfo.website" class="md:col-span-2">
            <span class="font-medium text-gray-700">{{ $t('rfq.company_info.website') }}:</span>
            <p class="text-gray-900">{{ formData.companyInfo.website }}</p>
          </div>
          <div class="md:col-span-2">
            <span class="font-medium text-gray-700">{{ $t('rfq.company_info.address') }}:</span>
            <p class="text-gray-900">{{ formData.companyInfo.address }}</p>
          </div>
        </div>
        <div class="mt-4">
          <Button
            :text="$t('rfq.confirmation.edit_info')"
            variant="outline"
            size="sm"
            @click="editStep(0)"
          />
        </div>
      </div>

      <!-- Items List Review -->
      <div class="border border-gray-200 rounded-lg p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">
          {{ $t('rfq.items_list.title') }} ({{ formData.items.length }} {{ $t('rfq.items_list.items') }})
        </h3>
        <div class="space-y-4">
          <div
            v-for="(item, index) in formData.items"
            :key="index"
            class="bg-gray-50 rounded-lg p-4"
          >
            <div class="flex justify-between items-start mb-2">
              <h4 class="font-medium text-gray-900">
                {{ $t('rfq.items_list.item_number') }} {{ index + 1 }}
              </h4>
              <span class="text-sm text-gray-500">{{ item.priority }}</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              <div>
                <span class="font-medium text-gray-700">{{ $t('rfq.items_list.oem_code') }}:</span>
                <p class="text-gray-900">{{ item.oemCode }}</p>
              </div>
              <div>
                <span class="font-medium text-gray-700">{{ $t('rfq.items_list.quantity') }}:</span>
                <p class="text-gray-900">{{ item.quantity }} {{ item.unit }}</p>
              </div>
              <div class="md:col-span-2">
                <span class="font-medium text-gray-700">{{ $t('rfq.items_list.description') }}:</span>
                <p class="text-gray-900">{{ item.description }}</p>
              </div>
              <div v-if="item.notes" class="md:col-span-2">
                <span class="font-medium text-gray-700">{{ $t('rfq.items_list.notes') }}:</span>
                <p class="text-gray-900">{{ item.notes }}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-4">
          <Button
            :text="$t('rfq.confirmation.edit_info')"
            variant="outline"
            size="sm"
            @click="editStep(1)"
          />
        </div>
      </div>

      <!-- Logistics Review -->
      <div class="border border-gray-200 rounded-lg p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">
          {{ $t('rfq.logistics.title') }}
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span class="font-medium text-gray-700">{{ $t('rfq.logistics.shipping_mode') }}:</span>
            <p class="text-gray-900">{{ getShippingModeLabel(formData.logistics.shippingMode) }}</p>
          </div>
          <div>
            <span class="font-medium text-gray-700">{{ $t('rfq.logistics.urgency') }}:</span>
            <p class="text-gray-900">{{ getUrgencyLabel(formData.logistics.urgency) }}</p>
          </div>
          <div v-if="formData.logistics.portPreference">
            <span class="font-medium text-gray-700">{{ $t('rfq.logistics.port_preference') }}:</span>
            <p class="text-gray-900">{{ formData.logistics.portPreference }}</p>
          </div>
          <div class="md:col-span-2">
            <span class="font-medium text-gray-700">{{ $t('rfq.logistics.delivery_address') }}:</span>
            <p class="text-gray-900">{{ formData.logistics.deliveryAddress }}</p>
          </div>
          <div v-if="formData.logistics.specialRequirements" class="md:col-span-2">
            <span class="font-medium text-gray-700">{{ $t('rfq.logistics.special_requirements') }}:</span>
            <p class="text-gray-900">{{ formData.logistics.specialRequirements }}</p>
          </div>
        </div>
        <div class="mt-4">
          <Button
            :text="$t('rfq.confirmation.edit_info')"
            variant="outline"
            size="sm"
            @click="editStep(2)"
          />
        </div>
      </div>

      <!-- Attachments Review -->
      <div v-if="hasAttachments" class="border border-gray-200 rounded-lg p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">
          {{ $t('rfq.attachments.title') }}
        </h3>
        <div class="space-y-2 text-sm">
          <div v-if="formData.attachments.csvFile">
            <span class="font-medium text-gray-700">CSV:</span>
            <p class="text-gray-900">📄 {{ formData.attachments.csvFile.name }}</p>
          </div>
          <div v-if="formData.attachments.images.length > 0">
            <span class="font-medium text-gray-700">{{ $t('rfq.attachments.images') }}:</span>
            <p class="text-gray-900">
              {{ formData.attachments.images.length }} {{ $t('rfq.attachments.files') }}
            </p>
          </div>
        </div>
        <div class="mt-4">
          <Button
            :text="$t('rfq.confirmation.edit_info')"
            variant="outline"
            size="sm"
            @click="editStep(3)"
          />
        </div>
      </div>

      <!-- Consent Section -->
      <div class="border border-gray-200 rounded-lg p-6">
        <div class="flex items-start space-x-3" :class="isRTL ? 'space-x-reverse' : ''">
          <input
            id="consent"
            v-model="localConsent"
            type="checkbox"
            class="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
          />
          <label for="consent" class="text-sm text-gray-700">
            {{ $t('rfq.confirmation.consent_text') }}
            <a href="#" class="text-primary-600 hover:text-primary-500 underline">
              {{ $t('rfq.confirmation.terms_conditions') }}
            </a>
            {{ $t('rfq.confirmation.and') }}
            <a href="#" class="text-primary-600 hover:text-primary-500 underline">
              {{ $t('rfq.confirmation.privacy_policy') }}
            </a>
          </label>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Button from '../../ui/Button.vue'

interface FormData {
  companyInfo: {
    companyName: string
    contactPerson: string
    email: string
    phone: string
    website: string
    address: string
  }
  items: Array<{
    oemCode: string
    description: string
    quantity: number
    unit: string
    priority: string
    notes: string
  }>
  logistics: {
    shippingMode: string
    portPreference: string
    deliveryAddress: string
    urgency: string
    specialRequirements: string
  }
  attachments: {
    csvFile: File | null
    images: File[]
  }
}

interface Props {
  formData: FormData
}

interface Emits {
  (e: 'submit'): void
  (e: 'previous'): void
  (e: 'edit', stepIndex: number): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const { t, tm, locale } = useI18n()

const isRTL = computed(() => locale.value === 'fa')
const localConsent = ref(false)

const hasAttachments = computed(() => {
  return props.formData.attachments.csvFile !== null || props.formData.attachments.images.length > 0
})

const getShippingModeLabel = (mode: string) => {
  try {
    const options = tm('rfq.logistics.shipping_options') as Record<string, string>
    return (options && options[mode]) || mode
  } catch (error) {
    console.error('Confirmation: Error loading shipping options', error)
    return mode
  }
}

const getUrgencyLabel = (urgency: string) => {
  try {
    const options = tm('rfq.logistics.urgency_options') as Record<string, string>
    return (options && options[urgency]) || urgency
  } catch (error) {
    console.error('Confirmation: Error loading urgency options', error)
    return urgency
  }
}

const handleSubmit = () => {
  if (localConsent.value) {
    emit('submit')
  }
}
</script>
