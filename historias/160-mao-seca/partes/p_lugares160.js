// ═════════ [160] LUGARES próprios (distantes no mundo: um chão nunca invade o outro). Só peças JÁ aprovadas do motor (o piso de lajes, a parede de blocos de pedra clara e o
//   teto de madeira do salão de 122/139, o batente da porta e o lado de fora claro de 139): nenhum recurso novo de desenho de personagem (regra 191) ═════════
// ——— a SINAGOGA (x = SG = 5000, longe de todos os lugares herdados: o jardim de PX = 3400 vai até 3470): uma sala de pedra clara com o teto de madeira (nada de céu dentro
//   da sala: regra 89), o BANCO de pedra corrido junto da parede do fundo (vazio: ninguém sentado, regra 196) e a PORTA aberta na parede da ESQUERDA (o vão claro, sem
//   folhas: nada abre sem mão, regra 16) por onde Jesus entra; o fundo é uma parede inteira (nenhuma quina atrás das cabeças). NENHUMA letra, rolo escrito, lâmpada ou fogo
//   (o fogo confunde com a luz de Deus, regra 87). O "canto" do homem da mão seca é o canto do fundo à DIREITA (as paredes do fundo e da direita)
const SG = 5000, SG_XE = SG - 6.5, SG_XD = SG + 4.5, SG_FUNDO = -4.6, SG_PZ = 0.45, SG_PW = 2.0, SG_PH = 2.7, SG_EX = 1.4;   // as faces de dentro das paredes (esquerda, direita, fundo) e a PORTA da parede da esquerda (z do centro, largura, altura)
const COLUNAS160 = [];
{ const XM = (SG_XE + SG_XD) / 2, LX = SG_XD - SG_XE;
  add(scene, new THREE.Mesh(box(LX + 1, 0.06, 16), toon('#ffffff', { map: pisoTx('#e2d0ae', 'rgba(150,115,70,.35)', 10) })), XM, 0, 3.2, 0);
  const pedra = toon('#ffffff', { map: blocoTx('#e6d2ae', 3) });
  add(scene, new THREE.Mesh(box(LX + 1, 6.2, 0.4), pedra), XM, 3.1, SG_FUNDO - 0.2, 0.04);                                             // o fundo (inteiro: nenhuma aresta atrás das cabeças)
  add(scene, new THREE.Mesh(box(0.4, 6.2, 16), pedra), SG_XD + 0.2, 3.1, 3.2, 0.04);                                                    // a parede da direita
  const za = SG_FUNDO - 0.4, zb = SG_PZ - SG_PW / 2 - SG_EX, zc = SG_PZ + SG_PW / 2, zd = 11.2;                                                    // a parede da esquerda, com o vão da porta
  add(scene, new THREE.Mesh(box(0.4, 6.2, zb - za), pedra), SG_XE - 0.2, 3.1, (za + zb) / 2, 0.04);
  add(scene, new THREE.Mesh(box(0.4, 6.2, zd - zc), pedra), SG_XE - 0.2, 3.1, (zc + zd) / 2, 0.04);
  add(scene, new THREE.Mesh(box(0.4, 6.2 - SG_PH, zc - zb), pedra), SG_XE - 0.2, SG_PH + (6.2 - SG_PH) / 2, (zb + zc) / 2, 0.04);
  add(scene, new THREE.Mesh(box(LX + 1, 0.3, 16), toon('#8a6040')), XM, 6.25, 3.2, 0.03);                                             // o teto
  // o BANCO de pedra corrido junto do fundo (0,45 m de altura, 0,5 m de fundo), em trechos de ~1,5 m (cada trecho mede a própria frente: P2)
  { const X = [SG_XE + 0.3, SG - 4.0, SG + 1.3, SG_XD - 1.4];   // [r3 retomada · regra 109] 3 trechos (as juntas fora do caminho da cabeça do homem no 07: antes, 6 trechos de 1,55 m punham uma junta atrás da cabeça dele em 30 quadros)
    for (let i = 0; i < X.length - 1; i++) { const w = X[i + 1] - X[i], m = add(scene, new THREE.Mesh(box(w, 0.45, 0.5), toon('#d6c098')), X[i] + w / 2, 0.225, SG_FUNDO + 0.25, 0); OBST.push({ m, o: 'banco da sinagoga' }); } }   // [r2] encostados e SEM contorno: o contorno da ponta de cada trecho (e o vão de 2 cm) desenhava um pauzinho preto em pé junto das pessoas
  // o lado de FORA pela porta: o chão claro e UM painel claro largo, longe (as quinas dele ficam escondidas atrás da parede: nenhuma aresta no vão, regra 109)
  add(scene, new THREE.Mesh(box(6, 0.06, 6), toon('#ffffff', { map: pisoTx('#f2e2bc', 'rgba(170,135,90,.30)', 3) })), SG_XE - 3.2, 0, SG_PZ - SG_EX / 2, 0);
  add(scene, new THREE.Mesh(box(0.3, 8, 14), new THREE.MeshBasicMaterial({ color: '#f6e8c4' })), SG_XE - 6.2, 3.5, SG_PZ, 0);
  // o batente de madeira da porta (os dois montantes e a verga)
  const mad = toon('#5a3a22');
  for (const zm of [zb - 0.1, zc + 0.1]) add(scene, new THREE.Mesh(box(0.5, SG_PH + 0.2, 0.2), mad), SG_XE + 0.04, (SG_PH + 0.2) / 2, zm, 0.02);
  add(scene, new THREE.Mesh(box(0.5, 0.24, zc - zb + 0.6), toon('#c89a40')), SG_XE + 0.04, SG_PH + 0.12, (zb + zc) / 2, 0.02);
  // (sem colunas: o fuste claro de uma coluna atrás de uma cabeça, nos planos de perto, lia como um poste saindo dela — regra 109; a sala fica só com as paredes, o banco e a porta)
}
// [regras 109/120] as ARESTAS verticais da sinagoga que podem ficar atrás de uma cabeça: os montantes da porta
CASAS_A.push(...[SG_PZ - SG_PW / 2 - SG_EX - 0.1, SG_PZ + SG_PW / 2 + 0.1].map(zm => [SG_XE + 0.04, zm, 0.5, SG_PH + 0.2, 0.2]));
// ——— o PÁTIO lá fora (x = SGX = SG + 60): o calçamento claro e a fachada da sinagoga (a mesma pedra) com a porta escura; a parede alta ocupa o fundo inteiro (o céu fica
//   fora do quadro nos planos daqui) — onde os fariseus se juntam aos herodianos ———
const SGX = SG + 60, SGX_FUNDO = -3.2;
{ add(scene, new THREE.Mesh(box(30, 0.06, 24), toon('#ffffff', { map: pisoTx('#dcc8a2', 'rgba(140,105,65,.35)', 10) })), SGX, 0, 4, 0);
  const pedra = toon('#ffffff', { map: blocoTx('#e0caa4', 4) });
  add(scene, new THREE.Mesh(box(30, 7.5, 0.4), pedra), SGX, 3.75, SGX_FUNDO - 0.2, 0.04);
  // a PORTA da sinagoga (o vão escuro com o batente), logo à esquerda dos que conspiram (eles acabaram de sair por ela)
  add(scene, new THREE.Mesh(box(1.5, 2.9, 0.05), new THREE.MeshBasicMaterial({ color: '#3a2a20' })), SGX - 2.7, 1.45, SGX_FUNDO + 0.01, 0);
  const mad = toon('#5a3a22');
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.2, 3.1, 0.3), mad), SGX - 2.7 + s * 0.85, 1.55, SGX_FUNDO + 0.1, 0.02);
  add(scene, new THREE.Mesh(box(2.0, 0.24, 0.3), toon('#c89a40')), SGX - 2.7, 3.12, SGX_FUNDO + 0.1, 0.02);
}
CASAS_A.push(...[-1, 1].map(s => [SGX - 2.7 + s * 0.85, SGX_FUNDO + 0.1, 0.2, 3.1, 0.3]), [SGX - 2.7, SGX_FUNDO + 0.01, 1.5, 2.9, 0.05]);
