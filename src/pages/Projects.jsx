import { useState } from "react";
import ExternalLink from "../components/ExternalLink";
import PhoneMockup from "../components/PhoneMockup";
import { useMotion } from "../hooks/useMotion";
import { useLanguage } from "../i18n";
import { vitrines } from "../motion/projetos";

function BodyVisual() {
  const { ui } = useLanguage();

  return (
    <div className="visual">
      <div className="cena">
        <span className="chao" />
        <div className="anatomia">
          <img data-lado="e" src="/telas/musculos.webp" alt={ui.altBody} />
          <img data-lado="d" src="/telas/vasos.webp" alt="" />
        </div>
        <span className="divisor" />
        <span className="legenda e">{ui.muscles}</span>
        <span className="legenda d">{ui.bones}</span>
      </div>
    </div>
  );
}

function PhoneVisual() {
  const { ui } = useLanguage();
  const [screen, setScreen] = useState("cadastro");
  const screens = [
    ["cadastro", ui.screenSignup],
    ["site", ui.screenSite],
  ];

  return (
    <div className="visual">
      <div className="cena" data-tela={screen}>
        <PhoneMockup />
      </div>
      <div className="opcoes" role="group" aria-label={ui.screenLabel}>
        {screens.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={screen === id}
            onClick={() => setScreen(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

// Each project block wears the colors of the product itself.
const looks = {
  "morfos-3d": { className: "morfos", color: "#f0806c", Visual: BodyVisual },
  membrus: { className: "membrus", color: "#fbbf24", Visual: PhoneVisual },
};

export default function Projects() {
  const { ui, portfolio } = useLanguage();
  const page = useMotion(vitrines);

  return (
    <main className="pg-projetos area" ref={page}>
      {portfolio.projects.map((project, index) => {
        const { className, color, Visual } = looks[project.slug];
        return (
          <div className="tela-cheia" key={project.slug}>
            {index === 0 ? (
              <header className="cabeca">
                <h1>{ui.navProjects}</h1>
                <p className="suave">{ui.projectsIntro}</p>
              </header>
            ) : null}
            <section
              className="projeto"
              id={project.slug}
              style={{ "--marca": color }}
            >
              <div className={`painel ${className}`}>
                <div className="fala">
                  <h2>{project.name}</h2>
                  <p className="tipo">{project.eyebrow}</p>
                  <p className="resumo">{project.description}</p>
                  <ul className="pontos">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="tecnologias">
                    {project.technologies.join(", ")}
                  </p>
                  <p className="acoes">
                    <ExternalLink className="botao" href={project.links.live}>
                      {ui.openProject[project.slug]}
                    </ExternalLink>
                    <ExternalLink
                      className="codigo"
                      href={project.links.repository}
                      arrow={false}
                    >
                      {ui.viewCode}
                    </ExternalLink>
                  </p>
                </div>
                <Visual />
              </div>
            </section>
          </div>
        );
      })}
    </main>
  );
}
