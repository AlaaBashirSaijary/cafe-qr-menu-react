import axios, { AxiosError } from 'axios'

/** عنوان API الكوتش، وفينا نغيّره من ملف .env بـ VITE_API_URL */
export const API_URL = import.meta.env.VITE_API_URL ?? 'https://huma-volve.com/api/demo/cafe'

/** خطأ فيه رقم الحالة ورسالة السيرفر، كرمال نعرف شو نعمل (مثلاً 404 = السلة خلصت مدتها) */
export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

// axios: منعمل نسخة وحدة (instance) فيها الإعدادات المشتركة
// متل Dio بـ Flutter: baseURL و timeout و interceptors بمكان واحد
export const http = axios.create({
  baseURL: API_URL,
  timeout: 10_000,
  headers: { Accept: 'application/json' },
})

// interceptor: بينادى مع كل رد فاشل، وبيطلّع رسالة السيرفر العربية متل «السلة فاضية.»
http.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    const status = error.response?.status ?? 0
    const message = error.response?.data?.message ?? 'ما قدرنا نوصل للسيرفر، جرّب كمان مرة'
    return Promise.reject(new ApiError(message, status))
  },
)
