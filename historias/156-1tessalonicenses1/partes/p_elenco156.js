// [156] o elenco de 154 sem mudança (nenhum recurso novo: regra 191). 'pobre' é aqui o homem de ocre de Tessalônica que larga o ídolo (S21/S22), sem a juta remendada.
// [128] o POBRE com a juta mais ESCURA ('#76604a', era '#a48a62'): o pão partilhado (lum ~155) precisa de ≥ 40 de diferença da roupa de quem o recebe (regra 55)
// ——— [108] ELENCO: PAULO (o manto vinho de 071/076/103), o FIEL (o de 098/103: túnica azul-acinzentada, barba curta), a VIZINHA idosa e o MOÇO (de 098: a "galera" de Roma
//     com o fiel), o POBRE de roupa simples REMENDADA ("nudez": D.saco, a juta com remendos de 018) e os dois ANJOS (silhuetas de luz, sem rosto e sem orelhas, de 099/104) ———
// [v155 · revisão 1] a VIZINHA (a avó Lóide no T21) com a pele mais próxima da família (Eunice #9a6644, Timóteo #8a5a3a): era #c8946c, bem mais clara que a filha e o neto
const ELENCO = {
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  fiel: { pele: '#b07a52', manto: '#3f6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vizinha: { pele: '#a87250', manto: '#8a4a3a', barra: '#e0c890', faixa: '#c8a060', cabelo: '#9a9488', estilo: 'longo', capuz: '#e2d4b4', rugas: true },
  // [v159 r1 · bloqueante 3] o MOÇO de cabeça DESCOBERTA (o cabelo curto do desenho drawRobed, nenhum recurso novo: regra 191): o turbante dele desenhava o nó em disco
  //   contornado na frente (toon2.js, turbante2 → "capacete de mineiro", aviso de 21/12). O toon2.js desta pasta fica intacto (nenhuma outra história muda)
  moco: { pele: '#8a5a3a', manto: '#5a7a4a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#1e1612', estilo: 'curto' },
  // [v155 · revisão 1] na 154 o cartão 'pobre' só aparece no T27 como um dos que ABANDONAM ("gente da Ásia"): SEM a juta remendada, sem rugas e sem barba grisalha (a roupa
  //   de pobre ligava pobreza a quem abandona) — um viajante comum: o desenho drawRobed de sempre, só a paleta (manto ferrugem, barba castanha); a pele não muda (P1)
  pobre: { pele: '#c8946c', manto: '#a8603a', barra: '#e8d8b0', faixa: '#5a3a22', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  // [118] o POVO de Paulo: dois figurantes comuns na mesma família de traço e roupa (o ANCIÃO de cabelo e barba grisalhos, SEM capuz: com capuz castanho, cinza ou creme a borda do feixe na linha dos ombros saía MARROM, CINZA ou CARAMELO; sem ele o rosto se acende como o do fiel — o desenho do pobre de 108 sem a juta
  //   remendada — e a MULHER de véu, o desenho da vizinha de 098/108 mais moça e sem rugas); nenhum adereço religioso ou étnico (nada de estereótipo)
  povo1: { pele: '#c08a62', manto: '#6a5a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#8a8478', estilo: 'curto', barba: '#8f8a80' },
  povo2: { pele: '#a87250', manto: '#4a7a7a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'longo', capuz: '#d8c8e0' },
  anjo1: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },   // [rev 1] o anjo aprovado de 092 (luz branca, contorno dourado) + asas de pena
  anjo2: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  // [138] os novos da história, TODOS com o desenho do cartão já aprovado (drawRobed, só a paleta: nenhum recurso novo, regra 191): o homem SOZINHO (o 'homem' de 104), a CRIANÇA
  //   (o 'filho' de 104, escala 0,72 como as crianças de 120/124) e JESUS (o de 104/129: túnica clara, faixa terracota)
  sozinho: { pele: '#d0a07a', manto: '#3d8a7a', faixa: '#f0dcb0', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  crianca: { pele: '#d9a87e', manto: '#e2a040', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  // [143] os novos de FILIPOS, só a paleta sobre desenhos JÁ aprovados (drawRobed: nenhum recurso novo, regra 191): LÍDIA (o desenho da mulher de véu 'povo2' de 118, o manto
  //   PÚRPURA da vendedora de púrpura) e a 2ª CRIANÇA (o desenho da 'crianca' de 138, outra pele e outra roupa). As peles se distribuem (nenhum papel marcado pela cor)
  lidia: { pele: '#9a6644', manto: '#6a3a78', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8dcc8' },
  crianca2: { pele: '#7a4a30', manto: '#4a8aa8', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto' },
  // [154] ONESÍFORO: só a paleta sobre o desenho drawRobed aprovado (o 'fiel' de barba curta), o manto OCRE (nenhum recurso novo, regra 191)
  onesi: { pele: '#c89068', manto: '#a8782a', barra: '#e8d8b0', faixa: '#5a3a22', cabelo: '#4a3020', estilo: 'curto', barba: '#4a3020' },
};
const DISC = [];
const HD = { paulo: 2.4, fiel: 2.4, vizinha: 2.0, moco: 2.0, pobre: 2.0, povo1: 2.4, povo2: 2.0, anjo1: 1.4, anjo2: 1.4, sozinho: 2.4, crianca: 2.0, jesus: 2.4, lidia: 2.0, crianca2: 2.0, onesi: 2.4 };
// [regras 109/120] as quinas verticais das casas da rua de Roma (a praça de 099) e as TORRES da muralha entram na AUDIT da aresta sobre a cabeça
const CASAS_A = [...CASAS_P, ...MURALHA_A, [PORTA_J[0], PORTA_J[1] + 0.03, 0.9, 2.1, 0.05]];   // [rev 1] + o BATENTE da porta da rua de Roma (o vão escuro: aresta vertical, regra 109)
