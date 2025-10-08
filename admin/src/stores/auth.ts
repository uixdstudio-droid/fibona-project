import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('access_token'))
  const refreshToken = ref<string | null>(localStorage.getItem('refresh_token'))
  const user = ref<unknown>(null)
  const loading = ref(false)

  const isAuthenticated = computed(() => !!token.value)

  const login = async (email: string, password: string) => {
    loading.value = true
    try {
      const response = await axios.post('/auth/login', {
        email,
        password
      })
      
      token.value = response.data.access_token
      refreshToken.value = response.data.refresh_token
      
      localStorage.setItem('access_token', token.value!)
      localStorage.setItem('refresh_token', refreshToken.value!)
      
      await fetchUserInfo()
      
      return response.data
    } catch (error) {
      console.error('Login failed:', error)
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
      const response = await axios.get('/auth/me', {
        headers: {
          Authorization: `Bearer ${token.value}`
        }
      })
      user.value = response.data
    } catch (error) {
      console.error('Failed to fetch user info:', error)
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
