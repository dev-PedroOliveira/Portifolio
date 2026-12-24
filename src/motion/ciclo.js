// Peças comuns das animações. Tudo recebe um signal e para sozinho quando a página é trocada.
export const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const curva = (v) => { const t = limitar(v); return t * t * (3 - 2 * t); };
export const mix = (a, b, t) => a + (b - a) * t;
export const seguir = (atual, alvo, taxa, dt) => mix(atual, alvo, 1 - Math.exp(-taxa * dt));

export const aoSair = (signal, fn) => signal.addEventListener("abort", fn, { once: true });

export function observar(el, signal, aoMudar, opcoes) {
  // Com a página ocupada podem chegar vários avisos juntos: vale o mais recente.
  const o = new IntersectionObserver((avisos) => aoMudar(avisos.at(-1).isIntersecting, o), opcoes);
  o.observe(el);
  aoSair(signal, () => o.disconnect());
}

export function aoMedir(el, signal, fn) {
  const o = new ResizeObserver(fn);
  o.observe(el);
  aoSair(signal, () => o.disconnect());
  fn();
}

// A primeira vez que o navegador desenha um trecho pesado custa alguns quadros. Aqui isso acontece com uma cópia
// quase transparente dele, num momento em que ninguém está rolando, para a página não travar quando chegar no verdadeiro.
let aquecido = false;
export async function aquecer(el, signal) {
  await Promise.allSettled([...el.querySelectorAll("img")].map((img) => img.decode()));
  let ultima = scrollY, paradoDesde = performance.now();
  const relogio = setInterval(() => {
    const agora = performance.now();
    if (scrollY !== ultima) { ultima = scrollY; paradoDesde = agora; }
    const chegou = el.getBoundingClientRect().top < innerHeight;
    if (aquecido || chegou || signal.aborted) return clearInterval(relogio);
    if (agora - paradoDesde < 700) return;
    aquecido = true;
    clearInterval(relogio);
    const copia = el.cloneNode(true);
    copia.inert = true;
    copia.classList.add("aquecendo");
    copia.style.width = `${el.offsetWidth}px`;
    el.closest("main").append(copia);
    let quadros = 0;
    const passo = () => (++quadros < 12 && !signal.aborted ? requestAnimationFrame(passo) : copia.remove());
    requestAnimationFrame(passo);
  }, 100);
}

// Roda um quadro por vez, só enquanto o elemento está na tela. quadro(segundos, agora)
export function enquantoVisivel(el, signal, quadro) {
  let visivel = false, antes = 0;
  const passo = (agora) => {
    if (!visivel || signal.aborted) return;
    quadro(limitar((agora - antes) / 1000, 0, 0.05), agora);
    antes = agora;
    requestAnimationFrame(passo);
  };
  observar(el, signal, (dentro) => {
    const estava = visivel;
    visivel = dentro;
    if (visivel && !estava) { antes = performance.now(); requestAnimationFrame(passo); }
  });
}

// Mostra cada parte com um leve deslize quando ela entra na tela.
export function surgir(raiz, signal) {
  for (const el of raiz.querySelectorAll(".surge")) observar(el, signal, (dentro, o) => {
    if (!dentro) return;
    el.classList.add("visto");
    o.disconnect();
  }, { rootMargin: "0px 0px -8% 0px" });
}
