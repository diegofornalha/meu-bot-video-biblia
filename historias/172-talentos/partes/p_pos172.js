// ═════════ [172] posições, tempos, poses e marcas próprias (lugares, adereços e poses JÁ aprovados: o SALÃO de 139, a PRAÇA e a VINHA de 144; a palma "você", a palma
//   para longe, as palmas abertas e a palma com a moeda de 139/141/144; nenhum recurso novo de desenho no cartão, regra 191) ═════════
const SERVOS172 = ['a2', 'e1', 'a1'];   // o de CINCO (a2), o de DOIS (e1), o de UM (a1) — as peles: escura, média e CLARA (o "mau" nunca o mais escuro: P7)
const N172 = { a2: 5, e1: 2, a1: 1 };
// ——— o SALÃO (SL, o de 139/122: as cortinas roxas, as colunas, a porta grande fechada; o trono fora) — a casa do senhor rico ———
//   O SENHOR em SH com a MESA (a escrivaninha de 139) atrás e à direita dele; os servos ficam na mesma linha, à direita (nenhum na frente de outro: as mãos do senhor
//   nunca caem no braço de quem está mais perto da câmera, C4). No insert visto de cima as mãos dos servos entram por baixo e as do senhor por cima
const SH = [REI[0], REI[1]];
const MESA172 = V3(SH[0] + 1.2, 0, SH[1] - 0.55);   // a mesa de 139 ATRÁS e à direita do senhor (nunca entre a câmera e o tronco de alguém: P2/regra 167; os servos ficam livres na frente)
MESA_RG.position.set(MESA172.x - MESA_R.x, 0, MESA172.z - MESA_R.z); MESA_RG.updateMatrixWorld(true);
const MESA172_TOPO = MESA_RH;
// os três servos diante da mesa (02/03/12): em diagonal, do lado DIREITO da mesa, virados para o senhor
const SV172 = { a2: [SH[0] + 1.0, SH[1] + 0.03], e1: [SH[0] + 1.8, SH[1] + 0.03], a1: [SH[0] + 2.6, SH[1] + 0.03] };   // (a busca: cabeças com vão ≥ 1%, os quatro inteiros a ≥ 25%)
// diante da mesa para a conta (15/18/20–24): quem fala com o senhor fica na frente da quina direita da mesa (as mãos se alcançam por cima do tampo no 24)
const FRENTE172 = [SH[0] + 0.85, SH[1] + 0.2];
// o de UM chega pela ESQUERDA (o lado da porta grande do salão) e fica à esquerda do senhor: a mesa (atrás, à direita) fica livre para a palma do "banco" (nada de mãos
//   que se cruzam com as dele: C4), e ele sai pelo mesmo lado no 25
const FRENTE1_172 = [SH[0] - 0.85, SH[1] - 0.07];   // (a 7 cm ATRÁS do senhor: no toque da retirada a mão dele vem da frente, regra 31)
// a PILHA dos talentos na mesa (8 discos), na borda de trás, perto da mão direita do senhor
const PILHA172 = V3(MESA172.x - 0.3, MESA172_TOPO, MESA172.z + 0.14);
// as pilhas que os servos deixam na mesa (34/44): o de cinco atrás (duas de 5), o de dois na frente (duas de 2)
const MESA_PILHAS172 = [[-0.2, -0.1, 5, 's5A'], [0.2, -0.1, 5, 's5B'], [-0.2, 0.12, 2, 's2A'], [0.2, 0.12, 2, 's2B']];
const MESA_TEMPO172 = { s5A: 35.82, s5B: 36.82, s2A: 45.30, s2B: 46.40 };   // [v174 r2] os pousos mais cedo (as mãos saem antes da palavra oficial)   // (o instante em que cada grupo fica POUSADO no insert)
// o saquinho de viagem no chão do salão (depois da volta), à esquerda do senhor
const SACO172_CHAO = V3(SH[0] - 0.62, 0, SH[1] + 0.25);
const SACO172A = mkAdereco(300, 270, g => desenhaSaco(g, 150, 22, 1, 0.45, 'apoiado'), 0.0015);
// ——— a PRAÇA (AX de 144: a parede lisa da casa ao fundo) — a partida, o mercado e a volta ———
const PZ172 = 4.6;
const PARTE172 = [[AX - 1.0, PZ172], [AX + 0.9, PZ172]];          // 05: o senhor sai andando para a DIREITA (regra 38: ≥ 1/3 da largura, câmera fixa)
const VOLTA172 = [[AX + 0.95, PZ172], [AX - 0.75, PZ172]];        // 11: volta andando para a ESQUERDA (o sentido de quem chega de volta, regra 104)
const S5P = [AX + 0.15, PZ172];                                   // 06: o de cinco de perto, com o punhado
const MERC172 = { a2: [AX - 0.35, PZ172], b2: [AX + 0.55, PZ172 - 0.15] };   // 07: o de cinco e o COMERCIANTE (b2) na praça do mercado
// ——— a VINHA (CX de 144) — onde o de um esconde o talento ———
const S1V = [CX - 0.85, 4.55];
// ——— os TEMPOS das ações ([v174 r2] conferidos nos tempos OFICIAIS, 170_mateus-25-14-30_timestamps.json) ———
const OLHA01 = [2.40, 2.80];          // "viagem" (2,64): o senhor olha para a porta (o lado esquerdo)
const SERVOS02 = [6.8, 7.2];           // "com os servos" (6,84–7,93): a palma para eles
const CHAMA03 = [8.12, 8.45, 8.8, 9.05];   // "chama" (8,29): a palma "você" para os três; eles dão um passo
const PASSO03 = [8.55, 8.95];
const PEGA03 = [9.05, 9.42, 9.48, 9.95];   // "distribui" (9,13): a mão vai à pilha, pega (9,42) e a ergue na palma
const ANDA05_172 = [15.6, 17.5];
const ANDA06 = [18.66, 19.45];   // 06b: "não perde tempo" (18,39–19,33): já sai andando, depressa, para a direita (regra 38)   // "não perde tempo" (18,39–19,33): vira o rosto para o caminho e já sai
const OFERTA07 = [19.55, 19.85];      // "negociando" (19,76): estende o punhado ao comerciante
const OFERTA08B = [22.45, 22.85];     // [v174 r2] "faz igual" (22,64): o de dois estende as DUAS moedas ao comerciante
const OLHA09 = [25.55, 26.25];        // "fica com medo" (26,03): olha em volta
const ANDA11_172 = [29.25, 30.95], MANDA11 = [31.0, 31.3, 31.65, 31.85];
const ACERTA12 = [32.62, 32.95, 33.6, 33.9];   // "acertar" (32,88)
const BEM15 = [39.05, 39.4], ALEGRIA15 = [41.45, 41.85, 42.6, 42.95];
const REPETE18 = [47.3, 47.65], MUITO18 = [50.55, 50.95, 51.85, 52.15];
const ENTRA19 = [52.3, 52.95];
const OFERTA21 = [57.75, 58.15];
const CORTA22 = [59.55, 59.85];
const BANCO23 = [63.9, 64.25, 64.62, 64.92];   // [v174 r2] "banco" (64,48): a palma desce antes do corte 22 → 23 (64,95)
// [v174 r2] no 3D 23 (64,95–65,85) o senhor só COMEÇA a estender a mão para o de um em "ele manda" (65,68); o "tirar" (66,08) acontece no INSERT 24 (65,85–68,95), contínuo
//   com o "dar": numa câmera de dois a moeda de 0,10 m não passava de 3,0% da altura (a 5,0 m) e, mais perto, os dois cartões saíam pela borda
const ALCANCA23 = [65.45, 66.3];
const SAI26 = [69.3, 71.6];
const FECHA26 = [69.5, 71.8];         // "o clima fecha" (69,67): a luz do salão baixa devagar (≤ 30 em 0,5 s: regra 15)
// ——— poses (todas de base aprovada) ———
// o PUNHADO seguro nas DUAS mãos juntas diante do corpo (as "mãos juntas" de 144/26, aprovadas: fora da caixa do peito M1, sem as duas palmas para cima abaixo do peito
//   D2, sem os punhos em W B2b): as moedas pousam em cima das mãos (regra 93: encostadas)
const PUNHADO172 = { ...SOLTO_O, ...ikBaixo(-1, 262, 552), ...ikBaixo(1, 338, 552) };
const OFERTA172 = { ...SOLTO_O, ...ikBaixo(-1, 296, 552), ...ikBaixo(1, 372, 552) };    // o punhado levado para a direita, para o comerciante (as mãos juntas, mais para o lado dele)
const PILHA_D172 = { ...SOLTO_O, ...ikBaixo(1, 460, 485), concha: 'd' };   // a palma direita com a pilha diante do ombro (a A2_MOEDA de 144)
const MOEDA_E172 = { ...SOLTO_O, ...ikBaixo(-1, 140, 485), concha: 'e' };  // a palma esquerda com a moeda (a MOEDA_E de 144)
const MOEDA_D172 = { ...SOLTO_O, ...ikBaixo(1, 460, 485), concha: 'd' };   // a palma direita com a moeda (a A2_MOEDA de 144)
const DA_D172 = { ...SOLTO_O, ...ikBaixo(1, 532, 515), concha: 'd' };       // "tá aqui o que é teu": a palma direita ESTENDIDA com a moeda, para o senhor (regra 58)
AMB.salao172 = { top: '#1a2050', hor: '#3a4878', hs: '#fff0d8', hg: '#6a5040', hi: 1.45, kc: '#ffe0b0', ki: 0.95, luz: '#fff6ea', fog: '#3a2a20', nuv: '#5a6488' };   // o salão de 139
AMB.salaoFecha172 = { top: '#141a40', hor: '#2c3860', hs: '#c8c0d8', hg: '#4a3a40', hi: 1.05, kc: '#c8b8c8', ki: 0.7, luz: '#e8e4ec', fog: '#2a2028', nuv: '#3a4468' };   // "o clima fecha": a mesma sala mais fria e baixa
// ——— marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198) ———
let _moedas172 = [], _punhado172 = null, _ins172 = null, _hora172 = null, _tira172 = null, _da172 = null, _lugar172 = null;
// [v174 r2 · regras 25/27] o ponto no raio câmera → W0, MG à FRENTE do PLANO de cada cartão de ks (o naFrente de base mede a distância até o PÉ do cartão: com a câmera
//   alta, o plano na altura da mão fica mais perto da câmera que o pé, e no 23 a moeda ficava ATRÁS do desenho da mão do senhor — a fatia de 49 × 20 px em "tirar")
const MG_FRENTE172 = 0.08;
function naFrente172(W0, ks, mg = MG_FRENTE172) { const dir = W0.clone().sub(cam.position).normalize(); let d = cam.position.distanceTo(W0) - mg;
  for (const k of ks) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), den = dir.dot(n); if (Math.abs(den) < 1e-6) continue;
    const s = m.position.clone().sub(cam.position).dot(n) / den; if (s > 0) d = Math.min(d, s - mg); }
  return noRaio(W0, d); }
// a moeda i (MOEDAS172) na palma (lado sd) de k: o disco pousa 7,5 cm acima do punho, na frente do cartão (a moedaNaMao de 144 com o disco de 0,10 m)
function moedaNaMao172(i, k, sd, luzc, ks = [k], dv = 0.075) { const H = maoW(k, sd), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), P = naFrente172(H, ks).addScaledVector(U0, dv);
  ancora(MOEDAS172[i], ...MOEDA_GRIP, P, luzc); segura('moeda', k, sd, H, COR_MOEDA); _moedas172.push({ A: MOEDAS172[i], k, sd }); return MOEDAS172[i]; }
// a PILHA de n discos sobrepostos na palma de k (a pilha do administrador de 144: um pouco acima e ao lado um do outro)
function pilhaMao172(k, sd, n, i0, luzc) { const H = maoW(k, sd), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), R0 = camR(), P = naFrente172(H, [k]);
  for (let i = 0; i < n; i++) { ancora(MOEDAS172[i0 + i], ...MOEDA_GRIP, P.clone().addScaledVector(U0, 0.07 + 0.016 * i).addScaledVector(R0, (i % 2 ? 1 : -1) * 0.012), luzc); _moedas172.push({ A: MOEDAS172[i0 + i], k, sd }); }
  segura('moedas', k, sd, H, COR_MOEDA); }
// o PUNHADO de n moedas nas duas mãos em concha de k (regra 134: separadas; regra 93: a fileira de baixo encosta nas palmas)
function punhado172(k, n, i0, luzc) { const HL = maoW(k, -1), HR = maoW(k, 1), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), R0 = V3(1, 0, 0).applyQuaternion(cam.quaternion);
  const B = naFrente172(HL.clone().lerp(HR, 0.5), [k]).addScaledVector(U0, 0.088), P = punhadoPos(n, B, R0, U0);
  P.forEach((Q, i) => { ancora(MOEDAS172[i0 + i], ...MOEDA_GRIP, Q, luzc); _moedas172.push({ A: MOEDAS172[i0 + i], k, sd: Q.clone().sub(B).dot(R0) < 0 ? -1 : 1, punhado: true }); });
  segura('moedas', k, -1, HL, COR_MOEDA); segura('moedas', k, 1, HR, COR_MOEDA); _punhado172 = { k, n, i0 }; }
// [v174 r2] n moedas LADO A LADO (separadas: a fileira do punhado, regra 134) sobre UMA palma em concha de k (o de dois no 08b): a base 7,5 cm acima do punho, na frente do cartão
function moedasPalma172(k, sd, n, i0, luzc) { const H = maoW(k, sd), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), R0 = camR(), B = naFrente172(H, [k]).addScaledVector(U0, 0.075);
  punhadoPos(n, B, R0, U0).forEach((Q, i) => { ancora(MOEDAS172[i0 + i], ...MOEDA_GRIP, Q, luzc); _moedas172.push({ A: MOEDAS172[i0 + i], k, sd }); });
  segura('moedas', k, sd, H, COR_MOEDA); }
// as pilhas pousadas na mesa (a pilha do senhor antes da partilha; o que os servos deixam depois): os discos sobrepostos, de frente para a câmera, a base no tampo
function pilhaMesa172(P, n, i0, luzc) { const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), R0 = camR();
  for (let i = 0; i < n; i++) ancora(MOEDAS_MESA172[i0 + i], ...MOEDA_GRIP, P.clone().add(V3(0, MOEDA172_D / 2 + 0.004, 0)).addScaledVector(U0, 0.016 * i).addScaledVector(R0, (i % 2 ? 1 : -1) * 0.012), luzc); }
// as câmeras dos planos com movimento (o alvo de base fica no p_render172; aqui o ajuste do alvo e as duas pontas do movimento: let, para a busca no modo teste)
let CAM172 = {
  '01': [0.3, 0, 0, 10, 4.6, 0.3, 7, 4.4, 0.3],
  '02': [0.12, 0, -0.6, 10, 10.0, 0.45, -6, 9.9, 0.45, 36, 0.02, 0, -0.6],
  '03': [0.06, 0, -0.6, -6, 9.9, 0.5, -8, 9.75, 0.5],
  '06': [0, 0, 0, -4, 4.3, 0.1, -3, 4.25, 0.1],
  '07': [0, 0, 0, -22, 6.0, 0.2, -21, 5.9, 0.2],
  '08b': [0, 0, 0, 12, 4.3, 0.1, 10, 4.2, 0.1],   // [v174 r2] o close do de dois (o 07 é de −22°, a 6 m): as 2 moedas ≥ 3% em "dois"
  '10': [0, 0, 0, -8, 4.3, 0.1, -6, 4.2, 0.1],
  '13': [-0.05, 0, -0.6, -6, 9.7, 0.45, -8, 9.5, 0.45],
  '15': [0, 0, 0, -14, 5.6, 0.4, -12, 5.4, 0.4],
  '17': [0, 0, 0, -14, 5.6, 0.4, -12, 5.4, 0.4],
  '19': [0, 0, 0, 10, 4.2, 0.1, 8, 4.1, 0.1],
  '20': [0, 0, 0, -8, 5.4, 0.4, -6, 5.3, 0.4],
  '21': [0, 0, 0, 12, 4.2, 0.1, 10, 4.1, 0.1],
  '22': [0.18, 0, 0, -20, 7.8, 0.55, -18, 7.6, 0.55],
  '23': [0, 0, 0, 6, 5.0, 0.4, 8, 4.9, 0.4],
  '26': [0, 0, 0, -20, 4.8, 1.8, -19, 4.45, 1.75],
};
