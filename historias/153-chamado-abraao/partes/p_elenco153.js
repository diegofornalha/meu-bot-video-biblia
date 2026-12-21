// ——— [153] ELENCO desta história (os herdados ficam definidos: a auditoria herdada os conhece; nunca aparecem) ———
//   ABRÃO (75 anos: cabelo e barba brancos, rugas, turbante claro, o cajado só dele: regra 179), SARAI (véu claro), LÓ (o sobrinho), dois SERVOS ("as pessoas que
//   tinham adquirido", carregando os sacos dos bens) e três CANANEUS (moradores da região: gente comum, nunca "maus"). As PELES variam de clara a bem morena.
Object.assign(ELENCO, {
  abrao: { pele: '#c08a62', manto: '#7a3e2e', barra: '#e8d8b0', faixa: '#e8c860', cabelo: '#e4e0d8', estilo: 'curto', barba: '#ece8e0', rugas: true, turbante: '#efe2c4', turbantePano: '#efe2c4' },   /* (turbante: a mesma cor, para a AUDIT medir o topo e os pixels da peça como antes)  [153 rev 1] o turbante de PANO (toon2.js: as voltas cruzadas em V, sem o nó contornado na frente) */
  sarai: { pele: '#e2b48c', manto: '#3d6fa6', barra: '#e8d8b0', faixa: '#e8c860', cabelo: '#3a2418', estilo: 'longo', capuz: '#efe2c4', cilios: true },
  lo: { pele: '#9a6a48', manto: '#4f8a3e', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  sv1: { pele: '#e8c09a', manto: '#c8843a', faixa: '#3a5a7a',   /* (a faixa marrom tinha, sombreada, a cor do CABELO dele (108,65,36 a ≤10 de #6a3a1a): a regra 199 lia a faixa como cabelo junto da mão) */ cabelo: '#6a3a1a', estilo: 'curto' },
  sv2: { pele: '#6e4430', manto: '#6a5a8a', faixa: '#e8dcc0', cabelo: '#141018', estilo: 'curto', barba: '#141018' },
  cn1: { pele: '#c99a72', manto: '#b0583a', barra: '#f2e6c8', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b860', cilios: true },
  cn2: { pele: '#e0b088', manto: '#2f8a86', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  cn3: { pele: '#8a5a3e', manto: '#d8862a', faixa: '#3a2a6a', cabelo: '#141018', estilo: 'curto', turbante: '#f2ead8', turbante2: '#c8402a' },
});
Object.assign(HD, { abrao: 2.4, sarai: 2.0, lo: 2.0, sv1: 1.6, sv2: 1.6, cn1: 1.6, cn2: 1.6, cn3: 1.6 });
