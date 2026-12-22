// ——— [155] ELENCO próprio (só cartões no traço aprovado: nenhum adereço novo no desenho do cartão). Todos na MESMA faixa de pele (P6): o RICO que oprime nunca mais escuro
//   que os outros; as peles VARIADAS dos dois lados (o estrangeiro, a viúva e o órfão não formam um grupo de pele). Nenhum turbante (o nó em disco lia capacete com lanterna),
//   nenhum adereço religioso ou étnico. MOISÉS: o ancião de cabelo e barba BRANCOS longos (o desenho do sábio de 137 com o estilo longo de João de 148), manto pardo.
//   O ESTRANGEIRO: o viajante com o ALFORJE a tiracolo (o de pastor do toon2), sem barba. A VIÚVA: o desenho da mulher de véu de 118 com o véu ESCURO. O ÓRFÃO: o desenho da
//   'crianca' de 138 (escala 0,72). O RICO: túnica vinho com barra dourada (sem coroa). O JOVEM que empresta: o cartão do moço sem turbante, sem barba. O POBRE: o de 108
//   (a juta remendada) ———
Object.assign(ELENCO, {
  moises: { pele: '#d4a27a', manto: '#8a6a4a', barra: '#e0cfa0', faixa: '#5a4030', cabelo: '#e4e0d8', estilo: 'longo', barba: '#e4e0d8', rugas: true },
  estr: { pele: '#b98258', manto: '#5a7a9a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'curto', alforje: true },
  viuva: { pele: '#d4a27a', manto: '#5a4a6a', barra: '#d8c8b0', faixa: '#8a7a8a', cabelo: '#3a2418', estilo: 'longo', capuz: '#4a4250' },
  orfao: { pele: '#a87250', manto: '#b5532c', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto' },
  rico: { pele: '#c08a62', manto: '#6a2a4a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  jovem: { pele: '#c99a72', manto: '#3f7a6a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'curto' },
});
Object.assign(ELENCO.povo1, { pele: '#c08a62' }); Object.assign(ELENCO.povo2, { pele: '#a87250' }); Object.assign(ELENCO.fiel, { pele: '#d9a87e' });
Object.assign(HD, { moises: 2.4, estr: 2.4, viuva: 2.0, orfao: 2.0, rico: 2.4, jovem: 2.4 });
