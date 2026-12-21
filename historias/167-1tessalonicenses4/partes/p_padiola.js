// ═════════ [167 · revisão r1, bloqueante 3] a PADIOLA de 135 (aprovada: o morto deitado envolto no lençol claro, como dormindo, e o SENTAR com o tronco girando no
//   quadril) copiada INTEIRA de 135-viuva-naim/partes/p_padiola.js; a única troca: o desenho deitado é o AVÔ (ELENCO.velho, o manto azul) em vez do jovem.
//   Ela troca o bloco do CATRE de 110 (o mesmo CAMA2D, catre(), camaPx, peitoCama e brilhoCama, com a assinatura de 135: est.P, est.vazio, est.ergue) ═════════
// ═════════ [135] a PADIOLA (o esquife de Naim) = o CATRE em 2D de 084/101/105/110 (CAMA2D, já aprovado: regras 1/2/53/57/178), no traço e na paleta dos cartões, visto do
//   alto em 3/4, com o TRONCO do JOVEM desenhado pelo drawRobed girando em torno do QUADRIL (deitado −84° → sentado 0°: "o menino senta", o mesmo giro aprovado do servo
//   de 105). Mudanças de 105 → 135 (regra 191: nada de recurso novo; só peças tiradas e cores trocadas, mais as duas VARAS feitas com o MESMO retângulo arredondado
//   dos pés e da cabeceira que saíram):
//   · sem a cabeceira, sem os pés, sem o banquinho com a jarra e a tigela (uma padiola é carregada: nada de móvel de quarto);
//   · o estrado vira a TÁBUA de madeira, e as duas VARAS saem pelas pontas (onde as mãos dos carregadores seguram: VARA_E / VARA_D);
//   · a coberta azul vira o LENÇOL CLARO sobre as pernas (o jovem envolto: rosto sereno, olhos fechados, como dormindo; nada de palidez, nada de caixão escuro);
//   · o cartão desenhado é ELENCO.jovem (túnica clara) e o desenho pode ficar VAZIO (est.vazio: o jovem já desceu; o lençol fica na tábua);
//   · a padiola é posta onde está (est.P, o ponto de baixo do desenho), não num ponto fixo do quarto.
//   · [rev. 1] a padiola é DESCIDA ao chão depois de "para" (fora do quadro, no 09: PAD_CHAO); o jovem SENTA nela, já no chão, e DESCE dela (est.ergue 0→1:
//     o quadril sobe para a altura de quem está de pé e o tronco passa para TRÁS da borda de lá do tampo; o lençol se desfaz e fica jogado sobre a tábua)
//   · [rev. 1] a escala: o desenho do jovem na padiola (CAMA_F = 2,25 px por unidade do cartão × CAMA_PX) é a MESMA do cartão jovem (0,002 × ESC.jovem = 0,9): o quadril
//     (o pivô) 120 px mais para a direita no tampo (a cabeça deitada no travesseiro) e o lençol junto
const CAMA_F = 2.25, CAMA_OFF = canvas(1800, 2250), CAMA_PX = 0.0008, ESC_JOVEM = CAMA_F * CAMA_PX / 0.002, PIV_X = 1450;   // [135 rev. 1] a tábua com 1,73 m (o jovem deitado cabe nela)
const CAMA_W = 2840, CAMA_OX = 120;   // [135 rev. 1] as VARAS CURTAS (2,26 m de ponta a ponta, 0,15 m além do tampo): a padiola INTEIRA com os dois carregadores cabe no quadro (regra 62)
const VARA_E = [70, 1868], VARA_D = [CAMA_W - 70, 1868];   // as pontas da vara da FRENTE (a de baixo no desenho), onde as mãos seguram (px do desenho)
const ERGUE_DY = 279, ERGUE_CLIP = 1240, ERGUE_DX = -150, ERGUE_SC = 0.85;   // (e vai para o MEIO do tampo, um passo para trás: 85% do tamanho, como quem está na linha da mãe e de Jesus)   // (est.ergue) o quadril sobe 279 px (0,22 m: do tampo no chão à altura do quadril de pé) e o recorte de baixo vai até a borda de LÁ do tampo
// o lençol: k = 0 o volume das pernas; k = 1 desfeito, baixo, jogado sobre a tábua até cobrir metade do travesseiro (nada de retângulo branco, nada de "bilhete")
//   [135 · revisão 2] k = 1 ACHATADO (a borda de cima em y 1580–1610, não mais 1420–1500, logo abaixo do travesseiro): vazio, ele não tem mais a forma de pernas
function lencol(g, k) { const L = (a, b) => a + (b - a) * k;   /* (o começo do volume em 1330: o quadril em PIV_X = 1450) */
  g.beginPath(); g.moveTo(L(1330, 520), L(1330, 1610)); g.quadraticCurveTo(L(1800, 1150), L(1230, 1580), 2380, L(1300, 1600));
  g.lineTo(2330, L(1730, 1745)); g.quadraticCurveTo(1800, L(1800, 1790), L(1320, 500), L(1720, 1700));
  g.quadraticCurveTo(L(1250, 440), L(1530, 1660), L(1330, 520), L(1330, 1610)); g.closePath();
  g.fillStyle = '#f4eee2'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(150,120,80,.5)'; g.lineWidth = 10;
  for (const [a, b] of [[1450, 1350], [1780, 1320], [2080, 1330]]) { const a1 = L(a, a - 620), b1 = L(b, 1650); g.beginPath(); g.moveTo(a1, b1); g.quadraticCurveTo(a1 + L(60, 160), L(1520, 1690), a1 + L(20, 90), L(1700, 1735)); g.stroke(); } }
function desenhaCama(g, est) { const { th, p } = est, ki = est.vazio ? 1 : (est.ergue || 0);
  g.clearRect(0, 0, CAMA_W, 2200); g.lineJoin = 'round';
  // as duas VARAS de madeira, de ponta a ponta (a de trás mais alta: vista do alto)
  for (const y of [1792, 1840]) { g.beginPath(); g.roundRect(40, y, CAMA_W - 80, 56, 28); g.fillStyle = '#8a5a30'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); }
  g.save(); g.translate(CAMA_OX, 0);   // (o resto, no lugar do desenho de 105)
  // a TÁBUA (o estrado da CAMA2D, sem os pés)
  g.beginPath(); g.moveTo(220, 1760); g.lineTo(2380, 1760); g.lineTo(2380, 1880); g.lineTo(220, 1880); g.closePath(); g.fillStyle = '#9a6a3a'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  const leito = () => { g.beginPath(); g.moveTo(140, 1240); g.lineTo(2460, 1240); g.lineTo(2380, 1760); g.lineTo(220, 1760); g.closePath(); };
  leito(); g.fillStyle = '#d8b888'; g.fill(); g.stroke();   // o tampo de madeira clara
  // o travesseiro CREME (o de 105: nada de vermelho junto do corpo)
  g.beginPath(); g.ellipse(470, 1430, 230, 120, 0, 0, 7);
  { const gr = g.createRadialGradient(420, 1385, 20, 470, 1430, 250); gr.addColorStop(0, '#fffaf0'); gr.addColorStop(0.55, '#f3e6cc'); gr.addColorStop(1, '#d9c6a0'); g.fillStyle = gr; }
  g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(140,112,70,.5)'; g.lineWidth = 8; g.beginPath(); g.moveTo(300, 1470); g.quadraticCurveTo(470, 1500, 640, 1462); g.stroke();
  g.beginPath(); g.moveTo(340, 1395); g.quadraticCurveTo(380, 1420, 360, 1450); g.stroke();
  if (!est.vazio) { const o = CAMA_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, 1800, 2250); o.scale(CAMA_F, CAMA_F); o.translate(100, 0); drawRobed(o, { ...p, semSombra: true }, ELENCO.velho); o.setTransform(1, 0, 0, 1, 0, 0);
    // (ergue = 0) o tronco gira no quadril, recortado logo abaixo dele; (ergue > 0) já sentado (th ≈ 0), o quadril SOBE e o recorte de baixo sobe até a borda de lá do tampo
    const yq = 1500 - ERGUE_DY * ki, yc = ki > 0 ? 1540 + (ERGUE_CLIP - 1540) * ki : null;
    g.save(); if (yc !== null) { g.beginPath(); g.rect(-200, 0, 3000, yc); g.clip(); }
    g.translate(PIV_X + ERGUE_DX * ki, yq); g.rotate(th); if (ki > 0) g.scale(1 - (1 - ERGUE_SC) * ki, 1 - (1 - ERGUE_SC) * ki); if (yc === null) { g.beginPath(); g.rect(-1000, -1700, 2000, 1700 + 40); g.clip(); } g.drawImage(CAMA_OFF, -400 * CAMA_F, -700 * CAMA_F); g.restore(); }
  // o LENÇOL claro sobre as pernas, com as dobras (a forma da coberta de 105); desfeito quando ele desce
  lencol(g, est.lencol ?? ki);   // [135 · revisão 2] (est.lencol: o lençol se desfaz enquanto ele se levanta no 11, com o desenho do jovem já vazio)
  g.restore(); }
const CAMA2D = mkAdereco(CAMA_W, 2200, desenhaCama, CAMA_PX);
// o ponto (u, v) do DESENHO do cartão, dentro da padiola desenhada, para o ângulo do tronco th (px da padiola)
const camaPx = (u, v, th, ki = 0) => { const sc = 1 - (1 - ERGUE_SC) * ki, ox = sc * CAMA_F * (u - 300), oy = sc * CAMA_F * (v - 700); return [CAMA_OX + PIV_X + ERGUE_DX * ki + ox * Math.cos(th) - oy * Math.sin(th), 1500 - ERGUE_DY * ki + ox * Math.sin(th) + oy * Math.cos(th)]; };
let _cama = null;
// est = { th, p, P (o ponto do mundo onde fica a borda de baixo do desenho), vazio }
function catre(est, luzc) { const A = CAMA2D, key = JSON.stringify([+est.th.toFixed(3), est.p.e, est.p.blink, +(est.p.look || 0).toFixed(2), +(est.p.armL || 0).toFixed(3), +(est.p.armR || 0).toFixed(3), +(est.p.bendL || 0).toFixed(3), +(est.p.bendR || 0).toFixed(3), !!est.p.manchas, !!est.vazio, !!est.p.talk, +(est.ergue || 0).toFixed(3), +(est.lencol ?? -1).toFixed(3)]);
  if (A.key !== key) { A.g.clearRect(0, 0, CAMA_W, 2200); A.desenha(A.g, est); A.t.needsUpdate = true; A.key = key; }
  const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), C = (est.P || CAMA_P).clone().addScaledVector(U0, A.hpx / 2 * A.pxm);
  A.m.visible = true; A.m.position.copy(C); A.m.quaternion.copy(cam.quaternion); A.m.material.color.set(luzc); A.m.updateMatrixWorld(); _cama = { th: est.th, p: est.p, vazio: !!est.vazio, ki: est.ergue || 0 }; }
// o PEITO do jovem desenhado na padiola, no mundo (o destino da luz)
const peitoCama = () => { const [x, y] = camaPx(300, 560, _cama.th, _cama.ki); return ptAdereco(CAMA2D, x, y); };
// o brilho atrás do peito desenhado (atrás do plano do desenho: sai pelas bordas do tronco; a cor do desenho nunca muda: regra 194)
let _brilhoCama = false;
function brilhoCama(kk) { if (kk <= 0.01 || !_cama) return; const P = atras(peitoCama(), 0.08);
  glowT('q', P.x, P.y, P.z, 0.75, 0.9 * kk, 0.8); glowT('q', P.x, P.y - 0.05, P.z, 1.1, 0.45 * kk, 1.1); if (kk > 0.25) _brilhoCama = true; }
