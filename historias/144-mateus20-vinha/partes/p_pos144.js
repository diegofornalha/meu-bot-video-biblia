// ═════════ [144] posições, tempos, poses e marcas próprias (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
Object.assign(SEED, { dono: 37, adm: 41, a1: 43, a2: 47, a3: 53, b1: 59, b2: 61, c1: 67, c2: 71, e1: 73, e2: 79, e3: 83 });
const TRAB = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2', 'e1', 'e2'];   // [144] OITO trabalhadores (a3 e e3 ficam de fora: no quadro em pé de 9:16 cabem três pessoas inteiras a ≥ 25%)
const TURMAS = { primeiros: ['a1', 'a2'], nove: ['b1', 'b2'], meio: ['c1'], tres: ['c2'], ultimos: ['e1', 'e2'] };
// ——— a PRAÇA (AX, a de 099/104/118/141: a parede LISA da casa perto ao fundo, as oliveiras, os morros): quem espera fica PARADO diante da parede, em PAR, um de frente
//   para o outro (regra 35: dois reunidos se olham, nunca lado a lado para a foto); o DONO entra pela esquerda andando de perfil e para a 1,2 m deles para falar (a essa
//   distância o close dele não fatia ninguém na borda: regras 6/26/52) — no aperto de mão ele chega a 0,85 m (as mãos se encontram com os cotovelos dobrados: regra 197)
const PZ = 4.6;
const P1 = [AX + 0.1, PZ], P2 = [AX + 0.95, PZ - 0.25];          // o par que espera (o da esquerda fala com o dono)
const DN = [AX - 1.1, PZ + 0.05], DNh = [AX - 0.75, PZ + 0.05];   // o dono que fala (1,2 m) e o do aperto de mão (0,85 m)
const PRACA_A = { a1: P1, a2: P2 }, PRACA_B = { b1: P1, b2: P2 }, PRACA_C = { c1: P1 }, PRACA_E = { e1: P1, e2: P2 };
const VAO_D = 1.4;                                             // 08: quanto os das nove andam para a direita (≥ 1/3 da largura na tela: regra 38)
// ——— a VINHA (CX, p_lugares144): de dia o dono traz c2 pela frente das fileiras e o põe num CORREDOR (x = VX ± 0,95 + k·1,9), ao lado de um pé; de noite o PAGAMENTO na
//   clareira da frente (z ≈ 6: as videiras acabam em z 3): o ADMINISTRADOR com as moedas na palma, o DONO 1,25 m à esquerda dele (à parte), quem RECEBE 0,85 m à direita
//   (o lugar de pagar) e a FILA para a direita, cada um a 1,2 m do outro (fila de pagamento é fila de verdade: regra 35); quem já recebeu sai da fila pela frente, à direita
const CORR = k => VX + 0.95 + k * VDX;                         // o meio do corredor k
// [144 rev 2 · bloqueantes 3/4] a NOITE refeita: o DONO à parte em VX − 2,3 (longe da mesa de pagar: nos planos do pagamento ele fica INTEIRO fora do quadro, nunca
//   fatiado); o ADMINISTRADOR em AD; quem recebe em PAGA (0,85 m à direita dele) e, no pagamento com as DUAS mãos (19), a2 em L2 (0,85 m à esquerda); a FILA em DIAGONAL
//   (45°, 1,25 m entre um e outro: fila de verdade, vista pela grua de lado no 16) — e1, e2, a2, a1 (começando pelos ÚLTIMOS); quem já recebeu dá um passo para a frente
//   (E1P, o close do 18 isolado: ≥ 0,9 m de todos) e espera à DIREITA (G1, G2); a1, na queixa, dá DOIS passos à frente (A1F) virado para o administrador
const AD = [VX - 0.45, 6.1], VD = [VX - 2.3, 6.15], PAGA = [VX + 0.5, 6.1], L2 = [VX - 1.3, 6.1];
const FILA = ['e1', 'e2', 'a2', 'a1'];   // a ordem de pagar: começando pelos ÚLTIMOS (os das cinco), terminando nos PRIMEIROS
let FILA_FOLGA = 1.6, FILA_PASSO = 1.0, FILA_ANG = 32;   // (let: a busca da câmera do 16 os varia por __ev no modo teste)
const filaPos = i => [PAGA[0] + i * FILA_PASSO * Math.cos(FILA_ANG * Math.PI / 180), PAGA[1] - i * FILA_PASSO * Math.sin(FILA_ANG * Math.PI / 180)];
let CAM16B = [0.24, 1.53, 5.52, 2.52, 9.57, 0.84];   // (let: a busca da câmera) o alvo (x − VX, y, z), yaw, distância, altura
// e1, pago, dá a volta pela FRENTE e espera à esquerda do administrador (E1P: o 17 a três, nenhuma cabeça encostada)
let E1P = [VX - 1.22, 6.0], SO17 = false; const G1 = [VX + 2.05, 6.0], G2 = [VX + 3.0, 5.85];
let A1F = [VX + 0.87, 7.26], A2F = [VX + 1.9, 7.9];   // a1 depois dos passos da queixa (20–25) e a2, que vem para o lado dele depois do 20b (os PRIMEIROS juntos: 23–25)
// o FIM (26): o grupo em DUAS fileiras diante da vinha, a câmera alta — na frente o dono, o administrador e a1; atrás a2, e1 e e2, DESENCONTRADOS de meio passo (nenhuma
//   cabeça de trás logo acima de uma da frente: regras 117/186/195)
let F26_SP = 0.80, F26_BZ = 1.44, F26_OFF = 0.42, F26_DG = 0.80;   // F26_DG: o vão dono→adm (a palma do dono abre no vão sem parecer mão dada)
let F26B_SP = 0.85, F26B_BZ = 0, F26B_OFF = 0, F26B = null; const f26b = () => { F26B = { a2: [VX - 1.6, 6.15], a1: [VX - 1.6 + F26B_SP, 6.15], e1: [VX - 1.6 + 2 * F26B_SP, 6.15], e2: [VX - 1.6 + 3 * F26B_SP, 6.15] }; }; f26b();
let MOEDA_26B = { ...SOLTO_O, ...ikBaixo(-1, 125, 530), concha: 'e' };   // 26b: a moeda na palma esquerda diante do peito, junto do corpo (os quatro lado a lado)
let CAM26B = [-0.36, 1.19, 6.02, 8.23, 10.18, 0.93];
let F26 = null; const f26 = () => { F26 = { dono: VD, adm: [VD[0] + F26_DG, VD[1]], a1: [VD[0] + F26_DG + F26_SP, VD[1]], a2: [VD[0] + F26_OFF, VD[1] - F26_BZ], e1: [VD[0] + F26_OFF + F26_SP, VD[1] - F26_BZ], e2: [VD[0] + F26_OFF + 2 * F26_SP, VD[1] - F26_BZ] }; }; f26();
OLHOS_FALA.falaAngustia = 'angustia';   // [144 rev 2] a queixa AFLITA (toon2: FALA.falaAngustia — os olhos e as sobrancelhas de dentro ERGUIDAS da 'angustia' fixos, a boca falaN)
const V01 = [CORR(0), 4.3], V01b = [CORR(0) + 1.5, 4.3];       // 01: o dono na boca do corredor do meio; sai andando para a direita (vai à praça)
const TARDE_DN = [[VX - 4.3, 3.75], [VX - 2.05, 3.75]], TARDE_C2 = [[VX - 3.4, 3.6], [CORR(-1), 3.1]];   // 10: o dono traz c2 e o põe no corredor ao lado de um pé
// ——— os TEMPOS das ações (conferidos em partes/tempos_144.json)
const ANDA01 = [2.4, 3.75];         // o dono SAI da vinha andando para a direita ("resolve sair" 3,11–3,63)
const ANDA02 = [3.75, 5.2], DN02 = AX - 2.3;   // e entra na praça pela esquerda ("contratar gente" 4,00–4,66), a 1,07 m/s
const MOEDA03 = [5.6, 6.4], MOEDA03b = [7.05, 7.97];   // a palma com o denário sobe ("um denário" 6,21–6,68) e desce antes do corte (a mão fecha sobre a moeda)
const APERTO = [8.3, 8.85, 9.55, 9.95];   // as mãos se encontram, APERTAM em "fechado" (8,94–9,54) e se soltam
const VAI04 = [9.85, 10.45];        // a1 e a2 se viram e saem andando para a direita, para a vinha ("vai" 9,78)
const ANDA05 = [10.55, 11.45], DN05 = AX - 2.2;   // o dono volta à praça ("volta lá pras nove" 10,54–11,44)
const MANDA07 = [13.4, 13.82, 15.05, 15.45];   // a palma APONTA a vinha ("vai pra minha vinha" 13,81–14,62) e depois se abre para eles ("pago o que for justo" 15,50)
const VAO08 = [16.6, 18.55];        // os das nove vão ("eles vão" 16,66–17,13), andando até o corte
const MANDA09 = [19.5, 19.9, 20.3, 20.7];   // o dono REPETE o gesto ("repete" 19,90) e baixa a mão antes do corte
const ANDA10 = [20.85, 23.0], POE10 = [23.3, 23.7, 24.3, 24.7], COLHE10 = [23.85, 24.3];   // o dono traz c2 ("catando" 22,03), mostra o pé ("colocando" 23,66) e c2 colhe ("trabalhar" 24,25)
const ANDA11 = [24.85, 26.0], DN11 = AX - 2.5;   // o dono chega aos últimos (inteiro no quadro antes de "ele encontra" 26,13)
const VOCES12 = [28.65, 29.05];     // a palma para eles ("vocês" 29,05)
const NINGUEM13 = [31.15, 31.55, 32.0, 32.4];   // a palma de e1 ("ninguém" 31,56) e a mão desce antes do corte
const MANDA14 = [33.55, 33.95, 34.25, 34.7];   // "vai pra vinha" (34,07–34,43); a mão desce antes do corte
const ALEGRA14 = [34.75, 35.0];     // o rosto dos últimos se abre (depois de "vinha", fora de ±0,3 s de "também" 34,57–34,95? — a troca é de olhos abertos: regra 72)
const VIRA15 = [35.75, 36.15];      // o dono vira para o administrador ("vira" 35,81)
const DESCE15 = [35.1, 35.55];      // [144 rev 2 · regra 15] a câmera DESCE do céu da noite (onde o 14 terminou) para o dono e o administrador antes de "ele vira" (35,62)
const PAGA16 = [38.85, 39.45];      // a FILA: o administrador paga e1, o primeiro da fila, em "últimos" (39,45)
const PAGA17 = [40.5, 41.15];       // e2 recebe em "recebem" (41,13–41,62); e1 ao lado, com a dele na palma
const PAGA19 = [43.2, 43.85];       // as DUAS mãos ao mesmo tempo: a esquerda paga a2, a direita paga a1 ("primeiros" 43,18–43,85)
const PASSO20 = [44.6, 45.2], ESTENDE20 = [44.95, 45.45, 46.45, 46.85], ELES20 = [47.0, 47.35, 47.85, 48.2];   // a1 dá dois passos à frente ("pera" 44,60), ESTENDE a
//   moeda ao administrador ("a gente aguentou o dia e o calor", 45,04–46,92) e a recolhe ao peito antes do corte; no 20b, em "eles" (47,14–47,42), a palma direita aponta
//   e1 e e2 e desce antes do corte
let CAM23 = [-1.25, 1.49, 6.89, 25.3, 5.99, 0.67], CAM25 = [1.61, 1.16, 7.43, -16.82, 7.45, 0.34], CAM26 = [-1.41, 1.45, 6.61, -8.65, 7.69, 0.82];
let CAM20 = [-0.10, 0.73, 6.24, 14.57, 8.17, 1.45], CAM20B = [1.81, 1.29, 6.00, -0.07, 9.86, 0.43];   // (let: a busca da câmera) alvo (x − VX, y, z), yaw, distância, altura
const CORTA21 = [48.6, 49.0];       // a palma do dono para a1 ("corta" 48,68)
const PEGA23 = [51.25, 51.6], ELES23 = [52.95, 53.3, 53.5, 53.58], T23B = 52.25;   // [rev 4] o 23 se divide em 52,25 (antes de "eu quero"); ELES23: sobe, fica ("pra eles" 53,34) e desce até o corte
let AD2 = [VX + 0.2, 4.0], G1B = [VX - 0.95, 6.3], G2B = [VX - 0.1, 6.2]; // [rev 4] do 23b em diante: o adm atrás (fora da linha do gesto), os das cinco mais perto do dono
let A1G = [VX - 0.9, 6.9]; let SO23B = true; let APONTA_D23 = { ...SOLTO_O, ...ikBaixo(1, 548, 462), concha: 'd' };   // 23b: a palma na linha do ombro até os das cinco (e o 24 começa com ela)
let CAM23B = [-1.01, 1.34, 6.72, 11.26, 8.21, 0.25];   // "pega o teu" (51,32) e "pra eles" (53,34)
const MEU24 = [53.75, 54.15, 54.85, 55.25, 55.4, 55.78];   // a palma para a1 ("não posso fazer" 53,67), a vinha dele ("o que é meu" 55,17–55,54) e desce antes do corte
let CAM15D = [8.0, 7.95, -0.1]; let NOITE15 = [0, 35.1, 37.45];   // 15: a mistura pôr do sol → noite começa em 0.3 e chega a 1 entre 35.1 e 36.9
const GENER26 = [60.2, 60.65];      // "generosidade" (60,68): a palma aberta do dono para a1
// ——— poses (todas de base aprovada: a palma para cima de 139/141, o "longe" de 139, os braços abertos de 087)
const VOCE_D = { ...SOLTO_O, ...ikBaixo(1, 522, 548), concha: 'd' };            // a palma DIREITA para quem está à direita na tela (regra 58)
const VOCE_E144 = { ...SOLTO_O, ...ikBaixo(-1, 78, 548), concha: 'e' };         // a palma ESQUERDA para quem está à esquerda
const LONGE_D144 = { ...SOLTO_O, ...ikBaixo(1, 545, 505), concha: 'd' };        // "vai pra vinha": a palma para LONGE, à direita (regras 173/183)
// a palma ESQUERDA com o denário erguida ao lado do ombro (o cotovelo embaixo do ombro, o antebraço subindo): nem o "<" (o cotovelo no peito, regra 133), nem a mão no
//   meio com o cotovelo para fora (regra 197), nem a palma no quadril (D2) — com o braço de 120 + 120 do cartão, é a única mão perto do corpo que as três aceitam
const MOEDA_E = { ...SOLTO_O, ...ikBaixo(-1, 140, 485), concha: 'e' };
// o ADMINISTRADOR segura a PILHA de moedas na palma DIREITA (a do lado de quem recebe: paga com a mesma mão, sem cruzar o peito)
const MOEDA_M = { ...SOLTO_O, ...ikBaixo(-1, 110, 560) };   // o meio do caminho da mão da moeda (por FORA: o cotovelo nunca entra no peito)
const sobeMoeda = k => k < 0.5 ? reta(SOLTO_O, MOEDA_M, k * 2) : reta(MOEDA_M, MOEDA_E, k * 2 - 1);
const ADM_M = { ...SOLTO_O, ...ikBaixo(1, 490, 560) };   // o meio do caminho da mão da pilha (por fora)
const ADM_PILHA_D = { ...SOLTO_O, ...ikBaixo(1, 435, 480), concha: 'd' };
// [144 rev 2] na FILA (16/17) a PILHA vai na palma ESQUERDA do administrador (ADM_PILHA_E) e a DIREITA tira a moeda dela, no meio do peito (ADM_TIRA), e a leva até a palma de
//   quem recebe: o trajeto da moeda fica ≥ 8% da largura (regra 135) mesmo de longe
const ADM_PILHA_E = { ...SOLTO_O, ...ikBaixo(-1, 110, 560), concha: 'e' }, ADM_TIRA = { ...SOLTO_O, ...ikBaixo(1, 345, 548) };
const CONCHA_E144 = MOEDA_E;
let MOEDA_EB = { ...SOLTO_O, ...ikBaixo(-1, 110, 560), concha: 'e' };   // 20b: a moeda mais baixa (na cintura) enquanto a direita aponta — as duas mãos altas liam W                                                    // quem RECEBE fica com a moeda na palma ESQUERDA diante do peito (a direita livre)
const ABRE144 = { ...SOLTO_O, ...ikBaixo(-1, 118, 520), ...ikBaixo(1, 482, 520), concha: true };   // "o que é meu": as duas palmas abertas para cima À ALTURA DO PEITO (v 520: nunca o dar de ombros, regra D2)
const FALA_PD = { ...SOLTO_O, ...ikBaixo(1, 480, 548), concha: 'd' };           // a palma de quem fala, perto do corpo
// [144] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _aperto = null, _manda144 = null, _paga144 = null, _moedas144 = [], _parados = null, _turnos = null, _queixa = null, _resp144 = null, _hora144 = null;
let _fila144 = null, _aponta144 = null;   // [144 rev 2] a FILA do 16 (FL) e a palma que APONTA os das cinco no 20 (AL)
let JUNTAS26 = { ...SOLTO_O, ...ikBaixo(-1, 262, 552), ...ikBaixo(1, 338, 552) };   // 26, fileira de trás: as mãos juntas diante do corpo (no vão entre as cabeças da frente)
const A2_MOEDA = { ...SOLTO_O, ...ikBaixo(1, 460, 485), concha: 'd' };   // a2 (pago pela mão ESQUERDA do administrador, à esquerda dele) segura a moeda na palma DIREITA diante do peito
let _ajoelha = null;   // [144] a exceção do AJOELHADO (regra A1 de 108/139): ninguém se ajoelha na 144 — declarada para a regra valer (sem ela o quadro com 'aj' quebrava a AUDIT)
// a moeda k na palma (lado sd) de quem a segura: na FRENTE do cartão, no raio da câmera → mão (o disco pousa na palma, um pouco acima do punho)
// [144 rev 1] a moeda POUSADA sobre a palma em concha (o centro 9,5 cm acima do punho): o disco inteiro à vista, dourado contínuo, só a borda de baixo encostada nos dedos —
//   com 3,5 cm a concha desenhada atravessava o meio do disco (lia hambúrguer/macaron)
const MOEDA_DV = 0.095;
function moedaNaMao(i, k, sd, luzc, ks = [k], dv = MOEDA_DV) { const H = maoW(k, sd), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), P = naFrente(H, ks).addScaledVector(U0, dv);
  ancora(MOEDAS144[i], ...MOEDA_GRIP, P, luzc); segura('moeda', k, sd, H, COR_MOEDA); _moedas144.push({ A: MOEDAS144[i], k, sd }); return MOEDAS144[i]; }
// a ENTREGA da moeda: a mão de quem paga (A, lado sa) leva o disco até a palma de quem recebe (B, lado sb), que já está em concha ~0,3 s antes (regra 97); a moeda
//   anda COM a mão (regra 16) e troca de dono no instante tP; o _dar da AUDIT confere o trajeto (sem salto > 5%/quadro, origem e destino ≥ 8%: regras 47/135)
function paga144(t, A, sa, Bk, sb, M, t0, tP, i, luzc, ini = null) {
  const kE = ease(t, t0, tP - 0.05), kR = ease(t, t0 - 0.3, t0 + 0.15), kV = ease(t, tP + 0.05, tP + 0.4), uA = uvVis(A, M), uB = uvVis(Bk, M);
  const iniA = ini || (sa > 0 ? ADM_PILHA_D : { ...SOLTO_O, ...ikBaixo(sa, 165, 480), concha: 'e' });              // a mão de quem paga começa junto da bolsa, no peito
  const finA = { ...SOLTO_O, ...ikBaixo(sa, uA[0], uA[1]) }, finB = { ...SOLTO_O, ...ikBaixo(sb, uB[0], uB[1] + 18) };
  const armsA = t < tP ? reta(iniA, finA, kE) : reta(finA, iniA, kV);
  const armsB = t < tP + 0.05 ? reta(SOLTO_O, finB, kR) : reta(finB, sb > 0 ? { ...SOLTO_O, ...ikBaixo(1, 460, 485), concha: 'd' } : CONCHA_E144, kV);
  const nA = sa < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], nB = sb < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'];
  const vB = bracoPos({ ...SOLTO_O, ...armsB }, sb).mao[1];
  return { a: { [nA[0]]: armsA[nA[0]], [nA[1]]: armsA[nA[1]] }, b: { [nB[0]]: armsB[nB[0]], [nB[1]]: armsB[nB[1]], ...(kR > 0.5 && vB < 590 ? { concha: sb < 0 ? 'e' : 'd' } : {}) } }; }
// a altura do disco na tela (fração da altura do quadro): o _dar confere que ele não muda de tamanho > 15% num quadro
const altMoeda = A => () => { const a = ptAdereco(A, 60, 60 - MOEDA_R), b = ptAdereco(A, 60, 60 + MOEDA_R), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
// o APERTO DE MÃO: as duas mãos (a direita do dono, a esquerda de a1 na tela) se encontram no meio, à altura do peito, com os cotovelos BAIXOS e dobrados (nunca a barra
//   horizontal: regra 197), e balançam juntas de leve
function aperto144(t, A, sa, Bk, sb, M, k0, k1, k2, k3) { const ki = ease(t, k0, k1), ks = ease(t, k2, k3), sh = t > k1 && t < k2 ? 0.03 * Math.sin((t - k1) * 2 * Math.PI / ((k2 - k1) / 2)) : 0;
  const Mm = M.clone().add(V3(0, sh, 0)), uA = uvVis(A, Mm), uB = uvVis(Bk, Mm);
  const fA = { ...SOLTO_O, ...ikBaixo(sa, uA[0], uA[1]) }, fB = { ...SOLTO_O, ...ikBaixo(sb, uB[0], uB[1]) };
  const aA = ks > 0 ? reta(fA, SOLTO_O, ks) : reta(SOLTO_O, fA, ki), aB = ks > 0 ? reta(fB, SOLTO_O, ks) : reta(SOLTO_O, fB, ki);
  const nA = sa < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], nB = sb < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'];
  return { a: { [nA[0]]: aA[nA[0]], [nA[1]]: aA[nA[1]] }, b: { [nB[0]]: aB[nB[0]], [nB[1]]: aB[nB[1]] }, junto: ki >= 0.999 && ks <= 0.001, M: Mm }; }
// quem ENTRA pela borda (de 116): inteiro no quadro, com a mão a ≥ 5% da borda (o cartão ± 0,47 m na altura do peito)
const dentroX = (k, x, z) => { const s = (cards[k] ? cards[k].m.scale.x : 1) * 0.5, a = proj(x - s, 1.0, z)[0], b = proj(x + s, 1.0, z)[0]; return Math.min(a, b) > -0.9 && Math.max(a, b) < 0.9; };
// a NOITE da vinha: o céu AZUL-ESCURO (a noite se lê no céu), as pessoas na luz clara e neutra da lua (o rosto não muda de cor no corte: regra 15)
// [144 rev 2] a noite mais FRIA e mais BAIXA (a revisão: a noite não pode ficar mais clara que o meio-dia): o céu mais escuro, a luz de cima e a de chave azuladas e com
//   pouco mais da metade da força (a terra, a copa e o capim caem para o azul-escuro); a luz dos CARTÕES (luz) continua a mesma — o rosto não muda de cor no corte (regra 194)
// [rev 4] a luz do plano 14 (às cinco: campo → pôr do sol a 0,8) como 1º degrau do cair da noite do 15 — o corte 14 → 15 parte da MESMA luz
AMB.cinco144 = Object.fromEntries(Object.entries(AMB.campo).map(([q, v]) => [q, typeof v === 'number' ? lerp(v, AMB.porDoSol[q], 0.8) : mixc(v, AMB.porDoSol[q], 0.8)]));
Object.assign(AMB, { azul144: { top: '#262e78', hor: '#6458b4', hs: '#c4b4e4', hg: '#3a3456', hi: 1.5, kc: '#b4a8e0', ki: 1.1, luz: '#f4f2ee', fog: '#4a4888', nuv: '#6a62b0' } });   // a "hora azul" entre o crepúsculo e a noite (só na passagem do plano 15)
Object.assign(AMB, { noite144: { top: '#16225a', hor: '#3c5596', hs: '#aebde6', hg: '#28304c', hi: 1.45, kc: '#bccaf0', ki: 1.0, luz: '#f4f2ee', fog: '#243056', nuv: '#3a4474' } });
