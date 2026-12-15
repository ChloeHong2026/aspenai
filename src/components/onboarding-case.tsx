import Link from "next/link";
import { customerEngagementPath, onboardingCasePath } from "@/content/site";
import { localePath } from "@/i18n";
import { onboardingImpactId, OnboardingTimeSummary, OnboardingTransformation } from "./onboarding-transformation";
import { Closing, PageHero, SectionIntro, WorkflowFigure, type Localized } from "./site-ui";

function OnboardingComparison({ t }: Pick<Localized, "t">) {
  const c = t.onboardingCase;
  return (
    <div className="workflow-comparison">
      <WorkflowFigure label={c.beforeLabel} steps={c.before} />
      <WorkflowFigure label={c.afterLabel} steps={c.after} />
    </div>
  );
}

export function OnboardingFeature({ locale, t, showTimeSummary = false }: Localized & { showTimeSummary?: boolean }) {
  const feature = t.home.featuredCase;
  const c = t.onboardingCase;
  return (
    <section className="band">
      <div className="wrap">
        <SectionIntro title={feature.sectionTitle} />
        <article className="case-feature case-feature--onboarding">
          <div className="case-feature__content">
            <p className="eyebrow">{c.business}</p>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <ul className="check-list case-benefits">
              {feature.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}
            </ul>
            {showTimeSummary && <OnboardingTimeSummary locale={locale} t={t} />}
            <div className="actions">
              <Link className="button button--dark" href={localePath(locale, onboardingCasePath)}>{feature.cta}</Link>
            </div>
          </div>
          <div>
            <OnboardingComparison t={t} />
            <p className="disclosure">{c.workflowNote}</p>
          </div>
        </article>
      </div>
    </section>
  );
}

export function OnboardingCasePage({ locale, t }: Localized) {
  const c = t.onboardingCase;
  return (
    <>
      <PageHero title={c.title} body={c.description} label={c.label}>
        <a className="button button--gold" href={`#${onboardingImpactId}`}>{c.impactLink}</a>
        <Link className="button button--outline" href={localePath(locale, customerEngagementPath)}>{c.cta}</Link>
      </PageHero>
      <section className="band band--compact">
        <div className="wrap">
          <dl className="case-facts">
            <div><dt>{c.businessLabel}</dt><dd>{c.business}</dd></div>
            <div><dt>{c.industryLabel}</dt><dd>{c.industry}</dd></div>
          </dl>
          <div className="editorial">
            <h2>{c.challengeLabel}</h2>
            <div>
              {c.challenge.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </section>
      <section className="band band--sand band--compact">
        <div className="wrap editorial">
          <h2>{c.solutionLabel}</h2>
          <div>
            {c.solution.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <p>{c.solutionClosing}</p>
          </div>
        </div>
      </section>
      <OnboardingTransformation locale={locale} t={t} />
      <section className="band band--compact">
        <div className="wrap editorial">
          <h2>{c.oversightLabel}</h2>
          <p>{c.oversight}</p>
        </div>
      </section>
      <section className="band band--sand band--compact">
        <div className="wrap">
          <div className="editorial">
            <h2>{c.futureLabel}</h2>
            <div>
              {c.future.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <p className="disclosure case-relationship">{c.relationship}</p>
        </div>
      </section>
      <Closing locale={locale} t={t} />
    </>
  );
}
