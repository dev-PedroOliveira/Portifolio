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
