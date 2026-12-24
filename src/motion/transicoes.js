// O caminho dos pontos: abertura → Luma, Luma → Membrus, Membrus → SHIFTING.
// Cada trecho de shader recebe `e` (0 a 1, preso à rolagem), `de` e `para` (onde o ponto está e onde vai pousar),
// `centro` (o meio do logo) e os números do ponto (u, v, s e acaso.w, de 0 a 1). Ele define:
//   p       onde o ponto está agora
//   sai     quanto ele já largou a forma antiga
//   chega   quanto ele já virou a forma nova
//   brilho  a luz da água naquele ponto
//   some    a opacidade no meio do caminho

export const funcoes = `
  // O mar da abertura, visto de frente.
  vec3 mar(float u, float v) {
    float x = (u - .5) * vao, z = 2.8 - pow(v, .8) * 10.;
    return vec3(x, sin(x * 1.1 + tempo * .5) * .3 + sin(z * 1.3 - tempo * .6 + x * .5) * .26 + sin((x + z) * 2.3 + tempo * .8) * .09, z);
  }
  float longe(float z) { return smoothstep(-7., -2.5, z) * smoothstep(2.6, .6, z); }
`;

export const transicoes = [
  // Rio: o nome escorre para o mar, que corre para a direita, dá a volta e se enrola no logo.
  `vec3 agua0 = mar(u, v);
   brilho = smoothstep(-.5, .6, agua0.y);
   some = letra > .5 ? 1. : longe(agua0.z);
   if (letra < .5) de = agua0 + vec3(0., -1.11, 0.);
   // q é o lugar do ponto no trilho: antes de 0 é a reta do rio, depois é a volta em torno do logo.
   float curva = largo * .95, fim = curva * 7.6, q0 = clamp(de.x - centro.x, -vao * .5, curva);
   float ordem = clamp((curva - q0) / (vao * .42), 0., 1.) * .8 + pow(acaso.w, 2.) * .2;
   float t = smoothstep(ordem * .46, ordem * .46 + .54, e), q = mix(q0, fim, t);
   float g = max(q, 0.) / curva - 1.5708, raio = curva * (1. - .85 * smoothstep(.15, 1., q / fim));
   float g1 = max(q0, 0.) / curva - 1.5708;
   vec3 trilho = centro + vec3(min(q, 0.) + cos(g) * raio, sin(g) * raio, sin(g * .5 + .8) * .5 * smoothstep(0., .3, t));
   vec3 inicio = centro + vec3(min(q0, 0.) + cos(g1) * curva, sin(g1) * curva, 0.);
   vec3 a = de - inicio, b = para - centro;
   float torce = q * 1.6, larg = .34 * largo;
   vec3 fio = vec3(a.xy * .08, a.z * .05) + vec3(0., cos(torce), sin(torce)) * (v - .5) * larg;
   sai = smoothstep(0., .32, t) * (1. - smoothstep(.76, 1., t));
   p = trilho + mix(mix(a, b, smoothstep(.4, .7, t)), fio, sai);
   chega = smoothstep(.62, .95, t);
   some = mix(some, 1., smoothstep(.05, .4, t));
   brilho = mix(letra > .5 ? .6 : brilho, .45 + .3 * cos(torce + v * 3.), smoothstep(0., .3, t));`,

  // Laço: o logo se solta em um fio, dá uma volta em oito pela tela e se enrola no próximo.
  `vec3 a = de - centro, b = para - centro;
   float ordem = clamp(.5 - dot(a.xy, normalize(rumo)) * .32, 0., 1.) * .62 + acaso.w * .38;
   float t = smoothstep(ordem * .48, ordem * .48 + .52, e), g = t * 6.2832, torce = g * 1.5;
   vec2 lado = normalize(vec2(-rumo.y, rumo.x)) * largo;
   vec3 fio = centro + vec3(rumo * (1. - cos(g)) * .5 - lado * sin(g * 2.), sin(g) * 1.1);
   vec3 corte = mix(a, b, smoothstep(.2, .8, t)), torcido = corte;
   torcido.yz = mat2(cos(torce), -sin(torce), sin(torce), cos(torce)) * corte.yz;
   sai = smoothstep(0., .3, t) * (1. - smoothstep(.7, 1., t));
   p = fio + mix(corte, torcido * .2, sai);
   chega = smoothstep(.45, .9, t);
   brilho = .42 + .33 * cos(torce + v * 3.);`,

  // Espiral: os pontos dão voltas no meio da tela e pousam no último logo.
  `float g = u * 13. + e * 5.5, raio = .35 + u * 2.3, ordem = u * .7 + acaso.w * .3;
   vec3 w = vec3(cos(g) * raio * min(vao * .11, 1.35), sin(g) * raio * .62 - .36, (u - .5) * -2.4);
   w += (vec3(cos(g), sin(g), 0.) * .42 + vec3(0., 0., .5)) * (v - .5) * smoothstep(0., .35, u);
   brilho = .25 + .5 * abs(cos(u * 8. + tempo * .3));
   some = mix(.35, 1., smoothstep(0., .4, u));
   sai = smoothstep(ordem * .26, ordem * .26 + .3, e);
   chega = smoothstep(.5 + ordem * .2, .8 + ordem * .2, e);
   p = mix(mix(de, w, sai), para, chega);`,
];
