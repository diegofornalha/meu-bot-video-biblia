// ═════════ [152] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
// [r1 · não bloqueante] o convidado da festa (povo1) não pode lembrar TOBIT (barba grisalha): moço de barba ESCURA e túnica VERDE
Object.assign(ELENCO.povo1, { manto: '#4f7d4a', cabelo: '#3a2a20', barba: '#3a2a20' });
Object.assign(SEED, { tobias: 41, tobit: 43, rafael: 47, raguel: 53, sara: 59, povo1: 67, povo2: 71, fiel: 73, anjo1: 89 });
Object.assign(OLHOS_FALA, { falaCego: 'abrindoCego' });   // [152] a fala do cego (de 055): os olhos de cego fixos, a boca falaN
// ——— a CASA DE TOBIT (a praça AX de 099, diante da parede lisa da casa perto, longe da porta escura): Rafael chega pela ESQUERDA
const RAF_H = [AX - 1.15, 0.5], TOBIAS_H = [AX - 0.1, 0.5], TOBIT_H = [AX + 0.95, 0.35];   // (Tobias entre os dois: o pai à direita dele, Rafael chega à esquerda)
const RAF_H0 = [AX - 2.0, 0.55];                                // 09: Rafael entra andando (de fora do quadro, à esquerda)
const TOBIAS_05 = [[AX - 0.8, 0.55], TOBIAS_H];                // 05: Tobias vem (da esquerda) quando o pai chama
// ——— a ESTRADA (MX, a de 108/139): andam da ESQUERDA para a DIREITA (a direção da viagem: regra 104); o cachorro trota junto, à frente
const EST_Z = { rafael: 0.35, tobias: 0.7, cao: 1.15, sara: 0.35 };
// ——— o RIO (MAR): a câmera de LADO (a água à esquerda da tela, a areia à direita); Tobias na beira, o peixe vem da água
const RIO_NEVOA = [70, 195];   // o rio: a névoa (m) fecha antes da ponta do terreno (200 m à frente); [r1] a faixa do degradê areia → céu mais curta (menos cinza no horizonte)
const RIO_T = [MAR + 0.0, -0.9], RIO_R = [MAR + 0.1, 1.3], RIO_C = [MAR + 0.6, 0.45], RIO_R13 = [MAR + 0.1, 0.6], RIO_C13 = [MAR + 0.5, 1.2];   // 13: Rafael perto da beira, o cachorro na areia atrás dele
const PEIXE_A = V3(MAR - 0.05, 0.0, -2.5);                      // onde o peixe sai da água (14)
const PEIXE_B = V3(MAR + 0.02, 0.85, -2.3);                    // o alto do pulo, junto de Tobias (14: ele recua)
const PEIXE_N = V3(MAR + 0.0, 0.05, -1.85);                     // de volta na água rasa, perto da margem (fim do 14, começo do 16)
const PEIXE_M = V3(MAR + 0.05, 0.3, -0.5);                     // na MARGEM (fim do 16): a areia seca
const RIO_T16 = [[MAR + 0.0, -1.6], [MAR + 0.05, 0.2]], RIO_R17 = [MAR + 0.1, 0.95], AL17_Z = -0.04, AL17_D = [8.6, 8.4];   // 17: Rafael veio para junto de Tobias (o peixe, Tobias e Rafael inteiros e ≥ 28%)       // 16: Tobias puxa andando de costas para a areia
// ——— a casa de RAGUEL (o quintal da praça, AX − 13, longe da casa de Tobit): Raguel e Sara; Tobias e Rafael chegam pela DIREITA
const RAG = [AX - 15.65, 0.4], SARA_Q = [AX - 16.6, 0.3], TOB_Q = [AX - 14.85, 0.5], RAF_Q = [AX - 14.0, 0.45];   // a casa de Raguel: diante do MURO do quintal (AX − 20,5 … AX − 11,5: as pontas longe das cabeças)
const CHEGA_Q = { tobias: [AX - 13.95, 0.55], rafael: [AX - 13.15, 0.5] };
const FESTA = { povo1: [AX - 14.0, 0.45] };
// 32 · a FESTA: Raguel na ponta esquerda, o casal no meio (≥ 25% entre as cabeças: regra 37), o vizinho na ponta direita; os das pontas abrem a mão de FORA, palma para cima
const CAM32 = [1.45, 10.2, -0.7];   // 32: a câmera (alvo y, distância, altura relativa)
const FESTA32 = { raguel: [AX - 16.5, 0.4], sara: [AX - 15.7, 0.3], tobias: [AX - 14.9, 0.45], povo1: [AX - 14.1, 0.45] };   // (o casal no meio a 0,8 m: as mãos abertas das pontas a ≥ 5% da borda, regra 156)
const FESTA_RG = { ...SOLTO_O, ...ikBaixo(-1, 90, 545), concha: 'e' }, FESTA_PV = { ...SOLTO_O, ...ikBaixo(1, 510, 545), concha: 'd' };   // um vizinho na fila, no lugar onde Rafael ficava (Rafael está em Rages: plano 33)
// ——— o QUARTO (KX, de noite, a casa de 086/099 com a lamparina no nicho): o braseiro à direita, Tobias e Sara
const QT31 = [KX + 0.3, 0.3], QS31 = [KX - 1.3, 0.25];   // 31: a oração, de pé e AFASTADOS (regra 37: o vão entre as cabeças ≥ 25% da largura)
const QT = [KX - 0.3, 0.3], QS = [KX - 1.15, 0.25], BRAS_P = V3(KX + 0.3, 0, -0.1);   // (o braseiro longe da escrivaninha de 108, em KX + 0,96)
const PORTA_Q = V3(KX - 2.7, 1.3, -2.4);                        // o vão escuro da porta (por onde a fumaça escura FOGE)
// ——— o EGITO (EGX): Rafael e o jarro
const EG_R = [EGX + 0.15, 0.3], EG_J = V3(EGX + 0.55, 0.32, 0.55);   // (perto: a mão de Rafael alcança a boca do jarro; o jarro em cima de uma PEDRA de 0,32 m)
add(scene, new THREE.Mesh(box(0.56, 0.32, 0.5), toon('#b8a27a')), EG_J.x, 0.16, EG_J.z, 0.01);   // a pedra lisa (cor de pedra clara, a das pirâmides)
// ——— os TEMPOS das ações (conferidos em partes/tempos_152.json)
const PASS_T = [4.6, 6.9];                                      // 03: o passarinho voa por cima de Tobit ("passarinho" 6,49)
const PERDE_T = [6.2, 6.85];                                    // 03: a pupila de Tobit fica cinza (a cegueira) DEPOIS do passarinho
const CHAMA_T_152 = [9.5, 10.1], VEM_T = [9.6, 10.18];              // 05: "chama" 9,52 — a mão chama; Tobias vem
const APONTA_T = [10.75, 11.15];                                // 06: "vai lá em rages" 10,67
const OLHA09 = [18.95, 19.35], ANDA09_152 = [18.55, 19.95];         // 09: "aparece" 18,96 — Rafael entra andando; Tobias vira o rosto
const PALMA10 = [20.75, 21.2], SAI10 = [22.75, 23.25], APONTA10_152 = [23.25, 23.7];   // 10: "eu sou" 21,32 (a palma esquerda se abre ANTES: aberta na palavra); desce; "eu sei o caminho" 23,32 (aponta)
const LUZ11 = [24.7, 25.6];                                     // 11: a luz atrás de Rafael cresce ("percebe" 24,98 — eles não veem)
const ANDA12_152 = [27.05, 28.35];                                   // 12: andam ("vai junto" 27,06)
const PULO14 = [31.0, 31.95, 32.7];                             // 14: sai da água ("enorme" 31,13), alto ("pegar" 31,91), volta à água
const RECUA14 = [31.75, 32.15];                                 // 14: Tobias recua (choque)
const AGARRA16 = [34.15, 34.21], PUXA16 = [34.7, 35.45];         // 16: "agarra" 34,21 (as duas mãos JÁ no peixe); "puxa" 34,70 (anda de costas até a areia)
// [r1 · bloqueante 3] o 16 refeito: as mãos-alvo no desenho (u, v) — as duas no dorso do peixe, os punhos a 136 u = 0,272 m (= 2 × PX_PEGA[0] × 3,4: a distância das pegas);
//   o corpo inclina LEAN16_G° para TRÁS (para a areia) no puxa; endireita, SOLTA (o peixe cai na areia) e os braços voltam (VOLTA16) antes do corte
const PEGA16 = [[232, 690], [368, 690]], LEAN16 = [34.45, 34.75], ENDIREITA16 = [35.4, 35.55], SOLTA16 = [35.58, 35.72], VOLTA16 = [35.6, 35.9], LEAN16_G = 8;
const RIO_T16P = [MAR + 0.05, -0.8], CAM16 = [-1.32, 6.4];
const PEIXE_17 = V3(MAR - 0.07, 0.396, -0.81), PEDRA_P = V3(MAR - 0.15, 0, -0.81);   // o peixe DEITADO na pedra (onde as mãos o soltam no fim do 16: medido) e a pedra embaixo dele
const FRASCO17 = [37.0, 37.45];                                 // 17: o frasquinho sobe na mão ("separar" 37,06)
const ANDA19 = [41.85, 43.7], VIRA19 = [43.0, 43.4];            // 19: andam; Rafael vira o rosto ("solta" 43,22)
const APONTA20 = [44.0, 44.4];                                  // 20: "quando chegar" 44,07 — aponta adiante
const TRAVA21 = [46.65, 47.3];                                  // 21: "trava" 47,28 — Tobias PARA (ia andando) e o rosto vira choque
const PALMA22 = [47.75, 48.15];                                 // 22: a palma da pergunta ("como assim" 47,63)
const CALMA23 = [52.2, 52.6];                                   // 23: a palma serena de Rafael ("queima" 52,27)
const FUMA24 = [53.95, 55.6], FOGE24 = [54.35, 55.55];          // 24: a fumaça sobe; a sombra escura foge ("espanta" 54,35)
const CHEGA25 = [55.75, 56.75];                                 // 25: chegam ("chega lá" 55,92)
const RECON26 = [56.95, 57.3], ABRE26 = [57.6, 58.05];          // 26: "reconhece" 56,92 (o rosto muda) e abre os braços ("parentesco" 57,65)
const HESITA27 = [58.28, 58.75], ACEITA27 = [58.97];            // 27: "hesita" 58,28 (baixa o rosto), "aceita" 58,97 (assente sorrindo)
const POE28 = [60.0, 60.55], VOLTA28 = [60.6, 61.15];                                    // 28: Tobias põe a trouxinha no braseiro ("faz" 60,24)
const FOGE29 = [61.3, 62.15];                                   // 29: "foge" 61,85 — a fumaça escura sai pela porta
const PRENDE30 = [62.9, 63.5], TAMPA30 = [63.2, 63.6];          // 30: a fumaça escura desce no jarro; a tampa ("prende" 63,11)
const ORA31 = [64.7, 65.2];                                     // 31: as mãos postas ("oram" 66,19: já postas)
const CORRE33 = [69.6, 71.0];                                   // 33: Rafael corre ("corre" 69,85)
const VOLTA34 = [71.72, 72.55];                                 // 34: voltam ("voltam" 71,99)
const FEL35 = [72.95, 73.75];                                   // 35: a mão com o frasco vai aos olhos ("passa" 72,98)
const VE36 = [74.85, 75.6];                                     // 36: "volta a enxergar" 74,91 — a pupila escurece e o sorriso abre
const LUZ37 = [76.3, 77.0], TROCA37 = [77.05, 77.6];            // 37: a luz cresce atrás de Rafael; "revela" 77,02 — o moço some por ESCALA e o anjo surge dentro da luz
const COLUNA38 = [79.2, 79.7];                                  // 38: "Deus" 79,60 — a coluna de luz de fora do quadro atrás do anjo
const SOME39 = [80.45, 81.5], CORTE40 = 81.55;   // 39 → 40: o corte logo que ele vira um ponto de luz ("some" 81,41–81,71): o 40 já mostra o lugar VAZIO                                   // 39: "some" 81,41 — o anjo diminui dentro da luz e a luz se apaga
// [152] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _peixe152 = null, _cego152 = null, _fel152 = null, _anjo152 = null, _espirito152 = null, _jarro152 = null, _casal152 = null, _brasa152 = null;
// as poses (todas já aprovadas: as palmas de 139/148, a mão que chama de 118, o cajado de 019/108)
const FALA_PE152 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
const FALA_PD152 = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
const LONGE_D152 = { ...SOLTO_O, ...ikBaixo(1, 545, 505), concha: 'd' };
const LONGE_E152 = { ...SOLTO_O, ...ikBaixo(-1, 55, 505), concha: 'e' };
const PEITO_R152 = { ...SOLTO_O, ...ikRamo(-1, 250, 488, -1) };   // [de 077, aprovado] a mão ESQUERDA no ALTO do peito, deitada (regras 82/183; a checagem _maoPeito ligada)   // a mão DIREITA deitada no peito ("eu sou": regra 183) — Rafael não tem barba
const ORA152 = { ...ikRamo(-1, 291, 565, -1), ...ikRamo(1, 309, 565, 1), ora: true };
const CHAMA_D = t => ({ ...SOLTO_O, ...ikBaixo(1, 545 - 30 * Math.max(0, Math.sin(t * 7)), 525), concha: 'd' });   // a CHAMA: a palma para cima ESTENDIDA, os dedos puxando (u 515–545)   // a CHAMA de 118 espelhada (a direita: a esquerda segura o cajado)
const TATEIA_D = t => ({ ...SOLTO_O, ...ikBaixo(1, 545 + 14 * Math.sin(t * 2.6), 560) });   // (a mão ESTENDIDA para o lado-frente, como o LONGE_D aprovado: nunca o braço em "<" nem o cotovelo aberto no quadril)   // (o cotovelo PARA FORA: o ikBaixo dobrava o braço em "<")   // o cego tateia: a mão direita à frente do peito, devagar
const CAJADO_T = (P = {}) => ({ ...P, armL: BENGALA.armL, bendL: BENGALA.bendL, cajado: true });
const FRASCO_B = { ...SOLTO_O, ...ikBaixo(1, 545, 545) }, FRASCO_BE = { ...SOLTO_O, ...ikBaixo(-1, 55, 545) };   // [152] o frasquinho na mão BAIXA, ao lado do corpo (o cotovelo junto: nem quadril, nem regra 197)
const FRASCO_D = { ...SOLTO_O, ...ikRamo(1, 374, 488, 1) };   // (a mão ALTA, junto do peito, a ≥ 2/3 do cinto ao queixo: regra 197; o cotovelo para fora, o PEITO_D de 103)   // (o cotovelo PARA FORA: o ikBaixo punha o cotovelo no meio do peito, o braço em "<")       // o frasquinho na mão direita, à altura do peito
const FESTA_A = { ...SOLTO_O, ...ikBaixo(-1, 100, 545), ...ikBaixo(1, 500, 545), concha: true };   // braços abertos, palmas para cima (ABRE_A)
// [152 · regra 111] a NOITE do Egito (30): o azul da noiteL de 099 com a luz mais baixa — o brilho casado com o quarto à noite dos dois lados (29 e 31: ~118)
const NOITEE = [1.6, 1.2];   // [152] a noite do Egito um pouco mais clara (casada com o quarto)
AMB.noiteE = { ...AMB.noiteL, hi: NOITEE[0], ki: NOITEE[1] };
// [152 · regras 15/111] o QUARTO à noite (28, 29, 31) com a lamparina mais forte: a luminância casada com a festa de dia (32) e com o Egito (30) — clarear, nunca escurecer o outro lado
const CASAQ = [2.25, 1.6];
AMB.casaQ = { ...AMB.casa, hi: CASAQ[0], ki: CASAQ[1] };
// [152 · regra 111] a FESTA (32) e a corrida (33) no fim da tarde: a tardeT de 091 com a luz entre ela e a da praça — o brilho casado com o quarto à noite (31) e com a estrada (34)
AMB.tardeF = { ...AMB.tardeT, hi: 1.45, ki: 1.2 };
// a MESINHA da mulher (história antiga, x = AX − 15,5) não entra na casa de Raguel
// a ESCRIVANINHA de 108 (e o vasinho em cima) no quarto: fora desta história (cortada na borda em 24/28/29/31)
const ESCRIV152 = scene.children.filter(m => m.position.x > KX + 0.5 && m.position.x < KX + 1.4 && m.position.z > 0.15 && m.position.z < 1.2 && m.position.y < 1.2);   // (as 4 pernas: um pé de trás ficava sozinho, uma vara em pé junto do braseiro)
// (o GRUPO da mesinha com a tigela em cima também entra: a tigela aparecia solta junto da mão de Raguel e de Sara)
const MESINHA152 = scene.children.filter(m => (m.isMesh || m.isGroup) && Math.abs(m.position.x - MESA.x) < 0.35 && Math.abs(m.position.z - MESA.z) < 0.3 && m.position.y < 0.8);
// [152] o braço quase ESTICADO que GIRA no ombro de A até B (o raio interpolado; no meio do giro o braço ESTICA: o cotovelo no meio): o cotovelo fica no meio do braço, nunca aberto com a mão no quadril (regras 4/82); o mesmo ramo (regra 48)
const giraOmbro = (A, Bp, sd, k) => { k = clamp(k); const a = bracoPos(_angPad(A), sd).mao, b = bracoPos(_angPad(Bp), sd).mao, S = [OMBRO[sd], 455], fa = Math.atan2(a[0] - S[0], a[1] - S[1]), fb = Math.atan2(b[0] - S[0], b[1] - S[1]),
  ra = Math.hypot(a[0] - S[0], a[1] - S[1]), rb = Math.hypot(b[0] - S[0], b[1] - S[1]), f = lerp(fa, fb, k), r = Math.min(240, lerp(ra, rb, k) + 12 * Math.sin(Math.PI * k)), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'];
  if (k >= 1) return { ...A, [n[0]]: Bp[n[0]], [n[1]]: Bp[n[1]] };
  return { ...A, ...ikRamo(sd, S[0] + r * Math.sin(f), S[1] + r * Math.cos(f), ramoGesto(A, Bp, sd)) }; };
// [r1 · bloqueante 1] a LUZ de Rafael no 39: sobe de LUZ39_O[0] (a contraluz do 38) a LUZ39_O[1] em LUZ39 e a LUZ39_O[2] enquanto ele encolhe (SOME39): nunca diminui; o tamanho dela acompanha a escala dele só até
//   LUZ39_G (depois fica: a luz ENVOLVE o moço pequeno; nada na FRENTE do rosto, regra 13); ela só se apaga no 40,
//   no lugar VAZIO (FICA40), depois que ele sumiu
const LUZ39 = [80.25, 80.45], LUZ39_O = [0.29, 0.40, 0.50], LUZ39_G = 0.75, LUZ39_CHAO = 0.28,   // (LUZ39_CHAO: a luz termina 0,28 m acima do chão — na tela acima do pé do muro: o aditivo no muro claro × no chão faria um degrau, regra 140)
  FICA40 = [81.55, 82.25];
let _luz39 = null;
function luzRafael39(t, es, C0 = null, apaga = 1) { const ks = ease(t, ...SOME39), kl = ease(t, ...LUZ39), o = (lerp(LUZ39_O[0], LUZ39_O[1], kl) + (LUZ39_O[2] - LUZ39_O[1]) * ks) * luz39Fator() * apaga, g = Math.max(es, LUZ39_G);
  const C = C0 || poseCartao('rafael', 300, 640), P = atras(C, 0.03 + 0.32 * es);   // (atrás dele, mais perto quando ele é pequeno: o centro da luz fica DENTRO do cartão, regra 28)
  const ch = 0.06 + (LUZ39_CHAO - 0.06) * ks, hy = y => Math.max(2 * (y - ch), 3.0 * es);   // (a altura: não passa de LUZ39_CHAO quando ele é pequeno — o glowSemChao subiria o centro para fora do cartão, regra 28)
  // (a forma: enquanto ele encolhe e SOBE, a luz vira uma CHAMA ALTA — razão ≥ 1,65: no 40, sem ninguém na frente, ela não é um disco, regra 28)
  const pc = (y, sx, sy) => { const h = Math.min(sy, hy(y)); return [lerp(sx, Math.min(sx, h / 1.65), ks), h]; }, [a1, b1] = pc(P.y, 1.9 * g, 3.0 * g), [a2, b2] = pc(P.y - 0.2 * g, 2.6 * g, 3.4 * g);
  for (const m of [glowT('p', P.x, P.y, P.z, a1, o, b1), glowT('p', P.x, P.y - 0.2 * g, P.z, a2, 0.55 * o, b2)]) if (m) m.userData.luzDe = 'rafael';
  glowSemChao(ch); _luz39 = { o }; }
// a luz no lugar VAZIO no 40 (o centro dela no fim do 39: Rafael com escala 0,2 e SUBIDO SOBE39 m) se apaga em FICA40
const SOBE39 = 0.9, LUZ40_C = () => V3(RAF_H[0], SOBE39 + 0.72 * 0.2, RAF_H[1]);
const LUZ39_LIMITE = 0.56;   // (o fator do caso no LIMITE, achado por bissecção na própria medida: 0,50 → +35,6; 0,53 → +37,7; 0,56 → +39,8 em 80,467 s, logo abaixo de 40)
const luz39Fator = () => TESTE === 'luz39Fraca' ? 0.3 : TESTE === 'luz39Limite' ? LUZ39_LIMITE : TESTE === 'luz39Cai' ? 1 - 0.5 * ease(_t, 81.0, 81.1) : 1;   // (só nos casos de teste: a luz mais fraca)
const CAM40 = [7.85, 8.6], PEITO40 = [82.5, 83.0];   // [r1] 40: a câmera mais longe (o lugar vazio de Rafael à esquerda no quadro); a mão no peito CHEGA em 83,0 (regra 168)
// [r1 · bloqueante 2] o 17 se divide: 17 "orienta" (35,95–37,00) e 17b "separar coração, fígado e fel" (37,00–38,55): Tobias AJOELHADO junto do peixe; a mão esquerda
//   leva cada parte do lado do peixe à FOLHA na mão direita. SEPARA17B: [a mão chega no peixe, a parte já saiu (cresce do lado do peixe), a parte pousa na folha, x na folha]
const CORTE17B = 37.0;
const CAM17B = [0.75, 0.15, 5.4, 0.5], SEP17B = [0.45, 0.15], PEGA17B = [0.1, 0.066], FOLHA_MAO17B = [340, 680], FOLHA_INCL = 0.5, MAO_E17B0 = [179, 690];
const SEPARA17B = [[37.2, 37.32, 37.6, -0.1], [37.78, 37.88, 38.1, -0.045], [38.26, 38.33, 38.48, 0.01]], OBJ17B = 0.10;
// a FOLHA na mão direita de Tobias (17, 17b, 18): o cabo na mão (FOLHA_MAO17B), a folha para a esquerda diante do corpo, deitada e virada FOLHA_INCL para a câmera
function folhaNaMao152() { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); const Fw = V3(0, 0, 1).applyQuaternion(cam.quaternion); Fw.y = 0; Fw.normalize();
  const Hr = poseCartao('tobias', ...FOLHA_MAO17B), X = Rt.clone(), Y = V3(0, 1, 0).multiplyScalar(Math.cos(FOLHA_INCL)).addScaledVector(Fw, Math.sin(FOLHA_INCL)), Z = X.clone().cross(Y);
  FOLHA152.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); FOLHA152.position.copy(Hr).addScaledVector(Rt, -FOLHA_L / 2 + 0.03).addScaledVector(Fw, 0.07); FOLHA152.position.y -= 0.035;
  FOLHA152.visible = true; FOLHA152.updateMatrixWorld(true); segura('folha', 'tobias', 1, Hr, VERDE_F); return { Rt, Fw, Hr }; }
const naFolha152 = i => FOLHA152.localToWorld(V3(SEPARA17B[i][3], 0.03, 0));
const T17B = [MAR - 0.14, -0.341], FIM17B_E = [272, 688], VOLTA18 = [38.6, 39.2], FECHA18 = [41.15, 41.6], CAM18T = [4.6, 0.3, -0.12];   // 17b/18: Tobias junto do peixe (medido no 17b); a mão esquerda no fim do 17b (na folha)
// a folha DEITADA na pedra (16), na ponta de lá da pedra (longe da cabeça do peixe)
function folhaNaPedra152() { FOLHA152.quaternion.setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0)); FOLHA152.position.set(PEDRA_P.x - 0.05, PEDRA_H + 0.012, PEDRA_P.z - 0.12); FOLHA152.visible = true; FOLHA152.updateMatrixWorld(true); }
// a TROUXINHA (a folha FECHADA) pendurada na mão direita (18 no fim, 19): a ponta dela na mão, deitada ao longo da tela
function trouxaNaMao152(k = 1) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); const Hr = poseCartao('tobias', ...FOLHA_MAO17B), Fw = V3(0, 0, 1).applyQuaternion(cam.quaternion); Fw.y = 0; Fw.normalize();
  TROUXA.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(Rt, V3(0, 1, 0), Rt.clone().cross(V3(0, 1, 0)))); TROUXA.position.copy(Hr).addScaledVector(Rt, -0.15).addScaledVector(Fw, 0.07); TROUXA.position.y -= 0.01;
  TROUXA.scale.setScalar(Math.max(0.05, k)); TROUXA.visible = true; TROUXA.updateMatrixWorld(true); segura('trouxinha', 'tobias', 1, Hr, VERDE_F); }
