import { useDevMode } from '@/hooks/useDevMode'
import { cn } from '@/lib/utils'

/** شارة صغيرة بتبيّن بـ «وضع المطوّر»: أي hook أو مكتبة ورا هالجزء من الشاشة */
export function DevTag({ children, className }: { children: string; className?: string }) {
  const on = useDevMode()
  if (!on) return null
  return (
    <code
      dir="ltr"
      className={cn(
        'inline-block rounded-md bg-espresso px-1.5 py-0.5 font-mono text-[10.5px] leading-tight text-[#F2A45E]',
        className,
      )}
    >
      {children}
    </code>
  )
}
