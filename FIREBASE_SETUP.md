# إعداد Firebase لثبات | Thabat (اختياري — التطبيق شغال كضيف من غيره)

الهدف: حسابات حقيقية (Google + بريد/كلمة مرور) ومزامنة بين الأجهزة، على خطة **Spark المجانية ($0)** من غير بطاقة ائتمان.

## الخطوات

1. ادخل [Firebase Console](https://console.firebase.google.com/) وسجّل دخولك بحساب Google.
2. **Create a project** — اسم زي `thabat-omar`. عطّل Google Analytics (مش محتاجينه).
3. من **Build → Authentication → Get started**:
   - فعّل **Google** (حط بريد الدعم بتاعك).
   - فعّل **Email/Password** (سيب Email link مقفول).
4. من **Authentication → Settings → Authorized domains**: ضيف دومين النشر (مثلًا `omargabo83.github.io`) لو مش موجود.
5. من **Build → Firestore Database → Create database**:
   - اختار **Production mode**، والموقع الأقرب (مثلًا `eur3`).
   - بعد الإنشاء، روح لتبويب **Rules** والصق محتوى ملف [`firestore.rules`](firestore.rules) وانشره.
6. من **Project settings (⚙️) → Your apps → Web (</>)**: سجّل تطبيق ويب باسم `Thabat` (متفعّلش Hosting).
7. انسخ كائن `firebaseConfig` اللي هيظهر والصقه في [`firebase-config.js`](firebase-config.js) مكان القيم اللي بتبدأ بـ `YOUR_`.
8. انشر التحديث، وافتح التطبيق: المفروض شاشة الدخول تظهر فيها أزرار Google والبريد.

## ملحوظات مهمة

- مفتاح `apiKey` في إعدادات الويب **معرّف عام مش سر**؛ الأمان جاي من Authentication + قواعد Firestore اللي بتخلي كل مستخدم يوصل لبياناته هو بس.
- البيانات التجريبية عمرها ما بتتزامن — بتتشال قبل الرفع والدمج.
- تسجيل الخروج بيمسح النسخة المحلية المتزامنة من الجهاز؛ بيانات الضيف منفصلة تمامًا.
- لو الدخول بـ Google فشل بخطأ `auth/internal-error`، اتأكد إن سياسة CSP في `index.html` فيها `https://apis.google.com` في `script-src` (موجودة افتراضيًا — درس متعلم من حسابك).
