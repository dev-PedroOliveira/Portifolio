// Nuvem de pontos: começa como o rosto e, com a rolagem, vira o logo de cada experiência.
// O rosto vem de uma imagem (cor) com mapa de profundidade (relevo); os logos são lidos dos próprios PNGs.
import * as THREE from "three";
import { aoMedir, aoSair, observar, seguir as suavizar, semMovimento } from "./ciclo";

const limitar = THREE.MathUtils.clamp;
const ALTURA = 3.74; // altura visível, em unidades da cena, com a câmera a 8.1

// Espalha os pontos dentro do desenho do logo e dá a ele uma borda arredondada, como uma peça 3D.
async function pontosDoLogo(src, total) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const L = 320, tela = document.createElement("canvas");
  tela.width = tela.height = L;
  const ctx = tela.getContext("2d", { willReadFrequently: true });
  const f = (L - 8) / Math.max(img.width, img.height);
  ctx.drawImage(img, (L - img.width * f) / 2, (L - img.height * f) / 2, img.width * f, img.height * f);
  const px = ctx.getImageData(0, 0, L, L).data;

  // Distância até a borda: define a espessura e descarta o serrilhado do recorte.
  const dist = new Float32Array(L * L);
  for (let i = 0; i < L * L; i++) dist[i] = px[i * 4 + 3] > 128 ? 1e3 : 0;
  const passe = (y, x, dy, dx, c) => { const i = y * L + x; dist[i] = Math.min(dist[i], (dist[(y + dy) * L + x + dx] ?? 0) + c); };
  for (let y = 1; y < L - 1; y++) for (let x = 1; x < L - 1; x++) { passe(y, x, 0, -1, 1); passe(y, x, -1, 0, 1); passe(y, x, -1, -1, 1.41); passe(y, x, -1, 1, 1.41); }
  for (let y = L - 2; y > 0; y--) for (let x = L - 2; x > 0; x--) { passe(y, x, 0, 1, 1); passe(y, x, 1, 0, 1); passe(y, x, 1, 1, 1.41); passe(y, x, 1, -1, 1.41); }

  const dentro = [];
  let x0 = L, x1 = 0, y0 = L, y1 = 0;
  for (let i = 0; i < L * L; i++) if (dist[i] > 2) {
    const x = i % L, y = (i / L) | 0;
    dentro.push(i);
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  const escala = 2.3 / Math.max(x1 - x0, y1 - y0), borda = 13;
  const relevo = (i) => { const k = 1 - Math.min(dist[i] / borda, 1); return Math.sqrt(1 - k * k); };
  const pos = new Float32Array(total * 3), cor = new Uint8Array(total * 4);
  for (let n = 0; n < total; n++) {
    const i = dentro[(Math.random() * dentro.length) | 0], x = i % L, y = (i / L) | 0, tras = Math.random() < 0.22;
    pos.set([(x + Math.random() - (x0 + x1 + 1) / 2) * escala, ((y0 + y1 + 1) / 2 - y - Math.random()) * escala, (tras ? -1 : 1) * relevo(i) * 0.17], n * 3);
    let [r, g, b] = [px[i * 4], px[i * 4 + 1], px[i * 4 + 2]];
    if (0.3 * r + 0.59 * g + 0.11 * b < 60) [r, g, b] = [240, 226, 210]; // preto some no fundo escuro
    const inclina = limitar(0.86 + (relevo(i + L) - relevo(i - L)) * -1.6 + (relevo(i - 1) - relevo(i + 1)) * -1.2, 0.4, 1.12) * (tras ? 0.45 : 1);
    cor.set([r, g, b].map((v) => Math.min(255, v * inclina)).concat(255), n * 4);
  }
  return { pos, cor };
}

export async function nuvem(canvas, signal, { logos = [], marcos: elementos = [], sombra = "#3a0f08", meio = "#d9552c", luz = "#ffe9d2", cor = 0.45 } = {}) {
  const marcos = [...elementos];
  const dados = await (await fetch("/modelo/retrato.bin", { signal })).arrayBuffer();
  const [total] = new Uint32Array(dados, 0, 1);
  const pequeno = innerWidth < 700, usados = Math.round(total * (pequeno ? 0.6 : 1));
  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute("tinta", new THREE.BufferAttribute(new Uint8Array(dados, 4, usados * 4), 4, true));
  geometria.setAttribute("position", new THREE.BufferAttribute(Float32Array.from(new Int16Array(dados, 4 + total * 4, usados * 3), (v) => v / 8000), 3));
  geometria.setAttribute("acaso", new THREE.BufferAttribute(Float32Array.from({ length: usados * 4 }, Math.random), 4));
  const formas = await Promise.all(logos.map((src) => pontosDoLogo(src, usados)));
  if (signal.aborted) return;
  formas.forEach((forma, i) => {
    geometria.setAttribute(`pos${i}`, new THREE.BufferAttribute(forma.pos, 3));
    geometria.setAttribute(`cor${i}`, new THREE.BufferAttribute(forma.cor, 4, true));
  });

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
  camera.position.set(0, -0.36, 8.1);

  const uniforms = {
    tempo: { value: 0 }, soltura: { value: semMovimento ? 0 : 1 }, etapa: { value: 0 }, agito: { value: semMovimento ? 0 : 1 },
    mouse: { value: new THREE.Vector2(9, 9) }, proporcao: { value: 1 }, tamanho: { value: 1 }, cor: { value: cor },
    sombra: { value: new THREE.Color(sombra) }, meio: { value: new THREE.Color(meio) }, luz: { value: new THREE.Color(luz) },
  };
  const pontos = new THREE.Points(geometria, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      attribute vec4 acaso, tinta;
      ${formas.map((_, i) => `attribute vec3 pos${i}; attribute vec4 cor${i};`).join("\n")}
      uniform float tempo, soltura, etapa, agito, proporcao, tamanho, cor; uniform vec2 mouse;
      uniform vec3 sombra, meio, luz;
      varying vec3 tom; varying float alfa;
      // Cada ponto parte num momento diferente, então a forma se desfaz e se refaz aos poucos.
      float troca(float inicio) { return smoothstep(acaso.w * .5, .5 + acaso.w * .5, clamp(etapa - inicio, 0., 1.)); }
      void main() {
        vec3 dir = normalize(acaso.xyz - .5);
        float base = max(smoothstep(-1.15, -2., position.y), smoothstep(.8, 1.3, abs(position.x)));
        vec3 p = vec3(position.xy, (position.z - .5) * .8);
        p += vec3(dir.x, -abs(dir.y) * .5, dir.z) * base * acaso.w * .5;

        float lum = dot(tinta.rgb, vec3(.3, .59, .11));
        float v = clamp((lum - .1) * 1.25 + (tinta.a - .5) * .9, 0., 1.);
        float cabelo = smoothstep(.35, .7, position.y) * (1. - smoothstep(.14, .32, lum));
        v = clamp(v + cabelo * (.24 + (tinta.a - .5) * 1.6), 0., 1.);
        vec3 duo = v < .45 ? mix(sombra, meio, v / .45) : mix(meio, luz, (v - .45) / .55);
        tom = mix(duo, pow(tinta.rgb, vec3(2.2)) * 1.35, cor);
        // A camiseta pega a luz azul do fundo; a pele e o cabelo, a laranja.
        tom *= mix(vec3(1.), vec3(.68, .84, 1.25), smoothstep(-.95, -1.15, position.y) * smoothstep(.45, .65, lum));
        alfa = (.45 + .55 * v) * (1. - base * .95);

        float m, voo = 0.;
        ${formas.map((_, i) => `
        m = troca(${i}.);
        p = mix(p, pos${i}, m); tom = mix(tom, pow(cor${i}.rgb, vec3(2.2)), m); alfa = mix(alfa, .95, m); v = mix(v, .55, m);
        voo = max(voo, m * (1. - m) * 4.);`).join("")}
        vec3 giro = vec3(-p.y, p.x, sin(acaso.x * 6.28)) * .35;
        p += (dir * (.35 + acaso.x * .8) + giro) * voo * agito;
        p.z += sin(tempo * 1.3 + acaso.w * 6.28) * .008;

        float s = smoothstep(acaso.w * .45, .55 + acaso.w * .45, soltura);
        p += dir * s * (.8 + acaso.x * 2.4);
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        vec4 clip = projectionMatrix * mv;
        vec2 d = clip.xy / clip.w - mouse; d.x *= proporcao;
        float perto = smoothstep(.15, .0, length(d));
        mv.xyz += vec3(normalize(d + 1e-4) * .16, .25) * perto * (.35 + acaso.w);
        tom = mix(tom, mix(meio, tom * 1.5, clamp(etapa, 0., 1.)), max(perto * .8, s * .6));
        alfa *= 1. - s * .4;
        gl_Position = projectionMatrix * mv;
        gl_PointSize = tamanho * (.55 + v * .75 + acaso.w * .3 + perto * 1.4) * (7. / -mv.z);
      }`,
    fragmentShader: `
      varying vec3 tom; varying float alfa;
      void main() {
        float r = length(gl_PointCoord - .5);
        if (r > .5 || alfa < .02) discard;
        gl_FragColor = vec4(tom, alfa * smoothstep(.5, .3, r));
        #include <colorspace_fragment>
      }`,
  }));
  pontos.frustumCulled = false;
  const grupo = new THREE.Group();
  grupo.add(pontos);
  cena.add(grupo);

  // Onde o rosto e os logos ficam em cada tamanho de tela.
  const lugar = { rosto: {}, logo: {} };
  const ajustar = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const un = ALTURA / h;
    if (innerWidth <= 860) {
      const topo = 64 + w * 0.5, s = Math.min((h - 40 - topo) / h, 1.447 * camera.aspect);
      lugar.rosto = { x: 0, y: -0.36 * (1 - s) - (topo + (h - 40 - topo) / 2 - h / 2) * un, s };
      lugar.logo = { x: 0, y: -0.36 + h * 0.22 * un, s: Math.min(0.55, 0.3 * ALTURA * camera.aspect) };
    } else {
      const s = Math.min(0.94, camera.aspect * 0.62);
      lugar.rosto = { x: -(w * 0.039) * un, y: -0.36 * (1 - s), s };
      lugar.logo = { x: ALTURA * camera.aspect * 0.22, y: -0.36, s: Math.min(1, camera.aspect * 0.7) };
    }
  };
  aoMedir(canvas, signal, ajustar);

  // Etapa pela rolagem: 0 no rosto, 1 no primeiro logo, e assim por diante, com uma pausa em cada parada.
  const lerEtapa = () => {
    const meioTela = innerHeight / 2;
    const centros = marcos.map((el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 - meioTela; });
    const ultimo = centros.length - 1;
    for (let i = 0; i < ultimo; i++) if (centros[i + 1] > 0) {
      const f = limitar(-centros[i] / (centros[i + 1] - centros[i]), 0, 1);
      return i + THREE.MathUtils.smoothstep(f, 0.12, 0.8);
    }
    return Math.max(0, ultimo);
  };

  const cursor = new THREE.Vector2(9, 9), alvo = { x: 0, y: 0, ativo: false };
  addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    cursor.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    alvo.x = limitar(cursor.x, -1, 1);
    alvo.y = limitar(cursor.y, -1, 1);
    alvo.ativo = true;
  }, { passive: true, signal });
  let visivel = true, soltarAte = 0, tempo = 0, etapa = lerEtapa();
  observar(canvas, signal, (dentro) => (visivel = dentro));
  canvas.addEventListener("click", () => (soltarAte = tempo + 0.7));

  const relogio = new THREE.Timer();
  renderer.setAnimationLoop(() => {
    relogio.update();
    const dt = Math.min(relogio.getDelta(), 0.05);
    if (!visivel) return;
    const t = (tempo = relogio.getElapsed());
    etapa = suavizar(etapa, lerEtapa(), 9, dt);
    uniforms.etapa.value = etapa;
    uniforms.tempo.value = semMovimento ? 0 : t;
    uniforms.proporcao.value = camera.aspect;
    uniforms.tamanho.value = (renderer.getPixelRatio() * canvas.clientHeight) / (pequeno ? 420 : 360);
    if (uniforms.mouse.value.x > 5) uniforms.mouse.value.copy(cursor);
    uniforms.mouse.value.lerp(cursor, 1 - Math.exp(-10 * dt));
    const solto = t < soltarAte;
    uniforms.soltura.value = suavizar(uniforms.soltura.value, solto ? 1 : 0, solto ? 5 : 2.4, dt);

    const k = THREE.MathUtils.smoothstep(etapa, 0, 1), a = lugar.rosto, b = lugar.logo, mix = THREE.MathUtils.lerp;
    grupo.position.set(mix(a.x, b.x, k), mix(a.y, b.y, k), 0);
    grupo.scale.setScalar(mix(a.s, b.s, k));
    // O rosto só tem a frente, então gira pouco; os logos têm os dois lados e giram mais.
    const olhar = alvo.ativo || semMovimento ? alvo : { x: Math.sin(t * 0.6) * 0.6, y: Math.sin(t * 0.43) * 0.3 };
    const balanco = semMovimento ? 0 : Math.sin(t * 0.7) * 0.22 * k;
    grupo.rotation.y = suavizar(grupo.rotation.y, olhar.x * mix(0.36, 0.6, k) + balanco, 4, dt);
    grupo.rotation.x = suavizar(grupo.rotation.x, -olhar.y * mix(0.14, 0.3, k), 4, dt);
    renderer.render(cena, camera);
  });
  aoSair(signal, () => { renderer.setAnimationLoop(null); geometria.dispose(); renderer.dispose(); renderer.forceContextLoss(); });
}

// Um logo em pontos, sozinho: gira de leve e abre onde o mouse passa.
export async function logoEmPontos(canvas, signal, src) {
  const forma = await pontosDoLogo(src, 30000);
  if (signal.aborted) return;
  const total = forma.pos.length / 3;
  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute("position", new THREE.BufferAttribute(forma.pos, 3));
  geometria.setAttribute("tinta", new THREE.BufferAttribute(forma.cor, 4, true));
  geometria.setAttribute("acaso", new THREE.BufferAttribute(Float32Array.from({ length: total * 4 }, Math.random), 4));
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const cena = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
  camera.position.z = 7.4;
  const uniforms = { mouse: { value: new THREE.Vector2(9, 9) }, proporcao: { value: 1 }, tamanho: { value: 1 }, soltura: { value: semMovimento ? 0 : 1 } };
  const pontos = new THREE.Points(geometria, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      attribute vec4 acaso, tinta;
      uniform float proporcao, tamanho, soltura; uniform vec2 mouse;
      varying vec3 tom;
      void main() {
        vec3 dir = normalize(acaso.xyz - .5);
        vec4 mv = modelViewMatrix * vec4(position + dir * soltura * (.4 + acaso.x * 1.6), 1.);
        vec4 clip = projectionMatrix * mv;
        vec2 d = clip.xy / clip.w - mouse; d.x *= proporcao;
        float perto = smoothstep(.34, .0, length(d));
        mv.xyz += vec3(normalize(d + 1e-4) * .3, .3) * perto * (.35 + acaso.w);
        tom = pow(tinta.rgb, vec3(2.2)) * (1. + perto * .5);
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
  cena.add(pontos);
  const ajustar = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = uniforms.proporcao.value = w / h;
    camera.updateProjectionMatrix();
    uniforms.tamanho.value = renderer.getPixelRatio() * 2.3;
  };
  aoMedir(canvas, signal, ajustar);
  const cursor = new THREE.Vector2(9, 9);
  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    cursor.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    if (uniforms.mouse.value.x > 5) uniforms.mouse.value.copy(cursor);
  });
  canvas.addEventListener("pointerleave", () => { cursor.set(9, 9); uniforms.mouse.value.set(9, 9); });
  let visivel = false;
  observar(canvas, signal, (dentro) => (visivel = dentro));
  const relogio = new THREE.Timer();
  renderer.setAnimationLoop(() => {
    relogio.update();
    if (!visivel) return;
    const dt = Math.min(relogio.getDelta(), 0.05), t = relogio.getElapsed(), dentro = cursor.x < 5;
    uniforms.soltura.value = suavizar(uniforms.soltura.value, 0, 2.6, dt);
    if (dentro) uniforms.mouse.value.lerp(cursor, 1 - Math.exp(-12 * dt));
    pontos.rotation.y = suavizar(pontos.rotation.y, dentro ? cursor.x * 0.55 : semMovimento ? 0 : Math.sin(t * 0.7) * 0.4, 4, dt);
    pontos.rotation.x = suavizar(pontos.rotation.x, dentro ? -cursor.y * 0.35 : 0, 4, dt);
    renderer.render(cena, camera);
  });
  aoSair(signal, () => { renderer.setAnimationLoop(null); geometria.dispose(); renderer.dispose(); renderer.forceContextLoss(); });
}
