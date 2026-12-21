function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Ps = _pose.sad1, Pr = _pose.jesus;   // [150] o corpo: o SAD157.sad1 SOZINHO no 02 (2,95–5,40; parado depois de 4,2); o corte com a MESMA pessoa: 12 → 13 (Jesus, 32,05)
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('03')) { cards.sad1.m.position.x -= 1.6; cards.sad1.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('03') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('03') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('03') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && _pose.jesus && Math.abs(t - 0.2) < 0.05) _pose.jesus.blink = true;
  if (T === 'fala' && em('03')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('03')) { hemi.intensity *= 1 + 4 * ease(t, 4.4, 4.7); key.intensity *= 1 + 4 * ease(t, 4.4, 4.7); skyMat.uniforms.top.value.multiplyScalar(1 + 1.5 * ease(t, 4.4, 4.7)); skyMat.uniforms.hor.value.multiplyScalar(1 + 1.5 * ease(t, 4.4, 4.7)); }   // [150] + o CÉU (no close do 02 o céu é metade do quadro e as luzes não o tocam)
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('03')) camAt([SAD157.sad1[0], 0.6, SAD157.sad1[1] + 2.2], [SAD157.sad1[0], 0.45, SAD157.sad1[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('03')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.sad1.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.sad1.m.position.x - Rt.x * (hw + 0.05), cards.sad1.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('03')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.sad1.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('03')) { cards.sad1.m.material.transparent = true; cards.sad1.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('03') && t > 4.4) cards.sad1.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [JE157[0], 1.2, JE157[1]], CAM9_0 = () => pos(AL9, -5, 3.3, -0.05);   // [157] a câmera do INÍCIO do 11 (o close de Jesus), Jesus dos dois lados do corte 10 → 11 (27,50 s)
  if (T === 'tingeCorte' && em('11')) cards.jesus.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('10')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(JE157[0], 0.9, JE157[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('10')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('10')) orbita(0, 1, -0.15);   // [157] no close (d 3,3) 0,15 m de lado = 10–15% da tela
  if (T === 'jumpCutAnguloLimite' && em('10')) orbita(14.9, 1, -0.15);
  if (T === 'exprCorte' && em('11') && Pr && t < 27.9) Pr.e = 'sad';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('10')) Pr.e = 'serenoSorri'; if (em('11') && t < 27.9) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('10') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('10') && t > 27.1) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('11') && t < 27.8) Object.assign(Pr.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('03') && Ps && t > 4.4) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (o servo não tem barba: a mão no queixo)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('03') && Ps) { const D = ELENCO.sad1, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('sad1', 300, 400), s1 = poseCartao('sad1', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('03') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('16')) { brilha('doutor', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'doutor') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('03') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('03') && Ps) { Ps.aj = 0.6; Ps.solas = true; }
  if (T === 'luzFrente' && em('16')) { const R0 = rostoCartao('doutor'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('03') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('03') && Ps) Ps.luz = true;
  if (T === 'letra' && em('01') && _pose.jesus) _pose.jesus.perg = true;
  if (T === 'arma' && em('03') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('10') && t > 27.1) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('11') && t < 27.8) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('03') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('sad1'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('03') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('sad1'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('03') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('sad1'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('10') && t > 27.1) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('11') && t < 27.8) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // (B8 a lamparina: retirado — não há casa nem lamparina nesta história; a regra fica na AUDIT)

  // ═════════ [128] as regras de 128 que valem aqui (K3, L1, M1, C2, T2), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  // L1: a luz atrás do homem que ora (22) a 15% e o caso no LIMITE: o fator achado por bissecção no próprio pixel (luzContraste128) que deixa o melhor ponto em 39,5–40 (< 40)
  const _luzK = k => Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  // (139: as luzes de TODOS os do _luzMente baixam juntas — a luz de Jesus também soma no halo de Pedro, como a AUDIT mede: luzContraste128 com a lista inteira)
  const luzLim = k => { const ms = _luzMente.ks.flatMap(_luzK), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzContraste128(_luzMente.ks)[k]; if (v == null) break; if (v < LUZ_CONTRASTE - 0.5) lo = md; else hi = md; } poe(lo); };
    // (L1 luzMente: retirado — nenhuma luz ATRÁS de alguém nesta história; a regra fica na AUDIT)
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('03') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('03') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('03') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('03') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('sad1'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('sad1', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('03')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('03')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('03') && Ps && Math.round(t * 30) >= 132) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('sad1', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('03') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('03') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('03') && Ps && t < 5.2) punW();
  if (T === 'punhosWLimite' && em('03') && Ps) { const f = Math.round(t * 30); if (f >= 132 && f <= 135) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('03') && Ps && t < 5.2) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('03') && Ps && t < 5.2) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('03') && Ps && t < 5.2) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('03') && Ps && t < 5.2) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('03') && Ps && t < 5.2) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.jesus, Pv = _pose.doutor;   // [157] Jesus (à esquerda) e o doutor (à direita) no 07
  if (T === 'maosDadas' && em('07') && Ph && Pv && t > 17.0) { const M = cards.jesus.m.position.clone().lerp(cards.doutor.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.jesus.m.scale.x;
    const [u1, v1] = noDesenho('jesus', M, 0, 0), [u2, v2] = noDesenho('doutor', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['jesus', 'doutor']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra139(T, t, em);
  testeQuebra148(T, t, em);
  testeQuebra157(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 a luz atrás do homem que ora (22) SEM a subida das peças (glowSemChao desfeito: a peça de baixo do contraluz atravessa o chão) e no LIMITE (a força baixada por
  //   bissecção na própria medida até o degrau ficar em 8,0–8,3)
  if (em('15') && (T === 'glowChao' || T === 'glowChaoLimite')) { const kl = 1; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('doutor', 0.47 * kl); contraluzDe('doutor', 0.39 * kl);
    { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.doutor.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'doutor'; }   // (uma peça do contraluz ao LADO dele, à vista, com a borda de baixo ATRAVESSANDO o chão, como no render reprovado de 133)
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible), o0 = ms.map(m => m.material.opacity); let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); } }
}// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), REMAPEADOS (150): a palma aberta no cinto no bom sozinho (02), o glow no chão do morro no 19 (e o L5 no contraluz do 17), a raiva do bom no 07 ═════════
//   (retirados por falta de cena: Q1 QUIETO — ninguém fica "quieto e de lado" nesta história —, K7, L6, A3, C1 e o PÔR DO SOL S1 — não há pôr do sol aqui)
function testeQuebra137(T, t, em) {
  const Pf = _pose.sad1;
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (dobra133(1, 612)) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 435..441 = 14,50–14,70 s); o mesmo com
  //   6 quadros (naoCinto6) NÃO pode acusar
  const palmaJ = A => { Object.assign(Pf.arms, A); Pf.palmas = 'd'; Pf.palmasK = 1; };
  if (T === 'naoCinto' && em('03') && Pf && t > 4.4) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('03') && Pf) { const f = Math.round(t * 30); if (f >= 132 && f <= 138) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('03') && Pf) { const f = Math.round(t * 30); if (f >= 132 && f <= 137) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (19): uma peça de glow com o centro NA PAREDE da rua, e no LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('15')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, -0.6), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (07): o 1º filho com o rosto 'firme' (família da raiva) no "não quero"
  if (T === 'raivaFilho' && em('07') && _pose.doutor) _pose.doutor.e = 'firme';   // [157] o doutor na pergunta (07)
}
// ═════════ [139] os casos das regras de 139 que valem aqui (P5, E9, OI), REMAPEADOS (150) ═════════
//   (retirados por falta de cena: AL aponta-longe, NG a negação e J9 a moldura — ninguém aponta longe nem nega com a cabeça, e não há parábola (a J9 só mede com a MOLDURA à vista) —, AG/AF a manga e o pescoço, CB cobrar, ES escolta, RO rolo, LV levanta, SA sai, K9 mesa, A13 a coroa — não há rei, mesa, rolo nem escolta)
function testeQuebra139(T, t, em) {
  const Pj = _pose.jesus, Pf = _pose.sad1;
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // P5 (a pele do cartão 'servo', regra herdada que continua na AUDIT) bem mais escura e no LIMITE (30,05)
  if ((T === 'peleServo' || T === 'peleServoLimite') && em('03')) { const c0 = window._pele0 || (window._pele0 = ELENCO.servo.pele), base = new THREE.Color(c0), med = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 6;
    const poe = s => { ELENCO.servo.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.servo.pele) - med; };
    if (T === 'peleServo') poe(0.6); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // E9 Jesus com o sorriso (serenoSorri) no 14 e com os olhos a meio ('calmo') no 16
  if (T === 'jesusSorri' && em('08') && Pj) Pj.e = 'serenoSorri';
  if (T === 'jesusCalmo' && em('13') && Pj) Pj.e = 'calmo';
  // OI a palma de pé AO LADO do ombro (u 499, v 515: a reprovada como "oi") no "não" do 07; no LIMITE: o punho a 30,0x unidades além da linha do ombro
  const emNao = em('03') && Pf && t > 4.4 && t < 4.6;
  if (T === 'naoOi' && emNao) { Object.assign(Pf.arms, ikBaixo(1, 499, 515)); Pf.palmas = 'd'; Pf.palmasK = 1; }
  if (T === 'naoOiLimite' && emNao) { Pf.palmas = 'd'; Pf.palmasK = 1; const f = u => { Object.assign(Pf.arms, ikBaixo(1, u, 532)); return bracoPos(Pf.arms, 1).mao[0] - OMBRO[1]; };
    let lo = 386, hi = 470; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (f(md) > OI_FORA) hi = md; else lo = md; } f(hi); }
}
// ═════════ [148] os casos das regras próprias (auditoria148), cada uma com o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra148(T, t, em) {
  const Rt = () => V3(1, 0, 0).applyQuaternion(cam.quaternion);
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // (VA, NV, AR, LZ e o CZ com sorriso/olhos fechados: retirados — não há vinha, caminhada, sacerdote de braços cruzados nem luz do Reino nesta história; as regras ficam na AUDIT)
  // CZ braços cruzados com sorriso (o sacerdote serenoSorri) e com os olhos fechados ('sereno'); e no 2º filho (quem não desconfia)
  if (T === 'cruzaOutro' && em('03') && _pose.sad1) { _pose.sad1.cruza = true; _cruzados.push('sad1'); }
  // P6 a pele do sacerdote bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 de luminância abaixo da média dos outros)
  if ((T === 'peleSac' || T === 'peleSacLimite') && em('03')) { const c0 = window._peleS || (window._peleS = ELENCO.sac.pele), base = new THREE.Color(c0), med = P6_OUT.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / P6_OUT.length;
    const poe = s => { ELENCO.sac.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.sac.pele) - med; };
    if (T === 'peleSac') poe(0.45); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // GR grupo marcado pela pele: os humildes todos mais escuros (× 0,6 linear) e no LIMITE (média dos humildes a 10,0x abaixo da dos sacerdotes); a FAMÍLIA toda mais clara
  //   (× 1,25) e no LIMITE (a diferença entre grupos logo acima de 10); a variedade só de um lado: nenhum sacerdote abaixo da mediana / nenhum humilde acima dela, e os LIMITES
  //   (o sacerdote escuro / o humilde claro levados até o primeiro valor que já não passa)
  const grM = g => GR_G[g].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / GR_G[g].length;
  const grMed = () => { const v = GR_ELENCO.map(k => lumHex(ELENCO[k].pele)).sort((a, b) => a - b); return (v[4] + v[5]) / 2; };
  const grBase = window._grBase || (window._grBase = Object.fromEntries(GR_ELENCO.map(k => [k, ELENCO[k].pele])));
  const grPoe = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(grBase[k]).multiplyScalar(f).getHexString());
  const grBis = (lo, hi, ok) => { for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ok(md)) lo = md; else hi = md; } return [lo, hi]; };
  if (em('03')) {
    if (T === 'grupoEscuro') grPoe(GR_G.humildes, 0.6);
    if (T === 'grupoEscuroLimite') { const [, hi] = grBis(1, 0.5, f => { grPoe(GR_G.humildes, f); return grM('humildes') - grM('sacerdotes') >= -10; }); grPoe(GR_G.humildes, hi); }
    if (T === 'grupoClaro') grPoe(GR_G.familia, 1.25);
    if (T === 'grupoClaroLimite') { const dif = () => { const v = Object.keys(GR_G).map(grM); return Math.max(...v) - Math.min(...v); }; const [, hi] = grBis(1, 1.5, f => { grPoe(GR_G.familia, f); return dif() <= 10; }); grPoe(GR_G.familia, hi); }
    if (T === 'semSacEscuro') grPoe(['sac'], 1.8);
    if (T === 'semSacEscuroLimite') { const [, hi] = grBis(1, 1.6, f => { grPoe(['sac'], f); return GR_G.sacerdotes.some(k => lumHex(ELENCO[k].pele) < grMed()); }); grPoe(['sac'], hi); }
    if (T === 'semHumClaro') grPoe(['povo1'], 0.7);
    if (T === 'semHumClaroLimite') { const [, hi] = grBis(1, 0.6, f => { grPoe(['povo1'], f); return GR_G.humildes.some(k => lumHex(ELENCO[k].pele) > grMed()); }); grPoe(['povo1'], hi); }
  }
  // (LZ: retirado — a poça e a coluna do PARAÍSO têm as regras próprias de 150, PZ)
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
// ═════════ [157] os casos das regras que valem aqui com os planos da 157: VC/OL/PZ/SF de 150 (REMAPEADOS) e as regras próprias CH/JT/AP/LF/PE (auditoria157), cada uma
//   com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra: regra 140)
//   (retirados por falta de cena: PL a pele do que zomba, TU o "você", ZB a zombaria, AC o acolhido, MD o "muda" — não há ladrões, zombaria nem contraluz nesta
//   história; as regras ficam na AUDIT)
function testeQuebra157(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // VC "vira o rosto" (Jesus no 11, para a ESQUERDA: dir −1): não vira; no LIMITE (look·dir 0,299 < 0,3); já começa virado e no LIMITE (look·dir 0,001 > 0)
  if (em('11') && _vira150 && _pose.jesus) { const P = _pose.jesus, M = _vira150;
    if (T === 'viraNao' && t >= M.b) P.look = 0.1;
    if (T === 'viraLimite' && t >= M.b) P.look = -0.299;
    if (T === 'viraJa' && t <= M.a) P.look = -0.6;
    if (T === 'viraJaLimite' && t <= M.a) P.look = -0.001; }
  // OL "acaba de ver" (o ancião da galera no 02, para a DIREITA): não olha; no LIMITE (0,299); já começa olhando, no LIMITE (0,001)
  if (em('02') && _olha150 && _pose.povo1) { const P = _pose.povo1, M = _olha150;
    if (T === 'olhaNao' && t >= M.b) P.look = -0.1;
    if (T === 'olhaLimite' && t >= M.b) P.look = 0.299;
    if (T === 'olhaJaLimite' && t <= M.a) P.look = 0.001; }
  // PZ a luz de "amar a Deus" só como luz (no 14, a galera dentro dela): uma peça REDONDA acesa no céu; a luz no corpo do ancião; a coluna com uma peça a menos; a coluna
  //   que não encosta no chão (+0,6 m) e no LIMITE (base a 0,1001); a que nasce DENTRO do quadro (topo 0,85) e no LIMITE (0,999); o ancião fora da parte cheia (e 0,8) e no
  //   LIMITE (0,6001); a poça fraca (× 0,2) e no LIMITE (a menor das medidas logo abaixo de 40); sem a poça
  if (em('14') && _paraiso) {
    if (T === 'paraisoDisco') glowT('q', POCA157.c[0], 3.2, -1.2, 0.9, 0.5);
    if (T === 'paraisoCorpo') luzAtras('povo1', 0.47);
    const col = POOLS.p.filter(g => g.visible && g.userData.paraiso), mexe = dy => col.forEach(g => { g.position.y += dy; g.updateMatrixWorld(true); });
    const base = () => Math.min(...col.map(g => g.localToWorld(V3(0, -0.5, 0)).y)), topo = () => Math.max(...col.map(g => { const P = g.localToWorld(V3(0, 0.5, 0)); return proj(P.x, P.y, P.z)[1]; }));
    if (col.length && T === 'paraisoFalta') col[col.length - 1].visible = false;
    if (col.length && T === 'paraisoAlta') mexe(0.6);
    if (col.length && T === 'paraisoAltaLimite') mexe(0.1001 - base());
    if (col.length && (T === 'paraisoDentro' || T === 'paraisoDentroLimite')) { const alvo = T === 'paraisoDentro' ? 0.85 : 0.999; let lo = -8, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; mexe(md); const v = topo(); mexe(-md); if (v < alvo) lo = md; else hi = md; } mexe(hi); if (topo() > alvo) mexe(lo - hi); }
    const naE = e => { const rx = 0.75 * POCA_H.scale.x, rz = 0.75 * POCA_H.scale.y, a = Math.PI / 2 + 0.25; poe('povo1', POCA_H.position.x + rx * e * Math.cos(a), POCA_H.position.z + rz * e * Math.sin(a)); };
    if (T === 'paraisoFora') naE(0.8);
    if (T === 'paraisoForaLimite') naE(0.6001);
    const o0 = POCA_H.material.opacity;
    if (T === 'paraisoFraca') POCA_H.material.opacity = o0 * 0.2;
    if (T === 'paraisoFracaLimite') { const mn = () => Math.min(...GALERA157.map(k => pocaNaFrente(k) ?? 999)); let lo = 0, hi = 1;
      for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; POCA_H.material.opacity = o0 * md; if (mn() < POCA_CONTRASTE) lo = md; else hi = md; } POCA_H.material.opacity = o0 * lo; }
    if (T === 'paraisoSemPoca') POCA_H.visible = false; }
  // SF sofrimento à vista: Jesus chorando no 03; no LIMITE: o mais brando da lista ('abatido')
  if (T === 'sofre' && em('03') && _pose.jesus) _pose.jesus.e = 'chora';
  if (T === 'sofreLimite' && em('03') && _pose.jesus) _pose.jesus.e = 'abatido';
  // CH "chega" (06): o doutor termina onde começou (0%); no LIMITE: posto no fim da ação de modo que a travessia NA TELA fique em 33,32% (< 1/3), bissecção na própria medida
  if (em('06') && _chega157 && t >= _chega157.b && _pose.doutor) { const z = _ch157[_cena], P0 = DOU07q[0], P1 = DOU07q[1], m = cards.doutor.m;
    if (T === 'chegaParado') poe('doutor', ...P0);
    if (T === 'chegaLimite' && z && z.ini !== null) { const g = k => { poe('doutor', lerp(P0[0], P1[0], k), lerp(P0[1], P1[1], k)); return (z.ini - SPx(m.position)[0]) / W; };
      const [lo] = bis(g, CH_MIN - 0.0001, 0, 1); g(lo); } }
  // JT "se juntam" (04): o sacerdote e o ancião ficam onde estavam; no LIMITE: o sacerdote chega só 3,99% mais perto (< 4%), bissecção na própria medida
  if (em('04') && _junta157 && t >= _junta157.b && _pose.sac) { const z = _jt157[_cena];
    if (T === 'juntaParado') { poe('sac', ...FAR0q.sac); poe('sabio', ...FAR0q.sabio); }
    if (T === 'juntaLimite' && z && z.sac !== undefined) { const xa = SPx(cards.doutor.m.position)[0], g = k => { poe('sac', lerp(FAR0q.sac[0], FAR1q.sac[0], k), lerp(FAR0q.sac[1], FAR1q.sac[1], k)); return z.sac - Math.abs(SPx(cards.sac.m.position)[0] - xa) / W; };
      const [lo] = bis(g, JT_MIN - 0.0001, 0, 1); g(lo); } }
  // AP "mandam" (04, o 05 da r2): o sacerdote com o braço caído (a mão longe da linha ombro → Jesus); no LIMITE: o punho deslizado (u, mesma v da pose aprovada) até o desvio ficar em
  //   30,01° (> 30), bissecção na própria medida
  // [r3] o "mandam" está no 04 (o 05 da r2 fundido nele)
  if (em('04') && _aponta157 && t >= _aponta157.desde && _pose.sac) { const P = _pose.sac, A = _aponta157;
    const desvio = arms => { const b = bracoPos(arms, A.sd), S = SPx(poseCartao('sac', ...b.sh)), M = SPx(poseCartao('sac', ...b.mao)), Tt = SPx(V3(A.alvo[0], 1.45, A.alvo[1]));
      return Math.abs(((Math.atan2(M[1] - S[1], M[0] - S[0]) - Math.atan2(Tt[1] - S[1], Tt[0] - S[0])) * 180 / Math.PI + 540) % 360 - 180); };
    if (T === 'apontaBaixo') Object.assign(P.arms, { armL: SOLTO_O.armL, bendL: SOLTO_O.bendL });
    if (T === 'apontaLimite') { const f = v => desvio({ ...P.arms, ...ikBaixo(-1, 55, v) }); const [, hi] = bis(f, AP_DESVIO + 0.01, 505, 640); Object.assign(P.arms, ikBaixo(-1, 55, hi)); } }
  // LF a luz FICA (12): sem a poça; a poça deslocada 1,01 cm (o LIMITE: > 1 cm); a coluna com uma peça a menos (o limite da contagem é inteiro: 11 de 12)
  if (em('12') && t >= LUZ10q[1]) { const col = POOLS.p.filter(g => g.visible && g.userData.luzDe === 'deus');
    if (T === 'luzFicaSem') POCA_H.visible = false;
    if (T === 'luzFicaLimite') POCA_H.position.x += 0.0101;
    if (T === 'luzFicaColuna' && col.length) col[0].visible = false; }
  // PE pele: os que testam todos mais escuros (× 0,6 linear); no LIMITE: o fator achado por bissecção até a diferença das médias ficar logo abaixo de 0 (o hex de 8 bits); o sad1 o mais moreno do
  //   elenco (× 0,6) e no LIMITE (o sad1 0,01 abaixo do fiel, o mais moreno da galera)
  if (em('03') && /^pele(Testam|Moreno)/.test(T)) { const base = window._pe157 || (window._pe157 = Object.fromEntries(PE_TODOS.map(k => [k, ELENCO[k].pele])));
    const poeF = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(base[k]).multiplyScalar(f).getHexString());
    const med = ks => ks.reduce((a, k) => a + lumHex(ELENCO[k].pele), 0) / ks.length;
    if (T === 'peleTestam') poeF(PE_TESTAM, 0.6);
    if (T === 'peleTestamLimite') { let lo = 0.5, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeF(PE_TESTAM, md); if (med(PE_TESTAM) - med(PE_GALERA) < 0) lo = md; else hi = md; } poeF(PE_TESTAM, lo); }   // (o hex de 8 bits: o valor mais perto de zero que ainda fica abaixo dele)
    if (T === 'peleMoreno') poeF(['sad1'], 0.6);
    if (T === 'peleMorenoLimite') { const alvo = lumHex(ELENCO.fiel.pele) - 0.01; let lo = 0.3, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeF(['sad1'], md); if (lumHex(ELENCO.sad1.pele) < alvo) lo = md; else hi = md; } poeF(['sad1'], lo); } }
  // TL troca de lugar no corte 04 → 06 (r3; era 05 → 06; a câmera quase igual: Δ 14°): o doutor TROCADO com o sacerdote no fim do 04 (o doutor à esquerda da tela, como a falha do r1: ele pula
  //   para a direita no 06); no LIMITE: no 1º quadro do 06 o doutor deslizado para a esquerda até o x dele na tela ficar EXATAMENTE 15% da largura longe do x do fim do 05
  //   (bissecção na PRÓPRIA medida da regra, o lado ≥ 15%: precisa falhar); e o de 14,99% (trocaLugarDentro) que NÃO pode acusar
  // [r3] o 05 da r2 foi fundido no 04: o corte é 04 → 06 (13,70; a mesma câmera de antes dos dois lados: Δ 14°). A troca vale no fim do 04 (≥ 13,0)
  const TL_TROCA = ['trocaLugar', 'trocaLugarAngulo', 'trocaLugarAnguloLimite', 'trocaLugarTamanho'];
  if (TL_TROCA.includes(T) && em('04') && t >= 13.0 && _pose.sac && _pose.doutor) { poe('doutor', ...FAR1q.sac); poe('sac', ...FAR1q.doutor); }
  // [r3 · regra 140] os PORTÕES que isentam a TL no limite exato, com a troca do r1 (o doutor pula ~57% da largura): no 1º quadro do 06 a câmera dele girada em volta
  //   do alvo até o Δ de ângulo ficar em 14,99° (trocaLugarAngulo) e no MAIOR valor abaixo de 15° (trocaLugarAnguloLimite: o log mostra 15.00°), ou afastada até o
  //   Δ de tamanho do doutor ficar no MAIOR valor abaixo de 1/3 (trocaLugarTamanho: 33.33%) — bissecção na PRÓPRIA medida da TL (snapJC). Os três PRECISAM falhar.
  if (TL_TROCA.slice(1).includes(T) && em('06') && _snapA157 && _snapA157.cena.startsWith('04') && _snapA157.ks.doutor) {
    const A = _snapA157, al = CAM06q.al, dAng = () => Math.abs(((snapJC().cy - A.cy + 540) % 360) - 180), dAlt = () => { const a = A.ks.doutor, b = snapJC().ks.doutor; return Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)); };
    if (T === 'trocaLugarTamanho') { const g = d => { camAt(pos(al, 0, d, -0.05), al, 36, false); return dAlt(); }; const [lo] = bis(g, TL_ESC, CAM06q.d, 30); g(lo); }
    else { const y0 = -A.cy, g = d => { camAt(pos(al, y0 - d, CAM06q.d, -0.05), al, 36, false); return dAng(); }; const [lo] = bis(g, T === 'trocaLugarAngulo' ? 14.99 : TL_ANG, 0, 30); g(lo); } }
  if ((T === 'trocaLugarLimite' || T === 'trocaLugarDentro') && em('06') && _snapA157 && _snapA157.cena.startsWith('04') && _snapA157.ks.doutor && _pose.doutor) {
    const A = _snapA157.ks.doutor, x0 = cards.doutor.m.position.clone(), f = d => { poe('doutor', x0.x - d, x0.z); const M = poseCartao('doutor', 300, 560), q = proj(M.x, M.y, M.z); return tlDx157(A, { x: q[0] }); };
    const [lo, hi] = bis(f, T === 'trocaLugarLimite' ? TL_MAX : TL_MAX - 0.0001, 0, 2.5); f(T === 'trocaLugarLimite' ? hi : lo); }
}
