<div dir="rtl">

# ☕ منيو الطاولة بـ React

**الحلقة التالتة من «دفتر AI Product Engineer»**: من الواجهة لواجهة برمجية.

بالحلقة الأولى حلّلنا نظام طلب القهوة بكافيه وكتبنا الـ SRS، وبالتانية رسمنا شاشة «منيو الطاولة» على Figma. هون نفس التصميم صار تطبيق React حقيقي مربوط بـ API الكوتش (Huma Volve Cafe Demo API): منيو، سلة، وطلب برقمه وحالته.

**هالحلقة فرونت إند.** الباك إند جاي بالحلقات الجاية من نفس المسار.

🔗 **جرّبه مباشرة:** https://alaabashirsaijary.github.io/cafe-qr-menu-react/?table=T04

<p align="center"><img src="docs/screenshot.png" width="260" alt="منيو الطاولة"> <img src="docs/cart.png" width="260" alt="السلة"> <img src="docs/order.png" width="260" alt="الطلب"></p>

## الشاشات

| الشاشة | شو بتعمل | الطلبات |
|---|---|---|
| منيو الطاولة | المنيو من السيرفر، مقسوم حسب الفئة، وزر + و − لكل صنف | `GET /menu` |
| السلة | الكميات، الحذف، والمجموع من السيرفر | `POST /carts` · `POST /carts/:id/items` · `PATCH /carts/:id/items/:productId` · `DELETE /carts/:id/items/:productId` |
| الطلب | رقم الطلب وحالته وطريقة الدفع | `POST /carts/:id/order` · `GET /orders/:id` |

ملاحظة: الـ API تجريبي والتخزين فيه بالكاش لمدة 3 ساعات. إذا خلصت مدة السلة (404)، التطبيق بيعمل سلة جديدة لحاله.

## شو فيه من الدرس؟

| المفهوم | شو هو باختصار | وين بالكود |
|---|---|---|
| **Hook** | دالة اسمها بيبلّش بـ `use`، بتخلّي الكومبوننت يحفظ حالة أو يعمل شغلة جانبية. وفينا نعمل hooks خاصة فينا لنجمّع منطق ونعيد استخدامه. | `src/hooks/` |
| **useEffect** | لشي «جانبي» بيصير بعد الرسم: طلب API، حفظ بـ localStorage، تغيير عنوان التاب. بينعاد بس لما تتغيّر الاعتماديات، والـ cleanup بيلغي القديم. | `useMenuWithEffect.ts`، `useCartId.ts`، `useTableFromQr.ts` |
| **Custom hooks** | `useCart` (بيقرر أي طلب يبعت: POST ولا PATCH ولا DELETE)، `useCartId` (رقم السلة محفوظ لكل طاولة)، `useTableFromQr`، `useMenu`، `useOrder` | `src/hooks/` |
| **طريقتين للـ API** | طلب المنيو مكتوب مرة بـ `fetch` ومرة بـ `axios`، وفيك تبدّل بيناتهن من الشاشة. وطلبات السلة والطلب كلها بـ `axios`. | `src/api/menu.ts`، `src/api/cart.ts` |
| **fetch** | موجودة بالمتصفح بلا مكتبة. بس لازم نفحص `response.ok` بإيدنا ونعمل `response.json()`. | `getMenuWithFetch` |
| **axios** | مكتبة طلبات HTTP: بتحوّل JSON لحالها، بترمي خطأ على 4xx/5xx، وفيها `baseURL` و`timeout` و`interceptors`. | `src/api/http.ts` |
| **TanStack Query** | بيدير «حالة السيرفر»: كاش حسب المفتاح، تحميل وخطأ جاهزين، إعادة محاولة، `useMutation` لتعديل السلة وإرسال الطلب، و`refetchInterval` لمتابعة حالة الطلب. | `useMenuQuery.ts`، `useCart.ts`، `useOrder.ts` |
| **shadcn/ui** | مو مكتبة بتنزّليها وبس، هي كومبوننتات بتنسخها لجوّا مشروعك وبتصير ملكك وبتعدّلها (Button، Card، Badge، Tabs، Switch، Label، Sonner). | `src/components/ui/` |
| **forEach** | لفّة على مصفوفة لتعمل شي مع كل عنصر: عدّ الكاسات بالسلة، وتقسيم المنيو حسب الفئة. | `useCart.ts`، `App.tsx` |

### جرّب «مختبر الدرس» بالشاشة

- بدّل بين **fetch** و **axios**: نفس النتيجة، بس الكود مختلف.
- بدّل بين **useEffect** و **TanStack Query**: مع useEffect كل مرة في طلب جديد. مع TanStack لما ترجع لطريقة جرّبتها، البيانات بتطلع فوراً من الكاش.
- شغّل **وضع المطوّر**: بيبيّن فوق كل جزء من الشاشة أي hook ورا.

### قواعد الـ SRS يلي انطبقت

- رقم الطاولة جاي من الـ QR (`?table=T04`) ومثبّت فوق.
- لما الكمية توصل لـ 1، زر الناقص بيصير حذف (ما في «صفر كاسة»).
- الموبايل ما بيبعت ولا سعر ولا مجموع: بيبعت الصنف والكمية بس، والسيرفر بيرجّع السعر والمجموع.
- الكمية من 0 لـ 20، ورسائل الخطأ (متل «السلة فاضية.») جاية من السيرفر وبتطلع للمستخدم.

## من عين مطوّرة Flutter 💙

| React | أقرب شي بـ Flutter |
|---|---|
| `useState` | `setState` بـ StatefulWidget |
| `useEffect` + cleanup | `initState` / `didUpdateWidget` + `dispose` |
| Custom hook (`useCart`) | منطق بـ Cubit أو mixin، بس بدون كلاس |
| TanStack Query | `FutureBuilder` مع كاش وإعادة محاولة، أقرب لـ Riverpod `FutureProvider` |
| `axios` | `dio` |
| `fetch` | باكج `http` |
| shadcn/ui | Widgets بتنسخها لمشروعك وبتعدّلها بحرية |
| `forEach` | `list.forEach` بـ Dart |

أكبر فرق حسّيته: بـ Flutter الـ widget بيعيش ككائن، أما بـ React الكومبوننت دالة بتنعاد كل رسمة، وهيك الـ hooks هي يلي بتحفظ الحالة بين الرسمات. وقاعدة مهمة: ما منستدعي hook جوّا `if`.

## التشغيل

```bash
npm install
npm run dev      # http://localhost:5173/cafe-qr-menu-react/?table=T04
npm run build
```

الأدوات: Vite + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui + TanStack Query + axios.

## شكر

شكراً للكوتش **Abdulrahman Fawzy** على شرح الدرس، ولـ **HumaVolve** على مسار AI Product Engineer.

بنته **ألاء سيجري**، مهندسة حواسيب ومطوّرة Flutter.

</div>

---

# ☕ Café Table Menu in React

**Episode 3 of my "AI Product Engineer notebook" series**, from UI design to a working, API-driven UI.

Episode 1 analysed a café QR ordering system (SRS). Episode 2 designed the "table menu" screen in Figma. This repo turns that design into a real React app wired to the coach's Huma Volve Cafe Demo API: menu, cart and order. This episode is the frontend; the backend comes later in the track.

**Live demo:** https://alaabashirsaijary.github.io/cafe-qr-menu-react/?table=T04

## Concepts from the lesson

- **Hooks**: functions starting with `use` that give components state and side effects. Custom hooks here: `useCart`, `useCartId`, `useTableFromQr`, `useMenu`, `useOrder`.
- **useEffect**: side effects after render (API call with `AbortController` cleanup, persisting the cart, setting the tab title).
- **Two ways to call an API**: the menu request written with `fetch` and with `axios` (`src/api/menu.ts`), switchable in the UI; cart and order calls use `axios` (`src/api/cart.ts`).
- **TanStack Query**: `useQuery` with cache keys, retries and loading/error state; `useMutation` for cart edits and placing the order; `refetchInterval` to follow the order status.
- **shadcn/ui**: copy-in components you own (Button, Card, Badge, Tabs, Switch, Label, Sonner) in `src/components/ui`.
- **forEach**: counting cups in the cart and grouping the menu by category.

Use the in-app **lesson lab** to switch fetch/axios and useEffect/TanStack Query, and turn on **dev mode** to see which hook drives each part of the screen.

## Run

```bash
npm install
npm run dev
```

Stack: Vite, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, TanStack Query, axios.

## Thanks

Thanks to coach **Abdulrahman Fawzy** for the lesson and to **HumaVolve** for the AI Product Engineer track.

Built by **Alaa Sijary**, computer engineer and Flutter developer. MIT licensed.
