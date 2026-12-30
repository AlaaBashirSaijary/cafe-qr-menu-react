import type { Product } from '@/types'

/**
 * الـ API بيرجّع الاسم والسعر بس.
 * الوصف واللون والفئة هون للتصميم، متل ما رسمناهن على Figma بالحلقة التانية.
 */
type Look = { description: string; color: string; category: 'hot' | 'cold' }

const looks: Record<number, Look> = {
  1: { description: 'إسبريسو ورغوة حليب كثيفة', color: '#B98A5E', category: 'hot' },
  2: { description: 'إسبريسو وحليب مبخّر', color: '#B07A4F', category: 'hot' },
  3: { description: 'جرعة مركّزة، محمّص وسط', color: '#3B2216', category: 'hot' },
  4: { description: 'شوكولا وإسبريسو وحليب', color: '#6B3E26', category: 'hot' },
  5: { description: 'على الطريقة التقليدية', color: '#4A2A18', category: 'hot' },
  6: { description: 'إسبريسو وماء بارد وتلج', color: '#8C5A36', category: 'cold' },
}

export const categories = [
  { id: 'hot', name: 'قهوة ساخنة' },
  { id: 'cold', name: 'مشروبات باردة' },
] as const

export const lookOf = (p: Pick<Product, 'id'>): Look =>
  looks[p.id] ?? { description: '', color: '#B07A4F', category: 'hot' }
