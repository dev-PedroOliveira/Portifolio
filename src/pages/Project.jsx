import { Link, Navigate, useParams } from "react-router-dom";
import MedicalSilhouette from "../components/MedicalSilhouette";
import { useLanguage } from "../i18n";

export default function Project() {
  const { t, portfolio } = useLanguage();
  const { slug } = useParams();
  const project = portfolio.projects.find((item) => item.slug === slug);

  if (!project) {
    return <Navigate replace to="/projects" />;
  }

  return (
    <div
      className={`page project-page project-page--${project.slug}`}
      style={{
        "--project-color": project.brandColor,
        "--project-accent": project.brandAccent,
        "--project-secondary": project.brandSecondary,
      }}
    >
      <header className="compact-page-heading project-page-heading">
        <div>
          <p className="eyebrow">{project.eyebrow}</p>
          <h1>{project.name}</h1>
        </div>
        <p>{project.description}</p>
      </header>

      <section className="project-detail">
        <div className="project-detail__visual">
          <span>{t("casePrefix")} / {project.period}</span>
          <strong>{project.name}</strong>
          {project.slug === "atlas-anatomico-3d" ? (
            <MedicalSilhouette className="project-detail__silhouette" />
          ) : (
            <div className="project-detail__shape" />
          )}
        </div>

        <div className="project-detail__content">
          <div className="detail-block">
            <p className="eyebrow">{t("challenge")}</p>
            <p>{project.challenge}</p>
          </div>
          <div className="detail-block">
            <p className="eyebrow">{t("solution")}</p>
            <p>{project.solution}</p>
          </div>
          <div className="detail-block">
            <p className="eyebrow">{t("impact")}</p>
            <p>{project.impact}</p>
          </div>
        </div>
      </section>

      <section className="section section--page">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("architecture")}</p>
            <h2>{t("architectureHeading")}</h2>
          </div>
        </div>
        <div className="architecture-grid">
          {project.architecture.map((item, index) => (
            <article key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
        <div className="project-detail__actions">
          {project.links.live ? (
            <a
              className="button button--primary"
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
            >
              {t("viewProduct")} <span>↗</span>
            </a>
          ) : null}
          {project.links.repository ? (
            <a
              className="button button--ghost"
              href={project.links.repository}
              target="_blank"
              rel="noreferrer"
            >
              {t("viewCode")} <span>↗</span>
            </a>
          ) : null}
          <Link className="text-link" to="/projects">
            {t("backProjects")} <span>↙</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
