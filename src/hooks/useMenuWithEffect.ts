import { useCallback, useEffect, useState } from 'react'
import { getMenu } from '@/api/menu'
import type { ApiClient, Product } from '@/types'

/**
 * الطريقة «الكلاسيكية»: useState + useEffect
 * منكتب بإيدنا: حالة التحميل، الخطأ، إلغاء الطلب القديم، وإعادة المحاولة.
 * هاد بالظبط الشغل يلي TanStack Query بيعمله عنا (شوف useMenuQuery).
 */
export function useMenuWithEffect(client: ApiClient, enabled: boolean) {
  const [data, setData] = useState<Product[]>()
  const [error, setError] = useState<Error | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [loadedIn, setLoadedIn] = useState<number>()
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!enabled) return

    // AbortController: إذا المستخدم غيّر الطريقة قبل ما يخلص الطلب، منلغي القديم
    const controller = new AbortController()
    const started = performance.now()
    setIsLoading(true)
    setError(null)

    getMenu(client, controller.signal)
      .then((menu) => {
        setData(menu)
        setLoadedIn(Math.round(performance.now() - started))
      })
      .catch((e: unknown) => {
        if (controller.signal.aborted) return
        setError(e instanceof Error ? e : new Error(String(e)))
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    // cleanup: بينادى قبل ما الـ effect ينعاد أو لما الكومبوننت ينشال
    return () => controller.abort()
  }, [client, enabled, attempt]) // الـ effect بينعاد بس لما يتغيّر واحد من هدول

  const refetch = useCallback(() => setAttempt((n) => n + 1), [])

  return { data, error, isLoading, isFetching: isLoading, loadedIn, fromCache: false, refetch }
}
