import { ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatMoney } from '@/lib/utils'
import { DevTag } from './DevTag'

type Props = { count: number; total: number; currency: string; onOpen: () => void }

export function CartBar({ count, total, currency, onOpen }: Props) {
  if (count === 0) return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[440px] px-4 pb-4">
      <div className="flex items-center justify-between gap-3 rounded-[22px] bg-espresso p-3 ps-4 text-white shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-full bg-primary font-display font-semibold">{count}</div>
          <div>
            <b className="block font-display">{formatMoney(total, currency)}</b>
            {/* قاعدة من الحلقة الأولى: المجموع بيحسبه السيرفر، مو الموبايل */}
            <span className="text-[11px] text-white/60">المجموع محسوب من السيرفر</span>
            <div><DevTag className="mt-1">useCart() · forEach</DevTag></div>
          </div>
        </div>
        <Button size="lg" onClick={onOpen} className="font-display">
          <ShoppingBag />
          عرض السلة
        </Button>
      </div>
    </div>
  )
}
