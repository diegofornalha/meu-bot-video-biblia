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
  const AL8 = AL19, CAM8_0 = () => CAM19[0](AL8);   // [147] o corte 02 → 03 (o fechado → o aberto): a câmera do INÍCIO do 03
  const CORTE = ['tingeCorte', 'exprCorte', 'olhosCorte', 'olhoCorte', 'poseSalta', 'poseSalta61', 'poseSaltaBaixa'];
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('06')) { cards.paulo.m.position.x -= 1.6; cards.paulo.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('18') && Pp) Object.assign(Pp.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('18') && Pp) Object.assign(Pp.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('23') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('09') && Pp && Math.abs(t - 20.35) < 0.05) Pp.blink = true;
  if (T === 'fala' && em('06')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('18')) { hemi.intensity *= 1 + 4 * ease(t, 43.0, 43.3); key.intensity *= 1 + 4 * ease(t, 43.0, 43.3); }
  if (T === 'brilhoCorte' && em('07')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('23')) camAt([PQ[0], 0.6, PQ[1] + 2.2], [PQ[0], 0.45, PQ[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 12: Paulo sozinho)
  if (T === 'fatia' && em('18')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.paulo.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.paulo.m.position.x - Rt.x * (hw + 0.05), cards.paulo.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('18')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); P_teste('fiel', PQ[0] - Rt.x * 0.45, PQ[1] - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('18')) { cards.paulo.m.material.transparent = true; cards.paulo.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('23') && t > 53.8) cards.paulo.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 07 → 08 (o ancião e o moço dos dois lados): a câmera do 07 vai para outro ângulo (40°) e outro tamanho: só o que o teste quebra acusa ———
  if (CORTE.includes(T) && em('02')) camAt(cAng(AL8, -40, 6.6, 22), AL8, 40, false);
  if (T === 'tingeCorte' && em('03')) cards.fiel.m.material.color.set('#b09070');
  // [143] no tingeCorte o 19 vai para um CLOSE do ancião (com a câmera girada de −40° do CORTE as cabeças do arco se cobrem e a bochecha dele não é medida)
  if (T === 'tingeCorte' && em('02')) { const A = [FIL.fiel[0], 1.25, FIL.fiel[1]]; camAt(cAng(A, 0, 3.6, 4), A, 40, false); }
  // o JUMP CUT 07 → 08: o 07 com a câmera do INÍCIO do 08 e os casos no LIMITE (14% de tamanho; o mesmo ângulo deslizado; girado 14,9°)
  if (T === 'jumpCut' && em('02')) camAt(CAM8_0(), AL8, 40, false);
  // [147] a câmera do 03 NO QUADRO que a AUDIT compara (o 02 é desenhado em t e o 03 em t + 1/30: o 03 já começou o seu camMove, então a referência é ela, não a do início)
  const CAM8_em = tt => { const k = sm(clamp((tt - 4.60) / (6.98 - 4.60))), p0 = CAM19[0](AL8), p1 = CAM19[1](AL8); return p0.map((v, i) => lerp(v, p1[i], k)); };
  let camB = CAM8_0;
  const orbita = (ang, k, dd) => { const F = V3(FIL.fiel[0], 0.9, FIL.fiel[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...camB()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL8).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 40, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 40, false); } };
  if (T === 'jumpCut14' && em('02')) orbita(0, 0.86, 0);
  if (T === 'jumpCutAngulo' && em('02')) orbita(0, 1, 0.40);
  if (T === 'jumpCutAnguloLimite' && em('02')) orbita(14.9, 1, 0.40);
  // [v144 · regras 78/130/192/140] o corte 19 → 20 MEDIDO NO FIEL, cada limite da jumpCut no LIMITE EXATO (bissecção na própria medida da snapJC, o lado que falha): a referência é
  //   o fiel com a câmera do INÍCIO do 20 (o mesmo quadro que a AUDIT compara); (a) tamanho logo abaixo de 15% (aproximando, Δ ângulo 0); (b) deslocamento logo abaixo de 10% com
  //   o ângulo girado 20° (≥ 15°: só o 1º ramo pode acusar); (c) deslocamento logo abaixo de 15% com o ângulo girado 14,9° (o ramo "mesmo ângulo")
  if ((T === 'jcFielTamLimite' || T === 'jcFielDeslLimite' || T === 'jcFielAngDeslLimite') && em('02')) { camB = () => CAM8_em(t + 1 / 30); camAt(camB(), AL8, 40, false); const ref = snapJC().ks.fiel;
    const med = () => { const s = snapJC().ks.fiel; return T === 'jcFielTamLimite' ? Math.abs(s.alt - ref.alt) / Math.max(s.alt, ref.alt) : Math.hypot((s.x - ref.x) / 2, (s.y - ref.y) / 2); };
    const lim = T === 'jcFielTamLimite' ? 0.15 : T === 'jcFielDeslLimite' ? 0.10 : 0.15, poe = p => T === 'jcFielTamLimite' ? orbita(0, 1 - p, 0) : orbita(T === 'jcFielDeslLimite' ? -20 : -14.9, 1, p);   // [147] girado para o lado de DENTRO (o fiel está na borda esquerda do 03: girando para fora ele saía do quadro)
    let lo = 0, hi = T === 'jcFielTamLimite' ? 0.4 : 2.0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; poe(md); if (med() < lim) lo = md; else hi = md; } poe(lo); }
  if (T === 'exprCorte' && em('03') && P1 && t < 4.8) P1.e = 'sad';
  if (T === 'olhosCorte' && P1) { if (em('02')) P1.e = 'serenoSorri'; if (em('03') && t < 4.8) P1.e = 'alegre'; }
  if (T === 'olhoCorte' && em('02') && P1) P1.e = 'calmo';
  if (T === 'poseSalta' && P1) { if (em('02') && t > 4.3) Object.assign(P1.arms, ikRamo(-1, 200, 450, -1)); if (em('03') && t < 4.8) Object.assign(P1.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('23') && Pp && t > 53.7) Object.assign(Pp.arms, ikRamo(-1, 292, 486, -1));
  if (T === 'maoBarbaAberto' && em('18') && Pp) Object.assign(Pp.arms, ikRamo(-1, 290, BARBA_V, -1), ikRamo(1, 310, BARBA_V, 1));
  if (T === 'maoMeio' && em('23') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('23')) { brilha('paulo', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'paulo') g.position.x += 1.2; }); }
  if (T === 'seguraLonge' && em('01')) _segura.forEach(s => s.P.x += 1.5);
  if (T === 'bordaObj' && em('23')) _borda5.push(['pergaminho', [PERG]]), PERG.position.x -= 1.9;
  // de 108
  if (T === 'sentado' && em('23') && Pp) Pp.sd = 1;
  if (T === 'ajoelhadoFora' && em('18') && Pp) { Pp.aj = 0.6; Pp.solas = true; }
  if (T === 'luzFrente' && em('23')) { const R0 = rostoCartao('paulo'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('18') && Pp) Pp.e = 'firme';
  if (T === 'figuraLuz' && em('18') && Pp) Pp.luz = true;
  if (T === 'letra' && em('01') && Pp) Pp.perg = true;
  if (T === 'arma' && em('18') && Pp) Pp.lanca = true;
  if (T === 'penaAr' && em('23')) { PENA.position.y += 0.3; PENA.updateMatrixWorld(true); }
  if (T === 'penaLonge' && em('01')) { PENA.position.x += 0.4; PENA.updateMatrixWorld(true); }
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && P1) { if (em('02') && t > 4.3) Object.assign(P1.arms, ikRamo(-1, 200, 540, -1)); if (em('03') && t < 4.8) Object.assign(P1.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'roloCortado' && em('23') && visivel(PERG)) bordaX([PERG], 1.02);
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('23') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('paulo'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('18') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('23') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && P1) { if (em('02') && t > 4.3) Object.assign(P1.arms, ikRamo(-1, 190, 640, -1)); if (em('03') && t < 4.8) Object.assign(P1.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  if (T === 'lamparina' && em('18')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] K3, L1, M1, D1, C2, T2 (remapeados), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  if (T === 'k3Pena' && em('01')) bordaObj(PENA, 0.03);
  if (T === 'k3PenaLimite' && em('01')) bordaObj(PENA, 0.0499);
  if (T === 'k3PergLimite' && em('04')) bordaObj(PERG, 0.0499);
  const _luzK = k => Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  const luzLim = k => { const ms = _luzK(k), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzContraste128([k])[k]; if (v == null) break; if (v < LUZ_CONTRASTE - 0.5) lo = md; else hi = md; } poe(lo); };
  if (T === 'luzMenteFraca' && em('06') && _luzMente) _luzK('paulo').forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('06') && _luzMente) luzLim('paulo');
  if (T === 'luz12Limite' && em('23') && _luzMente) luzLim('paulo');   // [143] (a luz atrás da criança de 138 não existe aqui: a do 12, 'partir')
  if (T === 'luzDentroLimite' && em('23') && _luzMente) luzLim('paulo');
  if (T === 'luz04Limite' && em('05') && _luzMente) luzLim('paulo');   // [143] (Jesus não aparece: a luz do 04, 'engrandecido')
  if (T === 'maoPeito' && em('18') && Pp) Object.assign(Pp.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('18') && Pp) Object.assign(Pp.arms, ikRamo(-1, 237, 538, -1));
  // D1: a DÚVIDA do homem (11) com o gesto da OFERTA; ele SORRINDO na dúvida; e o LIMITE: só neutro (ninguém lê dúvida)
  // [143] (retirado: não há gesto de DÚVIDA nesta história — Paulo pergunta "como escolho?" preocupado, quieto, sem a palma)


  // C2: o braço do fiel (04, a palma do "vem" com a mão DIREITA) em "<" e no LIMITE (o cotovelo 40 para dentro do ombro, bissecção no alvo da mão)
  const pf = _pose.lidia;   // [143] a palma do ACOLHER de Lídia (09) no lugar da palma do 'vem' do fiel
  if (T === 'bracoMenor' && em('07') && t > 14.6 && pf) Object.assign(pf.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('07') && t > 14.6 && pf) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];
    let lo = 400, hi = 520; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) lo = md; else hi = md; } Object.assign(pf.arms, ikRamo(1, lo, 525, -1)); }
  // T2: o ARBUSTO posto atrás da cabeça do ancião no 07 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('fiel'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('fiel', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('02')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('02')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] B1, B2, B2b, P3, D2, E2 (remapeados), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 15 (Paulo parado), a partir do quadro 1180 (39,33 s) a mão esquerda numa pose PARADA a 8% da largura; e o LIMITE (5,05%)
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('23') && Pp && Math.round(t * 30) >= 1614) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('paulo', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Pp.arms, { armL: A.armL, bendL: A.bendL }); }
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('18') && Pp) Object.assign(Pp.arms, armW(0));
  if (T === 'bracosWLimite' && em('18') && Pp) Object.assign(Pp.arms, armW(30.9 * Math.PI / 180));
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('09') && Ps && t < 21.0) punW();
  if (T === 'punhosWLimite' && em('09') && Ps) { const f = Math.round(t * 30); if (f >= 575 && f <= 578) punW(); }
  if (T === 'punhosJuntos' && em('09') && Ps && t < 21.0) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('09') && Ps && t < 21.0) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  if (T === 'darOmbros' && em('09') && Ps && t < 21.0) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('09') && Ps && t < 21.0) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('09') && Ps && t < 21.0) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  // E2 CONTRAPLANO (12): Paulo olhando para o MESMO lado do homem; o LIMITE: o lado certo, mas 0,29 (< 0,3); e o homem quase sem virar (−0,29) no fim do 11
  // T1 (herdada) a MÃO NO OMBRO do 07 (TESTE === 'ombro10' em maoOmbro: o alvo 0,26 m abaixo do ombro); e MÃOS DADAS: antes do gesto (16,7–17,3) as mãos do moço e do
  //   ancião juntas entre eles à altura da cintura
  if (T === 'maosDadas' && em('03') && _pose.moco && P1) { const M = cards.moco.m.position.clone().lerp(cards.fiel.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.moco.m.scale.x;
    const [u1, v1] = noDesenho('moco', M, 0, 0), [u2, v2] = noDesenho('fiel', M, 0, 0); Object.assign(_pose.moco.arms, ikBaixo(-1, u1, v1)); Object.assign(P1.arms, ikBaixo(1, u2, v2));
    for (const k of ['moco', 'fiel']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 o glow CORTADO no chão: 'glowChao' desliga o semChao() (a peça de baixo do contraluz atravessa o chão, como no 1º render da 138) no 14 (Jesus) e no 17 (Paulo) e
  //   precisa acusar; 'glowChaoLimite' baixa a força das peças (bissecção na própria medida) até o degrau ficar em 8,0–8,3 (logo no limite)
  // [143] no 04 e no 21 (os planos ABERTOS da luz atrás de Paulo: nos fechados a escrivaninha esconde o pé do quad e não há degrau visível para medir)
  if (['05', '23'].some(em) && (T === 'glowChao' || T === 'glowChaoLimite')) { globalThis.GLOW_NO_CHAO = true;
    const k = 'paulo'; POOLS.p.forEach(m => { if (m.userData.luzDe === k) m.visible = false; }); luzAtras(k, 1); contraluzDe(k, 1);
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible && m.userData.luzDe === k), o0 = ms.map(m => m.material.opacity);
      let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, j) => m.material.opacity = o0[j] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); }
    globalThis.GLOW_NO_CHAO = false; }
  // K5 a PRATELEIRA com os jarros de volta (o 01, do alto: um jarro sai pela borda de cima) e o LIMITE: o nicho no 12 com a câmera deslizada até a borda dele passar
  //   0,1% para fora do quadro (bissecção na própria caixa)
  if (T === 'prateleira' && em('01')) PRATELEIRA.forEach(m => m.visible = true);
  if (T === 'nichoLimite' && em('18')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone(), mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(NICHO); return c ? c.x0 : 9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) < -1.002) hi = md; else lo = md; } mv(hi); }
  // K5 nos adereços da ESCRIVANINHA no 17: a câmera deslizada para a esquerda (bissecção) até a borda direita do adereço passar 0,2% da borda do quadro; e 'vasoAntes': a
  //   câmera do 17 do 2º rascunho da 138 (o alvo PQ + 0,24, yaw −12 → −10 a 4,6 → 4,4 m), que cortava o vasinho pela direita
  const K5E = { vasoLimite: 'o vaso', tinteiroLimite: 'o tinteiro', pergaminhoLimite: 'o pergaminho' };
  if (K5E[T] && em('23')) { const ms = PECAS_K5().find(([n]) => n === K5E[T])[1], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone();
    const mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(ms); return c ? c.x1 : -9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > 1.002) lo = md; else hi = md; } mv(lo); }
  if (T === 'vasoAntes' && em('23')) { const ms = PECAS_K5().find(([n]) => n === 'o vaso')[1], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone();   // [143] o vasinho cortado de verdade (a borda direita dele 5% para fora do quadro)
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
  if ((T === 'ombroTodos' || T === 'ombroTodosLimite') && em('02') && _pose.fiel && _ombros143.some(o => o.quem === 'fiel')) { const A0 = { ..._pose.fiel.arms }, b0 = bracoPos(A0, 1).mao;
    const desce = dv => Object.assign(_pose.fiel.arms, A0, ikBaixo(1, b0[0], b0[1] + dv));
    if (T === 'ombroTodos') desce(70); else { let lo = 0, hi = 90; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; desce(md); if (mOmb() > 0.0305) hi = md; else lo = md; } desce(hi); } }
  // A1 a comunidade em FILA no 19 (todos na mesma linha z) e o LIMITE: os adultos do meio trazidos para a frente (bissecção na própria medida) até a flecha ficar logo abaixo de 6%
  const arcoDv = () => { const pe = k => SPx(cards[k].m.position), ad = FIL_KS.map(k => [k, pe(k)]).sort((a, b) => a[1][0] - b[1][0]), [A0, A1] = [ad[0][1], ad[ad.length - 1][1]], reta = x => A0[1] + (A1[1] - A0[1]) * (x - A0[0]) / (A1[0] - A0[0]);
    return Math.min(...ad.slice(1, -1).map(([, q]) => (reta(q[0]) - q[1]) / H)); };
  const zDe = (k, z) => { cards[k].m.position.z = z; cards[k].m.updateMatrixWorld(true); };
  if (T === 'arcoFila' && em('03')) for (const k of FIL_KS) zDe(k, 0.2);
  // [v144] o intervalo da bissecção ia só até 1,0 m: com a câmera do 19 da revisão 2 (mais alta) a flecha ainda dava 6,4% em 1,0 m e o caso NÃO FALHAVA; até 3,0 m
  if (T === 'arcoLimite' && em('03')) { let lo = 0, hi = 3.0; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; for (const k of FIL_FOCO) zDe(k, FIL[k][1] + md); if (arcoDv() >= ARCO_MIN) lo = md; else hi = md; } for (const k of FIL_FOCO) zDe(k, FIL[k][1] + hi); }
  // L2 a carta do LEITOR (o moço) FECHADA (o rolo enrolado, as mãos juntas) no 19, a carta TIRADA da mão e o LIMITE: as mãos a 99,5 px (cartaPose com ab 0,690)
  // O1 Paulo de pálpebra a meio ('calmo'), de olho semiaberto ('semi') e de olhos fechados sorrindo ('serenoSorri') no 16 ("decide")
  if (T === 'olhoMeio' && em('09') && _pose.paulo) _pose.paulo.e = 'calmo';
  if (T === 'olhoMeioSemi' && em('09') && _pose.paulo) _pose.paulo.e = 'semi';
  if (T === 'olhoFechadoSorri' && em('09') && _pose.paulo) _pose.paulo.e = 'serenoSorri';
  // H1 a cabeça de Paulo tombada (8) e no LIMITE (−3,0 exato)
  if (T === 'cabecaTombada' && em('09') && _pose.paulo) _pose.paulo.cabeca = 8;
  if (T === 'cabecaLimite' && em('09') && _pose.paulo) _pose.paulo.cabeca = -3.0;
  // ═════════ [143 · revisão 1] T1c, B3, W12b, L3 — cada uma com o caso no LIMITE ═════════
  // T1c a mão do toque no ombro em BARRA (o antebraço a 5° da horizontal, subindo) e no LIMITE (24,9°): o braço do primeiro toque do 20 redesenhado com o mesmo braço de cima
  const toque = _ombros143[0], barra = g => { const po = _pose[toque.quem], sd = toque.sd, b = bracoPos(po.arms, sd), a1 = sd > 0 ? po.arms.armR : -po.arms.armL, a2 = sd > 0 ? Math.PI / 2 + g * Math.PI / 180 : -(Math.PI / 2 + g * Math.PI / 180);
    if (sd > 0) po.arms.bendR = a2 - a1; else po.arms.bendL = -(a2 - a1); };
  if ((T === 'ombroBarra' || T === 'ombroBarraLimite') && em('02') && toque && _pose[toque.quem]) barra(T === 'ombroBarra' ? 5 : 24.9);
  // B3 o braço direito de Paulo DOBRADO NO ALTO no 16 (o cotovelo em v 434, a mão a 129 px do ombro) e no LIMITE (o cotovelo em v 469,5 e a mão a 191 px)
  if (T === 'bracoAlto' && em('09') && _pose.paulo) Object.assign(_pose.paulo.arms, { armR: 1.75, bendR: 2.0 });
  if (T === 'bracoAltoLimite' && em('09') && _pose.paulo) { const a1 = Math.acos(14.5 / 120), bend = 2 * Math.acos(191 / 240); Object.assign(_pose.paulo.arms, { armR: a1, bendR: bend }); }
  // W12b a carta do 1º render (as mãos a 160 px em v 486: a ASA que lia braço em T) no 19 e no LIMITE (v 489,5)
  if (T === 'asa' && em('03') && _pose.moco) Object.assign(_pose.moco.arms, cartaPose((80 - 18) / 46, 486));
  if (T === 'asaLimite' && em('03') && _pose.moco) Object.assign(_pose.moco.arms, cartaPose((80 - 18) / 46, 489.5));
  // [revisão 2] M1 a mão SOZINHA na barriga: a pose da rodada 2 (a mão esquerda do fiel na cartaPose sem a direita: v 643, o cotovelo 96 px para fora) e o LIMITE da exceção
  //   "as duas mãos na frente": a direita TAMBÉM na frente do corpo, mas 60,5 px mais alta (> 60: não estão juntas, o lado que falha)
  const lado = (v, L) => Object.fromEntries(Object.entries(cartaPose(0, v)).filter(([n]) => n.endsWith(L)));
  if (T === 'maoBarriga' && em('03') && _pose.fiel) Object.assign(_pose.fiel.arms, lado(643, 'L'));
  if (T === 'maoBarrigaLimite' && em('03') && _pose.fiel) Object.assign(_pose.fiel.arms, lado(643, 'L'), lado(643 - 60.5, 'R'));
  // [v144 · regra 140] M1 nos outros limites: o COTOVELO a 45 px para fora (≥ 45 acusa: bissecção na altura da mão da cartaPose, u 282, entre v 680 (57 px) e 690 (33 px))
  //   e a altura logo DENTRO do topo da janela (v 490,5). O fundo da janela (v 700) não tem caso: o braço (240 px do ombro em v 455) não chega abaixo de v ~686 com o
  //   cotovelo para fora (medido: em v 690 pedido a mão fica em 685,5 com o cotovelo 33 px para fora, < 45) — nenhuma pose do motor atinge esse limite
  if (T === 'maoBarrigaCotLimite' && em('03') && _pose.fiel) { const A0 = { ..._pose.fiel.arms }, poe = v => Object.assign(_pose.fiel.arms, A0, lado(v, 'L')), cot = () => { const b = bracoPos(_pose.fiel.arms, -1); return -(b.cot[0] - b.mao[0]); };
    let lo = 680, hi = 690; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; poe(md); if (cot() >= 45) lo = md; else hi = md; } poe(lo); }
  if (T === 'maoBarrigaVTopo' && em('03') && _pose.fiel) Object.assign(_pose.fiel.arms, lado(490.5, 'L'));
  // L3 a luz do 1º render (luzAtras + contraluzDe atrás dos ombros: a auréola) no 05 no lugar da luz da borda; e o LIMITE: a luz da borda MAIS a de trás dos ombros com a
  //   força escolhida (bissecção na própria medida) até o junto da cabeça passar a borda por ≤ 0,5 de luminância
  if ((T === 'luzAura' || T === 'luzAuraLimite') && em('06') && _luzMente) { const de = () => POOLS.p.filter(m => m.visible && m.userData.luzDe === 'paulo');
    if (T === 'luzAura') { de().forEach(m => m.visible = false); luzAtras('paulo', 1); contraluzDe('paulo', 1); }
    else { // [revisão 1 · o limite] a luz antiga (atrás dos ombros) inteira e a luz da BORDA esmaecida por f: f = 1 passa (a borda satura), f = 0 é o caso luzAura (falha);
      //   bissecção em f até a borda ficar NO LIMITE logo abaixo do halo (0 < halo − borda ≤ 0,5) — o lado que falha
      const base = de(), o0 = base.map(m => m.material.opacity), poe = f => base.forEach((m, i) => m.material.opacity = o0[i] * f); luzAtras('paulo', 1); contraluzDe('paulo', 1);
      let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; poe(md); const m = luzAura143('paulo'), d = m.halo - m.borda; if (d > 0 && d <= 0.5) { lo = md; break; } if (d > 0.5) lo = md; else hi = md; } poe(lo); } }
  testeQuebra4(T, t, em);
}
// ═════════ [147] os casos das regras próprias (auditoria147), cada uma com o caso no LIMITE EXATO (regra 140) ═════════
function testeQuebra4(T, t, em) {
  // J1 (nenhum cartão ajoelha na 147: o caso PÕE Lídia de joelhos no 20a) com a câmera BAIXA (15°); e os LIMITES: a elevação a 34,99° no tronco de Lídia e a altura 1,19 m
  const troncoL = () => { const m = cards.lidia.m; return [m.position.x, m.position.y + 0.7 * m.scale.y, m.position.z]; };
  if (['joelhoBaixo', 'joelhoLimite', 'joelhoDyLimite'].includes(T) && em('20a') && _pose.lidia) { _pose.lidia.aj = 1; _pose.lidia.solas = true; const A = troncoL();
    camAt(T === 'joelhoBaixo' ? cAng(A, 6, 6.0, 15) : T === 'joelhoLimite' ? cAng(A, 6, 6.0, 34.99) : cAng(A, 6, 1.19 / Math.sin(40 * Math.PI / 180), 40), A, 38, false); }
  // A1 (herdada, SEM exceção e acusando desde aj ≥ 0,01): o MOÇO de joelhos SEM as solas no 21; o FIEL de joelhos no 13 (o servo trocado: quem ajoelha diante de Jesus) e no
  //   LIMITE (aj 0,01); um INTRUSO de joelhos no 21 (o moço) e no LIMITE (0,01)
  if (T === 'joelhoSemSolas' && em('21') && _pose.moco) { _pose.moco.aj = 1; _pose.moco.solas = false; }
  if ((T === 'servoFielJoelho' || T === 'servoFielJoelhoLimite') && em('13') && _pose.fiel) _pose.fiel.aj = T === 'servoFielJoelho' ? 1 : 0.01;
  if ((T === 'joelhoIntruso' || T === 'joelhoIntrusoLimite') && em('21') && _pose.moco) { _pose.moco.aj = T === 'joelhoIntruso' ? 1 : 0.01; _pose.moco.solas = true; }
  // J2 a luz de Jesus REDONDA (altura = largura) no 13 e no LIMITE (1,599); a peça com o centro DENTRO do quadro e no LIMITE (o centro deslizado até |x| = 1,000 exato)
  const pecasJ = () => POOLS.p.filter(m => m.visible && m.userData.luzDe === 'jesus');
  if ((T === 'luzDisco' || T === 'luzDiscoLimite') && em('13')) pecasJ().forEach(m => { m.userData.raz0 = null; m.scale.y = m.scale.x * (T === 'luzDisco' ? 1 : 1.599); m.updateMatrixWorld(true); });
  if ((T === 'luzNoQuadro' || T === 'luzBordaLimite') && em('13')) { const m = pecasJ()[0]; if (m) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = m.position.clone(), alvo = T === 'luzNoQuadro' ? 0 : 1.0;
      const mv = dx => { m.position.copy(P0).addScaledVector(Rt, dx); m.updateMatrixWorld(true); return proj(m.position.x, m.position.y, m.position.z)[0]; };
      const s0 = Math.sign(mv(0)); let lo = -12, hi = 12; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (mv(md) < s0 * alvo) lo = md; else hi = md; } mv(s0 > 0 ? lo : hi); if (T === 'luzBordaLimite') { const x = mv(s0 > 0 ? lo : hi); if (Math.abs(x) > 1) mv(s0 > 0 ? hi : lo); } } }
  // J3 a morte encenada: Jesus CHORANDO no 16; inclinado 2,01° (o LIMITE); de joelhos no 17
  if (T === 'morteDor' && em('16') && _pose.jesus) _pose.jesus.e = 'chora';
  if (T === 'morteLeanLimite' && em('16') && _pose.jesus) _pose.jesus.lean = 2.01;
  if (T === 'morteJoelho' && em('17') && _pose.jesus) _pose.jesus.aj = 0.3;
  // J4 no insert do lava-pés (14b): o FIEL é quem lava (servo trocado); a mão da frente LONGE do pé e no LIMITE (40 px exatos da caixa do pé); o rosto VIRADO para cima e no
  //   LIMITE (a = −0,3); a água SECA e no LIMITE (0,9); os pés FORA da água (o calcanhar na linha da água: o limite); Jesus SENTADO nos calcanhares e no LIMITE (300 px)
  const IL = _ins147 && _ins147.tipo === 'lava' && em('14b') ? _ins147 : null;
  if (IL) { const pe = IL.pe;
    if (T === 'servoTroca') IL.quem = 'fiel';
    if (T === 'lavaLonge') IL.maos[1] = [pe.hx + 600, pe.hy - 500];
    if (T === 'lavaLimite') IL.maos[1] = [pe.hx + 304 + J4_D, pe.hy - 50];
    if (T === 'lavaRosto') IL.J.a = 0.2;
    if (T === 'lavaRostoLimite') IL.J.a = J4_A;
    if (T === 'lavaSeca' && t >= 33.8) IL.agua = 0;
    if (T === 'lavaSecaLimite' && t >= 33.8) IL.agua = J4_AGUA;
    if (T === 'lavaFora') IL.pe.hy = IL.bacia.R + 14;
    if (T === 'lavaSentado') IL.J.Q = [IL.J.Q[0], IL.GY - 120];
    if (T === 'lavaSentadoLimite') IL.J.Q = [IL.J.Q[0], IL.GY - J6_COXA]; }
  // J6 no insert do 20b: a vizinha SENTADA nos calcanhares e no LIMITE (300 px); a cabeça de Lídia RETA e no LIMITE (a = −0,25)
  const IJ = _ins147 && _ins147.tipo === 'joelho' && em('20b') ? _ins147 : null;
  if (IJ) { if (T === 'todoSentado') IJ.js[0].Q = [IJ.js[0].Q[0], IJ.GY - 120];
    if (T === 'todoSentadoLimite') IJ.js[0].Q = [IJ.js[0].Q[0], IJ.GY - J6_COXA];
    if (T === 'todoCabeca' && t >= 48.95) IJ.js[1].a = 0;
    if (T === 'todoCabecaLimite' && t >= 48.95) IJ.js[1].a = J6_A; }
  // [r2] J6: as duas JÁ de joelhos no corte (o joelho no chão em 48,37) e no LIMITE (o joelho a 120 px); ainda de pé no último quadro e no LIMITE (o joelho a 8 px)
  if (IJ) { if (T === 'todoPronto' || T === 'todoProntoLimite') IJ.js.forEach(J => J.joelhoAlt = T === 'todoPronto' ? 0 : J6_ALTO);
    if ((T === 'todoTarde' || T === 'todoTardeLimite') && t >= J6_FIM) IJ.js.forEach(J => J.joelhoAlt = T === 'todoTarde' ? 200 : J6_CHAO); }
  // [r2] J7: Jesus SEM subir no 19 (os pés no chão em 46,3) e no LIMITE (15% exatos, ajustado na própria medida para o lado que falha); já no alto antes de "exalta" e no LIMITE (2%)
  if (['exaltaBaixa', 'exaltaBaixaLimite', 'exaltaCedo', 'exaltaCedoLimite'].includes(T) && em('19') && cards.jesus.m.visible) { const m = cards.jesus.m, P = m.position, fw = V3(0, 0, -1).applyQuaternion(cam.quaternion),
      H = 2 * P.clone().sub(cam.position).dot(fw) * Math.tan(cam.fov * Math.PI / 360), poe = v => { P.y = v; m.updateMatrixWorld(true); };
    if (T === 'exaltaBaixa' && t >= J7_T1) poe(0);
    if (T === 'exaltaCedo' && t < J7_T0) poe(0.5);
    // (o limite: ponto fixo v = alvo × H(v) — a distância ao longo do eixo da câmera inclinada depende da própria altura — e depois o empurrão mínimo para o lado que falha)
    const limite = (alvo, falha) => { let v = alvo * H; for (let i = 0; i < 60; i++) { poe(v); v = alvo * v / sobe147(); } poe(v); for (let i = 0; i < 400 && !falha(sobe147()); i++) { v *= falha === ehBaixo ? 1 - 1e-14 : 1 + 1e-14; poe(v); } },
      ehBaixo = e => e <= J7_MIN;
    if (T === 'exaltaBaixaLimite' && t >= J7_T1) limite(J7_MIN, ehBaixo);
    if (T === 'exaltaCedoLimite' && t < J7_T0) limite(J7_CHAO, e => e >= J7_CHAO); }
  // [r4] J9: a luz de Deus do 19 FRACA (15% da força) e no LIMITE (a força por bissecção, medida no próprio quadro contra o mesmo quadro sem os brilhos, até o ganho
  //   cair logo abaixo de +40: entre +39,9 e +40). Só na passada COM brilho (na outra os brilhos são apagados depois do gancho)
  if ((T === 'luzFraca19' || T === 'luzLimite19') && em('19') && t >= J9_T && !_semBrilho) { const ms = POOLS.p.filter(m => m.visible && m.userData.luzDe === 'jesus'), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    if (T === 'luzFraca19') poe(0.15);
    else { const [x, y] = pontoJ9(), quadro = () => { ceu.position.copy(cam.position); R.render(scene, cam); return lumNDC147(x, y); };
      const vis = Object.values(POOLS).flat().map(m => m.visible); Object.values(POOLS).flat().forEach(m => m.visible = false); const L0 = quadro(); Object.values(POOLS).flat().forEach((m, i) => m.visible = vis[i]);
      let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; poe(md); const c = quadro() - L0; if (c >= 39.9 && c < J9_MIN) { lo = hi = md; break; } if (c < 39.9) lo = md; else hi = md; } poe((lo + hi) / 2); } }
  // [r4] J10: uma peça do pool 'q' (a coluna de lamparina do r3) na luz do 19 e no LIMITE (opacidade 0,03 exata)
  if ((T === 'luzQ19' || T === 'luzQ19Limite') && em('19') && !_semBrilho) glowT('q', X19[0], 3, X19[1] - 0.45, 0.9, T === 'luzQ19' ? 0.5 : J10_O, 6);
  // [r2] J8: a bacia saindo pela borda esquerda no 14b e no LIMITE (a boca a 5% exatos da borda: 54 px)
  if (IL && T === 'insBorda') IL.bacia.cx = 200;
  if (IL && T === 'insBordaLimite') IL.bacia.cx = J8_B * IW + IL.bacia.rx;
  if (T === 'servoTroca15' && em('15') && _dar) _dar.dono = 'pobre';
  // J5 a luz VOLTA a crescer depois de "morte" (no 16) e no LIMITE (sobe 0,0021 por quadro: > 0,002); a luz ainda ACESA no fim do 16 e no LIMITE (força 0,05 exata)
  if ((T === 'luzVolta' || T === 'luzVoltaLimite') && em('16') && t >= 38.3) { const n = Math.round((t - 38.3) * 30), f = T === 'luzVolta' ? 0.3 + 0.05 * n : 0.3 + 0.0021 * n;
    pecasJ().forEach(m => m.visible = false); luzLado('jesus', f, LUZ_LADO); }
  if ((T === 'luzAcesa' || T === 'luzAcesaLimite') && em('16') && t >= 39.95) { pecasJ().forEach(m => m.visible = false); luzLado('jesus', T === 'luzAcesa' ? 1 : 0.05, LUZ_LADO); }
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
