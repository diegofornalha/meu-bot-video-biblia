// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — [156] os herdados de 154 REMAPEADOS para os planos da 156 pelo MAPA156 (o em('T..') de 154 vale no
//   plano da 156 de mesmo tipo): Paulo escrevendo T17→S01 · Paulo de perto T18→S02 (a pena ao tinteiro) · T22→S05 (a câmera pela esquerda) · T19→S06 (a luz da borda) ·
//   T25→S08 · T26→S14 (a escrivaninha à vista) · a comunidade aberta T15→S11 e fechada T16→S12 (o CORTE com as mesmas pessoas, medido no FIEL: S11 → S12) · as crianças T04→S04 ·
//   o fiel do trio T11→S15 · o moço do par T12→S13 · Lídia T03/T21→S19 · a luz de Deus T23/T24→S21. Os tempos fixos dos casos foram para os mesmos instantes RELATIVOS dos
//   planos da 156 (anotados no testes.sh). (retirados por falta de cena: os da JANELA DE GRADES G1/G2 de 154 — não há cela aqui; as outras regras de 154 viraram as da 156
//   em testeQuebra5: P1, T1, L1, L1b, H1)
const MAPA156 = { T17: 'S01', T18: 'S02', T22: 'S05', T19: 'S06', T25: 'S08', T26: 'S14', T15: 'S11', T16: 'S12', T04: 'S04', T11: 'S15', T12: 'S13', T03: 'S19', T21: 'S19', T23: 'S21', T24: 'S21' };
// (abaixo, o texto de 154:)
// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — [154] os herdados de 147 REMAPEADOS para os planos da 154:
//   Paulo escrevendo T17 (o 01 de 147) · Paulo de perto na cela T25 (o 18) e T26 (o 23) · Paulo na luz T19 (o 05/06 e as luzes do 23) · Paulo sério T22 (o 09) ·
//   a pergunta/acolher de Lídia T03 (o 07) · o CORTE com as MESMAS pessoas T15 (aberto, CAM19) → T16 (fechado, CAM20), medido no FIEL (o 02 → 03 de 147 era fechado → aberto:
//   aqui a referência é a câmera do INÍCIO do T16, CAM20[0]) · a comunidade aberta T15 e fechada T16 · o fiel T11 (o 13) · o moço T12 (o 21) · Lídia T21 (o 20a) ·
//   a luz de Deus no moço T24 (J2: o 13 de Jesus) · as crianças T04.
//   (retirados por falta de cena — as regras continuam na AUDIT: J3 morte encenada, J4/J8 o lava-pés, J5 a luz que se apaga, J6 o insert de joelhos, J7 a elevação,
//   J9/J10 a luz do 19 de Jesus, o servo do 15 — nada disso existe na 154 — e, como em 147, E2 contraplano e L2 leitura)
// (abaixo, o texto de 147/143:)
// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — [147] os herdados de 143 REMAPEADOS para os planos da 147 (Paulo 01/04/05/06/09/18/23 · Filipos 02/03/07 · o corte com as MESMAS pessoas 02 → 03, medido no FIEL); retirados por falta de cena: E2 contraplano (não há contraplano) e L2 leitura (ninguém lê carta); os novos [147] em testeQuebra4.
// (abaixo, o texto de 143:)
// [143] os herdados de 128/133/138 REMAPEADOS para os planos da 143 e os novos [143] em testeQuebra3 (no LIMITE: regra 140)
//   os planos da 143: Paulo na casa 01/02/03/04/05/06/07/08/10/11/12/13/15/16/18/21/22/23 · Filipos (a comunidade em arco) 09/14/17/19/20.
//   O corte com as MESMAS pessoas dos dois lados: 19 → 20 (a comunidade): os testes de corte usam o FIEL nele ([revisão 1] o ancião saiu da roda: a comunidade final é a de 09/14/17 + o fiel e o moço). (o texto abaixo é o de 138)
//   os planos da 138: Paulo na casa 01/03/05/09/12/15/17 · a rua 02/04/11/16 · a estrada dourada 06/07/08/10 · o caminho do amanhecer 13/14 (Jesus).
//   O corte com as MESMAS pessoas dos dois lados: 07 → 08 (o ancião e o moço): os testes de corte usam ele.
//   (retirados por não haver cena: os da BOLSA, da TIGELA, do PÃO, das TÁBUAS e da ROCHA de 133 — k3PaoLimite, paoSemMao, paoDoisDonos, k4Bolsa, k4Tigela, k4Tabuas,
//   k4Rocha, bolsa*, moeda*, tigela*, tabuas*, rochaAtravessa, luzTabuas*, luzFrenteRocha, rochaTintaLimite, contrasteLimite: nenhum desses objetos existe na 138)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(MAPA156[n] || n);   // [156] os planos da 154 → os da 156 (MAPA156)
  const Pp = _pose.paulo, P1 = _pose.fiel, Ps = _pose.paulo;   // [143] os casos de punhos/ombros que eram do homem sozinho (11 de 138) vão para Paulo no 10
  // [143] a câmera do INÍCIO do 20 (Filipos: CAM20[0] de p_pos143, alvo AL20) e o alvo dela
  const AL8 = AL20, CAM8_0 = () => CAM20[0](AL8);   // [154] o corte T15 → T16 (o aberto → o fechado): a câmera do INÍCIO do T16
  const CORTE = ['tingeCorte', 'exprCorte', 'olhosCorte', 'olhoCorte', 'poseSalta', 'poseSalta61', 'poseSaltaBaixa'];
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('T19')) { cards.paulo.m.position.x -= 1.6; cards.paulo.m.updateMatrixWorld(); }
  if (T === 'citado' && em('T17')) _foco = [];
  if (T === 'antebracoX' && em('T25') && Pp) Object.assign(Pp.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('T25') && Pp) Object.assign(Pp.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('T26') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('T22') && Pp && Math.abs(t - 11.60) < 0.05) Pp.blink = true;
  if (T === 'fala' && em('T19')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('T25')) { hemi.intensity *= 1 + 4 * ease(t, 18.95, 19.25); key.intensity *= 1 + 4 * ease(t, 18.95, 19.25); }
  if (T === 'brilhoCorte' && em('T03')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('T26')) camAt([PQ[0], 0.6, PQ[1] + 2.2], [PQ[0], 0.45, PQ[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 12: Paulo sozinho)
  if (T === 'fatia' && em('T25')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.paulo.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.paulo.m.position.x - Rt.x * (hw + 0.05), cards.paulo.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('T25')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); P_teste('fiel', PQ[0] - Rt.x * 0.45, PQ[1] - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('T25')) { cards.paulo.m.material.transparent = true; cards.paulo.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('T26') && t > 34.75) cards.paulo.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 07 → 08 (o ancião e o moço dos dois lados): a câmera do 07 vai para outro ângulo (40°) e outro tamanho: só o que o teste quebra acusa ———
  if (CORTE.includes(T) && em('T15')) camAt(cAng(AL8, 10, 6.6, 22), AL8, 40, false);   // [154] 36° do CAM20 (−26°): longe do JUMP CUT, só o que o caso quebra acusa
  if (T === 'tingeCorte' && em('T16')) cards.fiel.m.material.color.set('#b09070');
  // [143] no tingeCorte o 19 vai para um CLOSE do ancião (com a câmera girada de −40° do CORTE as cabeças do arco se cobrem e a bochecha dele não é medida)
  if (T === 'tingeCorte' && em('T15')) { const A = [FIL.fiel[0], 1.25, FIL.fiel[1]]; camAt(cAng(A, 0, 3.6, 4), A, 40, false); }
  // o JUMP CUT 07 → 08: o 07 com a câmera do INÍCIO do 08 e os casos no LIMITE (14% de tamanho; o mesmo ângulo deslizado; girado 14,9°)
  if (T === 'jumpCut' && em('T15')) camAt(CAM8_0(), AL8, 40, false);
  // [147] a câmera do 03 NO QUADRO que a AUDIT compara (o 02 é desenhado em t e o 03 em t + 1/30: o 03 já começou o seu camMove, então a referência é ela, não a do início)
  const CAM8_em = tt => { const k = sm(clamp((tt - 28.45) / (30.60 - 28.45))), p0 = CAM20[0](AL8), p1 = CAM20[1](AL8); return p0.map((v, i) => lerp(v, p1[i], k)); };
  let camB = CAM8_0;
  const orbita = (ang, k, dd) => { const F = V3(FIL.fiel[0], 0.9, FIL.fiel[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...camB()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL8).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 40, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 40, false); } };
  if (T === 'jumpCut14' && em('T15')) orbita(0, 0.86, 0);
  if (T === 'jumpCutAngulo' && em('T15')) orbita(0, 1, 0.40);
  if (T === 'jumpCutAnguloLimite' && em('T15')) orbita(14.9, 1, 0.40);
  // [v144 · regras 78/130/192/140] o corte 19 → 20 MEDIDO NO FIEL, cada limite da jumpCut no LIMITE EXATO (bissecção na própria medida da snapJC, o lado que falha): a referência é
  //   o fiel com a câmera do INÍCIO do 20 (o mesmo quadro que a AUDIT compara); (a) tamanho logo abaixo de 15% (aproximando, Δ ângulo 0); (b) deslocamento logo abaixo de 10% com
  //   o ângulo girado 20° (≥ 15°: só o 1º ramo pode acusar); (c) deslocamento logo abaixo de 15% com o ângulo girado 14,9° (o ramo "mesmo ângulo")
  if ((T === 'jcFielTamLimite' || T === 'jcFielDeslLimite' || T === 'jcFielAngDeslLimite') && em('T15')) { camB = () => CAM8_em(t + 1 / 30); camAt(camB(), AL8, 40, false); const ref = snapJC().ks.fiel;
    const med = () => { const s = snapJC().ks.fiel; return T === 'jcFielTamLimite' ? Math.abs(s.alt - ref.alt) / Math.max(s.alt, ref.alt) : Math.hypot((s.x - ref.x) / 2, (s.y - ref.y) / 2); };
    const lim = T === 'jcFielTamLimite' ? 0.15 : T === 'jcFielDeslLimite' ? 0.10 : 0.15, poe = p => T === 'jcFielTamLimite' ? orbita(0, 1 - p, 0) : orbita(T === 'jcFielDeslLimite' ? -20 : -14.9, 1, p);   // [147] girado para o lado de DENTRO (o fiel está na borda esquerda do 03: girando para fora ele saía do quadro)
    let lo = 0, hi = T === 'jcFielTamLimite' ? 0.4 : 2.0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; poe(md); if (med() < lim) lo = md; else hi = md; } poe(lo); }
  if (T === 'exprCorte' && em('T16') && P1 && t < 28.65) P1.e = 'alegre';   // [156] o S11 acaba PREOCUPADO ('sad'): o salto é para o sorriso
  if (T === 'olhosCorte' && P1) { if (em('T15')) P1.e = 'serenoSorri'; if (em('T16') && t < 28.65) P1.e = 'alegre'; }
  if (T === 'olhoCorte' && em('T15') && P1) P1.e = 'calmo';
  if (T === 'poseSalta' && P1) { if (em('T15') && t > 28.25) Object.assign(P1.arms, ikRamo(-1, 200, 450, -1)); if (em('T16') && t < 28.65) Object.assign(P1.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('T26') && Pp && t > 34.65) Object.assign(Pp.arms, ikRamo(-1, 292, 486, -1));
  if (T === 'maoBarbaAberto' && em('T25') && Pp) Object.assign(Pp.arms, ikRamo(-1, 290, BARBA_V, -1), ikRamo(1, 310, BARBA_V, 1));
  if (T === 'maoMeio' && em('T26') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('T26')) { brilha('paulo', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'paulo') g.position.x += 1.2; }); }
  if (T === 'seguraLonge' && em('T17')) _segura.forEach(s => s.P.x += 1.5);
  if (T === 'bordaObj' && em('T26')) _borda5.push(['pergaminho', [PERG]]), PERG.position.x -= 1.9;
  // de 108
  if (T === 'sentado' && em('T26') && Pp) Pp.sd = 1;
  if (T === 'ajoelhadoFora' && em('T25') && Pp) { Pp.aj = 0.6; Pp.solas = true; }
  if (T === 'luzFrente' && em('T26')) { const R0 = rostoCartao('paulo'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('T25') && Pp) Pp.e = 'firme';
  if (T === 'figuraLuz' && em('T25') && Pp) Pp.luz = true;
  if (T === 'letra' && em('T17') && Pp) Pp.perg = true;
  if (T === 'arma' && em('T25') && Pp) Pp.lanca = true;
  if (T === 'penaAr' && em('T26')) { PENA.position.y += 0.3; PENA.updateMatrixWorld(true); }
  if (T === 'penaLonge' && em('T17')) { PENA.position.x += 0.4; PENA.updateMatrixWorld(true); }
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && P1) { if (em('T15') && t > 28.25) Object.assign(P1.arms, ikRamo(-1, 200, 540, -1)); if (em('T16') && t < 28.65) Object.assign(P1.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'roloCortado' && em('T26') && visivel(PERG)) bordaX([PERG], 1.02);
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('T26') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('paulo'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('T25') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('T26') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && P1) { if (em('T15') && t > 28.25) Object.assign(P1.arms, ikRamo(-1, 190, 640, -1)); if (em('T16') && t < 28.65) Object.assign(P1.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  if (T === 'lamparina' && em('T25')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] K3, L1, M1, D1, C2, T2 (remapeados), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  if (T === 'k3Pena' && em('T17')) bordaObj(PENA, 0.03);
  if (T === 'k3PenaLimite' && em('T17')) bordaObj(PENA, 0.0499);
  if (T === 'k3PergLimite' && em('T18')) bordaObj(PERG, 0.0499);
  const _luzK = k => Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  const luzLim = k => { const ms = _luzK(k), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzContraste128([k])[k]; if (v == null) break; if (v < LUZ_CONTRASTE - 0.5) lo = md; else hi = md; } poe(lo); };
  if (T === 'luzMenteFraca' && em('T19') && _luzMente) _luzK('paulo').forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('T19') && _luzMente) luzLim('paulo');
  // [v155 · revisão 1] a luz de Deus no moço virou o FEIXE (T23/T24): os casos luz12Limite/luzDentroLimite (a luz da borda) viraram os do contraste do FEIXE e da POÇA
  //   (as checagens herdadas de 108/118/123, que agora valem no T23/T24): o feixe e a poça FRACOS (× 0,15) e no LIMITE (bissecção na própria medida até ficar logo abaixo de 40)
  const feixeLim = (fr, mede, lim) => { const ms = _feixe ? _feixe.ms.filter(m => m.visible) : [], o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    if (fr != null) { poe(fr); return; } let lo = 0, hi = 1; for (let it = 0; it < 24; it++) { const md = (lo + hi) / 2; poe(md); const v = mede(); if (v == null) break; if (v < lim) lo = md; else hi = md; } poe(lo); };
  const pocaLim = (fr) => { const o0 = POCA_H.material.opacity; if (fr != null) { POCA_H.material.opacity = o0 * fr; return; }
    let lo = 0, hi = 1; for (let it = 0; it < 24; it++) { const md = (lo + hi) / 2; POCA_H.material.opacity = o0 * md; const v = pocaContraste(); if (v == null) break; if (v < POCA_CONTRASTE) lo = md; else hi = md; } POCA_H.material.opacity = o0 * lo; };
  if (T === 'feixeFraco' && em('T24') && _feixe) feixeLim(0.15);
  if (T === 'luz12Limite' && em('T24') && _feixe) feixeLim(null, () => feixeContraste().halo, FEIXE_CONTRASTE);
  if (T === 'pocaFraca' && em('T24') && _feixe) pocaLim(0.15);
  if (T === 'luzDentroLimite' && em('T24') && _feixe) pocaLim(null);
  if (T === 'luz04Limite' && em('T19') && _luzMente) luzLim('paulo');   // [143] (Jesus não aparece: a luz do 04, 'engrandecido')
  if (T === 'maoPeito' && em('T25') && Pp) Object.assign(Pp.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('T25') && Pp) Object.assign(Pp.arms, ikRamo(-1, 237, 538, -1));
  // D1: a DÚVIDA do homem (11) com o gesto da OFERTA; ele SORRINDO na dúvida; e o LIMITE: só neutro (ninguém lê dúvida)
  // [143] (retirado: não há gesto de DÚVIDA nesta história — Paulo pergunta "como escolho?" preocupado, quieto, sem a palma)


  // C2: o braço do fiel (04, a palma do "vem" com a mão DIREITA) em "<" e no LIMITE (o cotovelo 40 para dentro do ombro, bissecção no alvo da mão)
  const pf = _pose.lidia;   // [154] o braço de Lídia no T03 (depois que a mão sai do ombro de Timóteo, 5,3 s)
  if (T === 'bracoMenor' && em('T03') && t > 54.5 && pf) Object.assign(pf.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('T03') && t > 54.5 && pf) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];
    let lo = 400, hi = 520; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) lo = md; else hi = md; } Object.assign(pf.arms, ikRamo(1, lo, 525, -1)); }
  // T2: o ARBUSTO posto atrás da cabeça do ancião no 07 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('fiel'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('fiel', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('T16')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('T16')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] B1, B2, B2b, P3, D2, E2 (remapeados), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 15 (Paulo parado), a partir do quadro 1180 (39,33 s) a mão esquerda numa pose PARADA a 8% da largura; e o LIMITE (5,05%)
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('T26') && Pp && Math.round(t * 30) >= 1043) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('paulo', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Pp.arms, { armL: A.armL, bendL: A.bendL }); }
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('T25') && Pp) Object.assign(Pp.arms, armW(0));
  if (T === 'bracosWLimite' && em('T25') && Pp) Object.assign(Pp.arms, armW(30.9 * Math.PI / 180));
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('T22') && Ps && t < 12.1) punW();
  if (T === 'punhosWLimite' && em('T22') && Ps) { const f = Math.round(t * 30); if (f >= 323 && f <= 326) punW(); }
  if (T === 'punhosJuntos' && em('T22') && Ps && t < 12.1) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('T22') && Ps && t < 12.1) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  if (T === 'darOmbros' && em('T22') && Ps && t < 12.1) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('T22') && Ps && t < 12.1) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('T22') && Ps && t < 12.1) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  // E2 CONTRAPLANO (12): Paulo olhando para o MESMO lado do homem; o LIMITE: o lado certo, mas 0,29 (< 0,3); e o homem quase sem virar (−0,29) no fim do 11
  // T1 (herdada) a MÃO NO OMBRO do 07 (TESTE === 'ombro10' em maoOmbro: o alvo 0,26 m abaixo do ombro); e MÃOS DADAS: antes do gesto (16,7–17,3) as mãos do moço e do
  //   ancião juntas entre eles à altura da cintura
  if (T === 'maosDadas' && em('T15') && _pose.moco && P1) { const M = cards.moco.m.position.clone().lerp(cards.fiel.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.moco.m.scale.x;
    const [u1, v1] = noDesenho('moco', M, 0, 0), [u2, v2] = noDesenho('fiel', M, 0, 0); Object.assign(_pose.moco.arms, ikBaixo(-1, u1, v1)); Object.assign(P1.arms, ikBaixo(1, u2, v2));
    for (const k of ['moco', 'fiel']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 o glow CORTADO no chão: 'glowChao' desliga o semChao() (a peça de baixo do contraluz atravessa o chão, como no 1º render da 138) no 14 (Jesus) e no 17 (Paulo) e
  //   precisa acusar; 'glowChaoLimite' baixa a força das peças (bissecção na própria medida) até o degrau ficar em 8,0–8,3 (logo no limite)
  // [143] no 04 e no 21 (os planos ABERTOS da luz atrás de Paulo: nos fechados a escrivaninha esconde o pé do quad e não há degrau visível para medir)
  // [154] (SEM linha no testes.sh: este caso NÃO acusou nem com a câmera aberta — ver o cabeçalho do testes.sh)
  // [154] nenhum plano da 154 com a luz mostra o PÉ de quem a recebe (T19 Paulo e T23/T24 Timóteo são de perto): o caso ABRE a câmera (a 7,5 m, de corpo inteiro com o chão)
  //   antes de pôr a luz antiga, para a borda do quad atravessar o chão À VISTA
  if (['T19', 'T23'].some(em) && (T === 'glowChao' || T === 'glowChaoLimite')) { globalThis.GLOW_NO_CHAO = true;
    const k = em('T19') ? 'paulo' : 'moco', P = cards[k].m.position, A = [P.x, 0.9, P.z]; camAt(cAng(A, 0, 7.5, 8), A, 40, false);   // a luz de Paulo (T19) e a de Deus no moço (T23) POOLS.p.forEach(m => { if (m.userData.luzDe === k) m.visible = false; }); luzAtras(k, 1); contraluzDe(k, 1);
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible && m.userData.luzDe === k), o0 = ms.map(m => m.material.opacity);
      let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, j) => m.material.opacity = o0[j] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); }
    globalThis.GLOW_NO_CHAO = false; }
  // K5 a PRATELEIRA com os jarros de volta (o 01, do alto: um jarro sai pela borda de cima) e o LIMITE: o nicho no 12 com a câmera deslizada até a borda dele passar
  //   0,1% para fora do quadro (bissecção na própria caixa)
  if (T === 'prateleira' && em('T17')) PRATELEIRA.forEach(m => m.visible = true);
  if (T === 'nichoLimite' && em('T25')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone(), mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(NICHO); return c ? c.x0 : 9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) < -1.002) hi = md; else lo = md; } mv(hi); }
  // K5 nos adereços da ESCRIVANINHA no 17: a câmera deslizada para a esquerda (bissecção) até a borda direita do adereço passar 0,2% da borda do quadro; e 'vasoAntes': a
  //   câmera do 17 do 2º rascunho da 138 (o alvo PQ + 0,24, yaw −12 → −10 a 4,6 → 4,4 m), que cortava o vasinho pela direita
  const K5E = { vasoLimite: 'o vaso', tinteiroLimite: 'o tinteiro', pergaminhoLimite: 'o pergaminho' };
  if (K5E[T] && em('T26')) { const ms = PECAS_K5().find(([n]) => n === K5E[T])[1], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone();
    const mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(ms); return c ? c.x1 : -9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > 1.002) lo = md; else hi = md; } mv(lo); }
  if (T === 'vasoAntes' && em('T26')) { const ms = PECAS_K5().find(([n]) => n === 'o vaso')[1], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone();   // [143] o vasinho cortado de verdade (a borda direita dele 5% para fora do quadro)
    const mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(ms); return c ? c.x1 : -9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > 1.05) lo = md; else hi = md; } mv(lo); }

  // ═════════ [138] os casos das regras próprias (auditoria138), cada uma com o caso no LIMITE ═════════
  // [143] (retirados por falta de cena: C1 o céu dourado do pôr do sol e S1 o homem sozinho "à parte" — não há pôr do sol nem homem sozinho; as regras continuam na AUDIT)
  // E1 a criança com outra escala (0,8) e no LIMITE (0,7251: 0,0051 acima da régua)
  if (T === 'criancaEscala' && cards.crianca.m.visible) cards.crianca.m.scale.setScalar(0.8);
  if (T === 'criancaEscalaLimite' && cards.crianca.m.visible) cards.crianca.m.scale.setScalar(0.7251);
  // [143] (retirado por falta de cena: V1 o ancião do pôr do sol; aqui a O1 da 143 confere olhos a meio/fechados em TODOS)
  testeQuebra3(T, t, em);
}
function testeQuebra3(T, t, em) {
  // ═════════ [143] os casos das regras próprias (auditoria143), cada uma com o caso no LIMITE ═════════
  // E1b a 2ª criança com outra escala (0,8) e no LIMITE (0,7251: 0,0051 acima da régua)
  if (T === 'crianca2Escala' && cards.crianca2.m.visible) cards.crianca2.m.scale.setScalar(0.8);
  if (T === 'crianca2EscalaLimite' && cards.crianca2.m.visible) cards.crianca2.m.scale.setScalar(0.7251);
  // T1b a mão do FIEL no ombro do ancião (20: o par do toque) descida no desenho; e o LIMITE: descida
  //   (bissecção na própria medida) até a distância ficar em 3,0–3,1%
  const mOmb = () => { const b = bracoPos(_pose.fiel.arms, 1), Hm = poseCartao('fiel', ...b.mao), a = proj(Hm.x, Hm.y, Hm.z);
    return Math.min(...OMBRO_DES.map(([u, v]) => { const Q = poseCartao(_ombros143[0].outro, u, v), q = proj(Q.x, Q.y, Q.z); return Math.hypot(a[0] - q[0], (a[1] - q[1]) * H / W) / 2; })); };
  if ((T === 'ombroTodos' || T === 'ombroTodosLimite') && em('T16') && _pose.fiel && _ombros143.some(o => o.quem === 'fiel')) { const A0 = { ..._pose.fiel.arms }, b0 = bracoPos(A0, 1).mao;
    const desce = dv => Object.assign(_pose.fiel.arms, A0, ikBaixo(1, b0[0], b0[1] + dv));
    if (T === 'ombroTodos') desce(70); else { let lo = 0, hi = 90; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; desce(md); if (mOmb() > 0.0305) hi = md; else lo = md; } desce(hi); } }
  // A1 a comunidade em FILA no 19 (todos na mesma linha z) e o LIMITE: os adultos do meio trazidos para a frente (bissecção na própria medida) até a flecha ficar logo abaixo de 6%
  const arcoDv = () => { const pe = k => SPx(cards[k].m.position), ad = FIL_KS.map(k => [k, pe(k)]).sort((a, b) => a[1][0] - b[1][0]), [A0, A1] = [ad[0][1], ad[ad.length - 1][1]], reta = x => A0[1] + (A1[1] - A0[1]) * (x - A0[0]) / (A1[0] - A0[0]);
    return Math.min(...ad.slice(1, -1).map(([, q]) => (reta(q[0]) - q[1]) / H)); };
  const zDe = (k, z) => { cards[k].m.position.z = z; cards[k].m.updateMatrixWorld(true); };
  if (T === 'arcoFila' && em('T15')) for (const k of FIL_KS) zDe(k, 0.2);
  // [v144] o intervalo da bissecção ia só até 1,0 m: com a câmera do 19 da revisão 2 (mais alta) a flecha ainda dava 6,4% em 1,0 m e o caso NÃO FALHAVA; até 3,0 m
  if (T === 'arcoLimite' && em('T15')) { let lo = 0, hi = 3.0; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; for (const k of FIL_FOCO) zDe(k, FIL[k][1] + md); if (arcoDv() >= ARCO_MIN) lo = md; else hi = md; } for (const k of FIL_FOCO) zDe(k, FIL[k][1] + hi); }
  // L2 a carta do LEITOR (o moço) FECHADA (o rolo enrolado, as mãos juntas) no 19, a carta TIRADA da mão e o LIMITE: as mãos a 99,5 px (cartaPose com ab 0,690)
  // O1 Paulo de pálpebra a meio ('calmo'), de olho semiaberto ('semi') e de olhos fechados sorrindo ('serenoSorri') no 16 ("decide")
  if (T === 'olhoMeio' && em('T22') && _pose.paulo) _pose.paulo.e = 'calmo';
  if (T === 'olhoMeioSemi' && em('T22') && _pose.paulo) _pose.paulo.e = 'semi';
  if (T === 'olhoFechadoSorri' && em('T22') && _pose.paulo) _pose.paulo.e = 'serenoSorri';
  // H1 a cabeça de Paulo tombada (8) e no LIMITE (−3,0 exato)
  if (T === 'cabecaTombada' && em('T22') && _pose.paulo) _pose.paulo.cabeca = 8;
  if (T === 'cabecaLimite' && em('T22') && _pose.paulo) _pose.paulo.cabeca = -3.0;
  // ═════════ [143 · revisão 1] T1c, B3, W12b, L3 — cada uma com o caso no LIMITE ═════════
  // T1c a mão do toque no ombro em BARRA (o antebraço a 5° da horizontal, subindo) e no LIMITE (24,9°): o braço do primeiro toque do 20 redesenhado com o mesmo braço de cima
  const toque = _ombros143[0], barra = g => { const po = _pose[toque.quem], sd = toque.sd, b = bracoPos(po.arms, sd), a1 = sd > 0 ? po.arms.armR : -po.arms.armL, a2 = sd > 0 ? Math.PI / 2 + g * Math.PI / 180 : -(Math.PI / 2 + g * Math.PI / 180);
    if (sd > 0) po.arms.bendR = a2 - a1; else po.arms.bendL = -(a2 - a1); };
  if ((T === 'ombroBarra' || T === 'ombroBarraLimite') && em('T16') && toque && _pose[toque.quem]) barra(T === 'ombroBarra' ? 5 : 24.9);
  // B3 o braço direito de Paulo DOBRADO NO ALTO no 16 (o cotovelo em v 434, a mão a 129 px do ombro) e no LIMITE (o cotovelo em v 469,5 e a mão a 191 px)
  if (T === 'bracoAlto' && em('T22') && _pose.paulo) Object.assign(_pose.paulo.arms, { armR: 1.75, bendR: 2.0 });
  if (T === 'bracoAltoLimite' && em('T22') && _pose.paulo) { const a1 = Math.acos(14.5 / 120), bend = 2 * Math.acos(191 / 240); Object.assign(_pose.paulo.arms, { armR: a1, bendR: bend }); }
  // W12b a carta do 1º render (as mãos a 160 px em v 486: a ASA que lia braço em T) no 19 e no LIMITE (v 489,5)
  if (T === 'asa' && em('T15') && _pose.moco) Object.assign(_pose.moco.arms, cartaPose((80 - 18) / 46, 486));
  if (T === 'asaLimite' && em('T15') && _pose.moco) Object.assign(_pose.moco.arms, cartaPose((80 - 18) / 46, 489.5));
  // [revisão 2] M1 a mão SOZINHA na barriga: a pose da rodada 2 (a mão esquerda do fiel na cartaPose sem a direita: v 643, o cotovelo 96 px para fora) e o LIMITE da exceção
  //   "as duas mãos na frente": a direita TAMBÉM na frente do corpo, mas 60,5 px mais alta (> 60: não estão juntas, o lado que falha)
  const lado = (v, L) => Object.fromEntries(Object.entries(cartaPose(0, v)).filter(([n]) => n.endsWith(L)));
  if (T === 'maoBarriga' && em('T15') && _pose.fiel) Object.assign(_pose.fiel.arms, lado(643, 'L'));
  if (T === 'maoBarrigaLimite' && em('T15') && _pose.fiel) Object.assign(_pose.fiel.arms, lado(643, 'L'), lado(643 - 60.5, 'R'));
  // [v144 · regra 140] M1 nos outros limites: o COTOVELO a 45 px para fora (≥ 45 acusa: bissecção na altura da mão da cartaPose, u 282, entre v 680 (57 px) e 690 (33 px))
  //   e a altura logo DENTRO do topo da janela (v 490,5). O fundo da janela (v 700) não tem caso: o braço (240 px do ombro em v 455) não chega abaixo de v ~686 com o
  //   cotovelo para fora (medido: em v 690 pedido a mão fica em 685,5 com o cotovelo 33 px para fora, < 45) — nenhuma pose do motor atinge esse limite
  if (T === 'maoBarrigaCotLimite' && em('T15') && _pose.fiel) { const A0 = { ..._pose.fiel.arms }, poe = v => Object.assign(_pose.fiel.arms, A0, lado(v, 'L')), cot = () => { const b = bracoPos(_pose.fiel.arms, -1); return -(b.cot[0] - b.mao[0]); };
    let lo = 680, hi = 690; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; poe(md); if (cot() >= 45) lo = md; else hi = md; } poe(lo); }
  if (T === 'maoBarrigaVTopo' && em('T15') && _pose.fiel) Object.assign(_pose.fiel.arms, lado(490.5, 'L'));
  // L3 a luz do 1º render (luzAtras + contraluzDe atrás dos ombros: a auréola) no 05 no lugar da luz da borda; e o LIMITE: a luz da borda MAIS a de trás dos ombros com a
  //   força escolhida (bissecção na própria medida) até o junto da cabeça passar a borda por ≤ 0,5 de luminância
  if ((T === 'luzAura' || T === 'luzAuraLimite') && em('T19') && _luzMente) { const de = () => POOLS.p.filter(m => m.visible && m.userData.luzDe === 'paulo');
    if (T === 'luzAura') { de().forEach(m => m.visible = false); luzAtras('paulo', 1); contraluzDe('paulo', 1); }
    else { // [revisão 1 · o limite] a luz antiga (atrás dos ombros) inteira e a luz da BORDA esmaecida por f: f = 1 passa (a borda satura), f = 0 é o caso luzAura (falha);
      //   bissecção em f até a borda ficar NO LIMITE logo abaixo do halo (0 < halo − borda ≤ 0,5) — o lado que falha
      const base = de(), o0 = base.map(m => m.material.opacity), poe = f => base.forEach((m, i) => m.material.opacity = o0[i] * f); luzAtras('paulo', 1); contraluzDe('paulo', 1);
      let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; poe(md); const m = luzAura143('paulo'), d = m.halo - m.borda; if (d > 0 && d <= 0.5) { lo = md; break; } if (d > 0.5) lo = md; else hi = md; } poe(lo); } }
  testeQuebra4(T, t, em);
}
// ═════════ [147] os casos das regras próprias (auditoria147), cada uma com o caso no LIMITE EXATO (regra 140) ═════════
function testeQuebra4(T, t, em) {
  // J1 (ninguém ajoelha na 154: o caso PÕE Lídia de joelhos no T21) com a câmera BAIXA (15°); e os LIMITES: a elevação a 34,99° no tronco de Lídia e a altura 1,19 m
  const troncoL = () => { const m = cards.lidia.m; return [m.position.x, m.position.y + 0.7 * m.scale.y, m.position.z]; };
  if (['joelhoBaixo', 'joelhoLimite', 'joelhoDyLimite'].includes(T) && em('T21') && _pose.lidia) { _pose.lidia.aj = 1; _pose.lidia.solas = true; const A = troncoL();
    camAt(T === 'joelhoBaixo' ? cAng(A, 6, 6.0, 15) : T === 'joelhoLimite' ? cAng(A, 6, 6.0, 34.99) : cAng(A, 6, 1.19 / Math.sin(40 * Math.PI / 180), 40), A, 38, false); }
  // A1 (herdada, SEM exceção e acusando desde aj ≥ 0,01): o MOÇO de joelhos SEM as solas no T12; o FIEL de joelhos no T11 e no LIMITE (aj 0,01); um INTRUSO de joelhos
  //   no T12 (o moço) e no LIMITE (0,01)
  if (T === 'joelhoSemSolas' && em('T12') && _pose.moco) { _pose.moco.aj = 1; _pose.moco.solas = false; }
  if ((T === 'servoFielJoelho' || T === 'servoFielJoelhoLimite') && em('T11') && _pose.fiel) _pose.fiel.aj = T === 'servoFielJoelho' ? 1 : 0.01;
  if ((T === 'joelhoIntruso' || T === 'joelhoIntrusoLimite') && em('T12') && _pose.moco) { _pose.moco.aj = T === 'joelhoIntruso' ? 1 : 0.01; _pose.moco.solas = true; }
  // J2 a luz de Deus (no moço, T24) REDONDA (altura = largura) e no LIMITE (1,599); a peça com o centro DENTRO do quadro e no LIMITE (o centro deslizado até |x| = 1,000 exato)
  // [v155 · revisão 1] a luz da BORDA (luzLado) só existe agora no T19 (Paulo ora): no T23/T24 a luz de Deus virou o FEIXE que desce. Os casos da J2 passaram para o T19 (Paulo)
  const pecasJ = () => POOLS.p.filter(m => m.visible && m.userData.luzDe === 'paulo');
  if ((T === 'luzDisco' || T === 'luzDiscoLimite') && em('T19')) pecasJ().forEach(m => { m.userData.raz0 = null; m.scale.y = m.scale.x * (T === 'luzDisco' ? 1 : 1.599); m.updateMatrixWorld(true); });
  if ((T === 'luzNoQuadro' || T === 'luzBordaLimite') && em('T19')) { const m = pecasJ()[0]; if (m) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = m.position.clone(), alvo = T === 'luzNoQuadro' ? 0 : 1.0;
      const mv = dx => { m.position.copy(P0).addScaledVector(Rt, dx); m.updateMatrixWorld(true); return proj(m.position.x, m.position.y, m.position.z)[0]; };
      const s0 = Math.sign(mv(0)); let lo = -12, hi = 12; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (mv(md) < s0 * alvo) lo = md; else hi = md; } mv(s0 > 0 ? lo : hi); if (T === 'luzBordaLimite') { const x = mv(s0 > 0 ? lo : hi); if (Math.abs(x) > 1) mv(s0 > 0 ? hi : lo); } } }
  testeQuebra5(T, t, em);
}
// ═════════ [156] os casos das regras próprias (auditoria156), cada uma com o caso no LIMITE EXATO (regra 140) ═════════
let _pele0_156 = null;   // [156] (a L1b de 154, a PONTA do feixe, e os casos do contraste do FEIXE e da POÇA — feixeFraco, luz12Limite, pocaFraca, luzDentroLimite — saíram: não há
//   feixe nesta história; a luz de Deus do S21 é a da borda, conferida pelos casos herdados da luz da borda no S06 e pela L1)
function testeQuebra5(T, t, em) {
  // (o estado que os casos mexem volta ao original a cada quadro: as peles aqui; a PEDRA e os ídolos no reset do render)
  if (!_pele0_156) _pele0_156 = { pobre: ELENCO.pobre.pele, povo1: ELENCO.povo1.pele }; ELENCO.pobre.pele = _pele0_156.pobre; ELENCO.povo1.pele = _pele0_156.povo1;
  // I1 o ídolo do ancião PRESO na mão depois de "largam" e no LIMITE: solto UM QUADRO depois do prazo (57,68 + 0,3 = 57,98: só o 1º quadro ≥ 57,98, o 58,000, fica com ele na mão)
  const naMao = i => { const [k, sd] = IDL_DONO[i], I = IDOLOS[i], Hm = maoW(k, sd); ancora(I, ...IDL_GRIP, naFrente(Hm, [k]), '#ffffff'); segura('ídolo', k, sd, ptAdereco(I, ...IDL_GRIP), COR_IDOLO); };
  if (T === 'idoloPreso' && em('S21') && t >= 57.98) naMao(1);
  if (T === 'idoloPresoLimite' && em('S21') && t >= 57.98 - 1e-6 && t < 57.98 + 1 / 30) naMao(1);
  // I1 o ídolo do homem de ocre JÁ fora da mão antes de "largam" e no LIMITE (só o último quadro antes de 57,12, o 57,100)
  const tiraMao = i => { const k = IDL_DONO[i][0]; for (let j = _segura.length - 1; j >= 0; j--) if (_segura[j].nome === 'ídolo' && _segura[j].dono === k) _segura.splice(j, 1); };
  if (T === 'idoloCedo' && em('S21') && t < 57.12) tiraMao(0);
  if (T === 'idoloCedoLimite' && em('S21') && t >= 57.10 - 1e-6 && t < 57.12) tiraMao(0);
  // I1 [r1fix2] o ídolo FORA do chão onde caiu (erguido 0,2 m) e no LIMITE (0,0301 m)
  const ergueI = (i, d) => { const A = IDOLOS[i]; A.m.position.y += d; A.m.updateMatrixWorld(true); };
  if (T === 'idoloFora' && em('S21') && t >= 58.4) ergueI(0, 0.2);
  if (T === 'idoloForaLimite' && em('S21') && t >= 58.4) ergueI(0, 0.0301);
  // I2 (fora) [r1fix2] um ÍDOLO no quadro de um plano de JESUS (S26: posto ao lado dele, como o pedestal era) e no LIMITE: empurrado para o lado até a borda dele ficar só 0,1%
  //   [r2fix] posto 0,9 m à DIREITA DA TELA de Jesus (no vetor direito da câmera): com a câmera do S26 refeita (Jesus à esquerda) o −0,9 m no x do mundo caía fora do quadro e o caso não testava nada
  //   DENTRO do quadro (bissecção)
  if ((T === 'idoloNoS26' || T === 'idoloNoS26Limite') && em('S26')) { const A = IDOLOS[0], Rc = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rc.y = 0; Rc.normalize(); poeAdereco(A, V3(JX[0], 0.33, JX[1]).addScaledVector(Rc, 0.9), '#ffffff'); A.m.visible = true; A.m.updateMatrixWorld(true); const P0 = A.m.position.clone();
    if (T === 'idoloNoS26Limite') { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); const c0 = caixaTela([A.m]), sd = c0 && c0.x0 + c0.x1 < 0 ? -1 : 1;
      const mv = d => { A.m.position.copy(P0).addScaledVector(Rt, sd * d); A.m.updateMatrixWorld(true); const c = caixaTela([A.m]); return c ? (sd < 0 ? c.x1 : c.x0) : sd * 9; };
      let lo = 0, hi = 8; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2, e = mv(md); if (sd < 0 ? e > -1 + 0.001 : e < 1 - 0.001) lo = md; else hi = md; } mv(lo); } }
  // I2 (dentro) [r1fix2] o ÍDOLO do homem de ocre cortado na borda no S21 (a câmera deslizada 1,2 m para a direita: os ídolos caídos à esquerda saem pela borda) e no LIMITE
  //   (deslizada até a folga dele ficar em 2,000%: bissecção na própria medida)
  if ((T === 'idoloCortado' || T === 'idoloCortadoLimite') && em('S21')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone();
    const mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela([IDOLOS[0].m]); return c ? folga156(c) : -9; };
    if (T === 'idoloCortado') mv(1.2); else { let lo = 0, hi = 3; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (mv(md) > I2_B) lo = md; else hi = md; } mv(hi); } }
  // I3 (a OBJETO DO VERBO herdada) o ídolo do ancião PEQUENO (escala 0,5) e no LIMITE (a escala até a altura ficar logo abaixo de 10%: bissecção na própria medida)
  if ((T === 'idoloPequeno' || T === 'idoloPequenoLimite') && em('S21')) { const A = IDOLOS[1], alt = altIdolo(1), poe = k => { A.m.scale.setScalar(k); A.m.updateMatrixWorld(true); return alt(); };
    if (T === 'idoloPequeno') poe(0.5); else { let lo = 0.3, hi = 1.5; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (poe(md) < 0.10) lo = md; else hi = md; } poe(lo); } }
  // P1 quem larga os ídolos com a pele ESCURA e no LIMITE: o tom mais claro da pele do homem de ocre (bissecção) com a luminância AINDA abaixo da média (a média inclui ele: o limite é
  //   a luminância dos outros ÷ 12)
  if ((T === 'peleIdolo' || T === 'peleIdoloLimite') && em('S21')) { if (T === 'peleIdolo') ELENCO.pobre.pele = '#5a3a22';
    else { const c0 = [1, 3, 5].map(i => parseInt(_pele0_156.pobre.slice(i, i + 2), 16)), outras = ELENCO_156.filter(k => k !== 'pobre').reduce((s, k) => s + lumHex156(ELENCO[k].pele), 0), lim = outras / (ELENCO_156.length - 1);
      const tom = f => '#' + c0.map(v => Math.min(255, Math.round(v * f)).toString(16).padStart(2, '0')).join(''); let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (lumHex156(tom(md)) < lim) lo = md; else hi = md; } ELENCO.pobre.pele = tom(lo); } }
  // L1 a luz de Deus no S21 (a luz da BORDA no ancião, medida no desenho): APAGADA depois de "deus" (as peças escondidas) e no LIMITE (força 0,0499); ACESA antes de "deus" (0,3)
  //   e no LIMITE (0,05 exata); não plena no fim (0,8) e no LIMITE (0,9989)
  const pecasD = () => POOLS.p.filter(m => m.visible && m.userData.luzDe === 'povo1');
  const forca = f => { pecasD().forEach(m => m.visible = false); luzLado('povo1', f, 1, LUZ_ATR_J); };
  if (!_semBrilho && em('S21') && t >= L1_T1) { if (T === 'deusApagada') pecasD().forEach(m => m.visible = false); if (T === 'deusApagadaLimite') forca(0.0499); }
  if (!_semBrilho && em('S21') && t < L1_T0) { if (T === 'deusCedo') forca(0.3); if (T === 'deusCedoLimite') forca(L1_MIN); }
  if (!_semBrilho && em('S21') && t >= L1_PT) { if (T === 'deusFraca') forca(0.8); if (T === 'deusFracaLimite') forca(0.9989); }
  // H1 o PICO de brilho na CRISTA (o de 154): a câmera do S21 baixada (elevação 3°: o horizonte e o morro no quadro), SEM os feixes e SEM os cartões; uma peça de luz na crista
  //   (95 m à frente, 6 m de altura, 20 × 6 m) forte (opacidade 1) e no LIMITE (bissecção na opacidade até a diferença ficar em [9,99; 10,00]); a referência clara fora da faixa
//   é uma peça de luz no chão, 4 m à frente da câmera (o papel da poça no caso de 154)
  if (!_semBrilho && em('S21') && (T === 'cristaPico' || T === 'cristaLimite')) { const al = [IDX[0] - 0.45, 1.0, IDX[1]]; camAt(cAng(al, -14, 6.6, 3), al, 38, false);
    POOLS.p.forEach(q => { if (q.userData.luzDe === 'povo1') q.visible = false; }); cards.povo1.m.visible = false; cards.pobre.m.visible = false; nuvensDoPlano(); ceu.position.copy(cam.position);
    const fw = cam.getWorldDirection(V3(0, 0, 0)); fw.y = 0; fw.normalize(); const A = cam.position.clone().addScaledVector(fw, H1_DIST), m = glowT('p', A.x, 6, A.z, 20, 1, 6);
    { const B = cam.position.clone().addScaledVector(fw, 4); glowT('p', B.x, 0.05, B.z, 2.0, 0.4, 2.0); }   // [156] a REFERÊNCIA clara fora da faixa (a poça de 154 não existe aqui: sem ela o quadro já falhava antes da peça na crista e o caso não tinha limite)
    if (T === 'cristaLimite' && m) { let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const r = picoCrista156(); if (!r) break; if (r.dif > H1_D) lo = md; else hi = md; } m.material.opacity = hi; } }
  // I4 [r1fix2 · bloqueante 1] (a) o ídolo do ancião levado para o lado da LUZ (à direita do contorno do homem de ocre) e no LIMITE (a borda direita dele EXATAMENTE no contorno:
  //   bissecção até x1 − xe ∈ [0; 1e-6]); (b) o homem de ocre SEM se virar (look 0) e no LIMITE (0,2999); (c) o ídolo do ancião junto da palma do homem de ocre e no LIMITE
  //   (afastado na tela até a distância ficar logo abaixo de 5%: bissecção na própria medida)
  const xeI4 = k => { const e = poseCartao(k, I4_U, 700); return proj(e.x, e.y, e.z)[0]; };
  if ((T === 'idolosLuz' || T === 'idolosLuzLimite') && em('S21') && t >= I4_T - 1e-6) { const A = IDOLOS[1], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = A.m.position.clone(), xe = xeI4('pobre');
    const mv = d => { A.m.position.copy(P0).addScaledVector(Rt, d); A.m.updateMatrixWorld(true); return caixaTela([A.m]).x1 - xe; };
    if (T === 'idolosLuz') mv(2.0); else { let lo = 0, hi = 4; for (let i = 0; i < 80; i++) { const md = (lo + hi) / 2; if (mv(md) < 0) lo = md; else hi = md; } mv(hi); } }
  if ((T === 'naoVira' || T === 'naoViraLimite') && em('S21') && t >= I4_T - 1e-6 && _pose.pobre) _pose.pobre.look = T === 'naoVira' ? 0 : I4_LOOK - 0.0001;
  if ((T === 'maoIdolos' || T === 'maoIdolosLimite') && em('S21') && t >= I4_TP - 1e-6 && t < I4_T) { const A = IDOLOS[1]; ancora(A, ...IDL_GRIP, naFrente(maoW('pobre', 1), ['pobre']), '#ffffff');
    if (T === 'maoIdolosLimite') { const Rt = V3(0, 1, 0).applyQuaternion(cam.quaternion), P0 = A.m.position.clone(), Hm = maoW('pobre', 1), q = proj(Hm.x, Hm.y, Hm.z), hx = (q[0] + 1) / 2 * W, hy = (1 - q[1]) / 2 * H;
      const dist = () => { const c = caixaTela([A.m]), x0 = (c.x0 + 1) / 2 * W, x1 = (c.x1 + 1) / 2 * W, y0 = (1 - c.y1) / 2 * H, y1 = (1 - c.y0) / 2 * H; return Math.hypot(Math.max(x0 - hx, 0, hx - x1), Math.max(y0 - hy, 0, hy - y1)) / W; };
      const mv = d => { A.m.position.copy(P0).addScaledVector(Rt, d); A.m.updateMatrixWorld(true); return dist(); };
      let lo = 0, hi = 3; for (let i = 0; i < 80; i++) { const md = (lo + hi) / 2; if (mv(md) < I4_M - 1e-5) lo = md; else hi = md; } mv(lo); } }   // (4,999%: o 1º valor de 3 casas abaixo de 5%)
  // H1 [r1fix2 · bloqueante 2] no S26: a luz de Jesus de ANTES (a luzLado de 147, alta: o pico no canto de cima, na crista — o quadro reprovado na r1b); no S26 e no S27, uma
  //   peça de luz NA FAIXA da crista (12 × 3 m, opacidade 1, 30 m à frente no raio da câmera para o meio da faixa visível) no quadro de verdade e no LIMITE (bissecção na opacidade até a diferença ficar em
  //   [9,99; 10,00]: a referência é o próprio pico da luz de Jesus, nenhuma peça artificial)
  if (!_semBrilho && T === 'jesusSol' && em('S26')) { POOLS.p.forEach(q => { if (q.userData.luzDe === 'jesus') q.visible = false; }); luzLado('jesus', _jesusLuz156, LUZ_LADO, LUZ_ATR_J); glowSemChao(); }
  if (!_semBrilho && (em('S26') || em('S27')) && ['cristaPico26', 'cristaLimite26', 'cristaPico27', 'cristaLimite27'].includes(T) && T.endsWith(_cena.slice(1, 3))) {
    nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);   // (o estado do quadro FINAL antes de medir)
    const fw = cam.getWorldDirection(V3(0, 0, 0)); fw.y = 0; fw.normalize(); const A = cam.position.clone().addScaledVector(fw, H1_DIST), fx = faixaCrista156();
    // a peça no MEIO da parte da faixa que está DENTRO do quadro (no S27 a câmera alta só mostra a beirada de baixo da faixa)
    //   (no S27 o que a faixa mostra é o CHÃO longe, abaixo da crista: a peça vai no raio da câmera para o meio da faixa visível, 30 m à frente, acima do chão)
    const yAlvo = (Math.max(fx[0], -1) + Math.min(fx[1], 1)) / 2, dr = V3(0, yAlvo, 0.5).unproject(cam).sub(cam.position).normalize(), A2 = cam.position.clone().addScaledVector(dr, 30);
    const m = glowT('p', A2.x, A2.y, A2.z, 12, 1, 3);
    if (T.startsWith('cristaLimite') && m) { let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const r = picoCrista156(); if (!r) break; if (r.dif > H1_D) lo = md; else hi = md; } m.material.opacity = hi; } }
  // J2V [r2 · bloqueante 1] a forma VISÍVEL da luz de Jesus: (a) o quadro REPROVADO na r2 (a câmera da r2, com Jesus no meio, e a luzOmbroR2_156) — redonda na tela; (b) a luz
  //   atual com as peças ACHATADAS (scale.y × s) e no LIMITE: bissecção em s até a menor razão visível ficar logo abaixo de 1,6 (1,5999)
  const fixa = () => { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position); };
  if (!_semBrilho && T === 'j2vRedonda' && em('S26')) { const a = [JX[0], 1.0, JX[1]]; camMove(t, 66.40, 68.35, cAng(a, -10, 6.2, 16), cAng(a, -8, 6.0, 14), a, a, 36);
    POOLS.p.forEach(q => { if (q.userData.luzDe === 'jesus') q.visible = false; }); luzOmbroR2_156('jesus', _jesusLuz156, LUZ_LADO, LUZ_ATR_J); glowSemChao(); }
  if (!_semBrilho && T === 'j2vLimite' && em('S26') && t >= 67.9) { fixa(); const ps = POOLS.p.filter(q => q.visible && q.userData.luzDe === 'jesus'), y0 = ps.map(q => q.scale.y);
    const raz = f => { ps.forEach((q, i) => { q.scale.y = y0[i] * f; q.updateMatrixWorld(true); }); return Math.min(...formaLuz156(LUZ_LADO).map(r => r.raz)); };   // (as peças ACHATADAS: a razão cai contínua)
    let lo = 0.3, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (raz(md) >= J2_RAZ - 5e-5) hi = md; else lo = md; } raz(lo); }   // (1,5999: o 1º valor de 4 casas abaixo de 1,6)
  // T1 Jesus SEM a mão no ombro do fiel no S27 e no LIMITE: no S19 a mão de Lídia chega UM QUADRO depois do prazo ("acolheram" acaba em 54,68 + 0,3: o 1º quadro ≥ 54,98 é o 55,000)
  if (T === 'toqueFalta' && em('S27')) _ombros143 = _ombros143.filter(o => o.quem !== 'jesus');
  if (T === 'toqueLimite' && em('S19') && t >= 54.98 - 1e-6 && t < 54.98 + 1 / 30) _ombros143 = _ombros143.filter(o => o.quem !== 'lidia');
  // R1 a luz de Jesus ACESA antes de "deus" (a luz da borda com força 0,5) e no LIMITE (0,05); FRACA depois de "ressuscita" (as peças × 0,5) e no LIMITE (× 0,9989); o rosto
  //   BAIXO depois de "ressuscita" (ergue 0, queixo 0,22) e no LIMITE (ergue 0,1999)
  if (!_semBrilho && em('S26')) { const pecasJ = () => POOLS.p.filter(m => m.visible && m.userData.luzDe === 'jesus');
    if (t < R1_T0 && (T === 'jesusCedo' || T === 'jesusCedoLimite')) luzOmbro156('jesus', T === 'jesusCedo' ? 0.5 : L1_MIN, LUZ_LADO, LUZ_ATR_J);
    if (t >= R1_T1 - 1e-6 && (T === 'jesusFraca' || T === 'jesusFracaLimite')) pecasJ().forEach(m => m.material.opacity *= T === 'jesusFraca' ? 0.5 : 0.9989);
    if (t >= R1_T1 - 1e-6 && _pose.jesus) { if (T === 'jesusBaixo') { _pose.jesus.ergue = 0; _pose.jesus.queixo = 0.22; } if (T === 'jesusBaixoLimite') _pose.jesus.ergue = 0.1999; } }
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
