// Blocos dos projetos: reagem ao mouse e, no celular, se mexem sozinhos. Nada aqui depende da rolagem.
import { enquantoVisivel, mix, semMovimento as parado } from "./ciclo";

export function blocos(pagina, signal) {
  for (const bloco of pagina.querySelectorAll(".bloco")) {
    const vista = bloco.querySelector(".vista"), raioX = bloco.querySelector(".raio-x"), aro = bloco.querySelector(".aro");
    const corpo = bloco.querySelector(".corpo"), celular = bloco.querySelector(".celular"), site = bloco.querySelector(".tela img + img");
    // Posição do mouse dentro do bloco, de 0 a 1.
    const alvo = { x: 0.5, y: 0.36, dentro: false }, m = { x: 0.5, y: 0.36 };
    let troca = 0;

    vista.addEventListener("pointermove", (e) => {
      const r = vista.getBoundingClientRect();
      Object.assign(alvo, { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, dentro: true });
    });
    vista.addEventListener("pointerleave", () => Object.assign(alvo, { x: 0.5, y: 0.36, dentro: false }));

    enquantoVisivel(bloco, signal, (dt, agora) => {
      const segue = 1 - Math.exp(-9 * dt);
      const solto = !alvo.dentro && !parado;
      m.x = mix(m.x, solto ? 0.5 + Math.sin(agora / 1500) * 0.11 : alvo.x, segue);
      m.y = mix(m.y, solto ? 0.42 + Math.sin(agora / 2300) * 0.26 : alvo.y, segue);

      if (raioX) {
        // A lente mostra ossos e vasos por baixo dos músculos.
        const v = vista.getBoundingClientRect(), dx = (0.5 - m.x) * 14, raio = Math.min(92, v.width * 0.2);
        corpo.style.transform = `translate3d(${dx.toFixed(1)}px, 0, 0)`;
        const x = m.x * v.width - (corpo.offsetLeft + dx), y = m.y * v.height - corpo.offsetTop;
        raioX.style.clipPath = `circle(${raio}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
        aro.style.width = aro.style.height = `${raio * 2}px`;
        aro.style.transform = `translate3d(${(m.x * v.width - raio).toFixed(1)}px, ${(m.y * v.height - raio).toFixed(1)}px, 0)`;
      }
      if (celular) {
        // O aparelho se inclina para o mouse; ao passar por cima, troca do cadastro para o site.
        const flutua = parado ? 0 : Math.sin(agora / 1400) * 7;
        const mostrarSite = alvo.dentro || (solto && matchMedia("(hover: none)").matches && Math.floor(agora / 4500) % 2 === 1);
        troca = mix(troca, mostrarSite ? 1 : 0, 1 - Math.exp(-5 * dt));
        celular.style.transform = `translate3d(0, ${flutua.toFixed(1)}px, 0) rotateX(${((0.5 - m.y) * 14 + 4).toFixed(2)}deg) rotateY(${((m.x - 0.5) * 44 - 16 * (1 - troca)).toFixed(2)}deg) rotateZ(${mix(4, 0, troca).toFixed(2)}deg) scale(${mix(1, 1.05, troca).toFixed(3)})`;
        site.style.transform = `translate3d(0, ${((1 - troca) * site.parentElement.clientHeight).toFixed(1)}px, 0)`;
      }
    });
  }
}

// Página de projetos: o corpo dividido entre músculos e ossos, e o celular com duas telas à escolha.
export function vitrines(pagina, signal) {
  for (const cena of pagina.querySelectorAll(".cena")) {
    const alvo = { x: 0.5, y: 0.4, dentro: false }, m = { x: 0.5, y: 0.4 };
    let troca = 0;

    cena.addEventListener("pointermove", (e) => {
      const r = cena.getBoundingClientRect();
      Object.assign(alvo, { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, dentro: true });
    });
    for (const saida of ["pointerleave", "pointercancel"]) cena.addEventListener(saida, () => Object.assign(alvo, { x: 0.5, y: 0.4, dentro: false }));

    const corpo = cena.querySelector(".anatomia"), divisor = cena.querySelector(".divisor");
    const celular = cena.querySelector(".celular"), site = cena.querySelector(".tela img + img");

    enquantoVisivel(cena, signal, (dt, agora) => {
      const segue = 1 - Math.exp(-7 * dt);
      const solto = !alvo.dentro && !parado, r = { w: cena.clientWidth, h: cena.clientHeight };
      if (corpo) {
        // A divisória anda só na largura do corpo, um pouco além das mãos.
        const largo = corpo.offsetWidth / r.w, meio = solto ? 0.5 + Math.sin(agora / 1700) * largo * 0.24 : Math.min(Math.max(alvo.x, 0.5 - largo * 0.58), 0.5 + largo * 0.58);
        m.x = mix(m.x, meio, segue);
        const x = m.x * r.w, corte = Math.min(Math.max(x - corpo.offsetLeft, 0), corpo.offsetWidth);
        divisor.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
        corpo.querySelector('[data-lado="e"]').style.clipPath = `inset(0 ${(corpo.offsetWidth - corte).toFixed(1)}px 0 0)`;
        corpo.querySelector('[data-lado="d"]').style.clipPath = `inset(0 0 0 ${corte.toFixed(1)}px)`;
      }
      if (celular) {
        m.x = mix(m.x, solto ? 0.5 + Math.sin(agora / 2100) * 0.2 : alvo.x, segue);
        m.y = mix(m.y, solto ? 0.45 + Math.sin(agora / 2900) * 0.3 : alvo.y, segue);
        troca = mix(troca, cena.dataset.tela === "site" ? 1 : 0, 1 - Math.exp(-6 * dt));
        // O site é mais comprido que a tela: ele rola conforme o mouse desce.
        const tela = site.parentElement.clientHeight, desce = Math.min(Math.max((m.y - 0.25) / 0.6, 0), 1) * Math.max(site.offsetHeight - tela, 0);
        site.style.transform = `translate3d(0, ${((1 - troca) * tela - troca * desce).toFixed(1)}px, 0)`;
        celular.style.transform = `rotateX(${((0.5 - m.y) * 12).toFixed(2)}deg) rotateY(${((m.x - 0.5) * 42).toFixed(2)}deg)`;
      }
    });
  }
}
