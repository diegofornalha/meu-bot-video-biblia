// ═════════ [159] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { daniel: 89, hananias: 97, misael: 101, azarias: 103, jovem1: 107, jovem2: 109, aspenaz: 113, mago1: 127, mago2: 131, ciro: 137, danielV: 139 });
Object.assign(TOPO_V139, { aspenaz: 59, mago2: 59, ciro: 47, mago1: 94 });   // o topo DESENHADO do turbante, da coroa e do capuz (as checagens de aresta/borda medem no desenho)
const QUATRO = ['daniel', 'hananias', 'misael', 'azarias'], OUTROS = ['jovem1', 'jovem2'], MAGOS = ['mago1', 'mago2'];
// ——— JUDÁ: o morro de 150 (GX): Daniel de pé no alto, a muralha de Jerusalém lá embaixo
const DJ = [GX, 0.25];
// ——— a PLANÍCIE (JX): o rei à ESQUERDA da tela no 03 (a cidade e as tendas à direita dele); no 04 ele ANDA para a direita com o vaso (câmera fixa, regra 10)
const NAB03 = [JX - 1.6, 8.0], NAB04 = [[JX - 0.85, 7.0], [JX + 0.15, 7.0]];
// ——— o TESOURO (TX): o rei de pé, o aparador à direita dele; o vaso pousa no LUGAR VAZIO do tampo
const NABT = [TX - 0.05, 0.32], VASO_SPOT = V3(TX + 0.36, 0, 0.36);
// ——— o SALÃO (SL, de 139): os QUATRO em fila (0,78 m: as cabeças com folga, os quatro inteiros num quadro de 25%); as posições dos planos a dois
const LN4 = { daniel: [SL + 0.35, 0.5], hananias: [SL + 1.13, 0.56], misael: [SL + 1.91, 0.5], azarias: [SL + 2.69, 0.56] }, LN_C = SL + 1.52;
const DAN = [SL + 0.6, 0.5], ASP = [SL + 1.6, 0.5];          // os dois a 1,0 m (plano a dois)
// ——— os TEMPOS das ações (conferidos em partes/tempos_159.json)
const VIRA02_9 = [4.45, 4.85], PERPL02_9 = 3.9;                   // 02: a cabeça e as pupilas viram ("vira" 4,52–4,71); o rosto perplexo vem ANTES, com os olhos abertos (regra 72)
const PALMA03_9 = [5.25, 5.75], TENDA03_9 = [5.4, 7.0];          // 03: a palma do rei aponta a cidade ("babilônia" 5,20) e as tendas surgem em volta ("cerca" 5,92–6,32)
const ANDA04_9 = [8.2, 9.9];                                   // 04: o rei LEVA o vaso ("leva" 8,40 – "templo" 10,51): 1,0 m em 1,7 s = 0,59 m/s
const PALMA05_9 = [10.9, 11.4]                 // 05: a palma do rei para o vaso no aparador ("tesouro" 10,92)
const MANDA06_9 = [13.0, 13.45], ACENA06_9 = [14.05, 14.5];       // 06: a palma do rei para Aspenaz ("manda" 13,10) e o aceno de Aspenaz ("aspenaz" 13,92)
const PALMA07_9 = [15.0, 15.45], OLHA07_9 = [16.2, 16.8];         // 07: a palma de Aspenaz para os jovens ("jovens" 15,14) e o olhar que corre a fila ("real e nobre")
const ERGUE08_9 = [17.4, 17.9];                                 // 08: os quatro erguem o rosto ("bonitos" 17,39)
const PALMA09_9 = [19.55, 20.0], ACENO09_9 = [20.6, 21.0, 21.85]; // 09: a palma do mestre para as tábuas ("aprender" 19,54) e os acenos de quem aprende
const PAO10_9 = [23.3, 23.8];                                   // 10: o pão sobe da mesa até o peito ("comer" 23,44)
const PALMA11_9 = [26.4, 26.85];                                // 11: o rei mostra a mesa ("mesa" 26,37)
const PASSO12_9 = { daniel: 29.62, hananias: 30.42, misael: 31.25, azarias: 32.05 }, PASSO_D_9 = 0.5, PASSO_Z_9 = 0.3;   // 12: cada um dá UM passo à frente no próprio nome ("entram na lista")
const CHEGA13_9 = [34.35, 35.35];                               // 13: Aspenaz chega andando ("chega" 35,06)
const PALMA14_9 = [36.75, 37.15], PALMA15_9 = [39.1, 39.5], PALMA16_9 = [40.95, 41.35], PALMA17_9 = [42.95, 43.35];   // a palma do "você" de Aspenaz em cada nome novo
const ACENO14_9 = 38.3, ACENO15_9 = 40.3, ACENO16_9 = 42.2, ACENO17_9 = 44.1;   // o aceno de quem recebe o nome
const PEITO18_9 = [46.35, 47.3];                                // 18: a mão no peito ("decide por dentro" 46,77–47,72)
const NEGA19_9 = [48.1, 49.45], ACENO11_9 = 27.0;              // 19: a cabeça BALANÇA o "não" ("não vai se contaminar" 48,06–49,42), a mão no peito · 11: o rei assente ("rei" 27,03)
const PEDE20_9 = [50.95, 51.55];                                  // 20: as mãos postas ("pede" 51,10)
const TENSO21_9 = 52.9;                                         // 21: o rosto de MEDO ("tenso" 53,06)
const VIRA22_9 = [53.85, 54.3];                                 // 22: Aspenaz olha para o rei ("medo do rei" 54,14–54,92)
const PEITO23_9 = [56.88, 57.8], ALEGRA27_9 = 65.7;   // 27: Daniel sorri DENTRO do plano ("compara" 65,36; regra 81) ·                                 // 23b: a mão no peito ("eu perco" 57,12)
const VIRA24_9 = [58.8, 59.25];                                 // 24: Daniel vira para o encarregado ("vira" 58,78)
const PALMA25_9 = [61.5, 61.95];                                // 25: a palma para o encarregado ("faz um teste" 61,53)
const PALMA26_9 = [63.5, 63.95];                                // 26: a palma mostra a tigela ("legumes" 63,98)
const COMPARA27_9 = [[65.35, 65.75], [66.15, 66.55]];           // 27: o olhar vai aos quatro ("compara" 65,36) e aos outros ("outros" 66,26)
const ERGUE29_9 = [69.1, 69.6];                                 // 29: o peito sobe, o rosto se ergue ("pera, eles tão" 69,06)
const ACENO30_9 = 74.05, PALMA30_9 = [74.5, 74.95, 76.6, 77.0];   // 30: a palma do encarregado para a TIGELA de legumes ("legumes" 74,56), recolhida antes do corte;                                         // 30: o encarregado (com a bandeja das iguarias nas mãos) ASSENTE ("mantém" 74,08)
const DESCE31_9 = [77.3, 77.95], POCA31_9 = [77.9, 78.3], OLHA31_9 = [78.1, 78.6], ALEGRA31_9 = 78.75;   // 31: a coluna DESCE ("deus dá" 77,44–77,88), pousa ("quatro"), eles erguem o rosto e sorriem
const LUZ32_9 = [82.3, 83.2], ERGUE32_9 = [83.25, 83.75];         // 32: a luz atrás de Daniel CRESCE ("entendimento" 82,30) e o rosto se ergue ("visões" 83,22)
const ANDA33_9 = [86.05, 87.7];                                 // 33: os dois andam ("chegam" 86,08)
const PALMA34_9 = [88.85, 89.3];                                // 34: a palma do rei ("conversa" 88,84)
const OLHA36_9 = [92.4, 92.85], ALEGRA36_9 = 93.0;                // 36: o rei OLHA para eles ("vê" 92,60) e sorri
const OLHA38_9 = [95.0, 95.45];                                 // 38: os magos se entreolham ("magos" 95,58)
const PALMA40_9 = [99.2, 99.65];                                // 40: Ciro com a palma para Daniel ("rei ciro" 99,54)
// [159] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _cerco159 = null, _troca159 = null, _compara159 = null, _robusto159 = null, _vinho159 = false;
// as palmas de quem FALA (as de 148/150: o braço baixo, a palma para cima, a mão longe da barba) — reaproveitadas
const FALA_PE159 = FALA_PE150, FALA_PD159 = FALA_PD150;
// a MÃO NO PEITO (a de 150: deitada, a ≥ 2/3 do cinto ao queixo)
const PEITO159 = PEITO150;
// a palma do "NÃO" à frente do peito (NAO_J de v82: a palma de pé à frente do peito, nunca acima do ombro: regra 3)
// o rei e o guarda de 139 viviam DENTRO da parábola (PARABOLA: só na moldura, regra 59); aqui eles são a história contada, sem moldura
for (const k of ['rei', 'guarda']) { const i = PARABOLA.indexOf(k); if (i >= 0) PARABOLA.splice(i, 1); }

let _L159 = null;   // a luz dos adereços do quadro (os testes da VN posam a bandeja com ela)
