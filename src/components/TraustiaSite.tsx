"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  siteConfig,
  siteCopy,
  type Locale,
  type InquiryId,
  type SiteCopy,
} from "../config/siteData";

type ServiceSelection = InquiryId | "not-sure" | "";

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg className="brand-disc" viewBox="0 0 256 256" focusable="false">
        <g className="brand-disc-ring brand-disc-ring-outer" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="butt" strokeLinejoin="round">
          <path d="M26 112A103 103 0 0 1 196 49" />
          <path d="M216 68A103 103 0 0 1 230 112" />
          <path d="M230 136A103 103 0 0 1 140 231" />
          <path d="M116 231A103 103 0 0 1 26 136" />
        </g>
        <g className="brand-disc-ring brand-disc-ring-inner" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="butt" strokeLinejoin="round">
          <path d="M55 102A78 78 0 0 1 186 70" />
          <path d="M201 91A78 78 0 0 1 140 207" />
          <path d="M116 207A78 78 0 0 1 55 126" />
        </g>
        <g className="brand-disc-owl" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="square" strokeLinejoin="round">
          <path d="M62 101h37c11 0 19 8 19 19v28l10 11" />
          <path d="M194 101h-37c-11 0-19 8-19 19v28l-10 11" />
        </g>
        <g className="brand-disc-eyes" fill="currentColor">
          <path d="M75 141c10-10 26-10 36 2-13 7-27 6-36-2Z" />
          <path d="M181 141c-10-10-26-10-36 2 13 7 27 6 36-2Z" />
        </g>
        <g className="brand-disc-node-orbit">
          <circle className="brand-disc-node" cx="205" cy="57" r="9" />
        </g>
      </svg>
    </span>
  );
}

function LanguageSwitch({ locale, copy, onChange }: { locale: Locale; copy: SiteCopy; onChange: (locale: Locale) => void }) {
  return (
    <div className="language-switch" role="group" aria-label={copy.language.ariaLabel}>
      <button
        type="button"
        className={locale === "en" ? "is-active" : ""}
        aria-label={copy.language.english}
        aria-pressed={locale === "en"}
        onClick={() => onChange("en")}
      >
        EN
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        className={locale === "zh-TW" ? "is-active" : ""}
        aria-label={copy.language.traditionalChinese}
        aria-pressed={locale === "zh-TW"}
        onClick={() => onChange("zh-TW")}
      >
        繁中
      </button>
    </div>
  );
}

function Header({ locale, copy, onLocaleChange }: { locale: Locale; copy: SiteCopy; onLocaleChange: (locale: Locale) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-shell">
        <a className="wordmark" href="#top" onClick={() => setMenuOpen(false)} aria-label={copy.accessibility.home}>
          <BrandMark />
          <span>TRAUSTIA</span>
        </a>
        <div className="header-controls">
          <nav id="primary-navigation" className={`primary-nav ${menuOpen ? "is-open" : ""}`} aria-label={copy.accessibility.primaryNavigation}>
            {copy.navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
            <a className="button button-small" href="#contact" onClick={() => setMenuOpen(false)}>{copy.headerCta}</a>
          </nav>
          <LanguageSwitch locale={locale} copy={copy} onChange={onLocaleChange} />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{copy.accessibility.menu}</span>
            <i />
            <i />
          </button>
        </div>
      </div>
    </header>
  );
}

function ScrollBrandRail() {
  const railRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const rail = railRef.current;
      if (!rail) return;

      const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / scrollable, 0), 1);
      const travel = Math.max(rail.clientHeight - 48, 0);
      rail.style.setProperty("--rail-y", `${Math.round(progress * travel)}px`);
      frame = 0;
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <aside className="scroll-brand-rail" ref={railRef} aria-hidden="true">
      <span className="scroll-brand-traveler"><BrandMark /></span>
    </aside>
  );
}

function SiteBackground() {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const background = backgroundRef.current;
      if (!background) return;
      const progress = Math.min(Math.max(window.scrollY / (window.innerHeight * 1.4), 0), 1);
      background.style.setProperty("--background-y", `${Math.round(progress * 76)}px`);
      background.style.setProperty("--background-scale", `${(1.07 - progress * .025).toFixed(3)}`);
      frame = 0;
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="site-background" ref={backgroundRef} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="traustia-evidence-system.webp" alt="" />
    </div>
  );
}

function Particles() {
  return (
    <div className="particle-field" aria-hidden="true">
      {Array.from({ length: 14 }, (_, index) => (
        <span key={index} className={`particle particle-v${index % 7}`} />
      ))}
      <span className="glow-orb glow-orb-a" />
      <span className="glow-orb glow-orb-b" />
    </div>
  );
}

function SectionHead({ id, kicker, title }: { id: string; kicker: string; title: string }) {
  return (
    <div className="sec-head">
      <p className="section-label">{kicker}</p>
      <div className="sec-title-row">
        <h2 id={id}>{title}</h2>
        <i className="sec-line" aria-hidden="true" />
      </div>
    </div>
  );
}

function Hero({ copy }: { copy: SiteCopy }) {
  const { hero, servicesSection, assurance, optimization } = copy;
  const areas = [
    { href: "#services", title: servicesSection.title },
    { href: "#enterprise-ai", title: assurance.title },
    { href: "#optimization", title: optimization.title },
  ];

  return (
    <section className="hero" id="top">
      <div className="container hero-stage">
        <div className="hero-story">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1>{hero.headline[0]}<em>{hero.headline[1]}</em></h1>
          <p className="hero-opening">{hero.opening}</p>
          <div className="hero-actions">
            <a className="button button-filled" href="#contact">{hero.primaryCta} <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#why">{hero.secondaryCta} <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-art" src="traustia-evidence-security-engine.webp" alt="" fetchPriority="high" />
      </div>
      <nav className="container areas" aria-label={hero.areasLabel} id="who">
        {areas.map((area, index) => (
          <a key={area.href} href={area.href}>
            <span className="area-number" aria-hidden="true">0{index + 1}</span>
            <span className="area-title">{area.title}</span>
            <span className="area-description">{hero.areas[index]}</span>
            <span className="area-arrow" aria-hidden="true">↓</span>
          </a>
        ))}
      </nav>
    </section>
  );
}

function Purpose({ copy }: { copy: SiteCopy }) {
  const { purpose } = copy;
  return (
    <section id="why" className="purpose" aria-labelledby="mission-title">
      <div className="container purpose-grid">
        <div>
          <h2 id="mission-title" className="section-label">{purpose.missionLabel}</h2>
          <p>{purpose.mission}</p>
        </div>
        <div>
          <h2 className="section-label">{purpose.visionLabel}</h2>
          <p>{purpose.vision}</p>
        </div>
      </div>
    </section>
  );
}

function Services({ copy, onSelect }: { copy: SiteCopy; onSelect: (id: InquiryId) => void }) {
  return (
    <section className="section services-block" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHead id="services-title" kicker={copy.servicesSection.kicker} title={copy.servicesSection.title} />
        <p className="sec-lead">{copy.servicesSection.lead}</p>
        <div className="services-grid">
          {copy.services.map((service) => (
            <a className="service-panel" key={service.id} href="#contact" onClick={() => onSelect(service.id)}>
              <p className="service-meta"><span>{service.number}</span>{service.timing}</p>
              <h3>{service.title}</h3>
              <p className="service-story">{service.story}</p>
              <p className="service-receive"><span>{copy.servicesSection.receive}</span>{service.deliverable}</p>
              <p className="service-cta">{copy.servicesSection.request} <span aria-hidden="true">→</span></p>
            </a>
          ))}
        </div>
        <p className="services-note">{copy.servicesSection.note}</p>
      </div>
    </section>
  );
}

function AuthorizationExample({ assurance }: { assurance: SiteCopy["assurance"] }) {
  const [choice, setChoice] = useState(0);
  const scenario = assurance.cases[choice];
  return (
    <aside className="case-study" aria-labelledby="case-question">
      <p className="section-label">{assurance.example}</p>
      <h3 id="case-question">{assurance.question}</h3>
      <p id="case-prompt">{assurance.scenarioPrompt}</p>
      <div className="case-choices" role="group" aria-labelledby="case-prompt">
        {assurance.cases.map((item, index) => (
          <button type="button" key={index} aria-pressed={choice === index} onClick={() => setChoice(index)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="case-result" role="status" aria-atomic="true">
        <strong>{scenario.action}</strong>
        <p>{scenario.reason}</p>
      </div>
    </aside>
  );
}

function Assurance({ copy, onSelect }: { copy: SiteCopy; onSelect: (id: InquiryId) => void }) {
  const { assurance } = copy;
  return (
    <section className="section assurance" id="enterprise-ai" aria-labelledby="assurance-title">
      <div className="container">
        <SectionHead id="assurance-title" kicker={assurance.kicker} title={assurance.title} />
        <p className="sec-lead">{assurance.lead}</p>
        <div className="assurance-grid">
          <div className="review-list">
            {assurance.reviews.map((review) => (
              <div key={review.title}>
                <h3>{review.title}</h3>
                <p>{review.body}</p>
              </div>
            ))}
          </div>
          <AuthorizationExample assurance={assurance} />
        </div>
        <div className="pilot">
          <div>
            <h3>{assurance.inquiry}</h3>
            <p>{assurance.pilot} {assurance.deliverable}</p>
          </div>
          <a className="button button-filled" href="#contact" onClick={() => onSelect("ai-assessment")}>
            {assurance.cta} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Optimization({ copy, onSelect }: { copy: SiteCopy; onSelect: (id: InquiryId) => void }) {
  const { optimization } = copy;
  return (
    <section className="section optimization" id="optimization" aria-labelledby="optimization-title">
      <div className="container">
        <SectionHead id="optimization-title" kicker={optimization.kicker} title={optimization.title} />
        <p className="sec-lead">{optimization.lead}</p>
        <div className="research-grid">
          {optimization.topics.map((topic) => (
            <div key={topic.title}>
              <h3>{topic.title}</h3>
              <p>{topic.body}</p>
            </div>
          ))}
        </div>
        <a className="text-link" href="#contact" onClick={() => onSelect("optimization")}>
          {optimization.cta} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

function EvidenceSignals({ copy }: { copy: SiteCopy }) {
  const briefs = [
    ...copy.signals.briefs,
    {
      id: "cmc-comparability",
      featuredLabel: copy.signals.featuredLabel,
      articleTitle: copy.signals.articleTitle,
      articleDek: copy.signals.articleDek,
      articleMeta: copy.signals.articleMeta,
      paragraphs: copy.signals.paragraphs,
      pullQuote: copy.signals.pullQuote,
      decisionBody: copy.signals.decisionBody,
      sources: copy.signals.sources,
      editorialNote: copy.signals.editorialNote,
    },
  ];

  return (
    <section className="section evidence-signals" id="signals" aria-labelledby="signals-title">
      <div className="container">
        <SectionHead id="signals-title" kicker={copy.signals.kicker} title={copy.signals.title} />
        <p className="sec-lead">{copy.signals.lead}</p>
        <div className="signal-list">
          {briefs.map((brief) => (
            <article className="signal-feature" key={brief.id}>
              <header className="signal-header">
                <p className="signal-label">{brief.featuredLabel}</p>
                <h3>{brief.articleTitle}</h3>
                <p className="signal-dek">{brief.articleDek}</p>
                <p className="signal-meta">{brief.articleMeta}</p>
              </header>
              <details className="signal-details">
                <summary>
                  <span className="signal-open-label">{copy.signals.openLabel}</span>
                  <span className="signal-close-label">{copy.signals.closeLabel}</span>
                  <i aria-hidden="true">↓</i>
                </summary>
                <div className="signal-article-body">
                  {brief.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  <blockquote>{brief.pullQuote}</blockquote>
                  <aside className="signal-decision">
                    <span>{copy.signals.decisionLabel}</span>
                    <p>{brief.decisionBody}</p>
                  </aside>
                  <div className="signal-sources">
                    <p>{copy.signals.sourcesLabel}</p>
                    <ul>
                      {brief.sources.map((source) => (
                        <li key={source.href}>
                          <a href={source.href} target="_blank" rel="noreferrer">{source.label} <span aria-hidden="true">↗</span></a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
              <p className="signal-editorial-note">{brief.editorialNote}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EngagementModels({ copy }: { copy: SiteCopy }) {
  return (
    <section className="section engagements" id="independence" aria-labelledby="engagement-title">
      <div className="container">
        <SectionHead id="engagement-title" kicker={copy.independence.kicker} title={copy.independence.title} />
        <p className="sec-lead">{copy.independence.lead}</p>
        <div className="engagement-grid">
          {copy.engagementModels.map((model) => (
            <article className="engagement-model" key={model.label}>
              <p>{model.label}</p>
              <h3>{model.title}</h3>
              <strong>{model.role}</strong>
              <ul>{model.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="engagement-status">
                <span>{model.workspace}</span>
                <strong>{model.independence}</strong>
              </div>
            </article>
          ))}
        </div>
        <p className="firewall-note"><span>{copy.independence.firewallLabel}</span>{copy.independence.firewallNote}</p>
      </div>
    </section>
  );
}

function Contact({ copy, selectedService, onServiceChange }: { copy: SiteCopy; selectedService: ServiceSelection; onServiceChange: (value: ServiceSelection) => void }) {
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  const topics: { id: InquiryId; title: string }[] = [
    ...copy.services,
    { id: "ai-assessment", title: copy.assurance.inquiry },
    { id: "optimization", title: copy.optimization.inquiry },
  ];

  const composeInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (String(form.get("website") ?? "").trim()) return;

    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const organization = String(form.get("organization") ?? "").trim();
    const serviceId = String(form.get("service") ?? "").trim() as ServiceSelection;
    const message = String(form.get("message") ?? "").trim();
    if (!name || !email || !serviceId || !message) return;

    const service = serviceId === "not-sure"
      ? copy.contact.notSure
      : topics.find((item) => item.id === serviceId)?.title ?? serviceId;
    const subject = encodeURIComponent(`${copy.contact.subjectPrefix} — ${service}`);
    const body = encodeURIComponent([
      `${copy.contact.emailLabels.name}: ${name}`,
      `${copy.contact.emailLabels.email}: ${email}`,
      `${copy.contact.emailLabels.organization}: ${organization || copy.contact.emailLabels.notProvided}`,
      `${copy.contact.emailLabels.service}: ${service}`,
      "",
      message,
    ].join("\n"));
    setStatus("ready");
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-heading">
          <SectionHead id="contact-title" kicker={copy.contact.kicker} title={copy.contact.title} />
          <p>{copy.contact.body}</p>
          <a className="text-link" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
        </div>
        <form className="contact-form" onChange={() => setStatus("idle")} onSubmit={composeInquiry}>
          <label>
            <span>{copy.contact.service}</span>
            <select name="service" required value={selectedService} onChange={(event) => onServiceChange(event.target.value as ServiceSelection)}>
              <option value="" disabled>{copy.contact.selectReview}</option>
              {topics.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}
              <option value="not-sure">{copy.contact.notSure}</option>
            </select>
          </label>
          <div className="field-pair">
            <label><span>{copy.contact.name}</span><input name="name" autoComplete="name" required /></label>
            <label><span>{copy.contact.workEmail}</span><input name="email" type="email" autoComplete="email" required /></label>
          </div>
          <label><span>{copy.contact.organization}</span><input name="organization" autoComplete="organization" /></label>
          <label>
            <span>{copy.contact.decisionQuestion}</span>
            <textarea name="message" rows={5} maxLength={2000} required placeholder={copy.contact.placeholder} />
          </label>
          <label className="honeypot" aria-hidden="true">{copy.contact.honeypot}<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <div className="form-footer">
            <small>{copy.contact.disclaimer}</small>
            <button className="button button-filled" type="submit">{copy.contact.button} <span aria-hidden="true">↗</span></button>
          </div>
          {status === "ready" ? <p className="form-status" role="status">{copy.contact.status}</p> : null}
        </form>
      </div>
    </section>
  );
}

function Footer({ copy }: { copy: SiteCopy }) {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div>
          <a className="wordmark" href="#top" aria-label={copy.accessibility.home}><BrandMark /><span>TRAUSTIA</span></a>
          <p>{copy.footer.tagline}</p>
          <a className="footer-profile" href={siteConfig.personalProfileUrl}>
            <span className="footer-profile-name">Iris Yang <span aria-hidden="true">↗</span></span>
            <span className="footer-profile-role">{copy.footer.founderRole}</span>
            <span className="footer-profile-label">{copy.footer.personalProfileLabel}</span>
          </a>
        </div>
        <nav aria-label={copy.accessibility.footerNavigation}>
          {copy.navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          <a href="#why">{copy.purpose.missionLabel}</a>
          <a href="#contact">{copy.headerCta}</a>
          <a href="/iris/">{copy.footer.profileLabel}</a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>{copy.footer.copyright}</span>
        <span>{copy.footer.disclaimer}</span>
      </div>
    </footer>
  );
}

export function TraustiaSite() {
  const [locale, setLocale] = useState<Locale>("en");
  const [localeReady, setLocaleReady] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceSelection>("");
  const copy = siteCopy[locale];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryLocale = params.get("lang");
    const savedLocale = window.localStorage.getItem("traustia-locale");
    const browserLocale = window.navigator.language.toLowerCase().startsWith("zh") ? "zh-TW" : "en";
    const nextLocale: Locale = queryLocale === "zh-TW" || queryLocale === "zh"
      ? "zh-TW"
      : queryLocale === "en"
        ? "en"
        : savedLocale === "zh-TW" || savedLocale === "en"
          ? savedLocale
          : browserLocale;

    const frame = window.requestAnimationFrame(() => {
      setLocale(nextLocale);
      setLocaleReady(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!localeReady) return;

    document.documentElement.lang = locale === "zh-TW" ? "zh-Hant-TW" : "en";
    document.documentElement.dataset.locale = locale;
    document.title = copy.metadata.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", copy.metadata.description);

    window.localStorage.setItem("traustia-locale", locale);
    const url = new URL(window.location.href);
    if (locale === "zh-TW") url.searchParams.set("lang", "zh-TW");
    else url.searchParams.delete("lang");
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }, [copy, locale, localeReady]);

  useEffect(() => {
    if (!localeReady || !window.location.hash) return;
    // Resolve shared links after the localized content has determined the page height.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, [localeReady]);

  return (
    <>
      <SiteBackground />
      <Particles />
      <a className="skip-link" href="#main-content">{copy.accessibility.skipToMain}</a>
      <Header locale={locale} copy={copy} onLocaleChange={setLocale} />
      <ScrollBrandRail />
      <main id="main-content">
        <Hero copy={copy} />
        <Purpose copy={copy} />
        <Services copy={copy} onSelect={setSelectedService} />
        <Assurance copy={copy} onSelect={setSelectedService} />
        <Optimization copy={copy} onSelect={setSelectedService} />
        <EvidenceSignals copy={copy} />
        <EngagementModels copy={copy} />
        <Contact copy={copy} selectedService={selectedService} onServiceChange={setSelectedService} />
      </main>
      <Footer copy={copy} />
    </>
  );
}
