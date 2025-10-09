import { ref, type Ref } from 'vue'
import axios from '../lib/axios'
import type {
  Asset,
  AssetUpdate,
  AssetListParams,
  PaginatedResponse,
  PaginationMeta,
} from '../types/api'

interface UseAssetsReturn {
  data: Ref<Asset[] | null>
  loading: Ref<boolean>
  error: Ref<string | null>
  pagination: Ref<PaginationMeta>
  list(params?: AssetListParams): Promise<void>
  get(assetId: number): Promise<Asset | null>
  upload(uploadFile: File): Promise<Asset | null>
  update(assetId: number, assetData: AssetUpdate): Promise<Asset | null>
  generateVariants(assetId: number): Promise<Asset | null>
  remove(assetId: number): Promise<boolean>
}

export function useAssets(): UseAssetsReturn {
  const data = ref<Asset[] | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const pagination = ref<PaginationMeta>({
    page: 1,
    per_page: 10,
    total: 0,
    pages: 0,
  })

  const list = async (params?: AssetListParams) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get<PaginatedResponse<Asset>>('/v1/admin/assets', {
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
      const message = err instanceof Error ? err.message : 'Failed to load assets'
      error.value = message
      console.error('useAssets.list error:', err)
    } finally {
      loading.value = false
    }
  }

  const get = async (id: number): Promise<Asset | null> => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get<Asset>(`/v1/admin/assets/${id}`)
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to load asset'
      error.value = message
      console.error('useAssets.get error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const upload = async (uploadFile: File): Promise<Asset | null> => {
    loading.value = true
    error.value = null
    try {
      const formData = new FormData()
      formData.append('file', uploadFile)

      const response = await axios.post<Asset>('/v1/admin/assets/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to upload asset'
      error.value = message
      console.error('useAssets.upload error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const update = async (assetId: number, assetData: AssetUpdate): Promise<Asset | null> => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.put<Asset>(`/v1/admin/assets/${assetId}`, assetData)
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update asset'
      error.value = message
      console.error('useAssets.update error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const generateVariants = async (assetId: number): Promise<Asset | null> => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.post<Asset>(`/v1/admin/assets/${assetId}/variants`)
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to generate variants'
      error.value = message
      console.error('useAssets.generateVariants error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const remove = async (assetId: number): Promise<boolean> => {
    loading.value = true
    error.value = null
    try {
      await axios.delete(`/v1/admin/assets/${assetId}`)
      return true
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete asset'
      error.value = message
      console.error('useAssets.remove error:', err)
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
    upload,
    update,
    generateVariants,
    remove,
  }
}

