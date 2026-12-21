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
  const em = n => _cena.startsWith(n);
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
  if (T === 'piscaChave' && em('T22') && Pp && Math.abs(t - 48.55) < 0.05) Pp.blink = true;
  if (T === 'fala' && em('T19')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('T25')) { hemi.intensity *= 1 + 4 * ease(t, 54.7, 55.0); key.intensity *= 1 + 4 * ease(t, 54.7, 55.0); }
  if (T === 'brilhoCorte' && em('T03')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('T26')) camAt([PQ[0], 0.6, PQ[1] + 2.2], [PQ[0], 0.45, PQ[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 12: Paulo sozinho)
  if (T === 'fatia' && em('T25')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.paulo.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.paulo.m.position.x - Rt.x * (hw + 0.05), cards.paulo.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('T25')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); P_teste('fiel', PQ[0] - Rt.x * 0.45, PQ[1] - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('T25')) { cards.paulo.m.material.transparent = true; cards.paulo.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('T26') && t > 57.5) cards.paulo.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 07 → 08 (o ancião e o moço dos dois lados): a câmera do 07 vai para outro ângulo (40°) e outro tamanho: só o que o teste quebra acusa ———
  if (CORTE.includes(T) && em('T15')) camAt(cAng(AL8, 10, 6.6, 22), AL8, 40, false);   // [154] 36° do CAM20 (−26°): longe do JUMP CUT, só o que o caso quebra acusa
  if (T === 'tingeCorte' && em('T16')) cards.fiel.m.material.color.set('#b09070');
  // [143] no tingeCorte o 19 vai para um CLOSE do ancião (com a câmera girada de −40° do CORTE as cabeças do arco se cobrem e a bochecha dele não é medida)
  if (T === 'tingeCorte' && em('T15')) { const A = [FIL.fiel[0], 1.25, FIL.fiel[1]]; camAt(cAng(A, 0, 3.6, 4), A, 40, false); }
  // o JUMP CUT 07 → 08: o 07 com a câmera do INÍCIO do 08 e os casos no LIMITE (14% de tamanho; o mesmo ângulo deslizado; girado 14,9°)
  if (T === 'jumpCut' && em('T15')) camAt(CAM8_0(), AL8, 40, false);
  // [147] a câmera do 03 NO QUADRO que a AUDIT compara (o 02 é desenhado em t e o 03 em t + 1/30: o 03 já começou o seu camMove, então a referência é ela, não a do início)
  const CAM8_em = tt => { const k = sm(clamp((tt - 31.39) / (34.05 - 31.39))), p0 = CAM20[0](AL8), p1 = CAM20[1](AL8); return p0.map((v, i) => lerp(v, p1[i], k)); };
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
  if (T === 'exprCorte' && em('T16') && P1 && t < 31.6) P1.e = 'sad';
  if (T === 'olhosCorte' && P1) { if (em('T15')) P1.e = 'serenoSorri'; if (em('T16') && t < 31.6) P1.e = 'alegre'; }
  if (T === 'olhoCorte' && em('T15') && P1) P1.e = 'calmo';
  if (T === 'poseSalta' && P1) { if (em('T15') && t > 31.2) Object.assign(P1.arms, ikRamo(-1, 200, 450, -1)); if (em('T16') && t < 31.6) Object.assign(P1.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('T26') && Pp && t > 57.4) Object.assign(Pp.arms, ikRamo(-1, 292, 486, -1));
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
  if (T === 'poseSalta61' && P1) { if (em('T15') && t > 31.2) Object.assign(P1.arms, ikRamo(-1, 200, 540, -1)); if (em('T16') && t < 31.6) Object.assign(P1.arms, ikRamo(-1, 200, 601, -1)); }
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
  if (T === 'poseSaltaBaixa' && P1) { if (em('T15') && t > 31.2) Object.assign(P1.arms, ikRamo(-1, 190, 640, -1)); if (em('T16') && t < 31.6) Object.assign(P1.arms, ikRamo(-1, 190 + 82, 640, -1)); }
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
  if (T === 'bracoMenor' && em('T03') && t > 5.0 && pf) Object.assign(pf.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('T03') && t > 5.0 && pf) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];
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
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('T26') && Pp && Math.round(t * 30) >= 1725) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('paulo', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Pp.arms, { armL: A.armL, bendL: A.bendL }); }
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('T25') && Pp) Object.assign(Pp.arms, armW(0));
  if (T === 'bracosWLimite' && em('T25') && Pp) Object.assign(Pp.arms, armW(30.9 * Math.PI / 180));
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('T22') && Ps && t < 49.5) punW();
  if (T === 'punhosWLimite' && em('T22') && Ps) { const f = Math.round(t * 30); if (f >= 1428 && f <= 1431) punW(); }
  if (T === 'punhosJuntos' && em('T22') && Ps && t < 49.5) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('T22') && Ps && t < 49.5) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  if (T === 'darOmbros' && em('T22') && Ps && t < 49.5) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('T22') && Ps && t < 49.5) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('T22') && Ps && t < 49.5) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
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
// ═════════ [154] os casos das regras próprias (auditoria154), cada uma com o caso no LIMITE EXATO (regra 140) ═════════
let _g0_154 = null, _pele0_154 = null;
function testeQuebra5(T, t, em) {
  // (o estado que os casos mexem volta ao original a cada quadro: a pele do pobre aqui; a GRADE no reset do render)
  _g0_154 = { p: GRADE.position.clone(), s: GRADE.scale.clone() };   // (a GRADE volta à posição e à escala de base a cada quadro no reset do render)
  if (!_pele0_154) _pele0_154 = ELENCO.pobre.pele; ELENCO.pobre.pele = _pele0_154;
  // G1 a GRADE fora do quadro no T17 (deslizada 3 m para a esquerda) e no LIMITE: deslizada (bissecção na própria medida) até a folga da borda ficar em (1,99%; 2,00%];
  //   a GRADE ACHATADA (escala vertical 0,2) e no LIMITE: a altura em [3,99%; 4,00%)
  const folgaG = () => { const c = caixaTela([GRADE]); return c ? Math.min(c.x0 + 1, 1 - c.x1, c.y0 + 1, 1 - c.y1) / 2 : -9; }, altG = () => { const c = caixaTela([GRADE]); return c ? (c.y1 - c.y0) / 2 : 0; };
  if (['gradeFora', 'gradeLimite', 'gradeBaixa', 'gradeBaixaLimite'].includes(T) && em('T17') && _grade154) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = _g0_154.p.clone();
    const mv = dx => { GRADE.position.copy(P0).addScaledVector(Rt, dx); GRADE.updateMatrixWorld(true); return folgaG(); };
    if (T === 'gradeFora') mv(-3);
    if (T === 'gradeLimite') { const sd = (caixaTela([GRADE]).x0 + caixaTela([GRADE]).x1) < 0 ? -1 : 1; let lo = 0, hi = 3; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (mv(sd * md) > G1_B) lo = md; else hi = md; } mv(sd * hi); mv(sd * hi); }
    const sy = k => { GRADE.scale.set(_g0_154.s.x, _g0_154.s.y * k, _g0_154.s.z); GRADE.updateMatrixWorld(true); return altG(); };
    if (T === 'gradeBaixa') sy(0.2);
    if (T === 'gradeBaixaLimite') { let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (sy(md) < G1_H) lo = md; else hi = md; } sy(lo); } }
  // [v155] G2 (a regra 68 para a janela de grades em TODO plano da cela): no T26 a janela EMPURRADA (no eixo da direita da câmera) até o centro dela cair na borda esquerda
  //   (meia janela: o defeito do T22 antigo) e no LIMITE: a janela inteira, com a folga na borda em (1,999…%; 2,000%] — PRECISA acusar "GRADE FATIADA"
  if (['gradeFatiada', 'gradeFatiadaLimite'].includes(T) && em('T26') && _grade154) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = _g0_154.p.clone();
    const mv = dx => { GRADE.position.copy(P0).addScaledVector(Rt, dx); GRADE.updateMatrixWorld(true); return folgaG(); };
    const meio = () => { const c = caixaTela([GRADE]); return c ? (c.x0 + c.x1) / 2 : 9; };
    if (T === 'gradeFatiada') { let lo = -6, hi = 0; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; mv(md); if (meio() < -1) lo = md; else hi = md; } mv(hi); }
    if (T === 'gradeFatiadaLimite') { const sd = meio() < 0 ? -1 : 1; let lo = 0, hi = 3; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (mv(sd * md) > G1_B) lo = md; else hi = md; } mv(sd * hi); } }
  // P1 quem abandona (o pobre) com a pele ESCURA no T27 e no LIMITE: a cor mais clara (bissecção no tom da própria pele dele) com a luminância AINDA abaixo da média
  //   (a média inclui o próprio pobre: o limite é a luminância das outras ÷ 11)
  if ((T === 'peleMau' || T === 'peleMauLimite') && em('T27')) { if (T === 'peleMau') ELENCO.pobre.pele = '#5a3a22';
    else { const c0 = [1, 3, 5].map(i => parseInt(_pele0_154.slice(i, i + 2), 16)), outras = ELENCO_154.filter(k => k !== 'pobre').reduce((s, k) => s + lumHex154(ELENCO[k].pele), 0), lim = outras / (ELENCO_154.length - 1);
      const tom = f => '#' + c0.map(v => Math.round(v * f).toString(16).padStart(2, '0')).join(''); let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (lumHex154(tom(md)) < lim) lo = md; else hi = md; } ELENCO.pobre.pele = tom(lo); } }
  // T1 Onesíforo SEM a mão no ombro de Paulo no T30 (a mão não chega) e no LIMITE: no T03 a mão de Lídia chega UM QUADRO depois do prazo ("mãe" acaba em 4,32 + 0,3 s:
  //   o 1º quadro ≥ 4,62 é o 4,6333 — só ele fica sem a mão)
  if (T === 'toqueFalta' && em('T30')) _ombros143 = _ombros143.filter(o => o.quem !== 'onesi');
  if (T === 'toqueLimite' && em('T03') && t >= 4.62 - 1e-6 && t < 4.62 + 1 / 30) _ombros143 = _ombros143.filter(o => o.quem !== 'lidia');
  // L1 a luz de Deus: APAGADA depois de "Deus" (T23) e no LIMITE (força 0,0499); ACESA antes de "Deus" (0,3) e no LIMITE (0,05 exata); não plena no T24 (0,8) e no LIMITE (0,9989)
  // [v155] a força = o quanto o FEIXE desceu (kd): o feixe REPOSTO com kd = f (as mesmas peças de feixeLargo154)
  const pecasM = () => (_feixe && _feixe.k === 'moco' ? _feixe.ms : []).filter(m => m.visible);
  const forca = f => { pecasM().forEach(m => m.visible = false); _feixe = null; feixeLargo154('moco', F154.o, f, F154.larg, F154.atr); };
  if (!_semBrilho && em('T23') && t >= L1_T1) { if (T === 'deusApagada') { pecasM().forEach(m => m.visible = false); _feixe = null; } if (T === 'deusApagadaLimite') forca(0.0499); }
  // L1b a PONTA do feixe à vista desde o fim de "Deus": o feixe parado lá no alto (kd 0,01) e no LIMITE (a ponta na borda de cima, por FORA: bissecção no kd até y ∈ [1; 1,0001])
  if (!_semBrilho && em('T23') && t >= L1_T1 && (T === 'deusFora' || T === 'deusForaLimite')) { if (T === 'deusFora') forca(0.01);
    else { let lo = 0, hi = 1; const g0 = _gi.p; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; _gi.p = g0; forca(md); const q = proj(_feixe.P.x, _feixe.ponta, _feixe.P.z); if (q[1] >= 1) lo = md; else hi = md; } _gi.p = g0; forca(lo); } }   // (_gi.p de volta a cada passo: sem isso o POOL de peças acabava no meio da bissecção e o feixe sumia)
  // H1 o PICO de brilho na CRISTA [v155 · r2: no limite EXATO de luminância, regra 140]: a câmera do T24 baixada (elevação 3°: o horizonte e o morro no quadro), SEM o feixe e
  //   SEM o cartão de Timóteo (os dois cruzavam a faixa e já eram o pico dela) — a faixa fica com o céu/morro (lum 125,6) e o mais claro fora dela é a poça (178,2): diferença
  //   52,6, passa. Uma peça de luz na crista (95 m à frente, 6 m de altura, 20 × 6 m: inteira dentro da faixa) sobe o pico da faixa de forma contínua: forte (opacidade 1:
  //   diferença −64, falha) e no LIMITE (bissecção na opacidade até a diferença ficar em [9,99; 10,00]: exatamente ≤ 10, falha)
  if (!_semBrilho && em('T24') && (T === 'cristaPico' || T === 'cristaLimite')) { const al = [JX[0] + 0.35, 1.0, JX[1]]; camAt(cAng(al, -18, 6.6, 3), al, 38, false);
    if (_feixe) _feixe.ms.forEach(q => q.visible = false); cards.moco.m.visible = false; nuvensDoPlano(); ceu.position.copy(cam.position);   // (o céu e as nuvens como o render vai pôr depois do teste: sem isso a bissecção media outro céu)
    const fw = cam.getWorldDirection(V3(0, 0, 0)); fw.y = 0; fw.normalize(); const A = cam.position.clone().addScaledVector(fw, H1_DIST), m = glowT('p', A.x, 6, A.z, 20, 1, 6);
    if (T === 'cristaLimite' && m) { let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const r = picoCrista154(); if (!r) break; if (r.dif > H1_D) lo = md; else hi = md; } m.material.opacity = hi; } }
  if (!_semBrilho && em('T23') && t < L1_T0) { if (T === 'deusCedo') forca(0.3); if (T === 'deusCedoLimite') forca(L1_MIN); }
  if (!_semBrilho && em('T24')) { if (T === 'deusFraca') forca(0.8); if (T === 'deusFracaLimite') forca(0.9989); }
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
