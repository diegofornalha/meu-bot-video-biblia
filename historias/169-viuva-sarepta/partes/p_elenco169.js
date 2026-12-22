// ——— [169] ELENCO desta história (os herdados ficam definidos: a auditoria herdada os conhece; nunca aparecem) ———
//   ELIAS (o profeta: manto de pelo castanho, cinto de couro, barba e cabelo escuros, o turbante de PANO de 153 — as voltas cruzadas em V, SEM o nó em disco contornado na
//   frente: o achado do v154), a VIÚVA (véu lilás-acinzentado, manto azul-ardósia: sóbrio, limpo) e o FILHO (um menino, escala 0,72, túnica ocre, sem véu).
//   As peles variam: Elias o mais moreno, a viúva no meio, o menino o mais claro (≥ 12 de luminância entre eles).
Object.assign(ELENCO, {
  elias: { pele: '#b07e58', manto: '#7a5636', barra: '#5a3e26', faixa: '#3a2a1a', cabelo: '#2a1d16', estilo: 'longo', barba: '#2a1d16', turbante: '#e8dcc0', turbantePano: '#e8dcc0' },   /* (turbante: a mesma cor, para a AUDIT medir o topo e os pixels da peça; o desenho é o turbantePano) */
  viuva: { pele: '#c99a72', manto: '#3e5480', barra: '#e8d8b0', faixa: '#8a6a40', cabelo: '#2a1d16', estilo: 'longo', capuz: '#b4a4c4', cilios: true },
  filho: { pele: '#e0b088', manto: '#7a3e46', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'curto' },
});
Object.assign(HD, { elias: 2.4, viuva: 2.4, filho: 2.0 });
