import { Coffee, QrCode } from 'lucide-react'
import { DevTag } from './DevTag'

export function Header({ cafe, openUntil, table }: { cafe?: string; openUntil?: string; table: string }) {
  return (
    <header className="sticky top-0 z-20 bg-background/90 px-5 pt-5 pb-3 backdrop-blur">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-2xl bg-espresso text-[#F2A45E]">
            <Coffee className="size-5" />
          </div>
          <div>
            <b className="block font-display text-lg leading-tight">{cafe ?? '...'}</b>
            <small className="text-xs text-muted-foreground">مفتوح الآن · حتى {openUntil ?? '...'}</small>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-1.5 rounded-full bg-espresso px-3 py-1.5 font-display text-[13px] text-white">
            <QrCode className="size-3.5 text-[#F2A45E]" />
            طاولة <span dir="ltr" className="font-semibold text-[#F2A45E]">{table}</span>
          </div>
          <DevTag>useTableFromQr()</DevTag>
        </div>
      </div>
    </header>
  )
}
