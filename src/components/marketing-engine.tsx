import Link from "next/link";
import { casePath } from "@/content/site";
import { localePath } from "@/i18n";
import { WorkflowFigure, type Localized } from "./site-ui";

export function MarketingEngineCase({ locale, t }: Localized) {
  const video = t.marketingEngine.case;
  const study = t.caseStudy;
  return (
    <section className="band band--sand band--compact">
      <div className="wrap">
        <article className="case-feature marketing-case">
          <div className="case-feature__content">
            <p className="eyebrow">{video.label} · {study.business}</p>
            <h2>{study.title}</h2>
            <p>{video.body}</p>
            <p className="disclosure">{study.disclosure}</p>
            <div className="actions">
              <Link className="button button--dark" href={localePath(locale, casePath)}>{video.cta}</Link>
            </div>
          </div>
          <WorkflowFigure label={study.afterLabel} steps={study.after} />
        </article>
      </div>
    </section>
  );
}
