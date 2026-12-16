import Image from "next/image";
import Link from "next/link";
import { founderPortrait, navigation } from "@/content/site";
import { localePath } from "@/i18n";
import { asset } from "@/lib/asset";
import { InfoGrid, type Localized } from "./site-ui";

export function AboutPage({ locale, t }: Localized) {
  const { story, founder, belief, mission } = t.about;

  return (
    <>
      <section className="band about-story" aria-labelledby="about-story-title">
        <div className="wrap about-story__layout">
          <div>
            <p className="eyebrow">{story.label}</p>
            <h1 id="about-story-title">{story.title}</h1>
          </div>
          <div className="about-story__copy">
            <p className="about-story__lead">{story.lead}</p>
            <p>{story.background}</p>
            <p className="about-story__question">{story.questionLead} <strong>{story.question}</strong></p>
            {story.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <p className="about-story__signature">
              <strong>{founder.name}</strong><br />
              <span>{founder.role}</span>
            </p>
          </div>
        </div>
      </section>
      <section className="band band--sand about-founder" aria-labelledby="about-founder-title" id="founder">
        <div className="wrap">
          <div className="about-founder__layout">
            <figure className="about-founder__portrait">
              <Image
                src={asset(founderPortrait.src)}
                width={founderPortrait.width}
                height={founderPortrait.height}
                alt={founder.portraitAlt}
              />
            </figure>
            <div className="about-founder__intro">
              <p className="eyebrow">{founder.label}</p>
              <h2 id="about-founder-title">{founder.name}</h2>
              <p className="about-founder__role">{founder.role}</p>
              {founder.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <InfoGrid items={founder.experience} />
        </div>
      </section>
      <section className="band about-belief" aria-labelledby="about-belief-title">
        <div className="wrap">
          <p className="eyebrow">{belief.label}</p>
          <h2 id="about-belief-title">{belief.title}</h2>
          <p className="about-belief__body">{belief.body}</p>
        </div>
      </section>
      <section className="band about-mission" aria-labelledby="about-mission-title">
        <div className="wrap editorial">
          <div>
            <p className="eyebrow">{mission.label}</p>
            <h2 id="about-mission-title">{mission.title}</h2>
          </div>
          <div>
            {mission.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <Link className="button button--dark" href={localePath(locale, navigation.contact)}>{t.shared.consultation.cta}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
