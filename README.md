# وب‌سایت رسمی POLYX

وب‌سایت تک‌صفحه‌ای POLYX؛ استودیوی مهندسی نرم‌افزار و هوش مصنوعی. این سند مرجع دائمی تیم توسعه است: چگونه پروژه را اجرا، نگه‌داری و گسترش دهید.

> **وضعیت:** بازطراحی کامل بصری با زبان طراحی الهام‌گرفته از NestJS انجام و راستی‌آزمایی شده است: هدر شناور، هیروی دوستونی با پنجره‌ی مهندسی، موزاییک کارت‌ها، پنل کد خدمات، تایم‌لاین فرایند و پاورقی تیره. `npm install`، `npm run check`، `npm run build` و `npm run test:e2e` همه با موفقیت اجرا شده‌اند. `package-lock.json` در آرشیو هست و باید کامیت شود. نتایج واقعی در `TEST_REPORT.md` است.
>
> **تغییرناپذیر:** لوگو، فونت، همه‌ی داده‌های `src/content`، سئو و رفتارهای موجود دست نخورده‌اند. این بازطراحی فقط لایه‌ی نمایش است.

## ۱. معرفی پروژه

یک سایت تک‌صفحه‌ای فارسی (راست‌به‌چپ) با این مسیر برای بازدیدکننده: معرفی برند ← فناوری‌ها ← خدمات ← پروژه‌ها ← فرایند توسعه ← تیم ← پرسش‌های متداول ← همکاری و تماس ← پاورقی. هیچ بک‌اند، پایگاه‌داده، احراز هویت یا CMS ندارد.

## ۲. اهداف پروژه

معرفی هویت POLYX، نمایش توانایی فنی و خدمات، نمایش پروژه‌ها، توضیح فرایند محصول، معرفی تیم، ایجاد اعتماد و دریافت درخواست همکاری. هیچ مشتری، جایزه، آمار یا سابقه‌ی ساختگی در سایت وجود ندارد و نباید اضافه شود.

## ۳. پشته‌ی فناوری

| بخش | انتخاب |
|---|---|
| چارچوب | Next.js (App Router) ‏`^15.1`، React ‏`^19`، TypeScript |
| استایل | CSS ساده با توکن‌های طراحی (بدون Tailwind و بدون کتابخانه‌ی UI) |
| فونت | Yekan Bakh از طریق `next/font/local` |
| تست واحد/کامپوننت | Vitest + Testing Library (jsdom) |
| تست E2E و دسترس‌پذیری | Playwright + `@axe-core/playwright` |

وابستگی‌های اجرایی فقط `next`، `react` و `react-dom` هستند.

## ۴. پیش‌نیازها

Node.js ‏`>=20.11` (فایل `.nvmrc` موجود است) و npm. برای تست E2E یک‌بار `npx playwright install chromium` اجرا کنید.

## ۵. نصب

```bash
npm install
cp .env.example .env.local   # اختیاری؛ بخش «مدیریت محتوا» را ببینید
```

## ۶. راه‌اندازی توسعه‌ی محلی

```bash
npm run dev      # http://localhost:3000
```

## ۷. دستورهای توسعه

| دستور | کار |
|---|---|
| `npm run dev` | سرور توسعه |
| `npm run lint` | ESLint (`next/core-web-vitals` و `next/typescript`) |
| `npm run typecheck` | بررسی TypeScript بدون خروجی |
| `npm run check` | lint + typecheck + test + build پشت‌سرهم |

## ۸. دستورهای ساخت

```bash
npm run build && npm run start
```

## ۹. دستورهای تست

```bash
npm test               # Vitest: واحد و کامپوننت
npm run build && npm run test:e2e   # Playwright روی سرور تولیدی
node scripts/contrast.mjs           # نسبت کنتراست همه‌ی جفت‌رنگ‌های طراحی (بدون وابستگی)
```

## ۱۰. معماری پروژه

- **محتوا جدا از ظاهر:** همه‌ی متن و داده در `src/content/` است؛ کامپوننت‌ها فقط نمایش می‌دهند.
- **Server Component به‌صورت پیش‌فرض:** فقط جایی که تعامل لازم است `'use client'` دارد: `Header`، `Accordion`، `ServiceExplorer`، `TeamCarousel`، `ContactForm`، `ScrollReveal`.
- **پایداری در برابر داده‌ی خالی:** پروژه‌ی خالی، نقش خالی، ایمیل تنظیم‌نشده و لینک اجتماعی خالی هیچ‌کدام صفحه را نمی‌شکنند؛ یا جایگاه نشان‌دار دیده می‌شود یا مورد پنهان می‌شود.

## ۱۱. ساختار پوشه‌ها

```
src/
  app/                 layout.tsx (متادیتا، فونت، JSON-LD)، page.tsx، robots.ts، sitemap.ts،
                       not-found.tsx، icon.svg، apple-icon.png، fonts/
  components/
    SitePage.tsx       ترکیب کل صفحه (هدر ← ۸ بخش ← فوتر)
    layout/            Header، Footer، PageContainer، SectionContainer
    sections/          Hero، Technologies، Services، Projects، Process، Team، Faq، Contact و زیرکامپوننت‌ها
    ui/                Button، IconButton، Icon، Badge، Eyebrow، Divider، SectionHeading، SocialLink، Logo، Accordion
    interaction/       ScrollReveal، useActiveSection، ActiveNavigationIndicator، CarouselControls
  content/             brand، navigation، sections، technologies، services، projects، process،
                       team، faqs، contact، social، seo (+ index.ts)
  lib/                 env.ts، contact.ts (اعتبارسنجی و mailto)، jsonld.ts، format.ts، cn.ts
  styles/              tokens.css، base.css، layout.css، ui.css، sections.css
  types/content.ts     قرارداد نوع همه‌ی داده‌های محتوا
public/                brand/ (لوگوها)، fonts/ (نسخه‌های woff/ttf)، og.png
tests/unit, tests/e2e  تست‌ها
scripts/               contrast.mjs و ابزار محلی harness (بخش ۲۶)
```

## ۱۲. معماری کامپوننت‌ها

هر بخش یک کامپوننت مستقل دارد (`Hero`، `Technologies`، …) که از `SectionContainer` و `SectionHeading` استفاده می‌کند. اجزای تکرارشونده‌ی کوچک (`Badge`، `Button`، `Accordion`، `Icon`) در `ui/` هستند. نام کلاس‌های CSS از الگوی `block__element--modifier` پیروی می‌کند و هر کلاس در یکی از فایل‌های `src/styles` تعریف شده است.

## ۱۳. سیستم استایل و توکن‌های طراحی

همه‌ی رنگ، اندازه و حرکت در `src/styles/tokens.css` تعریف شده است؛ مقدار ثابت رنگ را در جای دیگر ننویسید. **سبز ممنوع است** و تست `tests/unit/content.test.ts` رنگ‌های سبزگرا را رد می‌کند. تست همان فایل هر `var(--x)` تعریف‌نشده را هم می‌گیرد.

**دو تم، یک قرارداد:** کامپوننت‌ها فقط از متغیرهای معنایی (`--c-bg`، `--c-panel`، `--c-text`، `--c-line`، `--c-accent-link`، …) می‌خوانند. تم تیره (سرمه‌ای عمیق، `--c-bg: #080d18`) در `:root` است و تم روشن (`--c-bg: #f4f7fc`) با `[data-theme='light']` روی هر بخش فعال می‌شود. `SectionContainer` با پراپ `tone` این کار را می‌کند. برای اضافه‌کردن بخش روشن دیگر، `tone="light"` بدهید و در صورت نیاز کلاس `section--paper` را برای سطح سفید اضافه کنید.

آکسان اصلی آبی الکتریک است (`--c-accent: #356df3` تیره، `--c-accent: #2457d6` روشن). متن پیوند `--c-accent-link` است تا در هر دو تم کنتراست AA داشته باشد. `node scripts/contrast.mjs` همه‌ی جفت‌رنگ‌های هر دو تم را می‌سنجد (۲۶ جفت).

**زبان بصری:** کارت‌های نرم و گرد (`--r-sm` تا `--r-xl`)، هدر شناور با بلور پس‌زمینه، پنجره‌های ادیتوری با نوار عنوان و نقطه‌ها، و شبکه‌های فنی محو. کلاس `.facet` حالا یک پنل گرد ساده است؛ برش ۴۵ درجه‌ی نسخه‌ی قبلی حذف شد. تیترهای بخش‌ها یک برچسب لاتین تزئینی (`SectionHeading` با پراپ `kicker`) و ریتم روشن/تیره‌ی برنامه‌ریزی‌شده دارند.

**حرکت:** ورود کلمه‌به‌کلمه‌ی تیتر هیرو، ورود پنجره‌ی نماد، `ScrollReveal` برای گام‌های فرایند، نشانگر لغزان ناوبری، و گذارهای hover و تب. همه فقط با `opacity`/`transform` کار می‌کنند و با `prefers-reduced-motion` کامل غیرفعال می‌شوند. محتوا بدون JavaScript دیده می‌شود.

## ۱۴. تایپوگرافی و فونت

فونت Yekan Bakh **فقط یک وزن (400)** دارد. بنابراین:

- هرگز `font-weight` سنگین یا `<b>` برای ایجاد تأکید استفاده نکنید؛ `font-synthesis: none` فعال است و مرورگر بولد جعلی نمی‌سازد. سلسله‌مراتب با اندازه، رنگ و فاصله ساخته می‌شود.
- هرگز `letter-spacing` غیرصفر روی متن فارسی نگذارید (حروف از هم جدا می‌شوند). تست آن را می‌گیرد.
- فونت فقط `woff2` در `src/app/fonts` را `next/font/local` بارگذاری می‌کند؛ `woff`/`ttf` در `public/fonts` فقط نسخه‌ی پشتیبان هستند. اگر وزن‌های دیگر تهیه شد، آرایه‌ی `src` را در `layout.tsx` گسترش دهید.
- نام‌های لاتین (Next.js، POLYX) را با `<bdi dir="ltr" lang="en">` بپوشانید تا ترازشان در متن راست‌به‌چپ درست بماند. فونت نماد فلش ندارد؛ فلش‌ها SVG هستند.

## ۱۵. لوگو و مدیریت دارایی

فایل‌های اصلی در `public/brand/` هستند و بدون تغییر استفاده می‌شوند. لاک‌آپ افقی رسمی (`POLYX_04`) متن مشکی دارد و روی پس‌زمینه‌ی تیره دیده نمی‌شود؛ بنابراین `POLYX_05_lockup_horizontal_reverse.svg` تنها با **جابه‌جایی رنگ سیاه و سفید** از روی آن ساخته شد (هندسه دست‌نخورده). بخش هیرو شکل نماد را (مسیرهای رسمی، سفید) به‌صورت نقشه‌ی مهندسی نشان می‌دهد؛ این یک عنصر تصویری است و جایگزین لوگوی رسمی نیست. **فایل رسمی ریورس از طرف طراح برند را جایگزین `POLYX_05` کنید.** نمادک سایت `src/app/icon.svg` (نسخه‌ی مشکی رسمی) است. `og.png` و `apple-icon.png` از همین SVGها ساخته شده‌اند.

## ۱۶. پیاده‌سازی RTL

`<html lang="fa" dir="rtl">` در `layout.tsx` تنظیم می‌شود. استایل‌ها از ویژگی‌های منطقی (`inline-start`، `margin-inline`، `padding-block`) استفاده می‌کنند. چیدمان‌ها برای RTL طراحی شده‌اند (نه صرفاً آینه): جهت فلش‌ها با `.icon--end/.icon--start`، تایم‌لاین فرایند و ریسه‌ی تب‌ها با ویژگی‌های منطقی، اسلایدر تیم با کلید ArrowLeft برای «بعدی» و کشیدن به راست برای «بعدی». برای افزودن زبان انگلیسی در آینده: متن‌ها در `src/content` متمرکزند؛ کافی است برای هر زبان یک مجموعه‌ی محتوا و مسیر `[locale]` اضافه شود و `dir` از تنظیمات برند خوانده شود. قواعد `[dir='ltr']` از پیش در CSS وجود دارند.

## ۱۷. قواعد طراحی ریسپانسیو

رویکرد mobile-first با نقاط شکست `30rem`، `48rem`، `64rem`. تایپوگرافی با `clamp()` سیال است. نوار ناوبری از `64rem` به بالا نمایان می‌شود و پایین‌تر منوی همبرگری دارد. فرایند توسعه در دسکتاپ افقی و در موبایل عمودی است. نکته‌ها: بدون اسکرول افقی، هدف لمسی دست‌کم ۲۴ پیکسل (اغلب ۴۴)، و پنل‌های `overflow: hidden` نباید حلقه‌ی فوکوس را ببرند؛ کنترل‌های داخل پنل با فاصله‌ی داخلی کافی چیده شده‌اند.

## ۱۸. مدیریت محتوای متمرکز

| چه چیزی | کجا |
|---|---|
| نام و توضیح برند | `src/content/brand.ts` |
| منو و CTA | `src/content/navigation.ts` |
| عنوان بخش‌ها و متن هیرو | `src/content/sections.ts` |
| فناوری‌ها | `src/content/technologies.ts` |
| خدمات | `src/content/services.ts` |
| پروژه‌ها | `src/content/projects.ts` |
| مراحل فرایند | `src/content/process.ts` |
| تیم | `src/content/team.ts` |
| پرسش‌های متداول | `src/content/faqs.ts` |
| تماس | `src/content/contact.ts` + متغیر محیطی |
| شبکه‌های اجتماعی | `src/content/social.ts` |
| سئو | `src/content/seo.ts` |

متغیرهای محیطی (`.env.example`): `NEXT_PUBLIC_SITE_URL` (نشانی نهایی سایت؛ canonical، sitemap و JSON-LD را فعال می‌کند) و `NEXT_PUBLIC_CONTACT_EMAIL` (مقصد پیش‌نویس ایمیل فرم). هر دو خالی بمانند سایت پایدار است و صادقانه اعلام می‌کند که مقصدی تنظیم نشده. مقدارهای `NEXT_PUBLIC_*` در زمان ساخت داخل بسته قرار می‌گیرند؛ پس از تغییر دوباره build بگیرید.

## ۱۹. افزودن یک فناوری

فقط فناوری‌هایی که تیم تأیید کرده است. در `technologies.ts` به آرایه‌ی `items` دسته‌ی مناسب اضافه کنید:

```ts
{ id: 'typescript', name: 'TypeScript' }   // icon اختیاری است (فعلاً 'nextjs' | 'react')
```

برای آیکون جدید، نام را در `TechIconName` (`types/content.ts`) و `Icon.tsx` اضافه کنید. دسته‌ی خالی خودکار جایگاه نقطه‌چین نشان می‌دهد؛ برای پنهان‌کردن دسته‌های خالی `showEmptyTechnologyCategories = false` بگذارید.

## ۲۰. افزودن یک سرویس

یک شیء به `services.ts` اضافه کنید (`id`، `title`، `summary`، `capabilities`، `visual`). `visual` یکی از `systems | intelligence | mobile` است؛ برای ترکیب تصویری جدید نوع را در `ServiceVisualKind` گسترش دهید و شاخه‌ی SVG را در `ServiceVisual.tsx` بنویسید. فقط خدماتی را اضافه کنید که POLYX واقعاً ارائه می‌دهد.

## ۲۱. افزودن یک پروژه

فقط پروژه‌ی واقعی. در `projects.ts`:

```ts
export const projects: Project[] = [
  {
    id: 'order-platform', name: '…', description: '…', category: 'وب‌اپلیکیشن',
    technologies: ['Next.js'], status: 'live',           // live | in-progress | concept
    thumbnail: { src: '/projects/order-platform.png', alt: '…', width: 1200, height: 750 },
    url: 'https://…', caseStudyUrl: 'https://…', featured: true,
  },
];
```

تصویر را در `public/projects/` بگذارید (تصاویر راه‌دور نیاز به `images.remotePatterns` دارند). با اولین پروژه، وضعیت خالی خودکار با شبکه‌ی کارت‌ها جایگزین می‌شود.

## ۲۲. افزودن یا ویرایش عضو تیم

در `team.ts` فیلدهای `role`، `bio`، `skills`، `expertise`، `socials` و `portrait` را برای هر عضو پر کنید (`null`/خالی یعنی جایگاه نشان‌دار). عضو جدید: یک شیء با `id`، `name` (لاتین)، `nameFa`، `monogram` (دو حرف لاتین). پیوندها باید `https://` باشند. برای عکس، فایل را در `public/team/` بگذارید و `portrait: { src, alt }` را مقدار دهید؛ بدون عکس، مونوگرام تایپوگرافیک نمایش داده می‌شود. اسلایدر بدون تغییر کد با تعداد اعضا سازگار است.

## ۲۳. ویرایش پرسش‌های متداول

آرایه‌ی `faqs.ts` (`id` یکتا، `question`، `answer`). تست محتوا هر پاسخی را که عدد (قیمت، زمان، درصد) داشته باشد رد می‌کند تا وعده‌ی ناخواسته داده نشود.

## ۲۴. به‌روزرسانی تماس و شبکه‌های اجتماعی

ایمیل را در `.env.local` یا تنظیمات میزبان بگذارید. برای هر شبکه‌ی اجتماعی در `social.ts` مقدار `href` را به نشانی تأییدشده تغییر دهید؛ `null` یعنی پنهان. فرم تماس سروری ندارد: با ایمیل تنظیم‌شده، پیش‌نویس `mailto:` باز می‌شود و پیام صراحتاً می‌گوید هنوز ارسال نشده؛ بدون ایمیل، می‌گوید مقصد تنظیم نشده و دکمه‌ی «کپی متن پیام» می‌دهد. هیچ‌جا پیام موفقیت جعلی نشان داده نمی‌شود. اگر بعداً بک‌اند اضافه شد، منطق در `src/lib/contact.ts` (`resolveSubmission`) و `ContactForm.tsx` است.

## ۲۵. پیکربندی سئو

متن عنوان/توضیح در `seo.ts`؛ متادیتا، Open Graph و Twitter Card در `layout.tsx`؛ `robots.txt` در `app/robots.ts`؛ `sitemap.xml` در `app/sitemap.ts` (تا زمانی که `NEXT_PUBLIC_SITE_URL` تنظیم نشود خالی است)؛ JSON-LD (`Organization` و `WebSite`) در `lib/jsonld.ts` فقط با داده‌ی تأییدشده. **پیش از انتشار `NEXT_PUBLIC_SITE_URL` را تنظیم کنید**؛ در غیر این‌صورت نشانی‌های Open Graph مطلق نخواهند بود. هیچ‌گاه آدرس، تلفن، شبکه‌ی اجتماعی، جایزه یا نظر ساختگی به JSON-LD اضافه نکنید (تست آن را می‌گیرد).

## ۲۶. اجرای تست‌ها

- `npm test`: ‏`tests/unit/*.test.ts` (منطق خالص، یکپارچگی محتوا و توکن، و `preservation.test.ts` که هش دارایی‌های برند و فونت و همه‌ی داده‌ها و SEO را قفل می‌کند) و `tests/unit/components/*.test.tsx` (کامپوننت‌ها با Testing Library).
- `npm run build && npm run test:e2e`: ‏`tests/e2e` روی دو پروژه‌ی دسکتاپ و موبایل؛ شامل ساختار، ناوبری، منوی موبایل، FAQ، اسلایدر، فرم، ۱۰ عرض ریسپانسیو، axe، و `redesign.spec.ts` که حضور همه‌ی داده‌ها در صفحه و ریتم تم روشن/تیره را می‌سنجد.
- مرورگر Playwright در این ماشین به کتابخانه‌های سیستمی نیاز دارد؛ اگر اجرا نشد `npx playwright install --with-deps chromium` را روی ماشین خودتان اجرا کنید.
- `scripts/harness/`: ابزار اختیاری که `SitePage` را بدون Next رندر و در Chromium بررسی می‌کند (به `esbuild` و `playwright` نیاز دارد؛ شرح در `TEST_REPORT.md`). برای کار روزمره لازم نیست.

## ۲۷. استقرار

**Vercel:** مخزن را وصل کنید؛ تنظیمات پیش‌فرض Next.js کافی است. متغیرهای `NEXT_PUBLIC_SITE_URL` و `NEXT_PUBLIC_CONTACT_EMAIL` را در Project Settings بگذارید. **میزبان Node:** `npm ci && npm run build && npm run start` (پورت با `-p`). هدرهای امنیتی پایه در `next.config.mjs` است؛ سیاست CSP عمداً اضافه نشده چون باید پس از آزمون روی دامنه‌ی نهایی تنظیم شود. هیچ استقراری در این آرشیو انجام نشده است.

## ۲۸. توسعه‌ی آینده

- بخش جدید: کامپوننت در `sections/`، داده در `content/` (با نوع در `types/content.ts`)، افزودن به `SitePage.tsx`، `navigation.ts` و `SectionId`. یک `id` و `aria-labelledby` برای `<section>` فراموش نشود.
- هر رفتار تعاملی جدید: ابتدا تست کامپوننت و E2E بنویسید و اسکن axe را اجرا کنید.
- حرکت: فقط opacity/transform، همیشه با احترام به `prefers-reduced-motion`، و محتوا بدون JavaScript دیده شود.
- پیش از ادغام: `npm run check`.
