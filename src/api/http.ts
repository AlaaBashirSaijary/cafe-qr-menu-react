import axios from 'axios'

// axios: مكتبة لطلبات HTTP، منعمل منها نسخة وحدة (instance) فيها الإعدادات المشتركة
// متل Dio بـ Flutter: baseURL و timeout و interceptors بمكان واحد
export const http = axios.create({
  baseURL: import.meta.env.BASE_URL,
  timeout: 8000,
  headers: { Accept: 'application/json' },
})

// interceptor: بينادى مع كل رد، هون منوحّد رسالة الخطأ
http.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(new Error(`axios: ما قدرنا نجيب البيانات (${error.message})`)),
)

/** تأخير صغير مقصود، كرمال تبيّن حالة التحميل بالشاشة متل سيرفر حقيقي */
export const wait = (ms = 450) => new Promise((r) => setTimeout(r, ms))
