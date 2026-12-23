// Movimento preso à rolagem: a página rola normalmente e cada elemento entra, cresce, encolhe e sai no seu próprio ritmo.
import { curva, limitar, mix, semMovimento } from "./ciclo";

// Personalidade de cada elemento. entra/sai: [x em px, y em px, escala]; atraso: quando começa (0 a 0.5).
const jeitos = {
  nome: { entra: [0, 160, 2.3], sai: [-40, -130, 1.35], atraso: 0, saida: 0.1 },
  cargo: { entra: [-150, 0, 1], sai: [-190, 0, 1], atraso: 0.2, saida: 0 },
  periodo: { entra: [190, 0, 1], sai: [170, -30, 1], atraso: 0.28, saida: 0.05 },
  resumo: { entra: [0, 70, 0.96], sai: [0, -60, 0.94], atraso: 0.22, saida: 0.16 },
  item0: { entra: [-60, 90, 1], sai: [-110, 20, 1], atraso: 0.32, saida: 0.12 },
  item1: { entra: [50, 120, 1], sai: [-60, 60, 1], atraso: 0.4, saida: 0.2 },
  item2: { entra: [-20, 150, 1], sai: [40, 100, 1], atraso: 0.48, saida: 0.28 },
  etiqueta: { entra: [0, 0, 0.2], sai: [0, 0, 1.8], atraso: 0.45, saida: 0 },
  esquerda: { entra: [-40, 70, 0.97], atraso: 0 },
  direita: { entra: [40, 110, 0.97], atraso: 0.1 },
  sobe: { entra: [0, 90, 1], atraso: 0 },
  cresce: { entra: [0, 40, 0.55], atraso: 0 },
};

// Posição das duas luzes do fundo (centro em % da tela, tamanho) no rosto e em cada experiência.
const luzes = {
  sol: [[-5, -27, 1], [70, -6, 1.25], [-28, -40, 0.9], [104, -30, 1.05]],
  lua: [[96, 122, 1], [128, 160, 0.8], [74, 108, 1.3], [8, 128, 1.1]],
};

export function movimento(pagina, signal) {
  if (semMovimento) return;
  const $ = (s, raiz = pagina) => [...raiz.querySelectorAll(s)];

  const topo = pagina.querySelector(".topo");
  const [nome1, nome2] = $("h1 span", topo), lados = $(".lado", topo);
  const capitulos = $(".experiencia").map((el) => ({ el, entra: 0, sai: 0, partes: $("[data-mov]", el) }));
  const soltos = $("[data-mov]").filter((el) => !el.closest(".experiencia")).map((el) => ({ el, v: 0 }));
  const sol = pagina.querySelector(".sol"), lua = pagina.querySelector(".lua");
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  addEventListener("pointermove", (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; }, { passive: true, signal });

  const aplicar = (el, x, y, escala, opacidade) => {
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${escala.toFixed(3)})`;
    el.style.opacity = opacidade.toFixed(3);
    el.style.visibility = opacidade < 0.004 ? "hidden" : "";
  };
  const posicaoNatural = (el) => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };

  let antes = performance.now(), topoV = 0, cena = 0;
  const quadro = (agora) => {
    if (signal.aborted) return;
    const dt = Math.min((agora - antes) / 1000, 0.05), segue = 1 - Math.exp(-11 * dt), h = innerHeight;
    const estreito = innerWidth <= 860 ? 0.45 : 1;
    antes = agora;
    mouse.sx = mix(mouse.sx, mouse.x, segue * 0.5);
    mouse.sy = mix(mouse.sy, mouse.y, segue * 0.5);

    // Abertura: o nome se abre para os lados enquanto o rosto se desfaz.
    topoV = mix(topoV, limitar(scrollY / (h * 0.85)), segue);
    const w = innerWidth, t = topoV;
    aplicar(nome1, -t * w * 0.2, t * h * 0.25, 1 + t * 0.35, 1 - curva(t * 1.3));
    aplicar(nome2, t * w * 0.2, t * h * 0.1, 1 + t * 0.2, 1 - curva(t * 1.15));
    aplicar(lados[0], -t * 160, t * h * 0.2, 1 - t * 0.2, 1 - curva(t * 1.8));
    aplicar(lados[1], t * 120, -t * 90, 1, 1 - curva(t * 2.2));

    let etapa = 0;
    capitulos.forEach((c, i) => {
      const r = c.el.getBoundingClientRect();
      c.entra = mix(c.entra, limitar((0.95 * h - r.top) / (1.05 * h)), segue);
      c.sai = mix(c.sai, limitar((-r.top - (r.height - h) + 0.22 * h) / (0.8 * h)), segue);
      etapa += limitar((h - r.top) / (1.1 * h));
      if (r.top > h * 1.2 || r.bottom < -h * 0.2) return;
      const ultimo = i === capitulos.length - 1;
      c.partes.forEach((el, n) => {
        const j = jeitos[el.dataset.mov], a = 1 - curva((c.entra - j.atraso) / (1 - 0.48));
        const b = curva((c.sai - j.saida) / 0.7) * (ultimo ? 0.6 : 1);
        let x = (j.entra[0] * a + j.sai[0] * b) * estreito, y = (j.entra[1] * a + j.sai[1] * b) * estreito;
        const escala = mix(1, estreito < 1 ? mix(1, j.entra[2], 0.4) : j.entra[2], a) * mix(1, j.sai[2], b);
        if (el.dataset.mov === "etiqueta") {
          // As tecnologias flutuam em volta do logo, cada uma na sua profundidade.
          const fundo = 0.5 + ((n * 37) % 10) / 10;
          x += Math.sin(agora / 1700 + n * 1.9) * 9 - mouse.sx * 70 * fundo;
          y += Math.cos(agora / 1400 + n * 2.7) * 11 - mouse.sy * 50 * fundo - c.sai * 260 * fundo + a * 160 * fundo;
        }
        aplicar(el, x, y, escala, (1 - a) * (1 - b));
      });
      // As palavras são lidas a cada quadro porque mudam com o idioma.
      const palavras = c.el.querySelectorAll("[data-palavras] span"), lidas = curva((c.entra - 0.3) / 0.62) * (palavras.length + 4);
      palavras.forEach((p, k) => (p.style.opacity = mix(0.16, 1, limitar((lidas - k) / 4)).toFixed(2)));
    });

    for (const s of soltos) {
      const j = jeitos[s.el.dataset.mov], y = posicaoNatural(s.el) - scrollY;
      s.v = mix(s.v, limitar((h * 0.98 - y) / (h * 0.5)), segue);
      // No fim da página não há mais rolagem, então tudo termina de entrar.
      if (scrollY + h > document.documentElement.scrollHeight - 8) s.v = mix(s.v, 1, segue);
      const a = 1 - curva((s.v - j.atraso) / (1 - j.atraso));
      aplicar(s.el, j.entra[0] * a * estreito, j.entra[1] * a, mix(1, j.entra[2], a), 1 - a * a);
    }

    cena = mix(cena, etapa, segue * 0.6);
    const i = Math.min(Math.floor(cena), luzes.sol.length - 2), f = curva(cena - i);
    for (const [el, chave] of [[sol, luzes.sol], [lua, luzes.lua]]) {
      const [x, y, s] = chave[i].map((v, k) => mix(v, chave[i + 1][k], f));
      const deriva = Math.sin(agora / 4200 + (el === sol ? 0 : 2)) * 1.4;
      el.style.transform = `translate3d(calc(${(x + mouse.sx * 3).toFixed(2)}vw - 50%), calc(${(y + deriva + mouse.sy * 3).toFixed(2)}svh - 50%), 0) scale(${s.toFixed(3)})`;
    }
    requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);
}
