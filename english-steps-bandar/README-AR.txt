نشر «خطوة بخطوة» على Cloudflare Workers (ملفات ثابتة + D1)
===========================================================
هذا المشروع صار Worker واحدًا: الصفحات من public/ والواجهات البرمجية من src/index.js.
الرفع بالسحب والإفلات لا يناسبه؛ الأمر الصحيح هو  wrangler deploy  (أو ربط GitHub).

أول مرة (من الطرفية داخل هذا المجلد):
1) npm install
2) npx wrangler login
3) npx wrangler d1 create english-steps
   ← انسخ database_id إلى wrangler.toml مكان PUT_DATABASE_ID_HERE
4) npm run db:remote            (ينشئ الجداول، ويمكن تكراره بأمان)
5) npm run deploy               (يعطيك رابطًا مثل english-steps.<حسابك>.workers.dev)
6) npx wrangler secret put TEACHER_KEY      (مفتاح طويل خاص بك، لا تشاركه)
7) افتح  /teacher.html  وادخل بالمفتاح وأنشئ رمز شعبة.

للتحديث لاحقًا: npm run deploy فقط.
إن كنت شغّلت نسخة قديمة من schema.sql: نفّذ sql/migration-add-restore.sql مرة واحدة بدل الخطوة 4.

بديل عبر GitHub: ارفع المجلد، ثم Workers & Pages ← Create ← Import a repository.
Build command: فارغ، Deploy command: npx wrangler deploy. وأضف TEACHER_KEY من Settings ← Variables and Secrets.

ملاحظات:
- بيانات الطلاب شخصية، أخبرهم بما يُحفظ.
- أضف قاعدة Rate Limiting من Cloudflare على /api/link و/api/restore لمنع تخمين الرموز.
- الاستعادة: عند الربط يظهر للطالب رمز استعادة (12 خانة)، يكتبه على جهاز جديد في «استعادة تقدّمي».

تحديث الألوان (v9):
- هوية بصرية جديدة بالأخضر السعودي العميق مع الذهبي على خلفية رملية دافئة، بدل الأزرق. تشمل: الترويسة، والصفحات الداخلية، والبلاطات، وشاشة البداية، والوضع الداكن، وصفحة الأستاذ، وأيقونات التطبيق.
- الألوان معرّفة في أعلى index.html كمتغيرات (--b الأخضر الأساسي، --y الذهبي، --bg الخلفية). لتغيير اللون لاحقًا عدّل هذه المتغيرات و--hd1 و--hd2 (تدرج الترويسة).
- أيقونات الشاشة الرئيسية محفوظة في ذاكرة الجهاز مدة 30 يومًا، فقد يحتاج الطالب إلى حذف التطبيق من الشاشة الرئيسية وإعادة إضافته ليرى الأيقونة الجديدة.

صفحة البداية /start (v10):
- ملف جديد public/start.html: صفحة تعريفية وتثبيت بنفس هوية الأخضر والذهبي، وصورة بندر (public/bandar.jpg) في مقدمتها بدل الشعار.
- تُفتح على الرابط  /start  بعد النشر بـ npm run deploy. لتغيير الصورة استبدل ملف bandar.jpg بنفس الاسم.
