<template>
  <div class="min-h-screen" :dir="isRTL ? 'rtl' : 'ltr'">
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-bold mb-6 font-yekan-fanum">
            {{ $t('about.title') }}
          </h1>
          <p class="text-xl md:text-2xl mb-8 text-primary-100 font-yekan-fanum">
            {{ $t('about.subtitle') }}
          </p>
          <p class="text-lg text-primary-200 max-w-3xl mx-auto">
            {{ $t('about.description') }}
          </p>
        </div>
      </div>
    </section>

    <!-- Mission & Vision Section -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-12">
          <div class="bg-white rounded-2xl shadow-xl p-8">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-6">
              <Icon name="target" class="w-8 h-8 text-primary-600" />
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-4">
              {{ $t('about.mission.title') }}
            </h2>
            <p class="text-gray-600 leading-relaxed">
              {{ $t('about.mission.description') }}
            </p>
          </div>
          
          <div class="bg-white rounded-2xl shadow-xl p-8">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Icon name="eye" class="w-8 h-8 text-blue-600" />
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-4">
              {{ $t('about.vision.title') }}
            </h2>
            <p class="text-gray-600 leading-relaxed">
              {{ $t('about.vision.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {{ $t('about.values.title') }}
          </h2>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heart" class="w-10 h-10 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('about.values.trust.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('about.values.trust.description') }}
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="shield-check" class="w-10 h-10 text-green-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('about.values.quality.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('about.values.quality.description') }}
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="chip" class="w-10 h-10 text-blue-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('about.values.innovation.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('about.values.innovation.description') }}
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="star" class="w-10 h-10 text-purple-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              {{ $t('about.values.commitment.title') }}
            </h3>
            <p class="text-gray-600">
              {{ $t('about.values.commitment.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Timeline Section -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {{ $t('about.timeline.title') }}
          </h2>
        </div>
        
        <div class="relative">
          <div class="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-200"></div>
          
          <div class="space-y-12">
            <div class="flex items-center">
              <div class="w-1/2 pr-8 text-right">
                <div class="bg-white rounded-lg shadow-lg p-6">
                  <h3 class="text-xl font-semibold text-gray-900 mb-2">
                    {{ $t('about.timeline.year2001.title') }}
                  </h3>
                  <p class="text-gray-600">
                    {{ $t('about.timeline.year2001.description') }}
                  </p>
                </div>
              </div>
              <div class="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                2001
              </div>
              <div class="w-1/2 pl-8"></div>
            </div>
            
            <div class="flex items-center">
              <div class="w-1/2 pr-8"></div>
              <div class="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                2005
              </div>
              <div class="w-1/2 pl-8">
                <div class="bg-white rounded-lg shadow-lg p-6">
                  <h3 class="text-xl font-semibold text-gray-900 mb-2">
                    {{ $t('about.timeline.year2005.title') }}
                  </h3>
                  <p class="text-gray-600">
                    {{ $t('about.timeline.year2005.description') }}
                  </p>
                </div>
              </div>
            </div>
            
            <div class="flex items-center">
              <div class="w-1/2 pr-8 text-right">
                <div class="bg-white rounded-lg shadow-lg p-6">
                  <h3 class="text-xl font-semibold text-gray-900 mb-2">
                    {{ $t('about.timeline.year2010.title') }}
                  </h3>
                  <p class="text-gray-600">
                    {{ $t('about.timeline.year2010.description') }}
                  </p>
                </div>
              </div>
              <div class="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                2010
              </div>
              <div class="w-1/2 pl-8"></div>
            </div>
            
            <div class="flex items-center">
              <div class="w-1/2 pr-8"></div>
              <div class="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                2015
              </div>
              <div class="w-1/2 pl-8">
                <div class="bg-white rounded-lg shadow-lg p-6">
                  <h3 class="text-xl font-semibold text-gray-900 mb-2">
                    {{ $t('about.timeline.year2015.title') }}
                  </h3>
                  <p class="text-gray-600">
                    {{ $t('about.timeline.year2015.description') }}
                  </p>
                </div>
              </div>
            </div>
            
            <div class="flex items-center">
              <div class="w-1/2 pr-8 text-right">
                <div class="bg-white rounded-lg shadow-lg p-6">
                  <h3 class="text-xl font-semibold text-gray-900 mb-2">
                    {{ $t('about.timeline.year2020.title') }}
                  </h3>
                  <p class="text-gray-600">
                    {{ $t('about.timeline.year2020.description') }}
                  </p>
                </div>
              </div>
              <div class="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                2020
              </div>
              <div class="w-1/2 pl-8"></div>
            </div>
            
            <div class="flex items-center">
              <div class="w-1/2 pr-8"></div>
              <div class="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                2024
              </div>
              <div class="w-1/2 pl-8">
                <div class="bg-white rounded-lg shadow-lg p-6">
                  <h3 class="text-xl font-semibold text-gray-900 mb-2">
                    {{ $t('about.timeline.year2024.title') }}
                  </h3>
                  <p class="text-gray-600">
                    {{ $t('about.timeline.year2024.description') }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {{ $t('about.team.title') }}
          </h2>
          <p class="text-lg text-gray-600">
            {{ $t('about.team.subtitle') }}
          </p>
        </div>
        
        <div class="grid md:grid-cols-3 gap-8">
          <div class="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div class="w-24 h-24 bg-primary-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Icon name="users" class="w-12 h-12 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">
              {{ $t('about.team.ceo.name') }}
            </h3>
            <p class="text-primary-600 font-medium mb-3">
              {{ $t('about.team.ceo.position') }}
            </p>
            <p class="text-gray-600">
              {{ $t('about.team.ceo.experience') }}
            </p>
          </div>
          
          <div class="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div class="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Icon name="chip" class="w-12 h-12 text-blue-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">
              {{ $t('about.team.cto.name') }}
            </h3>
            <p class="text-blue-600 font-medium mb-3">
              {{ $t('about.team.cto.position') }}
            </p>
            <p class="text-gray-600">
              {{ $t('about.team.cto.experience') }}
            </p>
          </div>
          
          <div class="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div class="w-24 h-24 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Icon name="currency-dollar" class="w-12 h-12 text-green-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">
              {{ $t('about.team.cfo.name') }}
            </h3>
            <p class="text-green-600 font-medium mb-3">
              {{ $t('about.team.cfo.position') }}
            </p>
            <p class="text-gray-600">
              {{ $t('about.team.cfo.experience') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Achievements Section -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {{ $t('about.achievements.title') }}
          </h2>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="text-4xl font-bold text-primary-600 mb-2 font-yekan-fanum">
              {{ $t('about.achievements.clients.number') }}
            </div>
            <p class="text-gray-600">
              {{ $t('about.achievements.clients.description') }}
            </p>
          </div>
          
          <div class="text-center">
            <div class="text-4xl font-bold text-blue-600 mb-2 font-yekan-fanum">
              {{ $t('about.achievements.countries.number') }}
            </div>
            <p class="text-gray-600">
              {{ $t('about.achievements.countries.description') }}
            </p>
          </div>
          
          <div class="text-center">
            <div class="text-4xl font-bold text-green-600 mb-2 font-yekan-fanum">
              {{ $t('about.achievements.years.number') }}
            </div>
            <p class="text-gray-600">
              {{ $t('about.achievements.years.description') }}
            </p>
          </div>
          
          <div class="text-center">
            <div class="text-4xl font-bold text-purple-600 mb-2 font-yekan-fanum">
              {{ $t('about.achievements.orders.number') }}
            </div>
            <p class="text-gray-600">
              {{ $t('about.achievements.orders.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-primary-600">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
          {{ $t('about.cta.title') }}
        </h2>
        <p class="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          {{ $t('about.cta.subtitle') }}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            :text="$t('about.cta.contact_us')" 
            variant="secondary" 
            size="lg" 
            class="font-yekan-fanum"
          />
          <Button 
            :text="$t('about.cta.join_team')" 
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
