import Link from "next/link";
import { casePath, enquiryEmail, enquiryHref, navigation, serviceIds, solutionIds, solutionPaths, type SolutionId } from "@/content/site";
import { localePath } from "@/i18n";
import EnquiryForm from "./enquiry-form";
import { SolutionOverview } from "./solution-overview";
import { OnboardingFeature } from "./onboarding-case";
import { ServicePrice, servicePriceLink } from "./pricing-page";
import {
  Closing, ConsultationLink, PageHero, SectionIntro, SolutionCards, WorkflowFigure, type Localized,
} from "./site-ui";

export function ServicesPage({ locale, t }: Localized) {
  return (
    <>
      <PageHero title={t.meta.services} body={t.meta.servicesBody} label={t.shared.nav.services}>
        <ConsultationLink locale={locale} t={t} />
      </PageHero>
      <section className="band">
        <div className="wrap service-list">
          {t.services.map((service, i) => (
            <article key={serviceIds[i]} id={serviceIds[i]} className="service-row service-detail-row">
              <div><p className="eyebrow">{service.model}</p><h2>{service.title}</h2></div>
              <div>
                <p><strong>{service.tagline}</strong></p>
                <p>{service.body}</p>
                <ul className="check-list">{service.items.map(item => <li key={item}>{item}</li>)}</ul>
                <ServicePrice t={t} index={i} />
                <Link className="text-link" aria-label={`${t.pricingPage.viewPricing} · ${service.title}`} href={servicePriceLink(locale, i)}>{t.pricingPage.viewPricing}</Link>
              </div>
            </article>
          ))}
          <p className="pricing-note">{t.pricingPage.scope}</p>
        </div>
      </section>
      <section className="band band--sand band--compact">
        <div className="wrap editorial">
          <h2>{t.serviceResponsible.title}</h2><p>{t.serviceResponsible.body}</p>
        </div>
      </section>
      <Closing locale={locale} t={t} />
    </>
  );
}

export function SolutionsPage({ locale, t }: Localized) {
  return (
    <>
      <PageHero title={t.meta.solutions} body={t.meta.solutionsBody} label={t.shared.nav.solutions} />
      <section className="band band--sand" aria-label={t.shared.nav.solutions}>
        <div className="wrap"><SolutionCards locale={locale} t={t} /></div>
      </section>
      <Closing locale={locale} t={t} />
    </>
  );
}

function Metrics({ t }: Pick<Localized, "t">) {
  return (
    <dl className="metrics">
      {t.caseStudy.metrics.map(item => (
        <div key={item.label}><dt>{item.value}</dt><dd>{item.label}</dd></div>
      ))}
    </dl>
  );
}

function FeaturedCase({ locale, t }: Localized) {
  const c = t.caseStudy;
  return (
    <section className="band">
      <div className="wrap">
        <SectionIntro title={c.sectionTitle} body={c.sectionBody} label={c.label} />
        <article className="case-feature">
          <div className="case-feature__content">
            <p className="eyebrow">{c.business}</p>
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <Metrics t={t} />
            <p className="disclosure">{c.disclosure}</p>
            <div className="actions">
              <Link className="button button--dark" href={localePath(locale, casePath)}>{t.shared.readCase}</Link>
              <Link className="text-link" href={localePath(locale, solutionPaths[0])}>{t.shared.caseProduct}</Link>
            </div>
          </div>
          <WorkflowFigure label={c.afterLabel} steps={c.after} />
        </article>
      </div>
    </section>
  );
}

export function CasesPage({ locale, t }: Localized) {
  return (
    <>
      <PageHero title={t.meta.cases} body={t.meta.casesBody} label={t.shared.nav.cases} />
      <OnboardingFeature locale={locale} t={t} showTimeSummary />
      <FeaturedCase locale={locale} t={t} />
      <Closing locale={locale} t={t} />
    </>
  );
}

export function CaseDetail({ locale, t }: Localized) {
  const c = t.caseStudy;
  return (
    <>
      <PageHero title={c.title} body={c.description} label={c.business}>
        <Link className="button button--outline" href={localePath(locale, solutionPaths[0])}>{t.shared.caseProduct}</Link>
      </PageHero>
      <section className="band">
        <div className="wrap split">
          <div><h2>{c.challengeLabel}</h2><p>{c.challenge}</p></div>
          <div><h2>{c.solutionLabel}</h2><p>{c.solution}</p></div>
        </div>
      </section>
      <section className="band band--sand">
        <div className="wrap split">
          <div className="plain-workflow"><h2>{c.beforeLabel}</h2><ol>{c.before.map(step => <li key={step}>{step}</li>)}</ol></div>
          <WorkflowFigure label={c.afterLabel} steps={c.after} />
        </div>
      </section>
      <section className="band">
        <div className="wrap editorial">
          <h2>{c.resultsLabel}</h2>
          <div>
            <Metrics t={t} />
            <ul className="check-list">{c.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul>
            <p className="disclosure">{c.disclosure}</p>
          </div>
        </div>
      </section>
      <Closing locale={locale} t={t}>
        <Link className="button button--outline" href={localePath(locale, solutionPaths[0])}>{t.shared.caseProduct}</Link>
      </Closing>
    </>
  );
}

function Pricing({ locale, t, id }: Localized & { id: SolutionId }) {
  const price = t.pricing;
  return (
    <section className="band band--sand">
      <div className="wrap">
        <SectionIntro title={price.title} body={price.description} />
        <div className="split price-grid">
          {price.cards.map(card => (
            <article className="price-card" key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <ul className="check-list">{card.items.map(item => <li key={item}>{item}</li>)}</ul>
              <Link className="text-link" href={enquiryHref(locale, id)}>{card.cta}</Link>
            </article>
          ))}
        </div>
        <p className="disclosure">{price.note}</p>
      </div>
    </section>
  );
}

export function ProductPage({ locale, t, id }: Localized & { id: SolutionId }) {
  const product = t.products[solutionIds.indexOf(id)];
  const label = t.productLabels;
  return (
    <>
      <PageHero title={t.solutionDetails[id].headline} body={product.description} label={product.title} light>
        <ConsultationLink locale={locale} t={t} solution={id} />
        <Link className="button button--outline" href={localePath(locale, navigation.solutions)}>{label.back}</Link>
      </PageHero>
      <SolutionOverview locale={locale} t={t} id={id} />
      <Pricing locale={locale} t={t} id={id} />
      <section className="band band--compact">
        <div className="wrap editorial">
          <h2>{label.timeline}</h2><p>{label.timelineBody}</p>
        </div>
      </section>
      <section className="band band--sand band--compact">
        <div className="wrap editorial">
          <h2>{label.faq}</h2>
          <div className="accordion">
            {label.questions.map(item => <details key={item.title}><summary>{item.title}</summary><p>{item.body}</p></details>)}
          </div>
        </div>
      </section>
      <Closing locale={locale} t={t} solution={id} />
    </>
  );
}

export function ContactPage({ t }: Localized) {
  return (
    <>
      <PageHero title={t.contact.title} body={t.contact.description} label={t.shared.nav.contact} />
      <section id="enquiry" className="band band--sand band--compact" aria-labelledby="enquiry-title">
        <div className="wrap contact-layout">
          <div>
            <h2 id="enquiry-title">{t.contact.label}</h2>
            <p id="enquiry-privacy">{t.contact.policy}</p>
            <p><a className="text-link" href={`mailto:${enquiryEmail}`}>{enquiryEmail}</a></p>
          </div>
          <EnquiryForm
            copy={t.contact}
            solutions={t.products.map((product, i) => ({ value: solutionIds[i], label: product.title }))}
          />
        </div>
      </section>
    </>
  );
}
