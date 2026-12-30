// نفس الحقول يلي كتبناها بالـ SRS بالحلقة الأولى
export type Category = { id: string; name: string }

export type MenuItem = {
  id: string
  category: string
  name: string
  description: string
  price: number // بالليرة السورية
  color: string
  available: boolean
  unavailableReason?: string
}

export type Menu = {
  cafe: string
  openUntil: string
  categories: Category[]
  items: MenuItem[]
}

export type CartLine = { itemId: string; qty: number }

export type OrderResult = { orderNumber: string; total: number; table: string }

/** الطريقتين يلي شرحهن الكوتش لننادي الـ API */
export type ApiClient = 'fetch' | 'axios'
