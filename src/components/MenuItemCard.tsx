import { Minus, Plus, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn, formatSyp } from '@/lib/utils'
import type { MenuItem } from '@/types'

type Props = { item: MenuItem; qty: number; onAdd: () => void; onDecrement: () => void }

export function MenuItemCard({ item, qty, onAdd, onDecrement }: Props) {
  const off = !item.available

  return (
    <Card className={cn('flex-row items-center gap-3 rounded-[20px] p-2.5 shadow-none', off && 'opacity-70')}>
      <div className="grid size-[74px] shrink-0 place-items-center rounded-2xl" style={{ background: `${item.color}33` }}>
        <div className="grid size-12 place-items-center rounded-full bg-white shadow-md">
          <div className={cn('grid size-9 place-items-center rounded-full', off && 'grayscale')} style={{ background: item.color }}>
            <div className="size-3 rounded-full bg-[#F5E6D3] shadow-[0_0_0_4px_rgba(245,230,211,.45)]" />
          </div>
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <b className="block font-display text-[15px] font-semibold">{item.name}</b>
        {off ? (
          // قاعدة: الصنف الخلصان ما بيختفي، بيبيّن معطّل ومعه السبب
          <Badge variant="outline" className="mt-1 border-destructive/30 bg-destructive/5 text-destructive">
            {item.unavailableReason}
          </Badge>
        ) : (
          <p className="truncate text-xs text-muted-foreground">{item.description}</p>
        )}
        <div className="mt-1 font-display text-[15px] font-semibold text-primary">{formatSyp(item.price)}</div>
      </div>

      {off ? null : qty === 0 ? (
        <Button size="icon" className="rounded-xl" onClick={onAdd} aria-label={`أضف ${item.name}`}>
          <Plus />
        </Button>
      ) : (
        <div className="flex items-center gap-1 rounded-xl bg-secondary p-1">
          <Button size="icon" variant="ghost" className="size-8" onClick={onDecrement} aria-label="أنقص">
            {qty === 1 ? <Trash2 className="text-destructive" /> : <Minus />}
          </Button>
          <span className="w-5 text-center font-display font-semibold">{qty}</span>
          <Button size="icon" className="size-8 rounded-lg" onClick={onAdd} aria-label="زِد">
            <Plus />
          </Button>
        </div>
      )}
    </Card>
  )
}
