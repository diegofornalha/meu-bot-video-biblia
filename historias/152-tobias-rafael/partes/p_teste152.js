function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Ps = _pose.tobias, Pr = _pose.tobias;   // [152] o corpo: TOBIAS SOZINHO no 22 (47,60–51,28, de perto); o corte com a MESMA pessoa: 07 → 08 (Tobias, 15,80)
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('22')) { cards.tobias.m.position.x -= 1.6; cards.tobias.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('22') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('22') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('22') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && _pose.tobias && Math.abs(t - 0.2) < 0.05) _pose.tobias.blink = true;
  if (T === 'fala' && em('22')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('22')) { hemi.intensity *= 1 + 4 * ease(t, 49.0, 49.3); key.intensity *= 1 + 4 * ease(t, 49.0, 49.3); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('22')) camAt([MX + 31.9, 0.6, EST_Z.tobias + 2.2], [MX + 31.9, 0.45, EST_Z.tobias - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('22')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.tobias.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.tobias.m.position.x - Rt.x * (hw + 0.05), cards.tobias.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('22')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.tobias.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('22')) { cards.tobias.m.material.transparent = true; cards.tobias.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('22') && t > 49.0) cards.tobias.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [TOBIAS_H[0], 1.1, TOBIAS_H[1]], CAM9_0 = () => pos(AL9, 18, 4.6, 0.1);   // [152] a câmera do INÍCIO do 08 (Tobias dos dois lados do corte 07 → 08, 15,80 s)   // [148] a câmera do INÍCIO do 14 (o close de Jesus), Jesus dos dois lados do corte 13 → 14 (27,60 s)   // (139: o corte 20 → 21, a câmera do INÍCIO do 21 [rev: de cima], o REI dos dois lados, 52,45 s)
  if (T === 'tingeCorte' && em('08')) cards.tobias.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('07')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(TOBIAS_H[0], 0.9, TOBIAS_H[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('07')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('07')) orbita(0, 1, -0.17);
  if (T === 'jumpCutAnguloLimite' && em('07')) orbita(14.9, 1, -0.17);
  if (T === 'exprCorte' && em('08') && Pr && t < 16.2) Pr.e = 'sad';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('07')) Pr.e = 'serenoSorri'; if (em('08') && t < 16.2) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('07') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('07') && t > 15.6) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('08') && t < 16.1) Object.assign(Pr.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('22') && Ps && t > 49.0) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (o servo não tem barba: a mão no queixo)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('22') && Ps) { const D = ELENCO.tobias, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('tobias', 300, 400), s1 = poseCartao('tobias', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('22') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('11')) { brilha('rafael', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'rafael') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('22') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('22') && Ps) { Ps.aj = 0.6; Ps.solas = true; }
  if (T === 'luzFrente' && em('11')) { const R0 = rostoCartao('rafael'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('22') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('22') && Ps) Ps.luz = true;
  if (T === 'letra' && em('01') && _pose.tobias) _pose.tobias.perg = true;
  if (T === 'arma' && em('22') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('07') && t > 15.6) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('08') && t < 16.1) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('22') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('tobias'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('22') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('tobias'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('22') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('tobias'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('07') && t > 15.6) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('08') && t < 16.1) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // B8: a lamparina volta ao quadro (um plano da casa: o 07)
  if (T === 'lamparina' && em('22')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] as regras de 128 que valem aqui (K3, L1, M1, C2, T2), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  // L1: a luz atrás do homem que ora (22) a 15% e o caso no LIMITE: o fator achado por bissecção no próprio pixel (luzContraste128) que deixa o melhor ponto em 39,5–40 (< 40)
  const _luzK = k => Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  // (139: as luzes de TODOS os do _luzMente baixam juntas — a luz de Jesus também soma no halo de Pedro, como a AUDIT mede: luzContraste128 com a lista inteira)
  const luzLim = k => { const ms = _luzMente.ks.flatMap(_luzK), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzContraste128(_luzMente.ks)[k]; if (v == null) break; if (v < LUZ_CONTRASTE - 0.5) lo = md; else hi = md; } poe(lo); };
  if (T === 'luzMenteFraca' && em('11') && _luzMente) _luzMente.ks.flatMap(_luzK).forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('11') && _luzMente) luzLim('rafael');
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('22') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('22') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('22') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('22') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('tobit'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('tobit', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('02')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('02')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('22') && Ps && Math.round(t * 30) >= 1471) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('tobias', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('22') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('22') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('22') && Ps && t < 49.4) punW();
  if (T === 'punhosWLimite' && em('22') && Ps) { const f = Math.round(t * 30); if (f >= 1470 && f <= 1473) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('22') && Ps && t < 49.4) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('22') && Ps && t < 49.4) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('22') && Ps && t < 49.4) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('22') && Ps && t < 49.4) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('22') && Ps && t < 49.4) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.tobias, Pv = _pose.tobit;   // [152] Tobias (à esquerda) e Tobit (à direita) no 06
  if (T === 'maosDadas' && em('06') && Ph && Pv && t > 11.9) { const M = cards.tobias.m.position.clone().lerp(cards.tobit.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.tobias.m.scale.x;
    const [u1, v1] = noDesenho('tobias', M, 0, 0), [u2, v2] = noDesenho('tobit', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['tobias', 'tobit']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra139(T, t, em);
  testeQuebra152(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 a luz atrás do homem que ora (22) SEM a subida das peças (glowSemChao desfeito: a peça de baixo do contraluz atravessa o chão) e no LIMITE (a força baixada por
  //   bissecção na própria medida até o degrau ficar em 8,0–8,3)
  if (em('23') && (T === 'glowChao' || T === 'glowChaoLimite')) { const kl = 1; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('rafael', 0.47 * kl); contraluzDe('rafael', 0.39 * kl);
    { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.rafael.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'rafael'; }   // (uma peça do contraluz ao LADO dele, à vista, com a borda de baixo ATRAVESSANDO o chão, como no render reprovado de 133)
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible), o0 = ms.map(m => m.material.opacity); let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); } }
}// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), REMAPEADOS: o "não" do 1º filho no 07, o glow na parede da rua no 19, a raiva no 07 ═════════
//   (retirados por falta de cena: Q1 QUIETO — ninguém fica "quieto e de lado" nesta história —, K7, L6, A3, C1 e o PÔR DO SOL S1 — não há pôr do sol aqui)
function testeQuebra137(T, t, em) {
  const Pf = _pose.tobias;   // [152] Tobias no 22 (sozinho, de perto)
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (dobra133(1, 612)) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 435..441 = 14,50–14,70 s); o mesmo com
  //   6 quadros (naoCinto6) NÃO pode acusar
  const palmaJ = A => { Object.assign(Pf.arms, A); Pf.palmas = 'd'; Pf.palmasK = 1; };
  if (T === 'naoCinto' && em('22') && Pf && t > 49.0) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('22') && Pf) { const f = Math.round(t * 30); if (f >= 1470 && f <= 1476) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('22') && Pf) { const f = Math.round(t * 30); if (f >= 1470 && f <= 1475) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (19): uma peça de glow com o centro NA PAREDE da rua, e no LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('01')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, 0.35), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (07): o 1º filho com o rosto 'firme' (família da raiva) no "não quero"
  if (T === 'raivaFilho' && em('22') && Pf) Pf.e = 'firme';
}
// ═════════ [139] os casos das regras de 139 que valem aqui (AL, P5, E9, OI, NG, J9), REMAPEADOS ═════════
//   [152] retirados por falta de cena também: E9 (Jesus e o rei não estão nesta história) e NG (não há o "não" de cabeça declarado, _nao139). (139: AG/AF a manga e o pescoço, CB cobrar, ES escolta, RO rolo, LV levanta, SA sai, K9 mesa, A13 a coroa — não há rei, mesa, rolo nem escolta)
function testeQuebra139(T, t, em) {
  const Pp = _pose.tobit, Pf = _pose.tobias;   // [152] Tobit aponta no 06; Tobias no 22
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // AL a palma que aponta a vinha com o braço erguido (a mão acima da cabeça); no LIMITE: a linha ombro → mão a 30,5° (06, o pai)
  if (T === 'apontaAlto' && em('06') && _apontaLonge && Pp) Object.assign(Pp.arms, ikBaixo(1, 520, 330));
  if (T === 'apontaLimite' && em('06') && _apontaLonge && Pp) { const r = 150, a = 30.5 * Math.PI / 180; Object.assign(Pp.arms, ikBaixo(1, OMBRO[1] + r * Math.cos(a), 455 - r * Math.sin(a))); }
  // P5 (a pele do cartão 'servo', regra herdada que continua na AUDIT) bem mais escura e no LIMITE (30,05)
  if ((T === 'peleServo' || T === 'peleServoLimite') && em('22')) { const c0 = window._pele0 || (window._pele0 = ELENCO.servo.pele), base = new THREE.Color(c0), med = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 6;
    const poe = s => { ELENCO.servo.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.servo.pele) - med; };
    if (T === 'peleServo') poe(0.6); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // OI a palma de pé AO LADO do ombro (u 499, v 515: a reprovada como "oi") no "não" do 07; no LIMITE: o punho a 30,0x unidades além da linha do ombro
  const emNao = em('22') && Pf && t > 49.0 && t < 49.2;
  if (T === 'naoOi' && emNao) { Object.assign(Pf.arms, ikBaixo(1, 499, 515)); Pf.palmas = 'd'; Pf.palmasK = 1; }
  if (T === 'naoOiLimite' && emNao) { Pf.palmas = 'd'; Pf.palmasK = 1; const f = u => { Object.assign(Pf.arms, ikBaixo(1, u, 532)); return bracoPos(Pf.arms, 1).mao[0] - OMBRO[1]; };
    let lo = 386, hi = 470; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (f(md) > OI_FORA) hi = md; else lo = md; } f(hi); }
  // J9 Jesus posto DENTRO da parábola (o cartão dele na clareira da vinha, no 04)
  if (T === 'jesusMoldura' && em('20b')) P_teste('jesus', AX - 12.6, 0.6);   // [152] dentro da moldura do 20b (a casa de Raguel que Rafael descreve)
}
// ═════════ [152] os casos das regras próprias (auditoria152), cada uma com o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra, ou UM quadro só) ═════════
//   (os casos de 148 — VA, NV, AR, CZ, P6, GR, LZ — saíram com a auditoria148: as regras eram da vinha e da poça do Reino, que não existem aqui)
function testeQuebra152(T, t, em) {
  if (TESTE && !window.__ev) window.__ev = e => eval(e);
  const Rt = () => V3(1, 0, 0).applyQuaternion(cam.quaternion), Up = () => V3(0, 1, 0).applyQuaternion(cam.quaternion);
  const bis = (f, alvo, lo, hi, n = 50) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  const f = Math.round(t * 30);
  // CE o cego que VÊ antes da cura (02: ve 0,5) e no LIMITE (UM quadro só, o 60 = 2,00 s, com ve 0,001); os olhos de quem vê (05: 'serenoN'); a cura que não chega ao fim
  //   (37: ve 0,5) e no LIMITE (UM quadro do 39, ve 0,999)
  if (em('02') && _cego152) { if (T === 'cegoVe' && t >= 2.0) _cego152.ve = 0.5; if (T === 'cegoVeLimite' && f === 60) _cego152.ve = 0.001; }
  if (T === 'cegoOlhos' && em('05') && _pose.tobit) _pose.tobit.e = 'serenoN';
  if (T === 'curaFalta' && em('37') && _cego152) _cego152.ve = 0.5;
  if (T === 'curaFaltaLimite' && em('39') && _cego152 && f === 2430) _cego152.ve = 0.999;
  // PX o peixe que sai pela borda (18: 1 m para a esquerda) e no LIMITE (deslizado até a borda ficar em x −1,0001); pequeno (× 0,2) e no LIMITE (9,99% da largura)
  const pxC = () => caixaTela([PEIXE]);
  if (em('17b') && _peixe152) { const P0 = PEIXE.position.clone(), S0 = PEIXE.scale.clone(), mv = s => { PEIXE.position.copy(P0).addScaledVector(Rt(), -s); PEIXE.updateMatrixWorld(true); return -pxC().x0; },
      sc = k => { PEIXE.scale.copy(S0).multiplyScalar(k); PEIXE.updateMatrixWorld(true); const c = pxC(); return (c.x1 - c.x0) / 2; };
    if (T === 'peixeFora') mv(1.0);
    if (T === 'peixeForaLimite') { const [, hi] = bis(mv, 1.0001, 0, 3); mv(hi); }
    if (T === 'peixePequeno') sc(0.2);
    if (T === 'peixePequenoLimite') { const [lo] = bis(sc, 0.0999, 0.01, 1); sc(lo); } }
  // PX o peixe que não sai do lugar no "puxa" (16: no fim, de volta ao começo) e no LIMITE (andando 14,99%); a mão que solta (0,3 m acima) e no LIMITE (3,01%)
  if (em('16') && _peixe152) { const p = _peixe152;
    if ((T === 'peixeParado' || T === 'peixeParadoLimite') && p.kp >= 0.999 && _px152[_cena] !== undefined) { const A = PEIXE_N.clone(), B = PEIXE.position.clone(); A.y = 0.48; A.x -= 0.25;
      const set = k => { PEIXE.position.copy(A.clone().lerp(B, k)); PEIXE.updateMatrixWorld(true); const c = pxC(); return Math.abs((c.x0 + c.x1) / 4 - _px152[_cena]); };
      if (T === 'peixeParado') set(0); else { const [lo] = bis(set, 0.1499, 0, 1); set(lo); } }
    if ((T === 'maoPeixe' || T === 'maoPeixeLimite') && p.mao) { const M0 = p.mao.clone(), set = s => { p.mao = M0.clone().addScaledVector(Up(), s); return _dTela(p.mao, p.P); };
      if (T === 'maoPeixe') set(0.3); else { const [, hi] = bis(set, 0.0301, 0, 1); set(hi); } } }
  // PM [r1] a mão DIREITA solta no puxa (o braço ao lado do corpo) e no LIMITE (a mão desenhada levada por bissecção até 3,01% da pega); as duas mãos soltas com o peixe
  //    andando (o peixe ANDA SOZINHO) e no LIMITE (depois de soltar, o peixe deitado empurrado 0,51 cm por quadro)
  if (em('16') && _pose.tobias) { const A = _pose.tobias.arms, pega = () => PEIXE.localToWorld(V3(PX_PEGA[0], PX_PEGA[1], 0)), dR = () => _dTela(poseCartao('tobias', ...bracoPos(A, 1).mao), pega());
    if (T === 'peixeUmaMao' && t > 34.75 && t < 35.4) Object.assign(A, { armR: SOLTO_O.armR, bendR: SOLTO_O.bendR });
    if (T === 'peixeUmaMaoLimite' && t > 34.3 && t < 34.6) { const set = du => { Object.assign(A, ikBaixo(1, PEGA16[1][0] + du, PEGA16[1][1])); return dR(); }; const [, hi] = bis(set, 0.0301, 0, 60); set(hi); }
    if (T === 'peixeSozinho' && t > 34.8 && t < 35.3) Object.assign(A, { armL: SOLTO_O.armL, bendL: SOLTO_O.bendL, armR: SOLTO_O.armR, bendR: SOLTO_O.bendR });
    if (T === 'peixeSozinhoLimite' && t > 35.76) { PEIXE.position.z += 0.0051 * (f - 1073); PEIXE.updateMatrixWorld(true); } }
  // AN o anjo de LUZ posto no 11 (atrás do moço) e no LIMITE (UM quadro só, 2311 = 77,033 s, no 37); Rafael encolhido (0,8) no 37 e no LIMITE (0,999 no último quadro
  //    antes de SOME39[0]: 2413 = 80,433 s)
  if (T === 'anjoCedo' && em('11')) P_teste('anjo1', RAF_H[0] - 0.9, RAF_H[1] - 0.3);
  if (T === 'anjoCedoLimite' && em('37') && f === 2311) P_teste('anjo1', RAF_H[0] - 0.9, RAF_H[1] - 0.3);
  if (T === 'rafaelEncolhe' && em('37') && cards.rafael.m.visible) { ESC.rafael = 0.8; poe('rafael', ...RAF_H); }
  if (T === 'rafaelEncolheLimite' && em('39') && f === 2413 && cards.rafael.m.visible) { ESC.rafael = 0.999; poe('rafael', ...RAF_H); }
  // L39 a luz de Rafael no "some" mais fraca (×0,3), no LIMITE (×LUZ39_LIMITE = 0,56: +39,8 em 80,467 s) e caindo à metade em 0,1 s (81,0–81,1): o fator está em
  //    luz39Fator() (p_pos152), que a própria luz usa
  // JR a tampa longe da mão (0,3 m acima) e no LIMITE (3,01%); o jarro FECHADO com a fumaça fora (ks 0,5) e no LIMITE (UM quadro, ks 0,999)
  if (em('30') && _jarro152) { const j = _jarro152;
    if ((T === 'tampaSolta' || T === 'tampaSoltaLimite') && j.kt > 0 && j.kt < 1) { const P0 = j.tampa.clone(), set = s => { j.tampa = P0.clone().addScaledVector(Up(), s); return _dTela(j.mao, j.tampa); };
      if (T === 'tampaSolta') set(0.3); else { const [, hi] = bis(set, 0.0301, 0, 1); set(hi); } }
    if (T === 'jarroCedo' && j.kt >= 1) j.ks = 0.5;
    if (T === 'jarroCedoLimite' && j.kt >= 1 && f === 1920) j.ks = 0.999; }
  // FE a mão DENTRO do contorno do rosto do pai (no centro da cabeça) e no LIMITE (2,99%); a mão LONGE (0,4 m para fora) e no LIMITE (8,01%)
  if (em('35') && _fel152 && _fel152.kf >= FE_K) { const C = cabecaTela('tobit'), M0 = _fel152.mao.clone(), Cw = rostoCartao('tobit'), dir = M0.clone().sub(Cw).normalize();
    const gap = () => { const q = proj(_fel152.mao.x, _fel152.mao.y, _fel152.mao.z), px = [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H], dx = px[0] - C.px[0], dy = px[1] - C.px[1], e = Math.hypot(dx / C.ax, dy / C.ay); return (e - 1) * Math.hypot(dx, dy) / e / W; };
    const set = s => { _fel152.mao = Cw.clone().addScaledVector(dir, s); return gap(); };
    const s0 = M0.distanceTo(Cw);
    if (T === 'felDentro') _fel152.mao = Cw.clone().addScaledVector(dir, 0.02);
    if (T === 'felDentroLimite') { const [lo] = bis(set, 0.0299, 0.05, s0 + 0.3); set(lo); }
    if (T === 'felLonge') set(s0 + 0.4);
    if (T === 'felLongeLimite') { const [, hi] = bis(set, 0.0801, s0 - 0.05, s0 + 1); set(hi); } }
  // CA o cachorro fora (2 m para a direita) e no LIMITE (a borda dele em x 1,0001)
  if (em('12') && _cao) { const G = CAO.G, P0 = G.position.clone(), mv = s => { G.position.copy(P0).addScaledVector(Rt(), s); G.updateMatrixWorld(true); return caixaTela([G]).x1; };
    if (T === 'caoFora') mv(2.0);
    if (T === 'caoForaLimite') { const [, hi] = bis(mv, 1.0001, 0, 4); mv(hi); } }
  // CS o casal de cabeças juntas (Sara 0,8 m mais perto de Tobias) e no LIMITE (o vão em 24,99%)
  if (em('31') && _casal152) { const m = cards.sara.m, P0 = m.position.clone(), dirS = cards.tobias.m.position.clone().sub(P0).setY(0).normalize();
    const set = s => { m.position.copy(P0).addScaledVector(dirS, s); m.updateMatrixWorld(true); const [a, b] = ['sara', 'tobias'].map(cabecaTela); return -(Math.abs(a.px[0] - b.px[0]) - a.ax - b.ax) / W; };
    if (T === 'casalJunto') set(0.8);
    if (T === 'casalLimite') { const [, hi] = bis(set, -0.2499, 0, 1.4); set(hi); } }
}

// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;

