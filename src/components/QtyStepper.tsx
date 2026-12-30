import { Loader2, Minus, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Props = { qty: number; busy?: boolean; onAdd: () => void; onDecrement: () => void; name: string }

/** + و − ، ولما الكمية 1 الناقص بيصير حذف */
export function QtyStepper({ qty, busy, onAdd, onDecrement, name }: Props) {
  if (qty === 0) {
    return (
      <Button size="icon" className="rounded-xl" onClick={onAdd} disabled={busy} aria-label={`أضف ${name}`}>
        {busy ? <Loader2 className="animate-spin" /> : <Plus />}
      </Button>
    )
  }
  return (
    <div className="flex items-center gap-1 rounded-xl bg-secondary p-1">
      <Button size="icon" variant="ghost" className="size-8" onClick={onDecrement} disabled={busy} aria-label={`أنقص ${name}`}>
        {qty === 1 ? <Trash2 className="text-destructive" /> : <Minus />}
      </Button>
      <span className="grid w-5 place-items-center font-display font-semibold">
        {busy ? <Loader2 className="size-4 animate-spin text-muted-foreground" /> : qty}
      </span>
      <Button size="icon" className="size-8 rounded-lg" onClick={onAdd} disabled={busy || qty >= 20} aria-label={`زِد ${name}`}>
        <Plus />
      </Button>
    </div>
  )
}
