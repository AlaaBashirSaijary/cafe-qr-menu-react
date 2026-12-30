import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { CartBar } from '@/components/CartBar'
import { DevTag } from '@/components/DevTag'
import { Header } from '@/components/Header'
import { LessonPanel } from '@/components/LessonPanel'
import { MenuItemCard } from '@/components/MenuItemCard'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Toaster } from '@/components/ui/sonner'
import { useCart } from '@/hooks/useCart'
import { DevModeContext } from '@/hooks/useDevMode'
import { useMenu, type StateMode } from '@/hooks/useMenu'
import { useSendOrder } from '@/hooks/useSendOrder'
import { useTableFromQr } from '@/hooks/useTableFromQr'
import { formatSyp } from '@/lib/utils'
import type { ApiClient, MenuItem } from '@/types'

export default function App() {
  const [client, setClient] = useState<ApiClient>('axios')
  const [mode, setMode] = useState<StateMode>('query')
  const [devMode, setDevMode] = useState(false)

  const menu = useMenu(mode, client)
  const table = useTableFromQr(menu.data?.cafe)
  const cart = useCart(table, menu.data?.items)
  const sendOrder = useSendOrder(table, client)

  // forEach: منقسم الأصناف حسب الفئة مرة وحدة، ومنعيد الحساب بس لما تتغيّر البيانات
  const byCategory = useMemo(() => {
    const groups: Record<string, MenuItem[]> = {}
    menu.data?.items.forEach((item) => {
      ;(groups[item.category] ??= []).push(item)
    })
    return groups
  }, [menu.data])

  const send = () =>
    sendOrder.mutate(cart.lines, {
      onSuccess: (order) => {
        cart.clear()
        toast.success(`طلبك ${order.orderNumber} وصل للبارستا`, {
          description: `طاولة ${order.table} · المجموع النهائي من السيرفر ${formatSyp(order.total)}`,
        })
      },
      onError: (e) => toast.error('ما انبعت الطلب', { description: e.message }),
    })

  return (
    <DevModeContext.Provider value={devMode}>
      <div dir="rtl" className="mx-auto min-h-svh max-w-[440px] pb-32">
        <Header cafe={menu.data?.cafe} openUntil={menu.data?.openUntil} table={table} />

        <section className="px-5 pt-2 pb-4">
          <h1 className="font-display text-[26px] font-semibold leading-snug">شو بتحب تطلب اليوم؟</h1>
          <p className="mt-1 text-sm text-muted-foreground">اطلب من طاولتك، وطلبك بيوصل للبارستا فوراً</p>
        </section>

        <LessonPanel
          client={client}
          onClient={setClient}
          mode={mode}
          onMode={setMode}
          devMode={devMode}
          onDevMode={setDevMode}
          loadedIn={menu.loadedIn}
          isFetching={menu.isFetching}
          fromCache={menu.fromCache}
          onRefetch={menu.refetch}
        />

        <div className="px-5 pt-5">
          <DevTag className="mb-2">{mode === 'query' ? `useQuery(['menu', '${client}'])` : `useEffect(() => ${client}(...), [client])`}</DevTag>

          {menu.error ? (
            <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
              {menu.error.message}
              <Button variant="link" onClick={menu.refetch}>جرّب مرة تانية</Button>
            </div>
          ) : !menu.data ? (
            <MenuSkeleton />
          ) : (
            <Tabs defaultValue={menu.data.categories[0]?.id} dir="rtl">
              <TabsList className="h-10 w-full rounded-full bg-secondary p-1">
                {menu.data.categories.map((c) => (
                  <TabsTrigger
                    key={c.id}
                    value={c.id}
                    className="rounded-full font-display text-[13px] data-[state=active]:bg-primary data-[state=active]:text-white"
                  >
                    {c.name}
                  </TabsTrigger>
                ))}
              </TabsList>
              {menu.data.categories.map((c) => (
                <TabsContent key={c.id} value={c.id} className="mt-3 flex flex-col gap-2.5">
                  <div className="flex items-baseline justify-between">
                    <b className="font-display">{c.name}</b>
                    <span className="text-xs text-muted-foreground">{byCategory[c.id]?.length ?? 0} أصناف</span>
                  </div>
                  {byCategory[c.id]?.map((item) => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      qty={cart.qtyOf(item.id)}
                      onAdd={() => cart.add(item.id)}
                      onDecrement={() => cart.decrement(item.id)}
                    />
                  ))}
                </TabsContent>
              ))}
            </Tabs>
          )}
        </div>

        <CartBar count={cart.count} estimate={cart.estimate} sending={sendOrder.isPending} onSend={send} />
        <Toaster position="top-center" dir="rtl" richColors />
      </div>
    </DevModeContext.Provider>
  )
}

function MenuSkeleton() {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="h-10 animate-pulse rounded-full bg-secondary" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex h-[96px] animate-pulse items-center gap-3 rounded-[20px] border bg-card p-2.5">
          <div className="size-[74px] rounded-2xl bg-secondary" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-24 rounded bg-secondary" />
            <div className="h-3 w-36 rounded bg-secondary" />
          </div>
        </div>
      ))}
    </div>
  )
}
