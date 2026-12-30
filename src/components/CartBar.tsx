import { Loader2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatSyp } from '@/lib/utils'
import { DevTag } from './DevTag'

type Props = { count: number; estimate: number; sending: boolean; onSend: () => void }

export function CartBar({ count, estimate, sending, onSend }: Props) {
  if (count === 0) return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[440px] px-4 pb-4">
      <div className="flex items-center justify-between gap-3 rounded-[22px] bg-espresso p-3 ps-4 text-white shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-full bg-primary font-display font-semibold">{count}</div>
          <div>
            <b className="block font-display">{formatSyp(estimate)}</b>
            {/* قاعدة من الحلقة الأولى: هاد تقديري، والنهائي بيحسبه السيرفر */}
            <span className="text-[11px] text-white/60">تقديري، والنهائي بيحسبه السيرفر</span>
            <div><DevTag className="mt-1">useCart() · forEach</DevTag></div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <Button size="lg" onClick={onSend} disabled={sending} className="font-display">
            {sending ? <Loader2 className="animate-spin" /> : <Send className="rtl:-scale-x-100" />}
            {sending ? 'عم نبعت...' : 'إرسال الطلب'}
          </Button>
          <DevTag>useMutation()</DevTag>
        </div>
      </div>
    </div>
  )
}
