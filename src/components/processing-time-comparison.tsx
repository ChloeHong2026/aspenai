import { htmlLang, type Dictionary, type Locale } from "@/i18n";

type TimingCopy = Pick<Dictionary["onboardingCase"]["timing"],
  "eyebrow" | "title" | "traditional" | "ai" | "review" | "chartTitle"
  | "chartBefore" | "chartAfter" | "chartEstimate" | "reduction" | "disclosure"
>;

export function readReviewTiming(value: string | undefined) {
  if (!value) return undefined;
  const minutes = value.split(",").map(Number);
  const [manual, ai, review] = minutes;
  if (minutes.length !== 3 || minutes.some(part => !Number.isFinite(part) || part <= 0) || manual < ai + review) {
    throw new Error("Review timings require manual, AI and review minutes on the same comparison scale.");
  }
  return { manual, ai, review };
}

export function duration(locale: Locale, value: number, unit: "hour" | "minute") {
  return new Intl.NumberFormat(htmlLang[locale], { style: "unit", unit, unitDisplay: "long" }).format(value);
}

export function processingTimeReduction(locale: Locale, beforeMinutes: number, afterMinutes: number) {
  return new Intl.NumberFormat(htmlLang[locale], { style: "percent" }).format(1 - afterMinutes / beforeMinutes);
}

export function ProcessingTimeComparison({ id, locale, timing, manual, ai, review, showTotal }: {
  id: string;
  locale: Locale;
  timing: TimingCopy;
  manual: { minutes: number; label: string };
  ai: { minutes: number; label: string };
  review: { minutes: number; label: string };
  showTotal?: boolean;
}) {
  const assistedMinutes = ai.minutes + review.minutes;
  const aiTime = duration(locale, ai.minutes, "minute");
  const reviewTime = duration(locale, review.minutes, "minute");
  const reduction = processingTimeReduction(locale, manual.minutes, assistedMinutes);

  return (
    <section className="band band--compact processing-impact" aria-labelledby={id}>
      <div className="wrap">
        <p className="eyebrow">{timing.eyebrow}</p>
        <h2 id={id}>{timing.title.replace("{minutes}", String(assistedMinutes))}</h2>
        <dl className={showTotal ? "processing-impact__metrics processing-impact__metrics--total" : "processing-impact__metrics"}>
          <div><dt>{timing.traditional}</dt><dd>{manual.label}</dd></div>
          <div><dt>{timing.ai}</dt><dd>{ai.label}</dd></div>
          <div><dt>{timing.review}</dt><dd>{review.label}</dd></div>
          {showTotal && <div><dt>{timing.chartAfter}</dt><dd>{timing.chartEstimate.replace("{time}", duration(locale, assistedMinutes, "minute"))}</dd></div>}
        </dl>

        <figure className="processing-impact__chart">
          <figcaption>{timing.chartTitle}</figcaption>
          <div className="processing-impact__row">
            <div className="processing-impact__labels">
              <span>{timing.chartBefore}</span>
              <span>{timing.chartEstimate.replace("{time}", duration(locale, manual.minutes, "minute"))}</span>
            </div>
            <div className="processing-impact__track" aria-hidden="true">
              <span className="processing-impact__manual" />
            </div>
          </div>
          <div className="processing-impact__row">
            <div className="processing-impact__labels">
              <span>{timing.chartAfter}</span>
              <span>{timing.chartEstimate.replace("{time}", duration(locale, assistedMinutes, "minute"))}</span>
            </div>
            <div className="processing-impact__track" aria-hidden="true">
              <span className="processing-impact__ai" style={{ width: `${ai.minutes / manual.minutes * 100}%` }} />
              <span className="processing-impact__review" style={{ width: `${review.minutes / manual.minutes * 100}%` }} />
            </div>
          </div>
          <ul className="processing-impact__legend">
            <li><span className="processing-impact__ai" aria-hidden="true" />{timing.ai}</li>
            <li><span className="processing-impact__review" aria-hidden="true" />{timing.review}</li>
          </ul>
        </figure>
        <p className="processing-impact__reduction">{timing.reduction.replace("{percent}", reduction)}</p>
        <p className="processing-impact__note">{timing.disclosure.replace("{ai}", aiTime).replace("{review}", reviewTime)}</p>
      </div>
    </section>
  );
}
