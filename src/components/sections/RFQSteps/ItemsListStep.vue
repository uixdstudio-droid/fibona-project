<template>
  <div class="space-y-6">
    <div class="text-center mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">
        {{ $t('rfq.items_list.title') }}
      </h2>
      <p class="text-gray-600">
        {{ $t('rfq.items_list.subtitle') }}
      </p>
    </div>

    <!-- Items List -->
    <div class="space-y-4">
      <div
        v-for="(item, index) in localItems"
        :key="index"
        class="border border-gray-200 rounded-lg p-6 bg-gray-50"
      >
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-semibold text-gray-900">
            {{ $t('rfq.items_list.item_number') }} {{ index + 1 }}
          </h3>
          <Button
            v-if="localItems.length > 1"
            :text="$t('rfq.items_list.remove_item')"
            variant="ghost"
            size="sm"
            @click="removeItem(index)"
          />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- OEM Code -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('rfq.items_list.oem_code') }} *
            </label>
            <input
              v-model="item.oemCode"
              type="text"
              :placeholder="$t('rfq.items_list.oem_code_placeholder')"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              :class="{ 'border-red-500': itemErrors[index]?.oemCode }"
              @blur="validateItem(index, 'oemCode')"
            />
            <p v-if="itemErrors[index]?.oemCode" class="mt-1 text-sm text-red-600">
              {{ itemErrors[index].oemCode }}
            </p>
          </div>

          <!-- Quantity -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('rfq.items_list.quantity') }} *
            </label>
            <input
              v-model.number="item.quantity"
              type="number"
              min="1"
              :placeholder="$t('rfq.items_list.quantity_placeholder')"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              :class="{ 'border-red-500': itemErrors[index]?.quantity }"
              @blur="validateItem(index, 'quantity')"
            />
            <p v-if="itemErrors[index]?.quantity" class="mt-1 text-sm text-red-600">
              {{ itemErrors[index].quantity }}
            </p>
          </div>

          <!-- Unit -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('rfq.items_list.unit') }} *
            </label>
            <select
              v-model="item.unit"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              :class="{ 'border-red-500': itemErrors[index]?.unit }"
              @blur="validateItem(index, 'unit')"
            >
              <option value="">{{ $t('rfq.items_list.unit_placeholder') }}</option>
              <option
                v-for="(label, key) in unitOptions"
                :key="key"
                :value="key"
              >
                {{ label }}
              </option>
            </select>
            <p v-if="itemErrors[index]?.unit" class="mt-1 text-sm text-red-600">
              {{ itemErrors[index].unit }}
            </p>
          </div>

          <!-- Priority -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('rfq.items_list.priority') }}
            </label>
            <select
              v-model="item.priority"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option
                v-for="(label, key) in priorityOptions"
                :key="key"
                :value="key"
              >
                {{ label }}
              </option>
            </select>
          </div>

          <!-- Description -->
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('rfq.items_list.description') }} *
            </label>
            <textarea
              v-model="item.description"
              :placeholder="$t('rfq.items_list.description_placeholder')"
              rows="3"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              :class="{ 'border-red-500': itemErrors[index]?.description }"
              @blur="validateItem(index, 'description')"
            />
            <p v-if="itemErrors[index]?.description" class="mt-1 text-sm text-red-600">
              {{ itemErrors[index].description }}
            </p>
          </div>

          <!-- Notes -->
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              {{ $t('rfq.items_list.notes') }}
            </label>
            <textarea
              v-model="item.notes"
              :placeholder="$t('rfq.items_list.notes_placeholder')"
              rows="2"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Add Item Button -->
    <div class="text-center">
      <Button
        :text="$t('rfq.items_list.add_item')"
        variant="outline"
        @click="addItem"
      />
    </div>

    <!-- Validation Summary -->
    <div v-if="hasErrors" class="bg-red-50 border border-red-200 rounded-lg p-4">
      <p class="text-sm text-red-600">
        {{ $t('rfq.validation.min_items') }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Button from '../../ui/Button.vue'

interface Item {
  oemCode: string
  description: string
  quantity: number
  unit: string
  priority: string
  notes: string
}

interface Props {
  items: Item[]
}

interface Emits {
  (e: 'update:items', value: Item[]): void
  (e: 'next'): void
  (e: 'previous'): void
  (e: 'validate', isValid: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const { t, tm } = useI18n()

const localItems = reactive<Item[]>(props.items.length > 0 ? [...props.items] : [createEmptyItem()])
const itemErrors = reactive<Record<number, Record<string, string>>>({})

const unitOptions = computed(() => {
  try {
    const options = tm('rfq.items_list.unit_options') as Record<string, string>
    return options || {}
  } catch (error) {
    console.error('ItemsList: Error loading unit options', error)
    return {}
  }
})

const priorityOptions = computed(() => {
  try {
    const options = tm('rfq.items_list.priority_options') as Record<string, string>
    return options || {}
  } catch (error) {
    console.error('ItemsList: Error loading priority options', error)
    return {}
  }
})

const hasErrors = computed(() => {
  return localItems.length === 0 || Object.keys(itemErrors).some(index => Object.keys(itemErrors[Number(index)]).length > 0)
})

function createEmptyItem(): Item {
  return {
    oemCode: '',
    description: '',
    quantity: 1,
    unit: '',
    priority: 'medium',
    notes: ''
  }
}

const addItem = () => {
  localItems.push(createEmptyItem())
}

const removeItem = (index: number) => {
  localItems.splice(index, 1)
  delete itemErrors[index]
  validateForm()
}

const validateItem = (index: number, field: keyof Item) => {
  const item = localItems[index]
  if (!itemErrors[index]) {
    itemErrors[index] = {}
  }

  switch (field) {
    case 'oemCode':
    case 'description':
    case 'unit':
      itemErrors[index][field] = item[field].trim() ? '' : t('rfq.validation.required')
      break
    case 'quantity':
      itemErrors[index][field] = item[field] > 0 ? '' : t('rfq.validation.quantity_positive')
      break
  }
}

const validateForm = () => {
  const isValid = localItems.length > 0 && localItems.every((item, index) => {
    return item.oemCode.trim() && 
           item.description.trim() && 
           item.unit.trim() && 
           item.quantity > 0 &&
           !itemErrors[index]?.oemCode &&
           !itemErrors[index]?.description &&
           !itemErrors[index]?.unit &&
           !itemErrors[index]?.quantity
  })
  
  emit('validate', isValid)
}

// Watch for changes and emit updates
watch(localItems, (newItems) => {
  emit('update:items', [...newItems])
  validateForm()
}, { deep: true })

// Initial validation
validateForm()
</script>
