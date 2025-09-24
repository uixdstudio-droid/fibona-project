<template>
  <footer class="bg-gray-900 text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Company Info -->
        <div class="col-span-1 md:col-span-2">
          <h3 class="text-lg font-semibold mb-4">cnNBC - بازرگانی مصلا نژاد</h3>
          <p class="text-gray-300 mb-4">کیفیت پایدار، آرامش خیال، شبکه تأمین جهانی</p>
          <div class="space-y-2">
            <p class="text-sm text-gray-400">تهران، خیابان ولیعصر، پلاک 123</p>
            <p class="text-sm text-gray-400">تلفن: 021-12345678</p>
            <p class="text-sm text-gray-400">واتساپ: 09123456789</p>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-md font-semibold mb-4">لینک‌های سریع</h4>
          <ul class="space-y-2">
            <li v-for="item in quickLinks" :key="item.key">
              <RouterLink :to="item.href" class="text-gray-300 hover:text-white text-sm transition-colors">
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h4 class="text-md font-semibold mb-4">تماس با ما</h4>
          <div class="space-y-2">
            <p class="text-sm text-gray-400">info@cnnbc.com</p>
            <p class="text-sm text-gray-400">پشتیبانی 24/7</p>
            <div class="flex space-x-4 mt-4">
              <a href="#" class="text-gray-400 hover:text-white">
                <Icon name="facebook" />
              </a>
              <a href="#" class="text-gray-400 hover:text-white">
                <Icon name="twitter" />
              </a>
              <a href="#" class="text-gray-400 hover:text-white">
                <Icon name="linkedin" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
        &copy; {{ new Date().getFullYear() }} cnNBC - بازرگانی مصلا نژاد. تمام حقوق محفوظ است.
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Icon from '../ui/Icon.vue'

const quickLinks = [
  { key: 'home', href: '/', label: 'خانه' },
  { key: 'process', href: '/process', label: 'فرآیند' },
  { key: 'services', href: '/services', label: 'خدمات' },
  { key: 'suppliers', href: '/suppliers', label: 'شرکای تأمین' },
  { key: 'about', href: '/about', label: 'درباره ما' },
  { key: 'contact', href: '/contact', label: 'تماس' }
]
</script>