import Link from "next/link";
import { solutionIds, type SolutionId, type SolutionPath } from "@/content/site";
import { localePath } from "@/i18n";
import { duration, ProcessingTimeComparison, readReviewTiming } from "./processing-time-comparison";
import { SectionIntro, type Localized } from "./site-ui";
import { WorkflowDeliverable } from "./workflow-deliverable";

const reviewTiming = readReviewTiming(process.env.ASPENSYNC_ENGAGEMENT_REVIEW_MINUTES);

function WorkflowTasks({ tasks }: { tasks: string[] }) {
  return <ul className="engagement-workflow__tasks">{tasks.map(task => <li key={task}>{task}</li>)}</ul>;
}

function ConnectedSolutions({ locale, t }: Localized) {
  const { connected } = t.customerEngagement;
  const nodes = [
    { label: connected.request },
    { solution: "ai-customer-engagement" },
    { solution: "ai-knowledge-management" },
    { solution: "ai-professional-service-delivery" },
    { label: connected.quality },
    { solution: "ai-business-administration" },
    { label: connected.delivery },
  ] satisfies { label?: string; solution?: SolutionId }[];

  return (
    <section className="band band--sand band--compact">
      <div className="wrap">
        <SectionIntro title={connected.title} />
        <ol className="connected-solutions">
          {nodes.map(node => {
            if (node.solution) {
              const path: SolutionPath = `/solutions/${node.solution}/`;
              const label = t.products[solutionIds.indexOf(node.solution)].title;
              return <li key={path}><Link href={localePath(locale, path)}>{label}</Link></li>;
            }
            return <li key={node.label}>{node.label}</li>;
          })}
        </ol>
      </div>
    </section>
  );
}

export function CustomerEngagementSections({ locale, t }: Localized) {
  const c = t.customerEngagement;
  const w = c.workflow;
  const approximate = (minutes: number) => c.timing.chartEstimate.replace("{time}", duration(locale, minutes, "minute"));
  return (
    <>
      <section className="band band--sand band--compact">
        <div className="wrap">
          <SectionIntro title={c.feature.title} body={c.feature.subtitle} label={c.feature.status} />
          <div className="engagement-scenario">
            <h3>{c.feature.business}</h3>
            <div><p>{c.feature.scenario}</p><p>{c.feature.response}</p></div>
          </div>
        </div>
      </section>
      <section className="band band--compact">
        <div className="wrap split">
          <div><h2>{c.challenge.title}</h2><p>{c.challenge.body}</p></div>
          <div><h2>{c.solution.title}</h2><p>{c.solution.body}</p></div>
        </div>
      </section>
      <section className="band band--compact engagement-workflow" aria-labelledby="customer-engagement-workflow-title">
        <div className="wrap">
          <h2 id="customer-engagement-workflow-title">{w.title}</h2>
          <div className="workflow-transformation">
            <div className="workflow-transformation__manual">
              <h3>{w.before}</h3>
              <ol>{w.tasks.map(task => <li key={task}>{task}</li>)}</ol>
            </div>
            <div className="workflow-transformation__automation">
              <h3>{w.after}</h3>
              <ol className="workflow-transformation__steps">
                <li><h4>{w.request.title}</h4><p>{w.request.body}</p></li>
                <li><h4>{w.engagement.title}</h4><WorkflowTasks tasks={w.engagement.tasks} /></li>
                <li>
                  <h4>{w.production.title}</h4>
                  <WorkflowTasks tasks={w.production.tasks} />
                  <WorkflowDeliverable kind="document" title={w.deliverable.title} note={w.deliverable.note} items={w.deliverable.contents} />
                </li>
                <li><h4>{w.quality.title}</h4><p>{w.quality.body}</p></li>
                <li className="workflow-transformation__approval"><h4>{w.approval.title}</h4><p>{w.approval.body}</p></li>
                <li><h4>{w.delivery.title}</h4><WorkflowTasks tasks={w.delivery.tasks} /></li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      {reviewTiming && (
        <ProcessingTimeComparison
          id="customer-engagement-impact-title"
          locale={locale}
          timing={c.timing}
          manual={{ minutes: reviewTiming.manual, label: approximate(reviewTiming.manual) }}
          ai={{ minutes: reviewTiming.ai, label: approximate(reviewTiming.ai) }}
          review={{ minutes: reviewTiming.review, label: approximate(reviewTiming.review) }}
          showTotal
        />
      )}
      <ConnectedSolutions locale={locale} t={t} />
      <section className="band band--compact">
        <div className="wrap editorial">
          <SectionIntro title={c.industries.title} body={c.industries.body} />
          <dl className="engagement-industries">
            {c.industries.items.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.body}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}
