import { useLanguage } from "../i18n";

export default function ExperienceTimeline({ items, compact = false }) {
  const { t } = useLanguage();
  return (
    <ol className={compact ? "timeline timeline--compact" : "timeline"}>
      {items.map((experience) => (
        <li
          className="timeline__item"
          id={experience.slug}
          key={experience.slug}
        >
          <div className="timeline__rail">
            <span className={experience.current ? "dot dot--current" : "dot"} />
          </div>
          <article
            className={`experience-card experience-card--${experience.slug}`}
            style={{
              "--brand-color": experience.brandColor,
              "--brand-text": experience.brandText,
              "--brand-accent": experience.brandAccent,
              "--brand-logo": `url("${experience.brandLogo}")`,
            }}
          >
            <div className="experience-card__header">
              <div>
                <p className="eyebrow">{experience.employmentType}</p>
                <h2>{experience.role}</h2>
                <h3>{experience.company}</h3>
              </div>
              <div className="experience-card__meta">
                <span>{experience.period}</span>
                <span>{experience.location}</span>
              </div>
            </div>
            <p className="experience-card__summary">{experience.summary}</p>
            {!compact ? (
              <>
                <ul className="experience-card__highlights">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <ul className="tag-list" aria-label={t("technologies")}>
                  {experience.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
