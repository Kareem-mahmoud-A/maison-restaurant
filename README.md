# 🍽️ ميزون | Maison — موقع مطعم فاخر (Premium Restaurant Web Application)

موقع إلكتروني متكامل وفاخر لمطعم راقٍ تم بناؤه باستخدام **Next.js (App Router)** و **TypeScript** و **Tailwind CSS**. صُمم هذا المشروع ليكون حلاً برمجياً متكاملاً وجاهزاً لإعادة الاستخدام والنشر كـ **White-Label Solution** لأي مطعم فاخر بسهولة تامة وبأعلى معايير الأداء والـ SEO وإمكانية الوصول (Accessibility).

---

## 🌟 الميزات الرئيسية (Key Features)

- 🎨 **تصميم فاخر وعصري (Premium UI/UX):** نظام ألوان داكن مع ألمس ذهبية أنيقة وانتقالات ناعمة تعكس فخامة الضيافة.
- 📱 **متجوب 100% (Mobile-First Responsive):** تم اختباره ودعمه بالكامل عبر 9 Breakpoints مختلفة (320px حتى 1920px).
- ♿ **إمكانية الوصول الشاملة (WCAG 2.1 AA Compliant):** دعم كامل للتنقل بأسهم ولوحة المفاتيح، ووسوم ARIA، ومراعاة تفضيل الحركة `prefers-reduced-motion`.
- 🔍 **SEO متقدم وشامل (Search Engine Optimized):** ميتا مخصصة لكل صفحة، بطاقات OpenGraph وTwitter، وJSON-LD Structured Data من نوع `Restaurant` (بدون تقييمات مضللة)، مع توليد ديناميكي لـ `sitemap.xml` و `robots.txt`.
- ⚡ **أداء فائق السرعة (Performance Optimized):** 0 Layout Shift (CLS 0.00)، صور Next.js محسنة بـ Priority وLazy Loading، وتحميل الخريطة بأسلوب **Click-to-Load** لتعزيز السرعة.
- 💬 **تكامل الواتساب المباشر:** زر واتساب عائم دائري في الزاوية، وروابط محادثة مخصصة تنشئ رسالة تفاعلية تحتوي بيانات الحجز أو الاستفسار ديناميكياً.
- 📋 **قائمة طعام تفاعلية:** 40 طبقاً فاخراً مقسمة على 8 فئات مع شريط تبويبات قابل للتمرير ودعم ARIA Tabs.
- 🖼️ **معرض صور بـ Lightbox كامل:** شبكة Bento فاخرة مع نافذة تكبير (Lightbox) تفاعلية تدعم مفاتيح أسهم الكيبورد وحصر التركيز.
- 📅 **نموذج حجز طاولات متكامل:** نموذج تفاعلي بحقول التحقق الفوري (Validation) وأرقام المحمول المصرية المجهزة ورسائل نجاح دقيقة.

---

## 🛠️ التقنيات المستخدمة (Tech Stack)

- **المحرك الرئيسي:** [Next.js](https://nextjs.org/) (أحدث نسخة استقرار - App Router)
- **لغة البرمجة:** [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **مكتبة الواجهة:** [React](https://react.dev/)
- **التنسيق والأنماط:** [Tailwind CSS](https://tailwindcss.com/)
- **الخطوط:** [Cairo Font](https://fonts.google.com/specimen/Cairo) من Google Fonts

---

## 🚀 التثبيت والتشغيل المحلي (Getting Started)

### 1. المتطلبات الأساسية
تأكد من تثبيت [Node.js](https://nodejs.org/) الإصدار 18.0.0 أو أحدث.

### 2. تثبيت الحزم (Installation)
```bash
# الانتقال لمجلد المشروع
cd maison-restaurant

# تثبيت الحزم والمكتبات
npm install
```

### 3. التشغيل في وضع التطوير (Local Development)
```bash
npm run dev
```
افتح المتصفح على الرابط: `http://localhost:3000`

### 4. البناء والتشغيل للإنتاج (Production Build & Start)
```bash
# تجميع وبناء المشروع للإنتاج
npm run build

# تشغيل الخادم المحلي للإنتاج
npm run start
```

---

## ⚙️ متغيرات البيئة (Environment Variables)

قم بإنشاء ملف `.env.local` في المجلد الرئيسي واستعن بالنموذج المرفق في `.env.example`:

```env
# رابط النشر الرئيسي للموقع (مهم لإنشاء الـ Sitemap والـ Canonical URLs)
NEXT_PUBLIC_SITE_URL=https://maison-restaurant.vercel.app
```

---

## 🎨 كيفية تخصيص المطعم (White-Label Customization Guide)

تم فصل كافة بيانات المطعم وقوائمه عن المكونات البرمجية لتسهيل إعادة تخصيص الموقع لأي مطعم آخر خلال دقائق:

### 1. تعديل بيانات التواصل والهوية العامة
قم بتعديل ملف `src/config/restaurant.ts`:
```typescript
export const restaurantConfig = {
  name: "اسم المطعم | Name",
  tagline: "الشعار اللفظي أو الوصف القصير للمطعم",
  phone: "+201000000000",
  whatsapp: "201000000000", // الرقم بدون علامة +
  address: "عنوان المطعم الكامل هنا",
  instagram: "رابط حساب انستجرام",
  facebook: "رابط صفحة فيسبوك",
  mapsUrl: "رابط Google Maps للاتجاهات المباشرة",
  openingHours: {
    satToThu: "12:00 م - 12:00 ص",
    friday: "01:00 م - 01:00 ص",
  },
};
```

### 2. تعديل وتحديث قائمة الطعام (Menu)
تعديل ملف `src/data/menu.ts`:
- يمكن إضافة أو تعديل الأطباق في مصفوفة `menuItems`.
- تأكد أن خاصية `category` تطابق إحدى الفئات الثمانية المعرفة في `src/lib/constants.ts` ("المقبلات"، "السلطات"، "الأطباق الرئيسية"، "المشاوي"، "البيتزا"، "البرجر"، "الحلويات"، "المشروبات").

### 3. تعديل نظام الألوان (Theme Colors)
قم بتعديل متغيرة الألوان الرئيسية في `src/app/globals.css`:
```css
:root {
  --background: #0F0F0F; /* لون الخلفية الرئيسي */
  --surface: #171717;    /* لون خلفية البطاقات والكروت */
  --primary: #C9A227;    /* اللون الأساسي التمييزي (الذهبي) */
  --foreground: #FFFFFF; /* لون النصوص الرئيسية */
  --muted: #A3A3A3;      /* لون النصوص الثانوية */
  --border: #2A2A2A;     /* لون الحدود والفاصل */
}
```

### 4. تغيير الصور ومصادرها (Images & Assets)
- لتبديل صور معرض الصور، قم بتعديل مصفوفة `galleryImages` في `src/data/gallery.ts`.
- إذا قمت باستخدام دومين صور خارجي جديد غير Unsplash، قم بإضافته في ملف `next.config.ts` تحت `images.remotePatterns`.

### 5. تعديل خريطة Google Maps التفاعلية
- خريطة الموقع تعتمد تقنية **Click-to-Load** في `src/components/contact/GoogleMap.tsx`.
- يمكنك استبدال رابط الـ `embedUrl` بداخل `GoogleMap.tsx` برابط التضمين الخاص بفرع مطعمك الجديد من Google Maps.

---

## 📁 بنية المشروع والمجلدات (Project Structure)

```
maison-restaurant/
├── src/
│   ├── app/                    # صفحات Next.js App Router والمسارات الـ 9
│   │   ├── about/              # صفحة عن المطعم
│   │   ├── contact/            # صفحة اتصل بنا والمعلومات الخريطة
│   │   ├── gallery/            # صفحة معرض الصور والـ Lightbox
│   │   ├── menu/               # صفحة قائمة الطعام الكاملة
│   │   ├── reservation/        # صفحة نموذج الحجز
│   │   ├── globals.css         # أنماط Global وتكوين Tailwind الألوان
│   │   ├── layout.tsx          # الهيكل الجذري والميتا العامة
│   │   ├── page.tsx            # الصفحة الرئيسية والـ JSON-LD
│   │   ├── robots.ts           # توليد ملف robots.txt تلقائياً
│   │   └── sitemap.ts          # توليد ملف sitemap.xml تلقائياً
│   ├── components/             # المكونات البرمجية مقسمة دلالياً
│   │   ├── contact/            # مكونات قنوات التواصل والخريطة التفاعلية
│   │   ├── footer/             # مكون الـ Footer السفلي الشامل
│   │   ├── gallery/            # شبكة Bento Grid ومكون الـ Lightbox
│   │   ├── hero/               # مكون البن الرئيسي Hero
│   │   ├── layout/             # أقسام الصفحة الرئيسية (About, Chef, Trust, FAQ)
│   │   ├── menu/               # أطباق القائمة وتبويبات التصفية
│   │   ├── navigation/         # Navbar وقائمة الموبايل الجانبية
│   │   ├── reservation/        # نموذج الحجز وبنر الحجز التفاعلي
│   │   └── ui/                 # مكونات UI العامة (كروت، مطويات، زر واتساب عائم)
│   ├── config/                 # إعدادات بيانات المطعم العامة (restaurant.ts)
│   ├── data/                   # بيانات الأطباق والقوائم والمعرض والشهادات
│   ├── lib/                    # وظائف المساعدة العامة والواتساب
│   └── types/                  # تعريفات TypeScript المنظمة
├── public/                     # الملفات الثابتة والـ Favicon
├── .env.example                # نموذج متغيرات البيئة
├── next.config.ts              # إعدادات Next.js وصلاحيات الصور
├── tailwind.config.ts          # إعدادات وتخصيصات Tailwind
├── tsconfig.json               # إعدادات strict لـ TypeScript
└── README.md                   # التوثيق الشامل للمشروع
```

---

## 🌐 النشر على Vercel (Deployment Guide)

المشروع جاهز ومُصمم للنشر المباشر بنسبة 100% على منصة **Vercel**:

1. قُم برفع المشروع على حسابك في GitHub / GitLab / Bitbucket.
2. توجه إلى لوحة تحكم [Vercel](https://vercel.com/) وانقر على **Add New Project**.
3. اختر المستودع الخاص بالمشروع.
4. في قسم **Environment Variables**، قم بإضافة المتغير:
   - `NEXT_PUBLIC_SITE_URL` = `https://your-custom-domain.com`
5. اضغط على **Deploy**. سيقوم Vercel بتجميع المشروع وتوليد كل المسارات الاستاتيكية تلقائياً وبأقصى سرعة.

---

## 📑 الأوامر المتاحة (Commands Reference)

| الأمر | الوصف |
| :--- | :--- |
| `npm run dev` | تشغيل خادم التطوير المحلي مع خاصية الـ Hot Reloading. |
| `npm run build` | بناء وتجميع المشروع كـ Static Production Build جاهز للرفع. |
| `npm run start` | تشغيل خادم الإنتاج المحلي بعد عملية البناء. |
| `npm run lint` | إجراء فحص الشفرة البرمجية والتأكد من مطابقة قواعد ESLint. |

---

## 📜 الترخيص والدعم (Resell & White-label License)

هذا المشروع مُصمم وجاهز بالكامل للعرض والبيع التجاري المباشر لأي مطعم (Production-Ready). جميع البيانات والحقول والأنماط قابلة للتعديل والعديد من الخدمات مدمجة ومجهزة مسبقاً.
