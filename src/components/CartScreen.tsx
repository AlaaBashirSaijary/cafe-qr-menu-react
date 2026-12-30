import { ArrowRight, Loader2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { lookOf } from '@/lib/catalog'
import { formatMoney } from '@/lib/utils'
import type { Cart } from '@/types'
import { CoffeeThumb } from './CoffeeThumb'
import { DevTag } from './DevTag'
import { QtyStepper } from './QtyStepper'

type Props = {
  cart?: Cart
  table: string
  pendingProductId?: number
  sending: boolean
  onBack: () => void
  onAdd: (productId: number) => void
  onDecrement: (productId: number) => void
  onSend: () => void
}

export function CartScreen({ cart, table, pendingProductId, sending, onBack, onAdd, onDecrement, onSend }: Props) {
  const items = cart?.items ?? []
  return (
    <div className="px-5 pt-5 pb-40">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={onBack} className="-ms-2">
          <ArrowRight /> المنيو
        </Button>
        <DevTag>GET /carts/:id</DevTag>
      </div>
      <h1 className="mt-3 font-display text-[26px] font-semibold">سلّتك</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        طاولة <span dir="ltr" className="font-semibold text-primary">{table}</span> · عدّل الكميات قبل ما تبعت
      </p>

      {items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
          السلة فاضية، ارجع للمنيو واختار شي طيّب ☕
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-2.5">
          {items.map((line) => (
            <Card key={line.product_id} className="flex-row items-center gap-3 rounded-[20px] p-2.5 shadow-none">
              <CoffeeThumb color={lookOf({ id: line.product_id }).color} size={58} />
              <div className="min-w-0 flex-1">
                <b className="block font-display text-[15px] font-semibold">{line.name}</b>
                <span className="text-xs text-muted-foreground">
                  {formatMoney(line.unit_price, cart?.currency)} × {line.quantity}
                </span>
                <div className="font-display text-[15px] font-semibold text-primary">{formatMoney(line.line_total, cart?.currency)}</div>
              </div>
              <QtyStepper
                qty={line.quantity}
                busy={pendingProductId === line.product_id}
                onAdd={() => onAdd(line.product_id)}
                onDecrement={() => onDecrement(line.product_id)}
                name={line.name}
              />
            </Card>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[440px] px-4 pb-4">
          <div className="rounded-[22px] bg-espresso p-4 text-white shadow-2xl">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-white/70">المجموع من السيرفر</span>
              <b className="font-display text-xl">{formatMoney(cart?.total ?? 0, cart?.currency)}</b>
            </div>
            <div className="mt-1 text-[11px] text-white/50">الدفع كاش عالكاونتر</div>
            <Button size="lg" className="mt-3 w-full font-display" onClick={onSend} disabled={sending}>
              {sending ? <Loader2 className="animate-spin" /> : <Send className="rtl:-scale-x-100" />}
              {sending ? 'عم نبعت الطلب...' : 'إرسال الطلب'}
            </Button>
            <div className="mt-1 text-center"><DevTag>useMutation() · POST /carts/:id/order</DevTag></div>
          </div>
        </div>
      )}
    </div>
  )
}
