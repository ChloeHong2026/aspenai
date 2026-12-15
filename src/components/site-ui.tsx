import type { ReactNode } from "react";
import Link from "next/link";
import { enquiryHref, navigation, solutionPaths, type Path, type SolutionId } from "@/content/site";
import { htmlLang, localePath, type Dictionary, type Locale } from "@/i18n";

export type Localized = { locale: Locale; t: Dictionary };

export function BookLink({ locale, t, solution }: Localized & { solution?: SolutionId }) {
  return <Link className="button button--gold" href={enquiryHref(locale, solution)}>{t.shared.book}</Link>;
}

function Brand({ locale, t }: Localized) {
  return (
    <Link className="wordmark" href={localePath(locale, "/")}>
      <span className="wordmark__peaks" aria-hidden="true"><i /><i /></span>
      <span>{t.shared.brand}</span>
    </Link>
  );
}

const languageOptions = [
  { locale: "en", label: "EN", name: "English" },
  { locale: "zh", label: "中文", name: "简体中文" },
] as const;

function LanguageSwitcher({ locale, t, path }: Localized & { path: Path }) {
  return (
    <div className="language-switcher" role="group" aria-label={t.shared.languageLabel}>
      {languageOptions.map(option => (
        <Link
          key={option.locale}
          className="language-link"
          href={localePath(option.locale, path)}
          hrefLang={htmlLang[option.locale]}
          lang={htmlLang[option.locale]}
          aria-label={option.name}
          aria-current={locale === option.locale ? "page" : undefined}
        >
          {option.label}
        </Link>
      ))}
    </div>
  );
}

export function SiteHeader({ locale, t, path }: Localized & { path: Path }) {
  const items = Object.entries(navigation).map(([key, href]) => {
    const active = href === "/" ? path === href : path.startsWith(href);
    return (
      <Link key={key} href={localePath(locale, href)} aria-current={active ? "page" : undefined}>
        {t.shared.nav[key as keyof Dictionary["shared"]["nav"]]}
      </Link>
    );
  });
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">{t.shared.skip}</a>
      <div className="wrap header-layout">
        <Brand locale={locale} t={t} />
        <nav className="desktop-nav" aria-label={t.shared.navLabel}>{items}</nav>
        <div className="header-tools">
          <LanguageSwitcher locale={locale} t={t} path={path} />
          <BookLink locale={locale} t={t} />
          <details className="mobile-menu">
            <summary aria-label={t.shared.menu}><span className="menu-mark" aria-hidden="true" /></summary>
            <div className="mobile-panel">
              <nav aria-label={t.shared.navLabel}>{items}</nav>
              <BookLink locale={locale} t={t} />
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ locale, t }: Localized) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-layout">
        <div className="footer-brand">
          <Brand locale={locale} t={t} />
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

export function WorkflowFigure({ label, steps }: { label: string; steps: string[] }) {
  return (
    <figure className="workflow">
      <figcaption>{label}</figcaption>
      <ol>
        {steps.map((step, i) => <li key={step}><span aria-hidden="true">{i + 1}</span>{step}</li>)}
      </ol>
    </figure>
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

export function Closing({ locale, t, title, body, note, solution, children }: Localized & {
  title?: string; body?: string; note?: string; solution?: SolutionId; children?: ReactNode;
}) {
  return (
    <section className="closing">
      <div className="wrap closing-layout">
        <div>
          <h2>{title ?? t.shared.closing.title}</h2>
          <p>{body ?? t.shared.closing.body}</p>
          {note && <p className="closing-note">{note}</p>}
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

const solutionIcons = [
  "M3 9v4h4l11 4V5L7 9H3z M7 13l2 6h3l-2-5 M21 9v4",
  "M21 5H3v12h4v4l5-4h9V5z M7 9h10 M7 13h6",
  "M8 4H5v17h14V4h-3 M9 3h6v4H9z M9 12h6 M9 16h6",
  "M6 3h8l4 4v14H6z M14 3v5h4 M9 14l2 2 4-4",
  "M4 4v16h16 M8 16v-4 M12 16V8 M16 16v-6 M20 16V5",
  "M12 7c-2-2-6-3-9-2v13c3-1 7 0 9 2 2-2 6-3 9-2V5c-3-1-7 0-9 2z M12 7v13",
] as const;

export function SolutionCards({ locale, t, useCases }: Localized & {
  useCases?: Dictionary["home"]["useCases"]["cards"];
}) {
  return (
    <div className="solution-grid">
      {t.products.map((product, i) => {
        const useCase = useCases?.[i];
        return (
          <article className="solution-card" key={solutionPaths[i]}>
            <div className="solution-card__meta">
              {useCase ? (
                <svg className="solution-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={solutionIcons[i]} />
                </svg>
              ) : <Mark index={i} />}
              <span className="solution-status">{product.status}</span>
            </div>
            <h3><Link className="solution-link" href={localePath(locale, solutionPaths[i])}>{useCase?.title ?? product.title}</Link></h3>
            <p>{useCase?.body ?? product.description}</p>
            <span className="text-link" aria-hidden="true">{t.shared.learn}</span>
          </article>
        );
      })}
    </div>
  );
}
