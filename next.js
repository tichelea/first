import React, { useEffect, useMemo, useState } from "react";

// Iluma Marketing – Single-file Presentation Site (EN + RO)
// TailwindCSS is available by default in this canvas. No external deps.
// Replace CONTACT_* placeholders with your real details.

export default function IlumaMarketingSite() {
  const [lang, setLang] = useState("en");
  useEffect(() => {
    const saved = typeof window !== "undefined" && localStorage.getItem("iluma-lang");
    if (saved) setLang(saved);
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("iluma-lang", lang);
  }, [lang]);

  const t = useMemo(() => translations[lang], [lang]);

  return (
    <div className="min-h-screen bg-[#0b0f17] text-gray-100 selection:bg-indigo-600/40 selection:text-white">
      {/* SEO / Social */}
      <HeadTags lang={lang} />

      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-[#0b0f17]/70 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-500 to-amber-400 shadow-lg shadow-fuchsia-500/20 grid place-items-center">
              <span className="sr-only">Iluma</span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M12 3a9 9 0 100 18 9 9 0 000-18Zm0 2a7 7 0 110 14A7 7 0 0112 5Zm-2 4h6a1 1 0 010 2H10a1 1 0 110-2Zm0 4h4a1 1 0 110 2h-4a1 1 0 110-2Z"/></svg>
            </div>
            <div className="leading-tight">
              <div className="text-xl font-semibold tracking-tight">ILUMA</div>
              <div className="text-xs uppercase tracking-widest text-white/60">Marketing</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-white/80">
            <a href="#services" className="hover:text-white transition">{t.nav.services}</a>
            <a href="#work" className="hover:text-white transition">{t.nav.work}</a>
            <a href="#process" className="hover:text-white transition">{t.nav.process}</a>
            <a href="#about" className="hover:text-white transition">{t.nav.about}</a>
            <a href="#contact" className="hover:text-white transition">{t.nav.contact}</a>
          </nav>
          <div className="flex items-center gap-3">
            <LangSwitch lang={lang} setLang={setLang} />
            <a href="#contact" className="hidden sm:inline-flex items-center rounded-2xl px-4 py-2 text-sm font-medium bg-white/10 hover:bg-white/15 border border-white/10 shadow-sm transition">
              {t.nav.freeConsult}
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <GradientBlur />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid lg:grid-cols-12 items-center gap-10">
            <div className="lg:col-span-7">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
                {t.hero.headline}
              </h1>
              <p className="mt-5 text-lg text-white/70 max-w-2xl">
                {t.hero.sub}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold bg-gradient-to-r from-fuchsia-500 via-violet-500 to-amber-400 text-gray-900 shadow-lg hover:opacity-95 transition">
                  {t.cta.start}
                </a>
                <a href="#services" className="inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold bg-white/10 hover:bg-white/15 border border-white/10">
                  {t.cta.seeServices}
                </a>
              </div>
              <p className="mt-4 text-sm text-white/60">{t.hero.freeNote}</p>
            </div>
            <div className="lg:col-span-5">
              <ShowcaseCard t={t} />
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Logos */}
      <section className="py-10 border-y border-white/5 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-widest text-white/50 text-center mb-6">{t.trust.title}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 opacity-70">
            {"abcdefgh".slice(0,6).split("").map((k,i)=> (
              <div key={i} className="h-12 rounded-xl bg-white/5 border border-white/5 grid place-items-center text-white/50 text-xs">
                {t.trust.placeholder}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeaderEyebrow title={t.services.title} subtitle={t.services.subtitle} />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services(t).map((s, idx) => (
              <div key={idx} className="group rounded-2xl bg-white/[0.04] border border-white/10 p-6 shadow-sm hover:shadow-lg hover:bg-white/[0.06] transition relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-28 h-28 rounded-full bg-gradient-to-tr from-fuchsia-500/20 to-amber-400/20 blur-2xl" />
                <div className="text-2xl">{s.icon}</div>
                <h3 className="mt-4 text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm text-white/70">{s.desc}</p>
                <ul className="mt-4 space-y-2 text-sm text-white/65">
                  {s.bullets.map((b,i)=> (
                    <li key={i} className="flex gap-2"><span>•</span><span>{b}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="py-20 bg-white/[0.02] border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeaderEyebrow title={t.work.title} subtitle={t.work.subtitle} />
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map((i)=> (
              <a key={i} href="#" className="group rounded-2xl overflow-hidden border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] transition">
                <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 grid place-items-center text-white/60 text-sm">{t.work.case} #{i}</div>
                <div className="p-5">
                  <div className="text-sm text-white/60">{t.work.industry}</div>
                  <div className="font-medium mt-1">{t.work.project}</div>
                </div>
              </a>
            ))}
          </div>
          <p className="text-white/60 text-sm mt-6">{t.work.note}</p>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeaderEyebrow title={t.process.title} subtitle={t.process.subtitle} />
          <ol className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.process.steps.map((s, i) => (
              <li key={i} className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <div className="absolute -top-3 -left-3 h-10 w-10 rounded-xl bg-white/10 grid place-items-center text-sm font-semibold">{i+1}</div>
                <h4 className="font-semibold">{s[0]}</h4>
                <p className="text-sm text-white/70 mt-2">{s[1]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-white/10 bg-white/[0.04]">
            <div className="aspect-[4/3] bg-gradient-to-br from-indigo-900 via-violet-900 to-amber-900" />
          </div>
          <div className="lg:col-span-6">
            <HeaderEyebrow title={t.about.title} subtitle={t.about.subtitle} align="left" />
            <ul className="mt-6 space-y-3 text-white/80">
              {t.about.points.map((p,i)=> (
                <li key={i} className="flex gap-3 items-start"><span className="mt-1 h-5 w-5 rounded-md bg-white/10 grid place-items-center">✓</span><span>{p}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white/[0.02] border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeaderEyebrow title={t.faq.title} subtitle={t.faq.subtitle} />
          <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 overflow-hidden">
            {t.faq.items.map((f,i)=> (
              <details key={i} className="group">
                <summary className="list-none cursor-pointer select-none p-5 bg-white/[0.03] hover:bg-white/[0.05] flex items-center justify-between">
                  <span className="font-medium">{f.q}</span>
                  <span className="text-white/50 group-open:rotate-45 transition">＋</span>
                </summary>
                <div className="p-5 text-white/70">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <HeaderEyebrow title={t.contact.title} subtitle={t.contact.subtitle} align="left" />
            <ul className="mt-6 space-y-4 text-white/80">
              <li>
                <span className="text-white/60 text-sm block">Email</span>
                <a href="mailto:contact@ilumamarketing.com" className="hover:underline">contact@ilumamarketing.com</a>
              </li>
              <li>
                <span className="text-white/60 text-sm block">Phone</span>
                <a href="tel:+40123456789" className="hover:underline">+40 123 456 789</a>
              </li>
              <li>
                <span className="text-white/60 text-sm block">WhatsApp</span>
                <a href="https://wa.me/40123456789" className="hover:underline">wa.me/40123456789</a>
              </li>
              <li className="text-sm text-white/70">{t.contact.freeNote}</li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <ContactForm t={t} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-white/60">© {new Date().getFullYear()} Iluma Marketing • {t.footer.rights}</div>
          <div className="text-xs text-white/50">
            {t.footer.made} <span className="text-white/70">Iluma Marketing</span>
          </div>
        </div>
      </footer>

      {/* Floating CTA */}
      <a href="#contact" className="fixed bottom-6 right-6 rounded-full px-5 py-3 text-sm font-semibold bg-gradient-to-r from-fuchsia-500 via-violet-500 to-amber-400 text-gray-900 shadow-xl hover:opacity-95 transition">
        {t.nav.freeConsult}
      </a>

      {/* Schema.org */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema(lang)) }} />
    </div>
  );
}

function LangSwitch({ lang, setLang }: { lang: "en" | "ro"; setLang: (v:any)=>void }) {
  return (
    <div className="inline-flex items-center rounded-xl border border-white/10 bg-white/10 p-1">
      {(["en","ro"] as const).map(l => (
        <button key={l} onClick={()=>setLang(l)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${lang===l? "bg-white text-gray-900" : "text-white/80 hover:bg-white/10"}`}>{l.toUpperCase()}</button>
      ))}
    </div>
  );
}

function HeaderEyebrow({ title, subtitle, align = "center" }: { title: string; subtitle: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <p className="text-xs uppercase tracking-widest text-white/50">{subtitle}</p>
      <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h2>
    </div>
  );
}

function ShowcaseCard({ t }: any) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-lg ring-1 ring-white/10">
      <div className="aspect-video rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 grid place-items-center text-white/60">
        <div className="text-center px-6">
          <div className="text-sm uppercase tracking-widest">Iluma UI</div>
          <div className="text-2xl font-medium mt-2">{t.hero.mockTitle}</div>
          <div className="text-white/60 text-sm mt-2">{t.hero.mockSub}</div>
        </div>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
        {[t.badges.lightning, t.badges.modern, t.badges.fast, t.badges.seo].map((b,i)=> (
          <li key={i} className="rounded-xl bg-white/5 border border-white/10 p-3 text-white/80">{b}</li>
        ))}
      </ul>
    </div>
  );
}

function ContactForm({ t }: any) {
  // Basic client-side form that opens default mail with prefilled subject/body
  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data = Object.fromEntries(new FormData(form) as any) as any;
    const subject = encodeURIComponent(`Free consultation request – ${data.name}`);
    const body = encodeURIComponent(`Name: ${data.name}\nCompany: ${data.company}\nEmail: ${data.email}\nPhone: ${data.phone}\n\nProject: ${data.project}`);
    window.location.href = `mailto:contact@ilumamarketing.com?subject=${subject}&body=${body}`;
  }
  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input name="name" label={t.form.name} required />
        <Input name="company" label={t.form.company} />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Input name="email" type="email" label={t.form.email} required />
        <Input name="phone" type="tel" label={t.form.phone} />
      </div>
      <Textarea name="project" label={t.form.project} rows={6} />
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <p className="text-sm text-white/70">{t.contact.freeNote}</p>
        <button type="submit" className="inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold bg-gradient-to-r from-fuchsia-500 via-violet-500 to-amber-400 text-gray-900 shadow-lg hover:opacity-95 transition">
          {t.form.submit}
        </button>
      </div>
    </form>
  );
}

function Input({ label, name, type = "text", required=false }: any) {
  return (
    <label className="block">
      <span className="block text-sm text-white/80 mb-2">{label}{required && <span className="text-amber-400">*</span>}</span>
      <input name={name} type={type} required={required} className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-violet-500/50 placeholder:text-white/40" placeholder="" />
    </label>
  );
}

function Textarea({ label, name, rows=5 }: any) {
  return (
    <label className="block">
      <span className="block text-sm text-white/80 mb-2">{label}</span>
      <textarea name={name} rows={rows} className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-violet-500/50 placeholder:text-white/40" placeholder=""/>
    </label>
  );
}

function GradientBlur() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -top-32 -right-20 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div className="absolute top-40 -left-20 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="absolute -bottom-20 right-1/3 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
    </div>
  );
}

function HeadTags({ lang }: { lang: string }) {
  const titles = {
    en: "Iluma Marketing – Web Design Studio",
    ro: "Iluma Marketing – Agenție Web Design",
  } as const;
  const desc = {
    en: "Iluma Marketing designs modern, lightning-fast websites that convert. Free consultation.",
    ro: "Iluma Marketing creează site‑uri moderne și rapide care convertesc. Consultație gratuită.",
  } as const;
  return (
    <>
      <title>{titles[lang as "en" | "ro"]}</title>
      <meta name="description" content={desc[lang as "en" | "ro"]} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:title" content={titles[lang as "en" | "ro"]} />
      <meta property="og:description" content={desc[lang as "en" | "ro"]} />
      <meta property="og:type" content="website" />
    </>
  );
}

function services(t:any){
  return [
    {
      icon: "💡", name: t.svc.web.name, desc: t.svc.web.desc,
      bullets: [t.svc.web.b1, t.svc.web.b2, t.svc.web.b3]
    },
    {
      icon: "🚀", name: t.svc.speed.name, desc: t.svc.speed.desc,
      bullets: [t.svc.speed.b1, t.svc.speed.b2, t.svc.speed.b3]
    },
    {
      icon: "📈", name: t.svc.seo.name, desc: t.svc.seo.desc,
      bullets: [t.svc.seo.b1, t.svc.seo.b2, t.svc.seo.b3]
    },
    {
      icon: "🖋️", name: t.svc.brand.name, desc: t.svc.brand.desc,
      bullets: [t.svc.brand.b1, t.svc.brand.b2, t.svc.brand.b3]
    },
    {
      icon: "🔧", name: t.svc.maint.name, desc: t.svc.maint.desc,
      bullets: [t.svc.maint.b1, t.svc.maint.b2, t.svc.maint.b3]
    },
    {
      icon: "📊", name: t.svc.analytics.name, desc: t.svc.analytics.desc,
      bullets: [t.svc.analytics.b1, t.svc.analytics.b2, t.svc.analytics.b3]
    },
  ];
}

const translations = {
  en: {
    nav: { services: "Services", work: "Work", process: "Process", about: "About", contact: "Contact", freeConsult: "Free consultation" },
    hero: {
      headline: "Illuminate your brand with a high‑converting website",
      sub: "We craft fast, elegant, and SEO‑ready websites that turn visitors into customers.",
      freeNote: "No pricing on the site — your first consultation is 100% free.",
      mockTitle: "Modern website preview",
      mockSub: "A clean, conversion‑focused layout built by Iluma.",
    },
    cta: { start: "Book free consultation", seeServices: "Explore services" },
    trust: { title: "Brands & partners", placeholder: "Your logo here" },
    services: { title: "What we do", subtitle: "Tailored for growth" },
    svc: {
      web: { name: "Web Design & Development", desc: "Custom websites with a modern, premium look.", b1: "Responsive for all devices", b2: "CMS: Webflow / WordPress", b3: "Clear messaging & UX" },
      speed: { name: "Performance", desc: "Lightning‑fast loading and Core Web Vitals.", b1: "Optimized assets & caching", b2: "Best practices & audits", b3: "Global CDN" },
      seo: { name: "SEO & Content", desc: "Technical SEO and content foundations.", b1: "Semantic HTML & metadata", b2: "Keyword strategy", b3: "Blog setup" },
      brand: { name: "Brand & Identity", desc: "Logos, color systems, and style guides.", b1: "Logo exploration", b2: "Design system", b3: "Brand voice" },
      maint: { name: "Care & Maintenance", desc: "We keep your site safe and fresh.", b1: "Security & updates", b2: "Backups & uptime", b3: "Small changes included" },
      analytics: { name: "Analytics", desc: "Measure what matters.", b1: "GA4 setup", b2: "Event tracking", b3: "Monthly insights" },
    },
    work: { title: "Selected work", subtitle: "A glimpse into our builds", case: "Case study", industry: "Industry", project: "Project title", note: "Want to see relevant examples for your niche? Ask during the free call." },
    process: { title: "Our process", subtitle: "From idea to launch", steps: [
      ["Discovery", "Understand goals, users, and brand."],
      ["Structure", "Sitemap, wireframes, content plan."],
      ["Design", "Visual directions, UI components."],
      ["Build & Launch", "Development, QA, analytics, handoff."],
    ] },
    about: { title: "About Iluma", subtitle: "Design that feels effortless", points: [
      "Senior‑level design and development",
      "Clear timelines and transparent communication",
      "Focused on conversions and real business outcomes",
      "Flexible tech: Webflow, WordPress, custom stacks",
    ] },
    faq: { title: "FAQ", subtitle: "Good to know", items: [
      { q: "How much does a website cost?", a: "It depends on scope. We'll discuss your goals on a free consultation and share a tailored proposal." },
      { q: "Do you offer ongoing support?", a: "Yes. We can maintain, update, and continuously optimize your site." },
      { q: "How long does it take?", a: "Most projects are 3–6 weeks depending on complexity." },
    ] },
    contact: { title: "Get in touch", subtitle: "Tell us about your project", freeNote: "Consultation is free — no pressure, no obligation." },
    form: { name: "Your name", company: "Company", email: "Email", phone: "Phone", project: "Project details / goals", submit: "Send request" },
    badges: { lightning: "Lightning‑fast", modern: "Modern UI", fast: "Core Web Vitals", seo: "SEO‑ready" },
    footer: { rights: "All rights reserved.", made: "Designed & built by" },
  },
  ro: {
    nav: { services: "Servicii", work: "Proiecte", process: "Proces", about: "Despre", contact: "Contact", freeConsult: "Consultație gratuită" },
    hero: {
      headline: "Iluminăm brandul tău cu un site care convertește",
      sub: "Realizăm site‑uri rapide, elegante și pregătite pentru SEO care transformă vizitatorii în clienți.",
      freeNote: "Nu afișăm prețuri — prima consultație este 100% gratuită.",
      mockTitle: "Previzualizare site modern",
      mockSub: "Un layout curat, orientat spre conversii, creat de Iluma.",
    },
    cta: { start: "Programează consultația gratuită", seeServices: "Vezi serviciile" },
    trust: { title: "Branduri & parteneri", placeholder: "Logo aici" },
    services: { title: "Ce facem", subtitle: "Gândit pentru creștere" },
    svc: {
      web: { name: "Web Design & Development", desc: "Site‑uri personalizate cu un aspect premium și modern.", b1: "Responsive pe orice dispozitiv", b2: "CMS: Webflow / WordPress", b3: "Mesaj clar & UX" },
      speed: { name: "Performanță", desc: "Încărcare ultra‑rapidă și Core Web Vitals.", b1: "Optimizare resurse & caching", b2: "Best practices & audit", b3: "CDN global" },
      seo: { name: "SEO & Conținut", desc: "Baze solide pentru SEO tehnic și conținut.", b1: "HTML semantic & meta", b2: "Strategie cuvinte‑cheie", b3: "Blog configurat" },
      brand: { name: "Brand & Identitate", desc: "Logo‑uri, palete de culori și ghid de stil.", b1: "Explorare logo", b2: "Design system", b3: "Ton de brand" },
      maint: { name: "Mentenanță", desc: "Păstrăm site‑ul sigur și actualizat.", b1: "Securitate & update‑uri", b2: "Backup & uptime", b3: "Modificări minore incluse" },
      analytics: { name: "Analitice", desc: "Măsurăm ce contează.", b1: "Setare GA4", b2: "Evenimente & conversii", b3: "Rapoarte lunare" },
    },
    work: { title: "Proiecte selectate", subtitle: "O privire peste lucrările noastre", case: "Studium de caz", industry: "Industrie", project: "Titlu proiect", note: "Vrei exemple relevante pentru nișa ta? Întreabă în cadrul apelului gratuit.", },
    process: { title: "Procesul nostru", subtitle: "De la idee la lansare", steps: [
      ["Descoperire", "Înțelegem obiectivele, publicul și brandul."],
      ["Structură", "Sitemap, wireframe‑uri, plan de conținut."],
      ["Design", "Direcții vizuale, componente UI."],
      ["Dezvoltare & Lansare", "Implementare, QA, analitice, handover."],
    ] },
    about: { title: "Despre Iluma", subtitle: "Design fără efort pentru utilizator", points: [
      "Experiență senior în design și development",
      "Termene clare și comunicare transparentă",
      "Focus pe conversii și rezultate reale",
      "Tehnologie flexibilă: Webflow, WordPress, custom",
    ] },
    faq: { title: "Întrebări frecvente", subtitle: "Informații utile", items: [
      { q: "Cât costă un site?", a: "Depinde de amploare. Discutăm obiectivele în consultația gratuită și îți trimitem o ofertă personalizată." },
      { q: "Oferiți suport continuu?", a: "Da. Ne ocupăm de mentenanță, update‑uri și optimizări constante." },
      { q: "În cât timp livrați?", a: "Majoritatea proiectelor durează 3–6 săptămâni, în funcție de complexitate." },
    ] },
    contact: { title: "Contact", subtitle: "Spune‑ne despre proiectul tău", freeNote: "Consultația este gratuită — fără obligații." },
    form: { name: "Nume", company: "Companie", email: "Email", phone: "Telefon", project: "Detalii / obiective proiect", submit: "Trimite cererea" },
    badges: { lightning: "Ultra‑rapid", modern: "UI modern", fast: "Core Web Vitals", seo: "SEO‑ready" },
    footer: { rights: "Toate drepturile rezervate.", made: "Creat de" },
  }
} as const;

function orgSchema(lang: string){
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Iluma Marketing",
    url: "https://example.com",
    logo: "https://example.com/logo.png",
    email: "contact@ilumamarketing.com",
    telephone: "+40 123 456 789",
    sameAs: ["https://www.facebook.com/", "https://www.instagram.com/", "https://www.linkedin.com/"],
    address: { "@type": "PostalAddress", addressCountry: "RO" },
    description: lang === "ro" ? "Agenție de web design și marketing digital." : "Web design and digital marketing studio.",
  };
}
