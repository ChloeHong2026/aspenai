import Image from "next/image";
import Link from "next/link";
import { casePath, enquiryHref, heroImage, navigation, solutionIds, solutionPaths, type SolutionId } from "@/content/site";
import { localePath } from "@/i18n";
import { asset } from "@/lib/asset";
import EnquiryForm from "./enquiry-form";
import {
  BookLink, Closing, InfoGrid, PageHero, SectionIntro, SolutionCards, type Localized,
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
              <Link className="button button--outline" href={localePath(locale, navigation.solutions)}>{t.shared.explore}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="positioning">
        <div className="wrap editorial">
          <h2>{h.position.title}</h2>
          <p>{h.position.body}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionIntro title={h.pains.title} body={h.pains.body} />
          <InfoGrid items={h.painCards} columns={4} />
          <p className="section-outro">{h.pains.closing}</p>
        </div>
      </section>

      <section className="band band--sand">
        <div className="wrap">
          <div className="section-top">
            <SectionIntro title={t.meta.solutions} body={t.meta.solutionsBody} />
            <Link className="text-link" href={localePath(locale, navigation.solutions)}>{t.shared.allSolutions}</Link>
          </div>
          <SolutionCards locale={locale} t={t} />
        </div>
      </section>

      <FeaturedCase locale={locale} t={t} />

      <section className="band band--sand">
        <div className="wrap">
          <SectionIntro title={h.why.title} body={h.why.body} />
          <InfoGrid items={h.values} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionIntro title={h.process.title} body={h.process.body} />
          <ol className="process-list">
            {h.steps.map((step, i) => (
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
          <ul className="audience-list">{h.segments.map(name => <li key={name}>{name}</li>)}</ul>
        </div>
      </section>

      <section className="band band--compact">
        <div className="wrap editorial editorial--rule">
          <h2>{h.responsible.title}</h2>
          <p>{h.responsible.body}</p>
        </div>
      </section>

      <section className="band band--sand band--compact">
        <div className="wrap editorial">
          <h2>{h.about.title}</h2>
          <div>
            <p>{h.about.body}</p>
            <Link className="text-link" href={localePath(locale, navigation.about)}>{t.shared.about}</Link>
          </div>
        </div>
      </section>

      <Closing locale={locale} t={t} />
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
          <h2>{t.home.responsible.title}</h2><p>{t.home.responsible.body}</p>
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

function WorkflowFigure({ t }: Pick<Localized, "t">) {
  const c = t.caseStudy;
  return (
    <figure className="workflow">
      <figcaption>{c.afterLabel}</figcaption>
      <ol>
        {c.after.map((step, i) => <li key={step}><span aria-hidden="true">{i + 1}</span>{step}</li>)}
      </ol>
    </figure>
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
          <WorkflowFigure t={t} />
        </article>
      </div>
    </section>
  );
}

export function CasesPage({ locale, t }: Localized) {
  return (
    <>
      <PageHero title={t.meta.cases} body={t.meta.casesBody} label={t.shared.nav.cases} />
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
          <WorkflowFigure t={t} />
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
      <PageHero title={product.title} body={product.description} label={product.status}>
        <Link className="button button--gold" href={enquiryHref(locale, id)}>{label.cta}</Link>
        <Link className="button button--outline" href={localePath(locale, navigation.solutions)}>{label.back}</Link>
      </PageHero>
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
      <section className="band band--compact">
        <div className="wrap editorial">
          <h2>{label.applications}</h2>
          <ul className="check-list">{product.applications.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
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
