// ——— [160] ELENCO próprio (só cartões no traço aprovado; o único recurso novo é o da MÃO, no toon2.js desta história: p.maoSeca e p.conchaK, ver [160] lá).
//   O HOMEM DA MÃO SECA ('seco': túnica verde-oliva simples, SEM barba — a mão que sobe ao peito nunca encosta em barba, regra 199), os dois FARISEUS (mantos azul e
//   roxo-escuro com a barra dourada e o pano claro na cabeça — o 'capuz' aprovado; NUNCA o turbante com nó em disco, o turbante2) e o HERODIANO (o manto vinho de corte,
//   sem coroa: a coroa é só do rei, regra 179). PELES variadas da paleta já usada no motor (nenhuma cor nova): os fariseus e o herodiano NUNCA são os mais escuros — os dois
//   fariseus estão entre os mais CLAROS do elenco (nenhum "mau" marcado pela pele: FP em p_audit160). Na sala, o povo de 118 (o ancião e a mulher de véu). Nada de
//   ferida, mancha ou deformação na mão: a mão seca é só FECHADA e encolhida ———
Object.assign(ELENCO, {
  seco: { pele: '#b47c56', manto: '#6f7f4a', barra: '#e0cfa0', faixa: '#5a4a3a', cabelo: '#2a1d16', estilo: 'curto' },
  far1: { pele: '#d0a07a', manto: '#2f4f7f', barra: '#e2c068', faixa: '#e2c068', cabelo: '#8a8478', estilo: 'curto', barba: '#8f8a80', capuz: '#ece4d0' },
  far2: { pele: '#c99a72', manto: '#4a3f6f', barra: '#e2c068', faixa: '#e2c068', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', capuz: '#e4dac2' },
  her1: { pele: '#c4906a', manto: '#7a2a3a', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
});
Object.assign(HD, { seco: 2.4, far1: 2.4, far2: 2.4, her1: 2.4 });
// [r3 retomada · revisão r2] o manto do ANCIÃO do povo (povo1) era roxo (#6a5a86), quase igual ao do fariseu 2 (#4a3f6f): nos cortes 12 → 13 e no 16 os grupos se confundiam.
//   Troca SÓ a cor do manto (terracota); pele, rosto, barba e cabelo ficam os mesmos (regra 194)
Object.assign(ELENCO.povo1, { manto: '#8a5a3c' });
