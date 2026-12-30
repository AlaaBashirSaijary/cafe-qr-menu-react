// الأنواع نفسها يلي بيرجّعها API الكوتش (Huma Volve - Cafe Demo API)

/** GET /menu */
export type Product = {
  id: number
  name: string
  name_en: string
  price: number
}

/** سطر بالسلة: السعر والمجموع جايين من السيرفر */
export type CartLine = {
  product_id: number
  name: string
  unit_price: number
  quantity: number
  line_total: number
}

/** POST /carts و GET /carts/:id */
export type Cart = {
  id: string
  items: CartLine[]
  total: number
  currency: string
  expires_at: string
}

/** POST /carts/:id/order و GET /orders/:id */
export type Order = {
  id: string
  number: number
  status: string
  payment_method: string
  items: CartLine[]
  total: number
  currency: string
  created_at: string
}

/** كل ردود الـ API ملفوفة بـ data */
export type ApiResponse<T> = { data: T }

/** الطريقتين يلي شرحهن الكوتش لننادي الـ API */
export type ApiClient = 'fetch' | 'axios'
