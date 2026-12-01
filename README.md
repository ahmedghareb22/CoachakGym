<div align="center">

# COACHAK — Athletic Performance Club & Gear Store

**Architectural strength floors, Olympic conditioning, contrast recovery suites, and precision training equipment.**

[![Next.js 15](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?style=flat-square&logo=three.js)](https://docs.pmnd.rs/react-three-fiber)
[![next-intl](https://img.shields.io/badge/i18n-EN_%2F_AR_(RTL)-C6FF3D?style=flat-square)](https://next-intl.dev/)

[English Documentation](#english-documentation) • [التوثيق باللغة العربية](#التوثيق-باللغة-العربية)

<br />

<img src="./docs/coachak-preview.jpg" alt="Coachak Website Preview" width="100%" />

</div>

---

<a id="english-documentation"></a>

## English Documentation

### Overview

**Coachak** is a bilingual (`en` / `ar` with full RTL mirroring) athletic performance club and e-commerce gear platform built with Next.js 15 App Router. It pairs an architectural obsidian-and-electric-lime visual system (with light & dark themes) with scroll-choreographed 3D equipment, interactive athletic calculators, live branch mapping, and a complete gear store.

All copy, branding, products, branches, trainers, schedules, and 3D scroll keyframes are centralized inside `src/data/`, `src/i18n/`, and `src/styles/tokens.css`, allowing full white-label customization without touching UI components.

---

### Facility & Store Visuals

| Flagship Arena | Strength Floor | Recovery Suite | Calibrated Gear |
| :---: | :---: | :---: | :---: |
| <img src="./src/assets/images/hero_coachak_arena_1796103484801.jpg" alt="Coachak Arena" width="220" /> | <img src="./src/assets/images/facility_strength_zone_1796103484270.jpg" alt="Strength Zone" width="220" /> | <img src="./src/assets/images/facility_recovery_lounge_1796103485369.jpg" alt="Recovery Lounge" width="220" /> | <img src="./src/assets/images/product_dumbbell_pro_1796103485410.jpg" alt="Pro Dumbbell" width="220" /> |

---

### Key Features

#### 1. Scroll-Choreographed 3D & Motion System
- **Interactive 3D Dumbbell (`@react-three/fiber` + `@react-three/drei`)**: Procedural dumbbell rendered in a dynamically loaded, SSR-disabled canvas (`DumbbellCanvasLoader`) driven by GSAP `ScrollTrigger` keyframes across homepage sections—featuring rotation, spatial positioning, exploded assembly view, RTL horizontal mirroring, and a hidden click rep-counter easter egg.
- **Editorial Scroll & Micro-Interactions**: Built with GSAP + `ScrollTrigger`, `Lenis` smooth scrolling, and `motion/react` (`Reveal`, `SplitText`, `TextScramble`, `MagneticButton`, `Counter`, `Marquee`, `PageTransition`, `CustomCursor`, and `Preloader`).

#### 2. Bilingual Architecture (`en` / `ar`) & Theme Switching
- **Locale-Based Routing (`next-intl`)**: Automatic routing for `/en/...` (`dir="ltr"`) and `/ar/...` (`dir="rtl"`), complete Arabic translations, RTL-mirrored icons/sliders/3D keyframes, and localized metadata.
- **Dark & Light Modes (`next-themes`)**: Obsidian dark mode (`#0a0a0b` + `#c6ff3d` electric lime) and warm alabaster light mode (`#f7f6f2`), governed by CSS design tokens.

#### 3. E-Commerce Gear Store & Persistent Cart
- **Catalog & Product Pages (`/shop`, `/shop/[slug]`)**: Search, category filters, sorting, stock/badge tags, pre-rendered static product detail pages (`generateStaticParams`), and dynamic per-product Open Graph images.
- **Cart & Wishlist (`Zustand`)**: Persistent `localStorage` state with slide-over `CartDrawer`, quantity controls, subtotal calculation, and validated checkout flow with order confirmation codes.

#### 4. Memberships, Schedules & Interactive Training Tools
- **Plans & Enrollment (`/plans`)**: Monthly/annual billing toggle, tier comparison matrix, interactive **Find Your Plan** recommendation quiz, and validated join form (`/api/join`).
- **Class Timetable & Calendar Export**: Filterable weekly training schedule with instant `.ics` calendar file download per session.
- **Athletic Toolkit (`/about`, `/plans`)**:
  - **1RM, BMI & TDEE Calorie Calculators**
  - **HIIT Interval Timer** with synthesized Web Audio work/rest cues
  - **Interactive Muscle-Group Explorer** with targeted workouts
  - **Live Club Capacity Indicator** across branches

#### 5. Interactive Branch Maps, Media & Contact
- **Locations (`/locations`)**: Branch directory paired with an interactive **Leaflet + OpenStreetMap** map (client-side only, zero API keys needed).
- **Media Gallery (`/media`)**: Filterable masonry gallery, fullscreen lightbox, video showcase player, and interactive before/after transformation slider.
- **About & Contact (`/about`, `/contact`)**: Club timeline, coaching roster, facility amenities, FAQ accordion, and React Hook Form + Zod validated contact/newsletter endpoints.

#### 6. Technical SEO & Structured Data
- Localized `generateMetadata` per route with canonical URLs and `hreflang` (`en`, `ar`, `x-default`).
- Reusable `<JsonLd>` component emitting `Organization`, `WebSite`, `HealthClub` / `SportsActivityLocation`, `Product`, `ItemList`, `FAQPage`, and `BreadcrumbList` schemas.
- Dynamic `opengraph-image.tsx` (site-wide and per product), `sitemap.ts`, `robots.ts`, and `manifest.ts`.

---

### Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | Next.js 15 (App Router), React 19, TypeScript (Strict Mode) |
| **Styling & UI** | Tailwind CSS v4, CSS Design Tokens, `lucide-react`, `clsx`, `tailwind-merge` |
| **3D & Animation** | Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP + ScrollTrigger, Lenis, Motion (`motion/react`) |
| **i18n & Theming** | `next-intl` (`/en` & `/ar` RTL), `next-themes` |
| **Backend & Database** | Turso (`@libsql/client`), Drizzle ORM (`drizzle-kit`), Next.js Server Actions |
| **Admin Auth & Exports** | `jose` (HS256 HttpOnly cookie), `exceljs` (`.xlsx` workbooks), Vercel Blob (`@vercel/blob`), Telegram Bot API |
| **State & Forms** | Zustand (persisted), React Hook Form, Zod |
| **Maps** | Leaflet + OpenStreetMap |

---

### Pages & API Routes

| Route | Description |
| :--- | :--- |
| `/[locale]` | Home page (Hero, Marquee, About Preview, Why Us, Classes Scroller, Plans Preview, Trainers Carousel, Testimonials, Media Teaser, Shop Teaser, Final CTA) |
| `/[locale]/about` | Club story timeline, facilities, coaches, amenities, muscle explorer, and FAQ |
| `/[locale]/plans` | Membership tiers, billing toggle, comparison table, Find Your Plan quiz, calculators, interval timer, timetable, and join form |
| `/[locale]/shop` | Filterable athletic gear catalog |
| `/[locale]/shop/[slug]` | Static-generated product detail page with dynamic OG image & `Product` JSON-LD |
| `/[locale]/locations` | Branch cards, live capacity indicators, and interactive Leaflet map |
| `/[locale]/media` | Masonry photo gallery, lightbox, video player, and before/after slider |
| `/[locale]/contact` | Contact details and validated inquiry form |
| `/[locale]/admin` | Protected Bilingual Admin Dashboard (Overview, Orders, Order Detail, Products CRUD, Settings) |
| `/[locale]/admin/login` | Admin sign-in (and first-run password claim if `ADMIN_PASSWORD` is unset) |
| `/api/admin/export/*` | Authenticated `.xlsx` Excel export routes for filtered orders & products |
| `/api/admin/upload` | Authenticated product image upload endpoint backed by Vercel Blob |
| `/api/contact` • `/api/join` • `/api/newsletter` | Next.js route handlers for form submissions |

---

### Project Architecture

```text
src/
├─ app/
│  ├─ [locale]/                 # Localized routes (en / ar), loading, not-found
│  ├─ api/                      # Contact, join, and newsletter route handlers
│  ├─ manifest.ts               # Web App Manifest
│  ├─ opengraph-image.tsx       # Dynamic global OG card
│  ├─ robots.ts & sitemap.ts    # Automated crawl & localized URL index
├─ features/                    # Domain modules (components, hooks, stores, types)
│  ├─ about/                    # Timeline, Facilities, Trainers, Amenities, FAQ
│  ├─ cart/                     # CartDrawer & persisted Zustand store
│  ├─ contact/                  # ContactForm & InfoBlocks
│  ├─ home/sections/            # 11 modular homepage sections
│  ├─ locations/                # Branch directory & Leaflet map
│  ├─ media/                    # MasonryGallery, Lightbox, VideoPlayer, BeforeAfterSlider
│  ├─ plans/                    # Pricing cards, billing toggle, comparison & join form
│  ├─ schedule/                 # Filterable timetable & .ics export
│  ├─ shop/                     # Catalog, product cards, filters & detail view
│  └─ tools/                    # Quiz, calculators, interval timer, capacity & muscle explorer
├─ components/
│  ├─ layout/                   # Navbar, Footer, MobileMenu, ThemeToggle, LanguageSwitcher, StickyShopPill
│  ├─ motion/                   # Reveal, SplitText, TextScramble, Marquee, Counter, SmoothScroll, CustomCursor, Preloader
│  ├─ seo/                      # Reusable JsonLd injector
│  └─ ui/                       # Button, MagneticButton, Card, Modal, Accordion, Tabs, Badge, Input
├─ three/                       # Procedural 3D Dumbbell, materials, lights, env & GSAP scroll timeline
├─ data/                        # Single source of truth (site.config, assets, products, plans, branches, classes, etc.)
├─ i18n/                        # next-intl routing, request config, messages/en.json & messages/ar.json
├─ hooks/                       # Shared hooks (useMediaQuery, useReducedMotion, useIsMobile, useLocalStorage)
├─ lib/                         # SEO builders, formatters, UI store, constants & helpers
├─ styles/                      # Tailwind v4 entry (globals.css) & design tokens (tokens.css)
└─ types/                       # Strict TypeScript definitions
```

---

### Getting Started

#### 1. Install Dependencies
```bash
npm install
```

#### 2. Free Turso Database Setup
1. Install the Turso CLI and sign in (`turso auth signup` or `turso auth login`).
2. Create a database: `turso db create coachak-store`
3. Copy your database URL: `turso db show coachak-store --url` (`libsql://...`)
4. Create an auth token: `turso db tokens create coachak-store`

#### 3. Telegram Bot Alerts Setup (Optional, Free)
1. Open **@BotFather** on Telegram, send `/newbot`, and follow the prompts to copy your `TELEGRAM_BOT_TOKEN`.
2. Send any message to your new bot, then open `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates` in your browser and copy `message.chat.id` as `TELEGRAM_CHAT_ID`.

#### 4. Environment Variables (`.env.local` & Vercel)
Create `.env.local` from `.env.example`:
```env
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
TURSO_DATABASE_URL="libsql://your-db.turso.io"
TURSO_AUTH_TOKEN="your-turso-token"
ADMIN_PASSWORD="choose-a-strong-password"
AUTH_SECRET="32-plus-char-random-hex-secret"
TELEGRAM_BOT_TOKEN="optional-bot-token"
TELEGRAM_CHAT_ID="optional-chat-id"
BLOB_READ_WRITE_TOKEN="optional-vercel-blob-token"
```

#### 5. Push Schema & Seed Initial Products
```bash
npm run db:push
npm run db:seed
```

#### 6. Run Development Server & Production Build
```bash
npm run dev
# Open http://localhost:3000/en (Storefront) or http://localhost:3000/en/admin (Dashboard)

npm run lint
npm run build
npm start
```

#### 7. Deploy to Vercel
1. Push your repository to GitHub and import it in **Vercel**.
2. Add the environment variables above under **Project Settings → Environment Variables**.
3. Optionally enable **Vercel Blob** storage so `BLOB_READ_WRITE_TOKEN` is injected for direct product image uploads (external HTTPS image URLs also work without Blob).
4. Deploy — Vercel builds with `npm run build` automatically.

#### Known Limitations
- **Single Shared Admin Password**: Authentication uses a single `ADMIN_PASSWORD` secret rather than multi-user roles/accounts.
- **In-Memory Rate Limiting**: Checkout and admin login rate limits run in memory per serverless instance; for strict multi-region throttling at scale, pair with Upstash Redis or Vercel WAF.

---

### Customization Guide

- **Gym Name, Tagline, Contact & Accent Color**: Edit `src/data/site.config.ts` (`name`, `tagline`, `description`, `email`, `phone`, `whatsapp`, `socials`, `accentHex`).
- **Design Tokens & Theme Colors**: Edit `src/styles/tokens.css` (`:root` light mode & `.dark` dark mode variables).
- **Translations (English & Arabic)**: Update `src/i18n/messages/en.json` and `src/i18n/messages/ar.json`.
- **Branches & Map Coordinates**: Update `src/data/branches.ts` to automatically update the Locations page, Leaflet markers, capacity cards, and `HealthClub` JSON-LD.
- **Store Catalog**: Update `src/data/products.ts` to update `/shop`, `/shop/[slug]` static params, product OG images, and `Product` / `ItemList` JSON-LD.
- **Plans, Classes, Trainers, Media & FAQ**: Update `src/data/plans.ts`, `src/data/classes.ts`, `src/data/trainers.ts`, `src/data/media.ts`, and `src/data/faq.ts`.
- **3D Dumbbell Scroll Keyframes**: Adjust `DUMBBELL_KEYFRAMES` inside `src/three/useDumbbellTimeline.ts`.

---

<div dir="rtl" id="التوثيق-باللغة-العربية">

## التوثيق باللغة العربية

### نبذة عن المشروع

**كوتشاك (Coachak)** هي منصة ويب متكاملة لنادٍ رياضي فاخر ومتجر معدات وملابس تدريب احترافية، مبنية باستخدام **Next.js 15 (App Router)** وتدعم اللغتين **الإنجليزية (`/en`)** و**العربية (`/ar`)** مع قلب كامل لاتجاه الواجهة (**RTL**) وحركات ثلاثية الأبعاد وتفاعلات تمرير متزامنة.

تم تصميم البنية البرمجية بحيث تكون جميع النصوص، بيانات الفروع، المنتجات، الخطط، المدربين، الجداول، وألوان الهوية البصرية مفصولة بالكامل داخل مجلدات `src/data/` و`src/i18n/` وملف `src/styles/tokens.css` لتسهيل إعادة استخدام المشروع أو تغيير اسم النادي وهويته من مكان واحد.

---

### المميزات الرئيسية

#### 1. تجربة ثلاثية الأبعاد وحركات تمرير احترافية
- **دمبل ثلاثي الأبعاد تفاعلي (`Three.js` / `@react-three/fiber`)**: مجسم دمبل مُنشأ برمجيًا يتفاعل مع التمرير عبر `GSAP ScrollTrigger`، ويتحرك ويدور ويتفكك (Exploded View) بين أقسام الصفحة الرئيسية مع دعم عكس الاتجاه للغة العربية (RTL) وعداد تكرارات مخفي عند النقر عليه.
- **حركات سلسة وتفاعلات دقيقة**: تمرير ناعم عبر `Lenis`، وتأثيرات نصوص وظهور متقدمة (`SplitText`، `TextScramble`، `Reveal`، `MagneticButton`، مؤشر مخصص، وشاشة تحميل مبدئية).

#### 2. ثنائية اللغة (العربية والإنجليزية) والوضع الليلي/النهاري
- **دعم كامل للغة العربية (RTL)**: توجيه تلقائي للمسارات `/en/...` و`/ar/...` باستخدام `next-intl` مع ترجمة شاملة وعكس اتجاه الأيقونات والمنزلقات والمشهد ثلاثي الأبعاد.
- **الوضع الداكن والفاتح (`next-themes`)**: تصميم داكن بلون الأوبسيديان (`#0a0a0b`) مع لمسات الليموني الكهربائي (`#c6ff3d`)، بالإضافة إلى وضع نهاري دافئ بتباين عالٍ.

#### 3. متجر معدات وملابس رياضية متكامل
- **كتالوج المتجر وصفحات المنتجات (`/shop`, `/shop/[slug]`)**: بحث فوري، تصفية حسب الفئة، ترتيب الأسعار، توليد ثابت لصفحات المنتجات (`generateStaticParams`)، وصور مشاركة Open Graph ديناميكية لكل منتج.
- **سلة التسوق وقائمة المفضلة (`Zustand`)**: حفظ دائم في `localStorage` مع سلة جانبية تفاعلية (`CartDrawer`)، تعديل الكميات، ونموذج إتمام طلب مع رمز تأكيد.

#### 4. العضويات والأدوات الرياضية التفاعلية
- **باقات الاشتراك (`/plans`)**: التبديل بين الاشتراك الشهري والسنوي، جدول مقارنة الباقات، **اختبار تحديد الخطة المناسبة (Quiz)**، ونموذج تسجيل مرتبط بـ `/api/join`.
- **جدول الحصص التدريبية**: تصفية الحصص الأسبوعية مع إمكانية تنزيل الحصة كملف تقويم (`.ics`) مباشرة.
- **أدوات رياضية مدمجة**:
  - **حاسبة الوزن المثالي (BMI)، السعرات الحرارية (TDEE)، وأقصى وزن لمرة واحدة (1RM)**
  - **مؤقت تمارين HIIT** مع تنبيهات صوتية عبر Web Audio API
  - **مستكشف المجموعات العضلية التفاعلي**
  - **مؤشر الإشغال المباشر للفروع**

#### 5. خرائط الفروع ومعرض الوسائط والتواصل
- **صفحة الفروع (`/locations`)**: عرض تفاصيل الفروع مع خريطة **Leaflet + OpenStreetMap** تفاعلية بالكامل (تعمل على المتصفح بدون الحاجة لمفاتيح API مدفوعة).
- **معرض الوسائط (`/media`)**: معرض صور متدرج (Masonry)، عارض صور مكبر (Lightbox)، مشغل فيديو، ومنزلق مقارنة قبل/بعد التمرين.
- **من نحن وتواصل معنا (`/about`, `/contact`)**: خط زمني لتطور النادي، فريق المدربين، المرافق، الأسئلة الشائعة، ونموذج تواصل متحقق منه باستخدام `React Hook Form` + `Zod`.

#### 6. تحسين محركات البحث (SEO)
- إعدادات `Metadata` مخصصة لكل صفحة ولكل لغة مع روابط Canonical ووسوم `hreflang` (`en`, `ar`, `x-default`).
- بيانات مهيكلة (`JSON-LD`) لأنواع `Organization` و`HealthClub` / `SportsActivityLocation` و`Product` و`ItemList` و`FAQPage` و`BreadcrumbList`.
- توليد تلقائي لـ `sitemap.xml` و`robots.txt` و`manifest.webmanifest` وصور `opengraph-image`.

---

### التقنيات المستخدمة

| القسم | التقنيات |
| :--- | :--- |
| **إطار العمل واللغة** | Next.js 15 (App Router), React 19, TypeScript |
| **التنسيق والأيقونات** | Tailwind CSS v4, CSS Tokens, `lucide-react` |
| **الرسوميات والحركة** | Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP + ScrollTrigger, Lenis, Motion |
| **اللغات والمظهر** | `next-intl` (EN / AR RTL), `next-themes` |
| **إدارة الحالة والنماذج** | Zustand, React Hook Form, Zod |
| **الخرائط** | Leaflet + OpenStreetMap |

---

### المسارات والواجهات البرمجية (Routes)

| المسار | الوصف |
| :--- | :--- |
| `/[locale]` | الصفحة الرئيسية بـ 11 قسمًا متكاملًا ومشهد 3D متزامن مع التمرير |
| `/[locale]/about` | قصة النادي، المرافق، المدربون، المزايا، مستكشف العضلات، والأسئلة الشائعة |
| `/[locale]/plans` | باقات العضوية، جدول المقارنة، اختبار الخطة، الحاسبات الرياضية، المؤقت، وجدول الحصص |
| `/[locale]/shop` | متجر المعدات والملابس الرياضية مع التصفية والبحث |
| `/[locale]/shop/[slug]` | صفحة تفاصيل المنتج مع صورة OG ديناميكية وبيانات Schema.org |
| `/[locale]/locations` | قائمة الفروع، مؤشر السعة الحية، والخريطة التفاعلية |
| `/[locale]/media` | معرض الصور والفيديو ومنزلق التحولات قبل/بعد |
| `/[locale]/contact` | معلومات الاتصال ونموذج المراسلة |
| `/[locale]/admin` | لوحة تحكم الإدارة المحمية (الملخص، الطلبات، تفاصيل الطلب، إدارة المنتجات، الإعدادات) |
| `/api/admin/export/*` | تصدير ملفات إكسيل `.xlsx` للطلبات والمنتجات (يتطلب تسجيل دخول الإدارة) |
| `/api/admin/upload` | رفع صور المنتجات عبر Vercel Blob |
| `/api/contact` • `/api/join` • `/api/newsletter` | نقاط نهاية API لاستقبال طلبات التواصل والانضمام والنشرة البريدية |

---

### طريقة التشغيل وإعداد الخلفية (Turso + Telegram + Vercel)

#### 1. تثبيت الحزم البرمجية
```bash
npm install
```

#### 2. إنشاء قاعدة بيانات Turso المجانية
1. ثبّت أداة Turso CLI وسجّل الدخول (`turso auth login`).
2. أنشئ قاعدة البيانات: `turso db create coachak-store`
3. احصل على الرابط: `turso db show coachak-store --url`
4. أنشئ مفتاح الوصول: `turso db tokens create coachak-store`

#### 3. إعداد تنبيهات بوت تيليجرام (اختياري ومجاني)
1. افتح **@BotFather** في تيليجرام وأرسل `/newbot` للحصول على `TELEGRAM_BOT_TOKEN`.
2. أرسل أي رسالة لبوتك الجديد، ثم افتح الرابط `https://api.telegram.org/bot<TOKEN>/getUpdates` للحصول على `TELEGRAM_CHAT_ID`.

#### 4. إعداد متغيرات البيئة (`.env.local` و Vercel)
أنشئ ملف `.env.local` اعتمادًا على `.env.example`:
```env
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
TURSO_DATABASE_URL="libsql://your-db.turso.io"
TURSO_AUTH_TOKEN="your-turso-token"
ADMIN_PASSWORD="strong-admin-password"
AUTH_SECRET="random-32-char-secret"
TELEGRAM_BOT_TOKEN="optional-telegram-token"
TELEGRAM_CHAT_ID="optional-chat-id"
BLOB_READ_WRITE_TOKEN="optional-vercel-blob-token"
```

#### 5. رفع الجداول وإضافة المنتجات الأولية
```bash
npm run db:push
npm run db:seed
```

#### 6. التشغيل والبناء والنشر على Vercel
```bash
npm run dev
npm run lint
npm run build
```
ارفع المشروع على **Vercel** وأضف نفس متغيرات البيئة في إعدادات المشروع (مع تفعيل **Vercel Blob** إذا أردت رفع الصور مباشرة من الجهاز، أو استخدم روابط HTTPS مباشرة).

#### قيود معروفة
- **كلمة مرور موحدة للإدارة**: النظام يعتمد على كلمة مرور إدارية واحدة (`ADMIN_PASSWORD`) بدون تعدد حسابات أو صلاحيات مختلفة.
- **معدل الطلبات في الذاكرة**: حماية Rate Limiting تعمل في ذاكرة الخادم المؤقتة لكل مثيل Serverless.

---

### دليل التخصيص السريع

- **اسم النادي والبيانات الأساسية واللون المميز**: عدّل ملف `src/data/site.config.ts`.
- **ألوان الهوية والخطوط**: عدّل متغيرات الألوان للوضع الفاتح والداكن في `src/styles/tokens.css`.
- **نصوص الترجمة**: عدّل `src/i18n/messages/en.json` و`src/i18n/messages/ar.json`.
- **الفروع وإحداثيات الخريطة**: عدّل `src/data/branches.ts` ليتم التحديث تلقائيًا في صفحة المواقع والخريطة وبيانات `HealthClub` JSON-LD.
- **المنتجات والباقات والحصص**: عدّل `src/data/products.ts` و`src/data/plans.ts` و`src/data/classes.ts` و`src/data/trainers.ts`.
- **حركة الدمبل ثلاثي الأبعاد**: عدّل مصفوفة `DUMBBELL_KEYFRAMES` داخل `src/three/useDumbbellTimeline.ts`.

</div>
