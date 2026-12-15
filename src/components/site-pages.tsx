import Image from "next/image";
import Link from "next/link";
import { casePath, enquiryHref, heroImage, navigation, solutionIds, solutionPaths, type SolutionId } from "@/content/site";
import { localePath } from "@/i18n";
import { asset } from "@/lib/asset";
import EnquiryForm from "./enquiry-form";
import { CustomerEngagementSections } from "./customer-engagement";
import { OnboardingFeature } from "./onboarding-case";
import {
  BookLink, Closing, InfoGrid, PageHero, SectionIntro, SolutionCards, WorkflowFigure, type Localized,
} from "./site-ui";

export function HomePage({ locale, t }: Localized) {
  const h = t.home;
  return (
    <>
      <section className="home-hero">
        <div className="home-hero__art">
          <Image src={asset(heroImage)} alt="" fill preload sizes="(max-width: 700px) 100vw, 66vw" />
        </div>
        <div className="wrap home-hero__layout">
          <div className="home-hero__content">
            <p className="eyebrow">{t.shared.tagline}</p>
            <h1>{h.hero.title}</h1>
            <p className="hero-copy">{h.hero.body}</p>
            <div className="actions">
              <BookLink locale={locale} t={t} />
              <a className="button button--outline" href="#ai-solutions">{h.hero.secondary}</a>
            </div>
          </div>
        </div>
      </section>

      <section id="ai-solutions" className="band band--sand">
        <div className="wrap">
          <SectionIntro title={h.useCases.title} body={h.useCases.body} />
          <SolutionCards locale={locale} t={t} useCases={h.useCases.cards} />
        </div>
      </section>

      <OnboardingFeature locale={locale} t={t} />

      <section className="band band--sand">
        <div className="wrap">
          <SectionIntro title={h.why.title} body={h.why.body} />
          <InfoGrid items={h.why.values} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionIntro title={h.process.title} body={h.process.body} />
          <ol className="process-list">
            {h.process.steps.map((step, i) => (
              <li key={step.title}>
                <span className="process-step" aria-hidden="true">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band band--sand band--compact">
        <div className="wrap editorial">
          <SectionIntro title={h.audience.title} body={h.audience.body} />
          <ul className="audience-list audience-list--segments">
            {h.audience.segments.map(name => <li key={name}>{name}</li>)}
          </ul>
        </div>
      </section>

      <section className="band band--compact">
        <div className="wrap editorial">
          <h2>{h.about.title}</h2>
          <div>
            <p>{h.about.body}</p>
            <Link className="text-link" href={localePath(locale, navigation.about)}>{h.about.cta}</Link>
          </div>
        </div>
      </section>

      <Closing locale={locale} t={t} title={h.final.title} body={h.final.body} note={h.final.note} />
    </>
  );
}

export function ServicesPage({ locale, t }: Localized) {
  return (
    <>
      <PageHero title={t.meta.services} body={t.meta.servicesBody} label={t.shared.nav.services}>
        <BookLink locale={locale} t={t} />
      </PageHero>
      <section className="band">
        <div className="wrap service-list">
          {t.services.map((service, i) => (
            <article key={service.title} className="service-row">
              <span className="service-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h2>{service.title}</h2>
              <p>{service.body}</p>
            </article>
          ))}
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
      <OnboardingFeature locale={locale} t={t} />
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
  const administration = id === "ai-business-administration" ? t.businessAdministration : undefined;
  return (
    <>
      <PageHero title={administration?.headline ?? product.title} body={product.description} label={administration ? product.title : product.status}>
        <Link className="button button--gold" href={enquiryHref(locale, id)}>{administration?.cta ?? label.cta}</Link>
        <Link className="button button--outline" href={localePath(locale, navigation.solutions)}>{label.back}</Link>
      </PageHero>
      {id === "ai-customer-engagement" ? (
        <CustomerEngagementSections locale={locale} t={t} />
      ) : (
        <>
          <section className="band">
            <div className="wrap split">
              <div><h2>{label.does}</h2><p>{product.does}</p></div>
              <div><h2>{label.audience}</h2><p>{product.for}</p></div>
            </div>
          </section>
          <section className="band band--sand">
            <div className="wrap split">
              <div><h2>{label.includes}</h2><ul className="check-list">{product.includes.map(item => <li key={item}>{item}</li>)}</ul></div>
              <div><h2>{label.works}</h2><p>{product.works}</p><p className="scope-note">{product.scope}</p></div>
            </div>
          </section>
          {administration ? (
            <section className="band band--compact">
              <div className="wrap editorial">
                <SectionIntro title={administration.featureTitle} label={administration.featureLabel} body={administration.featureBody} />
                <div className="administration-benefits">
                  <h3>{administration.benefitsTitle}</h3>
                  <ul className="check-list">{administration.benefits.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
              </div>
            </section>
          ) : (
            <section className="band band--compact">
              <div className="wrap editorial">
                <h2>{label.applications}</h2>
                <ul className="check-list">{product.applications.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            </section>
          )}
        </>
      )}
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

export function AboutPage({ locale, t }: Localized) {
  const a = t.about;
  return (
    <>
      <PageHero title={a.title} body={a.description} label={t.shared.nav.about} />
      <section className="band"><div className="wrap editorial"><h2>{a.storyTitle}</h2><div>{a.story.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div></div></section>
      <section className="band band--sand"><div className="wrap"><SectionIntro title={a.expertiseTitle} /><InfoGrid items={a.expertise} /></div></section>
      <section className="band"><div className="wrap"><SectionIntro title={a.principlesTitle} /><InfoGrid items={a.principles} columns={4} /></div></section>
      <section className="band band--sand"><div className="wrap editorial"><h2>{a.visionTitle}</h2><p>{a.vision}</p></div></section>
      <Closing locale={locale} t={t} title={a.ctaTitle} body={a.ctaBody}>
        <Link className="button button--outline" href={localePath(locale, navigation.solutions)}>{t.shared.explore}</Link>
      </Closing>
    </>
  );
}

export function ContactPage({ t }: Localized) {
  return (
    <>
      <PageHero title={t.contact.title} body={t.contact.description} label={t.shared.nav.contact} />
      <section className="band band--sand">
        <div className="wrap contact-layout">
          <div>
            <h2>{t.contact.label}</h2>
            <p>{t.contact.policy}</p>
          </div>
          <EnquiryForm copy={t.contact} solutions={t.products.map((product, i) => ({ value: solutionIds[i], label: product.title }))} />
        </div>
      </section>
    </>
  );
}
