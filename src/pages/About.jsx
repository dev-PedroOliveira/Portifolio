import { useLanguage } from "../i18n";

export default function About() {
  const { t, ui, portfolio } = useLanguage();

  return (
    <div className="page about-page">
      <header className="compact-page-heading about-heading">
        <div>
          <p className="eyebrow">{t("aboutEyebrow")}</p>
          <h1>{t("aboutTitle")}</h1>
        </div>
        <p>{portfolio.profile.summary}</p>
      </header>

      <section className="section section--page about-story">
        {ui.aboutSections.map((section) => (
          <article className="about-story__item" key={section.number}>
            <span>{section.number}</span>
            <div>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="section section--page about-build">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("focus")}</p>
            <h2>{ui.howIBuildTitle}</h2>
          </div>
        </div>
        <ol className="about-build__list">
          {ui.howIBuildItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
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

      <section className="section section--page">
        <p className="eyebrow">{t("education")}</p>
        {portfolio.education.map((education) => (
          <article className="education-card" key={education.institution}>
            <div>
              <p className="eyebrow">{education.period}</p>
              <h3>{education.degree}</h3>
              <p>{education.field}</p>
            </div>
            <strong>{education.institution}</strong>
          </article>
        ))}
      </section>
    </div>
  );
}
