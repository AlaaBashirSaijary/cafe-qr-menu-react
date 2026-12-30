<div dir="rtl">

# ☕ منيو الطاولة بـ React

**الحلقة التالتة من «دفتر AI Product Engineer»**: من الواجهة لواجهة برمجية.

بالحلقة الأولى حلّلنا نظام طلب القهوة بكافيه وكتبنا الـ SRS، وبالتانية رسمنا شاشة «منيو الطاولة» على Figma. هون نفس الشاشة صارت تطبيق React حقيقي بيجيب المنيو من API، وبيطبّق نفس قواعد الـ SRS.

🔗 **جرّبه مباشرة:** https://alaabashirsaijary.github.io/cafe-qr-menu-react/?table=T04

<p align="center"><img src="docs/screenshot.png" width="320" alt="شاشة منيو الطاولة"> <img src="docs/dev-mode.png" width="320" alt="وضع المطوّر"></p>

## شو فيه من الدرس؟

| المفهوم | شو هو باختصار | وين بالكود |
|---|---|---|
| **Hook** | دالة اسمها بيبلّش بـ `use`، بتخلّي الكومبوننت يحفظ حالة أو يعمل شغلة جانبية. وفينا نعمل hooks خاصة فينا لنجمّع منطق ونعيد استخدامه. | `src/hooks/` |
| **useEffect** | لشي «جانبي» بيصير بعد الرسم: طلب API، حفظ بـ localStorage، تغيير عنوان التاب. بينعاد بس لما تتغيّر الاعتماديات، والـ cleanup بيلغي القديم. | `useMenuWithEffect.ts`، `useCart.ts`، `useTableFromQr.ts` |
| **Custom hooks** | `useCart` (كل منطق السلة)، `useTableFromQr` (رقم الطاولة من رابط الـ QR)، `useMenu`، `useSendOrder` | `src/hooks/` |
| **طريقتين للـ API** | نفس الطلب مكتوب مرة بـ `fetch` ومرة بـ `axios`، وفيكي تبدّلي بيناتهن من الشاشة. | `src/api/menu.ts` |
| **fetch** | موجودة بالمتصفح بلا مكتبة. بس لازم نفحص `response.ok` بإيدنا ونعمل `response.json()`. | `getMenuWithFetch` |
| **axios** | مكتبة طلبات HTTP: بتحوّل JSON لحالها، بترمي خطأ على 4xx/5xx، وفيها `baseURL` و`timeout` و`interceptors`. | `src/api/http.ts` |
| **TanStack Query** | بيدير «حالة السيرفر»: كاش حسب المفتاح، تحميل وخطأ جاهزين، إعادة محاولة، و`useMutation` لإرسال الطلب. | `useMenuQuery.ts`، `useSendOrder.ts`، `main.tsx` |
| **shadcn/ui** | مو مكتبة بتنزّليها وبس، هي كومبوننتات بتنسخ لجوّا مشروعك وبتصير ملكك وبتعدّليها (Button، Card، Badge، Tabs، Switch، Label، Sonner). | `src/components/ui/` |
| **forEach** | لفّة على مصفوفة لتعمل شي مع كل عنصر: جمع السلة، تقسيم الأصناف حسب الفئة، وحساب المجموع بالسيرفر. | `useCart.ts`، `App.tsx`، `fakeServer.ts` |

### جرّبي «مختبر الدرس» بالشاشة

- بدّلي بين **fetch** و **axios**: نفس النتيجة، بس الكود مختلف.
- بدّلي بين **useEffect** و **TanStack Query**: مع useEffect كل مرة في طلب جديد. مع TanStack لما ترجعي لطريقة جرّبتيها، البيانات بتطلع فوراً من الكاش.
- شغّلي **وضع المطوّر**: بيبيّن فوق كل جزء من الشاشة أي hook ورا.

### قواعد الـ SRS يلي انطبقت

- رقم الطاولة جاي من الـ QR (`?table=T04`) ومثبّت فوق.
- الصنف الخلصان ما بيختفي، بيبيّن معطّل ومعه السبب.
- لما الكمية توصل لـ 1، زر الناقص بيصير حذف (ما في «صفر كاسة»).
- المجموع بالسلة تقديري، والنهائي بيحسبه «السيرفر» من أسعار المنيو. (المشروع ستاتيك على GitHub Pages، فالسيرفر هون تجريبي بـ `src/api/fakeServer.ts`، بس بيطبّق نفس القاعدة.)

## من عين مطوّرة Flutter 💙

| React | أقرب شي بـ Flutter |
|---|---|
| `useState` | `setState` بـ StatefulWidget |
| `useEffect` + cleanup | `initState` / `didUpdateWidget` + `dispose` |
| Custom hook (`useCart`) | منطق بـ Cubit أو mixin، بس بدون كلاس |
| TanStack Query | `FutureBuilder` مع كاش وإعادة محاولة، أقرب لـ Riverpod `FutureProvider` |
| `axios` | `dio` |
| `fetch` | باكج `http` |
| shadcn/ui | Widgets بتنسخيها لمشروعك وبتعدّليها بحرية |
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

Episode 1 analysed a café QR ordering system (SRS). Episode 2 designed the "table menu" screen in Figma. This repo turns that screen into a real React app that loads the menu from an API and applies the same SRS rules.

**Live demo:** https://alaabashirsaijary.github.io/cafe-qr-menu-react/?table=T04

## Concepts from the lesson

- **Hooks**: functions starting with `use` that give components state and side effects. Custom hooks here: `useCart`, `useTableFromQr`, `useMenu`, `useSendOrder`.
- **useEffect**: side effects after render (API call with `AbortController` cleanup, persisting the cart, setting the tab title).
- **Two ways to call an API**: the same request written with `fetch` and with `axios` (`src/api/menu.ts`), switchable in the UI.
- **TanStack Query**: `useQuery` with cache keys, retries and loading/error state; `useMutation` to send the order.
- **shadcn/ui**: copy-in components you own (Button, Card, Badge, Tabs, Switch, Label, Sonner) in `src/components/ui`.
- **forEach**: cart totals, grouping items by category, and the server-side total.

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
