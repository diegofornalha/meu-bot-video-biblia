// ——— [159] ELENCO próprio (só cartões no traço aprovado: nenhum adereço novo de personagem, regra 191). Os QUATRO jovens de Judá (Daniel, Hananias, Misael, Azarias:
//   moços SEM barba, túnicas simples de cores distintas), os dois OUTROS jovens do palácio (os que comem da mesa do rei), ASPENAZ (o chefe: turbante claro, túnica
//   cor de ferrugem com barra dourada, sem barba), os dois MAGOS (o capuz e o turbante escuros, nenhum símbolo religioso), CIRO (o rei persa do fim: a coroa de ouro do
//   cartão do rei de 139, o manto azul e a barba grisalha) e DANIEL VELHO (o MESMO manto azul de Daniel, cabelo e barba brancos). Nabucodonosor é o cartão 'rei' de 139
//   (coroa, manto púrpura) e o ENCARREGADO é o 'guarda' de 139 (capacete, SEM arma).
//   PELES variadas nos dois povos (PJ): babilônios e judeus na MESMA faixa — os mais escuros do elenco são Hananias (um dos quatro) e Aspenaz (o chefe bondoso); os que "ficam com cara pior" e os magos
//   nunca são os mais escuros (nenhum "mau" marcado pela pele). Todas da paleta de peles já usada no motor (nenhuma cor nova)
Object.assign(ELENCO, {
  daniel: { pele: '#c08a62', manto: '#3f6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto' },
  hananias: { pele: '#8a5a3a', manto: '#5a7a4a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#1e1612', estilo: 'curto' },
  misael: { pele: '#d9a87e', manto: '#8a4a3a', barra: '#e0c890', faixa: '#c8a060', cabelo: '#4a3424', estilo: 'curto' },
  azarias: { pele: '#a87250', manto: '#6a5a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto' },
  jovem1: { pele: '#c99a72', manto: '#4a4a50', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#3a2a1e', estilo: 'curto' },
  jovem2: { pele: '#b07a52', manto: '#e2d8bc', barra: '#a08050', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'curto' },
  // [r1] os dois OUTROS com mantos claramente diferentes dos quatro (cinza-carvão e creme): o jovem1 de manto lilás lia Azarias trocando de lugar; a mostarda era da cor do pão (Δ lum 4)
  aspenaz: { pele: '#8a5a3a', manto: '#a05a2a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#2a1d16', estilo: 'curto', turbante: '#e8dcc0' },
  mago1: { pele: '#c8946c', manto: '#2a3a6a', barra: '#c8a050', faixa: '#c8a050', cabelo: '#8a8478', estilo: 'curto', barba: '#8f8a80', capuz: '#4a4a7a' },
  mago2: { pele: '#a87250', manto: '#5a2a4a', barra: '#c8a050', faixa: '#c8a050', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#d8c8a0' },
  ciro: { pele: '#b07a52', manto: '#2a5a8a', barra: '#e8c060', faixa: '#e8c060', capa: '#6a2a3a', cabelo: '#8a8478', estilo: 'curto', barba: '#a8a294', coroa: '#f2c230' },
  danielV: { pele: '#c08a62', manto: '#3f6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#e4e0d8', estilo: 'curto', barba: '#e4e0d8', rugas: true },
});
Object.assign(HD, { daniel: 2.4, hananias: 2.4, misael: 2.4, azarias: 2.4, jovem1: 2.0, jovem2: 2.0, aspenaz: 2.4, mago1: 2.0, mago2: 2.0, ciro: 2.4, danielV: 2.4 });
