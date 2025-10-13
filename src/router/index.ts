import { createRouter, createWebHistory } from 'vue-router'
import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'
import i18n from '../plugins/i18n'

// Define the base routes that will be duplicated for each language
const baseRoutes = [
  {
    path: '',
    name: 'home',
    component: () => import('../pages/Home.vue'),
  },
  {
    path: 'process',
    name: 'process',
    component: () => import('../pages/Process.vue'),
  },
  {
    path: 'services',
    name: 'services',
    component: () => import('../pages/Services.vue'),
  },
  {
    path: 'services/:slug',
    name: 'service-detail',
    component: () => import('../pages/ServiceDetail.vue'),
  },
  {
    path: 'about',
    name: 'about',
    component: () => import('../pages/About.vue'),
  },
  {
    path: 'contact',
    name: 'contact',
    component: () => import('../pages/Contact.vue'),
  },
  {
    path: 'downloads',
    name: 'downloads',
    component: () => import('../pages/Downloads.vue'),
  },
]

// Create routes for each language
const routes = [
  // Default routes (without language prefix) - redirect to Persian
  ...baseRoutes.map(route => ({
    ...route,
    path: `/${route.path}`,
    name: route.name,
    component: route.component,
    beforeEnter: (
      to: RouteLocationNormalized,
      from: RouteLocationNormalized,
      next: NavigationGuardNext
    ) => {
      // Redirect to Persian version
      next(`/fa${to.path}`)
    }
  })),

  // Persian routes
  ...baseRoutes.map(route => ({
    ...route,
    path: `/fa/${route.path}`,
    name: `fa-${route.name}`,
    component: route.component,
    meta: { locale: 'fa' }
  })),

  // English routes
  ...baseRoutes.map(route => ({
    ...route,
    path: `/en/${route.path}`,
    name: `en-${route.name}`,
    component: route.component,
    meta: { locale: 'en' }
  })),
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // If the user clicked the back button, restore the previous scroll position
    if (savedPosition) {
      return savedPosition
    }
    // If there's a hash in the URL, scroll to that element
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    // Otherwise, scroll to the top of the page
    return { top: 0, behavior: 'smooth' }
  },
})

// Navigation guard to set locale based on route
router.beforeEach((to, from, next) => {
  const locale = (to.meta.locale as 'fa' | 'en') || 'fa'

  // Set the locale in the i18n instance using the proper API
  if (i18n.global.locale.value !== locale) {
    i18n.global.locale.value = locale
  }

  // Also set document direction and language
  document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr'
  document.documentElement.lang = locale

  next()
})

export default router
