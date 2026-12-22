// ═════════ [165] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { hananias: 97, joao: 151, f1: 157, f2: 163, s1: 167, s2: 173, moco: 179, povo1: 181, povo2: 191, vizinha: 193, vizinho: 197, homem: 199, falador: 211, servo: 223, colega: 227, pai: 229 });
Object.assign(TOPO_V139, { vizinho: 59, moco: 59 }); delete TOPO_V139.colega;   // [r1] o colega sem turbante (o topo é o do cabelo)
// a 'parábola' de 139/148 usava estes cartões; aqui eles são o povo do monte, sem moldura (como 159 fez com o rei e o guarda)
for (const k of ['servo', 'colega', 's1', 's2', 'pai', 'f1', 'f2', 'joao']) { const i = PARABOLA.indexOf(k); if (i >= 0) PARABOLA.splice(i, 1); }   // o topo DESENHADO do turbante (as checagens de aresta/borda medem no desenho)
// ——— o PÉ do monte (a planície, y = −5): a multidão colada em Jesus (01), o vaivém (02), o "vê" (03). A câmera do lado de +x olha para −x: o MONTE fica ATRÁS de Jesus.
//   Ninguém na linha da câmera com ele (só dos lados, a ≥ 1,7 m em z): no close do 03 a multidão fica toda fora do quadro (nada de fatia, regra 26) ———
const PE0 = [MTX + 30, MTZ];
const PE01 = { povo1: [PE0[0] - 1.6, -1.15], homem: [PE0[0] - 1.6, 1.15],
  s1: [PE0[0] - 4.0, -0.73], f2: [PE0[0] - 4.0, 0.73],
  fiel: [PE0[0] - 8.5, 0], falador: [PE0[0] - 8.5, -1.97], misael: [PE0[0] - 8.5, 1.97],
  moco: [PE0[0] - 13.0, -1.22], povo2: [PE0[0] - 13.0, 1.22], azarias: [PE0[0] - 13.0, -3.45], jovem2: [PE0[0] - 13.0, 3.45] };   // [r1] a multidão COLADA em quatro fileiras (1,6; 4; 8,5; 13 m: 12 pessoas com Jesus) com a câmera mais alta: cada fileira sobe na tela; os pés de quem está atrás ficam nos VÃOS das cabeças da fileira da frente ou ≥ 5% ACIMA do topo delas (FP, regras 117/186)
// o VAIVÉM (02): mais adiante na planície (PE2), quatro andam em profundidades diferentes, dois para cada lado (a câmera FIXA, regra 10)
const PE2 = [MTX + 31, MTZ + 14];
const VAI02 = [['azarias', 1.6, 1.6, 0.6, -0.6], ['jovem2', -5.5, -4.0, -1.9, -1.9], ['falador', -4.0, -5.5, 1.9, 1.9]];   // [k, Δx0, Δx1 (+ = perto da câmera), z0, z1]: o da frente atravessa da direita para a esquerda; os dois de trás andam em PROFUNDIDADE (um vem, o outro vai), cada um num lado, fora da faixa do da frente (nenhum passa atrás dele: regra 105)
const VAI02_T = [3.1, 5.3];   // 1,2 m em 2,2 s = 0,55 m/s; os de trás 1,5 m = 0,68 m/s (≥ 0,5: regra 10)
// ——— a ENCOSTA (04): Jesus sobe pela parte mais íngreme (r 16,9 → 15,1: o chão sobe 0,8 m em 1,8 m), da direita para a esquerda da tela, câmera FIXA de lado ———
const SOBE04 = [[MTX + 16.9, MTZ], [MTX + 15.1, MTZ]], SOBE04_T = [7.5, 8.85];
// ——— o TOPO (y = 0): Jesus SENTA (sobre os calcanhares, o "sentar na relva" aprovado de 109/110: câmera ALTA ≥ 35° e as solas à vista, regras 1/53/57) e fica sentado
//   até o fim; os discípulos de pé perto dele; a multidão num arco à frente (cada exemplo das bem-aventuranças no SEU lugar do arco) ———
const JSE = [MTX, -1.0];
const SENTA05 = [8.96, 9.42];
const DSC = { pedro: [MTX + 0.9, 0.3], joao: [MTX + 1.7, 0.45], hananias: [MTX - 1.25, 0.25] };
const DSC25 = { pedro: [MTX + 1.25, 0.2], joao: [MTX + 0.6, 0.95], hananias: [MTX - 1.25, 0.25] };   // (a ≥ 1,2 m de Jesus: nos closes dele os discípulos ficam fora do quadro)
const CHEGA06 = { pedro: [[MTX + 1.2, 0.3], DSC.pedro], joao: [[MTX + 1.95, 0.45], DSC.joao] }, CHEGA06_T = [10.62, 11.07];   // 0,30 / 0,25 m em 0,45 s (0,67 / 0,56 m/s ≥ 0,5)
// o ARCO da multidão em três fileiras desencontradas (cada um entre dois da fileira da frente: nenhuma cabeça logo atrás de outra, regras 117/184/186)
const ARCO = { vizinha: [MTX - 1.7, 1.9], povo2: [MTX - 0.85, 1.95], vizinho: [MTX, 2.0], fiel: [MTX + 0.85, 1.95], s1: [MTX + 1.7, 1.9],
  moco: [MTX - 2.1, 3.3], povo1: [MTX - 1.27, 3.35], homem: [MTX + 1.27, 3.35], falador: [MTX - 0.95, 4.7], f2: [MTX, 4.75], misael: [MTX + 0.95, 4.7] };
const BAL_P = [ARCO.homem[0] + 0.85, ARCO.homem[1] + 0.1];   // a mesinha da balança (mesa159 'balanca')
// a balança ao lado do homem (mesa159 'balanca' em MTX + 4,6; 2,2), o travessão: 22° de desnível ("fome e sede de justiça") → 0° ("saciado")
const BAL_ANG0 = 22, BAL_T14 = [26.0, 26.7];
// a ENTREGA do pão (16): f1 → s1, as mãos sobem em "misericordioso" (29,33) e o pão troca de dono em 29,95; a luz atrás de f1 CRESCE em "recebe misericórdia" (30,40)
const PAO_T0_165 = 29.3, PAO_TP_165 = 30.1, LUZ16 = [30.6, 31.5];
// a coluna de luz (17: o moço; 27: os discípulos) e a poça: só luz, de fora do quadro, atrás de quem a recebe (as de 148/150/159)
const COL165 = { faixas: [-0.6, 0, 0.6], um: [-0.4, 0, 0.4], larg: 1.0, n: 4, y0: 1.0, passo: 1.55, alto: 3.2, o: 0.26 };   // "um": a coluna de UMA pessoa (18) mais estreita que a dos três (28)
const DESCE17_165 = [32.75, 33.95], POCA17_165 = [33.2, 34.2], ERGUE17_165 = [33.25, 33.7], PEITO17_165 = [31.9, 32.9];
const DESCE27_165 = [53.25, 54.25], POCA27_165 = [54.0, 54.5], ERGUE27_165 = [53.95, 54.4];
// a PAZ (18): os dois de rostos virados para LONGE um do outro; o pacificador abre as palmas ("faz paz" 34,52); os dois se VIRAM um para o outro e sorriem; a luz atrás dele
const PAZ18_ABRE = [34.5, 34.95], PAZ18_VIRA = [35.1, 35.55], PAZ18_SORRI = 35.6, PAZ18_LUZ = [36.0, 36.8];
// a REJEIÇÃO (20–22): o outro lado do topo (z negativo, longe da multidão): João diante de dois do povoado; a palma do "não" ("insultarem" 41,96), o braço que manda EMBORA
//   e João SAI andando para a esquerda ("perseguirem" 42,88) — nenhum contato, ninguém vai atrás dele (regra PR) ———
const RJ = { joao: [MTX - 0.6, -5.6], colega: [MTX + 0.55, -5.5], pai: [MTX + 1.45, -5.7] }, RJ_SAI = [[MTX - 0.6, -5.6], [MTX - 1.8, -5.6]];
const NEGA21 = [41.95, 42.6], SAI20 = [43.0, 44.75];
const REJ21_E = 41.95, REJ21_CARA = 'serenoN';   // [r1] em "insultarem": rosto FECHADO de boca fechada, sem sorriso e sem raiva (R1: nenhum rosto da família da raiva); a rejeição vem dos braços cruzados e da cabeça que balança
const RJ_FIM = [MTX - 1.8, -5.6];
const LUZ22 = [46.9, 47.75], ALEGRA22 = 47.5;
// as palmas e poses (as aprovadas: FALA_PE/PD de 150, LONGE de 148 e o espelho dele, NAO_J de v82, CONCHA_B, PEITO150 e PEITO_B para quem tem barba)
const LONGE_E165 = { ...SOLTO_O, ...ikBaixo(-1, 600 - 545, 505), concha: 'e' };
const NAO_E165 = { ...SOLTO_O, ...ikG(-1, 600 - 362, 520), palmas: 'e' };
// [165] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _senta165 = null, _bal165 = null, _paz165 = null, _rej165 = null, _deus165 = null, _bemav165 = null, _sobe165 = null, _aponta165 = null, _tigela165 = null;
// a palma em CONCHA para cima à altura do peito (receber: regra 32/85; v ≤ 530, senão lê "dar de ombros", D2 de 133)
const CONCHA165 = { ...SOLTO_O, ...ikRamo(1, ...PAO12_GUARDA, -1), concha: 'd' };   // [rev] UMA palma aberta para cima, vazia, ao lado do corpo (a mão de GUARDA2 aprovada em 129, sem nada nela): as duas palmas davam 'dar de ombros' (D2) ou 'punhos em W' (B2b)
// [r2] o "pobre em espírito" AJOELHADO no capim (sobre os calcanhares, como Jesus: câmera alta ≥ 35°, as solas à vista) com a TIGELA de madeira VAZIA no colo, as
//   DUAS mãos nas LATERAIS dela (separadas pela largura da tigela: nada de "mãos juntas"), os braços descendo soltos (cotovelo ≤ 40 px para fora: Q/197/W limpos)
const MAOS_TIG09 = { ...SOLTO_O, ...ikBaixo(-1, 215, 690), ...ikBaixo(1, 385, 690) }, TIG09_INC = [0.0, 0.12], TIG09_RAIO = 0.45;   // [r3] a tigela de 3/4 por cima (a câmera a 36°): inclina 0° → 7° para a câmera (≤ 30°), a parede de fora à vista; 0,45 m à frente do meio das mãos, na linha da câmera
const HUMILDE09 = [17.0, 17.45];   // em "pobre" (16,96) a cabeça BAIXA, olhando para dentro da tigela, e a tigela inclina um pouco (0,45 s)
// [r1] "HERDAR" (14): o braço direito aponta o MORRO que aparece no quadro (o de x = MTX, z ≈ 168, atrás do vizinho, à direita): o cotovelo BAIXO (abaixo do ombro, regra 173)
//   e o ANTEBRAÇO na DIAGONAL subindo para o morro, a palma aberta para cima (o AL de 139: nunca o dedo); a mão na linha ombro → morro (≤ 30°)
const HERDA14 = { ...SOLTO_O, ...ikBaixo(1, 583, 414), concha: 'd' }, MORRO14 = [MTX, 168];
// a mão DEITADA no peito um pouco mais alta (a ≥ 2/3 do cinto ao queixo, M1, com o rosto erguido)
const PEITO165 = { ...SOLTO_O, ...ikRamo(-1, 240, 470, -1) };
// os TRÊS discípulos lado a lado (27/28), a 0,85 m (as cabeças com folga)
const TRIO165 = { hananias: [MTX - 0.6, 1.4], pedro: [MTX + 0.25, 1.45], joao: [MTX + 1.1, 1.4] };
