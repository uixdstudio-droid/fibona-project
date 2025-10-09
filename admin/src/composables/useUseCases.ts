import { ref, type Ref } from 'vue'
import axios from '../lib/axios'
import type {
  UseCase,
  UseCaseCreate,
  UseCaseUpdate,
  UseCaseListParams,
  PaginatedResponse,
  PaginationMeta,
} from '../types/api'

interface UseUseCasesReturn {
  data: Ref<UseCase[] | null>
  loading: Ref<boolean>
  error: Ref<string | null>
  pagination: Ref<PaginationMeta>
  list(params?: UseCaseListParams): Promise<void>
  get(id: number | string): Promise<UseCase | null>
  create(useCase: UseCaseCreate): Promise<UseCase | null>
  update(id: number | string, useCase: UseCaseUpdate): Promise<UseCase | null>
  remove(id: number): Promise<boolean>
}

export function useUseCases(): UseUseCasesReturn {
  const data = ref<UseCase[] | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const pagination = ref<PaginationMeta>({
    page: 1,
    per_page: 10,
    total: 0,
    pages: 0,
  })

  const list = async (params?: UseCaseListParams) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get<PaginatedResponse<UseCase>>('/v1/admin/use-cases', {
        params,
      })
      // Backend enriches items with thumbnail_url
      data.value = response.data.items
      pagination.value = {
        page: response.data.page,
        per_page: response.data.per_page,
        total: response.data.total,
        pages: response.data.pages,
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to load use cases'
      error.value = message
      console.error('useUseCases.list error:', err)
    } finally {
      loading.value = false
    }
  }

  const get = async (id: number | string): Promise<UseCase | null> => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get<UseCase>(`/v1/admin/use-cases/${id}`)
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to load use case'
      error.value = message
      console.error('useUseCases.get error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const create = async (useCase: UseCaseCreate): Promise<UseCase | null> => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.post<UseCase>('/v1/admin/use-cases', useCase)
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create use case'
      error.value = message
      console.error('useUseCases.create error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const update = async (
    id: number | string,
    useCase: UseCaseUpdate
  ): Promise<UseCase | null> => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.put<UseCase>(`/v1/admin/use-cases/${id}`, useCase)
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update use case'
      error.value = message
      console.error('useUseCases.update error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const remove = async (id: number): Promise<boolean> => {
    loading.value = true
    error.value = null
    try {
      await axios.delete(`/v1/admin/use-cases/${id}`)
      return true
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete use case'
      error.value = message
      console.error('useUseCases.remove error:', err)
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

