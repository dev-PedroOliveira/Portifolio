import ProjectCard from "../components/ProjectCard";
import { useLanguage } from "../i18n";

export default function Projects() {
  const { t, portfolio } = useLanguage();

  return (
    <div className="page">
      <header className="compact-page-heading">
        <p className="eyebrow">{t("projects")}</p>
        <h1>{t("projectsHeading")}</h1>
      </header>
      <section className="section section--page">
        <div className="project-grid project-grid--page">
          {portfolio.projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="section section--page">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("skills")}</p>
            <h2>{t("skillsHeading")}</h2>
          </div>
        </div>
        <div className="skills-grid">
          {portfolio.skills.map((group) => (
            <article key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
