import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from '../lib/axios'

interface User {
  id: number
  email: string
  role: string
  first_name?: string
  last_name?: string
  is_active: boolean
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('access_token'))
  const refreshToken = ref<string | null>(localStorage.getItem('refresh_token'))
  const user = ref<User | null>(null)
  const loading = ref(false)

  const isAuthenticated = computed(() => !!token.value)

  const login = async (email: string, password: string) => {
    loading.value = true
    try {
      const response = await axios.post('/v1/auth/login', {
        email,
        password
      })

      token.value = response.data.access_token
      refreshToken.value = response.data.refresh_token

      localStorage.setItem('access_token', token.value!)
      localStorage.setItem('refresh_token', refreshToken.value!)

      await fetchUserInfo()

      return response.data
    } catch (error: unknown) {
      console.error('Login failed:', error)
      // Clear any partial state
      token.value = null
      refreshToken.value = null
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      throw error
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    token.value = null
    refreshToken.value = null
    user.value = null

    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
  }

  const fetchUserInfo = async () => {
    if (!token.value) return

    try {
      const response = await axios.get('/v1/auth/me')
      user.value = response.data
    } catch (error) {
      console.error('Failed to fetch user info:', error)
      // Clear invalid token
      token.value = null
      refreshToken.value = null
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
    }
  }

  const checkAuth = () => {
    if (token.value) {
      fetchUserInfo()
    }
  }

  return {
    token,
    refreshToken,
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    fetchUserInfo,
    checkAuth
  }
})
