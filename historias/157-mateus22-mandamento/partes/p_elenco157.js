// ——— [157] ELENCO próprio (só cartões no traço aprovado: nenhum adereço novo). O DOUTOR DA LEI (manto azul com a faixa dourada, barba castanha curta) e os dois
//   SADUCEUS (sad1 de barba escura, manto ameixa; sad2 grisalho, manto ocre). NENHUM TURBANTE nesta história (aviso de 21/12: o turbante do toon2 tem o nó em disco
//   contornado na frente e lê capacete de mineiro) — o sacerdote dos fariseus (sac) também perde o turbante aqui. PELES da paleta já usada no motor (nenhuma cor nova):
//   os que testam nunca mais escuros que a galera (PE) — o FIEL (#b07a52, o mais moreno do elenco) é da galera ———
Object.assign(ELENCO, {
  doutor: { pele: '#c8946c', manto: '#3f5f8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#4a3424', estilo: 'curto', barba: '#4a3424' },
  sad1: { pele: '#c99a72', manto: '#6a4a6a', barra: '#d8c8a0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  sad2: { pele: '#d4a27a', manto: '#7a6a3a', barra: '#e0cfa0', faixa: '#5a4a3a', cabelo: '#8a8478', estilo: 'curto', barba: '#a8a294', rugas: true },
});
delete ELENCO.sac.turbante;
Object.assign(ELENCO.fiel, { pele: '#b07a52' });
Object.assign(HD, { doutor: 2.4, sad1: 2.4, sad2: 2.4 });
