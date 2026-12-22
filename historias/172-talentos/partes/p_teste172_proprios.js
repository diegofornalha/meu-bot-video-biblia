// ═════════ [172] os casos das regras próprias (auditoria172), cada uma com o caso no LIMITE EXATO (regra 140) ═════════
function testeQuebra172(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  const mover = (k, dx) => { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cards[k].m.position.addScaledVector(Rt, dx); cards[k].m.updateMatrixWorld(true); };
  const E = _insert && _ins172 ? _ins172.E : null, f30 = Math.round(t * 30);
  const grupo = g => E ? E.moedas.filter(c => c.g === g && !c.leva) : [];
  // IC a CONTAGEM (o insert 04, "dá cinco" 12,62–13,08): a 2ª moeda posta EM CIMA da 1ª; no LIMITE: encostada até a distância dos centros ficar 0,01 px abaixo do diâmetro;
  //   uma moeda a MENOS; o raio baixado até 2,998% da altura (o limite é 3%); uma moeda empurrada até a borda ficar 0,01 px dentro dos 5%
  if (em('04') && E) { const G = grupo('cinco');
    if (T === 'contaJunta' && G.length >= 2) { G[1].x = G[0].x + 10; G[1].y = G[0].y; }
    if (T === 'contaJuntaLimite' && G.length >= 2) { const d = 2 * RI172 - 0.01; G[1].x = G[0].x + d; G[1].y = G[0].y; }
    if (T === 'contaMenos' && G.length) E.moedas.splice(E.moedas.indexOf(G[0]), 1);
    if (T === 'contaPequenaLimite') G.forEach(c => { c.r = (IC_ALT * IH172 - 0.01) / 2; });
    if (T === 'contaBordaLimite' && G.length) { const c = G.reduce((a, b) => a.x < b.x ? a : b); c.x = IC_BORDA * IW172 + RI172 - 0.01; } }
  // IC no 3D (o close 10, "o de um" 25,36): a moeda some da palma
  if (T === 'conta3d' && em('10')) { _moedas172.forEach(o => o.A.m.visible = false); }
  // IM a moeda LEVADA solta da mão (o 04 antes do 1º pouso, 11,9–12,3): uma moeda 100 px abaixo da pega; no LIMITE: a 54,01 px (o máximo é 54)
  if (em('04') && E && (T === 'insSolta' || T === 'insSoltaLimite')) { const c = E.moedas.find(x => x.leva); if (c) { const m = E.maos[c.mao], P = [m.x, m.y + (m.de === 'cima' ? 60 : -60)];
      if (T === 'insSolta') c.y = P[1] + 100; else { c.x = P[0]; c.y = P[1] + IM_MAX + 0.01; } } }
  // IS o SALTO no insert (o 04, quadro 360 = 12,0 s): a mão do senhor posta 200 px ao lado; no LIMITE: 5,01% da largura (o máximo é 5%)
  if (em('04') && E && (T === 'insSalta' || T === 'insSaltaLimite') && f30 === 360) { const m = E.maos.find(x => x.k === 'dono'), o = estadoI172('distribui', 359 / 30).maos.find(x => x.k === 'dono');
    if (m && o) { const d = T === 'insSalta' ? 200 : (IS_MAX + 0.0001) * IW172, dx = o.x + d - m.x, dy = o.y - m.y; m.x += dx; m.y += dy; E.moedas.forEach(c => { if (c.leva && E.maos[c.mao] === m) { c.x += dx; c.y += dy; } }); } }   // (as moedas levadas vão junto: só o SALTO acusa)
  // IB a BORDA do insert (o 04): a palma da 1ª mão em x 40; no LIMITE: a palma com a borda 0,01 px dentro dos 5%
  if (em('04') && E && T === 'insBorda') E.maos[0].x = 40;
  if (em('04') && E && T === 'insBordaLimite') E.maos[0].x = IW172 * 0.05 + 56 - 0.01;
  // P7 a PELE do servo mau (o 22): a1 com a pele de a2 (a mais escura); no LIMITE: a pele de a1 escurecida até ficar logo abaixo da média dos outros dois (−0,x)
  const tom = (k, alvo, lado) => { const c0 = window['_pele172' + k] || (window['_pele172' + k] = ELENCO[k].pele), x = parseInt(c0.slice(1), 16), R = x >> 16 & 255, G = x >> 8 & 255, B = x & 255; let best = null;
    for (let s = 1000; s >= 300; s--) { const hx = '#' + [R, G, B].map(v => Math.round(v * s / 1000).toString(16).padStart(2, '0')).join(''); ELENCO[k].pele = hx; if (alvo() < lado) { best = hx; break; } }
    ELENCO[k].pele = best || c0; };
  const medS = () => lumHex172(ELENCO.a1.pele) - (lumHex172(ELENCO.a2.pele) + lumHex172(ELENCO.e1.pele)) / 2;
  if (T === 'peleMau' && em('22')) ELENCO.a1.pele = ELENCO.a2.pele;
  if (T === 'peleMauLimite' && em('22')) tom('a1', medS, 0);
  // SN o SENHOR: rosto de raiva na repreensão (22); alegre na repreensão (22); um BRILHO preso a ele (01); a COLUNA de luz acesa (01)
  if (T === 'senhorRaiva' && em('22') && _pose.dono) _pose.dono.e = 'bravo';
  if (T === 'senhorAlegre' && em('22') && _pose.dono) _pose.dono.e = 'alegre';
  if (T === 'senhorLuz' && em('01')) brilha('dono', 0.4);
  if (T === 'colunaLuz' && em('01')) CIL_H.set(1);
  // [v174 r3: a passagem agora é a PEGA PELA BORDA em 67,0667; o quadro antes dela é 67,0333] [v174 r2] TV o TIRAR no INSERT 24 (o quadro antes da passagem, 66,40: a pega chega a 45 px da moeda em 66,4333): a mão do senhor 300 px acima; no LIMITE: subida até a folga ficar 0,01 px ACIMA de 3% da largura
  //   (precisa falhar) e 0,01 px abaixo (tiraDentro: NÃO pode acusar)
  const emTira = em('24') && E && E.tira && _ins172.t < E.tira.tP - 1e-6 && _ins172.t >= E.tira.tP - 1 / 30 - 1e-6, Sd = E && E.maos.find(m => m.k === 'dono' && m.tipo !== 'concha'), Ct = E && E.moedas.find(c => c.g === 'tirado');
  const folgaT = () => folgaMaoI172(Sd, { x: Ct.x, y: Ct.y, d: 2 * (Ct.r ?? RI172) });
  if (T === 'tiraLonge' && emTira && Sd) Sd.y -= 300;
  if ((T === 'tiraLimite' || T === 'tiraDentro') && emTira && Sd && Ct) { const y0 = Sd.y, f = dy => { Sd.y = y0 - dy; return folgaT(); };
    const alvo = TV_MAX * IW172 + (T === 'tiraLimite' ? 0.01 : -0.01), [lo, hi] = bis(f, alvo, 0, 400); const dy = Math.abs(f(hi) - alvo) < Math.abs(f(lo) - alvo) ? hi : lo; f(dy); }
  // [v174 r2] VB o verbo "tirar" (insert 24, 65,98–66,09: a moeda inteira na palma do de um): o raio baixado até 2,999% da altura (o limite é 3%); a mão do senhor baixada 40 px
  //   (cobre a moeda); no LIMITE: baixada até a folga ficar −0,01 px (precisa falhar) e +0,01 px (tiraCobertaDentro: NÃO pode acusar)
  const emVB = em('24') && E && t >= 66.08 - IC_ANTES - 1 / 60 && t <= 66.08 + 1 / 60 && Sd && Ct && !Ct.leva;
  if (T === 'tiraPequenaLimite' && emVB) Ct.r = (IC_ALT * IH172 - 0.01) / 2;
  if (T === 'tiraCoberta' && emVB) Sd.y += 40;
  if ((T === 'tiraCobertaLimite' || T === 'tiraCobertaDentro') && emVB) { const y0 = Sd.y, f = dy => { Sd.y = y0 + dy; return -folgaT(); };
    const alvo = T === 'tiraCobertaLimite' ? 0.01 : -0.01, [lo, hi] = bis(f, alvo, 0, 200); const dy = Math.abs(f(hi) - alvo) < Math.abs(f(lo) - alvo) ? hi : lo; f(dy); }
  // [v174 r3] a colocação da RODADA 2 no insert 24 (o defeito do parecer r2, reconstruído): a mão do senhor descendo sobre a moeda desde 66,10 (66,70: 1370), a moeda nos dedos
  //   a partir do 1º quadro com a pega ≤ 45 px (≈ 66,43) e levada no ponto de pega (60 px abaixo da palma: a fatia de 59 × 24 px sob os dedos) até 68,05
  const velhoR2 = () => { const KV = [[65.85, 540, 1200], [66.00, 540, 1270], [66.10, 540, 1270], [66.70, 540, 1370], [67.10, 540, 1000], [67.40, 540, 1000], [68.05, 540, 1370], [68.2, 540, 1370], [68.6, 540, 1000]];
    const tq = _ins172.t, q = trajI172(tq, KV); Sd.x = q[0]; Sd.sx = q[0]; Sd.y = q[1];
    let tP = 66.70; for (let f = Math.ceil(66.10 * 30); f <= Math.floor(66.70 * 30); f++) if (trajI172(f / 30, KV)[1] >= 1325) { tP = f / 30; break; }
    if (tq < tP) { Ct.x = 540; Ct.y = 1430; delete Ct.leva; } else if (tq < 68.05) { Ct.x = Sd.x; Ct.y = tq < 66.70 ? 1430 : Sd.y + 60; Ct.leva = true; Ct.mao = E.maos.indexOf(Sd); } };
  // [v174 r3] VN o NOME "talento" (insert 24, 66,46–66,95: a moeda inteira na palma do de um, a mão do senhor esperando acima): a colocação da r2 (precisa falhar); o raio baixado
  //   até 2,999% da altura (o limite é 3%); no LIMITE: a mão do senhor baixada até a folga ficar −0,01 px (precisa falhar) e +0,01 px (talentoCobertoDentro: NÃO pode acusar)
  const emVN = em('24') && E && t >= 66.56 - IC_ANTES - 1 / 60 && t <= 66.88 + 2 / 30 && Sd && Ct;
  if (T === 'talentoVelho' && emVN) velhoR2();
  if (T === 'talentoPequenaLimite' && emVN) Ct.r = (IC_ALT * IH172 - 0.01) / 2;
  if ((T === 'talentoCobertoLimite' || T === 'talentoCobertoDentro') && emVN && !Ct.leva) { const y0 = Sd.y, f = dy => { Sd.y = y0 + dy; return -folgaT(); };
    const alvo = T === 'talentoCobertoLimite' ? 0.01 : -0.01, [lo, hi] = bis(f, alvo, 0, 200); const dy = Math.abs(f(hi) - alvo) < Math.abs(f(lo) - alvo) ? hi : lo; f(dy); }
  // [v174 r3] VT o TRANSPORTE (insert 24, "dar" 67,64–67,76: a moeda presa pela borda, o ouro todo à vista): a colocação da r2 (a fatia sob os dedos: precisa falhar); no LIMITE:
  //   a moeda subida para baixo dos dedos até a parte à vista ficar abaixo de 50% do disco, 0,01 px além do degrau da medida (darMetadeLimite: precisa falhar) e 0,01 px aquém
  //   (darMetadeDentro: NÃO pode acusar a metade); o mesmo para os 3% da altura (darAltLimite / darAltDentro). (bissecção de 40 passos no degrau: lo passa, hi falha)
  const emVT = em('24') && E && t >= 66.40 - 1 / 60 && t <= 2044 / 30 + 1 / 60 && Sd && Ct;
  if (T === 'darVelho' && emVT) velhoR2();
  if (['darMetadeLimite', 'darMetadeDentro', 'darAltLimite', 'darAltDentro'].includes(T) && emVT && Ct.leva) { const y0 = Ct.y, met = T.startsWith('darMetade');
    const falha = dy => { Ct.y = y0 - dy; const v = vistaMoedaI172(E, Ct); return met ? v.frac < VT_FRAC : v.alt < IC_ALT; };
    let lo = 0, hi = 2 * RI172; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (falha(md)) hi = md; else lo = md; }
    Ct.y = y0 - (T.endsWith('Limite') ? hi + 0.01 : lo - 0.01); }
  // [v174 r2] IC_ANTES (o insert 24, "dez" 68,52): a mão do senhor posta sobre a pilha da direita no quadro 68,4333 (dentro da janela que começa 0,1 s antes da palavra:
  //   precisa falhar) e em 68,40 (o 1º quadro FORA dela, 68,52 − 0,10 − 1/60 = 68,4033: contaAntesFora NÃO pode acusar)
  if ((T === 'contaAntes' && Math.round(t * 30) === 2053 || T === 'contaAntesFora' && Math.round(t * 30) === 2052) && em('24') && Sd) { Sd.x = 750; Sd.sx = 750; Sd.y = 1050; }
  // [v174 r2] IC no 3D do de dois (08b, "dois" 22,32): uma das duas moedas some da palma
  if (T === 'conta3dDois' && em('08b')) { const o = _moedas172.find(q => q.k === 'e1'); if (o) o.A.m.visible = false; }
  // [v174 r2] MA a moeda ATRÁS do desenho de um cartão (23, a moeda na palma do de um): empurrada 0,3 m no raio da câmera; no LIMITE: empurrada até a folga ficar −0,0005 m
  //   (precisa falhar) e +0,0005 m (moedaAtrasDentro: NÃO pode acusar); e a colocação ANTIGA (naFrente de base, medida no PÉ do cartão: o defeito da r1) que precisa falhar
  if (['moedaAtras', 'moedaAtrasLimite', 'moedaAtrasDentro', 'moedaAtrasVelha'].includes(T) && em('23') && visivel(MOEDAS172[0].m)) { const A = MOEDAS172[0], P0 = A.m.position.clone(), d0 = cam.position.distanceTo(P0);
    const empurra = dd => { A.m.position.copy(cam.position).addScaledVector(P0.clone().sub(cam.position).normalize(), d0 + dd); A.m.updateMatrixWorld(true); };
    if (T === 'moedaAtras') empurra(0.3);
    else if (T === 'moedaAtrasVelha') {   // (o quadro da r1, 66,0–66,17: a mão do senhor estendida até a palma do de um, 4 cm acima, e a moeda posta pelo naFrente de base)
      const Hc = maoW('a1', 1), PT = { ...SOLTO_O, ...ikBaixo(-1, ...uvVis('dono', Hc.clone().add(V3(0, 0.04, 0)))), concha: 'e' }, U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion);
      pessoa('dono', SH[0], SH[1], { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O, armL: PT.armL, bendL: PT.bendL, concha: 'e' }, '#ffffff');
      ancora(A, ...MOEDA_GRIP, naFrente(maoW('a1', 1), ['dono', 'a1']).addScaledVector(U0, 0.075), '#ffffff'); }
    else { const f = dd => { empurra(dd); return -folgaMoedaCartao172(A).folga; }, alvo = T === 'moedaAtrasLimite' ? 0.0005 : -0.0005, [lo, hi] = bis(f, alvo, 0, 0.6); const dd = Math.abs(f(hi) - alvo) < Math.abs(f(lo) - alvo) ? hi : lo; f(dd); } }
  // OF a OFERTA (20, a palma estendida 58,2–58,9): a palma fechada; no LIMITE: a mão a 119,9 unidades para fora do ombro; a palma VAZIA (a moeda some)
  const emOf = em('20') && _da172 && _pose.a1;
  if (T === 'ofertaFechada' && emOf) _pose.a1.concha = null;
  if (T === 'ofertaPertoLimite' && emOf) Object.assign(_pose.a1.arms, ikBaixo(1, OMBRO[1] + OF_FORA - 0.1, 515));
  if (T === 'ofertaVazia' && emOf) { _moedas172.forEach(o => { if (o.k === 'a1') o.A.m.visible = false; }); }
  // [v174] IC a moeda contada COBERTA (24, "dez" 68,52–68,74): a mão do senhor no caminho antigo (x 750, a manga por cima da pilha da direita); no LIMITE: a mão e a
  //   manga deslizadas para a direita até a menor folga ficar −0,01 px (precisa falhar); e a de +0,01 px (contaCobertaDentro) que NÃO pode acusar
  //   [v174 r3] no LIMITE a mão parte da altura do POUSO (y 850, entre as pilhas do de cinco, onde ela esteve 0,4 s antes): no caminho novo ela já está no alto (y ≈ 426) em "dez",
  //   e deslizada de lado lá em cima nunca chegaria às pilhas
  if (em('24') && E && ['contaCoberta', 'contaCobertaLimite', 'contaCobertaDentro'].includes(T)) { const S = E.maos.find(m => m.k === 'dono' && m.tipo !== 'concha');
    if (S && T === 'contaCoberta') { S.x = 750; S.sx = 750; S.y = 1050; }
    else if (S) { S.y = 1000 - 40 - PEGA_I172; const cs = E.moedas.filter(c => ['s5A', 's5B'].includes(c.g) && !c.leva).map(c => ({ x: c.x, y: c.y, d: 2 * (c.r ?? RI172) })), x0 = S.x, s0 = S.sx;
      const f = dx => -Math.min(...cs.map(c => folgaMaoI172({ ...S, x: x0 + dx, sx: s0 + dx }, c)));   // (cresce com dx: a mão vai para a pilha da direita)
      const alvo = T === 'contaCobertaLimite' ? 0.01 : -0.01, [lo, hi] = bis(f, alvo, 0, 200); const dx = Math.abs(f(hi) - alvo) < Math.abs(f(lo) - alvo) ? hi : lo; S.x = x0 + dx; S.sx = s0 + dx; } }
  // HR o LUGAR e a HORA (12, a praça no fim da tarde): marcado de manhã; sem hora; o céu da manhã posto depois; no LIMITE: o céu deslocado 0,0101 num canal
  if (T === 'horaErrada' && em('12') && _hora172) _hora172.h = 'manha';
  if (T === 'horaSem' && em('12')) _hora172 = null;
  if (T === 'horaCeu' && em('12')) { skyMat.uniforms.top.value.set(AMB.manha.top); skyMat.uniforms.hor.value.set(AMB.manha.hor); }
  if (T === 'horaCeuLimite' && em('12') && _hora172) { const c = skyMat.uniforms.top.value; c.r = _hora172.top.r + (_hora172.top.r > 0.5 ? -1 : 1) * (HORA_TOL172 + 0.0001); }
  // MT a MESA (15, as duas pilhas de 5 já postas): uma moeda some da mesa; uma moeda a MAIS aparece nela
  if (T === 'mesaSome' && em('15')) { const A = MOEDAS_MESA172.find(x => visivel(x.m)); if (A) A.m.visible = false; }
  if (T === 'mesaSobra' && em('15')) { const A = MOEDAS_MESA172.find(x => !visivel(x.m)); if (A) { A.m.visible = true; A.m.position.copy(MESA172).add(V3(0, MESA172_TOPO + 0.06, 0)); A.m.updateMatrixWorld(true); } }
  // MO a moeda SOLTA (10, a moeda do de um): o disco 0,5 m acima da palma; no LIMITE: subido até 2,001 diâmetros do punho
  const M0 = MOEDAS172[0], subeM = dy => { const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion); M0.m.position.addScaledVector(U0, dy); M0.m.updateMatrixWorld(true); };
  const rM = () => { const a = SPx(ptAdereco(M0, 60, 60)), h = SPx(maoW('a1', -1)); return Math.hypot(a[0] - h[0], a[1] - h[1]) / (diamMoeda172(M0) || 1); };
  if (T === 'moedaSolta172' && em('10') && visivel(M0.m)) subeM(0.5);
  if (T === 'moedaSolta172Limite' && em('10') && visivel(M0.m)) { const P0 = M0.m.position.clone(), f = dy => { M0.m.position.copy(P0); M0.m.updateMatrixWorld(true); subeM(dy); return rM(); };
    const [, hi] = bis(f, MOEDA_DIAM172 + 0.001, 0, 0.3); f(hi); }
  // TL a TROCA DE LUGAR no corte 22 → 23 (65,5 s): o 1º quadro do 23 com a câmera do FIM do 22 (a câmera igual) e o senhor e o de um TROCADOS de lugar; no LIMITE: com a
  //   câmera igual, o de um deslizado de lado até o x dele andar o MENOR valor ≥ 15% (precisa falhar); e o de 14,99% (trocaLugarDentro) que NÃO pode acusar (rodado à parte)
  //   [v174 r2] o corte 22 → 23 agora em 64,95 s
  if (['trocaLugar', 'trocaLugarLimite', 'trocaLugarDentro'].includes(T) && em('23') && t < 65.01) {
    const c = CAM172['22'], al = [SH[0] - 0.3 + c[0], 1.0 + c[1], SH[1] + 0.1 + c[2]]; camAt(pos(al, c[6], c[7], c[8]), al, c[9] || 36, false);
    poe('dono', ..._pos22.dono); poe('a1', ..._pos22.a1);
    const xA = (() => { const M = poseCartao('a1', 300, 560); return proj(M.x, M.y, M.z)[0]; })();   // (o x do de um no FIM do 22: a mesma câmera, o mesmo lugar)
    if (T === 'trocaLugar') { poe('dono', ..._pos22.a1); poe('a1', ..._pos22.dono); }
    else { const x0 = cards.a1.m.position.clone(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), f = d => { cards.a1.m.position.copy(x0).addScaledVector(Rt, d); cards.a1.m.updateMatrixWorld(true); const M = poseCartao('a1', 300, 560), q = proj(M.x, M.y, M.z); return tlDx172({ x: xA }, { x: q[0] }); };
      const [lo, hi] = bis(f, T === 'trocaLugarLimite' ? TL_MAX + 0.00001 : TL_MAX - 0.0001, 0, 2.5); f(T === 'trocaLugarLimite' ? hi : lo); } }
}
const _pos22 = { dono: [SH[0], SH[1]], a1: [FRENTE1_172[0], FRENTE1_172[1]] };   // (onde estão o senhor e o de um no fim do 22: o TL do teste parte deles)
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
