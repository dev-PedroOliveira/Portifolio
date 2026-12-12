import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";

export default function FeaturedWorkCard({ experience, index }) {
  const { t } = useLanguage();
  return (
    <Link
      to={`/experience#${experience.slug}`}
      className={`featured-card featured-card--${experience.slug}`}
      aria-label={`${t("viewExperience")}: ${experience.company}`}
      style={{
        "--card-delay": `${index * 90}ms`,
        "--brand-color": experience.brandColor,
        "--brand-text": experience.brandText,
        "--brand-accent": experience.brandAccent,
        "--brand-logo": `url("${experience.brandLogo}")`,
      }}
    >
      <div className="featured-card__top">
        <span>{experience.employmentType}</span>
        <span>{experience.period}</span>
      </div>
      <div className="featured-card__body">
        <p className="eyebrow">{experience.company}</p>
        <h3>{experience.role}</h3>
        <p>{experience.summary}</p>
        <ul className="tag-list" aria-label={t("technologies")}>
          {experience.technologies.slice(0, 4).map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
