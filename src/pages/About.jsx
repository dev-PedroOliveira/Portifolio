import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { aboutTranslations, chapterColors } from "../i18n/about";
import { useMotion } from "../hooks/useMotion";
import { useLanguage } from "../i18n";
import { surgir } from "../motion/ciclo";

async function start(page, signal) {
  surgir(page, signal);
  const { demonstracoes, historia, lente } = await import("../motion/sobre");
  if (signal.aborted) return;
  lente(page.querySelector(".inicio"), signal);
  demonstracoes(page, signal);
  historia(page.querySelector(".historia"), signal);
}

const themeColors = ["#ff7f45", "#74afff", "#6ee0b8", "#f3e6d6"];

// One column of the rolling date. Consecutive repeated values stay still.
function Roller({ values }) {
  const unique = [];
  const stops = values.map((value, index) => {
    if (index === 0 || value !== values[index - 1]) unique.push(value);
    return unique.length - 1;
  });

  return (
    <span className="rolo" data-paradas={stops.join()}>
      <span>
        {unique.map((value, index) => (
          <span key={index}>{value}</span>
        ))}
      </span>
    </span>
  );
}

function ThemeDemo({ text, color, onChange }) {
  return (
    <div className="demo">
      <div className="amostra" aria-hidden="true">
        <b />
        <span />
        <span />
        <em>{text.save}</em>
      </div>
      <div className="tokens" role="group" aria-label={text.themeLabel}>
        {themeColors.map((value, index) => (
          <button
            key={value}
            type="button"
            style={{ "--c": value }}
            aria-label={text.colorNames[index]}
            aria-pressed={value === color}
            onClick={() => onChange(value)}
          />
        ))}
        <span className="suave">{text.themeHint}</span>
      </div>
    </div>
  );
}

function PhoneDemo({ text }) {
  return (
    <div className="demo fone">
      <output aria-live="off">+</output>
      <p>
        {Object.entries(text.phoneStates).map(([state, label]) => (
          <span key={state} data-estado={state} hidden={state !== "digitando"}>
            {label}
          </span>
        ))}
      </p>
    </div>
  );
}

function TestsDemo({ text }) {
  return (
    <div className="demo testes">
      <ul>
        {text.tests.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
      <button type="button">{text.runAgain}</button>
    </div>
  );
}

function Facts({ title, rows, order }) {
  return (
    <div className="surge" style={{ "--n": order }}>
      <h2>{title}</h2>
      <dl>
        {rows.map(([label, value, note], index) => (
          <div key={index}>
            <dt className="suave">{label}</dt>
            <dd>
              {value}
              {note ? <span className="suave">{note}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function About() {
  const { language, ui, portfolio } = useLanguage();
  const text = aboutTranslations[language];
  const page = useMotion(start);
  const [color, setColor] = useState(themeColors[0]);
  const demos = [
    <ThemeDemo text={text} color={color} onChange={setColor} />,
    <PhoneDemo text={text} />,
    <TestsDemo text={text} />,
  ];

  return (
    <main className="pg-sobre" ref={page} style={{ "--tema": color }}>
      <section className="inicio area">
        <div className="frase">
          <h1>{text.statement}</h1>
          <div className="por-dentro" aria-hidden="true">
            <div className="copia">{text.statement}</div>
          </div>
        </div>
        <p>{text.intro}</p>
      </section>

      <section className="historia">
        <div className="quadro-fixo">
          <canvas aria-hidden="true" />
          <div className="area">
            <nav className="trilho" aria-label={text.chaptersLabel}>
              <i />
              {text.chapters.map((chapter, index) => (
                <button
                  key={index}
                  type="button"
                  title={chapter.title}
                  aria-label={`${chapter.month} ${chapter.year}: ${chapter.title}`}
                />
              ))}
            </nav>
            <div className="conta">
              <h2>{text.storyTitle}</h2>
              <div>
                <p className="data" aria-hidden="true">
                  <Roller values={text.chapters.map((item) => item.month)} />
                  <Roller values={text.chapters.map((item) => item.year)} />
                </p>
                <div className="capitulos">
                  {text.chapters.map((chapter, index) => (
                    <article
                      className="capitulo"
                      key={index}
                      data-cor={chapterColors[index]}
                    >
                      <h3>{chapter.title}</h3>
                      <p className="suave">{chapter.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bloco-pagina area">
        <h2 className="surge">{text.workTitle}</h2>
        <div className="provas">
          {text.principles.map((principle, index) => (
            <article className="prova surge" key={index} style={{ "--n": index }}>
              {demos[index]}
              <h3>{principle.title}</h3>
              <p className="suave">{principle.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bloco-pagina area dados">
        <Facts title={text.studiesTitle} rows={text.studies} order={0} />
        <Facts
          title={ui.tools}
          rows={portfolio.skills.map((group) => [
            group.title,
            group.items.join(", "),
          ])}
          order={1}
        />
      </section>

      <nav className="portas area" aria-label={text.nextLabel}>
        <Link to="/experience">
          {text.seeExperience} <Icon name="arrow-right" />
        </Link>
        <Link to="/projects">
          {text.seeProjects} <Icon name="arrow-right" />
        </Link>
      </nav>
    </main>
  );
}
