import { duration, ProcessingTimeComparison, readReviewTiming } from "./processing-time-comparison";
import type { Localized } from "./site-ui";
import { WorkflowDeliverable } from "./workflow-deliverable";

const reviewTiming = readReviewTiming(process.env.ASPENSYNC_ONBOARDING_REVIEW_MINUTES);

export function OnboardingTransformation({ locale, t }: Localized) {
  const { transformation, resources, timing } = t.onboardingCase;
  return (
    <>
      <section className="band band--compact" aria-labelledby="onboarding-transformation-title">
        <div className="wrap">
          <h2 id="onboarding-transformation-title">{transformation.title}</h2>
          <div className="workflow-transformation">
            <div className="workflow-transformation__manual">
              <h3>{transformation.beforeTitle}</h3>
              {reviewTiming && (
                <p className="workflow-transformation__estimate">
                  {timing.estimated} · {timing.approximately.replace("{time}", duration(locale, reviewTiming.manual / 60, "hour"))}
                </p>
              )}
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
                  {reviewTiming && (
                    <p className="workflow-transformation__estimate">
                      {timing.estimated} · {timing.under.replace("{time}", duration(locale, reviewTiming.ai, "minute"))}
                    </p>
                  )}
                  <WorkflowDeliverable kind="folder" title={transformation.workspaceTitle} note={transformation.workspaceNote} items={resources} />
                </li>
                <li className="workflow-transformation__approval">
                  <h4>{transformation.reviewTitle}</h4>
                  <p>{transformation.reviewBody}</p>
                  {reviewTiming && (
                    <p className="workflow-transformation__estimate">
                      {timing.estimated} · {timing.approximately.replace("{time}", duration(locale, reviewTiming.review, "minute"))}
                    </p>
                  )}
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      {reviewTiming && (
        <ProcessingTimeComparison
          id="onboarding-impact-title"
          locale={locale}
          timing={timing}
          manual={{ minutes: reviewTiming.manual, label: duration(locale, reviewTiming.manual / 60, "hour") }}
          ai={{ minutes: reviewTiming.ai, label: timing.under.replace("{time}", duration(locale, reviewTiming.ai, "minute")) }}
          review={{ minutes: reviewTiming.review, label: duration(locale, reviewTiming.review, "minute") }}
        />
      )}
    </>
  );
}
