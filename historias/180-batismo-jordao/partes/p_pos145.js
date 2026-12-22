// ═════════ [145] posições, tempos e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho nem ambiente novo, regra 191) ═════════
Object.assign(SEED, { natanael: 43, filipe: 47, jesus: 37 });
// ——— o lugar A (a FIGUEIRA, p_lugares145): NATANAEL debaixo da copa, o tronco 1,45 m à ESQUERDA dele e 1,9 m atrás; FILIPE chega correndo pela DIREITA (do lado em
//     que Jesus está) e para à direita de Natanael; depois os dois vão para a DIREITA, até Jesus (regra 104: o encontro fica à direita da figueira na tela)
const NA = [FIGT[0] + 1.45, FIGT[1] + 1.9];
const FA0 = [NA[0] + 2.4, 0.6], FA = [NA[0] + 1.05, 0.5];   // (03) Filipe corre 1,35 m da direita até Natanael (≥ 1/3 da largura, câmera fixa: regra 10)
const CORRE_T = [3.72, 5.55];                                 // a corrida ("aparece todo acelerado" 4,24–5,57)
// ——— o lugar B (a ESTRADA, 5 m a leste da figueira: ela fica à vista, inteira, ao fundo do plano 11b): JESUS parado à direita; Natanael (na frente) e Filipe (atrás dele) chegam andando da esquerda
const JS = [MX - 3.2, 0.45], NB = [MX - 4.5, 1.25], FB = [MX - 5.55, 0.8];
const NB0 = [NB[0] - 1.8, NB[1]], FB0 = [FB[0] - 1.8, FB[1]];  // (08a/08b) de onde eles vêm andando, 1,8 m: Natanael em 1,85 s (0,97 m/s), Filipe em 1,65 s (1,1 m/s) (regra 10)
//     (Natanael 0,8 m mais para a frente que Jesus e Filipe: os três ficam em ARCO, não em fila (regra 35), e pela estrada (11b) as cabeças não se cobrem)
const ANDA_T = [20.45, 22.3], ANDA_FI = [20.45, 22.1];   // Filipe (atrás) para um pouco antes, ao lado; Natanael dá os últimos passos até Jesus; // "quando natanael tá chegando" (21,09–22,17)
const OLHA_T = [22.5, 22.95];                                 // Jesus vira o rosto para Natanael ("olha" 22,60)
// ——— os tempos das ações (conferidos em partes/tempos_145.json)
const DESCONF_T = [0.9, 1.4];                                 // 01: Natanael desvia os olhos para o lado ("desconfiado" 1,46)
const VIRA_N_T = [4.25, 4.7];                                 // 03: Natanael vira o rosto para Filipe ("aparece" 4,24)
const FALA_F_T = [7.45, 7.9];                                 // 04: a palma de Filipe sobe ("manda" 7,47 – "achamos" 8,05)
const PERG_N_T = [14.45, 14.9];                               // 06: a palma de Natanael abre ("pera… pode vir" 14,60)
const VEM_T = [19.55, 19.95];                                 // 07: a palma de Filipe aponta para longe, para onde Jesus está ("vem" 19,80)
const VEM_B = [20.0, 20.4];                                  // 07: e a palma desce ANTES do corte para 08a (regra 81: a mão erguida não cai no corte)
const VOCE_T = [23.6, 24.05];                                 // 09: a palma de Jesus vai para Natanael ("aqui vem" 23,81)
const ONDE_T = [27.95, 28.35];                                // 10: a palma de Natanael abre ("de onde" 28,02)
const FIG_T = [33.2, 33.62];                                  // 11: a palma de Jesus aponta para a figueira ("figueira" 33,62)
const CHAVE_T = [35.84, 36.1];                                // 12: o espanto ("vira a chave" 35,84–36,44)
const JOELHO_T = [38.78, 39.28];                              // 13b: Natanael AJOELHA em "tu és o rei" (38,92) [rev 1: de pé e de perto no "filho de deus", 13a]
const POSTA_T = [36.85, 37.45];                               // 13a: as mãos POSTAS sobem e se juntam depois de "rabi" (prontas antes de "filho", 37,76)
const REVER_T = 37.3;                                         // 13: o rosto do espanto (choque) vira o da reverência (sereno, erguido) — fora de ±0,3 s de "rabi" e de "filho"? não: ver a nota no plano
const MAO_J_T = [40.55, 41.0];                                // 14: a palma de Jesus vai para ele ("jesus fala" 40,79)
const LEVANTA_T = [41.05, 41.6];                              // 14: Natanael se LEVANTA
const CEU_T = 46.05;                                          // 15b [rev 3]: o feixe acende em 1,4 s (CEU_D) de "eles vão ver" a "céu aberto" (46,72–47,42): no 1º quadro do 15b (46,167) já existe (kd 0,02 > 0,01)
const CEU_D = 1.4;
const ANJOS_T = [46.15, 50.17];                               // 15b: a janela dos ANJOS (do corte CORTE15 ao corte 50,17; as rotas em ANJOS_ROTA)
const ERGUE_T = [46.8, 47.3];                                 // 15: Natanael e Filipe erguem o rosto para o alto
const OLHA_CEU_T = [47.05, 49.55];                             // 15 [rev 1]: Natanael olha o CÉU, espantado (a troca do rosto longe dos cortes 45,35 e 50,17)
// [rev 1] o 15: Jesus no MEIO do quadro, Natanael de um lado e Filipe do outro; [yaw0, d0, dy, yaw1, d1] (busca.mjs)
const AL15A = [JS[0], 1.3, JS[1]], CAM15A = [-24, 2.7, 0.8, -22, 2.7];   // [rev 3] o 15a: Jesus de PERTO ("e completa"; Natanael e Filipe inteiros fora do quadro, sem FATIA); o 14 (alto, −12°) e o 15b (aberto, −16°) mudam de tamanho no corte
const AL15 = [JS[0] - 0.15, 1.3, JS[1] + 0.2], CAM15 = [-16, 9.6, 1.5, -15, 9.4];   // [rev 2] Filipe entrou no quadro: alvo 0,15 m à direita e 0,4 m mais longe (busca: os três a ≥ 10% das bordas, ≥ 25,6%, Filipe e Natanael a ≥ 80 px do miolo do feixe)
// [rev 1] Filipe no 15 ("ELES vão ver" cita os dois) e no 17: do OUTRO lado de Jesus, no espelho de Natanael (Jesus no MEIO dos dois); ele não aparece do 12 ao 14
const FC = [JS[0] + 0.9, NB[1] - 0.35];   // [rev 2] 0,9 m à direita de Jesus e 0,45 m à frente dele (a 1,25 m ele saía cortado pela borda direita no 15 e no 17)
// [145] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _apontaLonge = null, _ajoelha = null, _levanta145 = null, _corre145 = null, _anda145 = null, _anjos145 = null, _chave145 = null, _desconf145 = null, _figueira145 = null;
// a palma de quem FALA (o braço baixo, a palma para cima, a mão longe da barba): a de 139
const FALA_PE = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
// o "VOCÊ" (regra 58): a mão ESQUERDA estendida para quem está à esquerda na tela, palma para CIMA, à altura do peito, o cotovelo baixo (VOCE_E de 139)
const VOCE_E = { ...SOLTO_O, ...ikBaixo(-1, 78, 548), concha: 'e' };
// "longe" (regras 173/183): a palma aponta para LONGE, o antebraço na diagonal, longe da cabeça (LONGE_D de 139) e o espelho dele para a esquerda (600 − u)
const LONGE_D = { ...SOLTO_O, ...ikBaixo(1, 545, 505), concha: 'd' };
const LONGE_E = { ...SOLTO_O, ...ikBaixo(-1, 55, 505), concha: 'e' };
const LONGE_EA = { ...SOLTO_O, ...ikBaixo(-1, 50, 450), concha: 'e' };   // (11b) a mesma, mais ALTA (punho em v 450, ainda abaixo do ombro): aponta para a COPA da figueira, lá no alto, e não para o corpo de Natanael
// as MÃOS POSTAS (rev 1 da v146: a ORA_9 de 139, dois punhos redondos colados no peito, lia BRAÇOS CRUZADOS, regra 90). Agora as duas PALMAS abertas de dedos para cima
//   (p.palmas, o desenho de 038/087 já existente) LADO A LADO no meio do peito — palma contra palma, as pontas dos dedos acima dos punhos —, os punhos em v 505 (faixa
//   490–520) a 22 unidades do meio, e os cotovelos BAIXOS e para fora (o ramo de baixo do IK): cada antebraço sobe ~32° até as mãos (≥ 30°: lê "postas", não "cruzados")
const ORA_9 = { ...ikRamo(-1, 280, 505, -1), ...ikRamo(1, 320, 505, 1), ora: true };
const ORA_K = 0.62;   // os dedos das palmas postas a 62% (palmasK): a ponta da palma em v 505 − 64 × 0,62 = 465 (com 0,7 a W13 dava 2,9% no 13b, de joelhos e menor), acima dos punhos e longe do queixo (B3: ≥ 430; W13: ≥ 3%)
// [rev 3 da v146] os ANJOS (15b): a figura de anjo APROVADA do motor (regra 191: nada de desenho novo) — o cartão de luz anjo1/anjo2 de 089/092/108 (pele e manto brancos,
//   contorno dourado, semOrelhas) com as ASAS DE PENA de 073/089 (asas(), regra 79), PEQUENOS (ANJOS_ESC), DENTRO da coluna atrás de Jesus: anjo1 pela pista da esquerda e
//   anjo2 pela da direita (a ±ANJOS_DX da meia-largura do cartão de Jesus: o MEIO de cada anjo a ≤ 1× dela, a checagem ANJO longe do eixo), entre o cartão de Jesus e o
//   feixe (ANJOS_ATRAS atrás do cartão: atrás dele, regra 13, e NA FRENTE da luz, a FEIXE145_ATRAS). Os dois já estão no 1º quadro do 15b (o corte CORTE15, com o
//   feixe começando a acender) e ficam até o corte 50,17: nada surge nem some DENTRO do plano (regras 2/14), sem entrar pela borda de cima (os pés antes da cabeça
//   = "cabeça fora do quadro com o tronco dentro", regra 52), e o tamanho é sempre o mesmo (a caixa de 8×8 px do ROSTO clareado nunca é maior que o rosto, regra 193).
//   anjo1 desce um pouco, pousa e SOBE ("subindo" 47,96–48,46); anjo2 DESCE o plano todo ("descendo" 48,58–48,98). Os dois NUNCA na mesma altura (anjo2 sempre ≥ 0,2 m
//   acima: as mãos de um nunca junto das do outro, "de mãos dadas", regra 121), os pés sempre ≥ 0,4 m acima do topo da cabeça de Jesus (folga ≥ 0,5 raio, regras
//   125/13) e a cabeça do de cima abaixo do alto do quadro (a ~2,76 m dos pés, medido às 48,3; a cabeça fica 0,39 m acima dos pés)
//   (a rodada 1 eram riscos de luz 'q' sem figura: o revisor leu "bolhas/gotas subindo", regras 20/79/107)
const CORTE14 = 45.2, CORTE15 = 46.15;   // [rev 3] 14 → 15a ("e completa": Jesus de perto, sem luz) → 15b ("eles vão ver o céu aberto…": os três, o feixe e os anjos; o feixe já existe no 1º quadro do 15b, senão "ANJO sem o feixe")
// as ROTAS: [t, altura dos pés acima do topo da cabeça de Jesus (m)]; entre dois pontos, ease (parte e chega devagar)
const ANJOS_ROTA = { anjo1: [[CORTE15, 1.2], [47.85, 0.40], [47.95, 0.40], [49.95, 1.15]], anjo2: [[CORTE15, 2.25], [50.1, 1.35]] };
const ANJOS_TRILHA = [['anjo1', -1], ['anjo2', 1]];   // [cartão, lado (−1 esquerda)]
const ANJOS_DX = 0.75;     // o desvio de cada pista, em meias-larguras do cartão de Jesus
const ANJOS_ESC = 0.22, ANJOS_ATRAS = 0.08;   // escala do cartão; atrás do cartão de Jesus (m)
function rota145(R, t) { if (t <= R[0][0]) return [R[0][1], 0]; for (let j = 1; j < R.length; j++) if (t <= R[j][0]) { const [t0, h0] = R[j - 1], [t1, h1] = R[j], u = (t - t0) / (t1 - t0), s = u * u * (3 - 2 * u); return [h0 + s * (h1 - h0), Math.sign(h1 - h0)]; } return [R[R.length - 1][1], 0]; }
function anjosNaColuna(t, k, ka, P_) { const T0 = topoCartao(k), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); const JP = cards[k].m.position;   // (P_ é o do render)
  const meiaJ = poseCartao(k, 430, 700).distanceTo(poseCartao(k, 300, 700)), ms = [];
  ANJOS_TRILHA.forEach(([a, sd], i) => { const [h, sg] = rota145(ANJOS_ROTA[a], t);
    const P = atrasCam(V3(JP.x, T0.y + h, JP.z), k, ANJOS_ATRAS).addScaledVector(Rt, sd * ANJOS_DX * meiaJ);
    ESC[a] = ANJOS_ESC * ka; P_(a, P.x, P.z, { e: 'serenoN', look: 0, ...SOLTO_O, semOrelhas: true }, P.y); asas(a, t, { aberta: 0.6, fase: 1.7 * i, vel: 5, amp: 6 });
    ms.push({ m: cards[a].m, k: a, sg, i }); });
  return ms; }
// o MEIO do desenho de um anjo (o ponto que fica no eixo) e os pontos do contorno (pés, cabeça, as pontas das asas) para a folga das cabeças
const anjoCentro145 = e => poseCartao(e.k, 300, 520);
const anjoPts145 = e => [e.m.position.clone(), poseCartao(e.k, 300, 520), poseCartao(e.k, 300, 120), poseCartao(e.k, 120, 700), poseCartao(e.k, 480, 700), ...pontasAsas(e.k)];
function anjoFolga145(e, o) { const F0 = rostoCartao(o), E0 = poseCartao(o, 450, 292), qf = SPx(F0), r = Math.abs(SPx(E0)[0] - qf[0]);
  return Math.min(...anjoPts145(e).map(P => { const q = SPx(P); return (Math.hypot(q[0] - qf[0], q[1] - qf[1]) - r) / r; })); }
// o FEIXE da 145 [rev 3 da v146, regras 28/103/107/13/125]: a rodada 2 terminava a coluna nos OMBROS de Jesus com a peça de baixo mais forte (o máximo da luz NA CABEÇA e
//   um oval em volta dela: o revisor leu AURÉOLA/chama). Agora uma COLUNA contínua do alto (fora do quadro) até o CHÃO, atrás de Jesus, até a POÇA: peças IGUAIS, todas
//   'largo' (FEIXE_LARG × 1,05, FEIXE145_SY de alto, de FEIXE145_PASSO em FEIXE145_PASSO), a de baixo com a ponta (alfa 0 do degradê suave, 62/64 da meia-altura) NO
//   CHÃO (nada de degrau na linha do chão: regra 140, a checagem GLOW CORTADO); a soma no eixo SOBE do chão até o alto e fica plana: nenhum máximo junto da cabeça (a
//   checagem PICO NA CABEÇA); ACENDE no lugar, pelo alfa (não desce: a ponta redonda no alto lia "sol nascente"); sem o miolo estreito
//   A BASE da coluna: UMA peça de FEIXE145_BASE[0] m com a PONTA no chão (o centro na altura do rosto: a luz ao lado da cabeça vem da coluna, ≥ 40 pela regra 42, sem
//   um oval só em volta dela) e, ACIMA, peças de FEIXE145_SUP[0] m, de FEIXE145_SUP[2] em FEIXE145_SUP[2] m, a 1ª com a ponta FEIXE145_SUP[3] m acima do chão, até fora
//   do quadro: a soma no eixo CRESCE do chão para o alto (o máximo fica na coluna, no céu; nenhum máximo junto da cabeça: PICO NA CABEÇA) e nunca estoura dois canais
//   (escolhida por busca: ver o relatório da rodada 3); o feixe fica FEIXE145_ATRAS atrás do cartão (os anjos, a ANJOS_ATRAS, ficam NA FRENTE da luz: regra 13)
const FEIXE145_BASE = [3.2, 0.9], FEIXE145_SUP = [4.0, 0.65, 1.0, 1.9], FEIXE145_O = 0.5, FEIXE145_CHAO = 0.02, FEIXE145_ATRAS = 0.3;
const atrasCam = (X, k, d) => { const fw = cam.getWorldDirection(V3(0, 0, 0)), pr = Q => Q.clone().sub(cam.position).dot(fw); return X.clone().addScaledVector(fw, pr(cards[k].m.position) + d - pr(X)); };
function feixe145(k, kd) { if (kd <= 0.01) return; const P = atrasCam(poseCartao(k, 300, 470), k, FEIXE145_ATRAS), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), ms = [];
  const hc = sy => (FEIXE145_CHAO - P.y) / U0.y + 0.5 * sy * (62 / 64);   // o centro de uma peça de altura sy com a ponta (alfa 0 do degradê suave, 62/64 da meia-altura) no chão
  const peca = (h, sy, w) => { const Q = P.clone().addScaledVector(U0, h), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, FEIXE145_O * w * kd, sy); if (m) { m.userData.feixe = 'largo'; ms.push(m); } };
  peca(hc(FEIXE145_BASE[0]), FEIXE145_BASE[0], FEIXE145_BASE[1]);
  const [sy, w, passo, ponta] = FEIXE145_SUP;
  for (let i = 0; i < 12; i++) { const h = hc(sy) + ponta / U0.y + i * passo; peca(h, sy, w);
    const B = P.clone().addScaledVector(U0, h - 0.5 * sy); if (proj(B.x, B.y, B.z)[1] > 1.05) break; }   // até a ponta de baixo da peça sair por cima do quadro
  _feixe = { k, ms, P, U0, kd, ponta: FEIXE145_CHAO }; }
// [rev 1] o 13a: a câmera dos dois de PERTO (Natanael ≥ 40% no "filho de deus"); [yaw0, d0, dy, yaw1, d1] (escolhida com busca.mjs, ver o relatório)
const AL13A = [NB[0] + 0.52, 1.0, NB[1] - 0.32], CAM13A = [-16, 6.0, 0.3, -12, 5.85];   // (busca: Natanael 0,42 e Jesus 0,35 lado a lado, sem sobrepor)
