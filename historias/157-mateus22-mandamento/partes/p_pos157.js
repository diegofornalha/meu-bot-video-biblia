// ═════════ [157] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { doutor: 89, sad1: 97, sad2: 101 });
// ——— a ESTRADA (MX = 0, a de 133/139/148, a luz 'tarde'), sempre do mesmo lado: JESUS no meio; os SADUCEUS à esquerda dele (de frente para ele); a GALERA mais à
//   esquerda; os FARISEUS longe, à direita; o DOUTOR chega pela direita e fica 1,15 m à direita de Jesus (as cabeças com folga). Direção de tela fixa em todo o vídeo.
const JE157 = [0.45, 0.5];
const SAD157 = { sad1: [-0.75, 0.45], sad2: [-1.55, 0.55] };   // (0,8 m entre eles; 1,2 m até Jesus: no close dele o sad1 fica INTEIRO fora do quadro)
// a GALERA: o ancião (povo1) e o fiel na geometria aprovada da mão no ombro de 133 (0,76 m — 0,74 na 133; < 0,80 da regra 197 —, o fiel 0,08 m à frente, à DIREITA
//   dele: as cabeças com o vão de 1% também nos planos abertos); a mulher de véu ~1 m à esquerda
const GAL157 = { povo2: [-4.75, 0.5], povo1: [-3.74, 0.55], fiel: [-2.98, 0.63] }, GALERA157 = ['povo2', 'povo1', 'fiel'];
// os FARISEUS e o DOUTOR: espalhados (04, antes de "se juntam") e juntos (depois)
// [157 rev 1 · TL] o DOUTOR na PONTA DIREITA do grupo (era o do meio): no fim do 05 ele fica à direita da tela (~83% da largura), o MESMO lado e quase o mesmo x
//   (~86%) em que ele começa o 06 (a câmera do 06 tem quase o mesmo ângulo: Δ 14° < 15°). O sacerdote e o ancião andam PARA ELE ("se juntam": [r3] o ancião anda 0,55 m em 0,65 s = 0,85 m/s, o sacerdote 0,8 m = 1,23 m/s; ≥ 0,5 m/s, regra 10). [r3] o 05 da r2 fundido no 04 (um plano só).
const FAR0q = { sac: [4.45, 0.3], sabio: [5.55, 0.4], doutor: [6.95, 0.3] }, FAR1q = { sac: [5.25, 0.35], sabio: [6.1, 0.4], doutor: [6.95, 0.3] }, FARISEUSq = ['sac', 'sabio', 'doutor'];   // (juntos: 0,85 m, as cabeças com folga)
// o DOUTOR diante de Jesus, 1,15 m à direita dele: no close de um o outro fica INTEIRO fora do quadro (nada de fatia, regra 6)
const DOU157 = [1.6, 0.5], DOU07q = [[3.0, 0.45], DOU157];   // [r3] a partida 0,1 m mais perto (o 06 mais perto: a borda direita com folga)
const CAM06q = { al: [1.72, 1.0, 0.1], d: 10.4 };   // [r3] a câmera FIXA do 06 (era d 10,8: os dois a 25,0%, o mínimo exato)
// a LUZ de "amar a Deus" (10): a POÇA no chão onde a galera está e a COLUNA larga ATRÁS dela, do chão até fora do quadro (as peças alongadas do feixe de 148/150)
const POCA157 = { c: [-3.85, 0.4], sx: 2.8, sy: 1.6 };
const COL157 = { z: -1.15, faixas: [-0.75, 0, 0.75], larg: 1.5, n: 4, y0: 1.0, passo: 1.55, alto: 3.2, o: 0.28 };
// ——— os TEMPOS das ações (conferidos em partes/tempos_157.json)
const OLHA02q = [2.0, 2.5];                     // 02: a galera VIRA o rosto para Jesus ("acaba de ver" 2,49–2,98)
const SEM03q = [4.75, 5.3];                     // 03: os saduceus desviam e baixam o rosto ("sem resposta" 4,72–5,78)
const OUVE04q = [6.7, 7.15], JUNTA04q = [8.1, 8.75];   // 04: os fariseus viram o rosto para o lado de Jesus ("ouvem" 6,68) e o sacerdote e o ancião ANDAM até o doutor ("se juntam" 8,25–8,68)
const APROX04q = [8.75, 9.35], VOLTA04q = [9.35, 9.85];   // [r3] 04: a câmera FIXA até o fim do passo; depois se APROXIMA ("em grupo" 8,68–9,19) e chega antes de "tipo" (9,47); então o rosto/olhar vira para o diálogo
//   [r3] o passo de "se juntam" 8,15–8,95 → 8,10–8,75 (cobre "juntam" 8,25–8,68; o ancião a 0,85 m/s e o sacerdote a 1,23 m/s, ≥ 0,5: regra 10): a câmera só anda DEPOIS dele
const FALA05q = [10.05, 11.47], ACENO05q = [10.6, 11.1];   // 04 (o 05 da r2): o ancião fala ("tá, agora é com a gente"); os outros dois assentem
const APONTA06q = [11.75, 12.2], VIRA06q = [12.3, 12.7], ACENO06q = 13.1;   // 06: o sacerdote aponta LONGE ("mandam" 11,69–12,14); o doutor vira o rosto para lá e assente ("pra testar" 13,19)
const ANDA07q = [13.75, 15.05], CERTO07q = [15.0, 15.4], PALMA07q = [15.5, 15.95];   // 07: o doutor ANDA até Jesus ("chega" 14,08), fica "certinho" (o queixo erguido) e abre a palma ("pergunta" 15,67)
const ACENO09q = 20.15;                         // 09: Jesus assente firme, sem demora ("nem titubeia" 20,03–20,79)
const ORA10q = [21.0, 21.5], ERGUE10q = [21.3, 21.8], LUZ10q = [20.95, 22.1];   // 10: as mãos postas ("amar" 21,03), o rosto se ergue ("Deus" 21,50) e a luz se acende
const PALMA11q = [25.95, 26.4];                 // 11: a palma de Jesus para o doutor ("emenda" 26,02)
const OLHA12q = [28.45, 28.9];                  // 12: Jesus vira o rosto para o lado da galera ("parecido" 28,46)
const OMB13q = [29.55, 30.17], ALEGRE13q = 30.3;  // 13: a mão do fiel no OMBRO do ancião ("próximo" 29,64–30,25); os dois sorriem
const ACENO14q = 31.95, PALMA14q = [32.45, 32.85];   // 14: Jesus assente ("fecha" 31,82) e abre a palma para o doutor ("é desses dois" 32,80)
const ABRE18q = 41.95, PEITO18q = [41.95, 42.95];  // 16: o rosto do doutor se abre e a mão pousa no peito ("pega a pessoa inteira por dentro" 42,04–43,50)
// [157] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _chega157 = null, _junta157 = null, _aponta157 = null;
let _nuv04r3 = null;   // [r3] as nuvens fora do plano 04 inteiro (só função do caminho da câmera do 04: ver p_render157)
// a palma que aponta LONGE para a ESQUERDA (a LONGE_D148 de 139/148 espelhada no cartão: u 600 − 545 = 55; o antebraço na diagonal, longe da cabeça, regras 173/183)
const LONGE_E157 = { ...SOLTO_O, ...ikBaixo(-1, 55, 505), concha: 'e' };
// a palma de quem FALA (a de 148/150: o braço baixo, a palma para cima, a mão longe da barba) — a esquerda e a direita
const FALA_PE157 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
const FALA_PD157 = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
delete TOPO_V139.sac;   // [157] o sacerdote sem turbante aqui (o topo desenhado volta ao da cabeça)
