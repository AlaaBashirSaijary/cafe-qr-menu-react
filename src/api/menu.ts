import { http, wait } from './http'
import type { ApiClient, Menu } from '@/types'

const MENU_PATH = 'api/menu.json'

/**
 * الطريقة الأولى: fetch
 * موجودة بالمتصفح بدون أي مكتبة، بس:
 *  - لازم نتأكد بنفسنا من response.ok (fetch ما بترمي خطأ على 404 أو 500)
 *  - لازم نحوّل الرد لـ JSON بإيدنا بـ response.json()
 */
export async function getMenuWithFetch(signal?: AbortSignal): Promise<Menu> {
  await wait()
  const response = await fetch(`${import.meta.env.BASE_URL}${MENU_PATH}`, { signal })
  if (!response.ok) {
    throw new Error(`fetch: السيرفر رجّع ${response.status}`)
  }
  return (await response.json()) as Menu
}

/**
 * الطريقة التانية: axios
 *  - بيحوّل JSON لحاله (response.data)
 *  - بيرمي خطأ لحاله إذا الحالة مو 2xx
 *  - فيه baseURL و timeout و interceptors من http.ts
 */
export async function getMenuWithAxios(signal?: AbortSignal): Promise<Menu> {
  await wait()
  const { data } = await http.get<Menu>(MENU_PATH, { signal })
  return data
}

/** منختار الطريقة حسب الزر يلي بالشاشة */
export const getMenu = (client: ApiClient, signal?: AbortSignal) =>
  client === 'fetch' ? getMenuWithFetch(signal) : getMenuWithAxios(signal)
