import { useEffect, useMemo } from 'react'

/**
 * Custom hook: رقم الطاولة جاي من رابط الـ QR (مثلاً ?table=T04)
 * hook يعني دالة اسمها بيبلّش بـ use، وجوّاها منستعمل hooks تانية متل useEffect.
 */
export function useTableFromQr(cafeName = "بيت البن") {
  const table = useMemo(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('table')
    return (fromUrl ?? 'T04').toUpperCase()
  }, [])

  // useEffect: شغلة «جانبية» بتصير بعد الرسم، هون منغيّر عنوان التاب
  // بتنعاد بس إذا تغيّر table أو cafeName (مصفوفة الاعتماديات)
  useEffect(() => {
    const previous = document.title
    document.title = `طاولة ${table}${cafeName ? ` · ${cafeName}` : ''}`
    // cleanup: بيرجّع العنوان القديم لما الكومبوننت ينشال (متل dispose بـ Flutter)
    return () => {
      document.title = previous
    }
  }, [table, cafeName])

  return table
}
