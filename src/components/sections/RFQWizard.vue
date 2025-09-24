<template>
  <div class="max-w-4xl mx-auto" :dir="isRTL ? 'rtl' : 'ltr'">
    <!-- Progress Bar -->
    <div class="mb-8">
      <div class="flex items-center justify-between">
        <div
          v-for="(step, index) in steps"
          :key="index"
          class="flex items-center"
          :class="isRTL ? 'flex-row-reverse' : ''"
        >
          <div
            class="flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors"
            :class="getStepClasses(index)"
          >
            <Icon
              v-if="index < currentStep"
              name="check"
              class="w-5 h-5"
            />
            <span v-else class="text-sm font-medium">{{ index + 1 }}</span>
          </div>
          <div
            v-if="index < steps.length - 1"
            class="w-16 h-0.5 mx-4"
            :class="index < currentStep ? 'bg-primary-600' : 'bg-gray-300'"
          />
        </div>
      </div>
      <div class="mt-4 text-center">
        <h3 class="text-lg font-semibold text-gray-900">
          {{ $t(`rfq.steps.${steps[currentStep]}`) }}
        </h3>
      </div>
    </div>

    <!-- Step Content -->
    <div class="bg-white rounded-lg shadow-lg p-8">
      <!-- Company Information Step -->
      <CompanyInfoStep
        v-if="currentStep === 0"
        v-model:form-data="formData.companyInfo"
        @next="nextStep"
        @validate="validateStep"
      />

      <!-- Items List Step -->
      <ItemsListStep
        v-if="currentStep === 1"
        v-model:items="formData.items"
        @next="nextStep"
        @previous="previousStep"
        @validate="validateStep"
      />

      <!-- Logistics Step -->
      <LogisticsStep
        v-if="currentStep === 2"
        v-model:logistics="formData.logistics"
        @next="nextStep"
        @previous="previousStep"
        @validate="validateStep"
      />

      <!-- Attachments Step -->
      <AttachmentsStep
        v-if="currentStep === 3"
        v-model:attachments="formData.attachments"
        @next="nextStep"
        @previous="previousStep"
        @validate="validateStep"
      />

      <!-- Confirmation Step -->
      <ConfirmationStep
        v-if="currentStep === 4"
        :form-data="formData"
        @submit="submitRFQ"
        @previous="previousStep"
        @edit="editStep"
      />
    </div>

    <!-- Navigation Buttons -->
    <div class="mt-8 flex justify-between">
      <Button
        v-if="currentStep > 0"
        :text="$t('common.buttons.previous')"
        variant="outline"
        @click="previousStep"
      />
      <div v-else></div>

      <Button
        v-if="currentStep < steps.length - 1"
        :text="$t('common.buttons.next')"
        variant="primary"
        :disabled="!canProceed"
        @click="nextStep"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import Button from '../ui/Button.vue'
import Icon from '../ui/Icon.vue'
import CompanyInfoStep from './RFQSteps/CompanyInfoStep.vue'
import ItemsListStep from './RFQSteps/ItemsListStep.vue'
import LogisticsStep from './RFQSteps/LogisticsStep.vue'
import AttachmentsStep from './RFQSteps/AttachmentsStep.vue'
import ConfirmationStep from './RFQSteps/ConfirmationStep.vue'

const { locale } = useI18n()
const router = useRouter()

const isRTL = computed(() => locale.value === 'fa')

const steps = ['company_info', 'items_list', 'logistics', 'attachments', 'confirmation']
const currentStep = ref(0)
const canProceed = ref(false)

const formData = reactive({
  companyInfo: {
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    website: '',
    address: ''
  },
  items: [],
  logistics: {
    shippingMode: '',
    portPreference: '',
    deliveryAddress: '',
    urgency: '',
    specialRequirements: ''
  },
  attachments: {
    csvFile: null,
    images: []
  },
  consent: false
})

const getStepClasses = (index: number) => {
  if (index < currentStep.value) {
    return 'bg-primary-600 border-primary-600 text-white'
  } else if (index === currentStep.value) {
    return 'bg-primary-100 border-primary-600 text-primary-600'
  } else {
    return 'bg-gray-100 border-gray-300 text-gray-500'
  }
}

const nextStep = () => {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
    canProceed.value = false
  }
}

const previousStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
    canProceed.value = true
  }
}

const validateStep = (isValid: boolean) => {
  canProceed.value = isValid
}

const editStep = (stepIndex: number) => {
  currentStep.value = stepIndex
}

const submitRFQ = async () => {
  try {
    // Generate tracking code
    const trackingCode = `RFQ-${Date.now()}`
    
    // Here you would normally send the data to your API
    console.log('Submitting RFQ:', { ...formData, trackingCode })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Redirect to success page with tracking code
    router.push({
      name: 'rfq-success',
      query: { trackingCode }
    })
  } catch (error) {
    console.error('Error submitting RFQ:', error)
    // Handle error (show notification, etc.)
  }
}
</script>
