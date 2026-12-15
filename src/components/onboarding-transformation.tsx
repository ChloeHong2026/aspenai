import { duration, ProcessingTimeComparison } from "./processing-time-comparison";
import type { Localized } from "./site-ui";
import { WorkflowDeliverable } from "./workflow-deliverable";

const estimatedMinutes = { manual: 8 * 60, aiUpperBound: 10, review: 30 };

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
        id="onboarding-impact-title"
        locale={locale}
        timing={timing}
        manual={{ minutes: estimatedMinutes.manual, label: timing.approximately.replace("{time}", manualTime) }}
        ai={{ minutes: estimatedMinutes.aiUpperBound, label: aiTime }}
        review={{ minutes: estimatedMinutes.review, label: timing.approximately.replace("{time}", reviewTime) }}
      />
    </>
  );
}
