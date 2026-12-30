import { API_URL, ApiError, http } from './http'
import type { ApiClient, ApiResponse, Product } from '@/types'

/**
 * الطريقة الأولى: fetch
 * موجودة بالمتصفح بدون أي مكتبة، بس:
 *  - fetch ما بترمي خطأ على 404 أو 500، فلازم نفحص response.ok بإيدنا
 *  - لازم نحوّل الرد لـ JSON بإيدنا بـ response.json()
 */
export async function getMenuWithFetch(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(`${API_URL}/menu`, { signal, headers: { Accept: 'application/json' } })
  if (!response.ok) {
    throw new ApiError(`fetch: السيرفر رجّع ${response.status}`, response.status)
  }
  const json = (await response.json()) as ApiResponse<Product[]>
  return json.data
}

/**
 * الطريقة التانية: axios
 *  - بيحوّل JSON لحاله (response.data)
 *  - بيرمي خطأ لحاله إذا الحالة مو 2xx
 *  - فيه baseURL و timeout و interceptors من http.ts
 */
export async function getMenuWithAxios(signal?: AbortSignal): Promise<Product[]> {
  const { data } = await http.get<ApiResponse<Product[]>>('/menu', { signal })
  return data.data
}

/** منختار الطريقة حسب الزر يلي بالشاشة */
export const getMenu = (client: ApiClient, signal?: AbortSignal) =>
  client === 'fetch' ? getMenuWithFetch(signal) : getMenuWithAxios(signal)
