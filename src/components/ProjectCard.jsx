import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";
import MedicalSilhouette from "./MedicalSilhouette";

export default function ProjectCard({ project, index = 0 }) {
  const { t } = useLanguage();
  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`project-card project-card--${project.slug}`}
      aria-label={`${t("viewCase")}: ${project.name}`}
      style={{
        "--card-delay": `${index * 90}ms`,
        "--project-color": project.brandColor,
        "--project-accent": project.brandAccent,
        "--project-secondary": project.brandSecondary,
        "--project-logo": `url("${project.brandLogo ?? ""}")`,
      }}
    >
      <div className="project-card__top">
        <span>{project.eyebrow}</span>
        <span>{project.period}</span>
      </div>
      <div className="project-card__visual" aria-hidden="true">
        <span className="project-card__window">01</span>
        {project.slug === "atlas-anatomico-3d" ? (
          <MedicalSilhouette className="project-card__silhouette" />
        ) : (
          <span className="project-card__shape" />
        )}
      </div>
      <div className="project-card__body">
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul className="tag-list" aria-label={t("technologies")}>
          {project.technologies.slice(0, 5).map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
