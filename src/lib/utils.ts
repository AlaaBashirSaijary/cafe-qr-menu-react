import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// دالة shadcn/ui المعروفة: بتدمج كلاسات Tailwind وبتشيل المتعارض منها
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const currencyLabel: Record<string, string> = { EGP: 'ج.م', SYP: 'ل.س', USD: '$' }

/** العملة جاية من السيرفر مع السلة والطلب */
export const formatMoney = (n: number, currency = 'EGP') =>
  `${n.toLocaleString('en-US')} ${currencyLabel[currency] ?? currency}`

export const orderStatusLabel: Record<string, string> = {
  received: 'انستلم الطلب',
  preparing: 'عم يتحضّر',
  ready: 'جاهز للاستلام',
}

export const paymentLabel: Record<string, string> = {
  cash_at_counter: 'كاش عالكاونتر',
}
