// O relógio da página inicial: 0 na abertura, 1 na primeira experiência pronta, 2 na segunda...
// Os pontos e os textos leem o mesmo valor, por isso andam sempre juntos.
import { limitar } from "./ciclo";

// Distância do topo do capítulo ao topo da tela (em telas) quando a transformação começa e quando termina.
// COMECO é a altura da abertura: a primeira transformação responde já no primeiro toque na rolagem.
const COMECO = 1.7, FIM = -0.3;
// Transformações por segundo, no máximo. Numa rolagem comum nem chega perto disso; só segura os pulos bruscos.
const TETO = 0.8;

export function etapas(capitulos) {
  const ler = () => capitulos.reduce((soma, el) => soma + limitar((COMECO - el.getBoundingClientRect().top / innerHeight) / (COMECO - FIM)), 0);
  return {
    ler,
    valor: ler(),
    avancar(dt) {
      const falta = ler() - this.valor;
      // Perto do destino segue a rolagem de imediato; longe dele, a velocidade se aproxima do teto aos poucos.
      // Quem pula várias partes de uma vez não espera por todas elas.
      const teto = TETO * Math.max(1, Math.abs(falta)) ** 1.5;
      this.valor += teto * Math.tanh((falta * 10) / teto) * dt;
    },
  };
}
