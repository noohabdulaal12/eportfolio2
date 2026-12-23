/* Minimal frontend JS: Theme toggle, EN/AR i18n + RTL, Mobile menu, Print CV */
(function () {
  "use strict";
  var AR = {
    "brand_name": "نوح عبدالعال",
    "nav_home": "الرئيسية",
    "nav_about": "نبذة عني",
    "nav_cv": "السيرة الذاتية",
    "nav_experience": "الخبرات",
    "nav_projects": "المشاريع",
    "nav_skills": "المهارات",
    "status_heading": "الحالة الحالية",
    "st_1": "طالب بكالوريوس تكنولوجيا المعلومات والاتصالات (تخصص البرمجة) في بوليتكنك البحرين (2023 - حتى الآن)",
    "st_2": "أخطط لبدء تدريب صناعي بحلول 21 فبراير 2027 لمدة لا تقل عن 12 أسبوعاً لاستيفاء متطلبات التخرج الجامعي",
    "st_3": "عضو في فريق مسار الحوسبة السحابية ببوليتكنك البحرين في مسابقة هواوي الإقليمية لتقنية المعلومات (مارس 2027)",
    "st_4": "أبني خطوط تعلم آلة وتنبؤ بالسلاسل الزمنية متكاملة على Kaggle ومجموعات البيانات العامة",
    "photo_caption": "نوح عبدالعال · مهندس برمجيات",
    "photo_link": "صورتي الشخصية ↗",
    "sec_skills": "المهارات التقنية",
    "sk_core": "الحزمة الأساسية (Core Stack)",
    "sk_ai": "الذكاء الاصطناعي (AI / ML)",
    "sk_cloud": "السحابة والحاويات",
    "sk_langs": "لغات وتقنيات الويب",
    "sk_tools": "الأنظمة والأدوات",
    "sec_projects": "المشاريع",
    "open_page": "صفحة المشروع ←",
    "back_projects": "→ العودة إلى المشاريع",
    "sec_experience": "الخبرات العملية",
    "exp1_title": "متدرب تكنولوجيا معلومات — Udata Bahrain",
    "exp1_period": "صيف 2024 و2026",
    "exp1_loc": "السيف، البحرين",
    "exp1_b1": "جمع وهيكلة بيانات العملاء باستخدام أدوات Microsoft Office.",
    "exp1_b2": "تطوير تطبيقات ويب بحزم تقنية متنوعة وبناء مشروع WebMaker.",
    "exp2_title": "متدرب تكنولوجيا معلومات — ProCloud Training Center",
    "exp2_period": "صيف 2026",
    "exp2_loc": "المنامة، البحرين",
    "exp2_b1": "إجراء بحث تقني لمشروع تجاري بتوجيه د. شاكر العرادي.",
    "exp2_b2": "تقييم مزايا وعيوب أنظمة إدارة المحتوى مثل WordPress.",
    "about_title": "نبذة عني",
    "about_p1": "طالب برمجة من البحرين أؤمن بأهمية مواصلة البحث في أنظمة الحاسوب لتعظيم فاعليتها واستخدامها بمسؤولية لخدمة أهداف الإنسان. البرمجيات الجيدة تمكّن المؤسسات من المنافسة وتقليل التكاليف والالتزام بالمعايير البيئية بسهولة، وهدفي هو مواصلة التعلم وتطوير مهاراتي والعمل مع مختلف الأفراد والفرق.",
    "edu1_name": "بوليتكنك البحرين",
    "edu1_period": "2023 - الآن",
    "edu1_desc": "بكالوريوس تكنولوجيا المعلومات والاتصالات (تخصص البرمجة) · مدينة عيسى، البحرين",
    "edu2_name": "مدرسة بيان البحرين",
    "edu2_period": "تخرج 2023",
    "edu2_desc": "شهادة الثانوية العامة · مدينة عيسى، البحرين",
    "cert_label": "الشهادات",
    "cert_val": "مسابقة هواوي الوطنية لتقنية المعلومات — مسار الحوسبة السحابية (مشاركة، ديسمبر 2026) · أخصائي Microsoft Office (2019)",
    "lang_label": "اللغات",
    "lang_val": "العربية (طلاقة) · الإنجليزية (طلاقة)",
    "cv_title": "السيرة الذاتية (صفحة واحدة)",
    "cv_print": "طباعة / حفظ PDF",
    "cv_role": "مهندس برمجيات · الجنسية: البحرين · تاريخ الميلاد: يوليو 2004",
    "cv_sec_skills": "المهارات التقنية",
    "cv_sec_exp": "الخبرات",
    "cv_sec_proj": "المشاريع",
    "cv_sec_edu": "التعليم والشهادات واللغات",
    "proj_overview": "نظرة عامة والتفاصيل",
    "footer_copy": "© 2026 نوح عبدالعال · البحرين",
    "p_spending-manager_title": "مدير المصروفات (Spending Manager)",
    "p_spending-manager_sum": "تطبيق ويب لإدارة المصروفات بصلاحيات مستخدمين وأكواد تسجيل يولّدها المشرف مع فرز المعاملات حسب السعر أو التاريخ.",
    "p_spending-manager_cv": "تطوير تطبيق إدارة مصروفات متكامل (Java Spring Boot وAngular وPostgreSQL وNginx وPodman) بأكواد تسجيل وصلاحيات وفرز للمعاملات.",
    "p_spending-manager_d1": "يولّد المشرفون أكواد تسجيل مرتبطة بأدوار محددة (مشاهد أو مستخدم عادي)، ويسجّل المستخدمون معاملاتهم مع إمكانية الفرز حسب السعر أو التاريخ.",
    "p_spending-manager_d2": "يعتمد النظام على Java Spring Boot للواجهة البرمجية ومنطق العمل، وAngular للواجهة الأمامية، وPostgreSQL لقاعدة البيانات، مع Podman وNginx للنشر.",
    "p_olist-logistics-ml_title": "تنبؤ لوجستيات Olist بتعلم الآلة (Olist Logistics ML)",
    "p_olist-logistics-ml_sum": "خط تعلم آلة زمني خالٍ من التسرب لتوقع زمن التوصيل ومخاطر التأخير على 96,470 طلباً؛ خفّض خطأ التقدير بنسبة 71.6% وحقق 0.8252 ROC-AUC.",
    "p_olist-logistics-ml_cv": "بناء خط تعلم آلة زمني لتوقع زمن التوصيل ومخاطر التأخير (Python وDuckDB وPolars وLightGBM وXGBoost) على 96,470 طلباً؛ خفّض MAE بنسبة 71.6% (3.80 مقابل 13.36 يوماً) وحقق 0.8252 ROC-AUC.",
    "p_olist-logistics-ml_d1": "بناء خط تعلم آلة زمني متكامل باستخدام DuckDB وParquet وPolars وLightGBM وXGBoost على بيانات التجارة الإلكترونية البرازيلية Olist (110,189 صف منتج عبر 96,470 طلباً مسلّماً بين 2016 و2018).",
    "p_olist-logistics-ml_d2": "تطبيق ضوابط صارمة لمنع تسرب البيانات: تجميع على مستوى الطلب في Polars، وحساب إحصاءات 30 يوماً السابقة فقط من الطلبات التي اكتمل تسليمها قبل وقت الشراء، مع إعادة تدريب شهري متوسّع بهامش نضج 21 يوماً.",
    "p_olist-logistics-ml_d3": "تشخيص تحول سياسة التقدير في منتصف 2018 الذي قلب دقة النماذج الثابتة (0.3826 ROC-AUC)، ثم فصل توقع زمن الشحن الفعلي (LightGBM لوسيط ومئين 85 مع ترجيح الحداثة) عن موعد المنصة ومعايرة احتمال التأخير لتحقيق 0.8252 ROC-AUC و0.2662 PR-AUC و0.1878 LogLoss.",
    "ol_m1_lbl": "خطأ زمن التوصيل",
    "ol_m1_note": "تحسّن 71.6% عن تقدير Olist (13.36 يوم)",
    "ol_m2_lbl": "مقياس ROC-AUC للتأخير",
    "ol_m2_note": "مقابل 0.3826 للأساس الثابت",
    "ol_m3_lbl": "مقياس PR-AUC للتأخير",
    "ol_m3_note": "4.9 أضعاف المعدل الأساسي (5.48%)",
    "ol_m4_lbl": "ضمن هامش ±3 أيام",
    "ol_m4_note": "مقابل 11.6% لتقدير المنصة",
    "p_store-sales-ai_title": "التنبؤ بمبيعات المتاجر (Store Sales Forecasting)",
    "p_store-sales-ai_sum": "خط تنبؤ متعدد النماذج لمسابقة Favorita على Kaggle (54 متجراً × 33 فئة)، يجمع GBDTs مع نماذج سلاسل زمنية ومعايرة سببية لتحقيق 0.38429 RMSLE.",
    "p_store-sales-ai_cv": "بناء خط تنبؤ متعدد النماذج (Python وLightGBM وXGBoost GPU وCatBoost وFourier/AR/ETS) عبر 54 متجراً × 33 فئة مع تحقق زمني 6 طيات ومعايرة سببية؛ حقق 0.38429 RMSLE على لوحة Kaggle.",
    "p_store-sales-ai_d1": "تطوير خط تنبؤ بالطلب قابل للاستئناف لمسابقة Favorita Store Sales على Kaggle (54 متجراً × 33 فئة منتجات في الإكوادور، أفق تنبؤ 16 يوماً بمقياس RMSLE في فضاء log1p).",
    "p_store-sales-ai_d2": "دمج ثلاثة مسارات متوازية فوق 60 خاصية سببية (مع تصفية فترة ما قبل افتتاح المتاجر كالمتجر 52 وفجوات زمنية آمنة ≥16 يوماً): نماذج GBDT عالمية وبواقي (LightGBM وXGBoost GPU وCatBoost)، و33 نموذجاً متخصصاً لكل فئة، ونماذج سلاسل زمنية خالصة (Fourier Ridge وIRLS Huber-Fourier وAR-Seasonal وDamped ETS-DOW وHybrid Ridge).",
    "p_store-sales-ai_d3": "تقييم سببي صارم عبر 6 طيات زمنية متوسعة (F1–F6) باستخدام دمج Simplex-L2 بـ NumPy فقط مع حد نموذج واحد لكل عائلة سلاسل زمنية (≤15–18%) لمنع التكرار، متبوعاً بمعايرة ElasticNet LogAdd، مما حسّن نتيجة Kaggle Public LB من 0.39079 إلى 0.38429.",
    "ss_m1_lbl": "نتيجة Kaggle Public LB",
    "ss_m1_note": "تحسّن -0.00650 عن تجربة التكرار",
    "ss_m2_lbl": "التحقق الزمني F2–F6",
    "ss_m2_note": "RMSLE نظيف بعد المعايرة",
    "ss_m3_lbl": "السلاسل المتنبأ بها",
    "ss_m3_note": "54 متجراً × 33 فئة",
    "ss_m4_lbl": "التحقق المتوسّع",
    "ss_m4_note": "أفق تنبؤ 16 يوماً",
    "p_webmaker_title": "صانع المواقع (WebMaker)",
    "p_webmaker_sum": "طُوّر خلال التدريب في Udata Bahrain: يتيح للمستخدمين إدخال بياناتهم واختيار قالب لنشر سيرة ذاتية أو ملف أعمال مع صلاحيات ومراسلة خاصة.",
    "p_webmaker_cv": "بناء مولّد مواقع وسير ذاتية بقوالب جاهزة (PHP وMySQL وTailwind CSS) في Udata Bahrain مع صلاحيات ومراسلة خاصة.",
    "p_webmaker_d1": "تم تطويره ضمن التدريب في Udata Bahrain لتمكين المستخدمين من إنشاء صفحات شخصية وسير ذاتية عبر قوالب متعددة.",
    "p_webmaker_d2": "يتضمن نظام صلاحيات بأكواد تسجيل يولّدها المشرف للأعضاء والمديرين، إضافة إلى رسائل خاصة مجهولة عبر صفحة المستخدم.",
    "p_courses-helper_title": "مساعد الدورات (Courses Helper)",
    "p_courses-helper_sum": "منصة جامعية لإدارة الدورات والتدريب مع عمليات CRUD ومعالجة الأخطاء وإصدار الشهادات تلقائياً والنشر على Azure.",
    "p_courses-helper_cv": "تطوير منصة دورات وشهادات (C# وASP.NET وAzure) مع معالجة أخطاء قواعد البيانات وإصدار الشهادات تلقائياً.",
    "p_courses-helper_d1": "تصميم قاعدة البيانات وتعبئتها وبناء صفحات MVC CRUD مع معالجة أخطاء التكرار والارتباطات، وأتمتة منح الشهادات عند إكمال الدورات المطلوبة.",
    "p_courses-helper_d2": "تم نشر واجهة البرمجة وتطبيق الويب وأداة التقارير على Microsoft Azure.",
    "p_movie-review_title": "مراجعات الأفلام (Movie Review)",
    "p_movie-review_sum": "موقع جامعي لمراجعات الأفلام بحزمة LAMP على خادم أوبونتو مُدار بـ Kubernetes مع أتمتة تهيئة قاعدة البيانات وتنسيق فروع Git.",
    "p_movie-review_cv": "بناء موقع مراجعات أفلام بحزمة LAMP على Ubuntu VM بـ Kubernetes مع أتمتة تهيئة القاعدة وإدارة دمج Git وتصحيح الأخطاء.",
    "p_movie-review_d1": "طُوّر بحزمة LAMP على خادم Ubuntu مُدار بـ Kubernetes، مع إنشاء سكربت PHP لأتمتة تهيئة وزرع البيانات.",
    "p_movie-review_d2": "تولي إرشاد الفريق في NetBeans وتنسيق فروع ودمج GitHub وتصحيح الأخطاء البرمجية.",
    "e404_title": "الصفحة غير موجودة",
    "e404_desc": "قد تكون الصفحة التي تبحث عنها قد نُقلت أو حُذفت."
};
  var EN = {};
  var root = document.documentElement;

  // Theme toggle (sun/moon icons)
  var themeBtn = document.getElementById("theme-toggle");
  var savedTheme = "";
  try { savedTheme = localStorage.getItem("na_theme") || ""; } catch (_) {}
  var theme = savedTheme || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    if (!themeBtn) return;
    var moon = themeBtn.querySelector(".icon-moon");
    var sun = themeBtn.querySelector(".icon-sun");
    if (moon) moon.classList.toggle("hidden", t === "dark");
    if (sun) sun.classList.toggle("hidden", t !== "dark");
  }
  applyTheme(theme);
  if (themeBtn) themeBtn.addEventListener("click", function () {
    theme = theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("na_theme", theme); } catch (_) {}
    applyTheme(theme);
  });

  // English / Arabic language toggle + RTL
  var langBtn = document.getElementById("lang-toggle");
  var savedLang = "";
  try { savedLang = localStorage.getItem("na_lang") || ""; } catch (_) {}
  var lang = savedLang === "ar" ? "ar" : "en";
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    if (!(k in EN)) EN[k] = el.textContent;
  });
  function applyLang(l) {
    root.lang = l;
    root.dir = l === "ar" ? "rtl" : "ltr";
    if (langBtn) langBtn.textContent = l === "ar" ? "EN" : "عربي";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      el.textContent = l === "ar" ? (AR[k] || EN[k]) : EN[k];
    });
  }
  applyLang(lang);
  if (langBtn) langBtn.addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("na_lang", lang); } catch (_) {}
    applyLang(lang);
  });

  // Mobile hamburger menu
  var menuBtn = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () { mobileNav.classList.toggle("open"); });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a, button")) mobileNav.classList.remove("open");
    });
  }

  // Print 1-page CV
  var printBtn = document.getElementById("cv-print-btn");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
})();
