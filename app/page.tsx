"use client";

import { useState } from "react";

const modules = [
  {
    number: "01",
    title: "مكتبة المكونات",
    subtitle: "Ingredient Library",
    description: "سجل المكونات وخصائصها وتركيباتها ومصادر بياناتها.",
    descriptionEn: "Maintain ingredients, their composition and source evidence.",
    status: "قيد البناء",
    icon: "◈",
  },
  {
    number: "02",
    title: "مصمم التركيبات",
    subtitle: "Recipe Designer",
    description: "أنشئ وصفاتك، ووازن المكونات، وحلل التركيبة.",
    descriptionEn: "Create recipes, balance ingredients and analyze formulations.",
    status: "قيد البناء",
    icon: "⌘",
  },
  {
    number: "03",
    title: "المختبر الحسابي",
    subtitle: "Calculation Engine",
    description: "حسابات حتمية قابلة للتحقق مع إظهار نقص البيانات.",
    descriptionEn: "Deterministic calculations with explicit missing-data reporting.",
    status: "النواة الأولية",
    icon: "∑",
  },
  {
    number: "04",
    title: "دفعات الإنتاج",
    subtitle: "Production Batches",
    description: "اربط كل دفعة بإصدار الوصفة وسجل القياسات الفعلية.",
    descriptionEn: "Link each batch to an immutable recipe version and actual readings.",
    status: "مخطط",
    icon: "▤",
  },
  {
    number: "05",
    title: "الجودة والتجارب",
    subtitle: "Quality & Experiments",
    description: "وثّق نتائج الفحص والتقييم الحسي ومقارنات التجارب.",
    descriptionEn: "Record quality checks, sensory scores and experiment comparisons.",
    status: "مخطط",
    icon: "◎",
  },
  {
    number: "06",
    title: "التقارير",
    subtitle: "Reports",
    description: "تقارير الوصفات والتركيبات والدفعات والتكلفة.",
    descriptionEn: "Generate recipe, formulation, batch and cost reports.",
    status: "مخطط",
    icon: "▥",
  },
];

export default function HomePage() {
  const [language, setLanguage] = useState<"ar" | "en">("ar");
  const isArabic = language === "ar";

  return (
    <main className={isArabic ? "app-shell" : "app-shell ltr"} lang={language} dir={isArabic ? "rtl" : "ltr"}>
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="IceLab Pro home">
          <span className="brand-mark">i</span>
          <span>
            <strong>IceLab <em>Pro</em></strong>
            <small>FORMULATION LAB</small>
          </span>
        </a>

        <div className="nav-label">{isArabic ? "مساحة العمل" : "WORKSPACE"}</div>
        <nav className="side-nav" aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}>
          <a className="nav-link active" href="#overview"><span>⌂</span>{isArabic ? "نظرة عامة" : "Overview"}</a>
          <a className="nav-link" href="#modules"><span>◈</span>{isArabic ? "وحدات المختبر" : "Lab modules"}</a>
          <a className="nav-link" href="#science"><span>∑</span>{isArabic ? "المحرك العلمي" : "Science engine"}</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="private-note">
            <span className="lock-icon">◇</span>
            <strong>{isArabic ? "مختبرك الخاص" : "Your private lab"}</strong>
            <p>{isArabic ? "سيتم تفعيل حماية البيانات قبل حفظ الوصفات الفعلية." : "Data protection will be enabled before real recipes are stored."}</p>
          </div>
          <div className="sidebar-version">ICE LAB PRO · V0.1.0</div>
        </div>
      </aside>

      <section className="main-panel" id="overview">
        <header className="topbar">
          <div className="breadcrumb">{isArabic ? "المختبر الرقمي" : "Digital laboratory"} <span>/</span> {isArabic ? "نظرة عامة" : "Overview"}</div>
          <div className="top-actions">
            <span className="system-status"><i />{isArabic ? "بيئة التطوير" : "Development environment"}</span>
            <button className="language-button" onClick={() => setLanguage(isArabic ? "en" : "ar")} type="button">
              {isArabic ? "EN" : "ع"}
            </button>
            <div className="profile-mark" aria-label={isArabic ? "حساب المالك" : "Owner account"}>O</div>
          </div>
        </header>

        <div className="content">
          <section className="welcome-block">
            <div className="eyebrow"><span /> {isArabic ? "مساحة التطوير الشخصية" : "PERSONAL DEVELOPMENT SPACE"}</div>
            <h1>{isArabic ? "حوّل أفكار النكهات إلى تركيبات دقيقة." : "Turn flavour ideas into precise formulations."}</h1>
            <p className="welcome-copy">
              {isArabic
                ? "مساحة عمل علمية لتصميم المثلجات، وفهم مكوناتها، وتطوير وصفاتك اعتماداً على بيانات قابلة للتحقق."
                : "A scientific workspace to formulate frozen desserts, understand ingredients and develop recipes with verifiable data."}
            </p>
            <div className="welcome-meta">
              <span className="meta-chip">ICE CREAM</span>
              <span className="meta-chip">GELATO</span>
              <span className="meta-chip">SORBET</span>
              <span className="meta-divider" />
              <span className="meta-caption">{isArabic ? "إصدار تأسيسي قيد التطوير" : "Foundational release in progress"}</span>
            </div>
          </section>

          <section className="metrics-grid" aria-label={isArabic ? "حالة المشروع" : "Project status"}>
            <div className="metric-card">
              <span>{isArabic ? "المحرك الحسابي" : "CALCULATION CORE"}</span>
              <strong>01</strong>
              <small>{isArabic ? "نواة أولية" : "Initial core"}</small>
            </div>
            <div className="metric-card">
              <span>{isArabic ? "نماذج علمية متقدمة" : "ADVANCED SCIENCE MODELS"}</span>
              <strong>—</strong>
              <small>{isArabic ? "بانتظار التوثيق والتحقق" : "Awaiting documentation and validation"}</small>
            </div>
            <div className="metric-card">
              <span>{isArabic ? "حالة البيانات" : "DATA STATUS"}</span>
              <strong>{isArabic ? "فارغة" : "Empty"}</strong>
              <small>{isArabic ? "لم تتم إضافة مكونات بعد" : "No ingredients added yet"}</small>
            </div>
          </section>

          <section className="modules-section" id="modules">
            <div className="section-heading">
              <div>
                <div className="section-kicker">{isArabic ? "بيئة العمل" : "WORKBENCH"}</div>
                <h2>{isArabic ? "وحدات المختبر" : "Laboratory modules"}</h2>
              </div>
              <span className="section-count">06 MODULES</span>
            </div>
            <div className="module-grid">
              {modules.map((module) => (
                <article className="module-card" key={module.number}>
                  <div className="module-top">
                    <span className="module-icon">{module.icon}</span>
                    <span className="module-number">{module.number}</span>
                  </div>
                  <h3>{isArabic ? module.title : module.subtitle}</h3>
                  <div className="module-subtitle">{isArabic ? module.subtitle : module.title}</div>
                  <p>{isArabic ? module.description : module.descriptionEn}</p>
                  <div className="module-footer">
                    <span className="module-status"><i />{isArabic ? module.status : module.status === "قيد البناء" ? "In progress" : module.status === "النواة الأولية" ? "Initial core" : "Planned"}</span>
                    <span className="module-arrow">↗</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="science-banner" id="science">
            <div className="science-symbol">∑</div>
            <div className="science-copy">
              <div className="section-kicker">{isArabic ? "مبدأ المختبر" : "LAB PRINCIPLE"}</div>
              <h2>{isArabic ? "الأرقام يجب أن تكون قابلة للتفسير والتحقق." : "Every number must be explainable and verifiable."}</h2>
              <p>{isArabic ? "لن يحل الذكاء الاصطناعي محل المعادلات. كل نتيجة ستُظهر مصدر البيانات، واكتمال المدخلات، وحدود النموذج المستخدم." : "AI will not replace equations. Each result will expose its data source, input completeness and model limitations."}</p>
            </div>
            <div className="science-tag">{isArabic ? "علم أولاً" : "SCIENCE FIRST"}</div>
          </section>

          <footer className="page-footer">
            <span>© 2026 ICELAB PRO</span>
            <span>{isArabic ? "مصمم لصانع المثلجات" : "BUILT FOR THE CRAFT OF FROZEN DESSERTS"}</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
