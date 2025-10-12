import axios from 'axios'

const resolveBaseURL = () => {
  const explicit = import.meta.env.VITE_API_BASE_URL
  if (explicit && explicit.trim().length > 0) {
    return explicit
  }

  if (import.meta.env.DEV) {
    return 'http://localhost:8000/api'
  }

  if (!import.meta.env.DEV && typeof window !== 'undefined') {
    const origin = window.location.origin
    if (/localhost:3001$/.test(origin)) {
      return 'http://localhost:8000/api'
    }
  }

  return '/api'
}

const axiosInstance = axios.create({
  baseURL: resolveBaseURL(),
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear tokens and redirect to login
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      if (typeof window !== 'undefined') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export default axiosInstance
