// ——— [131] ELENCO: JESUS (o visual de 087/099/105/119/124), a MULHER (vestido longo e VÉU sobre o cabelo — o capuz aprovado de 064/110 —, cores sóbrias, cílios),
//     os ESCRIBAS e FARISEUS: os dois MAIS VELHOS (anc1 de roxo e o velho de cinza, cabelo e barba brancos com rugas: os cartões de 104/107) e dois mais novos com o
//     TURBANTE ALTO de sacerdote/fariseu (o recurso aprovado de 024: fa1 de vinho, barba escura; fa2 de verde-oliva, barba curta), e o POVO que escuta (am1, am2, homem, a3:
//     os cartões de 104/107). Os cartões de 105/107/110/119/124 ficam definidos (a auditoria herdada os conhece) e nunca aparecem ———
const ELENCO = {
  mulher: { pele: '#c99a72', manto: '#5f7896', barra: '#e6d8b8', faixa: '#e6d8b8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#d9c3a0', cilios: true },   // [131] o vestido azul-acinzentado até os pés e o VÉU cor de areia (nada justo, nada à mostra)
  fa1: { pele: '#d0a07a', manto: '#7a2f3a', barra: '#e8c86a', faixa: '#e8c86a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#f2ead8', turbante2: '#7a2f3a', turbanteAlto: true },
  fa2: { pele: '#b98a62', manto: '#6a7040', barra: '#e6d3b0', faixa: '#e6d3b0', cabelo: '#1e1612', estilo: 'curto', barba: '#3a2a1e', turbante: '#ece2c8', turbante2: '#6a7040', turbanteAlto: true },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },   // [124] o Pedro de 035/044/077/111 (27 histórias)
  cana: { pele: '#c08a62', manto: '#7a2f78', barra: '#f2c230', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'longo', capuz: '#e8823a', cilios: true },
  filha: { pele: '#c08a62', manto: '#f2d68a', faixa: '#7a2f78', cabelo: '#1e1612', estilo: 'longo', cilios: true },
  d1: { pele: '#d9a87e', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d4: { pele: '#b98a62', manto: '#b8642e', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto' },
  isaias: { pele: '#d9a87e', manto: '#3a6a9a', barra: '#e6d3b0', faixa: '#8a5a2a', cabelo: '#3a2418', estilo: 'curto' },
  homem: { pele: '#c99a72', manto: '#2f8a86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vend: { pele: '#b98a62', manto: '#5a3e96', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', turbante: '#f2ead8', turbante2: '#5a3e96' },
  merc: { pele: '#e2b48c', manto: '#8a3a6a', barra: '#f2c230', faixa: '#f2c230', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  centuriao: { pele: '#d9a47a', manto: '#b8402e', barra: '#e8c050', faixa: '#5a3420', capa: '#7a1e2a', capacete: '#d8b048', penacho: '#c0302a', cabelo: '#2a1d16', estilo: 'curto' },
  servo: { pele: '#c99a72', manto: '#e6d8b8', faixa: '#8a6a40', cabelo: '#2a1d16', estilo: 'curto' },
  s1: { pele: '#e2b48c', manto: '#a8483a', faixa: '#5a3420', capacete: '#c8a048', penacho: '#c0302a', cabelo: '#3a2418', estilo: 'curto' },
  s2: { pele: '#b98a62', manto: '#a8483a', faixa: '#5a3420', capacete: '#c8a048', penacho: '#c0302a', cabelo: '#1e1612', estilo: 'curto' },
  anc1: { pele: '#d9a87e', manto: '#6a5a8a', faixa: '#e8dcc0', cabelo: '#d8d4cc', estilo: 'curto', barba: '#ece8e0', rugas: true },
  anc2: { pele: '#c99a72', manto: '#4a7a6a', faixa: '#e8d8b0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  am1: { pele: '#d0a07a', manto: '#3d6fa6', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto' },
  am2: { pele: '#b98a62', manto: '#c8843a', faixa: '#5a3420', cabelo: '#1e1612', estilo: 'curto' },
  d2: { pele: '#c99a72', manto: '#b0583a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'longo' },
  d3: { pele: '#e2b48c', manto: '#5a8a4a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  d5: { pele: '#d0a07a', manto: '#2e4a86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  velho: { pele: '#d9a87e', manto: '#8a7a5a', faixa: '#e8dcc0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  a1: { pele: '#c99a72', manto: '#c86a4a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b860', cilios: true },
  a2: { pele: '#8a5a3e', manto: '#d8862a', faixa: '#3a2a6a', cabelo: '#141018', estilo: 'curto', barba: '#141018', turbante: '#f2ead8', turbante2: '#c8402a' },
  a3: { pele: '#e2b48c', manto: '#c83a6a', faixa: '#f2c230', cabelo: '#6a3a1a', estilo: 'curto' },
};
const DISC = [];
const SEED131 = { mulher: 23, fa1: 29, fa2: 31, anc1: 10, velho: 47, am1: 14, am2: 16, homem: 5, a3: 61 };
const HD = { jesus: 2.4, mulher: 2.4, fa1: 2.4, anc1: 2.2, velho: 2.0, fa2: 2.0, am1: 1.6, am2: 1.6, homem: 1.6, a3: 1.6 };   // [131] os da história em alta
