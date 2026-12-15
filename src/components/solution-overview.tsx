import Link from "next/link";
import { onboardingCasePath, solutionIds, type SolutionId } from "@/content/site";
import { localePath } from "@/i18n";
import { CustomerEngagementExample } from "./customer-engagement";
import { MarketingEngineCase } from "./marketing-engine";
import { InfoGrid, SectionIntro, type Localized } from "./site-ui";

const capabilityIcons = [
  "M5 6h14v15H5z M8 3v5 M16 3v5 M5 11h14 M8 15h3 M13 15h3 M8 18h3",
  "M5 16 16 5l3 3L8 19H5z M14 7l3 3 M11 20h8",
  "M4 5h16v14H4z M4 15l4-4 4 4 3-3 5 5 M15 9h.01",
  "M4 6h16v12H4z M10 9l5 3-5 3z",
  "M12 15V4m-4 4 4-4 4 4 M5 13v7h14v-7",
  "M4 4v16h16 M8 16v-4 M12 16V9 M16 16V6",
  "M12 7c-2-2-6-3-9-2v13c3-1 7 0 9 2 2-2 6-3 9-2V5c-3-1-7 0-9 2z M12 7v13",
] as const;

type SolutionOverviewProps = Localized & { id: SolutionId };

function RelatedExample({ locale, t, id }: SolutionOverviewProps) {
  switch (id) {
    case "ai-marketing-engine":
      return <MarketingEngineCase locale={locale} t={t} />;
    case "ai-customer-engagement":
      return <CustomerEngagementExample locale={locale} t={t} />;
    case "ai-business-administration":
    case "ai-professional-service-delivery":
      return (
        <section className="band band--sand band--compact">
          <div className="wrap editorial solution-related">
            <SectionIntro title={t.onboardingCase.title} label={t.solutionDetailLabels.related} body={t.onboardingCase.description} />
            <Link className="button button--dark" href={localePath(locale, onboardingCasePath)}>{t.solutionDetailLabels.relatedLink}</Link>
          </div>
        </section>
      );
    default:
      return null;
  }
}

export function SolutionOverview({ locale, t, id }: SolutionOverviewProps) {
  const product = t.products[solutionIds.indexOf(id)];
  const detail = t.solutionDetails[id];
  const label = t.solutionDetailLabels;
  const administration = id === "ai-business-administration" ? t.businessAdministration : undefined;
  const marketing = id === "ai-marketing-engine" ? t.marketingEngine : undefined;

  return (
    <>
      <section className="band band--compact">
        <div className="wrap editorial">
          <h2>{label.challenge}</h2>
          <ul className="check-list">{detail.challenges.map(challenge => <li key={challenge}>{challenge}</li>)}</ul>
        </div>
      </section>
      <section className="band band--sand band--compact">
        <div className="wrap split">
          <div><h2>{t.productLabels.does}</h2><p>{product.does}</p></div>
          <div><h2>{t.productLabels.audience}</h2><p>{product.for}</p></div>
        </div>
      </section>
      <section className="band band--compact" aria-labelledby="solution-capabilities-title">
        <div className="wrap">
          <div className="section-intro">
            <h2 id="solution-capabilities-title">{label.capabilities}</h2>
            <p className="section-copy">{label.capabilityIntro}</p>
          </div>
          <div className="info-grid info-grid--3 solution-capabilities">
            {detail.capabilities.map((capability, index) => {
              const videoExample = marketing && index === 3;
              return (
                <article className={videoExample ? "info-card solution-capability--example" : "info-card"} key={capability.title}>
                  <div className="solution-capability__meta">
                    <svg className="solution-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={capabilityIcons[index]} />
                    </svg>
                    {videoExample && <span className="solution-status">{marketing.videoStatus}</span>}
                  </div>
                  <h3>{capability.title}</h3>
                  {capability.items.length === 1 ? <p>{capability.items[0]}</p> : (
                    <ul className="check-list">{capability.items.map(item => <li key={item}>{item}</li>)}</ul>
                  )}
                  {videoExample && <p className="disclosure">{marketing.videoScope}</p>}
                </article>
              );
            })}
          </div>
          <p className="scope-note">{product.scope}</p>
        </div>
      </section>
      <section className="band band--sand band--compact">
        <div className="wrap">
          <h2>{label.workflow}</h2>
          {marketing && <p className="section-copy">{marketing.workflowBody}</p>}
          <ol className="connected-solutions solution-flow" role="list">
            {detail.workflow.beforeReview.map(stage => <li key={stage}>{stage}</li>)}
            <li className="solution-flow__approval">{detail.workflow.review}</li>
            {detail.workflow.afterReview.map(stage => <li key={stage}>{stage}</li>)}
          </ol>
        </div>
      </section>
      <section className="band band--compact">
        <div className="wrap">
          <SectionIntro title={label.industries} body={label.industryIntro} />
          <InfoGrid items={detail.uses} />
          {administration && (
            <div className="solution-example">
              <p className="eyebrow">{administration.featureLabel}</p>
              <h3>{administration.featureTitle}</h3>
              <p>{administration.featureBody}</p>
            </div>
          )}
        </div>
      </section>
      <section className="band band--sand band--compact">
        <div className="wrap editorial">
          <h2>{label.benefits}</h2>
          <ul className="check-list">{detail.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
        </div>
      </section>
      <RelatedExample locale={locale} t={t} id={id} />
    </>
  );
}
