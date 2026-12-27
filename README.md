# ثبات | Thabat

**عاداتك يوم بيوم** — تطبيق ويب مجاني لتتبّع العادات، بالعربي أولًا (RTL) مع تبديل للإنجليزية.
بيبدأ فاضي تمامًا: مفيش بيانات وهمية، وبياناتك بتاعتك.

🌐 النسخة الحية: https://omargabo83.github.io/Habit-Tracker/ · 📦 المستودع: https://github.com/OmarGabo83/Habit-Tracker · 🤖 أندرويد APK v1.1.0 في [Releases](https://github.com/OmarGabo83/Habit-Tracker/releases)

## المميزات

- **أنواع عادات:** نعم/لا ✔️، عدد بهدف يومي 🔢 (مثلًا ٨ كوبايات مية)، أو دقائق ⏱️ (مثلًا ٢٠ دقيقة قراءة).
- **جدولة مرنة:** كل يوم، أيام معينة من الأسبوع، أو عدد مرات في الأسبوع.
- **شاشة اليوم:** تسجيل بضغطة واحدة، حلقة تقدّم لليوم، ونقط الأسبوع لكل عادة.
- **سلاسل 🔥** (الحالية والأفضل) + **قوة عادة 💪** بتزيد مع التكرار وبتنقص بهدوء لو فوت يوم — مش بتتصفر زي السلاسل الهشة.
- **إحصائيات:** خريطة سنة لكل عادة (GitHub-style)، نسبة التزام آخر ٧/٣٠ يوم، أقوى عادة واللي محتاجة اهتمام.
- **تذكيرات:** وقت تذكير لكل عادة + قائمة مستحقة داخل التطبيق، وإشعارات متصفح اختيارية (بتشتغل بس والتطبيق مفتوح أو مثبّت — المتصفح مش بيبعت تنبيهات وهو مقفول تمامًا).
- **حسابات ومزامنة (اختياري):** Google أو بريد/كلمة مرور عبر Firebase المجاني، أو وضع ضيف وبياناتك في متصفحك بس. شوف [FIREBASE_SETUP.md](FIREBASE_SETUP.md).
- **بيانات تجريبية معزولة:** تقدر تجرّب بيانات تجريبية متعلمة بوضوح؛ عمرها ما بتتزامن مع حساب ولا تختلط ببياناتك، وفيه زرار «مسح البيانات التجريبية بس».
- **قوالب عربية جاهزة 🧩:** صلاة وقرآن، رياضة وصحة، تعلم إنجليزي، إنتاجية وتركيز، نوم وروتين مسائي — ضغطة واحدة وتبدأ، وإعادة إضافة القالب مش بتكرر العادات.
- **ربط العادات (Habit Stacking) 🔗:** اربط عادة بعادة قبلها («بعد صلاة الفجر») أو بمحفّز مكتوب، ونظّم عاداتك في روتينات مرتبة (صباحي/مسائي/مخصص) مع مؤشر اكتمال السلسلة في شاشة اليوم.
- **تحديات ومشاركة 🏆:** تحدي ٧/٢١/٣٠ يوم، رابط دعوة بيفتح التحدي عند صحابك (من غير خادم — كل واحد تقدمه على جهازه)، تقدمك مقابل إيقاع التحدي، وصورة إنجاز 1080×1080 جاهزة للمشاركة.
- **رؤى من بياناتك 🧠:** أقوى/أضعف يوم في أسبوعك، نسبة رجوعك بعد ما يفوتك يوم أو يومين، اتجاه آخر ٧ أيام، وأحسن وقت بتسجل فيه — كلها محسوبة محليًا من بياناتك بس.
- **وضع تركيز 🎯:** مؤقت Pomodoro (١٥/٢٥/٥٠ أو مخصص + استراحة) للعادات بالدقائق، بيسجل الدقائق تلقائيًا في عادتك، مع اهتزاز/صوت اختياري.
- **إشعارات وودجت:** إشعارات تذكير بأزرار «تم ✅» و«أجّل ٣٠ دقيقة» بتشتغل والتطبيق مفتوح أو مستخدم قريب (مفيش إشعارات خادم على الخطة المجانية — لو التطبيق مقفول تمامًا من زمان التنبيه ممكن ما يوصلش). ودجت أندرويد اختصار سريع بالتاريخ وأزرار فتح/إضافة عادة — مش بيعرض بيانات حية لأن تطبيق الويب ما يقدرش يشارك بياناته مع الودجت.
- **تثبيت على الموبايل (PWA):** كارت تثبيت بتعليمات حسب جهازك، وبيشتغل أوفلاين.
- **تصدير/استيراد:** نسخة JSON (`thabat-backup.json`) وتصدير CSV (`thabat.csv`).
- مظهر داكن/فاتح، موبايل أولًا، من غير تتبّع ولا إعلانات ولا خطوط خارجية.

## الخصوصية والأمان

- كضيف: كل حاجة في `localStorage` في متصفحك، ومفيش أي حاجة بتتبعت لأي خادم.
- مسجل دخول: بياناتك بتتزامن لمستند واحد خاص بيك في Firestore (`users/{uid}/data/state`) وقواعد الأمان في [firestore.rules](firestore.rules) بتمنع أي حد تاني يوصلها.
- البيانات التجريبية بتتشال قبل أي مزامنة أو دمج حساب.
- كل نصوص المستخدم بتتعقّم قبل العرض، وملفات الاستيراد بتتفحص وتتحدد بحجم أقصى.

## التشغيل محليًا

مفيش خطوة بناء. أي خادم ملفات ثابت:

```bash
python3 -m http.server 8000
# افتح http://localhost:8000
```

## التقنية

HTML/CSS/JavaScript خام (vanilla) + Firebase modular SDK من CDN الرسمي (بيتحمّل بس لو الإعدادات موجودة) + Service Worker (network-first للكود، كاش للأوفلاين).

## English summary

**Thabat (ثبات)** is a free, Arabic-first (RTL) habit tracker web app with an English toggle. Yes/no, count, and minutes habits; daily / specific-weekday / times-per-week schedules; one-tap check-ins, streaks, a gently-decaying habit-strength score, year heatmaps, and 7/30-day consistency stats. Arabic template packs, habit stacking with ordered routines, 7/21/30-day challenges shared by link (no server — progress stays on each device), shareable achievement images, local insights (best/worst weekday, bounce-back after misses, trend), a Pomodoro focus timer that logs minutes, reminder notifications with Done/Snooze actions while the app is open or recently used (no server push on the free plan), and an Android shortcut widget (branding + date + deep links; it cannot show live web data). Optional Google/email accounts with Firestore sync via free Firebase, or fully local guest mode. Demo data is clearly labeled and never synced. Installable PWA, works offline, no tracking or ads.

## الترخيص

MIT — شوف [LICENSE](LICENSE).
