// ═════════ [160] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados; o único recurso novo de desenho é o da mão: maoSeca/conchaK) ═════════
Object.assign(SEED, { seco: 37, far1: 41, far2: 43, her1: 47 });
// ——— a SINAGOGA (SG): JESUS entra pela porta da ESQUERDA e fica à esquerda (J); o HOMEM da mão seca no canto do fundo à DIREITA (QS0) e depois NO MEIO (M); os dois FARISEUS
//   no fundo à ESQUERDA, perto da porta (de onde veem Jesus entrar e veem tudo); o POVO (o ancião e a mulher de véu de 118) no fundo, à direita. A MESMA arrumação em todo o vídeo (direção de tela:
//   Jesus sempre à esquerda, o homem à direita dele)
const J160 = [SG - 2.0, 0.4], QJE0 = [SG - 5.0, 0.45];   // Jesus parado e onde ele começa (logo depois da porta)
const QS0 = [SG + 3.0, -2.6], M160 = [SG - 0.9, 0.3];   // [r3 retomada] o MEIO 0,5 m mais para a esquerda (o meio da sala é SG − 1,0): só assim o 07 aberto cabe Jesus + os fariseus + a travessia ≥ 1/3 com ele ≥ 25% (v162/r5/busca07u.py)     // o homem: o canto e o MEIO
const LUG160 = { far1: [SG - 5.3, -2.6], far2: [SG - 4.3, -2.6],   /* [4ª retomada · regras 105/193] os fariseus 0,9 m mais para a ESQUERDA (mais perto da porta): no 07b, de 23°, o fariseu 2 ficava atrás da cabeça de Jesus (v162/r6/ferr/s07b*.js) */ povo1: [SG + 0.5, -3.3], povo2: [SG + 1.5, -3.3] };
const PORTA160 = [SG_XE - 0.5, SG_PZ];   // o vão da porta (por onde Jesus entra e os fariseus saem)
// ——— o PÁTIO (SGX): os dois fariseus e o herodiano junto da parede, de pé (o cochicho: o fariseu 1 À DIREITA do herodiano, inclinado para o ouvido dele; o fariseu 2 ao lado)
const PAT160 = { far2: [SGX - 1.9, 0.3], her1: [SGX + 0.0, 0.45], far1: [SGX + 0.78, 0.4] };
// ——— os TEMPOS das ações (conferidos em partes/tempos_160.json)
const QPASSO_F = 6.5, QPASSO_D = 5 * Math.PI / QPASSO_F, QPASSO_D6 = 6 * Math.PI / QPASSO_F;                 // o passo (de 108): a passada pára com as pernas JUNTAS (sin = 0) — nada de pose que salta no fim
const QANDA01 = [0.1, 0.1 + QPASSO_D6];                                // 01: Jesus entra andando ("entrando" 0,85) e pára antes de "sinagoga" (2,13)
const QOLHA01 = [2.9, 3.5];                                            // 01: "vida seguindo": Jesus olha a sala (para a direita, o povo)
const QLEVA02 = [4.2, 5.3], QLEVA02_M = 5.05,   /* [4ª retomada · regra 197] em DOIS tempos: até 5,05 o antebraço sobe rente ao corpo (k 0 → 0,5, o trecho de movimento grande, devagar); de 5,05 a 5,3 a mão chega ao peito (k 0,5 → 1: o trecho com o cotovelo para fora entre o cinto e 2/3 do queixo dura ~4 quadros, antes 7) */   /* [r3 retomada] 0,7 → 1,1 s: a mão subia 5,9–6,4% da largura por quadro (> 5%, regra 2) */ QBAIXA02 = [6.64, 7.2];   // [r3] 02a: a mão SECA sobe ao peito antes do insert (02b, "mão ressequida"); 02c: "quieto" (6,64) ele baixa a cabeça                     // 02: a mão SECA sobe um pouco, ele olha para ela ("mão ressequida" 5,50) e baixa ("quieto" 6,64)
const QOLHAM03 = [9.9, 10.5], QSEGUE03 = [10.9, 11.6];                  // 03: os fariseus viram os olhos para Jesus ("observando" 10,37) e seguem o passo dele ("cada passo" 11,14)
const QOLHA04 = [12.0, 12.5];                                          // 04: Jesus percebe e olha para eles (à esquerda, no fundo)
const QVIRA05 = [15.75, 16.2], QCHAMA05 = [16.15, 16.7];               // 05: Jesus vira para o homem ("ele" 15,70) e o CHAMA com a palma para cima ("chama o cara" 15,90–16,59)
const QANDA06 = [18.4, 19.55];   // [r3] o homem sai do canto ("vem" 18,60), fora do quadro (no 06 só Jesus aparece), até S07
const QPASSO07_F = 9.75, CORTE07 = 20.68, QANDA07 = [19.62, 19.62 + 3 * Math.PI / QPASSO07_F];   // [4ª retomada · regras 10/38/113] 07a: o homem ATRAVESSA em 3 passos (0,97 s; o passo na razão da velocidade) e pára com as pernas juntas (sin 3π = 0) antes do corte em 20,68 (o fim do silêncio depois de "vai"); 07b (20,68–22,0, "fica ali exposto"): parado no meio, todos olhando
const S07 = [M160[0] + 1.5 * Math.cos(3 * Math.PI / 180), M160[1] - 1.5 * Math.sin(3 * Math.PI / 180)];   // [4ª retomada] de onde ele parte no 07a: 1,5 m à DIREITA do meio, na linha lateral da câmera do 07a (v162/r6/ferr/s07a2.js: 40% da largura, ≥ 27% de altura, 5% das bordas)
// [4ª retomada] as câmeras FIXAS do 07a (a travessia, Jesus no quadro) e do 07b (o homem parado no meio; Jesus e os fariseus inteiros, olhando para ele); ks: quem tem de estar INTEIRO no quadro (TR)
const CAM07A = { P: pos([SG - 0.7, 1.0, 0.3], 3, 10.2, 0.9), L: [SG - 0.7, 1.0, 0.3], fov: 36, ks: ['jesus'] }, CAM07B = { P: pos([SG - 2.9, 1.0, -1.6], 23, 11, 1.0), L: [SG - 2.9, 1.0, -1.6], fov: 38, ks: ['jesus', 'far1', 'far2'] };   // (07a quase de frente, 3°; 07b de 23° pela direita: 20° de diferença, nada de jump cut)
const QVIRA09 = [23.7, 24.3];                                          // 09: Jesus VIRA para a galera ("vira" 23,69–23,97)
const QPALMA10 = [25.5, 26.0];                                         // 10: a palma para a galera ("pera…" 25,48)
const QPALMA11 = [29.0, 29.5];                                         // 11: a palma para o homem ("salvar uma vida" 29,00–30,19)
const QDESVIA13 = [33.85, 34.4];                                       // 13: os fariseus desviam o olhar ("ninguém responde" 33,79–34,81)
const QOLHA14 = [35.6, 36.5];                                          // 14: Jesus OLHA EM VOLTA ("olha em volta" 35,59–36,49), o rosto indignado ("indignação" 36,74)
const QTRISTE15 = 39.86;                                               // 15: o rosto fica triste ("triste" 39,86)
const QVIRA17 = [42.15, 42.6], QPALMA17 = [43.3, 43.8];                // 17: Jesus vira para o homem ("ele fala pro homem" 42,11) e abre a palma ("estende" 43,35)
const QESTENDE18 = [45.06, 45.56];                                     // 18: o homem ESTENDE a mão ("estende" 45,06–45,56)
const QLUZ18 = [45.7, 46.45];                                          // 18: a luz desce de fora do quadro até a mão ("do nada" 45,92–46,45) — chega ANTES da mudança (regra 50)
const QABRE18 = [46.73, 47.3], QNEUTRO19 = 49.72;   // [r3] a mão se ABRE no insert (18b, "a mão tá restaurada"); no 19 o rosto vai de sereno (sobrancelha neutra) a alegre                       // 18: a mão se ABRE ("a mão tá restaurada" 46,73–47,93) e o rosto se abre em alegria
const QAPAGA18 = [47.6, 48.1];                                         // 18: a luz se recolhe para cima (a mão já está sã)
const QOUTRA19 = [48.2, 48.75], QDIR19 = [48.75, 49.15];   // 18: as DUAS mãos lado a lado ("saudável como a outra" 48,12–49,47): a esquerda (sã) vem para o peito e a direita sobe e abre                                        // 19: as DUAS mãos lado a lado ("saudável como a outra" 48,12–49,47)
const QSAI21 = [52.1, 54.74];   // 21: os fariseus SAEM andando para a esquerda, para a porta ("saem" 53,93): ≥ 1/3 da largura na tela, inteiros até o corte                                 // 21: os fariseus SAEM andando para a esquerda ("saem" 53,93)
// [r3] 21: os fariseus partem de S21 (já no caminho da porta: 1,0 m e 0,4 m à frente do lugar de antes), viram a cabeça de perfil e andam até a PORTA (PORTA21_P, no vão) e
//   para fora; o fariseu 1 cruza a borda da esquerda em SAI21_BORDA (deixa o _foco) e está FORA do quadro antes do corte
const PORTA21_P = [SG_XE + 0.2, SG_PZ], PORTA21_M = [SG_XE + 0.04, SG_PZ + SG_PW / 2 + 0.1];   /* [4ª retomada] o montante da ESQUERDA na tela (o da direita fica fora do quadro: o far1 sai por ali) */   // o ponto do caminho no vão e o MONTANTE de perto (o que tem de estar à vista)
// [4ª retomada · regras 38/109] o 21 de FRENTE para a PORTA (a câmera a 15° da normal da parede, 10 m, fov 22): o vão claro ocupa quase a largura toda; os fariseus começam
//   na frente do vão (a 0,6 m da parede), com a porta ATRÁS deles (nenhum batente atravessa a cabeça: cada cabeça fica dentro do vão na tela, a ≥ 4% dos batentes); o far1 vira
//   de perfil, sai PELA PORTA e, lá fora, vira para a DIREITA e sai do quadro pela borda (continua desenhado até sair do quadro: a A1 não deixa um cartão sumir no plano); o far2 vira e anda de lado
//   (≥ 1/3 da largura) pela frente do vão, atrás dele. Pontos (s, l) no referencial da porta: s = para dentro da sala (na direção da câmera), l = para a direita na tela
const P21 = { ang: 15, D: 10, h: 1.6, fov: 32 }, P21_N = [Math.cos(P21.ang * Math.PI / 180), Math.sin(P21.ang * Math.PI / 180)], P21_R = [P21_N[1], -P21_N[0]];
const P21_W = (s, l) => [SG_XE + P21_N[0] * s + P21_R[0] * l, SG_PZ + P21_N[1] * s + P21_R[1] * l];
const W21 = { far1: [P21_W(0.6, 0.5), P21_W(-0.9, 1.6), P21_W(-0.9, 4.6)], far2: [P21_W(1.0, -0.4), P21_W(0.35, 1.4)] }, SAI21_LADO = 1;   // (SAI21_LADO: para onde eles viram e andam na tela: +1 = direita)
const S21 = { far1: W21.far1[0], far2: W21.far2[0] };
const SAI21_T = { far1: 53.3, far2: 53.45 }, SAI21_VIRA = { far1: 53.2, far2: 53.35 }, SAI21_X = { v: 1, borda: 53.93 }, SAI21_V2 = { far1: 1.9, far2: 1.0 };   // [4ª retomada] viram de perfil e andam (o passo na mesma razão da velocidade: 6 rad/s por m/s, nada de deslizar) em linha RETA; SAI21_X.borda: quando o 1º começa a cruzar a borda (deixa o _foco)
const CAM21 = { P: [SG_XE + P21_N[0] * P21.D, P21.h, SG_PZ + P21_N[1] * P21.D], L: [...P21_W(0, 0)].flatMap((v, i) => i === 0 ? [v, 1.2] : [v]), fov: P21.fov };   // [4ª retomada] a câmera FIXA do 21
const CAM22 = { al: [SGX + 0.39, 1.1, 0.42], y0: 10, y1: 4, d0: 5.8, d1: 5.6, dy: 0.3, fov: 36 };   // [4ª retomada · regra 15] a câmera do 22 (lá fora) começa 6° mais à direita, com a quina da PORTA escura por onde eles acabaram de sair na borda esquerda, e gira devagar para os dois (antes yaw 4 → 2): o 1º meio segundo fica ~169 em vez de ~174 (v162/r6/ferr/s22.js); nada de luz mudada
const QCOCH22 = [55.3, 55.7];                                          // 22: o cochicho ("conspirar" 55,47)
const QOLHA22 = [56.35, 56.8];                                         // 22: o herodiano olha para o fariseu ("herodianos" 56,41)
// [r3 retomada · regra 15] a luz da SINAGOGA: a do salão de 139 com a intensidade 12% maior em TODOS os planos da sala (o mesmo lugar e a mesma hora, regra 160): o 21 abre para a porta
//   clara e o corte para o pátio de dia (22, ~174) saltava 30 com o salão de 139 (~145); assim a sala inteira fica ~5 mais clara (nada escurecido, nenhuma cor trocada)
AMB.salao160 = { ...AMB.salao, hi: AMB.salao.hi * 1.12, ki: AMB.salao.ki * 1.12 };
// [160] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _sai21 = null, _trav07 = null, _alegra160 = null, _mao160 = null, _luz160 = null, _sai160 = null, _ver160 = null, _conta160 = null;   // (_sai160: a saída dos fariseus, SA)
// as poses do braço do homem (todas pelo MESMO ramo do cotovelo: regra 48; o ALVO da mão é interpolado: regra 5). A mão SECA é a da ESQUERDA da tela (a do lado de Jesus,
//   que fica à esquerda: ele a estende PARA Jesus)
// a MÃO SECA segura junto do peito: a pose APROVADA da mão no peito (PEITO150 de 150: u 250, v 488, a ≥ 2/3 do cinto ao queixo e a ≥ 3% do contorno da cabeça — W13),
//   com a checagem _maoPeito LIGADA (M1/P); aqui a mão fica FECHADA e encolhida (maoSeca) e o rosto triste olha para ela
const QSECA_E = { ...SOLTO_O, ...ikRamo(-1, 250, 488, -1) };
// a mão ESTENDIDA para Jesus: o braço quase esticado para a esquerda, à altura do peito (a palma para cima depois de sã: a concha do "receber", regra 32 — nunca a palma
//   de pé, que lê "oi"/"pare": OI/N2)
const QEST_E = { ...SOLTO_O, ...ikBaixo(-1, -6, 525) };   // (o braço quase ESTICADO, um pouco abaixo do ombro: "estende" — o cotovelo no meio do braço, nunca em T: T2/O1)
// a mão seca um pouco mais à FRENTE e mais alta no peito (o homem olha para ela em "mão ressequida"): o mesmo ramo do cotovelo, ainda na caixa do peito (M1/P)
const QSECA_ALTA = { ...SOLTO_O, ...ikRamo(-1, 262, 478, -1) };
const QDUAS19 = { ...ikRamo(-1, 226, 488, -1), ...ikRamo(1, 374, 488, 1) };   // [r3 retomada] v 515 → 488 (a altura da mão no peito de 150): a 515 ficava no meio, abaixo de 2/3 do cinto ao queixo, com o cotovelo para fora (regra 197)
// as DUAS mãos abertas, palmas para cima, os braços abertos para os lados à altura do peito — "saudável como a outra"
const ABRE160 = { ...ikBaixo(-1, -15, 510), ...ikBaixo(1, 615, 510), concha: true };   // (os dois braços quase ESTICADOS para os lados, à altura do peito: o antebraço não sobe — B2b —, nada no meio do caminho com o cotovelo para fora — W12 —, as palmas acima de v 530 — D2)
// a palma de quem FALA (a de 148/150: o braço baixo, a palma para cima, a mão longe da barba) — a esquerda e a direita
const FALA_PE160 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
const FALA_PD160 = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
// [regra 188] o topo DESENHADO do pano da cabeça dos fariseus (o 'capuz' em v 94 − o traço): as checagens de borda e de aresta medem no desenho
Object.assign(TOPO_V139, { far1: 88, far2: 88 });
