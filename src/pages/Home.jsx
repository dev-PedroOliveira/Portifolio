import { Link } from "react-router-dom";
import ExternalLink from "../components/ExternalLink";
import Icon from "../components/Icon";
import PhoneMockup from "../components/PhoneMockup";
import { useMotion } from "../hooks/useMotion";
import { useLanguage } from "../i18n";
import { aquecer } from "../motion/ciclo";
import { etapas } from "../motion/etapas";
import { movimento } from "../motion/movimento";
import { blocos } from "../motion/projetos";

const loadCloud = () => import("../motion/nuvem");
// On a direct visit, fetch the points while React is still building the page.
if (location.pathname === "/") loadCloud().catch(() => {});

async function start(page, signal) {
  const etapa = etapas([...page.querySelectorAll(".experiencia")]);
  movimento(page, signal, etapa);
  blocos(page, signal);
  aquecer(page.querySelector(".blocos"), signal);

  const canvas = page.querySelector("canvas");
  try {
    const { nuvem } = await loadCloud();
    await nuvem(canvas, signal, {
      titulo: page.querySelector("h1"),
      logos: canvas.dataset.logos.split(","),
      etapa,
    });
    if (!signal.aborted) canvas.classList.add("pronto");
  } catch (error) {
    // Without WebGL the page still works, just without the points.
    if (signal.aborted) return;
    canvas.classList.add("falhou");
    console.error(error);
  }
}

const words = (text) =>
  text.split(" ").map((word, index) => (
    <span key={index}>{index ? ` ${word}` : word}</span>
  ));

const visuals = {
  "morfos-3d": { className: "morfos", motion: "esquerda", tools: 4 },
  membrus: { className: "membrus", motion: "direita", tools: 4 },
};

function ProjectVisual({ slug }) {
  const { ui } = useLanguage();

  if (slug === "membrus") return <PhoneMockup />;

  return (
    <>
      <div className="corpo">
        <img src="/telas/musculos.webp" alt={ui.altBody} />
        <div className="raio-x">
          <img src="/telas/vasos.webp" alt="" />
        </div>
      </div>
      <span className="aro" />
    </>
  );
}

export default function Home() {
  const { ui, portfolio } = useLanguage();
  const { profile, experiences, projects, skills } = portfolio;
  const page = useMotion(start);
  const tools = [...skills[1].items, ...skills[2].items.slice(0, 2)];

  return (
    <main className="pg-inicio" ref={page}>
      <div className="universo">
        <div className="camada" aria-hidden="true">
          <div className="fundo">
            <div className="sol" />
            <div className="lua" />
          </div>
        </div>
        <div className="palco">
          <div className="camada">
            <canvas
              role="img"
              aria-label={ui.altPoints}
              data-logos={experiences.map((item) => item.brandLogo).join()}
            />
          </div>
          <header className="topo">
            <h1>
              <span>Pedro</span> <span>Oliveira</span>
            </h1>
            <p className="lado e">{ui.tagline}</p>
            <p className="lado d suave">{profile.headline}</p>
          </header>
          <div id="experience">
            {experiences.map((item) => (
              <section
                className="experiencia area"
                key={item.slug}
                style={{ "--marca": item.pointColor }}
              >
                <div className="quadro-fixo">
                  <div className="texto">
                    <h2 data-mov="nome">{item.company}</h2>
                    <p className="cargo" data-mov="linha">
                      <strong data-mov="cargo">{item.role}</strong>
                      <span className="suave" data-mov="periodo">
                        {item.period}
                      </span>
                    </p>
                    <p data-mov="resumo" data-palavras>
                      {words(item.summary)}
                    </p>
                    <ul className="suave">
                      {item.highlights.slice(0, 3).map((highlight, index) => (
                        <li key={index} data-mov={`item${index}`}>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <Link
                      className="mais"
                      data-mov="item2"
                      to={`/experience#${item.slug}`}
                    >
                      {ui.viewDetails} <Icon name="arrow-right" />
                    </Link>
                  </div>
                  {item.technologies.slice(0, 4).map((name, index) => (
                    <span className="etiqueta" data-mov="etiqueta" key={index}>
                      {name}
                    </span>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      <section className="projetos area" id="projects">
        <h2>{ui.personalProjects}</h2>
        <div className="blocos">
          {projects.map((project) => {
            const visual = visuals[project.slug];
            return (
              <article
                className="bloco"
                data-mov={visual.motion}
                key={project.slug}
              >
                <div className={`vista ${visual.className}`}>
                  <ProjectVisual slug={project.slug} />
                </div>
                <div className="info">
                  <h3>{project.name}</h3>
                  <p className="suave">{project.summary}</p>
                  <p className="tecnologias">
                    {project.mainTools.join(", ")}
                  </p>
                  <p className="acoes">
                    <Link to={`/projects#${project.slug}`}>
                      {ui.viewDetails} <Icon name="arrow-right" />
                    </Link>
                    <ExternalLink href={project.links.live}>
                      {ui.openProject[project.slug]}
                    </ExternalLink>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="final area">
        <div className="quadro faixa">
          <div data-mov="sobe">
            <h2>{ui.howIBuildTitle}</h2>
            <ul className="metodo suave">
              {ui.howIBuildItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div data-mov="sobe">
            <h2>{ui.tools}</h2>
            <ul className="ferramentas">
              {tools.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
