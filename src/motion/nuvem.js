// Nuvem de pontos: um mar sob o nome que, com a rolagem, vira o logo de cada experiência.
// Os logos são lidos dos próprios PNGs.
import * as THREE from "three";
import { aoMedir, aoSair, observar, seguir as suavizar, semMovimento } from "./ciclo";
import { funcoes, transicoes } from "./transicoes";

const limitar = THREE.MathUtils.clamp;
const ALTURA = 3.74, CENTRO = -0.36; // altura visível e centro da tela, em unidades da cena, com a câmera a 8.1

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
    pos[n * 3] = (x + Math.random() - (x0 + x1 + 1) / 2) * escala;
    pos[n * 3 + 1] = ((y0 + y1 + 1) / 2 - y - Math.random()) * escala;
    pos[n * 3 + 2] = (tras ? -1 : 1) * relevo(i) * 0.17;
    let r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2];
    if (0.3 * r + 0.59 * g + 0.11 * b < 60) { r = 240; g = 226; b = 210; } // preto some no fundo escuro
    const inclina = limitar(0.86 + (relevo(i + L) - relevo(i - L)) * -1.6 + (relevo(i - 1) - relevo(i + 1)) * -1.2, 0.4, 1.12) * (tras ? 0.45 : 1);
    cor[n * 4] = Math.min(255, r * inclina);
    cor[n * 4 + 1] = Math.min(255, g * inclina);
    cor[n * 4 + 2] = Math.min(255, b * inclina);
    cor[n * 4 + 3] = 255;
  }
  return { pos, cor };
}

// Lê o nome que está escrito na página e devolve pontos exatamente em cima das letras.
function pontosDoNome(titulo, w, h, un, total, pos) {
  const estilo = getComputedStyle(titulo), esticado = new DOMMatrix(estilo.transform).d, caixa = titulo.getBoundingClientRect(), fixo = parseFloat(estilo.top);
  // Só a faixa da tela onde o nome está, com folga para as letras que passam da linha.
  const folga = caixa.height * 0.3, topo = Math.max(0, Math.floor(fixo - folga)), alto = Math.ceil(caixa.height + folga * 2);
  const tela = Object.assign(document.createElement("canvas"), { width: w, height: alto }), ctx = tela.getContext("2d", { willReadFrequently: true });
  ctx.font = `${estilo.fontSize} "Instrument Serif"`;
  ctx.letterSpacing = estilo.letterSpacing;
  for (const parte of titulo.children) {
    const r = parte.getBoundingClientRect(), m = ctx.measureText(parte.textContent);
    const linha = (r.height / esticado + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
    ctx.setTransform(1, 0, 0, esticado, r.left, fixo - topo + r.top - caixa.top);
    ctx.fillText(parte.textContent, 0, linha);
  }
  const px = ctx.getImageData(0, 0, w, alto).data, dentro = [];
  for (let i = 0; i < w * alto; i++) if (px[i * 4 + 3] > 140) dentro.push(i);
  if (!dentro.length) return;
  for (let n = 0; n < total; n++) {
    const i = dentro[(Math.random() * dentro.length) | 0];
    pos[n * 3] = ((i % w) + Math.random() - w / 2) * un;
    pos[n * 3 + 1] = CENTRO + (h / 2 - topo - ((i / w) | 0) - Math.random()) * un;
  }
}

export async function nuvem(canvas, signal, { titulo, logos = [], etapa } = {}) {
  const pequeno = innerWidth < 700, total = pequeno ? 57000 : 95000;
  const geometria = new THREE.BufferGeometry();
  // position guarda o lugar de cada ponto nas letras do nome; só os primeiros (letra = 1) saem de lá.
  const doNome = Math.round(total * 0.3);
  const nome = new THREE.BufferAttribute(new Float32Array(total * 3), 3);
  geometria.setAttribute("position", nome);
  geometria.setAttribute("letra", new THREE.BufferAttribute(new Float32Array(total).fill(1, 0, doNome), 1));
  const acaso = new Float32Array(total * 4);
  for (let i = 0; i < acaso.length; i++) acaso[i] = Math.random();
  geometria.setAttribute("acaso", new THREE.BufferAttribute(acaso, 4));

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
  camera.position.set(0, CENTRO, 8.1);

  const uniforms = {
    tempo: { value: 0 }, soltura: { value: semMovimento ? 0 : 1 }, etapa: { value: 0 }, agito: { value: semMovimento ? 0 : 1 }, aparece: { value: 0 },
    mouse: { value: new THREE.Vector2(9, 9) }, proporcao: { value: 1 }, tamanho: { value: 1 }, vao: { value: 13 }, rumo: { value: new THREE.Vector2(-1, 0) }, largo: { value: 1 }, logo: { value: new THREE.Matrix4() },
    laranja: { value: new THREE.Color(1, 0.3, 0.08) }, azul: { value: new THREE.Color(0.22, 0.38, 1) },
  };
  const passagem = (i) => `{
        float e = ${i ? `pow(clamp(etapa - ${i}., 0., 1.), .72)` : "clamp(etapa, 0., 1.)"}, brilho = .5, some = 1., sai = 0., chega = 0.;
        vec3 centro = logo[3].xyz, de = ${i ? `(logo * vec4(pos${i - 1}, 1.)).xyz` : "position"}, para = (logo * vec4(pos${i}, 1.)).xyz;
        ${semMovimento && i ? "chega = e; p = mix(de, para, e);" : transicoes[i]}
        p += (fract(sin(acaso.wxy * 917. + acaso.xyw * 311.) * 4375.) - .5) * sai * (1. - chega) * .07;
        vec3 agua = mix(laranja, azul, smoothstep(-.21, .21, p.x / vao)) * (.12 + brilho * 1.15) + vec3(1., .9, .8) * pow(brilho, 5.) * .5;
        vec3 antes = ${i ? `pow(cor${i - 1}.rgb, vec3(2.2))` : "letra > .5 ? vec3(.9, .87, .82) : agua"}, depois = pow(cor${i}.rgb, vec3(2.2));
        tom = mix(mix(antes, agua, sai * .8), depois, chega);
        alfa = .95 * mix(mix(${i ? "1." : "letra > .5 ? aparece : some"}, some, sai), 1., chega);
      }`;
  const pontos = new THREE.Points(geometria, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      attribute vec4 acaso; attribute float letra;
      ${logos.map((_, i) => `attribute vec3 pos${i}; attribute vec4 cor${i};`).join("\n")}
      uniform float tempo, soltura, etapa, agito, aparece, proporcao, tamanho, vao, largo; uniform vec2 mouse, rumo; uniform mat4 logo; uniform vec3 laranja, azul;
      varying vec3 tom; varying float alfa;
      ${funcoes}
      void main() {
        vec3 dir = normalize(acaso.xyz - .5), p;
        float u = acaso.x, v = acaso.y, s = acaso.z;
        ${logos.map((_, i) => (i < logos.length - 1 ? `if (etapa <= ${i + 1}.) ` : "") + passagem(i)).join(" else ")}
        p.z += sin(tempo * 1.3 + acaso.w * 6.28) * .008;

        float solto = smoothstep(acaso.w * .45, .55 + acaso.w * .45, soltura);
        p += dir * solto * (.8 + acaso.x * 2.4);
        vec4 mv = viewMatrix * vec4(p, 1.);
        vec4 clip = projectionMatrix * mv;
        vec2 d = clip.xy / clip.w - mouse; d.x *= proporcao;
        float perto = smoothstep(.15, .0, length(d));
        mv.xyz += vec3(normalize(d + 1e-4) * .16, .25) * perto * (.35 + acaso.w);
        tom *= 1. + perto * .5;
        alfa *= 1. - solto * .4;
        gl_Position = projectionMatrix * mv;
        gl_PointSize = tamanho * (.96 + acaso.w * .3 + perto * 1.4) * (7. / -mv.z);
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
  cena.add(pontos);
  aoSair(signal, () => { renderer.setAnimationLoop(null); geometria.dispose(); renderer.dispose(); renderer.forceContextLoss(); });

  // A placa de vídeo prepara o desenho sem parar a página, enquanto os logos viram pontos.
  const [formas] = await Promise.all([
    Promise.all(logos.map((src) => pontosDoLogo(src, total))),
    renderer.compileAsync(cena, camera),
    document.fonts.load('100px "Instrument Serif"', "Pedro"),
  ]);
  if (signal.aborted) return;
  formas.forEach((forma, i) => {
    geometria.setAttribute(`pos${i}`, new THREE.BufferAttribute(forma.pos, 3));
    geometria.setAttribute(`cor${i}`, new THREE.BufferAttribute(forma.cor, 4, true));
  });

  const lugar = new THREE.Vector3(), giro = new THREE.Euler(), quat = new THREE.Quaternion(), escala = new THREE.Vector3(1, 1, 1);
  let medida = "";
  const ajustar = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h || medida === `${w}x${h}`) return;
    medida = `${w}x${h}`;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const un = ALTURA / h;
    uniforms.vao.value = Math.max(4.6, ALTURA * camera.aspect * 1.9);
    if (innerWidth <= 860) {
      lugar.set(0, CENTRO + h * 0.22 * un, 0);
      escala.setScalar(Math.min(0.55, 0.3 * ALTURA * camera.aspect));
      // O laço entre os logos: para baixo no celular, para a esquerda no computador.
      uniforms.rumo.value.set(0, -ALTURA * 0.5);
      uniforms.largo.value = ALTURA * camera.aspect * 0.32;
    } else {
      lugar.set(ALTURA * camera.aspect * 0.22, CENTRO, 0);
      escala.setScalar(Math.min(1, camera.aspect * 0.7));
      uniforms.rumo.value.set(-ALTURA * camera.aspect * 0.62, 0);
      uniforms.largo.value = ALTURA * 0.27;
    }
    pontosDoNome(titulo, w, h, un, doNome, nome.array);
    nome.needsUpdate = true;
  };
  aoMedir(canvas, signal, ajustar);

  const cursor = new THREE.Vector2(9, 9), alvo = { x: 0, y: 0, ativo: false };
  addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    cursor.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    alvo.x = limitar(cursor.x, -1, 1);
    alvo.y = limitar(cursor.y, -1, 1);
    alvo.ativo = true;
  }, { passive: true, signal });
  let visivel = true, soltarAte = 0, tempo = 0, rolado = scrollY / innerHeight;
  // Os pontos chegam de perto; se a pessoa já está rolando, aparecem direto no lugar.
  if (uniforms.soltura.value) uniforms.soltura.value = scrollY > 10 ? 0 : 0.55;
  observar(canvas, signal, (dentro) => (visivel = dentro));
  canvas.addEventListener("click", () => (soltarAte = tempo + 0.7));

  const relogio = new THREE.Timer();
  renderer.setAnimationLoop(() => {
    relogio.update();
    const dt = Math.min(relogio.getDelta(), 0.05);
    if (!visivel) return;
    const t = (tempo = relogio.getElapsed());
    uniforms.etapa.value = semMovimento ? etapa.ler() : etapa.valor;
    // Os pontos das letras surgem enquanto o nome escrito se apaga.
    uniforms.aparece.value = semMovimento ? 0 : THREE.MathUtils.smoothstep(scrollY / innerHeight, 0.04, 0.16);
    uniforms.tempo.value = semMovimento ? 0 : t;
    uniforms.proporcao.value = camera.aspect;
    uniforms.tamanho.value = (renderer.getPixelRatio() * canvas.clientHeight) / (pequeno ? 420 : 360);
    if (uniforms.mouse.value.x > 5) uniforms.mouse.value.copy(cursor);
    uniforms.mouse.value.lerp(cursor, 1 - Math.exp(-10 * dt));
    const solto = t < soltarAte;
    uniforms.soltura.value = suavizar(uniforms.soltura.value, solto ? 1 : 0, solto ? 5 : 2.4, dt);

    const olhar = alvo.ativo || semMovimento ? alvo : { x: Math.sin(t * 0.6) * 0.6, y: Math.sin(t * 0.43) * 0.3 };
    // O logo também gira com a rolagem, então a página responde mesmo com ele já formado.
    rolado = suavizar(rolado, scrollY / innerHeight, 9, dt);
    const rolagem = semMovimento ? 0 : Math.sin((rolado - 2.15) * 2.73) * 0.4;
    giro.y = suavizar(giro.y, olhar.x * 0.6 + rolagem + (semMovimento ? 0 : Math.sin(t * 0.7) * 0.22), 6, dt);
    giro.x = suavizar(giro.x, -olhar.y * 0.3, 4, dt);
    uniforms.logo.value.compose(lugar, quat.setFromEuler(giro), escala);
    renderer.render(cena, camera);
  });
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
