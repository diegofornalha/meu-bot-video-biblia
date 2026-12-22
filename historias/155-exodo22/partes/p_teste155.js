const K14_3 = 0.862, JC_DD3 = -0.22;   // [155 rev 3] o jumpCut14 (14% de tamanho, medido) e o deslize do jumpCutAngulo (deslocamento 12%, medido: entre 10% e 15%) no corte 17 → 18, com o jovem
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Ps = _pose.rico, Pr = _pose.jovem;   // [155 rev 3] o corte com a MESMA pessoa: 17 → 18 (o jovem, 40,22)   // [155] o corpo: o RICO SOZINHO no 13 (26,00–28,53); o corte com a MESMA pessoa: 12 → 13 (o rico, 26,00)   // [148] o corpo: o 2º filho SOZINHO no 26 (51,45–53,95); o corte com a MESMA pessoa: 13 → 14 (Jesus, 27,60)
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('12')) { cards.rico.m.position.x -= 1.6; cards.rico.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && _pose.moises && Math.abs(t - 0.2) < 0.05) _pose.moises.blink = true;
  if (T === 'fala' && em('12')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('12')) { hemi.intensity *= 1 + 4 * ease(t, 27.0, 27.3); key.intensity *= 1 + 4 * ease(t, 27.0, 27.3); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('12')) camAt([RI[0], 0.6, RI[1] + 2.2], [RI[0], 0.45, RI[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('12')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), Fw = cam.getWorldDirection(V3(0, 0, 0)), d = cards.rico.m.position.clone().sub(cam.position).dot(Fw), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect, C = cam.position.clone().addScaledVector(Fw, d); P_teste('fiel', C.x - Rt.x * (hw + 0.05), C.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('12')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.rico.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('12')) { cards.rico.m.material.transparent = true; cards.rico.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('12') && t > 27.0) cards.rico.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [(J17[0] + PO[0]) / 2, 1.05, 0.5], CAM9_0 = () => pos(AL9, -6, 5.1, 0.3);   // [155 rev 3] a câmera do INÍCIO do 18 (o corte 17 → 18, o jovem, 40,22)   // [155 rev 1] a câmera do INÍCIO do 13 (o rico, pela esquerda e mais alto), o corte 12 → 13 (26,00)   // [148] a câmera do INÍCIO do 14 (o close de Jesus), Jesus dos dois lados do corte 13 → 14 (27,60 s)   // (139: o corte 20 → 21, a câmera do INÍCIO do 21 [rev: de cima], o REI dos dois lados, 52,45 s)
  if (T === 'tingeCorte' && em('18')) cards.jovem.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('17')) camAt(CAM9_0(), AL9, 36, false);   // [155 rev 2] a lente do 13 (FOV13)
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(J17[0], 0.9, J17[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('17')) orbita(0, K14_3, 0);   // [155 rev 1] ~14% de tamanho (medido)
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('17')) orbita(0, 1, JC_DD);
  if (T === 'jumpCutAnguloLimite' && em('17')) orbita(14.9, 1, JC_DD);
  if (T === 'exprCorte' && em('18') && Pr && t < 40.6) Pr.e = 'alegre';   // [155] (o rico já está triste no corte: a família que salta é a alegre)
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('17')) Pr.e = 'serenoSorri'; if (em('18') && t < 40.6) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('17') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('17') && t > 39.82) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('18') && t < 40.52) Object.assign(Pr.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('12') && Ps && t > 27.0) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (o servo não tem barba: a mão no queixo)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('12') && Ps) { const D = ELENCO.rico, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('rico', 300, 400), s1 = poseCartao('rico', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('16')) { brilha('viuva', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'viuva') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('12') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('12') && Ps) { Ps.aj = 0.6; Ps.solas = true; }
  if (T === 'luzFrente' && em('16')) { const R0 = rostoCartao('viuva'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('12') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('12') && Ps) Ps.luz = true;
  if (T === 'letra' && em('01') && _pose.moises) _pose.moises.perg = true;
  if (T === 'arma' && em('12') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('17') && t > 39.82) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('18') && t < 40.52) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('12') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('rico'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('12') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('rico'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('12') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('rico'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('17') && t > 39.82) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('18') && t < 40.52) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // B8: a lamparina volta ao quadro (um plano da casa: o 07)
  if (T === 'lamparina' && em('12')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] as regras de 128 que valem aqui (K3, L1, M1, C2, T2), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  // L1: a luz atrás do homem que ora (22) a 15% e o caso no LIMITE: o fator achado por bissecção no próprio pixel (luzContraste128) que deixa o melhor ponto em 39,5–40 (< 40)
  const _luzK = k => Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  // (139: as luzes de TODOS os do _luzMente baixam juntas — a luz de Jesus também soma no halo de Pedro, como a AUDIT mede: luzContraste128 com a lista inteira)
  const luzLim = k => { const ms = _luzMente.ks.flatMap(_luzK), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzContraste128(_luzMente.ks)[k]; if (v == null) break; if (v < LUZ_CONTRASTE - 0.5) lo = md; else hi = md; } poe(lo); };
  if (T === 'luzMenteFraca' && em('16') && _luzMente) _luzMente.ks.flatMap(_luzK).forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('16') && _luzMente) luzLim('viuva');
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('12') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('12') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('povo1'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('povo1', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('02')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('02')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('12') && Ps && Math.round(t * 30) >= 811) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('rico', ...bracoPos(A, -1).mao)), q0 = (() => { if (!_camSpec) return q(SOLTO_O); const p = cam.position.clone(), qq = cam.quaternion.clone(), fv = cam.fov; _camSpec.f(t - 1 / 30); const r = q(SOLTO_O); cam.position.copy(p); cam.quaternion.copy(qq); cam.fov = fv; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); return r; })(), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('12') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('12') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('12') && Ps && t < 28.0) punW();
  if (T === 'punhosWLimite' && em('12') && Ps) { const f = Math.round(t * 30); if (f >= 810 && f <= 813) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('12') && Ps && t < 28.0) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('12') && Ps && t < 28.0) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('12') && Ps && t < 28.0) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('12') && Ps && t < 28.0) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('12') && Ps && t < 28.0) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.estr, Pv = _pose.jovem;   // [155] o estrangeiro (à esquerda) e o jovem (à direita) no 06   // [148] o 2º filho (à esquerda) e o pai (à direita) no 10
  if (T === 'maosDadas' && em('06') && Ph && Pv && t > 15.0) { const M = cards.estr.m.position.clone().lerp(cards.jovem.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.estr.m.scale.x;
    const [u1, v1] = noDesenho('estr', M, 0, 0), [u2, v2] = noDesenho('jovem', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['estr', 'jovem']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra139(T, t, em);
  testeQuebra155(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 a luz atrás do homem que ora (22) SEM a subida das peças (glowSemChao desfeito: a peça de baixo do contraluz atravessa o chão) e no LIMITE (a força baixada por
  //   bissecção na própria medida até o degrau ficar em 8,0–8,3)
  if (em('11') && (T === 'glowChao' || T === 'glowChaoLimite')) { const kl = 1; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('viuva', 0.47 * kl); contraluzDe('viuva', 0.39 * kl);
    { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.viuva.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'viuva'; }   // (uma peça do contraluz ao LADO dele, à vista, com a borda de baixo ATRAVESSANDO o chão, como no render reprovado de 133)
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible), o0 = ms.map(m => m.material.opacity); let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); } }
}// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), REMAPEADOS: o "não" do 1º filho no 07, o glow na parede da rua no 19, a raiva no 07 ═════════
//   (retirados por falta de cena: Q1 QUIETO — ninguém fica "quieto e de lado" nesta história —, K7, L6, A3, C1 e o PÔR DO SOL S1 — não há pôr do sol aqui)
function testeQuebra137(T, t, em) {
  const Pf = _pose.jovem;
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (dobra133(1, 612)) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 435..441 = 14,50–14,70 s); o mesmo com
  //   6 quadros (naoCinto6) NÃO pode acusar
  const palmaJ = A => { Object.assign(Pf.arms, A); Pf.palmas = 'd'; Pf.palmasK = 1; };
  if (T === 'naoCinto' && em('19') && Pf && t > 44.35) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('19') && Pf) { const f = Math.round(t * 30); if (f >= 1330 && f <= 1336) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('19') && Pf) { const f = Math.round(t * 30); if (f >= 1330 && f <= 1335) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (19): uma peça de glow com o centro NA PAREDE da rua, e no LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('19')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, 0.35), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (07): o 1º filho com o rosto 'firme' (família da raiva) no "não quero"
  if (T === 'raivaFilho' && em('19') && Pf) Pf.e = 'firme';
}
// ═════════ [139] os casos das regras de 139 que valem aqui (AL, P5, E9, OI, NG, J9), REMAPEADOS ═════════
//   (retirados por falta de cena: AG/AF a manga e o pescoço, CB cobrar, ES escolta, RO rolo, LV levanta, SA sai, K9 mesa, A13 a coroa — não há rei, mesa, rolo nem escolta)
function testeQuebra139(T, t, em) {
  const Pp = null, Pj = null, Pf = _pose.jovem;   // [155] o "não" do jovem no 19 (não há apontar longe nem Jesus)
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // AL a palma que aponta a vinha com o braço erguido (a mão acima da cabeça); no LIMITE: a linha ombro → mão a 30,5° (06, o pai)
  if (T === 'apontaAlto' && em('06') && _apontaLonge && Pp) Object.assign(Pp.arms, ikBaixo(1, 520, 330));
  if (T === 'apontaLimite' && em('06') && _apontaLonge && Pp) { const r = 150, a = 30.5 * Math.PI / 180; Object.assign(Pp.arms, ikBaixo(1, OMBRO[1] + r * Math.cos(a), 455 - r * Math.sin(a))); }
  // P5 (a pele do cartão 'servo', regra herdada que continua na AUDIT) bem mais escura e no LIMITE (30,05)
  if ((T === 'peleServo' || T === 'peleServoLimite') && em('12')) { const c0 = window._pele0 || (window._pele0 = ELENCO.servo.pele), base = new THREE.Color(c0), med = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 6;
    const poe = s => { ELENCO.servo.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.servo.pele) - med; };
    if (T === 'peleServo') poe(0.6); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // E9 Jesus com o sorriso (serenoSorri) no 14 e com os olhos a meio ('calmo') no 16
  if (T === 'jesusSorri' && em('14') && Pj) Pj.e = 'serenoSorri';
  if (T === 'jesusCalmo' && em('16') && Pj) Pj.e = 'calmo';
  // OI a palma de pé AO LADO do ombro (u 499, v 515: a reprovada como "oi") no "não" do 07; no LIMITE: o punho a 30,0x unidades além da linha do ombro
  const emNao = em('19') && Pf && t > 44.35 && t < 44.55;
  if (T === 'naoOi' && emNao) { Object.assign(Pf.arms, ikBaixo(1, 499, 515)); Pf.palmas = 'd'; Pf.palmasK = 1; }
  if (T === 'naoOiLimite' && emNao) { Pf.palmas = 'd'; Pf.palmasK = 1; const f = u => { Object.assign(Pf.arms, ikBaixo(1, u, 532)); return bracoPos(Pf.arms, 1).mao[0] - OMBRO[1]; };
    let lo = 386, hi = 470; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (f(md) > OI_FORA) hi = md; else lo = md; } f(hi); }
  // NG o "não quero" SEM balançar a cabeça; no LIMITE da amplitude (±7,99 < 8); no LIMITE das trocas (o 3º lobo do mesmo lado: só 1 troca); a MÃO ERGUIDA e o LIMITE (v 559,9x)
  const emNg = em('19') && Pf && _nao139 && t >= _nao139.a && t <= _nao139.b;
  if (T === 'naoSemNega' && emNg) Pf.nega = 0;
  if (T === 'naoNegaLimite' && emNg) Pf.nega = clamp(Pf.nega || 0, -7.99, 7.99);
  if (T === 'naoTrocaLimite' && emNg && t - _nao139.a > 2 * Math.PI / 15) Pf.nega = -Math.abs(Pf.nega || 0);
  if (T === 'naoErguida' && emNg) Object.assign(Pf.arms, ikBaixo(1, 420, 500));
  if (T === 'naoErguidaLimite' && emNg) { const f = v => { Object.assign(Pf.arms, ikBaixo(1, 430, v)); return bracoPos(Pf.arms, 1).mao[1]; }; let lo = 540, hi = 580; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (f(md) < NG_V - 0.05) lo = md; else hi = md; } f(lo); }
  // NG também no "não acreditaram" (20, o sacerdote de braços cruzados): sem balançar
  if (T === 'naoCreemSemNega' && em('20') && _nao139 && _pose.sac && t >= _nao139.a && t <= _nao139.b) _pose.sac.nega = 0;
  // J9 Jesus posto DENTRO da parábola (o cartão dele na clareira da vinha, no 04)
  if (T === 'jesusMoldura' && em('05')) P_teste('jesus', MW - 1.2, 1.6);
}
const JC_DD = JC_DD3;   // [155] o deslize de lado do jumpCutAngulo (o deslocamento na tela entre 10% e 15% com a câmera do 13)
// ═════════ [155] os casos das regras próprias (auditoria155), cada uma com o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra155(T, t, em) {
  const mv = (k, x, z) => { const m = cards[k].m; m.position.x = x; if (z !== undefined) m.position.z = z; m.updateMatrixWorld(true); };
  // a nuvem levada NA TELA para o x alvo (o mesmo plano z dela, a mesma altura na tela)
  const nuvemX = xa => { const C = cam.position, z0 = TEMP.position.z, q = proj(TEMP.position.x, TEMP.position.y, TEMP.position.z), d = V3(xa, q[1], 0.5).unproject(cam).sub(C), k = (z0 - C.z) / d.z; TEMP.position.copy(C.clone().addScaledVector(d, k)); TEMP.updateMatrixWorld(true); };
  // LD povo1 À FRENTE de Moisés; no LIMITE: 4,99% da largura atrás dele (bissecção no x do mundo, medida na tela)
  if (em('01') && _lidera155) { const xm = SPx(cards.moises.m.position)[0];
    if (T === 'lideraFrente') mv('povo1', cards.moises.m.position.x + 0.4);
    if (T === 'lideraLimite') { const g = x => { mv('povo1', x); return (xm - SPx(cards.povo1.m.position)[0]) / W; };
      let lo = cards.moises.m.position.x - 2, hi = cards.moises.m.position.x; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (g(md) > 0.0499) lo = md; else hi = md; } g(hi); } }
  // AC a palma do jovem sem a concha no fim; no LIMITE: o estrangeiro que anda só 9,99% da largura
  if (em('04') && _acolhe155 && _acolhe155.kp >= 0.85) {
    if (T === 'acolheSemPalma' && _pose.jovem) _pose.jovem.concha = null;
    if (T === 'acolheLimite' && _ac155[_cena] && _ac155[_cena].x0 !== undefined) { const x0 = _ac155[_cena].x0, g = x => { mv('estr', x); return Math.abs(SPx(cards.estr.m.position)[0] - x0) / W; };
      let lo = E4[0][0], hi = E4[1][0]; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (g(md) < 0.0999) lo = md; else hi = md; } g(lo); } }
  // CL o rosto no LIMITE (ergue 0,2499 < 0,25) e sem as mãos postas no fim; e o rosto JÁ erguido no começo
  if (em('10') && _clama155 && _pose.viuva) { const Pv = _pose.viuva;
    if (T === 'clamaErgueLimite' && _clama155.k >= 0.999) Pv.ergue = 0.2499;
    if (T === 'clamaSemOra' && _clama155.k >= 0.999) Pv.ora = false;
    if (T === 'clamaJaErguido' && _clama155.k <= 1e-6) Pv.ergue = 0.3; }
  // LZ a coluna que não encosta no chão (subida 0,6 m) e no LIMITE (base a 0,1001 m); a que nasce DENTRO do quadro (topo em 0,85) e no LIMITE (topo em 0,999); uma peça NA
  //   FRENTE de Moisés; sem a poça; Moisés FORA da poça (e = 1,4) e no LIMITE (e = 1,0001); outro cartão DENTRO da poça
  if (em('03') && _luz155 && _luz155.chegou) { const ms = _luz155.ms, mexe = dy => ms.forEach(g => { g.position.y += dy; g.updateMatrixWorld(true); });
    const base = () => Math.min(...ms.map(g => g.localToWorld(V3(0, -0.5, 0)).y)), topo = () => Math.max(...ms.map(g => { const P = g.localToWorld(V3(0, 0.5, 0)); return proj(P.x, P.y, P.z)[1]; }));
    if (T === 'colunaAlta') mexe(0.6);
    if (T === 'colunaAltaLimite') mexe(0.1001 - base());
    if (T === 'colunaDentro' || T === 'colunaDentroLimite') { const alvo = T === 'colunaDentro' ? 0.85 : 0.999; let lo = -12, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; mexe(md); const v = topo(); mexe(-md); if (v < alvo) lo = md; else hi = md; } mexe(lo); }
    if (T === 'colunaFrente') { const g = ms[0], M = cards.moises.m.position; g.position.set(M.x, 1.0, M.z + 0.4); g.updateMatrixWorld(true); }
    if (T === 'colunaSemPoca') POCA_H.visible = false;
    if (T === 'luzForaPoca' || T === 'luzForaPocaLimite') { const e = T === 'luzForaPoca' ? 1.4 : 1.0001, rx = 0.75 * POCA_H.scale.x; mv('moises', POCA_H.position.x - rx * e, POCA_H.position.z); }
    if (T === 'luzOutro') P_teste('povo1', POCA_H.position.x + 0.3, POCA_H.position.z); }
  // IR sem a nuvem; a nuvem longe do rico (0,9 na tela) e no LIMITE (0,5001); a viúva no quadro da nuvem — [rev 1] no 15 (no 13 novo, do alto, a nuvem não aparece)
  //   [rev 1 · IR3] a nuvem ESCONDIDA (encolhida a nada: o centro dela segue no quadro, nenhum pixel na tela)
  if (em('15') && _ira155) {
    if (T === 'iraEscondida') { TEMP.scale.setScalar(1e-5); TEMP.updateMatrixWorld(true); }
    if (T === 'iraSemNuvem') TEMP.visible = false;
    if (T === 'iraLonge' || T === 'iraLimite') nuvemX(proj(...cards.rico.m.position.toArray())[0] + (T === 'iraLonge' ? 0.9 : 0.5001));
    if (T === 'iraOutro') P_teste('viuva', RI[0] + 0.9, RI[1]); }
  // OL sem a nuvem; a nuvem no LIMITE (x = o menor x deles − 0,1 + 0,0001)
  if (em('16') && _outroLado155) {
    if (T === 'outroSemNuvem') TEMP.visible = false;
    if (T === 'outroLimite') nuvemX(Math.min(..._outroLado155.ks.map(k => proj(...cards[k].m.position.toArray())[0])) - 0.1 + 0.0001); }
  // DV o manto ainda com o jovem no fim; no LIMITE: só no 1º quadro a partir de DV155_LIM; e (o que NÃO pode acusar) com o jovem só ANTES do limite; fora do pôr do sol
  if (em('21') && _devolve155) {
    if (T === 'devolveTarde' && t >= 50.3) _devolve155.dono = 'jovem';
    if (T === 'devolveLimite' && t >= DV155_LIM && t < DV155_LIM + 1 / 30) _devolve155.dono = 'jovem';
    if (T === 'devolveAntes' && t < DV155_LIM) _devolve155.dono = 'jovem';
    if (T === 'devolveSemSol') _sol = null; }
  // CT não deita (LIMITE: tronco −1,3999); o manto não sobe (LIMITE: cob 0,9899); acordado depois de "dormir"; já deitado no começo (LIMITE: −0,0501)
  if (em('22') && _catre155) { const C = _catre155;
    if (T === 'catreSentado' && t >= DEITA22[1] + 0.05) C.th = -1.3999;
    if (T === 'catreDescoberto' && t >= COBRE22[1] + 0.05) C.cob = 0.9899;
    if (T === 'catreAcordado' && t >= DORME22 + 0.1) C.e = 'serenoN';
    if (T === 'catreJaDeitado' && t < DEITA22[0]) C.th = -0.0501; }
  // MT o manto pequeno (× 0,4) e no LIMITE (5,99% da altura: bissecção na escala, na própria medida)
  if ((em('20') || em('21')) && visivel(MANTO_D.m)) {
    if (T === 'mantoPequeno') { MANTO_D.m.scale.setScalar(0.4); MANTO_D.m.updateMatrixWorld(true); }
    if (T === 'mantoLimite') { const h = s => { MANTO_D.m.scale.setScalar(s); MANTO_D.m.updateMatrixWorld(true); const c = caixaTela([MANTO_D.m]); return (c.y1 - c.y0) / 2; };
      let lo = 0.1, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (h(md) < 0.0599) lo = md; else hi = md; } h(lo); } }
  // P6 a pele do rico bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 abaixo da média dos outros)
  if ((T === 'peleRico' || T === 'peleRicoLimite') && em('09')) { const c0 = window._peleR || (window._peleR = ELENCO.rico.pele), base = new THREE.Color(c0), med = P6_OUT155.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / P6_OUT155.length;
    const poe = s => { ELENCO.rico.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.rico.pele) - med; };
    if (T === 'peleRico') poe(0.45); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // CZ braços cruzados com sorriso; e cruzados em quem não fecha a cara (a viúva)
  if (T === 'cruzaSorri' && em('09') && _pose.rico) _pose.rico.e = 'serenoSorri';
  if (T === 'cruzaOutro' && em('09') && _pose.viuva) { _pose.viuva.cruza = true; _cruz155.push('viuva'); }
  // ═════════ [155 rev 1] os casos do bloqueante 1 e do NB2 (cada regra: o caso que FALHA e o LIMITE EXATO por bissecção na PRÓPRIA medida) ═════════
  // IR2 a nuvem pequena (× 0,5) e no LIMITE (14,99% do quadro); cortada (levada para x 0,6 na tela) e no LIMITE (a caixa 0,0001 da largura FORA); sem a nuvem só no 1º quadro
  //   a partir de "ira" (iraTardeLimite); e o que NÃO pode acusar: sem a nuvem só ANTES de "ira" (iraAntes)
  if (em('12') && _ira155 && _ira155.area && TEMP.visible) { const S0 = TEMP.scale.clone(), esc = f => { TEMP.scale.copy(S0).multiplyScalar(f); TEMP.updateMatrixWorld(true); };
    if (t >= IR155_T - 1e-6) {
      if (T === 'iraPequena') esc(0.5);
      if (T === 'iraAreaLimite') { let lo = 0.2, hi = 1; for (let i = 0; i < 22; i++) { const md = (lo + hi) / 2; esc(md); if (areaPx155(TEMP) < 0.1499) lo = md; else hi = md; } esc(lo); }
      if (T === 'iraCortada') nuvemX(0.6);
      if (T === 'iraCortadaLimite') { const x0 = proj(TEMP.position.x, TEMP.position.y, TEMP.position.z)[0]; let lo = x0, hi = x0 + 1.5; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; nuvemX(md); if (objBorda128(TEMP) > -0.0001) lo = md; else hi = md; } nuvemX(hi); }
      if (T === 'iraTardeLimite' && t < IR155_T + 1 / 30 - 1e-6) TEMP.visible = false; }
    else if (T === 'iraAntes') TEMP.visible = false; }
  // CS a casa pequena (× 0,45 em volta da base) e no LIMITE (14,99%); no 15 a casa cortada (1,6 m para a direita) e no LIMITE (a 4,99% da borda); a casa no quadro da viúva (16)
  if (_casa155 && (em('12') || em('12') || em('15'))) { const Zc = RHZ - RH_D / 2, esc = s => { CASA_RI.scale.setScalar(s); CASA_RI.position.set(RHX * (1 - s), 0, Zc * (1 - s)); CASA_RI.updateMatrixWorld(true); };
    if (T === 'casaPequena') esc(0.45);
    if (T === 'casaAreaLimite') { let lo = 0.2, hi = 1; for (let i = 0; i < 22; i++) { const md = (lo + hi) / 2; esc(md); if (areaPx155(CASA_RI) < 0.1499) lo = md; else hi = md; } esc(lo); }
    if (em('15') && _casa155.inteira) { const mx = dx => { CASA_RI.position.set(dx, 0, 0); CASA_RI.updateMatrixWorld(true); };
      if (T === 'casaCortada') mx(1.6);
      if (T === 'casaBordaLimite') { let lo = 0, hi = 3; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; mx(md); const b = objBorda128(CASA_RI); if (b !== null && b > 0.0499) lo = md; else hi = md; } mx(hi); } } }
  if (T === 'casaNaRua' && em('16')) { CASA_RI.position.set(VI[0] - RHX, 0, -0.3); CASA_RI.updateMatrixWorld(true); }
  // AV o toldo que NÃO vira (fica no ângulo do começo) e no LIMITE (o giro que deixa a ponta a 14,99% da altura: bissecção no ângulo, na própria medida)
  if (em('15') && _avesso155 && t >= _avesso155.t1 - 1e-6) { const a1 = TOLDO_RI.rotation.x, poe = a => { TOLDO_RI.rotation.x = a; TOLDO_RI.updateMatrixWorld(true); };
    if (T === 'avessoParado') poe(_avesso155.a0);
    if (T === 'avessoLimite') { let lo = _avesso155.a0, hi = a1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; poe(md); if (avessoMov155() < 0.1499) lo = md; else hi = md; } poe(lo); } }
  // CH a chuva quase invisível (opacidade 0,1) e no LIMITE (+39,9: bissecção na opacidade, na própria medida); a chuva sobre a cabeça do rico e no LIMITE (um pingo a 0,9999
  //   do raio da cabeça, na tela)
  if ((em('12') || em('15')) && _chuva155 && visivel(CHUVA155)) { const c0 = new THREE.Color('#3e5a96'), cp = new THREE.Color(COR_CASA_RI), cor = f => GOTAS155.forEach(m => m.material.color.copy(c0).lerp(cp, f));
    const op = f => GOTAS155.forEach(m => { m.material.transparent = f < 1; m.material.opacity = f; m.children.forEach(c => { c.visible = f >= 1; }); });   // a chuva QUASE INVISÍVEL (a queixa da rodada 1)
    if (T === 'chuvaFraca') op(0.1);
    if (T === 'chuvaFracaLimite') { let lo = 0, hi = 1; for (let i = 0; i < 22; i++) { const md = (lo + hi) / 2; op(md); const c = chuvaContraste155(); if (c.med < 39.9) lo = md; else hi = md; } op(lo); }
    if (T === 'chuvaCabeca' || T === 'chuvaCabecaLimite') { const F = rostoCartao('rico'), qf = SPx(F), r = Math.abs(SPx(F.clone().add(V3(0, 0.32, 0)))[1] - qf[1]), m = GOTAS155[0], Rt = camR();
      m.rotation.z = 0; m.visible = true; m.scale.set(1, 1, 1); const at = off => { m.position.copy(F).addScaledVector(Rt, off); m.position.z -= 0.0; m.updateMatrixWorld(true); return Math.hypot(SPx(m.getWorldPosition(V3(0, 0, 0)))[0] - qf[0], SPx(m.getWorldPosition(V3(0, 0, 0)))[1] - qf[1]); };
      if (T === 'chuvaCabeca') at(0); else { let lo = 0, hi = 2; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (at(md) < 0.9999 * r) lo = md; else hi = md; } at(lo); } } }
  // PX a poça do 11 fraca (opacidade × 0,2) e no LIMITE (+39,9 na frente dos pés: bissecção na opacidade, na própria medida)
  if (em('11') && _luz155 && _luz155.chegou && POCA_H.visible) { const o0 = POCA_H.material.opacity, poe = f => { POCA_H.material.opacity = o0 * f; };
    if (T === 'pocaFraca') poe(0.2);
    if (T === 'pocaFracaLimite') { let lo = 0, hi = 1; for (let i = 0; i < 22; i++) { const md = (lo + hi) / 2; poe(md); const c = Object.values(pocaPx155(_luz155.ks)).filter(x => x !== null); if (Math.min(...c) < 39.9) lo = md; else hi = md; } poe(lo); } }
}

// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
