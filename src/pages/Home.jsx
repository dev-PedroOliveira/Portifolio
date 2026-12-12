import { Link } from "react-router-dom";
import FeaturedWorkCard from "../components/FeaturedWorkCard";
import ProjectCard from "../components/ProjectCard";
import { useLanguage } from "../i18n";

export default function Home() {
  const { t, portfolio } = useLanguage();
  const orbitItems = [
    ...portfolio.experiences,
    ...portfolio.projects.filter((project) => project.heroOrbit),
  ];
  const experienceCount = orbitItems.length;
  const orbitStep =
    experienceCount > 1 ? 24 / (experienceCount - 1) : 0;

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--pointer-x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-y",
      `${event.clientY - rect.top}px`,
    );
  };

  return (
    <>
      <section className="hero" onPointerMove={handlePointerMove}>
        <div className="hero__glow" aria-hidden="true" />
        <div className="hero__content">
          <p className="eyebrow">{t("hello")}</p>
          <h1>
            Pedro Oliveira<span>.</span>
          </h1>
          <p className="hero__role">Software Engineer · React · IA</p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/projects">
              {t("exploreProjects")} <span>↘</span>
            </Link>
            <Link className="button button--ghost" to="/experience">
              {t("viewExperience")}
            </Link>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          {orbitItems.map((item, index) => (
            <div
              className="hero__orbit"
              key={item.slug}
              style={{
                "--orbit-inset": `${index * orbitStep}%`,
                "--orbit-duration": `${12 + index * 3}s`,
                "--orbit-direction":
                  index % 2 === 0 ? "normal" : "reverse",
                "--orbit-color": item.brandAccent,
              }}
            />
          ))}
          <div className="hero__core">
            <span>PO</span>
            <small>build / learn / ship</small>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("featuredWork")}</p>
            <h2>{t("experience")}</h2>
          </div>
          <Link className="text-link" to="/experience">
            {t("viewFullExperience")} <span>↗</span>
          </Link>
        </div>
        <div className="featured-grid">
          {portfolio.experiences
            .filter((experience) => experience.featured)
            .map((experience, index) => (
              <FeaturedWorkCard
                key={experience.slug}
                experience={experience}
                index={index}
              />
            ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("featuredProject")}</p>
            <h2>{t("projects")}</h2>
          </div>
          <Link className="text-link" to="/projects">
            {t("allProjects")} <span>↗</span>
          </Link>
        </div>
        <div className="project-grid">
          {portfolio.projects
            .filter((project) => project.featured)
            .map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
        </div>
      </section>

    </>
  );
}
