import { Card } from '@/components/ui/card'
import { lookOf } from '@/lib/catalog'
import { formatMoney } from '@/lib/utils'
import type { Product } from '@/types'
import { CoffeeThumb } from './CoffeeThumb'
import { QtyStepper } from './QtyStepper'

type Props = { product: Product; qty: number; busy: boolean; currency: string; onAdd: () => void; onDecrement: () => void }

export function MenuItemCard({ product, qty, busy, currency, onAdd, onDecrement }: Props) {
  const look = lookOf(product)
  return (
    <Card className="flex-row items-center gap-3 rounded-[20px] p-2.5 shadow-none">
      <CoffeeThumb color={look.color} />
      <div className="min-w-0 flex-1">
        <b className="block font-display text-[15px] font-semibold">{product.name}</b>
        <p className="truncate text-xs text-muted-foreground">{look.description}</p>
        <div className="mt-1 font-display text-[15px] font-semibold text-primary">{formatMoney(product.price, currency)}</div>
      </div>
      <QtyStepper qty={qty} busy={busy} onAdd={onAdd} onDecrement={onDecrement} name={product.name} />
    </Card>
  )
}
