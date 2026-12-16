import Image from "next/image";
import Link from "next/link";
import { casePath, customerEngagementPath, heroImage, navigation, onboardingCasePath, pricingSections, serviceIds } from "@/content/site";
import { localePath } from "@/i18n";
import { asset } from "@/lib/asset";
import { ManagedPlanCards, OwnershipSection, ServicePrice, servicePriceLink } from "./pricing-page";
import { ConsultationLink, SectionIntro, SolutionCards, type Localized } from "./site-ui";

export function HomePage({ locale, t }: Localized) {
  const h = t.home;
  const pricing = t.pricingPage;
  const servicesPage = localePath(locale, navigation.services);
  const cases = [
    { href: localePath(locale, onboardingCasePath), action: h.cases.read },
    { href: localePath(locale, casePath), action: h.cases.read, note: t.caseStudy.disclosure },
    { href: `${localePath(locale, customerEngagementPath)}#customer-engagement-workflow-title`, action: h.cases.explore, status: t.customerEngagement.feature.status },
  ];

  return (
    <>
      <section className="home-hero">
        <div className="home-hero__art">
          <Image src={asset(heroImage)} alt="" fill preload sizes="(max-width: 700px) 100vw, 66vw" />
        </div>
        <div className="wrap home-hero__layout">
          <div className="home-hero__content">
            <p className="eyebrow">{h.hero.location}</p>
            <p className="home-hero__positioning">{h.hero.positioning}</p>
            <h1>{h.hero.title}</h1>
            <p className="hero-copy">{h.hero.body}</p>
            <p className="hero-copy home-hero__support">{h.hero.support}</p>
            <div className="actions">
              <ConsultationLink locale={locale} t={t} />
              <a className="button button--outline" href="#ai-solutions">{h.hero.secondary}</a>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="band band--compact">
        <div className="wrap">
          <SectionIntro title={h.services.title} label={h.services.label} body={h.services.body} />
          <div className="info-grid info-grid--3 home-card-grid">
            {t.services.map((service, i) => (
              <article className="info-card home-offer" key={serviceIds[i]}>
                <h3>{service.title}</h3>
                <p className="home-card-tagline">{service.tagline}</p>
                <p>{service.body}</p>
                <ServicePrice t={t} index={i} />
                <ul className="check-list">{service.items.map(item => <li key={item}>{item}</li>)}</ul>
                <div className="home-offer__footer">
                  <span>{service.model}</span>
                  <div className="service-price-links">
                    <Link className="text-link" aria-label={`${t.shared.learn} · ${service.title}`} href={`${servicesPage}#${serviceIds[i]}`}>{t.shared.learn}</Link>
                    <Link className="text-link" aria-label={`${pricing.viewPricing} · ${service.title}`} href={servicePriceLink(locale, i)}>{pricing.viewPricing}</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="pricing-note">{pricing.scope}</p>
        </div>
      </section>

      <section id="ai-solutions" className="band band--sand band--compact">
        <div className="wrap">
          <SectionIntro title={h.useCases.title} label={h.useCases.label} body={h.useCases.body} />
          <SolutionCards locale={locale} t={t} showDetails />
          <Link className="button button--dark home-section-action" href={localePath(locale, navigation.solutions)}>{h.useCases.all}</Link>
        </div>
      </section>

      <section id="case-studies" className="band band--compact">
        <div className="wrap">
          <SectionIntro title={h.cases.title} label={h.cases.label} body={h.cases.body} />
          <div className="info-grid info-grid--3 home-card-grid">
            {h.cases.cards.map((item, i) => {
              const { href, action, note, status } = cases[i];
              return (
                <article className="info-card home-case" key={href}>
                  <ol className="home-case__workflow" role="list">
                    {item.steps.map(step => <li key={step}>{step}</li>)}
                  </ol>
                  <div className="home-case__body">
                    <p className="eyebrow">{t.onboardingCase.business} · {item.category}</p>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                    {(note || status) && <p className="home-case__note">{note ?? status}</p>}
                    <Link className="text-link" aria-label={`${action} · ${item.title}`} href={href}>{action}</Link>
                  </div>
                </article>
              );
            })}
          </div>
          <Link className="button button--dark home-section-action" href={localePath(locale, navigation.cases)}>{h.cases.all}</Link>
        </div>
      </section>

      <section id="who-we-help" className="band band--sand band--compact">
        <div className="wrap">
          <SectionIntro title={h.audience.title} label={h.audience.label} body={h.audience.body} />
          <div className="info-grid info-grid--4 home-card-grid">
            {h.audience.segments.map(item => (
              <article className="info-card home-plain-card" key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>
            ))}
          </div>
          <div className="home-support">
            <p>{h.audience.prompt}</p>
            <ConsultationLink locale={locale} t={t} label={h.audience.cta} />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="band band--compact">
        <div className="wrap">
          <SectionIntro title={h.process.title} label={h.process.label} body={h.process.body} />
          <ol className="process-list home-process" role="list">
            {h.process.steps.map((step, i) => (
              <li key={step.title}>
                <span className="process-step" aria-hidden="true">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="home-section-action"><ConsultationLink locale={locale} t={t} label={h.process.cta} /></div>
        </div>
      </section>

      <section id={pricingSections.managed} className="band band--compact home-managed-plans">
        <div className="wrap">
          <SectionIntro title={pricing.managed.headline} label={pricing.managed.title} body={pricing.managed.description} />
          <ManagedPlanCards t={t} />
          <p className="pricing-note">{pricing.managed.summary}</p>
          <p className="pricing-note">{pricing.scope}</p>
          <Link className="button button--dark home-section-action" href={servicePriceLink(locale, 2)}>{pricing.managed.compare}</Link>
        </div>
      </section>

      <section id="why-aspen-sync" className="band band--sand band--compact">
        <div className="wrap">
          <SectionIntro title={h.why.title} label={h.why.label} body={h.why.body} />
          <div className="info-grid info-grid--4 home-card-grid">
            {h.why.values.map(item => (
              <article className="info-card home-plain-card" key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>
            ))}
          </div>
          <Link className="button button--dark home-section-action" href={localePath(locale, navigation.about)}>{h.why.cta}</Link>
        </div>
      </section>

      <OwnershipSection t={t} />

      <section id="consultation" className="closing">
        <div className="wrap closing-layout">
          <div><h2>{h.final.title}</h2><p>{h.final.body}</p></div>
          <div className="home-closing-action">
            <ConsultationLink locale={locale} t={t} />
            <p className="closing-note">{h.final.note}</p>
          </div>
        </div>
      </section>
    </>
  );
}
