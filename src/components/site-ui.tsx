import type { ReactNode } from "react";
import Link from "next/link";
import { enquiryHref, navigation, solutionPaths, type Path, type SolutionId } from "@/content/site";
import { htmlLang, localePath, otherLocale, type Dictionary, type Locale } from "@/i18n";

export type Localized = { locale: Locale; t: Dictionary };

export function BookLink({ locale, t, solution }: Localized & { solution?: SolutionId }) {
  return <Link className="button button--gold" href={enquiryHref(locale, solution)}>{t.shared.book}</Link>;
}

export function Brand({ locale }: { locale: Locale }) {
  return (
    <Link className="wordmark" href={localePath(locale, "/")}>
      <span className="wordmark__peaks" aria-hidden="true"><i /><i /></span>
      <span>ASPEN AI</span>
    </Link>
  );
}

export function SiteHeader({ locale, t, path }: Localized & { path: Path }) {
  const alternate = otherLocale(locale);
  const items = Object.entries(navigation).map(([key, href]) => {
    const active = href === "/" ? path === href : path.startsWith(href);
    return (
      <Link key={key} href={localePath(locale, href)} aria-current={active ? "page" : undefined}>
        {t.shared.nav[key as keyof Dictionary["shared"]["nav"]]}
      </Link>
    );
  });
  const language = (
    <Link className="language-link" href={localePath(alternate, path)} hrefLang={htmlLang[alternate]} aria-label={t.shared.languageLabel}>
      <span lang={htmlLang[alternate]}>{t.shared.language}</span>
    </Link>
  );

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">{t.shared.skip}</a>
      <div className="wrap header-layout">
        <Brand locale={locale} />
        <nav className="desktop-nav" aria-label={t.shared.navLabel}>{items}</nav>
        <div className="desktop-tools">
          {language}
          <BookLink locale={locale} t={t} />
        </div>
        <details className="mobile-menu">
          <summary>{t.shared.menu}<span className="menu-mark" aria-hidden="true" /></summary>
          <div className="mobile-panel">
            <nav aria-label={t.shared.navLabel}>{items}</nav>
            {language}
            <BookLink locale={locale} t={t} />
          </div>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter({ locale, t }: Localized) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-layout">
        <div className="footer-brand">
          <Brand locale={locale} />
          <p>{t.shared.tagline}</p>
        </div>
        <nav aria-label={t.shared.navLabel}>
          {Object.entries(navigation).map(([key, href]) => (
            <Link key={key} href={localePath(locale, href)}>
              {t.shared.nav[key as keyof Dictionary["shared"]["nav"]]}
            </Link>
          ))}
        </nav>
        <span className="preview-label">{t.shared.staging}</span>
      </div>
    </footer>
  );
}

export function SectionIntro({ title, body, label }: { title: string; body?: string; label?: string }) {
  return (
    <div className="section-intro">
      {label && <p className="eyebrow">{label}</p>}
      <h2>{title}</h2>
      {body && <p className="section-copy">{body}</p>}
    </div>
  );
}

export function PageHero({ title, body, label, children }: { title: string; body: string; label?: string; children?: ReactNode }) {
  return (
    <header className="page-hero">
      <div className="wrap">
        {label && <p className="eyebrow">{label}</p>}
        <h1>{title}</h1>
        <p className="hero-copy">{body}</p>
        {children && <div className="actions">{children}</div>}
      </div>
    </header>
  );
}

export function Closing({ locale, t, title, body, solution, children }: Localized & {
  title?: string; body?: string; solution?: SolutionId; children?: ReactNode;
}) {
  return (
    <section className="closing">
      <div className="wrap closing-layout">
        <div>
          <h2>{title ?? t.home.final.title}</h2>
          <p>{body ?? t.home.final.body}</p>
        </div>
        <div className="actions">
          {solution ? (
            <Link className="button button--gold" href={enquiryHref(locale, solution)}>{t.productLabels.cta}</Link>
          ) : <BookLink locale={locale} t={t} />}
          {children}
        </div>
      </div>
    </section>
  );
}

const marks = ["◇", "⊞", "▤", "⌘", "▧", "◫"];

export function Mark({ index }: { index: number }) {
  return <span className="card-mark" aria-hidden="true">{marks[index % marks.length]}</span>;
}

export function InfoGrid({ items, columns = 3 }: {
  items: Array<{ title: string; body: string }>; columns?: 3 | 4;
}) {
  return (
    <div className={`info-grid info-grid--${columns}`}>
      {items.map((item, i) => (
        <article className="info-card" key={item.title}>
          <Mark index={i} />
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </article>
      ))}
    </div>
  );
}

export function SolutionCards({ locale, t }: Localized) {
  return (
    <div className="solution-grid">
      {t.products.map((product, i) => (
        <article className="solution-card" key={solutionPaths[i]}>
          <div className="solution-card__meta">
            <Mark index={i} />
            <span className="solution-status">{product.status}</span>
          </div>
          <h3><Link className="solution-link" href={localePath(locale, solutionPaths[i])}>{product.title}</Link></h3>
          <p>{product.description}</p>
          <span className="text-link" aria-hidden="true">{t.shared.learn}</span>
        </article>
      ))}
    </div>
  );
}
