import { cn } from '@/lib/utils'

/** صورة الكاسة نفسها يلي رسمناها على Figma: دايرة القهوة جوّا فنجان أبيض */
export function CoffeeThumb({ color, size = 74, className }: { color: string; size?: number; className?: string }) {
  const s = size / 74
  return (
    <div
      className={cn('grid shrink-0 place-items-center rounded-2xl', className)}
      style={{ width: size, height: size, background: `${color}33` }}
    >
      <div className="grid place-items-center rounded-full bg-white shadow-md" style={{ width: 48 * s, height: 48 * s }}>
        <div className="grid place-items-center rounded-full" style={{ width: 36 * s, height: 36 * s, background: color }}>
          <div className="rounded-full bg-[#F5E6D3] shadow-[0_0_0_4px_rgba(245,230,211,.45)]" style={{ width: 12 * s, height: 12 * s }} />
        </div>
      </div>
    </div>
  )
}
