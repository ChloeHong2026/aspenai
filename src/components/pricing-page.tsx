import Link from "next/link";
import { navigation, pricingSections, serviceIds, solutionPaths } from "@/content/site";
import { localePath, type Locale } from "@/i18n";
import { Closing, ConsultationLink, InfoGrid, PageHero, SectionIntro, type Localized } from "./site-ui";

const exampleIndices = [1, 2, 5] as const;

export function servicePriceLink(locale: Locale, index: number) {
  const section = serviceIds[index] === "managed-ai-services" ? pricingSections.managed : pricingSections.implementation;
  return `${localePath(locale, navigation.pricing)}#${section}`;
}

export function ServicePrice({ t, index }: Pick<Localized, "t"> & { index: number }) {
  const pricing = t.pricingPage;
  const isManaged = serviceIds[index] === "managed-ai-services";
  const price = isManaged ? `${pricing.from} ${pricing.managed.plans[0].price}` : pricing.implementation.offers[index].price;
  return (
    <p className="service-price">
      <strong>{price}</strong>
      {serviceIds[index] === "ai-quick-start" && <span className="service-price__scope">{pricing.implementation.quickStartScope}</span>}
    </p>
  );
}

export function ManagedPlanCards({ t }: Pick<Localized, "t">) {
  return (
    <div className="info-grid info-grid--3 pricing-grid">
      {t.pricingPage.managed.plans.map(plan => (
        <article className="price-card" key={plan.name}>
          <h3>{plan.name}</h3>
          <p className="pricing-amount"><strong>{plan.price}</strong></p>
          <p>{plan.coverage}</p>
        </article>
      ))}
    </div>
  );
}

export function OwnershipSection({ t }: Pick<Localized, "t">) {
  const ownership = t.pricingPage.ownership;
  return (
    <section id="ownership" className="band band--compact pricing-band">
      <div className="wrap">
        <SectionIntro title={ownership.title} label={ownership.label} />
        <InfoGrid items={ownership.cards} columns={4} />
      </div>
    </section>
  );
}

export function PricingPage({ locale, t }: Localized) {
  const p = t.pricingPage;
  return (
    <>
      <PageHero title={t.shared.nav.pricing} body={p.description} light>
        <ConsultationLink locale={locale} t={t} />
        <a className="text-link" href={`#${pricingSections.managed}`}>{p.managed.compare}</a>
      </PageHero>

      <section id={pricingSections.implementation} className="band band--compact pricing-band">
        <div className="wrap">
          <SectionIntro title={p.implementation.title} body={p.implementation.description} />
          <div className="split price-grid">
            {p.implementation.offers.map((offer, index) => {
              const service = t.services[index];
              return (
                <article className="price-card" key={serviceIds[index]}>
                  <h3>{service.title}</h3>
                  <p className="pricing-amount"><strong>{offer.price}</strong></p>
                  <p>{offer.summary}</p>
                  <ul className="check-list">{service.items.map(item => <li key={item}>{item}</li>)}</ul>
                  <Link className="text-link" href={`${localePath(locale, navigation.services)}#${serviceIds[index]}`}>{offer.details}</Link>
                </article>
              );
            })}
          </div>
          <p className="pricing-note">{p.scope}</p>
        </div>
      </section>

      <section id={pricingSections.managed} className="band band--sand band--compact pricing-band">
        <div className="wrap">
          <SectionIntro title={p.managed.title} body={p.managed.description} />
          <ManagedPlanCards t={t} />
          <p className="pricing-note">{p.scope}</p>
          <div className="pricing-inclusions">
            <h3>{p.managed.inclusionsTitle}</h3>
            <ul className="check-list">{t.services[2].items.map(item => <li key={item}>{item}</li>)}</ul>
            <p>{p.managed.scope}</p>
          </div>
        </div>
      </section>

      <section className="band band--compact pricing-band">
        <div className="wrap">
          <SectionIntro title={p.examples.title} body={p.examples.description} />
          <div className="info-grid info-grid--3 pricing-grid">
            {exampleIndices.map((productIndex, index) => (
              <article className="info-card" key={solutionPaths[productIndex]}>
                <h3>{t.products[productIndex].title}</h3>
                <p>{p.examples.items[index]}</p>
                <Link className="text-link" href={localePath(locale, solutionPaths[productIndex])}>{t.shared.learn}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--sand band--compact">
        <div className="wrap editorial">
          <h2>{p.costs.title}</h2>
          <div>
            <p>{p.costs.description}</p>
            <ul className="check-list pricing-costs">{p.costs.items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <OwnershipSection t={t} />

      <section className="band band--sand band--compact">
        <div className="wrap editorial">
          <h2>{p.faq.title}</h2>
          <div className="accordion">
            {p.faq.items.map(item => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Closing locale={locale} t={t} title={p.closing.title} body={p.closing.body} />
    </>
  );
}
