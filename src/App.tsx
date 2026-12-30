import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { CartBar } from '@/components/CartBar'
import { CartScreen } from '@/components/CartScreen'
import { DevTag } from '@/components/DevTag'
import { Header } from '@/components/Header'
import { LessonPanel } from '@/components/LessonPanel'
import { MenuItemCard } from '@/components/MenuItemCard'
import { OrderScreen } from '@/components/OrderScreen'
import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useCart } from '@/hooks/useCart'
import { DevModeContext } from '@/hooks/useDevMode'
import { useMenu, type StateMode } from '@/hooks/useMenu'
import { useOrder, usePlaceOrder } from '@/hooks/useOrder'
import { useTableFromQr } from '@/hooks/useTableFromQr'
import { categories, lookOf } from '@/lib/catalog'
import type { ApiClient, Product } from '@/types'

type View = 'menu' | 'cart' | 'order'

export default function App() {
  const [view, setView] = useState<View>('menu')
  const [client, setClient] = useState<ApiClient>('axios')
  const [mode, setMode] = useState<StateMode>('query')
  const [devMode, setDevMode] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)

  const table = useTableFromQr()
  const menu = useMenu(mode, client)
  const cart = useCart(table)
  const placeOrder = usePlaceOrder()
  const order = useOrder(orderId)
  const currency = cart.cart?.currency ?? 'EGP'

  // forEach: منقسم المنيو حسب الفئة مرة وحدة، ومنعيد الحساب بس لما تتغيّر البيانات
  const byCategory = useMemo(() => {
    const groups: Record<string, Product[]> = {}
    menu.data?.forEach((product) => {
      const category = lookOf(product).category
      ;(groups[category] ??= []).push(product)
    })
    return groups
  }, [menu.data])

  // أي خطأ من السيرفر (متل «السلة فاضية.») بيطلع كرسالة
  const run = (p: Promise<unknown>) => p.catch((e: Error) => toast.error(e.message))

  const send = () => {
    if (!cart.cartId) return
    placeOrder.mutate(cart.cartId, {
      onSuccess: (o) => {
        cart.reset() // السلة بتتقفل بعد الطلب
        setOrderId(o.id)
        setView('order')
      },
      onError: (e) => toast.error('ما انبعت الطلب', { description: e.message }),
    })
  }

  return (
    <DevModeContext.Provider value={devMode}>
      <div dir="rtl" className="mx-auto min-h-svh max-w-[440px]">
        <Header table={table} />

        {view === 'cart' && (
          <CartScreen
            cart={cart.cart}
            table={table}
            pendingProductId={cart.pendingProductId}
            sending={placeOrder.isPending}
            onBack={() => setView('menu')}
            onAdd={(id) => run(cart.add(id))}
            onDecrement={(id) => run(cart.decrement(id))}
            onSend={send}
          />
        )}

        {view === 'order' && (
          <OrderScreen order={order.data} loading={order.isLoading} table={table} onNew={() => setView('menu')} />
        )}

        {view === 'menu' && (
          <div className="pb-32">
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
              <DevTag className="mb-2">
                {mode === 'query' ? `useQuery(['menu', '${client}'])` : `useEffect(() => ${client}('/menu'), [client])`}
              </DevTag>

              {menu.error ? (
                <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                  {menu.error.message}
                  <Button variant="link" onClick={menu.refetch}>جرّب مرة تانية</Button>
                </div>
              ) : !menu.data ? (
                <MenuSkeleton />
              ) : (
                <Tabs defaultValue="hot" dir="rtl">
                  <TabsList className="h-10 w-full rounded-full bg-secondary p-1">
                    {categories.map((c) => (
                      <TabsTrigger
                        key={c.id}
                        value={c.id}
                        className="rounded-full font-display text-[13px] data-[state=active]:bg-primary data-[state=active]:text-white"
                      >
                        {c.name}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {categories.map((c) => (
                    <TabsContent key={c.id} value={c.id} className="mt-3 flex flex-col gap-2.5">
                      <div className="flex items-baseline justify-between">
                        <b className="font-display">{c.name}</b>
                        <span className="text-xs text-muted-foreground">{byCategory[c.id]?.length ?? 0} أصناف</span>
                      </div>
                      {byCategory[c.id]?.map((product) => (
                        <MenuItemCard
                          key={product.id}
                          product={product}
                          currency={currency}
                          qty={cart.qtyOf(product.id)}
                          busy={cart.pendingProductId === product.id}
                          onAdd={() => run(cart.add(product.id))}
                          onDecrement={() => run(cart.decrement(product.id))}
                        />
                      ))}
                    </TabsContent>
                  ))}
                </Tabs>
              )}
            </div>

            <CartBar count={cart.count} total={cart.cart?.total ?? 0} currency={currency} onOpen={() => setView('cart')} />
          </div>
        )}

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
