// ═════════ [158] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { andre: 151, tiago: 157, joaoAp: 163, filipe: 167, bart: 173, mateus: 179, tome: 181, tiagoA: 191, simaoZ: 193, judasT: 197, judasI: 199 });
const DOZE = ['pedro', 'andre', 'tiago', 'joaoAp', 'filipe', 'bart', 'mateus', 'tome', 'tiagoA', 'simaoZ', 'judasT', 'judasI'];
const MUITOS0_8 = ['vizinha', 'fiel', 'homem', 'falador', 'povo2'];   // os cinco figurantes de antes (de 108/118/137)
// [v161 r1 · regra 113] a GALERA ENORME: os cinco de antes + SETE figurantes do motor (cartões já aprovados, sem turbante, sem os cartões das parábolas — o servo, o pai e os
//   filhos ligam a regra da moldura —, capuz só nos dois de antes, nenhum adereço): 12 pessoas seguindo Jesus no 01 (com cinco era "Jesus com uns poucos"); 9 delas atrás
//   dos doze no 26 (Danielzinho, Daniel e Jovem ficam fora do quadro lá; a borda do chão baixo, a linha do horizonte, passa longe das cabeças: regra 109)
const MUITOS = [...MUITOS0_8, 'povo1', 'sabio', 'hananias', 'misael', 'danielV', 'daniel', 'jovem1'];
// o chão do MORRO de 150 (a elipse de capim de 26 × 3 × 7,5 m em GX, −3, 0,25): os pés de quem está na encosta ficam NA superfície (nada flutuando nem enterrado)
const yM = (x, z) => { const a = (x - GX) / 26, b = (z - 0.25) / 7.5, r = 1 - a * a - b * b; return r > 0 ? -3 + 3 * Math.sqrt(r) : -3; };
// ——— a PLANÍCIE (EX): Jesus anda para a DIREITA à frente da galera, que vem atrás em fila na diagonal (cada um ~1 m atrás e para o fundo: as cabeças sem se tocar)
const JP0_8 = [EX - 0.35, 1.2], JP1_8 = [EX + 0.35, 1.2], JP2_8 = [EX + 2.1, 1.2];   // 01: de JP0 a JP1 (o passo no "seguindo") · 02: ele "some" de JP1 a JP2 (a galera fica)
// [v161 r1] a galera ENORME (12) seguindo Jesus no 01; no 02 os dez do fundo ficam INTEIROS fora do quadro (a câmera do 02 sai de JP1, JP2 e do homem)
// [v161 r4 · regra 186, 7º construtor] a câmera antiga do 01 (3,6 m, 9,1°, fov 36) NÃO comporta doze figurantes sem TOTEM: a faixa atrás de Jesus é proibida (E: meio escondido)
//   e quem fica atrás numa distância entre ~1,4× e ~2,1× a de quem está na frente cai com os pés na cabeça dele. Câmera NOVA, mais alta, mais perto e mais aberta (4,27 m, 7,6 m
//   atrás de Jesus, 17,1° para baixo, fov 46,3: o céu ainda no alto — topo não cinza —, Jesus ≥ 25% e o topo da cabeça acima da linha dos 60%) e TRÊS profundidades da galera
//   (a vizinha e o homem a ~2,2 m; quatro a ~9–10 m; seis a ~23–27 m atrás de Jesus): a razão das distâncias põe os pés de quem está atrás ABAIXO do queixo ou ACIMA da faixa
//   da cabeça de quem está na frente. Achado por busca NA PÁGINA com a AUDIT real como custo (c3/r4/s7/opt.mjs + prob01c.js; conferido a 1/30 em 0–5,2 s: 0 erro)
const GAL_8 = { vizinha: [-0.915, -1.998], homem: [0.867, -2.253], fiel: [-1.449, -11.485], falador: [1.451, -10.436], povo2: [-2.909, -8.96], povo1: [2.468, -10.501], sabio: [-3.128, -21.3], hananias: [-4.22, -22.673], misael: [3.339, -25.973], danielV: [4.522, -26.724], daniel: [-5.816, -25.699], jovem1: [6.803, -30.393] };
// a câmera FIXA do 01: [posição, alvo, fov] (antes [[EX, 3.6, 9.953], [EX, 2.001, -0.047]], fov 36)
const CAM01_8 = [[EX, 4.273, 7.601], [EX, 1.205, -2.399], 46.28];
// ——— o MORRO (GX): JESUS no alto, à DIREITA; os doze numa FILA à esquerda dele (a ordem da chamada), olhando para ele; os grupos de cada plano de nomes com folga
//   (≥ 1,3 m) do grupo vizinho: no plano de um grupo os vizinhos ficam INTEIROS fora do quadro (regra 6). Pedro, André e Tiago chegam 0,3 m mais à esquerda (FILA − 0,3)
//   e dão o passo para Jesus no "vem" (12); Pedro, no 17, dá um passo À FRENTE da fila (PEDRO17)
const JM_8 = [GX + 1.45, 0.6];
// [v161 r4 · regras 26/105/6] ANDRÉ 0,3 m mais à esquerda e 0,6 m mais à frente na fila (GX − 0,75; 1,05; antes GX − 0,45; 0,45): a 1,35 m de Pedro, o lugar dele fica INTEIRO fora
//   do plano a dois de Jesus e Pedro (14, 15) e do close de Pedro (16) — antes 141–254 px dele caíam no quadro sem ele ser desenhado
const FILA_8 = { pedro: [GX + 0.45, 0.5], andre: [GX - 0.75, 1.05], tiago: [GX - 1.8, 0.55], joaoAp: [GX - 2.7, 0.45],
  filipe: [GX - 4.0, 0.5], bart: [GX - 4.9, 0.55], mateus: [GX - 5.8, 0.45], tome: [GX - 7.3, 0.5], tiagoA: [GX - 8.2, 0.55],
  simaoZ: [GX - 9.7, 0.45], judasT: [GX - 10.6, 0.55], judasI: [GX - 12.4, 0.5] };
const VEM3_8 = ['pedro', 'andre', 'tiago'];   // os três que chegam primeiro
// [v161 r2 · regras 134/179] onde os três ESPERAM do 08 ao passo do "vem" (12): antes os três na linha da fila (FILA − 0,2 m em x), alinhados — vistos de qualquer ângulo que não o
//   de frente, as cabeças (0,7 m de largura no cartão) se encostavam, e de frente Jesus e os três não cabiam no quadro com Jesus ≥ 25%: o 10b (Jesus e os DOZE juntos) não existia.
//   Agora um pouco desencontrados (Pedro 0,6 m mais para a frente, André 0,24 m para trás, Tiago 0,4 m para a frente; os três 0,04–0,43 m à esquerda do lugar na fila); no
//   "vem" (12) cada um dá o passo até o seu lugar na fila (0,25–0,72 m, ≥ 0,5 m/s). Achado por busca (c3/ferr/s10p.mjs, recozimento) junto com a câmera e os nove do 10b
const ESPERA_8 = { pedro: [GX + 0.069, 1.350], andre: [GX - 0.698, 0.433], tiago: [GX - 2.123, 1.018] };
const PEDRO17_8 = [GX + 0.45, 0.95];   // Pedro à frente da fila, ao lado de Jesus (depois do 17)
const PASSO_Z_8 = 0.32, PASSO_D_8 = 0.5;   // o PASSO À FRENTE de quem é chamado (o de 159: 0,32 m em 0,5 s = 0,64 m/s)
// ——— o fim (26–30): Jesus com Pedro e João (Pedro sempre à ESQUERDA de Jesus, como no 14–17); a GALERA do começo atrás de três dos doze no 26 (mais à direita no morro)
const PE27_8 = [JM_8[0] - 0.85, 0.6], JO27_8 = [JM_8[0] - 1.7, 0.5];
// [v161 r1 · regras 134/179] o 26 ("DOZE nomes no meio de muitos"): a câmera olha ao LONGO da crista do morro (de +x para −x, 4,5 m acima dos da frente, 11,3° para baixo:
//   o horizonte e o céu no alto do quadro); os DOZE em fileiras (3 na frente, os outros nove atrás, nos vãos, cada um mais alto na tela que quem está na frente dele:
//   as doze cabeças SEPARADAS e contáveis) e a GALERA atrás (9 figurantes a 32–40 m, BEM menores que os doze: "no meio de muitos"; nenhum na faixa dos doze). Posição = (d, s): d = distância da câmera ao longo
//   da crista, s = deslocamento lateral na tela (tan); o arranjo achado por busca sem nenhum erro (cabeças com vão ≥ 1%, rosto livre, ninguém meio escondido atrás dos três da frente,
//   nenhuma mão a < 3% da cabeça de outro — H3 —, o topo da cabeça dos três da frente acima da linha dos 60%; a câmera 4,1 m acima deles, 13,3° para baixo)
// [v161 r4 · regra 186, 7º construtor] o arranjo de antes punha as fileiras exatamente atrás umas das outras (o mesmo s): os pés de Pedro, André, Tiago, Judas e Judas Tadeu
//   caíam na cabeça de quem estava na frente (TOTEM). Lugares NOVOS (os três da frente quase onde estavam; André e Tiago nos vãos entre eles; Pedro, Bartolomeu e João logo
//   atrás dos três da frente, com os pés ACIMA da faixa da cabeça deles; Simão, Tiago de Alfeu e os dois Judas mais longe, nos vãos; a galera a 35–43 m) e a câmera 4,11 m,
//   −13,4°, fov 37,3: achados por busca NA PÁGINA com a AUDIT real como custo (c3/r4/s7/prob26.js: linha.mjs + opt.mjs; conferido a 1/30 em 57,87–72,05 s: 0 erro)
const X26_8 = GX + 28, Z26_8 = 0.25, pos26_8 = (d, s) => [X26_8 - d, Z26_8 - s * d];
const DOZE26_8 = [['filipe', 7.7954, -0.1115], ['mateus', 7.8786, 0.0076], ['tome', 8.4712, 0.1317], ['andre', 10.8418, -0.0517], ['tiago', 11.1801, 0.0677], ['pedro', 14.0719, -0.111], ['bart', 14.4698, 0.0122], ['joaoAp', 14.5794, 0.1237], ['tiagoA', 20.926, 0.1645], ['simaoZ', 17.2028, -0.159], ['judasT', 21.0109, 0.0538], ['judasI', 19.7225, -0.0444]];
const GAL26_8 = [['falador', 39.3614, -0.0203], ['fiel', 41.537, 0.0281], ['homem', 41.0815, 0.0863], ['vizinha', 33.7789, -0.0798], ['povo2', 37.2895, 0.1324], ['povo1', 35.0756, -0.1225], ['sabio', 40.9954, 0.1078], ['hananias', 43.8994, -0.1004], ['misael', 43.2188, 0.0025]];
const CAM26_8 = [4.2032, -15.4285, 37.1233];   // [r4 · 7º] a câmera do 26: [altura acima do chão dos da frente (m), inclinação (°), fov (°)] (antes 4,1 m, −13,26°, 36°)
const cam26_8 = () => { const y = yM(X26_8 - 8.34, Z26_8) + CAM26_8[0], dl = 12; return [[X26_8, y, Z26_8], [X26_8 - dl, y + dl * Math.tan(CAM26_8[1] * Math.PI / 180), Z26_8]]; };
// ——— os TEMPOS das ações (conferidos em partes/tempos_158.json)
const ANDA01_8 = [1.75, 2.85];                    // 01: Jesus e a galera andam JUNTOS ("seguindo ele" 1,83–2,56): 0,7 m em 1,1 s = 0,64 m/s
const SOME02_8 = [3.95, 5.12];                    // 02: Jesus segue SOZINHO para a direita ("some" 4,70–5,05): 1,45 m em 1,17 s; a galera parada
const SOBE03_8 = [5.3, 6.95];                     // 03: Jesus SOBE a encosta ("sobe um monte" 5,43–6,30)
const ORA04_8 = [7.05, 7.95], FECHA04_8 = 8.05, BAIXA04_8 = [8.0, 8.6];   // 04: as mãos se juntam ("orar" 6,56–6,87: logo depois do corte), os olhos fecham e a cabeça baixa ("pensar sério" 7,68–8,46)
const NOITE05_8 = [9.75, 11.3], ESTR05_8 = 10.35;   // 05: o céu ESCURECE ("passa a noite" 9,98–10,73) e as estrelas se acendem
const ESTR06_8 = 11.71;
const DIA07_8 = [14.0, 15.2], ABRE07_8 = 15.0, ERGUE07_8 = [14.6, 15.15];   // 07: o céu CLAREIA ("amanhece" 14,55–15,10); os olhos abrem e o rosto se ergue
const CHEGA08_8 = [15.35, 16.45], CHAMA08_8 = [15.4, 15.85], VIRA08_8 = [15.3, 15.6];   // 08: Jesus vira e CHAMA com a palma ("chama" 15,57) e os três chegam andando ("pra perto" 16,76)
const OLHA09_8 = [[17.5, 17.9], [18.85, 19.25]];  // 09: eles se entreolham ("todo mundo" 17,75) e olham para Jesus ("pera" 18,92)
const OLHA10_8 = [20.5, 21.5];                    // 10: o olhar de Jesus corre a fila ("do nada" 20,42)
// [v161 r2] o 10 DIVIDIDO: o 10 (Jesus de perto, "do nada ele começa a") corta em T10B_8, ANTES de "escolher" (22,10); o 10b ("escolher doze," 22,10–22,90) mostra Jesus E os
//   doze no MESMO quadro: a palma se ABRE para eles em "escolher", fica aberta em "doze" (22,61–22,90: os doze contáveis, DZ) e desce antes do corte para o 11 (T11_8)
const T10B_8 = 21.95, T11_8 = 23.15, PALMA10_8 = [22.0, 22.4], FECHA10_8 = [22.86, 23.13];
// [v161 r4 · B1/B2] a câmera FIXA do 10b NOVA: na frente e à direita de Jesus, 3.02 m de altura (fov 73.7°), Jesus grande à direita e os doze à esquerda e
//   ACIMA da mão dele na tela, morro abaixo: o antebraço aponta para o meio deles (≤ 30°, MV), a palma longe do próprio cabelo/cabeça (≥ 3%, MV) e de todos os cartões; nenhum pé
//   na cabeça de quem está na frente (TT). Achada por busca (c3/r4/f/s10r4.mjs, recozimento: a câmera, os nove, os três e o alvo da palma). Antes: atrás de Jesus, a 4,8 m de altura
const CAM10B_8 = [[GX + 3.968, 3.261, 2.347], [GX - 5.659, -0.292, -0.776], 75.503];   // [r5 · 10º] busca (vão dos doze ≥ 13 px de folga + AUDIT real) a TT 1,1 (folga de 10%): antes [[GX+4,059; 3,106; 2,304], [GX-5,075; 0,156; -0,570], 73,73]   // [r5 · 10º] busca (vão dos doze ≥ 13 px de folga + AUDIT real) a TT 1,1 (folga de 10%): antes [[GX+4,059; 3,106; 2,304], [GX-5,075; 0,156; -0,570], 73,73]   // [7º] a câmera 9 cm mais alta (antes 3,016 / 0,134): as cabeças dos nove descem na tela e saem de perto da borda da planície (ARESTA, regra 109)
// os NOVE ainda não chamados no 10b (fora do quadro de todos os planos do 08 ao 18: lá eles não são desenhados; a fila se alinha fora do quadro antes do 19)
const NOVE10_8 = { joaoAp: [GX - 9.715, -3.52], filipe: [GX - 11.999, 3.421], bart: [GX - 11.47, -5.367], mateus: [GX - 10.794, 0.748], tome: [GX - 13.702, -2.387], tiagoA: [GX - 14.766, 1.685], simaoZ: [GX - 13.129, -0.451], judasT: [GX - 14.653, 2.649], judasI: [GX - 13.875, -1.509] };   // [7º] ajustados na busca NA PÁGINA (c3/r4/s7/prob10.js): a borda da planície a ≥ 4% das cabeças
// [v161 r4] os TRÊS no 10b e no 11: durante o close do 10 (fora do quadro: o caminho inteiro fora, AUDIT LG) eles se aproximam do grupo (pedro 0.86 m, andre 0.90 m, tiago 0.79 m): de
//   ESPERA_8 (08–09, que fica como estava) para ESPERA10B_8 (10b–11); no 12 cada um anda de lá até o lugar na fila
const ESPERA10B_8 = { pedro: [GX - 0.396, 2.19], andre: [GX - 0.935, 1.375], tiago: [GX - 2.196, 0.259] };   // [7º] André 0,26 m mais à esquerda e 0,25 m mais à frente, Pedro 0,11 m mais à frente: no começo do 12 as cabeças dos dois tinham vão < 1% (−16 px)
// [v161 r4 · B1] a palma do 10b: o braço ESTENDIDO para o lado, a palma para cima (concha), o cotovelo abaixo do ombro (ikBaixo); na tela o antebraço sobe para o meio dos doze
const ESCOLHE10_8_ALVO = [17.8, 462.5];
const ESCOLHE10_8 = { ...SOLTO_O, ...ikBaixo(-1, ...ESCOLHE10_8_ALVO), concha: 'e' };
// o CAMINHO da palma (regras 5/48/82 · 7º): um ARCO em volta do ombro (u 214, v 455), em coordenadas polares, da mão solta (u 178,5; v 689,6: r 237, −8,6°) até o alvo
//   (r 196, −87,8°); o raio fica o da mão solta (o braço quase ESTICADO: o cotovelo a < 45 px da reta ombro–mão) até 60% do caminho — a mão já acima da faixa do quadril
//   (v < 585) — e só então encolhe até o do alvo; o arco termina em k = 0,85 (daí até 1 a palma já está no alvo, aberta: a MV-grupo e a AL valem com ela parada). O cotovelo SEMPRE do mesmo lado da reta ombro–mão (ikRamo com s = 1, o mesmo que o ikBaixo escolhe no alvo). Antes: duas
//   retas pelo lado do quadril (ESCOLHE10_8_VIA) com o ikFora — o cotovelo trocava de lado num quadro (22,23 e 23,00) e a mão ficava 3 quadros no quadril com o cotovelo para fora
const MAO_SOLTA_E8 = [178.5, 689.6];
const escolhe10_8 = k => { if (k <= 0.001) return {}; const o = [OMBRO[-1], 455], pol = ([u, v]) => [Math.hypot(u - o[0], v - o[1]), Math.atan2(u - o[0], v - o[1])], [r0, a0] = pol(MAO_SOLTA_E8), [r1, a1] = pol(ESCOLHE10_8_ALVO);
  const q = Math.min(1, k / 0.85), a = lerp(a0, a1, q), r = q < 0.6 ? r0 : lerp(r0, r1, (q - 0.6) / 0.4); return { ...ikRamo(-1, o[0] + r * Math.sin(a), o[1] + r * Math.cos(a), 1), ...(k > 0.85 ? { concha: 'e' } : {}) }; };
// [v161 r3] o ângulo (yaw) das câmeras de 08/09/12 (enq): achado na mesma busca dos lugares de espera
const YAW_8 = { c08: -19.12, c09: 1.66, c12: -20 };   // [r4] o 12: −7,03° → −20° (com André no lugar novo na fila: os três e Jesus ≥ 25%, ninguém cortado)
// [v161 r4 · regras 26/105/6] as câmeras de 12–19 e 25 (enq: [yaw, margem]; cm: [distância no começo, no fim]): em CADA plano o lugar de quem não é desenhado fica INTEIRO fora
//   do quadro (AUDIT LG; c3/r4/f/visall4.mjs no vídeo inteiro). Os closes de Pedro (16) e de Jesus (18, 25) mais perto (≈ 92% da altura, o corpo inteiro): o vizinho a 1,0–1,35 m
//   sai do quadro; o 14 mais aberto (37%) e o 15 mais fechado (46%): o corte 14 → 15 muda o tamanho ≥ 15% (regra 78)
const CAM_R4_8 = { c12: 0.94, c12dy: 0.45, c13: [8, 0.96], c14: [6, 0.75], c15: [-6, 0.94], c17: [-20, 0.94], c19: [12, 0.94], d16: [2.75, 2.7], d18: [2.75, 2.65], d25: [2.75, 2.7] };
const VEM12_8 = [24.45, 24.95];                   // 12: a palma "vem" ("vem" 24,48)
// [v161 r2] o passo de cada um dos três do lugar de ESPERA até o lugar na FILA (distâncias diferentes: o tempo de cada um dá ≥ 0,5 m/s, regra 10)
const PASSO12_8 = { pedro: [24.55, 26.45], andre: [26.45, 26.95], tiago: [24.6, 25.0] };   // [r4/7º] de ESPERA10B: Pedro 1,88 m (0,99 m/s), André 0,55 m (1,10 m/s, depois de Pedro), Tiago 0,26 m (0,66 m/s)   // (André anda DEPOIS de Pedro: juntos, as cabeças se cruzavam no meio do passo)
const ACENO13_8 = [28.15, 29.05], PEITO13_8 = [27.4, 28.1];   // 13: a mão no peito ("oficializando" 28,10) e o aceno ("missão" 29,04)
const OLHA14_8 = [30.2, 30.6];                    // 14: Jesus OLHA para Simão ("olha pra simão" 30,32–31,08)
const PALMA15_8 = [32.45, 32.9];                  // 15: a palma "você" para Simão ("seu nome" 32,42)
const MUDA16_8 = 34.55, ERGUE16_8 = [34.6, 35.1];   // 16: o rosto de Pedro se abre ("o clima muda" 34,51–35,21)
const PASSO17_8 = [36.9, 37.5], PEITO17_8 = [37.45, 38.05];   // 17: Pedro dá um passo À FRENTE da fila ("marca" 36,93) e põe a mão no peito ("papel" 37,46)
const CHAMA18_8 = [40.2, 40.65], OLHA18_8 = [40.85, 41.45];   // 18: a palma chama ("chamando" 40,17) e o olhar corre ("um por um" 40,86–41,45)
const NOME_8 = { andre: 41.79, tiago: 42.54, joaoAp: 43.32, filipe: 44.10, bart: 44.83, mateus: 45.84, tome: 46.79, tiagoA: 47.46, simaoZ: 49.01, judasT: 50.43, judasI: 52.38 };   // o nome (início da palavra)
const SERIO24_8 = 54.4, BAIXA24_8 = [55.6, 56.2];   // 24: o sorriso sai (olhos abertos, sobrancelha neutra: regra 72) e o rosto BAIXA e desvia ("traidor" 55,84)
const ACENO25_8 = [56.95, 57.45];                 // 25: Jesus assente ("hora" 56,87)
const ORA27_8 = [61.8, 62.6], SOLTA06_8 = [13.0, 13.8];   // 06: as mãos postas descem no fim da noite (o 07 começa de mãos soltas)                     // 27: as mãos de Jesus se juntam ("noite inteira de oração" 61,72–63,14)
const SOLTA28_8 = [63.6, 64.3], DIA28_8 = [65.6, 66.95];   // 28: as mãos descem; a luz da manhã CRESCE ("amanhecer" 66,20)
const ANDA29_8 = [67.3, 69.6];                    // 29: Jesus e Pedro partem juntos ("reorganizar a vida" 67,44–68,64)
const OLHA30_8 = [70.0, 70.45];                   // 30: Jesus olha para Pedro, que sorri ("num instante" 70,16)
// [v161 r4 · regras 26/105/6] ONDE cada um ESTÁ em cada plano (o lugar que a pessoa ocupa NAQUELE plano, desenhada ou não): a AUDIT LG confere que quem NÃO é desenhado tem
//   o lugar INTEIRO fora do quadro. null = longe dali (01–07: os doze e a galera na planície). Jesus: no alto (JM) de 04 a 28; no 26 (os doze no meio da galera, na crista)
//   ele está ATRÁS da câmera (é para ele que os doze olham: look 0). Pedro: espera (08–11) → fila (12–16) → à frente da fila (PEDRO17, 17–25) → com Jesus (27–30).
//   André e Tiago: espera (08–11) → fila (12–25; um passo à frente depois do nome). Os NOVE: os lugares do 10b (NOVE10, 08–18: a fila em zigue-zague, que se alinha fora
//   do quadro antes do 19) → a fila (19–25; um passo à frente depois do nome). Do 27 ao 30 os outros DEZ continuam onde estavam no 26 (DOZE26) e a galera também (GAL26);
//   João fica com Jesus e Pedro no 27–28 e, quando os dois partem (29–30), volta para junto dos outros (o lugar dele no 26)
const N_8 = c => { const m = /^(\d+)(b?)/.exec(c || ''); return m ? +m[1] + (m[2] ? 0.5 : 0) : -1; };
const filaPasso_8 = (k, t) => [FILA_8[k][0], FILA_8[k][1] + (t >= NOME_8[k] + 0.05 + PASSO_D_8 ? PASSO_Z_8 : 0)];
const lug26_8 = k => { const d = DOZE26_8.find(e => e[0] === k) || GAL26_8.find(e => e[0] === k); return d ? pos26_8(d[1], d[2]) : null; };
const dx29_8 = t => t < 69.83 ? lerp(0, 1.5, clamp((t - ANDA29_8[0]) / (ANDA29_8[1] - ANDA29_8[0]))) : 1.5;
function lugar158(k, cena, t) { const n = N_8(cena);
  if (k === 'jesus') return n === 26 ? [X26_8 + 1.0, Z26_8] : n >= 4 && n <= 28 ? JM_8 : n >= 29 ? [JM_8[0] + dx29_8(t), JM_8[1]] : null;
  if (VEM3_8.includes(k) && n >= 10 && n < 12) { const q = n === 10 ? clamp((t - 20.30) / (T10B_8 - 20.30)) : 1; return [lerp(ESPERA_8[k][0], ESPERA10B_8[k][0], q), lerp(ESPERA_8[k][1], ESPERA10B_8[k][1], q)]; }   // [r4] durante o 10 eles vão de ESPERA a ESPERA10B
  if (k === 'pedro') { if (n >= 8 && n < 12) return ESPERA_8.pedro; if (n >= 12 && n < 17) return FILA_8.pedro; if (n >= 17 && n <= 25) return PEDRO17_8; if (n === 26) return lug26_8(k); if (n >= 27) return [PE27_8[0] + (n >= 29 ? dx29_8(t) : 0), PE27_8[1]]; return null; }
  if (k === 'joaoAp' && n >= 27 && n <= 28) return JO27_8;
  if (DOZE.includes(k)) { if (n >= 26) return lug26_8(k); if (n >= 19 && n <= 25) return filaPasso_8(k, t);
    if (k === 'andre' || k === 'tiago') return n >= 8 && n < 12 ? ESPERA_8[k] : n >= 12 && n <= 25 ? filaPasso_8(k, t) : null;
    return n >= 8 && n < 19 ? NOVE10_8[k] : null; }
  if (MUITOS.includes(k)) return n >= 26 ? lug26_8(k) : null;
  return null; }
// [158] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _nome158 = null, _traidor158 = null, _ora158 = null, _segue158 = null, _doze158 = null, _maoVerbo158 = null;
// ——— a MANHÃ que nasce: o céu da noite (noiteL de 099: azul-escuro → azul) CLAREIA na MESMA família azul (regra 23: nada de creme ou laranja no meio, que acinzenta) até o azul
//   do começo da manhã (aurora158: a 'tarde' de 154 com a luz um pouco mais alta e mais fria) e, no 28, até a manhã clara (manha158). Nenhum sol, nenhum disco: só o céu
// [v161 · franja] a NÉVOA da manhã (aurora158/manha158) verde-clara quente (a COISAS_NEVOA_COR de 123, "campos ao longe"): a azul-acinzentada (#c8dcea/#cfe0ec), misturada
//   ao verde do chão e dos morros ao longe, deixava uma FAIXA CINZA colada ao céu no 07 (fim), 10 (fim) e no 28 inteiro (ceu.mjs: 105 quadros com franja neutra ≥ 1500 px)
Object.assign(AMB, {
  noite158: { top: '#2a3c94', hor: '#6e8cd0', hs: '#c4cef0', hg: '#3a3a50', hi: 1.3, kc: '#b0bfe8', ki: 0.9, luz: '#e2e8f8', fog: '#4a5480', nuv: '#6a74a0' },   // a NOITE (mais funda que a noiteL de 099: o azul-escuro, a mesma família do céu da tarde e da manhã)
  aurora158: { top: '#3a6cc8', hor: '#a4c6ee', hs: '#ffe8d0', hg: '#5a6a44', hi: 1.2, kc: '#ffdcb8', ki: 1.0, luz: '#fff0dc', fog: '#c4d49c', nuv: '#fff2e0' },
  manha158: { top: '#3a7ad8', hor: '#c0daf4', hs: '#fff4e6', hg: '#6a7a50', hi: 1.4, kc: '#fff0d8', ki: 1.15, luz: '#fff6ea', fog: '#c4d49c', nuv: '#ffffff' },
});
AMB.tarde = { ...AMB.tarde, fog: '#c4d49c' };   // [v161 · franja] a mesma névoa verde-clara na TARDE (01–05): a azul-acinzentada deixava no 04 uma faixa cinza de 1268 px colada ao céu (abaixo do limite de 1500, mas o mesmo defeito)
