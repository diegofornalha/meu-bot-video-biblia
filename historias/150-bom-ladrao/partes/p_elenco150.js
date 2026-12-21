// ——— [150] ELENCO próprio (só cartões no traço aprovado: nenhum adereço novo). O BOM ladrão (túnica parda simples, SEM barba: a mão deitada no peito fica a ≥ 2/3 do cinto ao queixo sem encostar em barba — regras 82/183/199) e o OUTRO, o que zomba (túnica
//   cinza-arroxeada, barba castanha). PELES variadas (P6/PL): o que ZOMBA nunca é o mais escuro — aqui ele é o MAIS CLARO dos dois ladrões e o bom é o mais moreno
//   do elenco (nenhum "mau" marcado pela pele). Todas da paleta de peles já usada no motor (nenhuma cor nova). Nada de corda, cruz, sangue ou ferida: só o rosto e a conversa ———
Object.assign(ELENCO, {
  bom: { pele: '#a87250', manto: '#8a6a44', barra: '#d8c8a0', faixa: '#5a4a3a', cabelo: '#2a1d16', estilo: 'curto' },
  mau: { pele: '#d0a07a', manto: '#5e5a7a', barra: '#d8c8a0', faixa: '#4a4050', cabelo: '#4a3424', estilo: 'curto', barba: '#4a3424' },
});
Object.assign(HD, { bom: 2.4, mau: 2.4 });
