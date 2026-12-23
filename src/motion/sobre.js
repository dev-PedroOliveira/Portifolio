// Página Sobre: a lente da abertura, a história em pontos que mudam de forma e as demonstrações.
import * as THREE from "three";
import { aoMedir, aoSair, curva, enquantoVisivel, limitar, mix, observar, seguir, semMovimento } from "./ciclo";

// ---- Abertura: uma lente mostra como a frase é feita por dentro.
export function lente(area, signal) {
  const dentro = area.querySelector(".por-dentro"), alvo = { x: 0, y: 0, ativo: false }, m = { x: null, y: 0 };
  area.addEventListener("pointermove", (e) => {
    const r = dentro.getBoundingClientRect();
    Object.assign(alvo, { x: e.clientX - r.left, y: e.clientY - r.top, ativo: true });
  });
  for (const saida of ["pointerleave", "pointercancel"]) area.addEventListener(saida, () => (alvo.ativo = false));
  enquantoVisivel(area, signal, (dt, agora) => {
    const w = dentro.clientWidth, h = dentro.clientHeight, t = semMovimento ? 0.9 : agora / 2600;
    const x = alvo.ativo ? alvo.x : w * (0.5 + Math.sin(t) * (w < 760 ? 0.24 : 0.34)), y = alvo.ativo ? alvo.y : h * (0.5 + Math.sin(t * 1.7) * 0.1);
    m.x = m.x === null ? x : seguir(m.x, x, 8, dt);
    m.y = seguir(m.y || y, y, 8, dt);
    dentro.style.clipPath = `circle(${Math.max(74, Math.min(w * 0.12, 150)).toFixed(0)}px at ${m.x.toFixed(1)}px ${m.y.toFixed(1)}px)`;
  });
}

// ---- Formas da história. Cada uma devolve posições e cores para o mesmo número de pontos.
const TOTAL = 32000;
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const vazia = () => ({ pos: new Float32Array(TOTAL * 3), cor: new Uint8Array(TOTAL * 4) });
const por = (f, n, p, c, luz = 1) => { f.pos.set(p, n * 3); f.cor.set([...c.map((v) => Math.min(255, v * luz)), 255], n * 4); };

// Camadas desenhadas em 2D e empilhadas em profundidade. camada: [desenhar, z, espessura, peso]
function emCamadas(L, A, altura, camadas) {
  const f = vazia(), sacos = camadas.map(([desenhar, z, espessura, peso = 1]) => {
    const tela = Object.assign(document.createElement("canvas"), { width: L, height: A }), ctx = tela.getContext("2d", { willReadFrequently: true });
    desenhar(ctx);
    const px = ctx.getImageData(0, 0, L, A).data, dentro = [];
    for (let i = 0; i < L * A; i++) if (px[i * 4 + 3] > 140) dentro.push(i);
    return { px, dentro, z, espessura, peso: dentro.length * peso };
  });
  const soma = sacos.reduce((s, c) => s + c.peso, 0), e = altura / A;
  for (let n = 0; n < TOTAL; n++) {
    let r = Math.random() * soma, k = 0;
    while (k < sacos.length - 1 && r > sacos[k].peso) r -= sacos[k++].peso;
    const { px, dentro, z, espessura } = sacos[k], i = dentro[(Math.random() * dentro.length) | 0], x = i % L, y = (i / L) | 0, p = Math.random();
    por(f, n, [(x + Math.random() - L / 2) * e, (A / 2 - y - Math.random()) * e, z + (p - 0.5) * espessura], [px[i * 4], px[i * 4 + 1], px[i * 4 + 2]], 0.6 + p * 0.45);
  }
  return f;
}

// SHIFTING: tipografia e cores, as peças de um design system.
const tipografia = () => emCamadas(520, 520, 2.75, [
  [(c) => { c.fillStyle = "#f3e6d6"; c.font = '430px "Instrument Serif"'; c.textAlign = "center"; c.fillText("Aa", 260, 330); }, 0, 0.42],
  [(c) => ["#4bbfd3", "#2f67d8", "#f3e6d6", "#ff7f45"].forEach((cor, i) => { c.fillStyle = cor; c.beginPath(); c.arc(98 + i * 108, 446, 40, 0, 7); c.fill(); }), 0.12, 0.3, 1.3],
]);

// Membrus: um celular com o cadastro de membros.
const celular = () => {
  const caixa = (c, cor, x, y, w, h, r) => { c.fillStyle = cor; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  return emCamadas(300, 600, 2.85, [
    [(c) => { c.strokeStyle = "#cfe0ff"; c.lineWidth = 13; c.beginPath(); c.roundRect(10, 10, 280, 580, 46); c.stroke(); }, 0, 0.2, 2.2],
    [(c) => caixa(c, "#0c2a80", 22, 22, 256, 556, 34), -0.04, 0.02, 0.35],
    [(c) => { caixa(c, "#529bff", 42, 74, 216, 150, 20); caixa(c, "#fbbf24", 42, 500, 216, 46, 23); }, 0.14, 0.05, 1.2],
    [(c) => [262, 340, 418].forEach((y) => { c.fillStyle = "#fbbf24"; c.beginPath(); c.arc(70, y + 26, 25, 0, 7); c.fill(); caixa(c, "#ffffff", 112, y + 8, 142, 13, 6); caixa(c, "#9cc2ff", 112, y + 32, 96, 11, 5); }), 0.24, 0.04, 1.8],
    [(c) => { caixa(c, "#ffffff", 62, 104, 150, 18, 8); caixa(c, "#dbe9ff", 62, 138, 172, 11, 5); caixa(c, "#dbe9ff", 62, 160, 120, 11, 5); }, 0.24, 0.03, 1.8],
  ]);
};

// Neo4j: nós ligados por relações.
const grafo = () => {
  const f = vazia(), verde = rgb("#6ee0b8"), azul = rgb("#5b9cf0"), claro = rgb("#eef4f2");
  const nos = [[0, 0.05, 0.1, 0.33, verde], [-0.95, 0.72, -0.2, 0.2, azul], [0.35, 1.12, 0.25, 0.18, claro], [1.05, 0.5, -0.35, 0.22, azul], [0.95, -0.62, 0.3, 0.19, verde], [0.05, -1.12, -0.2, 0.23, azul], [-0.98, -0.52, 0.35, 0.2, claro], [-0.35, 0.5, 0.75, 0.13, verde], [0.4, -0.35, -0.8, 0.14, claro]];
  const ligas = [[0, 1], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [0, 8], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 1], [7, 2], [8, 4]];
  for (let n = 0; n < TOTAL; n++) {
    if (n % 4) {
      const no = nos[n % 9 < 2 ? 0 : (Math.random() * nos.length) | 0], y = Math.random() * 2 - 1, a = Math.random() * 6.283, s = Math.sqrt(1 - y * y), d = [s * Math.cos(a), y, s * Math.sin(a)];
      por(f, n, d.map((v, i) => no[i] + v * no[3]), no[4], limitar(0.62 + d[1] * 0.3 + d[2] * 0.3 - d[0] * 0.15, 0.25, 1.15));
    } else {
      const [a, b] = ligas[(Math.random() * ligas.length) | 0].map((i) => nos[i]), t = Math.random();
      por(f, n, [0, 1, 2].map((i) => mix(a[i], b[i], t) + (Math.random() - 0.5) * 0.022), claro, 0.62);
    }
  }
  return f;
};

// Luma Health: um coração com o traço do batimento.
const coracao = () => {
  const f = vazia(), a = rgb("#ff6600"), b = rgb("#ffc24d"), branco = rgb("#fff6ea");
  const fora = (x, y, z) => { const q = x * x + 2.25 * z * z + y * y - 1; return q * q * q - x * x * y ** 3 - 0.1125 * z * z * y ** 3 > 0; };
  const traco = [[-1.75, 0], [-0.72, 0], [-0.52, 0.16], [-0.36, -0.12], [-0.12, 0.72], [0.14, -0.62], [0.34, 0.2], [0.5, 0], [1.75, 0]];
  for (let n = 0; n < TOTAL; n++) {
    if (n % 9 === 0) {
      const k = Math.random() * (traco.length - 1), i = k | 0, t = k - i;
      por(f, n, [mix(traco[i][0], traco[i + 1][0], t), mix(traco[i][1], traco[i + 1][1], t) + 0.05, 0.86].map((v) => v + (Math.random() - 0.5) * 0.045), branco);
      continue;
    }
    const y = Math.random() * 2 - 1, g = Math.random() * 6.283, s = Math.sqrt(1 - y * y), d = [s * Math.cos(g), y, s * Math.sin(g)];
    let r0 = 0, r1 = 1.6;
    for (let i = 0; i < 14; i++) { const r = (r0 + r1) / 2; if (fora(d[0] * r, d[1] * r, d[2] * r)) r1 = r; else r0 = r; }
    const luz = limitar(0.55 + d[1] * 0.3 + d[2] * 0.42 - d[0] * 0.25, 0.22, 1.1), t = limitar(d[1] * 0.6 + 0.35);
    por(f, n, d.map((v, i) => v * r0 * 1.08 - (i === 1 ? 0.1 : 0)), a.map((v, i) => mix(v, b[i], t)), luz);
  }
  return f;
};

// Morfos 3D: o corpo do próprio app, metade músculos, metade ossos.
async function corpo() {
  const [musculos, ossos] = await Promise.all(["/telas/musculos.webp", "/telas/ossos.webp"].map(async (src) => { const i = new Image(); i.src = src; await i.decode(); return i; }));
  const f = emCamadas(520, 1105, 3.2, [
    [(c) => c.drawImage(musculos, 0, 0, 260, 1020, 0, 0, 260, 1020), 0, 0.02, 1],
    [(c) => c.drawImage(ossos, 260, 0, 260, 1020, 260, 0, 260, 1020), 0, 0.02, 1.5],
  ]);
  for (let i = 0; i < f.cor.length; i++) if (i % 4 < 3) f.cor[i] = Math.min(255, f.cor[i] * 1.45);
  // Arredonda: o meio do corpo fica mais à frente que as bordas.
  for (let n = 0; n < TOTAL; n++) f.pos[n * 3 + 2] += Math.cos(limitar(f.pos[n * 3] * 1.9, -1.5, 1.5)) * 0.24 * (n % 5 ? 1 : -1);
  return f;
}

export async function historia(secao, signal) {
  const quadro = secao.querySelector(".quadro-fixo"), canvas = secao.querySelector("canvas");
  const capitulos = [...secao.querySelectorAll(".capitulo")], botoes = [...secao.querySelectorAll(".trilho button")], fio = secao.querySelector(".trilho i");
  const rolos = [...secao.querySelectorAll(".rolo")].map((el) => ({ el: el.firstElementChild, paradas: el.dataset.paradas.split(",").map(Number) }));
  const ultimo = capitulos.length - 1, passo = () => (secao.offsetHeight - quadro.offsetHeight) / ultimo;
  let v = 0, nuvem = null;

  // Tocar num ponto do trilho leva direto ao capítulo.
  botoes.forEach((b, i) => b.addEventListener("click", () => scrollTo({ top: secao.getBoundingClientRect().top + scrollY + passo() * i + 1 }), { signal }));

  enquantoVisivel(secao, signal, (dt) => {
    const bruto = limitar(-secao.getBoundingClientRect().top / passo(), 0, ultimo);
    v = seguir(v, bruto, semMovimento ? 60 : 9, dt);
    // Cada capítulo descansa um pouco antes de virar o próximo.
    const i = Math.min(Math.floor(v), ultimo - 1), p = i + curva((v - i - 0.24) / 0.52);
    capitulos.forEach((el, n) => {
      const d = p - n, a = 1 - curva(Math.abs(d) * 2.1);
      el.style.opacity = a.toFixed(3);
      el.style.visibility = a < 0.01 ? "hidden" : "";
      el.style.transform = `translate3d(${(d > 0 ? -d * 60 : 0).toFixed(1)}px, ${(d < 0 ? -d * 90 : 0).toFixed(1)}px, 0)`;
    });
    for (const { el, paradas } of rolos) el.style.transform = `translate3d(0, ${(-mix(paradas[Math.floor(p)], paradas[Math.min(Math.ceil(p), ultimo)], p % 1) * (100 / el.childElementCount)).toFixed(2)}%, 0)`;
    fio.style.transform = `scaleY(${(p / ultimo).toFixed(4)})`;
    const agora = Math.round(p);
    botoes.forEach((b, n) => { b.toggleAttribute("data-visto", n <= p + 0.02); if (n === agora) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    quadro.style.setProperty("--marca", capitulos[agora].dataset.cor);
    nuvem?.(p, dt);
  });

  // Sem WebGL a história continua funcionando, só sem os pontos.
  try { nuvem = await formas(quadro, canvas, ultimo, signal); canvas.classList.add("pronto"); } catch (erro) { if (!signal.aborted) { console.error(erro); canvas.hidden = true; } }
}

async function formas(quadro, canvas, ultimo, signal) {
  await document.fonts.load('100px "Instrument Serif"', "Aa");
  const lista = [tipografia(), celular(), grafo(), coracao(), await corpo()];
  signal.throwIfAborted();
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
  const pos = lista.map((f) => new THREE.BufferAttribute(f.pos, 3)), cor = lista.map((f) => new THREE.BufferAttribute(f.cor, 4, true));
  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute("acaso", new THREE.BufferAttribute(Float32Array.from({ length: TOTAL * 4 }, Math.random), 4));
  const uniforms = { mouse: { value: new THREE.Vector2(9, 9) }, proporcao: { value: 1 }, tamanho: { value: 1 }, k: { value: 0 }, soltura: { value: semMovimento ? 0 : 1 } };
  const pontos = new THREE.Points(geometria, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      attribute vec3 alvo; attribute vec4 acaso, tinta, tintaAlvo;
      uniform float proporcao, tamanho, k, soltura; uniform vec2 mouse;
      varying vec3 tom;
      void main() {
        // Cada ponto parte num momento e faz uma curva até o lugar dele na próxima forma.
        float t = smoothstep(0., 1., clamp(k * 1.7 - acaso.w * .7, 0., 1.)), voo = sin(t * 3.1416);
        vec3 dir = normalize(acaso.xyz - .5), p = mix(position, alvo, t);
        float g = voo * (.7 + acaso.x * .9);
        p.xz = mat2(cos(g), -sin(g), sin(g), cos(g)) * p.xz;
        p += dir * (voo * (.12 + acaso.y * .5) + soltura * (.4 + acaso.x * 1.8));
        vec4 mv = modelViewMatrix * vec4(p, 1.), clip = projectionMatrix * mv;
        vec2 d = clip.xy / clip.w - mouse; d.x *= proporcao;
        float perto = smoothstep(.32, .0, length(d));
        mv.xyz += vec3(normalize(d + 1e-4) * .3, .3) * perto * (.35 + acaso.w);
        tom = pow(mix(tinta.rgb, tintaAlvo.rgb, t), vec3(2.2)) * (1. + perto * .5);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = tamanho * (.95 + acaso.w * .3 + perto * 1.1) * (7. / -mv.z);
      }`,
    fragmentShader: `
      varying vec3 tom;
      void main() {
        float r = length(gl_PointCoord - .5);
        if (r > .5) discard;
        gl_FragColor = vec4(tom, .95 * smoothstep(.5, .3, r));
        #include <colorspace_fragment>
      }`,
  }));
  pontos.frustumCulled = false;
  const cena = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
  cena.add(pontos);
  let atual = -1;
  const trocar = (i) => {
    if (i === atual) return;
    atual = i;
    geometria.setAttribute("position", pos[i]); geometria.setAttribute("alvo", pos[i + 1]);
    geometria.setAttribute("tinta", cor[i]); geometria.setAttribute("tintaAlvo", cor[i + 1]);
  };
  trocar(0);
  const ajustar = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = uniforms.proporcao.value = w / h;
    camera.position.z = 8.6 * Math.max(1, 0.86 / camera.aspect);
    camera.updateProjectionMatrix();
    uniforms.tamanho.value = renderer.getPixelRatio() * limitar(h / 330, 1.25, 2.7);
  };
  aoMedir(canvas, signal, ajustar);
  const cursor = new THREE.Vector2(9, 9);
  quadro.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    cursor.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    if (uniforms.mouse.value.x > 5) uniforms.mouse.value.copy(cursor);
  });
  for (const saida of ["pointerleave", "pointercancel"]) quadro.addEventListener(saida, () => { cursor.set(9, 9); uniforms.mouse.value.set(9, 9); });
  aoSair(signal, () => { geometria.dispose(); renderer.dispose(); renderer.forceContextLoss(); });
  let tempo = 0;
  return (p, dt) => {
    tempo += dt;
    const i = Math.min(Math.floor(p), ultimo - 1), dentro = cursor.x < 5;
    trocar(i);
    uniforms.k.value = p - i;
    uniforms.soltura.value = seguir(uniforms.soltura.value, 0, 2.6, dt);
    if (dentro) uniforms.mouse.value.lerp(cursor, 1 - Math.exp(-12 * dt));
    pontos.rotation.y = seguir(pontos.rotation.y, (semMovimento ? 0 : Math.sin(tempo * 0.6) * 0.32) + (dentro ? limitar(cursor.x, -1.4, 1.4) * 0.3 : 0), 4, dt);
    pontos.rotation.x = seguir(pontos.rotation.x, dentro ? -cursor.y * 0.18 : 0, 4, dt);
    renderer.render(cena, camera);
  };
}

// ---- Como eu trabalho: o telefone que descobre o país e os testes que rodam em sequência.
export function demonstracoes(pagina, signal) {
  // O mesmo código serve a mais de um país: quem decide são os números seguintes.
  const fone = pagina.querySelector(".fone"), numero = fone.querySelector("output"), estados = [...fone.querySelectorAll("[data-estado]")];
  const exemplos = [["+1 212 555 0134", "us"], ["+1 416 555 0187", "ca"], ["+7 495 555 0121", "ru"], ["+7 701 555 0166", "kz"]], CERTEZA = 6;
  let n = 0, letras = 1, espera = 0;
  const escrever = () => {
    const [texto, pais] = exemplos[n], certo = letras >= CERTEZA, estado = certo ? pais : letras > 1 ? "duvida" : "digitando";
    numero.textContent = texto.slice(0, letras);
    estados.forEach((e) => (e.hidden = e.dataset.estado !== estado));
    fone.toggleAttribute("data-certo", certo);
  };
  if (semMovimento) letras = exemplos[0][0].length;
  escrever();
  if (!semMovimento) enquantoVisivel(fone, signal, (dt) => {
    espera -= dt;
    if (espera > 0) return;
    if (letras < exemplos[n][0].length) { letras++; espera = letras === 2 ? 0.9 : 0.12; } else { n = (n + 1) % exemplos.length; letras = 1; espera = 0.3; }
    if (letras === exemplos[n][0].length) espera = 1.9;
    escrever();
  });

  // Os testes rodam quando aparecem, e de novo a pedido.
  const testes = pagina.querySelector(".testes"), itens = [...testes.querySelectorAll("li")];
  let relogio = 0;
  const rodar = () => {
    clearInterval(relogio);
    itens.forEach((i) => i.removeAttribute("data-passou"));
    let k = 0;
    relogio = setInterval(() => { itens[k++]?.setAttribute("data-passou", ""); if (k >= itens.length) clearInterval(relogio); }, semMovimento ? 1 : 420);
  };
  testes.querySelector("button").addEventListener("click", rodar, { signal });
  observar(testes, signal, (dentro, o) => { if (dentro) { rodar(); o.disconnect(); } }, { threshold: 0.6 });
  aoSair(signal, () => clearInterval(relogio));
}
