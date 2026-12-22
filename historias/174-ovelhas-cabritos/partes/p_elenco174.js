// ——— [174] ELENCO: NENHUM cartão novo (regra 191). O REI (o Filho do Homem) é o cartão de JESUS de 139/148/165 (túnica creme, barba e cabelo castanhos) com a COROA
//   de ouro do cartão do rei de 126/139 (o único coroado: regra 179); os ANJOS são os de 108/165 (silhuetas de luz com asas de pena, sem rosto e sem orelhas).
//   As NAÇÕES reunidas: seis cartões já aprovados, dois que vão para a DIREITA do Rei (os "benditos": fiel, vizinha) e dois para a ESQUERDA (colega, pai); o vizinho é quem ACOLHE o viajante na lembrança.
//   PELES (regra CB/PE): o lado da ESQUERDA nunca mais escuro que o da direita (média 160,1 contra 147,3: o mais claro dos dois lados); os mais escuros do elenco
//   são o fiel e o vizinho (benditos). Os PEQUENINOS (com dignidade, sem estereótipo: túnica simples, nada de remendo, nada de corpo magro): o velho (povo1) com fome,
//   o homem (homem) com sede e o VIAJANTE (o jovem2 de 159 com o capuz de estrada: o forasteiro) ———
Object.assign(ELENCO.jesus, { coroa: '#f2c230' });
const DIR174 = ['fiel', 'vizinha'], ESQ174 = ['colega', 'pai'], NACOES174 = [...ESQ174, ...DIR174];
const PEQ174 = { fome: 'povo1', sede: 'homem', fora: 'jovem2' };
// o VIAJANTE (o forasteiro): o jovem2 de 159 (túnica creme) com o CAPUZ claro de estrada (o capuz é peça aprovada dos cartões; sem cajado: a regra de 108 não deixa nada na mão)
Object.assign(ELENCO.jovem2, { capuz: '#c8b48a' });
