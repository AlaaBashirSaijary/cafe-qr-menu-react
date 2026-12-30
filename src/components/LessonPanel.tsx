import { RefreshCw } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { StateMode } from '@/hooks/useMenu'
import type { ApiClient } from '@/types'

type Props = {
  client: ApiClient
  onClient: (c: ApiClient) => void
  mode: StateMode
  onMode: (m: StateMode) => void
  devMode: boolean
  onDevMode: (on: boolean) => void
  loadedIn?: number
  isFetching: boolean
  fromCache: boolean
  onRefetch: () => void
}

/** لوحة صغيرة فوق المنيو: بتخليكي تبدّلي بين fetch و axios، وبين useEffect و TanStack Query */
export function LessonPanel(p: Props) {
  const status = p.isFetching
    ? 'عم يحمّل...'
    : p.fromCache
      ? 'من الكاش، بدون طلب جديد'
      : p.loadedIn != null
        ? <>انجاب من الـ API بـ <bdi dir="ltr">{p.loadedIn} ms</bdi></>
        : ''

  return (
    <Card className="mx-5 gap-4 rounded-2xl border-dashed py-4">
      <CardHeader className="px-4">
        <CardTitle className="font-display text-sm">مختبر الدرس التالت</CardTitle>
        <CardDescription className="text-xs">نفس الشاشة، بس بدّلي طريقة جلب البيانات وشوفي الفرق</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 px-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">نداء الـ API</span>
          <Tabs value={p.client} onValueChange={(v) => p.onClient(v as ApiClient)} dir="ltr">
            <TabsList className="h-8">
              <TabsTrigger value="fetch" className="font-mono text-xs">fetch</TabsTrigger>
              <TabsTrigger value="axios" className="font-mono text-xs">axios</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">مين بيدير الحالة</span>
          <Tabs value={p.mode} onValueChange={(v) => p.onMode(v as StateMode)} dir="ltr">
            <TabsList className="h-8">
              <TabsTrigger value="effect" className="font-mono text-xs">useEffect</TabsTrigger>
              <TabsTrigger value="query" className="font-mono text-xs">TanStack Query</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="flex items-center justify-between gap-2">
          <Badge variant={p.fromCache ? 'default' : 'secondary'} className={p.fromCache ? 'bg-mint' : ''}>
            {status}
          </Badge>
          <Button variant="ghost" size="sm" onClick={p.onRefetch} disabled={p.isFetching}>
            <RefreshCw className={p.isFetching ? 'animate-spin' : ''} />
            حمّل من جديد
          </Button>
        </div>
        <div className="flex items-center justify-between border-t pt-3">
          <Label htmlFor="dev" className="text-xs text-muted-foreground">
            وضع المطوّر: وريني الـ hooks ورا كل جزء
          </Label>
          <Switch id="dev" checked={p.devMode} onCheckedChange={p.onDevMode} />
        </div>
      </CardContent>
    </Card>
  )
}
