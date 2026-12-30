import { useQuery } from '@tanstack/react-query'
import { useRef } from 'react'
import { getMenu } from '@/api/menu'
import type { ApiClient } from '@/types'

/**
 * TanStack Query: بيدير «حالة السيرفر» عنا:
 *  - كاش حسب المفتاح ['menu', client]: ارجعي لنفس الطريقة، بتطلع البيانات فوراً
 *  - isLoading / isFetching / error جاهزين
 *  - إعادة المحاولة لحالها إذا فشل الطلب (retry)
 *  - بيلغي الطلب القديم عبر signal
 */
export function useMenuQuery(client: ApiClient, enabled: boolean) {
  const started = useRef(0)

  const query = useQuery({
    queryKey: ['menu', client],
    queryFn: async ({ signal }) => {
      started.current = performance.now()
      const menu = await getMenu(client, signal)
      return { menu, loadedIn: Math.round(performance.now() - started.current) }
    },
    enabled,
    staleTime: 60_000, // دقيقة: خلال هالوقت البيانات «طازة» وما في طلب جديد
    retry: 2,
  })

  return {
    data: query.data?.menu,
    error: query.error,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    loadedIn: query.data?.loadedIn,
    fromCache: query.isSuccess && !query.isFetching && query.isStale === false,
    refetch: () => void query.refetch(),
  }
}
