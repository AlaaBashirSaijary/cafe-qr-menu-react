import { getMenu } from './menu'
import { wait } from './http'
import type { ApiClient, CartLine, OrderResult } from '@/types'

/**
 * «سيرفر» تجريبي جوّا المتصفح، لأنو المشروع ستاتيك على GitHub Pages.
 * بس بيطبّق نفس قاعدة الحلقة الأولى: المجموع النهائي بيحسبه السيرفر
 * من أسعار المنيو، مو من الرقم يلي بعته الموبايل.
 */
export async function submitOrder(table: string, lines: CartLine[], client: ApiClient): Promise<OrderResult> {
  await wait(700)
  const menu = await getMenu(client)

  let total = 0
  // forEach: منلف على كل سطر بالسلة، ومنجيب سعره من المنيو (مو من الموبايل)
  lines.forEach((line) => {
    const item = menu.items.find((i) => i.id === line.itemId)
    if (!item) throw new Error('في صنف بالسلة مو موجود بالمنيو')
    if (!item.available) throw new Error(`«${item.name}» ${item.unavailableReason ?? 'مو متوفر هلق'}`)
    total += item.price * line.qty
  })

  const last = Number(localStorage.getItem('last-order') ?? '14')
  const next = last + 1
  localStorage.setItem('last-order', String(next))

  return { orderNumber: `A-${String(next).padStart(3, '0')}`, total, table }
}
