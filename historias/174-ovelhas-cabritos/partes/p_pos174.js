// ═════════ [174] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados; o bode é o único desenho novo, regra 191) ═════════
Object.assign(TOPO_V139, { jesus: 47 });   // o topo DESENHADO da coroa do Rei (o mesmo do rei de 139): as checagens de aresta/borda/topo medem no desenho
// ——— o TOPO do monte (y = 0): o TRONO no fundo (THR, virado para +z), o Rei sentado nele (REI_P, os pés no pedestal), as NAÇÕES à frente ———
// a CHEGADA (01): o Rei anda da esquerda para a direita no topo, câmera FIXA de frente (≥ 1/3 da largura: regras 10/38), a luz suave ATRÁS dos ombros (contraluz de 150)
const CHEGA01 = [[MTX - 4.85, 1.2], [MTX - 3.5, 1.2]], CHEGA01_T = [0.35, 2.35];   // 1,35 m em 2,0 s = 0,68 m/s (≥ 0,5: regra 10)
// os ANJOS junto dele (02): de pé dos dois lados, um passo atrás, as asas de pena batendo devagar
const ANJ02 = { jesus: [MTX - 3.5, 1.2], anjo1: [MTX - 4.4, 0.75], anjo2: [MTX - 2.6, 0.75] };
// SENTA (03): de pé na frente do assento e senta em 0,45 s (regra 2) na palavra "senta" (5,548)
const SENTA03 = [5.5, 5.95];
// as NAÇÕES (quatro de todo tipo) diante do trono, vistas do ALTO (36°) em DUAS fileiras bem separadas (4,5 m: na tela os pés da de trás ficam ACIMA das cabeças da da
//   frente, regras 117/186; o trono e o Rei, 7,8 m mais atrás, mais acima ainda, longe das cabeças): na frente o colega e o fiel, atrás (bem acima na tela: ninguém escondido atrás de ninguém) o pai e a vizinha. JUNTAS (o fim do 04, o começo
//   do 05b) e SEPARADAS (o fim do 05b: em cada fileira, os da direita à direita do Rei na tela, os da esquerda à esquerda); o meio fica ABERTO diante do Rei
const NAC_ZA = 4.0, NAC_ZB = -0.5;
// (os de trás ALINHADOS na tela com os da frente: a posição deles é a da frente vezes a razão das distâncias à câmera, NAC_K — cada um fica inteiro ACIMA do seu par)
const NAC_K = 10.0 / 5.5;
// [rev 1 · regra 196] (o referencial da câmera das nações: NAC_RT = a direita da tela, NAC_FT = para a câmera; a de trás ALINHADA na tela com a da frente pela razão NAC_K.
//   [construtor 3] NAC_YAW = 0: as posições aprovadas de antes; o Rei sai do 04/05b pela câmera INCLINADA, CAM04_174/CAM05B_174 — o trono fica acima da borda de cima)
const NAC_YAW = 30, NAC_RT = [Math.cos(NAC_YAW * Math.PI / 180), -Math.sin(NAC_YAW * Math.PI / 180)], NAC_FT = [Math.sin(NAC_YAW * Math.PI / 180), Math.cos(NAC_YAW * Math.PI / 180)];
const NAC_C = [MTX, NAC_ZA], NAC_CAM = [MTX + 5.5 * NAC_FT[0], NAC_ZA + 5.5 * NAC_FT[1]];   // o meio da fileira da frente e a câmera do 04 (no chão: 5,5 m à frente dela)
const nacF = s => [NAC_C[0] + s * NAC_RT[0], NAC_C[1] + s * NAC_RT[1]];   // na fileira da frente, s m à direita da tela
const nacT = s => { const P = nacF(s); return [NAC_CAM[0] + (P[0] - NAC_CAM[0]) * NAC_K, NAC_CAM[1] + (P[1] - NAC_CAM[1]) * NAC_K]; };   // na de trás, na mesma linha de visão
const JUNTA174 = { colega: nacF(-0.55), fiel: nacF(0.55), pai: nacT(-0.55), vizinha: nacT(0.55) };
const LADO174 = { colega: nacF(-0.95), fiel: nacF(0.95), pai: nacT(-0.95), vizinha: nacT(0.95) };
// a CHEGADA das nações (04): cada um vem de FORA e de TRÁS (35% mais para fora, 0,9 m para trás) até o lugar junto; "junta" (7,96)
const VEM04 = Object.fromEntries(Object.entries(JUNTA174).map(([k, [x, z]]) => { const l = (x - NAC_CAM[0]) * NAC_RT[0] + (z - NAC_CAM[1]) * NAC_RT[1];   // [rev 1] o "de fora" e o "de trás" no referencial da câmera
  return [k, [x + 0.35 * l * NAC_RT[0] - 0.9 * NAC_FT[0], z + 0.35 * l * NAC_RT[1] - 0.9 * NAC_FT[1]]]; }));
const VEM04_T = [7.3, 8.9];
// [rev 1 · regra 196] as câmeras FIXAS do 04 e do 05b: as mesmas posições de antes, o alvo mais perto (a câmera mais inclinada) — a borda de cima do quadro passa ABAIXO do
//   trono e do Rei (12 m atrás das nações: de frente e de longe ele lia "em pé"); quem fica no quadro são as nações (≥ 25%: regra 7)
const CAM04_174 = { p: [NAC_CAM[0], 5.0, NAC_CAM[1]], al: [NAC_C[0] - 2.9 * NAC_FT[0], 0.55, NAC_C[1] - 2.9 * NAC_FT[1]], fov: 39 }, CAM05B_174 = { p: [NAC_C[0] + 5.6 * NAC_FT[0], 5.1, NAC_C[1] + 5.6 * NAC_FT[1]], al: [NAC_C[0] - 2.9 * NAC_FT[0], 0.55, NAC_C[1] - 2.9 * NAC_FT[1]], fov: 42 };
// [rev 1 · regra 196] as câmeras dos planos do Rei SENTADO (cm: o giro y0 → y1 em graus em volta do Rei, + = do lado +x; dy = a altura sobre o alvo): todas a ≥ 48° da frente do
//   trono (3/4: S196_GIRO 45) e a ≥ 38° acima do ombro desenhado (S196_ELEV 35). O LADO segue o olhar: quem olha os da DIREITA (07/09/15) com a câmera do lado −x (o trono
//   virado para a direita da tela, os benditos à direita); quem olha/vira para os da ESQUERDA (18/24/26) do lado +x; 03/05a/17/27 alternam o lado no corte (regra 78)
const CAM174 = { '03': { y0: 52, y1: 48, dy: 4.1 }, '05a': { y0: -52, y1: -48, dy: 2.35 }, '07': { y0: -52, y1: -48, dy: 2.35 }, '09': { y0: -52, y1: -48, dy: 2.35 },
  '15': { y0: -52, y1: -48, dy: 2.35 }, '17': { y0: -52, y1: -48, dy: 2.35 }, '18': { y0: 52, y1: 48, dy: 3.5 }, '24': { y0: 52, y1: 48, dy: 2.35 },
  '26': { y0: 52, y1: 48, dy: 2.35 }, '27': { y0: -52, y1: -48, dy: 3.1 } };   // 0,92 m em 1,6 s = 0,58 m/s (regra 10)
// depois de separados, fora do quadro (entre o 05b e o 08: 4,8 s), cada lado se junta em DUPLA à frente (os de trás andam ~4 m, 0,8 m/s): os PARES do resto do vídeo
// [174] em cada dupla o de FORA fica 0,5 m mais à FRENTE (mais perto da câmera): com a câmera do lado de DENTRO (o Rei fora do quadro do lado dele, regras 104/187)
//   as duas cabeças ficam separadas na tela (com o de fora atrás, a linha de visão passava pelos dois: cabeças sobrepostas, regras 188/193)
const PAR174 = { fiel: [MTX + 1.0, NAC_ZA], vizinha: [MTX + 1.85, NAC_ZA + 0.5], colega: [MTX - 1.0, NAC_ZA], pai: [MTX - 1.85, NAC_ZA + 0.5] };
// SEPARAR (05a): o braço direito do Rei se abre para a DIREITA da tela e o esquerdo para a ESQUERDA ("separar" 11,04) — o gesto de dividir, a palma aberta
const SEPARA05 = { d: [10.95, 11.35], e: [11.15, 11.55] };
// e as nações se separam (05b): cada lado anda para o SEU lado (0,85 m em 1,2 s = 0,71 m/s); ninguém atravessa ninguém (cada lado já estava do seu lado)
const ABRE05_T = [11.7, 12.45];   // 0,45 / 0,55 m em 0,75 s = 0,6 / 0,73 m/s (regra 10)
// o REBANHO (06): misturado no meio (em cada fileira os bodes à ESQUERDA das ovelhas) — as OVELHAS vão para a DIREITA em "ovelhas pra direita" (13,44) e os BODES para a
//   ESQUERDA em "bodes pra esquerda" (14,56); câmera FIXA de frente, os bichos de PERFIL na palavra (regra 186); o Rei no trono lá atrás (o pastor que separa)
// cinco FILEIRAS (z) aos pés do trono, mais perto da câmera que os pés do Rei (na tela nenhum bicho cobre o corpo dele): em cada fileira um bode e uma ovelha, o bode
//   à esquerda (ninguém atravessa ninguém); a divisa muda de fileira para fileira (o rebanho começa MISTURADO na tela) e cada bicho anda ≥ 0,25 m para o seu lado
const REB_X = 0.5;
const REB06 = [   // [bicho, x0 (misturado, m a partir de MTX), x1 (separado), z]
  ['b0', -0.225, -0.495, -6.45], ['o0', 0.225, 0.495, -6.45],
  ['b1', 0.0, -0.675, -6.1], ['o1', 0.45, 0.675, -6.1],
  ['b2', -0.405, -0.675, -5.75], ['o2', 0.045, 0.405, -5.75],
  ['b3', 0.09, -0.54, -5.4], ['o3', 0.45, 0.675, -5.4],
  ['b4', -0.18, -0.45, -5.05], ['o4', 0.27, 0.54, -5.05]].map(([id, a, b, z]) => [id, a * REB_X, b * REB_X, z]);
const REB_S = 0.42;   // a escala dos bichos (≈ 0,5 m de comprimento)
// [rev 1 · regra 196] o 06 de TRÊS-QUARTOS e do ALTO (REB_YAW; o Rei sentado com a câmera a ≥ 35° e ≥ 45°: S196): o rebanho no referencial da câmera — o passo de lado
//   na direita da TELA (REB_RT) e cada fileira a f m do Rei PARA a câmera (REB_FT): na tela nada muda (as ovelhas à direita do Rei, os bodes à esquerda) e cada bicho fica
//   de PERFIL para a câmera (ry = REB_YAW); as fileiras mais perto do trono (f 0,95–2,15, 0,3 m entre elas: a 1,7–3,1 m, com a câmera alta, ficavam vistas de cima demais)
const REB_YAW = 50, REB_RT = [Math.cos(REB_YAW * Math.PI / 180), -Math.sin(REB_YAW * Math.PI / 180)], REB_FT = [Math.sin(REB_YAW * Math.PI / 180), Math.cos(REB_YAW * Math.PI / 180)];
const reb06W = (s, z) => { const f = 0.9 + (z + 6.45) / 0.35 * 0.24; return [REI_P[0] + s * REB_RT[0] + f * REB_FT[0], REI_P[1] + s * REB_RT[1] + f * REB_FT[1]]; };
// a câmera FIXA do 06: 5,0 m do Rei no chão, a 38,5° acima do ombro desenhado (0,90 m) dele; o alvo no rebanho (0,9 m à frente do Rei, a 0,5 m do chão)
const CAM06 = { d: 4.9, y: 0.90 + Math.tan(38.5 * Math.PI / 180) * 4.9, fa: 0.9, ya: 0.5, fov: 42 };
const OV06_T = [13.4, 14.4], BD06_T = [14.5, 15.5];
// as LEMBRANÇAS (na PLANÍCIE de 159, x = JX: o capim e os morros ao longe; as tendas da Babilônia escondidas; a câmera a 25° — a muralha da cidade FORA do quadro e
//   os morros atrás de todos, escondendo o fim do capim: regras 109/68): o PÃO (10), a ÁGUA (11), o VIAJANTE (12), o pobre com o pão (16), a TIGELA VAZIA (20/25) e quem passa (20b/21). LEM_Y = o ângulo da
//   câmera; lemR(C, s) = o ponto a s metros de C na direção da DIREITA da tela (quem dá fica à direita, quem recebe à esquerda: a entrega aprovada de 128/165)
const LEM_Y = 25, lemR = (C, s) => [C[0] + s * Math.cos(LEM_Y * Math.PI / 180), C[1] - s * Math.sin(LEM_Y * Math.PI / 180)];
const C10 = [JX, 8.0], C11 = [JX + 5.0, 4.0], C12 = [JX - 5.0, 4.0];
const LEM = { povo1: lemR(C10, -0.43), fiel: lemR(C10, 0.43), homem: lemR(C11, -0.43), vizinha: lemR(C11, 0.43), vizinho: lemR(C12, 0.45) };
const PAO_T0_174 = 23.15, PAO_TP_174 = 24.0;   // as mãos sobem em "vocês me deram" (23,48) e o pão troca de dono em "deram" (23,92–24,1)
const COPO_T0_174 = 25.05, COPO_TP_174 = 25.75;   // o copo d'água: as mãos em "me deram" (25,44) e troca de dono em "deram" (25,60–25,90)
const VIAJA12 = [lemR(C12, -1.5), lemR(C12, -0.45)], VIAJA12_T = [26.55, 27.75];   // o viajante (de capuz, a túnica clara de estrada) chega andando (1,1 m em 1,2 s = 0,92 m/s; câmera FIXA: ≥ 1/3 da largura, regra 38)
const ACOLHE12 = [27.8, 28.25], SORRI12 = 28.35;   // "vocês" (27,84): a palma do anfitrião para ele; "acolheram" (28,32): o viajante sorri
// o RIO de luz do Reino (08) e da vida eterna (28): a coluna de 165 (só luz, de fora do quadro, ATRÁS deles) e a poça
const LUZ08 = [19.35, 20.1], ERGUE08 = [19.6, 20.1], VEM08 = [18.15, 18.65];   // o passo do "vinde": 0,3 m em 0,5 s (0,6 m/s)
// os JUSTOS sem entender (13): perplexos em "sem entender" (30,48), as palmas abertas para cima em "perguntam" (31,28)
const PERPLEXO13 = 30.45, PALMAS13 = [31.2, 31.65];
// "um dos menores dos meus irmãos" (16): o velho de mãos soltas (sem pão: o pão só existe no 10); a luz ATRÁS dele cresce em "meus irmãos" (38,36)
const LUZ16_174 = [38.25, 39.0];
// "fizeram a mim" (17) / "não fizeram a mim" (26): o Rei olha PARA NÓS e inclina a cabeça de leve na palavra "mim" (a mão no peito não cabe no Rei: com a barba
//   longa, a regra 199 — 3% da barba — e a M1 — 2/3 do cinto ao queixo — não se cumprem juntas)
const PEITO17_174 = [39.35, 39.75], PEITO26_174 = [59.4, 59.8];   // [rev 1] o 17 e o 26: a palma aberta em concha sobe antes de "mim" (no 17, sem pão: o Rei RECEBE)
const BAIXA18_174 = [40.3, 40.75];   // [rev 1] o 18 começa com a concha do fim do 17 (regra 81) e ela desce ANTES de "vira" (40,88): ele vira de mãos soltas   // [174] a mão DEITADA no peito (PEITO165, o rosto erguido) chega antes de "mim" (39,68 / 59,72) e fica; desce no plano SEGUINTE (regra 81)
const DIVIDE27_D = [60.55, 61.05], DIVIDE27_E = [60.75, 61.25];   // [174] o gesto de dividir do 27 (o do 05a), fora de ±0,3 s das palavras-chave
// vira para a ESQUERDA (18): "vira" (40,88); o rosto pesa (triste, nunca raiva) em "pesa" (42,64)
const VIRA18 = [40.85, 41.4], PESA18 = 42.3;
// "se afastem de mim" (19): os da esquerda RECUAM (para a esquerda, para longe do Rei) 0,45 m e baixam o rosto
const AFASTA19 = [43.6, 44.15];   // 0,35 m em 0,55 s (0,64 m/s)
// "não me deram" (20/21): quem passa ANDA de lado e não para (câmera FIXA, ≥ 1/3 da largura), sem olhar; a tigela e a palma continuam VAZIAS
const PASSA20 = [lemR(LEM.povo1, 0.85), lemR(LEM.povo1, 1.85)], PASSA20_T = [45.3, 46.9];   // do lado dele para LONGE (para a direita da tela), na mesma profundidade: nunca na frente dele
const PASSA21 = [lemR(LEM.homem, 0.85), lemR(LEM.homem, 1.85)], PASSA21_T = [47.6, 49.3];
// os da esquerda RETRUCAM (22): perplexos, as palmas abertas em "retrucar" (50,24)
const PALMAS22 = [49.85, 50.3];
// o FIM: os da direita vão para a LUZ (28, "vida eterna" 63,52) e os da esquerda vão EMBORA para a esquerda, tristes (29, "outros" 64,72) — nada de fogo
const VAI28_T = [62.85, 64.2], VAI29_T = [64.6, 66.3];
const LUZ28 = [63.15, 63.85];   // [174] a luz desce em "vida eterna" (63,52), DENTRO do plano (o brilho sobe aos poucos depois do corte 27 → 28: regra 15)
const VAI_D = 1.2, VAI_E = 1.2, JUNTO28 = [0.85, 0], JUNTO29 = [0.8, 0.5], M28 = 0.08, M29 = 0.08;   // [174] o fim (28/29): quanto cada dupla anda (m), o de fora [lado, à frente] do outro (m) e a margem do quadro   // [174] no fim (28/29) as duplas andam JUNTAS (0,6 m de um ao outro, o de fora 0,5 m à frente): a partida cabe em ≥ 1/3 da largura com os dois ≥ 25% (regras 7/38)
const VEM_D = 0.3, AFASTA_D = 0.35;   // o passo do "vinde" (08) para o Rei e o recuo do "se afastem" (19)
// marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _trono174 = null, _rebanho174 = null, _vem174 = null, _naoDeu174 = null, _afasta174 = null, _lados174 = null, _deus174 = null;
// as poses: a palma do "vem"/"você" para o lado do alvo (FALA_PD/PE de 150), as palmas abertas para cima ("como assim?": CONCHA_B), a mão no peito (PEITO_B), o
//   braço que SEPARA (LONGE_D de 139 e o espelho LONGE_E165): a palma aberta, o cotovelo baixo, longe da cabeça (regras 3/132/173)
// o COPO D'ÁGUA de 159 (a água azul à vista na boca) nas mãos: pousado SOBRE a palma (a pega é o fundo dele, como o pão de 128), a cor do barro para a regra 55
const COPO_GRIP174 = COPO159_FUNDO, COR_COPO174 = '#d89a5a';
const altCopo174 = () => { const a = ptAdereco(COPO159, 45, 28), b = ptAdereco(COPO159, 45, 112), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
// o copo LEVADO por quem passa (21): na mão direita à frente do peito (v 520: regra 133), o cotovelo junto do corpo
const COPO_LEVA174 = { ...FALA_PD150 };   // (a palma do "você" de 150, aprovada: no corte para o 22 a mão continua no lugar, regra 81)
