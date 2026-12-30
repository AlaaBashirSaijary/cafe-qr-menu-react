import { useMutation } from '@tanstack/react-query'
import { submitOrder } from '@/api/fakeServer'
import type { ApiClient, CartLine } from '@/types'

/** useMutation: لأي طلب بيغيّر شي عالسيرفر (POST). بيعطينا isPending و error و onSuccess */
export function useSendOrder(table: string, client: ApiClient) {
  return useMutation({
    mutationFn: (lines: CartLine[]) => submitOrder(table, lines, client),
  })
}
