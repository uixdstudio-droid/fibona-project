import { ref, type Ref } from 'vue'
import axios from '../lib/axios'
import { useAuthStore } from '../stores/auth'
import type {
  User,
  UserCreate,
  UserUpdate,
  UserListParams,
  PasswordChange,
  UserToggleStatusResponse,
  PaginatedResponse,
  PaginationMeta,
  MessageResponse,
} from '../types/api'

interface UseUsersReturn {
  data: Ref<User[] | null>
  loading: Ref<boolean>
  error: Ref<string | null>
  pagination: Ref<PaginationMeta>
  list(params?: UserListParams): Promise<void>
  get(id: number): Promise<User | null>
  create(user: UserCreate): Promise<User | null>
  update(id: number, user: UserUpdate): Promise<User | null>
  changePassword(id: number, password: string): Promise<boolean>
  toggleStatus(id: number): Promise<{ success: boolean; is_active?: boolean }>
  remove(id: number): Promise<boolean>
  canModify(userId: number): boolean
}

export function useUsers(): UseUsersReturn {
  const data = ref<User[] | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const pagination = ref<PaginationMeta>({
    page: 1,
    per_page: 10,
    total: 0,
    pages: 0,
  })

  const authStore = useAuthStore()

  // Guardrail: Check if user can modify another user (prevent self-modification)
  const canModify = (userId: number): boolean => {
    return authStore.user?.id !== userId
  }

  const list = async (params?: UserListParams) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get<PaginatedResponse<User>>('/v1/admin/users', {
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
      const message = err instanceof Error ? err.message : 'Failed to load users'
      error.value = message
      console.error('useUsers.list error:', err)
    } finally {
      loading.value = false
    }
  }

  const get = async (id: number): Promise<User | null> => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get<User>(`/v1/admin/users/${id}`)
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to load user'
      error.value = message
      console.error('useUsers.get error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const create = async (user: UserCreate): Promise<User | null> => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.post<User>('/v1/admin/users', user)
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create user'
      error.value = message
      console.error('useUsers.create error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const update = async (id: number, user: UserUpdate): Promise<User | null> => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.put<User>(`/v1/admin/users/${id}`, user)
      return response.data
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update user'
      error.value = message
      console.error('useUsers.update error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const changePassword = async (id: number, password: string): Promise<boolean> => {
    loading.value = true
    error.value = null
    try {
      const payload: PasswordChange = { password }
      await axios.put<MessageResponse>(`/v1/admin/users/${id}/change-password`, payload)
      return true
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to change password'
      error.value = message
      console.error('useUsers.changePassword error:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  const toggleStatus = async (
    id: number
  ): Promise<{ success: boolean; is_active?: boolean }> => {
    // Guardrail: Prevent toggling own status
    if (!canModify(id)) {
      error.value = 'Cannot deactivate your own account'
      return { success: false }
    }

    loading.value = true
    error.value = null
    try {
      const response = await axios.put<UserToggleStatusResponse>(
        `/v1/admin/users/${id}/toggle-status`
      )
      return { success: true, is_active: response.data.is_active }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to toggle user status'
      error.value = message
      console.error('useUsers.toggleStatus error:', err)
      return { success: false }
    } finally {
      loading.value = false
    }
  }

  const remove = async (id: number): Promise<boolean> => {
    // Guardrail: Prevent deleting self
    if (!canModify(id)) {
      error.value = 'Cannot delete your own account'
      return false
    }

    loading.value = true
    error.value = null
    try {
      await axios.delete(`/v1/admin/users/${id}`)
      return true
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete user'
      error.value = message
      console.error('useUsers.remove error:', err)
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
    changePassword,
    toggleStatus,
    remove,
    canModify,
  }
}

