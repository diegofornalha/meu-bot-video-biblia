function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Ps = _pose.seco, Pr = _pose.jesus;   // [160] o corpo: o HOMEM SOZINHO no 02 (4,16–8,16; parado depois de 6,3); o corte com a MESMA pessoa: 09 → 10 (Jesus, 25,48)
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('02')) { cards.seco.m.position.x -= 1.6; cards.seco.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && _pose.jesus && Math.abs(t - 0.2) < 0.05) _pose.jesus.blink = true;
  if (T === 'fala' && em('02')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('02')) { hemi.intensity *= 1 + 4 * ease(t, 6.6, 6.9); key.intensity *= 1 + 4 * ease(t, 6.6, 6.9); skyMat.uniforms.top.value.multiplyScalar(1 + 1.5 * ease(t, 6.6, 6.9)); skyMat.uniforms.hor.value.multiplyScalar(1 + 1.5 * ease(t, 6.6, 6.9)); }   // [150] + o CÉU (no close do 02 o céu é metade do quadro e as luzes não o tocam)
  if (T === 'brilhoCorte' && em('03')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('02')) camAt([QS0[0], 0.6, QS0[1] + 2.2], [QS0[0], 0.45, QS0[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('02')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.seco.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.seco.m.position.x - Rt.x * (hw + 0.05), cards.seco.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('02')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.seco.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('02')) { cards.seco.m.material.transparent = true; cards.seco.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('02') && t > 6.6) cards.seco.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [J160[0], 1.15, J160[1]], CAM9_0 = () => pos(AL9, 20, 4.6, 0.1);   // [160] a câmera do INÍCIO do 10 (Jesus de perto), Jesus dos dois lados do corte 09 → 10 (25,48 s)   // [150] a câmera do INÍCIO do 13 (o bom e Jesus), Jesus dos dois lados do corte 12 → 13 (32,05 s)   // [148] a câmera do INÍCIO do 14 (o close de Jesus), Jesus dos dois lados do corte 13 → 14 (27,60 s)   // (139: o corte 20 → 21, a câmera do INÍCIO do 21 [rev: de cima], o REI dos dois lados, 52,45 s)
  if (T === 'tingeCorte' && em('10')) cards.jesus.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('09')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(J160[0], 0.9, J160[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('09')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('09')) orbita(0, 1, -0.21);   // [160] (o 10 começa mais perto, d 4,6: 0,21 m de lado dá o deslocamento entre 10% e 15%)
  if (T === 'jumpCutAnguloLimite' && em('09')) orbita(14.9, 1, -0.21);
  if (T === 'exprCorte' && em('10') && Pr && t < 25.88) Pr.e = 'sad';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('09')) Pr.e = 'serenoSorri'; if (em('10') && t < 25.88) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('09') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('09') && t > 25.08) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('10') && t < 25.78) Object.assign(Pr.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('02') && Ps && t > 6.6) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (o servo não tem barba: a mão no queixo)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('02') && Ps) { const D = ELENCO.seco, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('seco', 300, 400), s1 = poseCartao('seco', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('18')) { brilha('seco', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'seco') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('02') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('02') && Ps) { Ps.aj = 0.6; Ps.solas = true; }
  if (T === 'luzFrente' && em('18')) { const R0 = rostoCartao('seco'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('02') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('02') && Ps) Ps.luz = true;
  if (T === 'letra' && em('01') && _pose.jesus) _pose.jesus.perg = true;
  if (T === 'arma' && em('02') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('09') && t > 25.08) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('10') && t < 25.78) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('02') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('seco'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('02') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('seco'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('02') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('seco'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('09') && t > 25.08) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('10') && t < 25.78) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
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
  if (T === 'luzMenteFraca' && em('18') && _luzMente) _luzMente.ks.flatMap(_luzK).forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('18') && _luzMente) luzLim('seco');
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('18') && Ps && t < 45.0) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('18') && Ps && t < 45.0) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('02') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('02') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('seco'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('seco', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('02')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('02')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('02') && Ps && Math.round(t * 30) >= 199) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('seco', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('02') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('02') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('02') && Ps && t < 7.4) punW();
  if (T === 'punhosWLimite' && em('02') && Ps) { const f = Math.round(t * 30); if (f >= 199 && f <= 202) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('02') && Ps && t < 7.4) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('02') && Ps && t < 7.4) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('18') && Ps && t < 45.0) Ps.concha = 'e';   // [160] no 18 antes do gesto (a mão CAÍDA: no 02 a mão está no peito)
  if (T === 'darOmbrosLimite' && em('02') && Ps && t < 7.4) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('02') && Ps && t < 7.4) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.jesus, Pv = _pose.seco;   // [160] Jesus (à esquerda) e o homem (à direita) no 11
  if (T === 'maosDadas' && em('11') && Ph && Pv && t > 29.6) { const M = cards.jesus.m.position.clone().lerp(cards.seco.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.jesus.m.scale.x;
    const [u1, v1] = noDesenho('jesus', M, 0, 0), [u2, v2] = noDesenho('seco', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['jesus', 'seco']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra139(T, t, em);
  testeQuebra148(T, t, em);
  testeQuebra150(T, t, em);
  testeQuebra160(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 a luz atrás do homem que ora (22) SEM a subida das peças (glowSemChao desfeito: a peça de baixo do contraluz atravessa o chão) e no LIMITE (a força baixada por
  //   bissecção na própria medida até o degrau ficar em 8,0–8,3)
  if (em('17') && (T === 'glowChao' || T === 'glowChaoLimite')) { const kl = 1; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('seco', 0.47 * kl); contraluzDe('seco', 0.39 * kl);
    { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.seco.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'seco'; }   // (uma peça do contraluz ao LADO dele, à vista, com a borda de baixo ATRAVESSANDO o chão, como no render reprovado de 133)
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible), o0 = ms.map(m => m.material.opacity); let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); } }
}// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), REMAPEADOS (160: o homem no 02, o glow duro no 20, a raiva do homem no 07; antes, 150): a palma aberta no cinto no bom sozinho (02), o glow no chão do morro no 19 (e o L5 no contraluz do 17), a raiva do bom no 07 ═════════
//   (retirados por falta de cena: Q1 QUIETO — ninguém fica "quieto e de lado" nesta história —, K7, L6, A3, C1 e o PÔR DO SOL S1 — não há pôr do sol aqui)
function testeQuebra137(T, t, em) {
  const Pf = _pose.seco;
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (dobra133(1, 612)) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 435..441 = 14,50–14,70 s); o mesmo com
  //   6 quadros (naoCinto6) NÃO pode acusar
  const palmaJ = A => { Object.assign(Pf.arms, A); Pf.palmas = 'd'; Pf.palmasK = 1; };
  if (T === 'naoCinto' && em('02') && Pf && t > 6.6) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('02') && Pf) { const f = Math.round(t * 30); if (f >= 199 && f <= 205) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('02') && Pf) { const f = Math.round(t * 30); if (f >= 199 && f <= 204) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (19): uma peça de glow com o centro NA PAREDE da rua, e no LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('20')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, -0.6), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (07): o 1º filho com o rosto 'firme' (família da raiva) no "não quero"
  if (T === 'raivaFilho' && em('07') && Pf) Pf.e = 'firme';
}
// ═════════ [139] os casos das regras de 139 que valem aqui (P5, E9, OI), REMAPEADOS (150) ═════════
//   (retirados por falta de cena: AL aponta-longe, NG a negação e J9 a moldura — ninguém aponta longe nem nega com a cabeça, e não há parábola (a J9 só mede com a MOLDURA à vista) —, AG/AF a manga e o pescoço, CB cobrar, ES escolta, RO rolo, LV levanta, SA sai, K9 mesa, A13 a coroa — não há rei, mesa, rolo nem escolta)
function testeQuebra139(T, t, em) {
  const Pj = _pose.jesus, Pf = _pose.seco;
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // P5 (a pele do cartão 'servo', regra herdada que continua na AUDIT) bem mais escura e no LIMITE (30,05)
  if ((T === 'peleServo' || T === 'peleServoLimite') && em('02')) { const c0 = window._pele0 || (window._pele0 = ELENCO.servo.pele), base = new THREE.Color(c0), med = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 6;
    const poe = s => { ELENCO.servo.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.servo.pele) - med; };
    if (T === 'peleServo') poe(0.6); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // E9 Jesus com o sorriso (serenoSorri) no 14 e com os olhos a meio ('calmo') no 16
  if (T === 'jesusSorri' && em('09') && Pj) Pj.e = 'serenoSorri';
  if (T === 'jesusCalmo' && em('10') && Pj) Pj.e = 'calmo';
  // OI a palma de pé AO LADO do ombro (u 499, v 515: a reprovada como "oi") no "não" do 07; no LIMITE: o punho a 30,0x unidades além da linha do ombro
  const emNao = em('02') && Pf && t > 6.6 && t < 6.8;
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
  if (T === 'cruzaOutro' && em('02') && _pose.seco) { _pose.seco.cruza = true; _cruzados.push('seco'); }
  // P6 a pele do sacerdote bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 de luminância abaixo da média dos outros)
  if ((T === 'peleSac' || T === 'peleSacLimite') && em('02')) { const c0 = window._peleS || (window._peleS = ELENCO.sac.pele), base = new THREE.Color(c0), med = P6_OUT.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / P6_OUT.length;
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
  if (em('02')) {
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
// ═════════ [150] os casos das regras de 150 que valem aqui, REMAPEADOS (160): PL (a pele do que zomba, regra que continua na AUDIT), VC no "vira pra galera" (Jesus no 09,
//   para a ESQUERDA: dir −1), OL no "olha em volta" (Jesus no 14) e SF (sofrimento no rosto de Jesus, no 04). Retirados por falta de cena (as regras ficam na AUDIT): TU (o
//   "você" daqui é a VE de 160), ZB (zombaria), PZ (paraíso), AC (acolhido) e MD (muda)
function testeQuebra150(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  if ((T === 'peleMau' || T === 'peleMauLimite') && em('02')) { const c0 = window._peleM || (window._peleM = ELENCO.mau.pele), base = new THREE.Color(c0), med = (lumHex(ELENCO.bom.pele) + lumHex(ELENCO.jesus.pele)) / 2;
    const poe = s => { ELENCO.mau.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.mau.pele) - med; };
    if (T === 'peleMau') poe(0.45); else { const [lo] = bis(poe, -30.05, 0.2, 1); poe(lo); } }
  // VC "vira pra galera" (09, dir −1: os fariseus à esquerda): não vira (o olhar fica no homem, à direita); no LIMITE (look·dir 0,299); já começa virado e no LIMITE (0,001)
  if (em('09') && _vira150 && _pose.jesus) { const P = _pose.jesus, M = _vira150;
    if (T === 'viraNao' && t >= M.b) P.look = 0.1;
    if (T === 'viraLimite' && t >= M.b) P.look = -0.299;
    if (T === 'viraJa' && t <= M.a) P.look = -0.6;
    if (T === 'viraJaLimite' && t <= M.a) P.look = -0.001; }
  // OL "olha em volta" (14, dir +1): não olha; no LIMITE (0,299); já começa olhando, no LIMITE (0,001)
  if (em('14') && _olha150 && _pose.jesus) { const P = _pose.jesus, M = _olha150;
    if (T === 'olhaNao' && t >= M.b) P.look = -0.1;
    if (T === 'olhaLimite' && t >= M.b) P.look = 0.299;
    if (T === 'olhaJaLimite' && t <= M.a) P.look = 0.001; }
  // SF sofrimento: Jesus chorando no 04; no LIMITE: o mais brando da lista ('abatido')
  if (T === 'sofre' && em('04') && _pose.jesus) _pose.jesus.e = 'chora';
  if (T === 'sofreLimite' && em('04') && _pose.jesus) _pose.jesus.e = 'abatido';
}
// ═════════ [160] os casos das regras próprias (auditoria160), cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra160(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 50) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // FP: o fariseu 2 bem mais escuro (× 0,45 linear) e no LIMITE (a −30,05 da média dos outros); o GRUPO todo mais escuro (× 0,8) e no LIMITE (a média do grupo a −10,05)
  if (em('03') && ['peleFar', 'peleFarLimite', 'grupoFar', 'grupoFarLimite'].includes(T)) { const base = window._peleF || (window._peleF = Object.fromEntries(FP_KS.map(k => [k, ELENCO[k].pele])));
    const Lh = k => lumHex(ELENCO[k].pele), poeF = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(base[k]).multiplyScalar(f).getHexString());
    const medO = () => FP_OUT.map(Lh).reduce((a, b) => a + b, 0) / FP_OUT.length, medG = () => FP_KS.map(Lh).reduce((a, b) => a + b, 0) / FP_KS.length;
    if (T === 'peleFar') poeF(['far2'], 0.45);
    if (T === 'peleFarLimite') { const [lo] = bis(f => { poeF(['far2'], f); return Lh('far2') - medO(); }, -30.05, 0.2, 1); poeF(['far2'], lo); }
    if (T === 'grupoFar') poeF(FP_KS, 0.8);
    if (T === 'grupoFarLimite') { const [lo] = bis(f => { poeF(FP_KS, f); return medG() - medO(); }, -10.05, 0.4, 1); poeF(FP_KS, lo); } }
  // VE "vem pro meio" (06: a palma direita de Jesus para o homem, à direita): a palma recolhida para dentro do ombro; no LIMITE (o punho a 29,99 além do ombro, bissecção no
  //   próprio bracoPos); sem a concha; e o homem posto do OUTRO lado (2 m para a esquerda, na direção lateral da câmera)
  if (em('06') && _ver160 && _pose.jesus) { const P = _pose.jesus;
    if (T === 'verDentro') Object.assign(P.arms, ikBaixo(1, 380, 560));
    if (T === 'verLimite') { const fora = u => bracoPos({ ...P.arms, ...ikBaixo(1, u, 560) }, 1).mao[0] - OMBRO[1]; const [lo] = bis(fora, OI_FORA - 0.01, 386, 500); Object.assign(P.arms, ikBaixo(1, lo, 560)); }
    if (T === 'verSemConcha') P.concha = false;
    if (T === 'verLado') { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), J = cards.jesus.m.position; _ver160.P = [J.x - 2 * Rt.x, J.z - 2 * Rt.z]; } }
  // MS a mão seca: aberta (maoSeca 0) e no LIMITE (0,999) no 02; com a palma em concha no 02; e de VOLTA no 23 (depois da cura)
  if (em('02') && _pose.seco) { if (T === 'secaAberta') _pose.seco.maoSeca = 0; if (T === 'secaLimite') _pose.seco.maoSeca = 0.999; if (T === 'secaPalma') _pose.seco.concha = 'e'; }
  if (em('23') && _pose.seco && T === 'secaVolta') _pose.seco.maoSeca = 1;
  // ES "estende" (18): a mão que não chega estendida (u 100) e no LIMITE (o punho a 199,99 além do ombro); já começa estendida (a pose final no começo) e no LIMITE (60,01)
  if (em('18') && _mao160 && _pose.seco) { const P = _pose.seco, M = _mao160, foraDe = (u, v) => OMBRO[-1] - bracoPos({ ...P.arms, ...ikBaixo(-1, u, v) }, -1).mao[0];
    if (t >= M.estende[1] && t < M.ate) {
      if (T === 'estendeCurto') Object.assign(P.arms, ikBaixo(-1, 100, 525));
      if (T === 'estendeLimite') { const [, hi] = bis(u => -foraDe(u, 525), -(ES_FORA - 0.01), -30, 214); Object.assign(P.arms, ikBaixo(-1, hi, 525)); } }
    if (t <= M.estende[0]) {
      if (T === 'estendeJa') Object.assign(P.arms, { armL: QEST_E.armL, bendL: QEST_E.bendL });
      if (T === 'estendeJaLimite') { const [lo] = bis(u => -foraDe(u, 600), -(ES_INI + 0.01), 60, 214); Object.assign(P.arms, ikBaixo(-1, lo, 600)); } } }
  // LM a luz: a coluna 0,6 m acima da mão e no LIMITE (a ponta a 3,01% da largura); a coluna que nasce DENTRO do quadro (2,5 m abaixo) e no LIMITE (o topo em 0,999); a mão
  //   que abre antes da luz chegar (kd 0,9) e no LIMITE (kd 0,998)
  if (em('18') && _luz160 && _mao160) { const L = _luz160, [a, b] = _mao160.luz;
    if (t >= a && t <= b) {
      const mexe = (dy, ponta = true) => { L.ms.forEach(m => { m.position.addScaledVector(L.U, dy); m.updateMatrixWorld(true); }); if (ponta) L.ponta = L.ponta.clone().addScaledVector(L.U, dy); };
      const dPx = () => { const qh = SPx(maoW('seco', -1)), qp = SPx(pontaLuz160(L.ms)); return Math.hypot(qh[0] - qp[0], qh[1] - qp[1]) / W; };
      const topo = () => Math.max(...L.ms.map(m => { const P = m.localToWorld(V3(0, 0.5, 0)); return proj(P.x, P.y, P.z)[1]; }));
      if (T === 'luzLonge') mexe(0.6);
      if (T === 'luzLongeLimite') { const [, hi] = bis(dy => { mexe(dy); const v = dPx(); mexe(-dy); return v; }, LM_PX + 0.0001, 0, 1); mexe(hi); }
      if (T === 'luzDentro') mexe(-3.6, false);
      if (T === 'luzDentroLimite') { const [lo] = bis(dy => { mexe(dy, false); const v = topo(); mexe(-dy, false); return v; }, 0.9995, -4, 0); mexe(lo, false); } }
    if (t >= _mao160.abre[0] && t < _mao160.abre[0] + 0.2) { if (T === 'abreAntes') L.kd = 0.9; if (T === 'abreAntesLimite') L.kd = 0.998; } }
  // AB a mão que não se abre inteira (conchaKe 0,5) e no LIMITE (0,998); o rosto que continua triste
  if (em('18') && _mao160 && _pose.seco && t >= _mao160.abre[1] + 0.1 && t < 48.1) { const P = _pose.seco;
    if (T === 'abreNao') P.conchaKe = 0.5; if (T === 'abreLimite') P.conchaKe = 0.998; if (T === 'abreRosto') P.e = 'sad'; }
  // DU as duas mãos: só uma em concha; e os LIMITES (a direita 20,005 mais baixa; e fora do espelho por 30,005, puxada para dentro)
  if (em('18') && _mao160 && _pose.seco && t >= _mao160.duas) { const P = _pose.seco, A0 = { ...P.arms }, [uD, vD] = bracoPos(A0, 1).mao;
    if (T === 'duasUma') P.concha = 'e';
    if (T === 'duasAlturaLimite') { const f = dv => { Object.assign(P.arms, A0, ikBaixo(1, uD, vD + dv)); return Math.abs(bracoPos(P.arms, -1).mao[1] - bracoPos(P.arms, 1).mao[1]); }; const [, hi] = bis(f, DU_ALT + 0.005, 0, 60); f(hi); }
    if (T === 'duasSimLimite') { const f = du => { Object.assign(P.arms, A0, ikBaixo(1, uD - du, vD)); const [uE] = bracoPos(P.arms, -1).mao, [u2] = bracoPos(P.arms, 1).mao; return Math.abs((uE - 300) + (u2 - 300)); }; const [, hi] = bis(f, DU_SIM + 0.005, 0, 80); f(hi); } }
  if (em('19') && _alegra160 && _pose.seco && t >= _alegra160.desde && T === 'abreRosto') _pose.seco.e = 'sad';   // [r3] AL: o rosto que continua triste no 19
  // [r3] TR a travessia do 07: o homem posto, no fim, só a 40% do caminho (< 1/3 da largura) e no LIMITE (33,33% − 0,001%: bissecção na própria medida); um fariseu fora da sala
  if (em('07') && _trav07 && _pose.seco) { const P0 = _trav07.de || S07, Mf = M160, dx = () => { const P = cards.seco.m.position; return Math.abs(proj(P.x, 1, P.z)[0] - proj(P0[0], 1, P0[1])[0]) / 2; }, ao = s => poe('seco', lerp(P0[0], Mf[0], s), lerp(P0[1], Mf[1], s));
    if (_trav07.de && t >= _trav07.fim && T === 'travPouco') ao(0.4);
    if (_trav07.de && t >= _trav07.fim && T === 'travLimite') { const [lo] = bis(s => { ao(s); return dx(); }, 1 / 3 - 0.00001, 0, 1); ao(lo); }
    if ((T === 'travSozinho' && _trav07.de) || (T === 'travSozinhoB' && !_trav07.de)) cards[_trav07.ks[_trav07.ks.length - 1]].m.visible = false; }   // [4ª retomada] 07a: Jesus fora; 07b: o último de ks (far2) fora
  // [r3] PO a porta: a câmera 3 m para a direita (o montante sai do quadro) e no LIMITE (o montante a −0,0001 da borda: bissecção no deslocamento lateral da câmera); PF o fariseu
  //   1 andando com a cabeça de frente
  if (em('21') && _sai21) { const [x, z] = _sai21.porta, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), C0 = cam.position.clone(), mv = s => { cam.position.copy(C0).addScaledVector(Rt, s); cam.updateMatrixWorld(true); return Math.min(...[0, SG_PH].map(y => Math.min(1 - Math.abs(proj(x, y, z)[0]), 1 - Math.abs(proj(x, y, z)[1])))); };
    if (T === 'portaFora') mv(3); if (T === 'portaLimite') { const [lo] = bis(s => -mv(s), 0.0001, 0, 6); mv(lo); }
    if (T === 'perfilNao' && _sai21.pf) _sai21.pf.far1 = 0; }
  if (T === 'citaIns' && _insert && t > 5.5 && t < 6.42) _ins160 = null;   // [r3] CI: o insert sem a mão dele na palavra
  // SAEM (regra 38, a PARTIDA do audit.mjs): os fariseus andando devagar demais (0,3 m/s: < 1/3 da largura na tela)
  // SA "saem" (21): os fariseus andando devagar demais (0,3 m/s) e no LIMITE (o fariseu 1 posto, no fim, a 33,33% da largura do lugar de onde saiu: bissecção na própria medida)
  if (em('21') && _sai160 && (T === 'saemPouco' || T === 'saemLimite')) { const D0 = _sai160.de, dx = k => Math.abs(proj(cards[k].m.position.x, 1, cards[k].m.position.z)[0] - proj(D0[k][0], 1, D0[k][1])[0]) / 2;
    if (T === 'saemPouco') for (const k of ['far1', 'far2']) poe(k, D0[k][0] - 0.3 * clamp(t - QSAI21[0], 0, 2), D0[k][1]);
    else if (t >= _sai160.fim - 0.05) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), ao = s => poe('far2', D0.far2[0] - Rt.x * s, D0.far2[1] - Rt.z * s), [lo] = bis(s => { ao(s); return dx('far2'); }, 1 / 3 - 0.00001, 0, 4); ao(lo); } }
  // C1 o COCHICHO (de 137, valendo no 22): o herodiano 0,5 m mais longe e no LIMITE (a razão 1,3001, bissecção na própria medida da C1)
  if (em('22') && _cochicho && (T === 'cochichoLonge' || T === 'cochichoLimite')) { const H0 = PAT160.her1, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const razao = s => { poe('her1', H0[0] - Rt.x * s, H0[1] - Rt.z * s); const qa = SPx(rostoCartao('far1')), qb = SPx(rostoCartao('her1')), raio = k => { const a = SPx(rostoCartao(k)), b = SPx(rostoCartao(k, 150, 0)); return Math.hypot(a[0] - b[0], a[1] - b[1]); };
      return Math.hypot(qa[0] - qb[0], qa[1] - qb[1]) / (raio('far1') + raio('her1')); };
    if (T === 'cochichoLonge') razao(0.5); else { const [, hi] = bis(razao, COCHICHO_MAX + 0.0001, 0, 0.5); razao(hi); } }
}

// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;

