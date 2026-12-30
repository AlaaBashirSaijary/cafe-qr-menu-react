import { useMenuQuery } from './useMenuQuery'
import { useMenuWithEffect } from './useMenuWithEffect'
import type { ApiClient } from '@/types'

export type StateMode = 'effect' | 'query'

/**
 * قاعدة الـ hooks: ما منناديها جوّا if.
 * فمنستدعي التنين دايماً، ومنشغّل واحد بس عبر enabled.
 */
export function useMenu(mode: StateMode, client: ApiClient) {
  const withEffect = useMenuWithEffect(client, mode === 'effect')
  const withQuery = useMenuQuery(client, mode === 'query')
  return mode === 'effect' ? withEffect : withQuery
}
