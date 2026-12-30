import { useCallback, useEffect, useState } from 'react'
import type { CartLine, MenuItem } from '@/types'

const storageKey = (table: string) => `cart:${table}`

/**
 * Custom hook للسلة: كل منطق السلة بمكان واحد، والشاشة بس بتستعمله.
 * بـ Flutter كنت رح حطّه بـ Cubit، هون بيصير hook.
 */
export function useCart(table: string, items: MenuItem[] = []) {
  const [lines, setLines] = useState<CartLine[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey(table)) ?? '[]') as CartLine[]
    } catch {
      return []
    }
  })

  // useEffect: كل ما تتغيّر السلة منحفظها، كرمال ما تضيع إذا انعمل refresh
  useEffect(() => {
    localStorage.setItem(storageKey(table), JSON.stringify(lines))
  }, [table, lines])

  const add = useCallback((itemId: string) => {
    setLines((prev) => {
      const found = prev.find((l) => l.itemId === itemId)
      if (found) return prev.map((l) => (l.itemId === itemId ? { ...l, qty: l.qty + 1 } : l))
      return [...prev, { itemId, qty: 1 }]
    })
  }, [])

  // قاعدة من الحلقة التانية: ما في «صفر كاسة»، لما الكمية 1 الناقص بيحذف
  const decrement = useCallback((itemId: string) => {
    setLines((prev) =>
      prev.flatMap((l) => (l.itemId !== itemId ? [l] : l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : [])),
    )
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const qtyOf = (itemId: string) => lines.find((l) => l.itemId === itemId)?.qty ?? 0

  // forEach: منلف على السلة ومنجمع العدد والمجموع التقديري
  let count = 0
  let estimate = 0
  lines.forEach((line) => {
    const item = items.find((i) => i.id === line.itemId)
    if (!item) return // forEach ما فيها break، بس return بتنقلنا للعنصر الجاي
    count += line.qty
    estimate += item.price * line.qty
  })

  return { lines, add, decrement, clear, qtyOf, count, estimate }
}
