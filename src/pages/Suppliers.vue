<template>
  <div class="min-h-screen" :dir="isRTL ? 'rtl' : 'ltr'">
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-bold mb-6 font-yekan-fanum">
            {{ $t('suppliers.title') }}
          </h1>
          <p class="text-xl md:text-2xl mb-8 text-primary-100 font-yekan-fanum">
            {{ $t('suppliers.subtitle') }}
          </p>
          <p class="text-lg text-primary-200 max-w-3xl mx-auto">
            {{ $t('suppliers.description') }}
          </p>
        </div>
      </div>
    </section>

    <!-- Featured Partner Section -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {{ $t('suppliers.featured_partner.title') }}
          </h2>
        </div>
        
        <div class="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div class="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">
                {{ $t('suppliers.featured_partner.name') }}
              </h3>
              <div class="space-y-3 mb-6">
                <div class="flex items-center">
                  <Icon name="location" class="w-5 h-5 text-primary-600 mr-3" />
                  <span class="text-gray-600">{{ $t('suppliers.featured_partner.location') }}</span>
                </div>
                <div class="flex items-center">
                  <Icon name="briefcase" class="w-5 h-5 text-primary-600 mr-3" />
                  <span class="text-gray-600">{{ $t('suppliers.featured_partner.specialization') }}</span>
                </div>
                <div class="flex items-center">
                  <Icon name="globe" class="w-5 h-5 text-primary-600 mr-3" />
                  <span class="text-gray-600">{{ $t('suppliers.featured_partner.website') }}</span>
                </div>
              </div>
              <p class="text-gray-700 leading-relaxed">
                {{ $t('suppliers.featured_partner.description') }}
              </p>
            </div>
            <div class="bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl p-8 text-center">
              <div class="w-24 h-24 bg-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Icon name="building" class="w-12 h-12 text-white" />
              </div>
              <h4 class="text-xl font-semibold text-gray-900 mb-2">
                {{ $t('suppliers.featured_partner.name') }}
              </h4>
              <p class="text-primary-700">
                {{ $t('suppliers.featured_partner.specialization') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {{ $t('suppliers.categories.title') }}
          </h2>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Icon name="cog" class="w-8 h-8 text-blue-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('suppliers.categories.industrial.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('suppliers.categories.industrial.description') }}
            </p>
          </div>
          
          <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Icon name="chip" class="w-8 h-8 text-green-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('suppliers.categories.electronics.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('suppliers.categories.electronics.description') }}
            </p>
          </div>
          
          <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center mb-4">
              <Icon name="car" class="w-8 h-8 text-red-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('suppliers.categories.automotive.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('suppliers.categories.automotive.description') }}
            </p>
          </div>
          
          <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Icon name="shirt" class="w-8 h-8 text-purple-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('suppliers.categories.textiles.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('suppliers.categories.textiles.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Benefits Section -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {{ $t('suppliers.benefits.title') }}
          </h2>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="shield-check" class="w-10 h-10 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('suppliers.benefits.quality.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('suppliers.benefits.quality.description') }}
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="currency-dollar" class="w-10 h-10 text-green-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('suppliers.benefits.price.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('suppliers.benefits.price.description') }}
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="truck" class="w-10 h-10 text-blue-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('suppliers.benefits.delivery.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('suppliers.benefits.delivery.description') }}
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="support" class="w-10 h-10 text-purple-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('suppliers.benefits.support.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('suppliers.benefits.support.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {{ $t('suppliers.process.title') }}
          </h2>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              1
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('suppliers.process.step1.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('suppliers.process.step1.description') }}
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              2
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('suppliers.process.step2.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('suppliers.process.step2.description') }}
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              3
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('suppliers.process.step3.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('suppliers.process.step3.description') }}
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              4
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('suppliers.process.step4.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('suppliers.process.step4.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-primary-600">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
          {{ $t('suppliers.cta.title') }}
        </h2>
        <p class="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          {{ $t('suppliers.cta.subtitle') }}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            :text="$t('suppliers.cta.contact_us')"
            variant="secondary" 
            size="lg" 
            class="font-yekan-fanum"
          />
          <Button 
            :text="$t('suppliers.cta.get_quote')"
            variant="outline" 
            size="lg" 
            class="font-yekan-fanum border-white text-white hover:bg-white hover:text-primary-600"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Button from '@/components/ui/Button.vue'
import Icon from '@/components/ui/Icon.vue'

const { locale } = useI18n()
const isRTL = computed(() => locale.value === 'fa')
</script>
