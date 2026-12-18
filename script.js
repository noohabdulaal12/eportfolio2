/* Minimal frontend JS: Theme toggle, EN/AR i18n + RTL, Mobile menu, Print CV */
(function () {
  "use strict";
  var AR = {"brand_name": "نوح عبدالعال", "nav_home": "الرئيسية", "nav_about": "نبذة عني", "nav_cv": "السيرة الذاتية", "nav_experience": "الخبرات", "nav_projects": "المشاريع", "nav_skills": "المهارات", "nav_contact": "التواصل", "status_heading": "الحالة الحالية", "st_1": "طالب بكالوريوس تكنولوجيا المعلومات والاتصالات (تخصص البرمجة) في بوليتكنك البحرين", "st_2": "أخطط لبدء تدريب صناعي بحلول 21 فبراير 2027 لمدة لا تقل عن 12 أسبوعاً لاستيفاء متطلبات التخرج الجامعي", "st_3": "عضو في فريق مسار الحوسبة السحابية ببوليتكنك البحرين المشارك في مسابقة هواوي الإقليمية في مارس 2027", "st_4": "أشارك في منصة Kaggle لاكتساب فهم أعمق للذكاء الاصطناعي وتعلم الآلة", "st_5": "أبحث بانتظام في المواضيع التقنية", "photo_caption": "نوح عبدالعال · مهندس برمجيات", "photo_link": "صورتي الشخصية ↗", "sec_skills": "المهارات التقنية", "sk_core": "الحزمة الأساسية (Core Stack)", "sk_ai": "الذكاء الاصطناعي (AI / ML)", "sk_cloud": "السحابة والحاويات", "sk_langs": "لغات وتقنيات إضافية", "sk_db": "قواعد البيانات والخوادم", "sk_tools": "الأنظمة والأدوات", "sec_projects": "المشاريع", "open_page": "صفحة المشروع ←", "back_projects": "→ العودة إلى المشاريع", "sec_experience": "الخبرات العملية", "exp1_title": "متدرب تكنولوجيا معلومات — Udata Bahrain", "exp1_period": "صيف 2024 و2026", "exp1_loc": "السيف، البحرين", "exp1_b1": "جمع وهيكلة بيانات العملاء باستخدام أدوات Microsoft Office.", "exp1_b2": "تطوير تطبيقات ويب بحزم تقنية متنوعة والمساهمة في مشروع WebMaker.", "exp2_title": "متدرب تكنولوجيا معلومات — ProCloud Training Center", "exp2_period": "صيف 2026", "exp2_loc": "المنامة، البحرين", "exp2_b1": "إجراء بحث تقني لمشروع تجاري بتوجيه د. شاكر العرادي.", "exp2_b2": "تقييم مزايا وعيوب أنظمة إدارة المحتوى مثل WordPress.", "about_title": "نبذة عني", "about_p1": "طالب برمجة من البحرين أؤمن بأهمية مواصلة البحث في أنظمة الحاسوب لتعظيم فاعليتها واستخدامها بمسؤولية لخدمة أهداف الإنسان. البرمجيات الجيدة تمكّن المؤسسات من المنافسة وتقليل التكاليف والالتزام بالمعايير البيئية بسهولة، وهدفي هو مواصلة التعلم وتطوير مهاراتي والعمل مع مختلف الأفراد والفرق.", "sec_education": "التعليم والشهادات", "edu1_name": "بوليتكنك البحرين", "edu1_period": "من 2023", "edu1_desc": "بكالوريوس تكنولوجيا المعلومات والاتصالات (تخصص البرمجة) · مدينة عيسى، البحرين", "edu2_name": "مدرسة بيان البحرين", "edu2_period": "مكتمل", "edu2_desc": "شهادة الثانوية العامة · مدينة عيسى، البحرين", "cert_label": "الشهادات", "sec_lang_int": "اللغات والاهتمامات", "lang_label": "اللغات", "lang_val": "العربية (طلاقة) · الإنجليزية (طلاقة)", "int_label": "الاهتمامات", "int_val": "الصحة واللياقة · الإعلام والكتب · الكتابة · التواصل الاجتماعي", "cv_title": "السيرة الذاتية (صفحة واحدة)", "cv_print": "طباعة / حفظ PDF", "cv_role": "مهندس برمجيات · البحرين", "cv_sec_skills": "المهارات التقنية", "cv_sec_exp": "الخبرات", "cv_sec_proj": "المشاريع", "cv_sec_edu": "التعليم والشهادات واللغات", "proj_overview": "نظرة عامة والتفاصيل", "footer_copy": "© 2026 نوح عبدالعال · البحرين", "p_spending-manager_title": "مدير المصروفات (Spending Manager)", "p_spending-manager_sum": "تطبيق ويب لإدارة المصروفات بصلاحيات مستخدمين وأكواد تسجيل يولّدها المشرف مع فرز المعاملات حسب السعر أو التاريخ.", "p_spending-manager_cv": "تطوير تطبيق إدارة مصروفات متكامل (Java Spring Boot وAngular وPostgreSQL وNginx وPodman) بأكواد تسجيل وصلاحيات وفرز للمعاملات.", "p_spending-manager_d1": "يولّد المشرفون أكواد تسجيل مرتبطة بأدوار محددة (مشاهد أو مستخدم عادي)، ويسجّل المستخدمون معاملاتهم مع إمكانية الفرز حسب السعر أو التاريخ.", "p_spending-manager_d2": "يعتمد النظام على Java Spring Boot للواجهة البرمجية ومنطق العمل، وAngular للواجهة الأمامية، وPostgreSQL لقاعدة البيانات، مع Podman وNginx للنشر.", "p_ai-threat-detection_title": "كشف التهديدات بالذكاء الاصطناعي", "p_ai-threat-detection_sum": "استخدام بايثون لتحليل مجموعة بيانات كبيرة لحركة الإنترنت لكشف الشذوذ والتهديدات في مقرر جامعي للذكاء الاصطناعي (قيد التحديث لنسخة أحدث).", "p_ai-threat-detection_cv": "تحليل بيانات حركة إنترنت كبيرة ببايثون لكشف التهديدات والشذوذ في مقرر الذكاء الاصطناعي (دقة ~82.2% باستخدام Random Forest).", "p_ai-threat-detection_d1": "تم تحليل مجموعة بيانات كبيرة ومصنفة لحركة الإنترنت باستخدام بايثون، مع إزالة الأعمدة غير الضرورية واختبار الخصائص قبل التدريب.", "p_ai-threat-detection_d2": "تم تقييم خوارزمية Random Forest (دقة إجمالية 82.25%) ومقارنة نماذج أخرى مع ضبط المعاملات، وسيتم تحديث الصفحة بإصدار أحدث قريباً.", "p_python-ai-project-2_title": "مشروع الذكاء الاصطناعي الثاني (Python)", "p_python-ai-project-2_sum": "مساحة مخصصة لمشروع الذكاء الاصطناعي وتعلم الآلة الثاني بلغة بايثون.", "p_python-ai-project-2_cv": "[مشروع الذكاء الاصطناعي الثاني] — استبدل هذا السطر بعنوان المشروع ومنهجية بايثون والنتائج المقاسة.", "p_python-ai-project-2_d1": "صفحة مخصصة لمشروع الذكاء الاصطناعي الثاني ببايثون إلى جانب مشروع كشف التهديدات.", "p_python-ai-project-2_d2": "مسابقة في Kaggle.", "p_webmaker_title": "صانع المواقع (WebMaker)", "p_webmaker_sum": "طُوّر خلال التدريب في Udata Bahrain: يتيح للمستخدمين إدخال بياناتهم واختيار قالب لنشر سيرة ذاتية أو ملف أعمال مع صلاحيات ومراسلة خاصة.", "p_webmaker_cv": "بناء مولّد مواقع وسير ذاتية بقوالب جاهزة (PHP وMySQL وTailwind CSS) في Udata Bahrain مع صلاحيات ومراسلة خاصة.", "p_webmaker_d1": "تم تطويره ضمن التدريب في Udata Bahrain لتمكين المستخدمين من إنشاء صفحات شخصية وسير ذاتية عبر قوالب متعددة.", "p_webmaker_d2": "يتضمن نظام صلاحيات بأكواد تسجيل يولّدها المشرف للأعضاء والمديرين، إضافة إلى رسائل خاصة مجهولة عبر صفحة المستخدم.", "p_courses-helper_title": "مساعد الدورات (Courses Helper)", "p_courses-helper_sum": "منصة جامعية لإدارة الدورات والتدريب مع عمليات CRUD ومعالجة الأخطاء وإصدار الشهادات تلقائياً والنشر على Azure.", "p_courses-helper_cv": "تطوير منصة دورات وشهادات (C# وASP.NET وAzure) مع معالجة أخطاء قواعد البيانات وإصدار الشهادات تلقائياً.", "p_courses-helper_d1": "تصميم قاعدة البيانات وتعبئتها وبناء صفحات MVC CRUD مع معالجة أخطاء التكرار والارتباطات، وأتمتة منح الشهادات عند إكمال الدورات المطلوبة.", "p_courses-helper_d2": "تم نشر واجهة البرمجة وتطبيق الويب وأداة التقارير على Microsoft Azure.", "p_movie-review_title": "مراجعات الأفلام (Movie Review)", "p_movie-review_sum": "موقع جامعي لمراجعات الأفلام بحزمة LAMP على خادم أوبونتو مُدار بـ Kubernetes مع أتمتة تهيئة قاعدة البيانات وتنسيق فروع Git.", "p_movie-review_cv": "بناء موقع مراجعات أفلام بحزمة LAMP على Ubuntu VM بـ Kubernetes مع أتمتة تهيئة القاعدة وإدارة دمج Git وتصحيح الأخطاء.", "p_movie-review_d1": "طُوّر بحزمة LAMP على خادم Ubuntu مُدار بـ Kubernetes، مع إنشاء سكربت PHP لأتمتة تهيئة وزرع البيانات.", "p_movie-review_d2": "تولي إرشاد الفريق في NetBeans وتنسيق فروع ودمج GitHub وتصحيح الأخطاء البرمجية."};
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
