import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { useMotion } from "../hooks/useMotion";
import { useLanguage } from "../i18n";
import { surgir } from "../motion/ciclo";

async function start(page, signal) {
  surgir(page, signal);

  const { logoEmPontos } = await import("../motion/nuvem");
  for (const canvas of page.querySelectorAll("canvas[data-logo]")) {
    logoEmPontos(canvas, signal, canvas.dataset.logo)
      .then(() => !signal.aborted && canvas.classList.add("pronto"))
      .catch((error) => {
        // Without WebGL, the regular logo behind the canvas stays visible.
        if (signal.aborted) return;
        console.error(error);
        canvas.parentElement.classList.add("sem-pontos");
      });
  }
}

export default function Experience() {
  const { ui, portfolio } = useLanguage();
  const { profile, experiences } = portfolio;
  const page = useMotion(start);

  return (
    <main className="pg-experiencia area" ref={page}>
      <header className="abertura">
        <h1>{ui.navExperience}</h1>
        <p className="suave">{profile.summary}</p>
      </header>
      <nav className="indice" aria-label={ui.companies}>
        {experiences.map((item) => (
          <Link key={item.slug} to={`#${item.slug}`}>
            <strong>{item.company}</strong>
            <span className="suave">{item.period}</span>
          </Link>
        ))}
      </nav>

      {experiences.map((item, index) => {
        const facts = [
          [ui.period, item.period],
          [ui.duration, item.duration],
          [ui.contract, item.employmentType],
          [ui.location, item.location],
        ];
        return (
          <section
            className="empresa"
            id={item.slug}
            key={item.slug}
            style={{ "--marca": item.pointColor }}
          >
            <div className="surge">
              <div className={index === 1 ? "vista fria" : "vista quente"}>
                <img src={item.brandLogo} alt="" />
                <canvas
                  data-logo={item.brandLogo}
                  role="img"
                  aria-label={`Logo ${item.company}`}
                />
              </div>
              <dl className="ficha">
                {facts.map(([label, value]) => (
                  <div key={label}>
                    <dt className="suave">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="surge">{item.company}</h2>
              <p className="cargo surge" style={{ "--n": 1 }}>
                {item.role}
              </p>
              <p className="resumo surge" style={{ "--n": 2 }}>
                {item.summary}
              </p>
              <div className="feitos">
                {item.details.map(([title, text], n) => (
                  <div className="surge" key={n} style={{ "--n": n % 2 }}>
                    <h3>{title}</h3>
                    <p className="suave">{text}</p>
                  </div>
                ))}
              </div>
              <ul className="tecnologias surge" aria-label={ui.technologies}>
                {item.technologies.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              {item.slug === "membrus" ? (
                <Link className="botao" to="/projects#membrus">
                  {ui.viewMembrus} <Icon name="arrow-right" />
                </Link>
              ) : null}
            </div>
          </section>
        );
      })}
    </main>
  );
}
