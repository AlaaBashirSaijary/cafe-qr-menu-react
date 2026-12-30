import { useEffect, useState } from 'react'

/**
 * Custom hook: رقم السلة يلي رجّعه السيرفر، محفوظ لكل طاولة.
 * لو صار refresh للصفحة، منرجع لنفس السلة بدل ما نخسرها.
 */
export function useCartId(table: string) {
  const key = `cart-id:${table}`
  const [cartId, setCartId] = useState<string | null>(() => localStorage.getItem(key))

  // useEffect: كل ما يتغيّر رقم السلة منحفظه (أو منمسحه إذا صار null)
  useEffect(() => {
    if (cartId) localStorage.setItem(key, cartId)
    else localStorage.removeItem(key)
  }, [key, cartId])

  return [cartId, setCartId] as const
}
