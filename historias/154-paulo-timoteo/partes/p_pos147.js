// ═════════ [147] posições, ambientes e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
// ——— o CAMINHO de Jesus (o de 138: a mesma estrada, 12 m adiante; só o morro e a estrada atrás) com a luz 'crepus' (o crepúsculo claro de 091/138) — escurece até a
//   'noiteM' em "morte" (a mesma família azul: regra 23) e clareia de novo em "exalta" (o amanhecer de 138)
const JX = [MX + 12, ZE];
// "vira servo": Jesus (à direita) OFERECE a tigela de ÁGUA à vizinha (à esquerda) — o par do 12 de 133 (o moço → a vizinha), 0,9 m entre os dois
const JV = { vizinha: [JX[0] - 0.9, ZE], jesus: JX };
// "se humilha": Jesus (à esquerda) REPARTE o pão com o pobre (à direita) — o par do 05 de 133 (a vizinha → o pobre), 0,9 m entre os dois
const JP = { jesus: JX, pobre: [JX[0] + 0.9, ZE] };
const AGU_T0j = 32.40, AGU_TPj = 33.08;   // a tigela troca de dono em "servo" (32,76–33,12)
const AGU_T0c = 24.80, AGU_TPc = 25.50;   // [11] o moço → a vizinha: troca de dono em "outros" (25,46–25,82)
const PAO_T0j = 35.85, PAO_TPj = 36.55;   // o pão troca de dono em "verdade" (36,54–37,00)
// ——— FILIPOS (a rua de 143): o par do HONRAR (10): o FIEL (à esquerda) e a VIZINHA idosa (à direita), no trecho de PAR12 de 128 (o muro liso atrás: regra 109)
const PH147 = { fiel: [AX + 1.15, 0.5], vizinha: [AX + 2.05, 0.5] };
// "todo joelho": a comunidade de JOELHOS com a câmera ALTA (≥ 38°: regras 1/53/57/64), as solas à vista, DOIS por plano (três lado a lado não cabem inteiros a ≥ 25% da
//   altura no vertical: busca em scratchpad/v148/busca.mjs) — no 20 o FIEL e LÍDIA ajoelham; no 21 o MOÇO e a VIZINHA, já de joelhos, erguem o rosto e falam ("toda língua")
let JO = { fiel: [AX - 0.425, 0.149], lidia: [AX + 0.425, 0.149], moco: [AX + 1.96 - 0.439, 0.43], vizinha: [AX + 1.96 + 0.439, 0.43] };   // (achados pela busca: scratchpad/v148/busca.mjs, semente 3)
const JO20 = ['fiel', 'lidia'], JO21 = ['moco', 'vizinha'];
const JO_C = [AX, 0.149], JO_C21 = [AX + 1.96, 0.43];
// as câmeras dos planos do joelho — [yaw, dist, elevação°] início e fim, a altura do alvo e o fov
const JOC = { c20: [[5.092, 5.41, 41.134], [3.092, 5.21, 41.134]], c21: [[-6.431, 5.0, 39.146], [-9.431, 4.9, 39.146]], ay20: 0.39, ay21: 0.625, fov: 41.432 };
const JOELHO_T = [48.60, 49.15];   // descem em "dobrar" (48,68–49,17): 0,55 s de transição DENTRO do plano (regra 2)
// [r1] (a exceção AJ_CENAS saiu: nenhum cartão ajoelha)
const AJ_CENAS_REMOVIDA = [];
// [147] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _joelho147 = null;
JUNTA.moco = [0, 643];   // [147] o MOÇO na roda com as mãos juntas à frente, baixas (a de Lídia em 143): solto, a mão do fiel a caminho do ombro passava a 7,5% da dele ("de mãos dadas")
let _lava147 = null;   // [r1] (o lava-pés agora é o INSERT de p_insert147.js)
const LUZ_ATR_J = 0.9;   // [147 · ceu] a luz de Jesus 0,9 m ATRÁS do cartão (as câmeras do caminho olham ~20° para baixo: o chão atrás dele, nunca o céu — a luz somada ao céu claro estourava em branco)
// [r1] o 19 de BAIXO: Jesus no alto da PEDRA (a de 104, esticada para 0,55 m) e a coluna de luz que DESCE sobre ele (regra 28)
const SOBE19 = 0.75;
// [r3] a câmera PARADA do 19: [altura do alvo, yaw, distância, dy]
// [r3] o lugar do 19: a MESMA estrada do caminho, alguns metros antes (as oliveiras do monte ficavam atrás das cabeças em JX)
let X19 = [MX + 0.5, ZE];
const CAMX19 = [1.7, 0, 5.1, -1.4];
// [r4] a luz de Deus do 19 entra pela borda DIREITA (lado +1 de luzLado; o fiel fica à esquerda de Jesus)
const LUZ19_LADO = 1, LUZ19_K = 0.6;   // LUZ19_K: a força da luz do 19 — o céu é AZUL atrás (câmera olhando para cima): com mais força o miolo junto à borda estoura em BRANCO NEUTRO (ceu: a 0,8 já estoura 1719 px); a 0,6 o miolo fica +85 sobre o céu (J9 ≥ 40)   // [r2] 19: quanto Jesus se eleva (m) dentro da coluna; a força da coluna
const CASA23_ABRE = [52.80, 54.80];   // [r2] 23 abre com a casa CLARA e a luz de Paulo acesa; a casa escurece até o normal (0,6) depois do corte
// [r1] o 22: a luz CRESCE depois do corte e ASSENTA antes do 23 (a casa, mais escura): o quanto ela baixa no fim
// [r2] (LUZ22_ASSENTA saiu: a luz do 22 fica plena até o corte)
// [r1] o 21 "toda língua confessar": o LOUVOR de cada um com a palma do lado de FORA aberta para cima (o FALA_E de Paulo e o seu espelho)
const LOUVA_E = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' }, LOUVA_D = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
