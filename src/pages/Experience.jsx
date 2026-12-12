import ExperienceTimeline from "../components/ExperienceTimeline";
import { useLanguage } from "../i18n";

export default function Experience() {
  const { t, portfolio } = useLanguage();
  return (
    <div className="page">
      <header className="compact-page-heading">
        <p className="eyebrow">{t("experience")}</p>
        <h1>{t("experienceHeading")}</h1>
      </header>
      <section className="section section--page">
        <ExperienceTimeline items={portfolio.experiences} />
      </section>
    </div>
  );
}
