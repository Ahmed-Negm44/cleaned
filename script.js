// ===== Helpers =====
const $ = (s, p=document) => p.querySelector(s);
const $$ = (s, p=document) => Array.from(p.querySelectorAll(s));

// ===== State =====
const STATE = {
  lang: localStorage.getItem("lang") || "en",
  theme: localStorage.getItem("theme") || "dark",
  accent: localStorage.getItem("accent") || "green",
};

// ===== i18n dictionary =====
const i18n = {
  en: {
    nav:{home:"Home",about:"About",skills:"Skills",projects:"Projects",experience:"Experience",certs:"Certifications",contact:"Contact"},
    hero:{label:"Data Analyst",name1:"Ahmed Khaled",name2:"Negm",
      tagline:"Transforming raw data into actionable insights through advanced analytics and compelling visualizations"},
    cta:{connect:"Let's Connect", cv:"Download CV"},
    stats:{skills:"Tech Skills", projects:"Projects"},
    about:{
      label:"Get to know me", title:"About Me",
      lead:"I'm a passionate Junior Data Analyst with a strong foundation in Computer Science and a keen eye for uncovering insights hidden within data.",
      p1:"Currently pursuing my Bachelor's degree in Computer Science at Obour Higher Institute (expected 2026)...",
      p2:"Through practical experience in HR analytics roles at GDG and Vital...",
      h1:"Data-driven decision making", h2:"Interactive dashboard creation", h3:"Statistical analysis & EDA", h4:"ETL process optimization",
      education:"Education", degree:"Bachelor's in Computer Science", expected:"Expected: 2026",
      location:{title:"Location"}, languages:{title:"Languages", ar:"Arabic (Native)", en:"English (Professional)"},
      interests:{title:"Interests", text:"Data Storytelling, Business Intelligence, Machine Learning"}
    },
    skills:{
      label:"What I'm good at", title:"Technical Skills",
      cat1:"Programming & Analysis", cat2:"Data Visualization", cat3:"Spreadsheets & Tools",
      sql:"Database Querying & Design", pbi:"Interactive Dashboards", excel:"Power Pivot, Power Query, VLOOKUP",
      core:"Core Competencies",
      tags:{clean:"Data Cleaning", eda:"EDA", stats:"Statistical Analysis", kpi:"KPI Tracking",
        etl:"ETL Processes", report:"Reporting", doc:"Documentation", db:"Database Design"}
    },
    projects:{label:"My work", title:"Featured Projects",
      p1:"Comprehensive analysis of sales data using Python for preprocessing and Power BI for visualization.",
      p2:"In-depth customer behavior analysis utilizing SQL and Power BI.",
      h:{clean:"Data cleaning & preprocessing", eda:"Exploratory data analysis", dash:"Interactive dashboards",
        insights:"Business insights delivery", sql:"SQL query optimization", seg:"Customer segmentation",
        extract:"Insight extraction", story:"Visual storytelling"}
    },
    exp:{label:"My journey", title:"Practical Experience", viewCert:"View Certificate",
      gdg:{l1:"Assisted in organizing events and managing participant data", l2:"Coordinated with teams and improved communication workflows"},
      vital:{l1:"Tracked and analyzed employee performance metrics", l2:"Prepared performance reports for management", l3:"Optimized tracking systems using advanced Excel"}
    },
    certs:{label:"Continuous learning", title:"Courses & Certifications", google:"Comprehensive program covering data analysis fundamentals…"},
    contact:{label:"Get in touch", title:"Let's Connect", email:"Email", phone:"Phone", loc:"Location"},
  },
  ar: {
    nav:{home:"الرئيسية",about:"من أنا",skills:"المهارات",projects:"المشاريع",experience:"الخبرات",certs:"الشهادات",contact:"تواصل"},
    hero:{label:"محلل بيانات",name1:"أحمد خالد",name2:"نجم",
      tagline:"أحوّل البيانات الخام إلى رؤى قابلة للتنفيذ عبر تحليلات متقدمة وعروض مرئية مؤثرة"},
    cta:{connect:"تواصل معي", cv:"تحميل السيرة الذاتية"},
    stats:{skills:"مهارات تقنية", projects:"مشاريع"},
    about:{
      label:"تعرّف عليّ", title:"نبذة عني",
      lead:"أنا محلل بيانات مبتدئ شغوف، لدي أساس قوي في علوم الحاسب وبصيرة لاستخراج الرؤى المخفية داخل البيانات.",
      p1:"أدرس حاليًا بكالوريوس علوم الحاسب بمعهد العبور العالي (متوقع 2026)...",
      p2:"من خلال خبرات عملية في تحليلات الموارد البشرية لدى GDG و Vital...",
      h1:"اتخاذ القرار المبني على البيانات", h2:"إنشاء لوحات تفاعلية", h3:"التحليل الإحصائي والاستكشافي", h4:"تحسين عمليات ETL",
      education:"التعليم", degree:"بكالوريوس علوم الحاسب", expected:"المتوقع: 2026",
      location:{title:"الموقع"}, languages:{title:"اللغات", ar:"العربية (لغة أم)", en:"الإنجليزية (احترافية)"},
      interests:{title:"الاهتمامات", text:"سرد البيانات، ذكاء الأعمال، تعلم الآلة"}
    },
    skills:{
      label:"بماذا أتميز", title:"المهارات التقنية",
      cat1:"البرمجة والتحليل", cat2:"تصور البيانات", cat3:"الجداول والأدوات",
      sql:"تصميم واستعلام قواعد البيانات", pbi:"لوحات معلومات تفاعلية", excel:"Power Pivot و Power Query و VLOOKUP",
      core:"الكفاءات الأساسية",
      tags:{clean:"تنظيف البيانات", eda:"التحليل الاستكشافي", stats:"تحليل إحصائي", kpi:"تتبع مؤشرات الأداء",
        etl:"عمليات ETL", report:"التقارير", doc:"التوثيق", db:"تصميم قواعد البيانات"}
    },
    projects:{label:"أعمالي", title:"أبرز المشاريع",
      p1:"تحليل شامل لبيانات المبيعات باستخدام بايثون للتهيئة وPower BI للتصور.",
      p2:"تحليل سلوك العملاء بعمق باستخدام SQL وPower BI.",
      h:{clean:"تنظيف البيانات والتهيئة", eda:"تحليل استكشافي", dash:"لوحات معلومات تفاعلية",
        insights:"استخلاص رؤى أعمال", sql:"تحسين استعلامات SQL", seg:"تقسيم العملاء",
        extract:"استخلاص الرؤى", story:"سرد بصري"}
    },
    exp:{label:"رحلتي", title:"خبرات عملية", viewCert:"عرض الشهادة",
      gdg:{l1:"المساعدة في تنظيم الفعاليات وإدارة بيانات المشاركين", l2:"تحسين التواصل وتنسيق الفرق"},
      vital:{l1:"تتبع وتحليل أداء الموظفين", l2:"إعداد تقارير أداء للإدارة", l3:"تحسين أنظمة التتبع باستخدام إكسل"}
    },
    certs:{label:"تعلم مستمر", title:"الدورات والشهادات", google:"برنامج شامل يغطي أساسيات تحليل البيانات…"},
    contact:{label:"تواصل", title:"خلّينا نتواصل", email:"البريد الإلكتروني", phone:"الهاتف", loc:"الموقع"},
  }
};

// ===== Accent Palettes (primary/secondary/accent) =====
const ACCENT_PALETTES = {
  green:  { primary:"#22c55e", secondary:"#16a34a", accent:"#84cc16" },
  blue:   { primary:"#38bdf8", secondary:"#0ea5e9", accent:"#60a5fa" },
  orange: { primary:"#f59e0b", secondary:"#ea580c", accent:"#fb923c" },
  purple: { primary:"#a78bfa", secondary:"#8b5cf6", accent:"#c084fc" },
};

// ===== Apply Language =====
function applyLanguage(lang){
  const dict = i18n[lang] || i18n.en;
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";

  const langBtn = $("#langBtn");
  if (langBtn) langBtn.textContent = lang.toUpperCase();

  $("[aria-label='Mobile menu']")?.setAttribute("aria-label", lang === "ar" ? "قائمة الموبايل" : "Mobile menu");

  $$("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    const val = key.split(".").reduce((a,k)=> a?.[k], dict);
    if (typeof val === "string") el.textContent = val;
  });
  localStorage.setItem("lang", lang);
}

// ===== Apply Theme (light/dark) =====
function applyTheme(mode){
  document.body.setAttribute("data-theme", mode);
  $("#themeToggle")?.setAttribute("aria-label", mode === "dark" ? "Switch to light" : "Switch to dark");
}

// ===== Apply Accent =====
function applyAccent(name){
  const pal = ACCENT_PALETTES[name] || ACCENT_PALETTES.green;
  const root = document.documentElement;
  root.style.setProperty("--primary",   pal.primary);
  root.style.setProperty("--secondary", pal.secondary);
  root.style.setProperty("--accent",    pal.accent); // COPILOT: ensure --accent updates
  localStorage.setItem("accent", name);
}

// ===== Init Accent Picker =====
(function(){
  const picker = $(".theme-picker");
  const btn = $("#accentBtn");
  if (!picker || !btn) return;

  btn.addEventListener("click", ()=>{
    picker.classList.toggle("open");
    btn.setAttribute("aria-expanded", picker.classList.contains("open"));
  });

  document.addEventListener("click",(e)=>{
    if (!picker.contains(e.target) && e.target !== btn){
      picker.classList.remove("open");
      btn.setAttribute("aria-expanded","false");
    }
  });

  $$(".accent-swatch").forEach(sw=>{
    sw.addEventListener("click", ()=>{
      const val = sw.dataset.accent;
      applyAccent(val);
      picker.classList.remove("open");
      btn.setAttribute("aria-expanded","false");
    });
  });
})();

// ===== Language Switch =====
$("#langBtn")?.addEventListener("click", ()=>{
  STATE.lang = (document.documentElement.lang === "ar") ? "en" : "ar";
  applyLanguage(STATE.lang);
});

// ===== Theme Toggle =====
$("#themeToggle")?.addEventListener("click", ()=>{
  STATE.theme = (document.body.getAttribute("data-theme") === "dark") ? "light" : "dark";
  localStorage.setItem("theme", STATE.theme);
  applyTheme(STATE.theme);
});

// ===== Mobile Menu & Scrim + Focus Trap =====
(function(){
  const menu = $("#navMenu");
  const btn = $("#navToggle");
  const scrim = $("#scrim");
  if (!menu || !btn || !scrim) return;

  let lastFocus = null;
  let trapHandler = null;

  const getFocusable = c => Array.from(c.querySelectorAll('a, button, input, [tabindex]:not([tabindex="-1"])')).filter(el=>!el.hasAttribute('disabled'));

  const trapFocus = () => {
    const focusables = getFocusable(menu);
    const first = focusables[0], last = focusables[focusables.length-1];
    trapHandler = (e)=>{
      if (e.key !== "Tab") return;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trapHandler);
    first?.focus();
  };

  const releaseTrap = () => {
    if (trapHandler) document.removeEventListener("keydown", trapHandler);
    trapHandler = null;
  };

  const open = ()=>{
    lastFocus = document.activeElement;
    menu.classList.add("active");
    btn.classList.add("active");
    scrim.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-hidden","false");
    trapFocus();
  };

  const close = ()=>{
    menu.classList.remove("active");
    btn.classList.remove("active");
    scrim.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-hidden","true");
    releaseTrap();
    lastFocus?.focus();
  };

  btn.addEventListener("click", ()=> menu.classList.contains("active") ? close() : open());
  scrim.addEventListener("click", close);
  $$("#navMenu a").forEach(a=> a.addEventListener("click", close));
  document.addEventListener("keydown", e=>{ if(e.key==="Escape") close(); });
})();

// ===== Navbar shrink on scroll + Active link =====
(function(){
  const navbar = $("#navbar");
  const links = $$("#navMenu .nav-link");
  const sections = links.map(a=> document.querySelector(a.getAttribute("href")));

  function onScroll(){
    if (window.scrollY > 10) navbar.classList.add("scrolled"); else navbar.classList.remove("scrolled");

    let idx = sections.findIndex((sec)=> {
      if (!sec) return false;
      const r = sec.getBoundingClientRect();
      return r.top <= 120 && r.bottom >= 120;
    });
    if (idx < 0) idx = 0;
    links.forEach(l=> l.classList.remove("active"));
    links[idx]?.classList.add("active");
  }
  document.addEventListener("scroll", onScroll, {passive:true});
  onScroll();
})();

// ===== Skills progress animation =====
(function(){
  const bars = $$(".skill-progress");
  if (!bars.length) return;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting){
        const p = ent.target.dataset.progress || 0;
        ent.target.style.width = p + "%";
        io.unobserve(ent.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b=> io.observe(b));
})();

// ===== Reveal on scroll (replace AOS/GSAP) =====
(function(){
  const els = $$(".reveal");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) {
    els.forEach(el=> el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el=> io.observe(el));
})();

// ===== Scroll to top =====
(function(){
  const btn = $("#scrollTop");
  if (!btn) return;
  window.addEventListener("scroll", ()=>{
    if (window.scrollY > 600) btn.classList.add("visible"); else btn.classList.remove("visible");
  });
  btn.addEventListener("click", ()=> window.scrollTo({top:0, behavior:"smooth"}));
})();

// ===== Initial apply =====
applyTheme(STATE.theme);
applyAccent(STATE.accent);
applyLanguage(STATE.lang);

document.addEventListener('DOMContentLoaded', function() {
  const words = document.querySelectorAll('.rotating-text .word');
  
  if (words.length === 0) {
    return;
  }
  
  let currentIndex = 0;
  
  // تأكد إن أول كلمة ظاهرة
  words[0].classList.add('active');
  
  function rotateWords() {
    // شيل active من الكلمة الحالية
    words[currentIndex].classList.remove('active');
    
    // روح للكلمة اللي بعدها
    currentIndex = (currentIndex + 1) % words.length;
    
    // حط active على الكلمة الجديدة
    words[currentIndex].classList.add('active');
  }
  
  // كرر كل 3 ثواني
  setInterval(rotateWords, 3000);
});