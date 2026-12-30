import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getOrder, placeOrder } from '@/api/cart'

/** POST /carts/:id/order */
export function usePlaceOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (cartId: string) => placeOrder(cartId),
    // الطلب الجديد بيصير بالكاش فوراً، فشاشة الطلب بتفتح بلا تحميل
    onSuccess: (order) => queryClient.setQueryData(['order', order.id], order),
  })
}

/** GET /orders/:id، ومنعيد السؤال كل 15 ثانية كرمال إذا تغيّرت حالة الطلب */
export function useOrder(orderId: string | null) {
  return useQuery({
    queryKey: ['order', orderId],
    queryFn: () => getOrder(orderId!),
    enabled: !!orderId,
    refetchInterval: 15_000,
  })
}
