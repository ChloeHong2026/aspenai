import Link from "next/link";
import { onboardingCasePath } from "@/content/site";
import { localePath } from "@/i18n";
import { duration, ProcessingTimeComparison, processingTimeReduction } from "./processing-time-comparison";
import type { Localized } from "./site-ui";
import { WorkflowDeliverable } from "./workflow-deliverable";

const estimatedMinutes = { manual: 8 * 60, aiUpperBound: 10, review: 30 };
export const onboardingImpactId = "onboarding-impact-title";

export function OnboardingTimeSummary({ locale, t }: Localized) {
  const { timing, impactLink } = t.onboardingCase;
  const afterMinutes = estimatedMinutes.aiUpperBound + estimatedMinutes.review;
  const manual = duration(locale, estimatedMinutes.manual / 60, "hour");
  const after = duration(locale, afterMinutes, "minute");
  const reduction = processingTimeReduction(locale, estimatedMinutes.manual, afterMinutes);
  return (
    <div className="case-time-summary">
      <p className="eyebrow">{timing.eyebrow}</p>
      <dl>
        <div><dt>{timing.traditional}</dt><dd>{timing.chartEstimate.replace("{time}", manual)}</dd></div>
        <div><dt>{timing.summaryAfter}</dt><dd>{timing.chartEstimate.replace("{time}", after)}</dd></div>
      </dl>
      <p className="case-time-summary__reduction">{timing.reduction.replace("{percent}", reduction)}</p>
      <Link className="text-link" href={`${localePath(locale, onboardingCasePath)}#${onboardingImpactId}`}>{impactLink}</Link>
    </div>
  );
}

export function OnboardingTransformation({ locale, t }: Localized) {
  const { transformation, resources, timing } = t.onboardingCase;
  const manualTime = duration(locale, estimatedMinutes.manual / 60, "hour");
  const aiTime = timing.under.replace("{time}", duration(locale, estimatedMinutes.aiUpperBound, "minute"));
  const reviewTime = duration(locale, estimatedMinutes.review, "minute");
  return (
    <>
      <section className="band band--compact" aria-labelledby="onboarding-transformation-title">
        <div className="wrap">
          <h2 id="onboarding-transformation-title">{transformation.title}</h2>
          <div className="workflow-transformation">
            <div className="workflow-transformation__manual">
              <h3>{transformation.beforeTitle}</h3>
              <p className="workflow-transformation__estimate">
                {timing.estimated} · {timing.approximately.replace("{time}", manualTime)}
              </p>
              <ol>
                {transformation.manualTasks.map(task => <li key={task}>{task}</li>)}
              </ol>
            </div>
            <div className="workflow-transformation__automation">
              <h3>{transformation.afterTitle}</h3>
              <ol className="workflow-transformation__steps">
                <li>
                  <h4>{transformation.uploadTitle}</h4>
                  <p>{transformation.uploadBody}</p>
                </li>
                <li>
                  <h4>{transformation.triggerTitle}</h4>
                  <p className="workflow-transformation__estimate">{timing.estimated} · {aiTime}</p>
                  <WorkflowDeliverable kind="folder" title={transformation.workspaceTitle} note={transformation.workspaceNote} items={resources} />
                </li>
                <li className="workflow-transformation__approval">
                  <h4>{transformation.reviewTitle}</h4>
                  <p>{transformation.reviewBody}</p>
                  <p className="workflow-transformation__estimate">
                    {timing.estimated} · {timing.approximately.replace("{time}", reviewTime)}
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <ProcessingTimeComparison
        id={onboardingImpactId}
        locale={locale}
        timing={timing}
        manual={{ minutes: estimatedMinutes.manual, label: timing.approximately.replace("{time}", manualTime) }}
        ai={{ minutes: estimatedMinutes.aiUpperBound, label: aiTime }}
        review={{ minutes: estimatedMinutes.review, label: timing.approximately.replace("{time}", reviewTime) }}
      />
    </>
  );
}
