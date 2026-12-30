import { http } from './http'
import type { ApiResponse, Cart, Order } from '@/types'

// كل طلبات السلة والطلب بـ axios، بنفس ترتيب كولكشن Postman تبع الكوتش

/** POST /carts: سلة جديدة، وفينا نبعت أول صنف معها */
export async function createCart(items: { product_id: number; quantity: number }[] = []) {
  const { data } = await http.post<ApiResponse<Cart>>('/carts', { items })
  return data.data
}

/** GET /carts/:id */
export async function getCart(cartId: string) {
  const { data } = await http.get<ApiResponse<Cart>>(`/carts/${cartId}`)
  return data.data
}

/** POST /carts/:id/items: بيزيد الكمية إذا الصنف موجود */
export async function addItem(cartId: string, productId: number, quantity = 1) {
  const { data } = await http.post<ApiResponse<Cart>>(`/carts/${cartId}/items`, {
    product_id: productId,
    quantity,
  })
  return data.data
}

/** PATCH /carts/:id/items/:productId: الكمية من 0 لـ 20 */
export async function setItemQuantity(cartId: string, productId: number, quantity: number) {
  const { data } = await http.patch<ApiResponse<Cart>>(`/carts/${cartId}/items/${productId}`, { quantity })
  return data.data
}

/** DELETE /carts/:id/items/:productId */
export async function removeItem(cartId: string, productId: number) {
  const { data } = await http.delete<ApiResponse<Cart>>(`/carts/${cartId}/items/${productId}`)
  return data.data
}

/** POST /carts/:id/order: بيحوّل السلة لطلب، والسلة بتتقفل بعدها */
export async function placeOrder(cartId: string) {
  const { data } = await http.post<ApiResponse<Order>>(`/carts/${cartId}/order`)
  return data.data
}

/** GET /orders/:id */
export async function getOrder(orderId: string) {
  const { data } = await http.get<ApiResponse<Order>>(`/orders/${orderId}`)
  return data.data
}
