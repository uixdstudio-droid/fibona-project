import { ref, type Ref } from 'vue'
import axios from '../lib/axios'
import type {
  Service,
  ServiceCreate,
  ServiceUpdate,
  ServiceListParams,
  PaginatedResponse,
  PaginationMeta,
} from '../types/api'

interface UseServicesReturn {
  data: Ref<Service[] | null>
  loading: Ref<boolean>
  error: Ref<string | null>
  pagination: Ref<PaginationMeta>
  list(params?: ServiceListParams): Promise<void>
  get(id: number | string): Promise<Service | null>
  create(service: ServiceCreate): Promise<Service | null>
  update(id: number, service: ServiceUpdate): Promise<Service | null>
  remove(id: number): Promise<boolean>
}

export function useServices(): UseServicesReturn {
  const data = ref<Service[] | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const pagination = ref<PaginationMeta>({
    page: 1,
    per_page: 10,
    total: 0,
    pages: 0,
  })

  const list = async (params?: ServiceListParams) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get<PaginatedResponse<Service>>('/v1/admin/services', {
        params,
      })
      data.value = response.data.items
      pagination.value = {
        page: response.data.page,
        per_page: response.data.per_page,
        total: response.data.total,
        pages: response.data.pages,
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to load services'
      error.value = message
      console.error('useServices.list error:', err)
    } finally {
      loading.value = false
    }
  }

  const get = async (id: number | string): Promise<Service | null> => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get<Service>(`/v1/admin/services/${id}`)
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to load service'
      error.value = message
      console.error('useServices.get error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const create = async (service: ServiceCreate): Promise<Service | null> => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.post<Service>('/v1/admin/services', service)
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create service'
      error.value = message
      console.error('useServices.create error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const update = async (id: number, service: ServiceUpdate): Promise<Service | null> => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.put<Service>(`/v1/admin/services/${id}`, service)
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update service'
      error.value = message
      console.error('useServices.update error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const remove = async (id: number): Promise<boolean> => {
    loading.value = true
    error.value = null
    try {
      await axios.delete(`/v1/admin/services/${id}`)
      return true
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete service'
      error.value = message
      console.error('useServices.remove error:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    loading,
    error,
    pagination,
    list,
    get,
    create,
    update,
    remove,
  }
}

