// ═════════ [147 · r1 · regras 127/196/53/8] os INSERTS 2D BAIXOS E DE LADO (o de 072-lucas7-pecadora, aprovado: o traço e a paleta dos cartões, contorno ameixa, cores chapadas,
//   preso à câmera e por cima do mundo 3D filmado rente ao chão) ═════════
//   Reaproveitados de 072 (o mesmo desenho, só a paleta de cada personagem): os PÉS de perfil com a canela e a barra da túnica saindo pela borda (pePath / desenhaPes),
//   a CABEÇA de PERFIL (cabecaPerfil) e o corpo AJOELHADO de perfil (as pernas dobradas no chão, o joelho à frente e as SOLAS atrás: o marcador do ajoelhado), as
//   mãos (elipse de pele com contorno) e os braços (tracoG). A BACIA é a tigela no chão do toon2 [050] (o mesmo contorno: fundo em curva, boca em elipse, água azul),
//   maior. Mudanças de pose (não de desenho): a COXA em pé (o quadril acima do joelho: ajoelhado ereto, não sentado nos calcanhares) e o tronco inclinado para os pés.
//   ÚNICO acréscimo de desenho (regra 191, olhado quadro a quadro em close): a BARBA de Jesus no perfil (a mesma cor e o mesmo contorno da barba do cartão) e,
//   nos homens, a cabeça de perfil SEM os cílios de 072.
//   Tudo é função pura de t; a AUDIT [147] (J4/J6) lê o estado guardado em _ins147.
const IW = 1080, IH = 1920;
const I_ = {
  rot: (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)],
  P2: (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)],
};
I_.loc = (Hc, a, p) => { const r = I_.rot(p, a); return [Hc[0] + r[0], Hc[1] + r[1]]; };
function iTinta(g, w = 9) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); }
function iTraco(g, pts, w, cor, ink = 9) { g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.strokeStyle = INK; g.lineWidth = w + 2 * ink; g.stroke(); g.strokeStyle = cor; g.lineWidth = w; g.stroke(); }
const iEll = (g, x, y, rx, ry, cor, w = 8, r = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, r, 0, 7); g.fillStyle = cor; g.fill(); if (w) iTinta(g, w); };
// ——— os pés de perfil (dedos para a direita) — o pePath de 072; (x, y) = calcanhar ———
function iPePath(x, y) { const p = new Path2D(); p.moveTo(x + 10, y); p.quadraticCurveTo(x - 24, y - 6, x - 16, y - 58); p.lineTo(x - 4, y - 112); p.lineTo(x + 82, y - 112);
  p.quadraticCurveTo(x + 150, y - 66, x + 246, y - 50); p.quadraticCurveTo(x + 304, y - 46, x + 302, y - 16); p.quadraticCurveTo(x + 298, y + 2, x + 256, y + 1); p.closePath(); return p; }
// ——— a cabeça de PERFIL (rosto para a esquerda) de 072; C = cores { pele, cabelo }; o.barba (cor), o.cilios ———
function iCabeca(g, Hc, a, C, o = {}) { g.save(); g.translate(...Hc); g.rotate(a);
  g.beginPath(); g.ellipse(0, 0, 150, 160, 0, 0, 7); g.fillStyle = C.pele; g.fill(); iTinta(g);
  g.beginPath(); g.moveTo(-146, -18); g.quadraticCurveTo(-176, 10, -150, 36); g.fillStyle = C.pele; g.fill(); iTinta(g, 8);   // nariz
  if (o.barba) { g.beginPath(); g.moveTo(-146, 66); g.quadraticCurveTo(-148, 150, -90, 172); g.quadraticCurveTo(10, 190, 70, 110); g.quadraticCurveTo(76, 70, 56, 40); g.quadraticCurveTo(-30, 100, -146, 66); g.closePath(); g.fillStyle = o.barba; g.fill(); iTinta(g, 8); }
  else if (o.rubor !== false) { g.globalAlpha = 0.5; g.fillStyle = '#f08a8a'; g.beginPath(); g.ellipse(-70, 52, 30, 16, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
  g.beginPath(); g.ellipse(-98, -4, 10, 15, 0, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.ellipse(-101, -9, 3.5, 4.5, 0, 0, 7); g.fillStyle = '#fff'; g.fill();   // o olho aberto
  if (o.cilios) { g.lineWidth = 5; g.strokeStyle = INK; for (const k of [0, 1]) { g.beginPath(); g.moveTo(-116, -2 - k * 9); g.lineTo(-130, -8 - k * 12); g.stroke(); } }
  g.beginPath(); g.moveTo(-124, -46); g.quadraticCurveTo(-100, -56, -78, -48); iTinta(g, 7);   // sobrancelha calma
  g.beginPath(); if (o.sorri) { g.moveTo(-140, 84); g.quadraticCurveTo(-122, 104, -100, 88); } else { g.moveTo(-138, 90); g.quadraticCurveTo(-122, 96, -106, 90); }
  if (o.barba) { g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = 'round'; g.stroke(); } else iTinta(g, 6);
  // [r2] o VÉU do 20a de perfil (o capuz creme do cartão): cobre o topo, a nuca e o lado da cabeça até atrás da bochecha e cai até o ombro; a borda emoldura o rosto
  if (o.veu) { g.beginPath(); g.moveTo(-138, -62); g.quadraticCurveTo(-118, -168, 0, -176); g.quadraticCurveTo(156, -172, 172, -10); g.quadraticCurveTo(184, 120, 196, 230);
    g.lineTo(40, 236); g.quadraticCurveTo(-6, 170, -22, 110); g.quadraticCurveTo(-40, 10, -70, -40); g.quadraticCurveTo(-100, -62, -138, -62); g.closePath(); g.fillStyle = o.veu; g.fill(); iTinta(g);
    g.restore(); return; }
  // cabelo: o topo e a nuca (sem orelha), a franja até a testa
  g.beginPath(); g.moveTo(-132, -70); g.quadraticCurveTo(-110, -150, 0, -162); g.quadraticCurveTo(140, -160, 156, -10); g.quadraticCurveTo(160, 90, 110, 140); g.quadraticCurveTo(70, 60, 40, 10);
  g.quadraticCurveTo(-20, -60, -132, -70); g.closePath(); g.fillStyle = C.cabelo; g.fill(); iTinta(g);
  g.restore(); }
// ——— o AJOELHADO de perfil (de 072: as pernas dobradas no chão, o joelho à frente e as solas atrás), ereto: a COXA em pé do joelho ao quadril; K = o joelho no chão,
//   N = o pescoço, a = a inclinação da cabeça; C = { pele, manto, faixa?, cabelo }; m = [mão de trás, mão da frente] ———
function iAjoelhado(g, GY, K, N, a, C, m, o = {}) {
  if (o.d !== undefined) return iDescendo(g, GY, K, N, a, C, m, o);
  const Q = [K + 70, GY - 400];   // o QUADRIL logo acima do joelho (a coxa em pé)
  // as pernas: a canela deitada no chão do joelho até as solas (atrás)
  g.beginPath(); g.moveTo(K - 60, GY); g.quadraticCurveTo(K - 72, GY - 120, K + 40, GY - 128); g.lineTo(K + 330, GY - 112); g.quadraticCurveTo(K + 410, GY - 100, K + 400, GY); g.closePath(); g.fillStyle = C.manto; g.fill(); iTinta(g);
  for (const dx of [0, 30]) iEll(g, K + 376 + dx * 0.3, GY - 62 - dx * 0.4, 22, 40, dx ? '#c4936e' : '#b88663', 7, -0.25);   // as SOLAS atrás
  // o braço de TRÁS (atrás do tronco)
  const shT = [N[0] + 44, N[1] + 30]; iTraco(g, [shT, I_.P2(shT, m[0], 0.5).map((v, i) => v + (i ? 26 : 0)), m[0]], 58, o.mangaT || C.manto);
  // a coxa em pé e o tronco (do quadril ao pescoço), com a faixa
  iTraco(g, [[K + 10, GY - 90], Q], 200, C.manto, 9);
  const mid = I_.P2(Q, N, 0.5), dir = [N[0] - Q[0], N[1] - Q[1]], L = Math.hypot(...dir), nrm = [dir[1] / L, -dir[0] / L], ctrl = [mid[0] + nrm[0] * 40, mid[1] + nrm[1] * 40];
  g.lineCap = 'round'; g.beginPath(); g.moveTo(...Q); g.quadraticCurveTo(...ctrl, ...N); g.strokeStyle = INK; g.lineWidth = 258; g.stroke(); g.strokeStyle = C.manto; g.lineWidth = 240; g.stroke();
  if (C.faixa) { const f = I_.P2(Q, N, 0.2), d2 = [dir[0] / L * 16, dir[1] / L * 16]; g.beginPath(); g.moveTo(f[0] - d2[0], f[1] - d2[1]); g.lineTo(f[0] + d2[0], f[1] + d2[1]); g.strokeStyle = C.faixa; g.lineWidth = 236; g.lineCap = 'butt'; g.stroke(); }
  // o cabelo comprido caindo pelas costas (Jesus) / o véu caindo pelas costas (as mulheres)
  const Hc = I_.loc(N, a, [-92, -150]);   // a cabeça a partir do pescoço (o inverso do pescoco() de 072)
  if (o.cabeloCostas) { const n = I_.loc(Hc, a, [110, 60]); g.beginPath(); g.moveTo(...I_.loc(Hc, a, [40, -40])); g.quadraticCurveTo(n[0] + 90, n[1] - 30, n[0] + 70, n[1] + 200); g.lineTo(n[0] - 10, n[1] + 170); g.quadraticCurveTo(n[0] - 20, n[1] + 40, ...I_.loc(Hc, a, [0, 60])); g.closePath(); g.fillStyle = C.cabelo; g.fill(); iTinta(g); }
  iCabeca(g, Hc, a, C, o);
  // o braço da FRENTE e as mãos
  const shF = [N[0] - 10, N[1] + 56]; iTraco(g, [shF, I_.P2(shF, m[1], 0.5).map((v, i) => v + (i ? 30 : 0)), m[1]], 60, C.manto);
  for (const p of m) { iEll(g, p[0], p[1], 32, 28, C.pele, 8); }
  return { H: Hc, a, Q, K, N, solas: [K + 376, GY - 62], joelhoAlt: 0 }; }
// [r2 · regras 2/69] o AJOELHAR acontecendo no quadro (20b): o mesmo corpo de perfil, de PÉ (d = 0) até DE JOELHOS (d = 1). A canela gira em volta do joelho (de em pé,
//   sob o joelho, até deitada no chão atrás), o joelho DESCE até o chão e o quadril e o tronco descem junto (a coxa sempre em pé); o pé de perfil vira a SOLA à vista.
//   Devolve joelhoAlt = a altura do joelho acima do chão (px do desenho): 380 de pé, 0 de joelhos
function iDescendo(g, GY, K, N0, a, C, m0, o) {
  const SH = 380, th = clamp(o.d) * Math.PI / 2, kc = [K - 10, GY - 64 - SH * Math.cos(th)], an = [kc[0] + SH * Math.sin(th), GY - 64], dy = kc[1] - (GY - 64);
  const Q = [K + 70, GY - 400 + dy], N = [N0[0], N0[1] + dy], m = m0.map(p => [p[0], p[1] + dy]), s = clamp(o.d);
  iTraco(g, [kc, an], lerp(190, 128, s), C.manto);   // a canela (a barra da túnica: larga de pé, como a coxa)
  // [r3] a BARRA da túnica ABERTA enquanto estão de pé (de perfil a túnica se alarga até a barra, como no cartão; some ao ajoelhar), com a faixa clara da barra
  { const u = [(an[0] - kc[0]) / SH, (an[1] - kc[1]) / SH], v = [-u[1], u[0]], wT = lerp(190, 128, s) / 2, wB = lerp(330, 128, s) / 2,
      top = [kc[0] + u[0] * SH * 0.3, kc[1] + u[1] * SH * 0.3], bot = [an[0] + u[0] * 40, an[1] + u[1] * 40], P = (c, w) => [c[0] + v[0] * w, c[1] + v[1] * w];
    g.beginPath(); g.moveTo(...P(top, -wT)); g.lineTo(...P(bot, -wB)); g.lineTo(...P(bot, wB)); g.lineTo(...P(top, wT)); g.closePath(); g.fillStyle = C.manto; g.fill(); iTinta(g);
    if (C.barra && s < 0.5) { const b0 = [bot[0] - u[0] * 34, bot[1] - u[1] * 34], b1 = [bot[0] - u[0] * 10, bot[1] - u[1] * 10], w0 = lerp(wT, wB, 0.88) - 6, w1 = wB - 6;
      g.globalAlpha = 1 - 2 * s; g.beginPath(); g.moveTo(...P(b0, -w0)); g.lineTo(...P(b1, -w1)); g.lineTo(...P(b1, w1)); g.lineTo(...P(b0, w0)); g.closePath(); g.fillStyle = C.barra; g.fill(); g.globalAlpha = 1; } }
  for (const dx of [0, 30]) { const c = [lerp(an[0] - 46, an[0] + 6 + dx * 0.3, s), lerp(GY - 22, GY - 62 - dx * 0.4, s)];
    iEll(g, c[0], c[1], lerp(64, 22, s), lerp(22, 40, s), dx ? '#c4936e' : '#b88663', 7, lerp(0, -0.25, s)); }   // o pé de perfil → a SOLA atrás
  const shT = [N[0] + 44, N[1] + 30]; iTraco(g, [shT, I_.P2(shT, m[0], 0.5).map((v, i) => v + (i ? 26 : 0)), m[0]], 58, o.mangaT || C.manto);
  iTraco(g, [[kc[0] + 20, kc[1] - 26], Q], 200, C.manto, 9);
  const mid = I_.P2(Q, N, 0.5), dir = [N[0] - Q[0], N[1] - Q[1]], L = Math.hypot(...dir), nrm = [dir[1] / L, -dir[0] / L], ctrl = [mid[0] + nrm[0] * 40, mid[1] + nrm[1] * 40];
  g.lineCap = 'round'; g.beginPath(); g.moveTo(...Q); g.quadraticCurveTo(...ctrl, ...N); g.strokeStyle = INK; g.lineWidth = 258; g.stroke(); g.strokeStyle = C.manto; g.lineWidth = 240; g.stroke();
  if (C.faixa) { const f = I_.P2(Q, N, 0.2), d2 = [dir[0] / L * 16, dir[1] / L * 16]; g.beginPath(); g.moveTo(f[0] - d2[0], f[1] - d2[1]); g.lineTo(f[0] + d2[0], f[1] + d2[1]); g.strokeStyle = C.faixa; g.lineWidth = 236; g.lineCap = 'butt'; g.stroke(); }
  const Hc = I_.loc(N, a, [-92, -150]);
  iCabeca(g, Hc, a, C, o);
  const shF = [N[0] - 10, N[1] + 56]; iTraco(g, [shF, I_.P2(shF, m[1], 0.5).map((v, i) => v + (i ? 30 : 0)), m[1]], 60, C.manto);
  for (const p of m) iEll(g, p[0], p[1], 32, 28, C.pele, 8);
  return { H: Hc, a, Q, K: kc[0] + 10, N, solas: [an[0] + 6, GY - 62], joelhoAlt: GY - (kc[1] + 64) }; }
// ——— a BACIA (a tigela no chão do toon2 [050], maior): o fundo em curva e a boca em elipse; cx = o meio, R = a altura da boca, rx/ry = a boca ———
function iBaciaAtras(g, cx, R, rx, ry) { iEll(g, cx, R, rx, ry, '#7a4a2a', 8); iEll(g, cx, R + 6, rx * 0.9, ry * 0.75, '#5aa8e8', 0); }
function iBaciaFrente(g, cx, R, rx, ry, fundo) {
  g.beginPath(); g.moveTo(cx - rx, R); g.quadraticCurveTo(cx - rx * 0.9, fundo, cx, fundo + 4); g.quadraticCurveTo(cx + rx * 0.9, fundo, cx + rx, R); g.ellipse(cx, R, rx, ry, 0, 0, Math.PI); g.closePath();
  g.fillStyle = '#b8743e'; g.fill(); iTinta(g, 9); }
// ═════════ o insert do LAVA-PÉS (14b): os PÉS do fiel (sentado fora do quadro, à esquerda: o colo fica fora, regra 127) DENTRO da bacia, e JESUS de joelhos à direita,
//   de PERFIL, inclinado sobre eles, as DUAS mãos em volta do pé, o rosto voltado para os pés; a água escorre e brilha sobre os pés ═════════
const C_JESUS = { pele: '#e2b98f', manto: '#f1e9d8', cabelo: '#3a2418' }, C_FIEL = { pele: '#b07a52', manto: '#3f6a8a', barra: '#e0cfa0' };
const LAVA_I = { a: 33.20, b: 34.20, GY: 1640, cx: 400, rx: 340, ry: 62, hx: 170 };   // o plano e a geometria (px do quadro 1080 × 1920)
let _ins147 = null;
function estadoLava(t) { const L = LAVA_I, R = L.GY - 250, fundo = L.GY - 6, hy = R + 46;   // o calcanhar dentro da água
  const kc = 1, esf = Math.sin((t - L.a) * 2 * Math.PI / 0.55) * ease(t, L.a, L.a + 0.15);   // [r2] as mãos JÁ estão no pé desde o 1º quadro do insert e esfregam
  const mA = [L.hx + 70 + 10 * esf, hy - 40], mF = [L.hx + 190 - 18 * esf, hy - 92 + 6 * esf];   // a de trás no calcanhar, a da frente no peito do pé
  const m = [mA, mF];
  const molhado = ease(t, L.a, L.a + 0.4);
  return { R, fundo, hy, m, molhado, esf, kc, sorri: t >= 33.55, a: -0.5 + 0.06 * esf * kc };
}
function desenhaLava(g, t) { const L = LAVA_I, s = estadoLava(t); g.clearRect(0, 0, IW, IH);
  // a sombra no chão
  g.globalAlpha = 0.25; iEll(g, 560, L.GY + 4, 470, 34, '#2a1a10', 0); g.globalAlpha = 1;
  iBaciaAtras(g, L.cx, s.R, L.rx, L.ry);
  // a canela e a barra da túnica do fiel saindo pela borda esquerda (o colo fora do quadro); os dois pés na água (o de trás mais escuro)
  const pes = [[L.hx + 30, s.hy - 12], [L.hx, s.hy]];
  for (const [i, [x, y]] of pes.entries()) { const cor = i === 0 ? '#93633f' : C_FIEL.pele;
    g.beginPath(); g.moveTo(x - 4, y - 104); g.lineTo(x - 150, y - 460); g.lineTo(x - 40, y - 500); g.lineTo(x + 84, y - 108); g.closePath(); g.fillStyle = cor; g.fill(); iTinta(g);
    const p = iPePath(x, y); g.fillStyle = cor; g.fill(p); g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(p);
    g.lineWidth = 4; for (const k of [0, 1, 2]) { g.beginPath(); g.arc(x + 286 - k * 16, y - 26 - k * 3, 9, -1.2, 0.6); g.stroke(); } }
  const TU = [[L.hx - 150, s.hy - 300], [L.hx + 40, s.hy - 390], [L.hx - 10, s.hy - 900], [-60, s.hy - 900], [-60, s.hy - 230]];
  g.beginPath(); g.moveTo(...TU[0]); for (const p of TU.slice(1)) g.lineTo(...p); g.closePath(); g.fillStyle = C_FIEL.manto; g.fill(); iTinta(g);
  g.beginPath(); g.moveTo(L.hx - 140, s.hy - 322); g.lineTo(L.hx + 28, s.hy - 402); g.strokeStyle = C_FIEL.barra; g.lineWidth = 22; g.lineCap = 'butt'; g.stroke();
  // a ÁGUA por cima da parte de baixo dos pés (dentro da boca da bacia) e o brilho molhado no peito do pé
  g.save(); g.beginPath(); g.ellipse(L.cx, s.R + 6, L.rx * 0.9, L.ry * 0.75, 0, 0, 7); g.clip();
  g.globalAlpha = 0.72; g.fillStyle = '#5aa8e8'; g.fillRect(L.cx - L.rx, s.R + 14, 2 * L.rx, L.ry); g.globalAlpha = 1; g.restore();
  if (s.molhado > 0.02) { g.globalAlpha = 0.85 * s.molhado; g.fillStyle = '#ffffff'; for (const [dx, dy] of [[150, -78], [205, -62], [118, -100], [240, -40]]) { g.beginPath(); g.ellipse(L.hx + dx, s.hy + dy, 16, 5, -0.35, 0, 7); g.fill(); } g.globalAlpha = 1;
    // as gotas que escorrem do peito do pé para a água (descem, nunca sobem)
    for (let i = 0; i < 4; i++) { const f = (((t - L.a) * 1.6 + i / 4) % 1 + 1) % 1, x = L.hx + 140 + i * 30, y = s.hy - 70 + f * 90; g.globalAlpha = s.molhado * Math.sin(f * Math.PI); iEll(g, x, y, 7, 10, '#8fd4f6', 3); g.globalAlpha = 1; } }
  iBaciaFrente(g, L.cx, s.R, L.rx, L.ry, s.fundo);
  // JESUS de joelhos à direita, de perfil, inclinado para os pés (o joelho no chão perto da bacia)
  const K = 590, N = [490, L.GY - 860];   // [r2] 30 px para a esquerda: as solas a > 5% da borda direita (J8)
  const J = iAjoelhado(g, L.GY, K, N, s.a, C_JESUS, s.m, { barba: C_JESUS.cabelo, cabeloCostas: true, sorri: s.sorri, mangaT: '#d8cfbe' });
  _ins147 = { tipo: 'lava', quem: 'jesus', t, J, maos: s.m.map(p => [...p]), pe: { hx: L.hx, hy: s.hy }, pes: pes.map(([x, y]) => iPePath(x, y)), bacia: { cx: L.cx, R: s.R, rx: L.rx, ry: L.ry, fundo: s.fundo },
    agua: s.molhado, GY: L.GY, g };
}
// ═════════ o insert de "TODO JOELHO DOBRAR" (20b): LÍDIA e a VIZINHA idosa de JOELHOS, de perfil (o véu no lugar do cabelo), eretas, as mãos postas à frente do peito;
//   em "dobrar" (48,68) as cabeças se inclinam ═════════
const C_LIDIA = { pele: '#9a6644', manto: '#6a3a78', faixa: '#c8a060', cabelo: '#e8dcc8', barra: '#e8d8b0' }, C_VIZ = { pele: '#c8946c', manto: '#8a4a3a', faixa: '#c8a060', cabelo: '#e2d4b4', barra: '#e0c890' };   // (as cores dos cartões; barra = a faixa clara da barra)
const JOE_I = { a: 48.36, b: 49.20, GY: 1500 }, JOE_K = 0.72, JOE_O = [60, 620];   // (desenho → quadro: x·K + O)
const JOE_D = [48.62, 49.10];   // [r2] a DESCIDA de pé → de joelhos (0,48 s), terminando entre "dobrar" (48,68) e 49,17
function desenhaJoelho(g, t) { const L = JOE_I; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, IW, IH); g.setTransform(JOE_K, 0, 0, JOE_K, JOE_O[0], JOE_O[1]);   // a escala do quadro: as duas inteiras
  const kd = ease(t, 48.68, 49.05), a = -0.08 - 0.32 * kd, desce = 60 * kd, d = ease(t, ...JOE_D);   // a cabeça e os ombros se inclinam em "dobrar"; d = o ajoelhar
  const out = [];
  for (const [C, K, sc] of [[C_VIZ, 890, 1], [C_LIDIA, 330, 1]]) {
    g.globalAlpha = 0.22; iEll(g, K + 170, L.GY + 4, 300, 26, '#2a1a10', 0); g.globalAlpha = 1;
    const N = [K + 40 - 50 * kd, L.GY - 790 + desce], m = [[N[0] - 70, N[1] + 250], [N[0] - 96, N[1] + 236]];   // as mãos postas à frente do peito
    const J = iAjoelhado(g, L.GY, K, N, a, C, m, { d, cilios: true, rubor: false, veu: C.cabelo, mangaT: C.manto }); out.push({ C, ...J, maos: m.map(p => [p[0], p[1] + (J.N[1] - N[1])]) }); }
  g.setTransform(1, 0, 0, 1, 0, 0); _ins147 = { tipo: 'joelho', t, js: out, GY: L.GY, g, kd, d, M: [JOE_K, ...JOE_O] };
}
// o plano do insert (um quadro 1080 × 1920 colado na frente da câmera, como o de 072); o chão do desenho (GY) cai no chão do 3D
const INS147 = (() => { const c = canvas(IW, IH); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthTest: false, depthWrite: false, fog: false }));
  m.renderOrder = 30; m.visible = false; scene.add(m); return { c, g: c.getContext('2d'), m }; })();
function poeIns147(desenha, t) { const d = 0.5, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360), m = INS147.m;
  m.position.copy(cam.position).add(V3(0, 0, -d).applyQuaternion(cam.quaternion)); m.quaternion.copy(cam.quaternion); m.scale.set(hh * IW / IH, hh, 1); m.visible = true; m.updateMatrixWorld();
  desenha(INS147.g, t); INS147.m.material.map.needsUpdate = true; }
// a altura (fração do quadro) da BACIA com os pés (do peito do pé ao fundo da bacia): o objeto do verbo (regra 8, ≥ 10%)
const altBacia147 = () => { const I = _ins147; if (!I || I.tipo !== 'lava') return 0; return (I.bacia.fundo - (I.pe.hy - 112)) / IH; };
