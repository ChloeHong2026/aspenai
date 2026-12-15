import Link from "next/link";
import { casePath } from "@/content/site";
import { localePath } from "@/i18n";
import { WorkflowFigure, type Localized } from "./site-ui";

const reviewClipCount = process.env.ASPENSYNC_MARKETING_REVIEW_CLIP_COUNT;
const featuredClipCount = reviewClipCount && /^[1-9]\d*$/.test(reviewClipCount) ? reviewClipCount : undefined;

export function MarketingEngineCase({ locale, t }: Localized) {
  const video = t.marketingEngine.case;
  return (
    <section className="band band--sand band--compact">
      <div className="wrap">
        <article className="case-feature marketing-case">
          <div className="case-feature__content">
            <p className="eyebrow">{video.label} · {video.business}</p>
            <h2>{featuredClipCount ? video.reviewTitle.replace("{clips}", featuredClipCount) : video.title}</h2>
            <p>{video.body}</p>
            {featuredClipCount && <p className="disclosure">{video.reviewNote}</p>}
            <div className="actions">
              <Link className="button button--dark" href={localePath(locale, casePath)}>{video.cta}</Link>
            </div>
          </div>
          <WorkflowFigure label={t.caseStudy.afterLabel} steps={t.caseStudy.after} />
        </article>
      </div>
    </section>
  );
}
