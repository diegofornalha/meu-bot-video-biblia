// ═════════ [172 · regras 127/134/177/179] os INSERTS 2D de MÃOS e MOEDAS (o traço e a paleta dos cartões: contorno de tinta, cores chapadas; a MÃO de 104 — a palma em
//   elipse, quatro dedos e o polegar, a MANGA da cor da roupa saindo pela borda —, a MOEDA lisa de 133/144, a TERRA e o BURACO de 104) ═════════
//   Os servos têm as mãos que entram por BAIXO (do lado da câmera); o senhor e o comerciante, por CIMA. Contagem na palavra (regras 134/179): as moedas de cada grupo
//   separadas, sem sobreposição, com 3,75% da altura (raio 36 px), todas a ≥ 5% das bordas. A mão que leva encosta nas moedas em TODO quadro até o pouso (regra 177);
//   nada salta (≤ 5% da largura por quadro). Tudo é função pura de t (regra 198); a AUDIT [172] lê o estado guardado em _ins172.
const IW172 = 1080, IH172 = 1920, RI172 = 36, PASSO_I172 = 78;
// [v174 r3] a moeda tirada (insert 24) presa PELA BORDA: o centro 110 px abaixo da palma (as pontas dos dedos, elipse 13 × 25 a 50 px, + traço 2,5, encostam no aro de tinta, sem cobrir o ouro)
const PEGA_I172 = 110;
// o movimento: velocidade em trapézio (rampa de 25% em cada ponta: o pico é 1,33 × a média), de [t0, x0, y0] a [t1, x1, y1]
const movI172 = (t, t0, t1) => { const r = 0.25, u = clamp((t - t0) / (t1 - t0)); return u < r ? u * u / (2 * r * (1 - r)) : u > 1 - r ? 1 - (1 - u) * (1 - u) / (2 * r * (1 - r)) : (u - r / 2) / (1 - r); };
const trajI172 = (t, kf) => { if (t <= kf[0][0]) return [kf[0][1], kf[0][2]]; for (let i = 1; i < kf.length; i++) if (t <= kf[i][0]) { const k = movI172(t, kf[i - 1][0], kf[i][0]); return [lerp(kf[i - 1][1], kf[i][1], k), lerp(kf[i - 1][2], kf[i][2], k)]; }
  const z = kf[kf.length - 1]; return [z[1], z[2]]; };
// o leque de n moedas na ponta dos dedos (encostadas e sobrepostas: a regra 134 pede as partes ENCOSTADAS no 1º quadro da divisão)
const leque172 = (n, cx, cy) => Array.from({ length: n }, (_, i) => [cx + (i - (n - 1) / 2) * 12, cy + (i % 2 ? -4 : 4)]);
// a pirâmide (vista de cima: a fileira de 3 mais perto, a de 2 atrás) e o par
const piram172 = (n, cx, cy) => { const fil = { 1: [1], 2: [2], 5: [3, 2] }[n], out = []; fil.forEach((c, j) => { for (let i = 0; i < c; i++) out.push([cx + (i - (c - 1) / 2) * PASSO_I172, cy - j * 68]); }); return out; };
// as cores: a manga é a roupa de cada um, a mão é a pele (os cartões do ELENCO)
const corI172 = k => ({ manga: ELENCO[k].manto, pele: ELENCO[k].pele });
// as MESAS / BALCÃO / CHÃO de fundo (o brilho casado com os planos vizinhos: regra 15)
const FUNDO172 = { praca: ['#c2a47c', 'rgba(110,80,50,.30)'], piso: ['#b09a78', 'rgba(110,80,50,.35)'], mesa: ['#86603c', 'rgba(50,30,14,.35)'], balcao: ['#a27448', 'rgba(60,36,16,.32)'], terra: ['#94683e', 'rgba(50,30,14,.4)'] };
// os grupos de moedas NA MESA do senhor (as mesmas posições nos inserts 34, 44 e 67): o de cinco em cima (A, B) e o de dois embaixo (A', B')
const MESA_I172 = { s5A: piram172(5, 330, 880), s5B: piram172(5, 750, 880), s2A: piram172(2, 330, 1190), s2B: piram172(2, 750, 1190) };

// ——— o ESTADO de cada insert no instante t: { fundo, maos: [{ x, y, de, C, tipo, lado }], moedas: [{ x, y, g, dono }], buraco?, monte? } ———
function estadoI172(id, t) {
  const E = { id, t, maos: [], moedas: [], fundo: 'mesa' };
  const mao = (k, xy, de, tipo, lado, sx) => { const m = { k, x: xy[0], y: xy[1], de, C: corI172(k), tipo, lado, sx: sx ?? xy[0] }; E.maos.push(m); return m; };
  const leva = (m, n, g) => { const cy = m.y + (m.de === 'cima' ? 60 : -60); leque172(n, m.x, cy).forEach(([x, y]) => E.moedas.push({ x, y, g, dono: m.k, leva: true, mao: E.maos.indexOf(m) })); };
  // o pouso: as moedas saem do leque (encostadas) e se espalham até o lugar do grupo em [ta, tb]
  const pousa = (n, cx0, cy0, alvo, ta, tb, g, dono) => { const L = leque172(n, cx0, cy0), k = ease(t, ta, tb); alvo.forEach(([x, y], i) => E.moedas.push({ x: lerp(L[i][0], x, k), y: lerp(L[i][1], y, k), g, dono })); };
  if (id === 'distribui') {   // 11,85–15,45: o senhor põe 5, 2 e 1 nas mãos em concha dos três (a ordem da fala: "pra um dá cinco, pro outro dois, e pro último só um")
    E.fundo = 'piso';
    const PX = [215, 540, 865], YM = 1480, YC = 1445;
    [['a2', 0], ['e1', 1], ['a1', 2]].forEach(([k, i]) => { mao(k, [PX[i] - 72, YM], 'baixo', 'concha', 1, PX[i] - 110); mao(k, [PX[i] + 72, YM], 'baixo', 'concha', -1, PX[i] + 110); });
    // [v174 r2 · IC nos tempos OFICIAIS] cada grupo pousa e a mão SAI de cima dele ≥ 0,1 s antes da palavra: "cinco" (12,56) → a mão fora em 12,46; "dois" (13,72, a vogal
    //   começa em 13,62) → pousa 13,20–13,38 e a mão fora de cima até ~13,35 (sobe até 13,55); "um" (15,12) → pousa 14,45–14,62, a mão fora em 14,90
    const KF = [[11.85, 300, 1150], [12.18, 215, YC - 35 - 60], [12.30, 215, YC - 35 - 60], [12.46, 215, 1190], [12.75, 400, 1120], [13.20, 540, YC - 60], [13.28, 540, YC - 60], [13.55, 660, 1150], [14.45, 865, YC - 60], [14.62, 865, YC - 60], [14.90, 865, 1150], [15.45, 865, 1000]];   // (≤ 4,5% da largura por quadro: IS)
    const S = mao('dono', trajI172(t, KF), 'cima', 'pinca', 1);
    const n = t < 12.18 ? 8 : t < 13.20 ? 3 : t < 14.45 ? 1 : 0; if (n) leva(S, n, 'senhor');
    if (t >= 12.18) pousa(5, 215, YC - 35, piram172(5, 215, YC), 12.18, 12.36, 'cinco', 'a2');
    if (t >= 13.20) pousa(2, 540, YC, piram172(2, 540, YC), 13.20, 13.38, 'dois', 'e1');
    if (t >= 14.45) pousa(1, 865, YC, piram172(1, 865, YC), 14.45, 14.62, 'um', 'a1');
  } else if (id === 'punhado5') {   // 17,7–18,62: as mãos do de cinco em concha com as CINCO moedas separadas (a contagem em "cinco", 18,03–18,39); as mãos sobem um pouco
    E.fundo = 'praca'; const dy = -40 * ease(t, 18.3, 18.6), YC = 1360 + dy;
    mao('a2', [540 - 72, 1395 + dy], 'baixo', 'concha', 1, 430); mao('a2', [540 + 72, 1395 + dy], 'baixo', 'concha', -1, 650);
    piram172(5, 540, YC).forEach(([x, y]) => E.moedas.push({ x, y, g: 'cinco', dono: 'a2' }));
  } else if (id === 'cinco+' || id === 'dois+') {   // 20,45–21,9 / [v174 r2] 23,25–24,75 (depois do plano 3D 08b): no BALCÃO, o servo põe as suas e o comerciante põe o MESMO tanto ao lado
    E.fundo = 'balcao'; const cinco = id === 'cinco+', k = cinco ? 'a2' : 'e1', n = cinco ? 5 : 2, gA = cinco ? 'cincoA' : 'doisA', gB = cinco ? 'cincoB' : 'doisB';
    // [v174 r2] nos tempos OFICIAIS: no 08 o comerciante pousa em 20,66 ("volta com") e a mão sai de cima até 20,86 ("mais cinco" 21,00/21,36); no 09 o de dois pousa as suas em
    //   23,47 ("consegue") e o comerciante as dele em 23,85, a mão fora de cima até 24,05 ("mais dois" 24,16)
    const T = cinco ? { s0: 20.45, s1: 20.62, r1: 20.74, b0: 20.45, b1: 20.66, rb: 20.82, b2: 21.45 } : { s0: 23.25, s1: 23.47, r1: 23.59, b0: 23.40, b1: 23.85, rb: 24.0, b2: 24.6 };
    const A = [330, 1150], Bc = [750, 1150];
    // [v174 · IC coberta] as mãos saem de cima das moedas logo depois do pouso (antes eram seguradas até r1 + 0,05 e cobriam o grupo em "dois" 22,29 e "mais cinco" 21,06)
    const SV = mao(k, trajI172(t, [[T.s0, 380, cinco ? 1260 : 1300], [T.s1, A[0], A[1] + 60], [T.s1 + 0.06, A[0], A[1] + 60], [T.s1 + 0.16, 340, 1300], [T.r1 + 0.45, 400, 1480]]), 'baixo', 'pinca', -1);
    mao(k, [cinco ? 170 : 180, 1520], 'baixo', 'aberta', 1, 150);
    if (t < T.s1) leva(SV, n, gA); else pousa(n, A[0], A[1], piram172(n, ...A), T.s1, T.r1, gA, k);
    const CM = mao('b2', trajI172(t, [[T.b0, 760, cinco ? 900 : 700], [T.b1, Bc[0], Bc[1] - 60], [T.b1 + 0.04, Bc[0], Bc[1] - 60], [T.b1 + 0.20, 760, 915], [T.b2, 760, 760]]), 'cima', 'pinca', 1);
    if (t < T.b1) leva(CM, n, 'comerciante'); else pousa(n, Bc[0], Bc[1], piram172(n, ...Bc), T.b1, T.rb, gB, k);
  } else if (id === 'enterra') {   // 26,45–28,85: "cava um buraco e enterra o dinheiro": as mãos do de um cavam (o buraco cresce e a terra sobe dos lados), pegam a moeda do chão,
    //   a põem no fundo do buraco e puxam a terra por cima (a moeda some só depois de "dinheiro": regra 182)
    E.fundo = 'terra'; const HC = [540, 1060], kb = ease(t, 26.55, 27.35), kc = ease(t, 28.56, 28.82);
    E.buraco = { x: HC[0], y: HC[1], rx: 230 * kb, ry: 95 * kb, cobre: kc };
    E.monte = { k: kb * (1 - 0.85 * ease(t, 28.3, 28.82)) };
    const envO = t > 26.55 && t < 27.3 ? Math.min(1, (t - 26.55) / 0.15, (27.3 - t) / 0.15) : 0;   // [v174] o MESMO envelope no x e no y (antes o y entrava com (osc ? 1 : 0): 14 px num quadro)
    const osc = Math.sin((t - 26.55) * 2 * Math.PI / 0.42) * envO;
    const LKF = [[26.45, 380, 1230], [26.6, 390, 1190], [27.3, 390, 1190], [27.95, 330, 1260], [28.3, 250, 1150], [28.82, 430, 1110]];
    const RKF = [[26.45, 700, 1230], [26.6, 690, 1190], [27.30, 690, 1190], [27.50, 800, 1360], [27.85, HC[0] + 10, HC[1] + 75], [28.1, 760, 1300], [28.3, 830, 1150], [28.82, 650, 1110]];
    const pl = trajI172(t, LKF), pr = trajI172(t, RKF);
    const ML = mao('a1', [pl[0] + 45 * osc, pl[1] + 14 * Math.cos((t - 26.55) * 2 * Math.PI / 0.42) * envO], 'baixo', 'aberta', 1, 330);
    const MR = mao('a1', [pr[0] - 45 * osc, pr[1] + 14 * Math.cos((t - 26.55) * 2 * Math.PI / 0.42 + Math.PI) * envO], 'baixo', t >= 27.50 && t < 27.85 ? 'pinca' : 'aberta', -1, 760);
    if (t < 27.50) E.moedas.push({ x: 800, y: 1300, g: 'dinheiro', dono: 'chao' });
    else if (t < 27.85) leva(MR, 1, 'dinheiro');
    else E.moedas.push({ x: HC[0] + 10, y: HC[1] + 15, g: 'dinheiro', dono: 'buraco', cobre: kc });
  } else if (id === 'contas5' || id === 'contas2' || id === 'dez') {   // a MESA do senhor: o de cinco põe 5 + 5 (34,05–38,25); o de dois põe 2 + 2 (43,0–47,1); o senhor
    //   leva o talento tirado da palma do de um (65,85–67,07) até a concha do de cinco, entre as pilhas dele (68,13); "dez" 68,52
    E.fundo = 'mesa';
    const ja = g => { const tg = { s5A: 35.87, s5B: 36.87, s2A: 45.37, s2B: 46.47 }[g]; return t >= tg + (id === 'dez' ? -1e9 : 0.17) && (id !== 'contas5' || g[1] === '5'); };
    const fixos = id === 'contas5' ? [] : id === 'contas2' ? ['s5A', 's5B'] : ['s5A', 's5B', 's2A', 's2B'];
    for (const g of fixos) MESA_I172[g].forEach(([x, y]) => E.moedas.push({ x, y, g, dono: 'mesa' }));
    if (id === 'dez') {
      // [v174 r3 · regra 182 / parecer r2] o insert 24 começa em 65,85 com o TIRAR e segue sem corte até o "dar". A moeda fica INTEIRA na palma do de UM (manga marrom, em concha
      //   no meio de baixo) em "tirar" (66,08–66,40) E em "talento" (66,56–66,88): a mão do senhor (manga verde-oliva, de cima, pelo VÃO x 540) chega logo acima (65,85–66,00) e
      //   ESPERA com os dedos longe do disco (a folga da IC ≥ 0) até 66,95; só então desce e PEGA a moeda PELA BORDA (67,067: as pontas dos dedos encostam no aro, o ouro todo
      //   à vista) e a leva com o DISCO DE FRENTE, presa na ponta dos dedos (o centro PEGA_I172 = 110 px abaixo da palma: nenhum dedo sobre a face), subindo pelo vão até o
      //   meio das DUAS PILHAS DO DE CINCO ("desse"; "dar" 67,64: a moeda inteira no alto, entre as pilhas dele). A mão do de um sai para a esquerda, em concha (a mesma forma:
      //   nada troca num quadro); a concha do de CINCO (manga azul) vem de baixo à direita, sobe pelo vão do meio e para ENTRE AS PILHAS DELE (540, 1000) em 67,82, 0,31 s antes
      //   do pouso (regra 97); o senhor baixa a moeda na concha (68,133) e sobe pelo vão antes de "dez" (68,52: as 10 à vista). Origem (a palma do de um, y 1470) e destino (a
      //   concha do de cinco, y 1000) a 470 px (43% da largura): a entrega se lê sem som (parecer r2, não bloqueante)
      const TI = { ini: 65.85, toca: 66.00, desce: 66.10, nome: 66.95, pega: 2012 / 30, pouso: 2044 / 30 };   // (a pega e o pouso caem em quadros exatos: a moeda troca de dono sem salto)
      const KS = [[TI.ini, 540, 1200], [TI.toca, 540, 1262], [TI.desce, 540, 1262], [TI.nome, 540, 1272], [TI.pega, 540, 1430 - PEGA_I172], [67.55, 540, 800], [67.72, 540, 800],
        [TI.pouso, 540, 1000 - 40 - PEGA_I172], [68.20, 540, 1000 - 40 - PEGA_I172], [68.60, 540, 420]];   // (≤ 48 px por quadro no pico: IS)
      const S = mao('dono', trajI172(t, KS), 'cima', 'pinca', 1);
      const pa1 = trajI172(t, [[TI.ini, 540, 1470], [TI.pega, 540, 1470], [67.40, 200, 1600]]); mao('a1', pa1, 'baixo', 'concha', -1, pa1[0]);
      const pa2 = trajI172(t, [[TI.ini, 860, 1580], [66.95, 860, 1580], [67.20, 640, 1650], [67.82, 540, 1000]]); mao('a2', pa2, 'baixo', 'concha', -1, pa2[0]);   // (passa pelo vão do meio LOGO ATRÁS da moeda que sobe, sem cruzar a mão do de um que sai)
      if (t < TI.pega - 1e-6) E.moedas.push({ x: 540, y: 1430, g: 'tirado', dono: 'a1' });
      else if (t < TI.pouso - 1e-6) E.moedas.push({ x: S.x, y: S.y + PEGA_I172, g: 'tirado', dono: 'dono', leva: true, mao: E.maos.indexOf(S) });
      else E.moedas.push({ x: pa2[0], y: pa2[1] - 40, g: 'tirado', dono: 'a2' });
      E.tira = { tP: TI.pega, tQ: TI.pouso };
    } else {
      const c5 = id === 'contas5', k = c5 ? 'a2' : 'e1', n = c5 ? 5 : 2, gA = c5 ? 's5A' : 's2A', gB = c5 ? 's5B' : 's2B', YA = MESA_I172[gA][0][1];
      // [v174 r2] nos tempos OFICIAIS ("cinco" 36,04 / 37,28; "dois" 45,44 / 46,56): os pousos 0,1 s (de cinco) e 0,2 s (de dois) mais cedo, as mãos fora de cima ≥ 0,1 s antes
      const T = c5 ? { in1: 34.9, a0: 35.12, a1: 35.65, ar: 35.82, b0: 36.12, b1: 36.65, br: 36.82 } : { in1: 43.64, a0: 44.75, a1: 45.15, ar: 45.30, b0: 45.85, b1: 46.25, br: 46.40 };
      const t0 = c5 ? 34.05 : 43.0, Y0 = c5 ? 1420 : 1480;   // [v174 · IC coberta] depois do pouso as mãos descem de cima da pilha ANTES da palavra (antes: seguradas até ar/br + 0,08); no de cinco o pouso 0,1 s mais cedo (35,75 / 36,75) para a descida caber sem salto (IS)
      const L = mao(k, trajI172(t, [[t0, 300, 1640], [T.in1, 330, Y0], [T.a0, 330, Y0], [T.a1, 330, YA + 60 - (c5 ? 34 : 0)], [T.a1 + 0.03, 330, YA + 60 - (c5 ? 34 : 0)], [T.a1 + (c5 ? 0.28 : 0.15), 320, c5 ? 1060 : 1360], [T.ar + 0.58, 300, 1450]]), 'baixo', t < T.a1 ? 'pinca' : 'aberta', -1);
      const Rr = mao(k, trajI172(t, [[t0, 780, 1640], [T.in1, 750, Y0], [T.b0, 750, Y0], [T.b1, 750, YA + 60 - (c5 ? 34 : 0)], [T.b1 + 0.03, 750, YA + 60 - (c5 ? 34 : 0)], [T.b1 + (c5 ? 0.28 : 0.15), 760, c5 ? 1060 : 1360], [T.br + 0.58, 780, 1450]]), 'baixo', t < T.b1 ? 'pinca' : 'aberta', 1);
      const cyA = MESA_I172[gA].reduce((s, p) => s + p[1], 0) / n, cxA = 330, cxB = 750;
      if (t < T.a1) leva(L, n, gA); else pousa(n, cxA, cyA, MESA_I172[gA], T.a1, T.ar, gA, 'mesa');
      if (t < T.b1) leva(Rr, n, gB); else pousa(n, cxB, cyA, MESA_I172[gB], T.b1, T.br, gB, 'mesa');
    }
  }
  return E;
}
// ——— o DESENHO ———
function iTinta172(g, w = 7) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); }
function moedaI172(g, x, y) { g.beginPath(); g.arc(x, y, RI172, 0, 7); g.fillStyle = '#f2c230'; g.fill(); iTinta172(g, 7); }
function maoI172(g, m, dedos = true) { const up = m.de === 'baixo' ? -1 : 1, yb = m.de === 'baixo' ? IH172 + 40 : -40;
  g.beginPath(); g.moveTo(m.sx - 64, yb); g.lineTo(m.sx + 64, yb); g.lineTo(m.x + 50, m.y - up * 40); g.lineTo(m.x - 50, m.y - up * 40); g.closePath(); g.fillStyle = m.C.manga; g.fill(); iTinta172(g);
  g.beginPath(); g.ellipse(m.x, m.y, 56, 50, 0, 0, 7); g.fillStyle = m.C.pele; g.fill(); iTinta172(g);
  if (m.tipo === 'concha') { g.beginPath(); g.ellipse(m.x, m.y + 4, 34, 24, 0, 0, 7); g.fillStyle = 'rgba(90,40,20,.18)'; g.fill(); }
  if (!dedos) return;
  const ry = m.tipo === 'concha' ? 17 : 25, dy = m.tipo === 'concha' ? 44 : 50;
  for (let f = 0; f < 4; f++) { g.beginPath(); g.ellipse(m.x - 39 + f * 26, m.y + up * dy, 13, ry, 0, 0, 7); g.fillStyle = m.C.pele; g.fill(); iTinta172(g, 5); }
  g.beginPath(); g.ellipse(m.x + m.lado * 56, m.y + up * 4, 16, 26, m.lado * up * 0.6, 0, 7); g.fillStyle = m.C.pele; g.fill(); iTinta172(g, 5); }
function fundoI172(g, f) { const [c, l] = FUNDO172[f]; g.fillStyle = c; g.fillRect(0, 0, IW172, IH172);
  if (f === 'piso') { g.strokeStyle = l; g.lineWidth = 5; for (let y = 120; y < IH172; y += 300) { g.beginPath(); g.moveTo(0, y); g.lineTo(IW172, y); g.stroke(); } for (let r = 0; r < 7; r++) for (let x = (r % 2) * 180 + 60; x < IW172; x += 360) { g.beginPath(); g.moveTo(x, 120 + r * 300); g.lineTo(x, 420 + r * 300); g.stroke(); } }
  else if (f === 'praca') { for (let i = 0; i < 46; i++) { const x = rnd(i * 4.3) * IW172, y = rnd(i * 6.7) * IH172; g.beginPath(); g.ellipse(x, y, 70 + rnd(i) * 60, 40 + rnd(i + 2) * 30, rnd(i * 3) * 3, 0, 7); g.strokeStyle = l; g.lineWidth = 4; g.stroke(); }
    for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,210,170' : '120,90,60'},${.18 + rnd(i * 3) * .2})`; g.beginPath(); g.ellipse(rnd(i * 7) * IW172, rnd(i * 13) * IH172, 4 + rnd(i) * 8, 3 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }
  else if (f === 'terra') { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '190,150,100' : '50,30,14'},${.22 + rnd(i * 3) * .3})`; g.beginPath(); g.ellipse(rnd(i * 7) * IW172, rnd(i * 13) * IH172, 6 + rnd(i) * 12, 4 + rnd(i + 1) * 7, 0, 0, 7); g.fill(); } }
  else { for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(40,22,10,.10)' : 'rgba(255,220,170,.05)'; g.fillRect(0, i * 214, IW172, 214); g.strokeStyle = l; g.lineWidth = 4; g.beginPath(); g.moveTo(0, i * 214); g.lineTo(IW172, i * 214); g.stroke(); }
    g.strokeStyle = l; g.lineWidth = 3; for (let i = 0; i < 26; i++) { const y = rnd(i * 5.1) * IH172, x = rnd(i * 3.7) * IW172; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 120, y + 10, x + 260, y + 2); g.stroke(); } } }
function desenhaI172(g, E) { fundoI172(g, E.fundo);
  if (E.buraco && E.buraco.rx > 1) { const b = E.buraco; g.beginPath(); g.ellipse(b.x, b.y, b.rx, b.ry, 0, 0, 7); g.fillStyle = '#3a2414'; g.fill(); iTinta172(g, 6);
    g.beginPath(); g.ellipse(b.x, b.y - b.ry * 0.3, b.rx * 0.8, b.ry * 0.55, 0, 0, 7); g.fillStyle = 'rgba(0,0,0,.18)'; g.fill(); }
  if (E.monte && E.monte.k > 0.01) for (const sd of [-1, 1]) { const k = E.monte.k, x = 540 + sd * 330, y = 1080; g.beginPath(); g.ellipse(x, y, 120 * k + 10, 70 * k + 6, 0, Math.PI, 0); g.closePath(); g.fillStyle = '#6a4424'; g.fill(); iTinta172(g, 6);
    for (let i = 0; i < 10; i++) { g.beginPath(); g.ellipse(x + (rnd(i * 3 + sd) - 0.5) * 180 * k, y - rnd(i * 7 + sd) * 50 * k, 7, 5, 0, 0, 7); g.fillStyle = rnd(i * 9) > .5 ? 'rgba(150,104,60,.8)' : 'rgba(50,30,14,.6)'; g.fill(); } }
  // as moedas POUSADAS (mesa, balcão, chão, buraco, palma em concha) primeiro; as mãos de baixo; as moedas LEVADAS e os dedos de quem as leva por cima delas
  const levadas = E.moedas.filter(m => m.leva), pousadas = E.moedas.filter(m => !m.leva);
  for (const m of E.maos.filter(m => m.tipo === 'concha')) maoI172(g, m);
  for (const m of pousadas) { moedaI172(g, m.x, m.y); if (m.cobre > 0) { g.save(); g.beginPath(); g.arc(m.x, m.y, RI172 + 6, 0, 7); g.clip(); g.fillStyle = '#6a4424'; g.fillRect(m.x - 60, m.y + 50 - 110 * m.cobre, 120, 120); g.restore(); } }
  if (E.buraco && E.buraco.cobre > 0) { const b = E.buraco, c = E.buraco.cobre; g.beginPath(); g.ellipse(b.x, b.y + 6, (b.rx + 14) * Math.min(1, c * 1.2), (b.ry + 10) * Math.min(1, c * 1.2), 0, 0, 7); g.fillStyle = '#6a4424'; g.fill(); iTinta172(g, 6);
    for (let i = 0; i < 18; i++) { g.beginPath(); g.ellipse(b.x + (rnd(i * 3) - 0.5) * 2 * b.rx * c, b.y + (rnd(i * 7) - 0.5) * 1.6 * b.ry * c, 7, 5, 0, 0, 7); g.fillStyle = rnd(i * 9) > .5 ? 'rgba(150,104,60,.8)' : 'rgba(50,30,14,.6)'; g.fill(); } }
  for (const m of E.maos.filter(m => m.tipo !== 'concha')) { maoI172(g, m, false); for (const c of levadas.filter(c => E.maos[c.mao] === m)) moedaI172(g, c.x, c.y); maoI172(g, { ...m, sxSo: true }, true); } }
// o insert preso à câmera (o poeInsert de 104: o plano a 0,65 m cobrindo o quadro inteiro, por cima do mundo 3D)
const INS172 = mkAdereco(IW172, IH172, (g, e) => desenhaI172(g, e), 1 / IH172);
function poeIns172(id, t) { const tq = Math.round(t * 30) / 30, E = estadoI172(id, tq), A = INS172, chave = id + tq.toFixed(3);
  if (A.key !== chave) { A.g.clearRect(0, 0, A.wpx, A.hpx); A.desenha(A.g, E); A.t.needsUpdate = true; A.key = chave; }
  const d = 0.65, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360); A.m.visible = true; A.m.material.color.set('#ffffff'); A.m.position.copy(cam.position).add(V3(0, 0, -d).applyQuaternion(cam.quaternion)); A.m.quaternion.copy(cam.quaternion); A.m.scale.setScalar(hh); A.m.updateMatrixWorld();
  _ins172 = { id, t: tq, E }; return E; }
