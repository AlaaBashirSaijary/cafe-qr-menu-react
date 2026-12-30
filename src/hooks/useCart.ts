import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { addItem, createCart, getCart, removeItem, setItemQuantity } from '@/api/cart'
import { ApiError } from '@/api/http'
import { useCartId } from './useCartId'
import type { Cart } from '@/types'

/**
 * Custom hook للسلة: الشاشة بتقول «بدي كمية كذا»، والـ hook بيقرر أي طلب يبعت:
 *   ما في سلة       ← POST   /carts
 *   صنف جديد        ← POST   /carts/:id/items
 *   كمية جديدة      ← PATCH  /carts/:id/items/:productId
 *   الكمية صارت 0   ← DELETE /carts/:id/items/:productId
 * والمجموع دايماً من السيرفر، متل ما كتبنا بالـ SRS بالحلقة الأولى.
 * بـ Flutter كنت رح حطّ هالمنطق بـ Cubit، هون بيصير hook.
 */
export function useCart(table: string) {
  const queryClient = useQueryClient()
  const [cartId, setCartId] = useCartId(table)

  // useQuery: منجيب السلة من السيرفر، بس إذا عنا رقم سلة (enabled)
  const cartQuery = useQuery({
    queryKey: ['cart', cartId],
    queryFn: () => getCart(cartId!),
    enabled: !!cartId,
    retry: false,
  })

  // السلة بتعيش 3 ساعات بالكاش. إذا رجّع السيرفر 404، منبلّش بسلة جديدة
  useEffect(() => {
    if (cartQuery.error instanceof ApiError && cartQuery.error.status === 404) setCartId(null)
  }, [cartQuery.error, setCartId])

  const cart = cartQuery.data

  const qtyOf = (productId: number) => cart?.items.find((l) => l.product_id === productId)?.quantity ?? 0

  // useMutation: لأي طلب بيغيّر شي عالسيرفر
  const mutation = useMutation({
    mutationFn: async ({ productId, quantity }: { productId: number; quantity: number }): Promise<Cart> => {
      if (!cartId) return createCart([{ product_id: productId, quantity }])
      try {
        const current = qtyOf(productId)
        if (current === 0) return await addItem(cartId, productId, quantity)
        if (quantity === 0) return await removeItem(cartId, productId)
        return await setItemQuantity(cartId, productId, quantity)
      } catch (e) {
        // السلة خلصت مدتها؟ منعمل وحدة جديدة فيها هالصنف
        if (e instanceof ApiError && e.status === 404) return createCart([{ product_id: productId, quantity }])
        throw e
      }
    },
    onSuccess: (fresh) => {
      // منحط رد السيرفر بالكاش مباشرة، بلا طلب GET زيادة
      queryClient.setQueryData(['cart', fresh.id], fresh)
      setCartId(fresh.id)
    },
  })

  const setQuantity = (productId: number, quantity: number) =>
    mutation.mutateAsync({ productId, quantity: Math.max(0, Math.min(20, quantity)) })

  // forEach: منعدّ كم كاسة بالسلة (لشريط السلة)
  let count = 0
  cart?.items.forEach((line) => {
    count += line.quantity
  })

  return {
    cart,
    cartId,
    count,
    qtyOf,
    add: (productId: number) => setQuantity(productId, qtyOf(productId) + 1),
    // قاعدة الحلقة التانية: ما في «صفر كاسة»، لما الكمية 1 الناقص بيحذف
    decrement: (productId: number) => setQuantity(productId, qtyOf(productId) - 1),
    pendingProductId: mutation.isPending ? mutation.variables?.productId : undefined,
    reset: () => setCartId(null),
  }
}
