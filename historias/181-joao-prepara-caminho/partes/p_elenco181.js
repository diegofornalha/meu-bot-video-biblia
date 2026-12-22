// ——— [181] ELENCO (só cartões no traço aprovado): JOÃO = o cartão de 148 (cabelo e barba longos: a regra 199 vale para ele) com a túnica de PELO DE CAMELO de 126 (D.pelos: os
//   tufos e a barra em franja) e o CINTO de couro escuro (a faixa com a fivela); JESUS = o de 139 (túnica clara); o PROFETA antigo = o SÁBIO de 137 (cabelo e barba brancos), só
//   DENTRO da moldura dourada (entra na lista PARABOLA: Z7); o POVO = os figurantes comuns da base (povo1, povo2, fiel, vizinha, moco, homem, falador), peles variadas,
//   nenhum adereço religioso ou étnico; sem turbante (o moço fica de cabelo à mostra) ———
Object.assign(ELENCO.joao, { manto: '#a07a48', barra: undefined, faixa: '#4a2e1a', pelos: true });
delete ELENCO.moco.turbante;
Object.assign(ELENCO.povo1, { manto: '#4f7d4a', cabelo: '#3a2a20', barba: '#3a2a20' });
