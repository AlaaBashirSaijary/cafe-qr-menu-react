import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// دالة shadcn/ui المعروفة: بتدمج كلاسات Tailwind وبتشيل المتعارض منها
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatSyp = (n: number) => `${n.toLocaleString('en-US')} ل.س`
