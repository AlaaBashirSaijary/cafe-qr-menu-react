import { CheckCircle2, Loader2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { formatMoney, orderStatusLabel, paymentLabel } from '@/lib/utils'
import type { Order } from '@/types'
import { DevTag } from './DevTag'

type Props = { order?: Order; loading: boolean; table: string; onNew: () => void }

export function OrderScreen({ order, loading, table, onNew }: Props) {
  if (loading || !order) {
    return (
      <div className="grid min-h-[60svh] place-items-center text-muted-foreground">
        <Loader2 className="size-6 animate-spin" />
      </div>
    )
  }
  const time = new Date(order.created_at).toLocaleTimeString('ar-SY-u-nu-latn', { hour: 'numeric', minute: '2-digit' })
  return (
    <div className="px-5 pt-8 pb-10 text-center">
      <div className="mx-auto grid size-20 place-items-center rounded-full bg-mint/15 text-mint">
        <CheckCircle2 className="size-11" />
      </div>
      <p className="mt-4 text-sm text-muted-foreground">طلبك وصل للبارستا</p>
      <h1 className="mt-1 font-display text-[40px] font-semibold leading-none">
        <span dir="ltr">#{order.number}</span>
      </h1>
      <div className="mt-3 flex justify-center gap-2">
        <Badge className="bg-mint">{orderStatusLabel[order.status] ?? order.status}</Badge>
        <Badge variant="secondary">طاولة {table}</Badge>
        <Badge variant="secondary">{time}</Badge>
      </div>
      <div className="mt-2"><DevTag>useQuery(['order', id]) · refetch 15s</DevTag></div>

      <Card className="mt-6 gap-0 rounded-2xl py-2 text-start shadow-none">
        <CardContent className="divide-y px-4">
          {order.items.map((line) => (
            <div key={line.product_id} className="flex items-center justify-between py-3 text-sm">
              <span>
                {line.name} <span className="text-muted-foreground">× {line.quantity}</span>
              </span>
              <b className="font-display">{formatMoney(line.line_total, order.currency)}</b>
            </div>
          ))}
          <div className="flex items-center justify-between py-3">
            <span className="font-display font-semibold">المجموع</span>
            <b className="font-display text-lg text-primary">{formatMoney(order.total, order.currency)}</b>
          </div>
        </CardContent>
      </Card>
      <p className="mt-3 text-sm text-muted-foreground">الدفع: {paymentLabel[order.payment_method] ?? order.payment_method}</p>

      <Button size="lg" variant="outline" className="mt-6 font-display" onClick={onNew}>
        طلب جديد
      </Button>
    </div>
  )
}
