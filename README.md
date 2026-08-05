# دعوة زفاف أحمد ومريم — Luxury Cinematic Wedding Invitation

موقع دعوة زفاف فاخر وسينمائي، مبني بـ **React + Vite + Tailwind CSS + GSAP**.

## 🚀 التشغيل (Getting Started)

```bash
npm install
npm run dev
```

ثم افتح الرابط الذي يظهر في الطرفية (عادة `http://localhost:5173`).

لبناء نسخة الإنتاج:

```bash
npm run build
npm run preview
```

## 🖼️ استبدال الصور والأغنية (Replacing Assets)

كل الوسائط موجودة داخل `public/assets/` وتُستخدم مباشرة بالمسار — **لاستبدال أي ملف
يكفي استبدال نفس الاسم في نفس المكان دون تعديل أي كود**:

```
public/assets/
├── images/
│   ├── gate/gate.png            → صورة البوابة الفاخرة (شاشة الافتتاح)
│   ├── backgrounds/hero.jpg     → خلفية القسم الأول
│   ├── backgrounds/section2.jpg → خلفية قسم موعد الزفاف
│   ├── people/groom.jpg         → صورة العريس (احتياطية لاستخدام مستقبلي)
│   ├── people/bride.jpg         → صورة العروسة (احتياطية لاستخدام مستقبلي)
│   ├── people/couple.jpg        → صورة مشتركة (احتياطية لاستخدام مستقبلي)
│   └── decorations/
│       ├── flowers.png          → زخارف زهور في زوايا القسم الثاني
│       ├── sparkles.png         → بريق/لمعان خفيف في القسم الأول
│       └── gold-overlay.png     → طبقة تدرج ذهبي احتياطية
└── audio/
    ├── wedding-music.mp3        → الأغنية التي تُشغَّل بعد فتح البوابة
    └── gate-open.mp3            → مؤثر صوتي لفتح البوابة (اختياري)
```

> **ملاحظة:** جميع الصور والصوت الموجودة حاليًا هي عناصر بديلة (placeholders)
> تم توليدها برمجيًا لتشغيل المشروع فورًا. استبدلها بالصور والأغنية الحقيقية
> بنفس الأسماء تمامًا.

## 📁 هيكلة المشروع (Project Structure)

```
src/
├── animations/          # كل منطق GSAP (البوابة، الظهور عند التمرير، التمرير التلقائي)
│   ├── gsapSetup.js      # تسجيل GSAP plugins مرة واحدة فقط
│   ├── gateTimeline.js   # الخط الزمني الكامل لمشهد فتح البوابة
│   ├── scrollReveal.js   # حركات الظهور التدريجي عند التمرير
│   └── autoScroll.js     # التمرير التلقائي الهادئ بين الأقسام
├── constants/
│   ├── colors.js         # لوحة الألوان (نسخة JS من متغيرات Tailwind)
│   ├── texts.js          # كل نصوص الموقع في مكان واحد
│   └── animationConfig.js# كل المدد الزمنية والـ easing
├── context/
│   └── AudioContext.jsx  # مشاركة عنصر الصوت الوحيد بين البوابة وزر الكتم
├── hooks/
│   └── useBackgroundAudio.js # إدارة تشغيل/كتم/تلاشي الأغنية
├── components/
│   ├── Gate/Gate.jsx     # مشهد فتح البوابة السينمائي
│   ├── Section1/Section1.jsx # الصفحة الأولى (الآية، الأسماء، الدعوة)
│   ├── Section2/Section2.jsx # قسم موعد الزفاف والكارت الفاخر
│   └── shared/MuteToggle.jsx # زر كتم/تشغيل الصوت العائم
├── App.jsx               # ينسّق البوابة + الأقسام + حالة الصوت
└── index.css             # Tailwind + الألوان/الخطوط + الأنماط المخصصة (glass, glow, divider)
```

## 🎨 الألوان والخطوط

- الخلفية `#F8F6F2` · الذهبي `#C8A96A` · الذهبي الفاتح `#E7C98A` · النص `#2C2C2C`
- **Amiri** للنصوص العربية · **Cinzel** للعناوين/التسميات الإنجليزية · **Cormorant Garamond** للأرقام والنصوص الإنجليزية الأنيقة

## ⚡ الأداء

- Lazy loading لكل الصور غير الحرجة (`loading="lazy"`)
- Preload لصورة البوابة، الخطوط، والأغنية داخل `index.html`
- GSAP فقط (بدون مكتبات حركة إضافية) وكل الحركات مبنية على `power2.out` / `sine.inOut` لتجربة ناعمة بمعدل 60FPS
- احترام `prefers-reduced-motion` تلقائيًا
