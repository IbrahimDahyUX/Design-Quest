# P0-1 — الخطة النهائية (توثيق النسخة + مراجعة الـBaseline + خطة التنفيذ)

**التاريخ:** 2026-11-29 · **الحالة:** **لم يُعدَّل أي ملف.** لن أبدأ P0-1 قبل تأكيدك الصريح على هذه الخطة.

---

## 1. توثيق نسخة العمل

| بند | القيمة |
|---|---|
| الأرشيف المستلم | `full-project-2026-11-29_2.rar` (8,983,321 bytes) |
| SHA-256 للأرشيف | `81cb86831cbdeff86678aa0aa65ca462b3b58cb0f7108d8209c85fec3c65dc26` |
| الـHandoff | `HANDOFF-TO-CLAUDE.md` · SHA-256 `094cf8e076668c1d40723134d94cb84610fbb3b0a7a5e7d7f32e6b8927d8dca6` |
| مكان العمل | نسخة مفكوكة من الأرشيف في بيئتي (43 ملفًا). **لا أكتب في أي مسار تابع لك.** |
| manifest | `verify/manifest.json` (SHA-256 لـ20 ملفًا: `app/`, `Content/`, `backups/`, `serve.ps1`, `opencode.json`, `reports/`) |

**ما تحققت منه:**
- كل ملفات `app/` تطابق أحجام البايت المذكورة في الـhandoff (مثال: `i18n.js` 129,194 · `screens-case.js` 150,508 · `main.js` 21,117).
- `node --check` ناجح على كل ملفات JS.

**اختلافات أبلغك بها ولا أحسمها:**
1. **النسخة الأقدم:** الملفات التي رفعتها في أول المحادثة (`screens-case.js` 2773 سطر، `main.js` 283، `i18n.js` 1847…) **تختلف** عن نسخة الـrar (3308 / 478 / 2043). `quest.css` و`case001.css` و`case001-recovery.css` **متطابقة**. نسخة الـrar أحدث (فيها Phase 3). أعمل على الـrar.
2. **الـhandoff يتكلم عن zip** باسم `full-project-2026-11-29.zip`، بينما المرفوع `.rar` باسم `…_2`. لا أستطيع إثبات أنهما نفس المحتوى.
3. **أوقات الملفات داخل الأرشيف** كلها 06:14 (وقت الضغط)، فلا تصلح للمقارنة.

**مطلوب منك:** شغّل على جهازك `verify/verify-manifest.ps1 -Root "<مجلد مشروعك>"`. النتيجة (`MATCH/DIFF/MISSING`) تؤكد هل مشروعك المحلي = نسختي. **حالة مشروعك المحلي غير مؤكدة حتى ترد.**

**التسليم:** لن أستبدل شيئًا؛ كل مرحلة = ZIP منفصل بمسارات نسبية (`app/js/...`) + قائمة الملفات المتغيرة بـSHA-256 قبل/بعد.

---

## 2. مراجعة الـBaseline

**ما راجعته:** التقطت 68 لقطة (17 شاشة × EN/AR × Desktop/Mobile) وفحصت DOM كل واحدة بسكربت تسريب. شاهدت بصريًا 8 لقطات كاملة + 3 contact sheets (4 شاشات AR desktop، 4 شاشات mobile EN، 6 شاشات desktop EN). **كل الـ68 فُحصت آليًا؛ لم أشاهد كل واحدة بصريًا.**
**الملفات:** `baseline-complete-2026-11-29.zip` (68 لقطة + `leak-report.json`).

### ما أكدته اللقطات

| # | الملاحظة | المرجع |
|---|---|---|
| 1 | **تسريب الأوزان على كل الشاشات قبل Evaluation** (workspace، المصادر الستة، board، hypothesis…): الفحص الآلي = 8 شارات وزن + 4 "NOT RELEVANT / NON-DEFINITIVE" و8 عناوين استنتاجية في **كل** مسار قبل Evaluation، في EN وAR. المجموع 344 شارة وزن و344 عنوانًا قديمًا عبر الـ68 صفًا. | عيب B1 |
| 2 | **تلوين البطاقات حسب الوزن:** إطار برتقالي للـstrong، أحمر للـweak، أزرق للـmoderate — تسريب بصري إضافي غير الشارة. | جديد |
| 3 | **Hypothesis picker:** بطاقات الدعم تحمل شارات الوزن (ويُسرَّب أيها يُختار). | جديد |
| 4 | **الـEvaluation** فيها 4 أبعاد فقط؛ لا مراجعة لكل دليل. **شارة MODERATE شبه غير مقروءة** (نص رمادي-أزرق فاتح على parchment). | جديد |
| 5 | **الـBoard:** 4 أزرار "PLACE ON BOARD" برتقالية بشكل Primary + "Continue to hypothesis". حارسي الآلي يعدّ 1 Primary لأنه يستثني `.btn--sm`، **لكن بصريًا هناك 5 أزرار متنافسة**. | يؤثر على P0-2 |
| 6 | **Summary:** "What you found" تسرد كل الأدلة الثمانية (حتى المستبعدة)، و"What you investigated: No evidence collected" رغم وجود أدلة. | عيب في P0-3 *(قد يكون جزئيًا من الـseed)* |
| 7 | **المصادر:** بطاقة Order Summary أضيق من الاثنتين الأخريين على desktop. | جديد (P0-2) |
| 8 | نص ثابت في كل صفحة: "Testing build — introduction, access, The Field, Case Library, Case 001 opening". | جديد (P3) |
| 9 | الـRTL سليم هيكليًا في AR؛ لا overflow أفقي على الموبايل في أي من الـ68. | إيجابي |

### تصحيحات لكلام سابق

- **الخطة الأولى ذكرت** `bnode--red` و`evcard--red` و`evtile--red`. **الصحيح:** الحي هو `bnode--red` فقط (`case001-recovery.css:317`، `screens-case.js:2765`)، والآخران في دوال legacy ميتة. وفحصي ما رأى `--red` لأن الـseed لم يضع red herring على الـboard؛ سأختبرها في الـafter بحالة تضعه.
- **حارس الـPrimary** يحتاج تعريفًا بصريًا (أي زر ممتلئ amber)، لا استثناء `.btn--sm`.
- **بعض اللقطات مبنية على state مزروع (seeded)**، فبعض الظواهر (#6 وتداخل العقد وجملة "board is empty" التي ظهرت خلف عقد موجودة) قد تكون من الـseed. لذلك **أول خطوة في P0-1 لقطات baseline بلعب حقيقي** (نقرات فعلية)، وهي التي تُقارَن بها بعد التعديل.

---

## 3. خطة P0-1 النهائية

### القاعدة
كل نص على الدليل يُصنَّف: **FACT** (ملاحظة تصف ما في المصدر → يبقى حرفيًا، لا يُحذف شيء يحتاجه اللاعب ليستنتج) · **LABEL** (عنوان استنتاجي → يُستبدل بـ`obs`) · **JUDGMENT** (وزن/لماذا/حد/صلة → ينتقل لـEvaluation). **لا حذف:** `title` و`weightLabel` و`why` و`limit` تبقى في `i18n.js` لاستخدام مرحلة الكشف.

### الخطوات

| # | الخطوة | الملفات |
|---|---|---|
| 0 | لقطات baseline بلعب حقيقي (EN/AR × Desktop/Mobile) + فحص التسريب، قبل أي تعديل | سكربت اختبار فقط (خارج المشروع) |
| 1 | **جدول تدقيق نصوص** (8 عناصر + 9 artifacts × EN/AR): FACT/LABEL/JUDGMENT لكل نص. الـitems مصنّفة أعلاه (§4)؛ نصوص الـartifacts (observation/limit/note) أدققها قبل التعديل وأسلّمها ضمن الأدلة | — |
| 2 | إضافة `obs` (EN+AR) لكل دليل + نصوص Evidence Review | `i18n.js` |
| 3 | دالة واحدة `canReveal()` (true فقط في Evaluation + Evaluation feedback + Summary + Complete). كل مواضع العرض تمر بها | `screens-case.js` |
| 4 | استبدال العنوان بـ`obs` في المواضع الحية: tray (~1992)، board node/connections/groups (~2769, 2787, 2805)، hypothesis picker (~746)، قوائم الأدلة في check/intervention/reflection (~841, 953, 1598) | `screens-case.js` |
| 5 | حذف شارات الوزن وتلوين البطاقات حسب الوزن و`bnode--red` قبل Evaluation: نمط واحد موحّد لكل الأدلة | `screens-case.js` (~1989, 2765–2768) + `case001-recovery.css` (:317 وأنماط tray) |
| 6 | **Evidence Review** في شاشة Evaluation: لكل دليل وضعه اللاعب أو اكتشفه: الملاحظة، التصنيف (✓ STRONG / ≈ MODERATE / ! WEAK مع نص ورمز، لا لون وحده)، "لماذا" و"الحد". يتضمن الأدلة المستبعدة | `screens-case.js` + `i18n.js` + CSS |
| 7 | **توسّع نطاق أطلب موافقتك عليه:** إصلاح تباين شارة الوزن (MODERATE شبه غير مقروءة) لأن Evidence Review ستعيد استخدامها. تنظيف الـpalette الكامل يبقى P2 | CSS |
| 8 | `index.html`: cache-bust للملفات المتغيرة فقط | `index.html` |

**لا أمسّ:** `main.js` (لا تغيير في الـschema)، منطق `evalLevels` والدرجات، ميكانيكا الـBoard، الـdrawer (مرحلة P0-2)، الكود الميت.

### العناوين المحايدة النهائية (§6 بعد تعديلك)

| ID | EN | AR |
|---|---|---|
| ev-cart | Cart: item prices and subtotal | السلة: أسعار المنتجات والإجمالي الفرعي |
| ev-checkout | **Checkout: recorded exits by step** | **مسار الدفع: الخروج المسجَّل عند كل خطوة** |
| ev-summary | Order summary: line items, shipping and fee amounts | ملخص الطلب: بنود المنتجات والشحن والرسوم |
| ev-analytics | Analytics: step-by-step funnel and exits at each step | التحليلات: مسار الخطوات والخروج عند كل خطوة |
| ev-feedback | Customer ticket: question about the final price | تذكرة عميل: سؤال عن السعر النهائي |
| rh-typography | Customer ticket: comment about typography | تذكرة عميل: ملاحظة عن الخط |
| rh-visual | Customer ticket: comment about visual style | تذكرة عميل: ملاحظة عن الأسلوب البصري |
| rh-ui | Checkout: small interface inconsistency noted | مسار الدفع: عدم اتساق بسيط في الواجهة |

*العنوان العربي لـev-checkout ترجمتي للعنوان الذي عدّلته، وليس معتمدًا منك.*

### §4 تصنيف نصوص الأدلة الحالية (items)

| ID | title | weightLabel | why | limit |
|---|---|---|---|---|
| الكل (8) | LABEL → `obs` | JUDGMENT | JUDGMENT | JUDGMENT |

كل `limit` الحالية تحمل حكم صلة (مثل "A weak clue is still evidence. It is just not evidence of this cause.")، لذلك تنتقل كلها لـEvaluation. حقائق مثل "لا أرقام/لا مصدر" تبقى ظاهرة في بطاقة الـprovenance (`UNVERIFIED / SOURCE NEEDED`) الموجودة.

---

## 4. معايير القبول (لا قبول بدونها كلها)

| الفحص | المعيار |
|---|---|
| تسريب آلي | على كل مسار قبل Evaluation (EN+AR، Desktop+Mobile، لعب حقيقي + seed فيه red herring موضوع): **0** من `STRONG|MODERATE|WEAK|قوي|متوسط|ضعيف|NOT RELEVANT|NON-DEFINITIVE|غير مرتبط|غير حاسم`، **0** من العناوين الاستنتاجية الثمانية، **0** من `badge--` المتأثرة بالوزن على بطاقات الأدلة |
| تماثل بصري | الـcomputed style (border/background) لكل بطاقات الأدلة متطابق قبل Evaluation |
| الكشف | في Evaluation تظهر الأوزان الثمانية بنص + رمز مع "لماذا/الحد" |
| لاعب عشوائي | وضع/استبعاد أي دليل لا يغيّر شيئًا مرئيًا قبل Evaluation |
| الحفاظ على الوظائف | state/migration/CRD/drawer/board/connections تعمل كما كانت؛ `node --check` ناجح؛ لا أخطاء console؛ لا overflow أفقي |
| الـi18n | parity EN/AR كاملة بعد الإضافة |
| لقطات | **قبل/بعد** من لعب حقيقي: 13 شاشة × 4 (EN/AR × Desktop/Mobile) |
| تباين | شارة الوزن المعاد تصميمها ≥ 4.5:1 (قياس فعلي) |
| keyboard | مسار Evaluation → Evidence Review بالـTab قابل للتنقل |
| الحدود | أُعلن صراحة ما لم يُتحقق منه (لمس حقيقي، قارئ شاشة) |

**التسليم بعد P0-1:** ZIP تعديلات + قائمة ملفات متغيرة بـSHA-256 + مجلد `evidence/P0-1/{before,after}` + `P0-1-REPORT.md`. ثم **أتوقف** حتى اعتمادك الصريح.

---

## 5. ما أحتاجه منك للبدء

1. نتيجة `verify-manifest.ps1` (أو تأكيد أن مشروعك لم يتغير).
2. تأكيد هذه الخطة، خصوصًا: **البند 7** (إصلاح تباين شارة الوزن ضمن P0-1) والعنوان العربي لـev-checkout.
