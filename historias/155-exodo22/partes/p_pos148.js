// ═════════ [148] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { jesus: 37, sac: 41, sabio: 43, pai: 47, f1: 53, f2: 59, joao: 61, povo1: 67, povo2: 71, fiel: 73 });
// a PARÁBOLA (regra 59): o pai e os filhos só aparecem DENTRO da moldura dourada; Jesus sempre fora dela (J9 de 139)
PARABOLA.push('pai', 'f1', 'f2', 'joao');
const PRIM = ['sac', 'sabio'], HUMILDES = ['povo1', 'povo2', 'fiel'];
// ——— a ESTRADA (MX, a de 139): JESUS à esquerda, o SACERDOTE e o ANCIÃO à direita (0,85 m entre um e outro: as cabeças com folga)
const JE = [MX - 0.9, 0.5], SAC = [MX + 0.3, 0.45], ANC = [MX + 1.15, 0.55];
const JE3 = [MX - 0.55, 0.5];                                  // 03: Jesus dá um passo na direção deles ("chega")
// os HUMILDES no 17/18: andam para a direita ao FUNDO (z −1,6) e param na LUZ (HUM); a luz de cada um cresce quando ele chega
const HUM = { povo1: [MX + 2.15, -1.6], povo2: [MX + 3.0, -1.7], fiel: [MX + 3.85, -1.6] }, HUM_D = 0.9;
// [rev 1] o 17: a LUZ DO REINO é uma POÇA de luz no chão (POCA_H, a peça aprovada de 081/124), ao fundo, ONDE eles param; eles vêm do fundo (z − 1,4) e da esquerda
//   (x − 0,45) e ENTRAM nela andando na diagonal (1,47 m em 1,7 s = 0,87 m/s, passo constante). Sem coluna (três cabeças sob uma coluna = 'luz sobre a cabeça', regra 80) e sem brilho no corpo
const POCA17 = { c: [MX + 3.0, -2.1], sx: 2.4, sy: 1.6 }, HUM_IN = [0, 1.6], HUM17_Z = -2.0;   // [rev 2] (rx 1,8 m, rz 1,2 m) eles vêm da FRENTE e andam para dentro da luz, até o meio da poça
// [rev 2 · regras 41/103/128] a COLUNA de luz LARGA atrás do trio (as peças alongadas 'p' do feixe de 105/110, somadas, ATRÁS dos cartões): do chão (a poça) até fora do quadro, em cima
const CAM18 = [21, 6.1, 0.8];   // 18: [yaw, d, dy] — [rev 2] um pouco do alto (mais estrada clara no quadro: o corte vindo da luz do 17 salta 136 → 113, não 136 → 106)
const COL17 = { z: -3.0, faixas: [-0.75, 0, 0.75], larg: 1.5, n: 4, y0: 1.0, passo: 1.55, alto: 3.2, o: 0.28 };   // (3 faixas × 4 peças de 1,5 × 3,2 = 12 do pool de 14: alongadas como as do feixe, razão 2,1 ≥ 1,6)
// ——— a LEMBRANÇA de João (na moldura, no dourado): o CAMPO aberto longe da vinha (x = VX − 8, longe da oliveira de CX − 16: copa atrás da cabeça, regra 174; a rua de Roma, mais clara, saltava 34 de brilho no corte com a estrada:
//   regra 15): JOÃO anda pelo caminho; os dois de braços cruzados; os humildes que acreditam
const JO = [[VX - 8.85, 4.6], [VX - 7.15, 4.6]];
const PR20 = { sac: [VX - 8.45, 4.6], sabio: [VX - 7.6, 4.66] };
const HU21 = { povo1: [VX - 8.85, 4.6], povo2: [VX - 8.0, 4.66], fiel: [VX - 7.15, 4.6] };
// ——— a VINHA (CX = VX, p_lugares148: as fileiras só em x ≥ VX); a família na CLAREIRA à esquerda
// (os filhos à ESQUERDA do pai: a palma dele aponta a vinha, à direita, sem passar perto da cabeça de nenhum filho — regra 185)
const F2P = [VX - 6.0, 4.55], F1P = [VX - 5.1, 4.65], PAIP = [VX - 3.8, 4.6], PAI5 = [VX - 4.25, 4.6];
const F1_08 = [[VX - 9.0, 4.65], [VX - 9.6, 4.65]];           // 08: o 1º filho ia embora (para a esquerda, longe da vinha) e PARA
const F1_09 = [[VX - 0.35, 4.5], [VX + 0.85, 3.8]];   // [rev 1] 1,39 m em 1,18 s = 1,18 m/s (era 1,9 m/s); termina em 19,18: os 2 últimos quadros do plano já com ka = 1 (a VA mede ali)          // 09: ele vira e ANDA até a boca do corredor da vinha (entre as fileiras 0 e 1)
const F2_12 = [F2P, [VX - 7.2, 4.55]];                         // 12: o 2º filho anda para o lado CONTRÁRIO (esquerda): a vinha fica vazia
const F1_27 = [VX + 0.95, 2.45];                               // 27: o 1º filho colhendo dentro do corredor
// ——— os TEMPOS das ações (conferidos em partes/tempos_148.json)
const ENCARA_T = [1.3, 1.75];                                  // Jesus vira o rosto para eles ("encarando" 1,30)
const CHEGA03 = [6.6, 7.2], FALA03 = [7.35, 7.75];             // Jesus dá um passo ("chega" 6,76) e abre a palma ("manda uma historinha" 7,15)
const CHEGA05 = [10.0, 10.7];                                  // o pai vai até o 1º filho ("chega" 10,10)
const APONTA06 = [12.0, 12.4];                                // a palma do pai aponta a vinha ("vai" 12,10)
const NAO_T148 = [14.38, 15.06];                               // o "NÃO QUERO" (14,42–14,91): a cabeça balança, as mãos baixas (NG de 139)
const ANDA08 = [15.3, 16.26], PENSA08 = [16.35, 16.8], ARREP08 = 17.13, OLHA08 = [17.4, 17.85];   // anda, PARA ("para" 16,26), pensa (16,66), se arrepende (17,26), olha a vinha
const VIRA09 = [17.98, 18.22], ANDA09 = [18.0, 19.18];          // vira e VAI ("vai mesmo" 17,98–18,47)
const VIRA10 = [19.45, 19.85], APONTA10 = [20.55, 21.0];       // o pai vira para o 2º ("vira" 19,52) e aponta a vinha ("fala" 20,61)
const ANDA10 = [19.6, 20.35], PAI10 = [VX - 5.15, 4.6];         // e vai até ele (0,85 m: as cabeças com folga, o plano a dois cabe)
const SIM11 = [22.2, 23.12, 23.75];                            // o aceno do "sim" (22,20), do "vou" (23,12) e do "certinho" (23,72)
const ANDA12 = [24.6, 25.5];                                   // "mas não vai" (24,70–25,21): ele anda para longe da vinha
const OLHA13 = [25.85, 26.25];                                 // Jesus olha para eles ("olha na cara deles" 25,89)
const FALA14 = [27.8, 28.2];                                   // a palma da pergunta ("qual dos dois" 27,74)
const SEM15 = [30.95, 31.4];                                   // "meio sem saída" (30,98): o rosto desvia e baixa
const ANDA17 = [35.25, 36.95];                                 // os humildes ENTRAM ("publicanos e prostitutas tão entrando" 35,29–37,16)
const JOAO19 = [39.6, 41.4];                                   // João VEM pelo caminho ("joão veio no caminho" 39,99–40,93)
const NAO20 = [41.85, 42.55];                                  // "vocês não acreditaram" (41,56–42,67): viram o rosto e a cabeça balança
const ORA21 = [43.0, 43.5];                                    // "eles acreditaram" (43,00): as mãos postas
const VOCE23 = [45.45, 45.9];                                  // "e vocês" (45,51): a palma para cima estendida para eles (regra 58)
const VIRA24 = [47.3, 47.7];                                   // "nem assim se arrependem" (47,23): viram o rosto
const EUVOU26 = [52.7, 53.05];                                 // "o 'eu vou'" (52,70–53,05): o 2º filho assente sorrindo — e fica parado
const COLHE27 = [54.0, 54.4];                                 // "é ir de verdade" (54,05): a mão vai ao cacho
// [148] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _vai148 = null, _naoVai148 = null, _arrep148 = null, _luzReino = null, _cruzados = [];
// a palma de quem FALA (de 139: o braço baixo, a palma para cima, a mão longe da barba) — a esquerda e a direita
const FALA_PE148 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
const FALA_PD148 = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
// a palma que aponta LONGE (a LONGE_D de 139: o antebraço na diagonal, longe da cabeça, regras 173/183)
// as mãos POSTAS um pouco mais baixas que a ORA_B (v 565: a ponta das mãos longe do véu e da barba, W13 ≥ 3% — a mulher de véu ficava a 2,9%)
const ORA148 = { ...ikRamo(-1, 291, 565, -1), ...ikRamo(1, 309, 565, 1), ora: true };
// 27: a mão direita já ao lado do peito (v 560, acima do quadril: regras 4/82/96), no trabalho, e daí ao cacho
const COLHE_A = { ...SOLTO_O, ...ikBaixo(1, 440, 560) };
const LONGE_D148 = { ...SOLTO_O, ...ikBaixo(1, 545, 505), concha: 'd' };
