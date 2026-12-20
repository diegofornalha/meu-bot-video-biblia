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
const AJ_CENAS = ['20', '21'];     // os ÚNICOS planos com gente de joelhos (a AUDIT [147] J1 confere a câmera alta e as solas)
// [147] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _joelho147 = null;
JUNTA.moco = [0, 643];   // [147] o MOÇO na roda com as mãos juntas à frente, baixas (a de Lídia em 143): solto, a mão do fiel a caminho do ombro passava a 7,5% da dele ("de mãos dadas")
