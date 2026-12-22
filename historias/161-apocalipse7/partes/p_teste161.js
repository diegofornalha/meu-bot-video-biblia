function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Ps = _pose.joaoap, Pr = _pose.joaoap;   // [161] REMAPEADO: o corpo: JOÃO SOZINHO no 02 (3,64–5,66; o rosto vira em 5,15–5,55, o corpo parado); o corte com a MESMA pessoa: 01 → 02 (João, 3,64)
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('02')) { cards.joaoap.m.position.x -= 1.6; cards.joaoap.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && _pose.joaoap && Math.abs(t - 0.2) < 0.05) _pose.joaoap.blink = true;
  if (T === 'fala' && em('02')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('02')) { hemi.intensity *= 1 + 4 * ease(t, 5.14, 5.44); key.intensity *= 1 + 4 * ease(t, 5.14, 5.44); skyMat.uniforms.top.value.multiplyScalar(1 + 1.5 * ease(t, 5.14, 5.44)); skyMat.uniforms.hor.value.multiplyScalar(1 + 1.5 * ease(t, 5.14, 5.44)); }   // [150] + o CÉU (no close do 02 o céu é metade do quadro e as luzes não o tocam)
  if (T === 'brilhoCorte' && em('05')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('02')) camAt([JOP[0], 0.6, JOP[1] + 2.2], [JOP[0], 0.45, JOP[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('02')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.joaoap.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.joaoap.m.position.x - Rt.x * (hw + 0.05), cards.joaoap.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('02')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.joaoap.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('02')) { cards.joaoap.m.material.transparent = true; cards.joaoap.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('02') && t > 5.14) cards.joaoap.m.material.color.set('#c0a080');
  if (T === 'tingeVeu' && em('21') && t > 46.0) cards.ser1.m.material.color.set('#c0a080');   // [v164 r3] a COR DO ROSTO medida no véu de luz (ser vivente) também acusa
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [JOP[0], 1.2, JOP[1]], CAM9_0 = () => pos(AL9, 28, 3.7, -0.45);   // [159] a câmera do INÍCIO do 02 (Daniel de perto), Daniel dos dois lados do corte 01 → 02 (2,90 s)
  if (T === 'tingeCorte' && em('02')) cards.joaoap.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('01')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(JOP[0], 0.9, JOP[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('01')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('01')) orbita(0, 1, -0.16);   // [159] no close do 02 (d 3,7) 0,16 m já dá 10–15% na tela
  if (T === 'jumpCutAnguloLimite' && em('01')) orbita(14.9, 1, -0.16);
  if (T === 'exprCorte' && em('02') && Pr && t < 4.04) Pr.e = 'sad';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('01')) Pr.e = 'serenoSorri'; if (em('02') && t < 4.04) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('01') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('01') && t > 3.24) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('02') && t < 3.94) Object.assign(Pr.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('02') && Ps && t > 5.14) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (o servo não tem barba: a mão no queixo)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('02') && Ps) { const D = ELENCO.joaoap, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('joaoap', 300, 400), s1 = poseCartao('joaoap', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('01')) { brilha('joaoap', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'joaoap') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('02') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('02') && Ps) { Ps.aj = 0.6; Ps.solas = true; }
  if (T === 'luzFrente' && em('01')) { const R0 = rostoCartao('joaoap'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('02') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('02') && Ps) Ps.luz = true;
  if (T === 'letra' && em('01') && _pose.joaoap) _pose.joaoap.perg = true;
  if (T === 'arma' && em('02') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('01') && t > 3.24) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('02') && t < 3.94) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('02') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('joaoap'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('02') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('joaoap'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('02') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('joaoap'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('01') && t > 3.24) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('02') && t < 3.94) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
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
  // [161] (L1 luzMente: retirado — nenhum plano desta história liga o _luzMente; a regra fica na AUDIT)
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('02') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('02') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('joaoap'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('joaoap', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('02')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('02')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('02') && Ps && Math.round(t * 30) >= 154) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('joaoap', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('02') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('02') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('02') && Ps && t < 5.66) punW();
  if (T === 'punhosWLimite' && em('02') && Ps) { const f = Math.round(t * 30); if (f >= 154 && f <= 157) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('02') && Ps && t < 5.66) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('02') && Ps && t < 5.66) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('02') && Ps && t < 5.66) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('02') && Ps && t < 5.66) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('02') && Ps && t < 5.66) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.joaoap, Pv = _pose.an4;   // [161] João (à esquerda) e o ancião (à direita) no 24, ANTES do toque
  if (T === 'maosDadas' && em('24') && Ph && Pv && t > 57.0 && t < 58.3) { const M = cards.joaoap.m.position.clone().lerp(cards.an4.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.joaoap.m.scale.x;
    const [u1, v1] = noDesenho('joaoap', M, 0, 0), [u2, v2] = noDesenho('an4', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['joaoap', 'an4']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra139(T, t, em);
  testeQuebra148(T, t, em);
  testeQuebra150(T, t, em);
  testeQuebra161(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 a luz atrás do homem que ora (22) SEM a subida das peças (glowSemChao desfeito: a peça de baixo do contraluz atravessa o chão) e no LIMITE (a força baixada por
  //   bissecção na própria medida até o degrau ficar em 8,0–8,3)
  if (em('01') && (T === 'glowChao' || T === 'glowChaoLimite')) { const kl = 1; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('joaoap', 0.47 * kl); contraluzDe('joaoap', 0.39 * kl);
    { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.joaoap.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'joaoap'; }   // (uma peça do contraluz ao LADO dele, à vista, com a borda de baixo ATRAVESSANDO o chão, como no render reprovado de 133)
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible), o0 = ms.map(m => m.material.opacity); let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); } }
}// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), REMAPEADOS (150): a palma aberta no cinto no bom sozinho (02), o glow no chão do morro no 19 (e o L5 no contraluz do 17), a raiva do bom no 07 ═════════
//   (retirados por falta de cena: Q1 QUIETO — ninguém fica "quieto e de lado" nesta história —, K7, L6, A3, C1 e o PÔR DO SOL S1 — não há pôr do sol aqui)
function testeQuebra137(T, t, em) {
  const Pf = _pose.joaoap, Pa = _pose.an4;
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (dobra133(1, 612)) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 435..441 = 14,50–14,70 s); o mesmo com
  //   6 quadros (naoCinto6) NÃO pode acusar
  const palmaJ = A => { Object.assign(Pf.arms, A); Pf.palmas = 'd'; Pf.palmasK = 1; };
  if (T === 'naoCinto' && em('02') && Pf && t > 5.14) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('02') && Pf) { const f = Math.round(t * 30); if (f >= 154 && f <= 160) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('02') && Pf) { const f = Math.round(t * 30); if (f >= 154 && f <= 159) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (19): uma peça de glow com o centro NA PAREDE da rua, e no LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('24')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, -0.6), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (07): o 1º filho com o rosto 'firme' (família da raiva) no "não quero"
  if (T === 'raivaFilho' && em('24') && Pa) Pa.e = 'firme';   // [161] o ancião no 24
}
// ═════════ [139] os casos das regras de 139 que valem aqui (P5, E9, OI), REMAPEADOS (150) ═════════
//   (retirados por falta de cena: AL aponta-longe, NG a negação e J9 a moldura — ninguém aponta longe nem nega com a cabeça, e não há parábola (a J9 só mede com a MOLDURA à vista) —, AG/AF a manga e o pescoço, CB cobrar, ES escolta, RO rolo, LV levanta, SA sai, K9 mesa, A13 a coroa — não há rei, mesa, rolo nem escolta)
function testeQuebra139(T, t, em) {
  const Pj = _pose.rei, Pf = _pose.joaoap;   // [159] a E9 vale para o REI (o sorriso proibido): o rei do 06 e o do 34
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // P5 (a pele do cartão 'servo', regra herdada que continua na AUDIT) bem mais escura e no LIMITE (30,05)
  if ((T === 'peleServo' || T === 'peleServoLimite') && em('02')) { const c0 = window._pele0 || (window._pele0 = ELENCO.servo.pele), base = new THREE.Color(c0), med = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 6;
    const poe = s => { ELENCO.servo.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.servo.pele) - med; };
    if (T === 'peleServo') poe(0.6); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // E9 Jesus com o sorriso (serenoSorri) no 14 e com os olhos a meio ('calmo') no 16
  // [161] (E9: retirado — não há rei nem Jesus nesta história; a regra fica na AUDIT)
  // OI a palma de pé AO LADO do ombro (u 499, v 515: a reprovada como "oi") no "não" do 07; no LIMITE: o punho a 30,0x unidades além da linha do ombro
  const emNao = em('02') && Pf && t > 5.14 && t < 5.34;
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
  if (T === 'cruzaOutro' && em('02') && _pose.joaoap) { _pose.joaoap.cruza = true; _cruzados.push('joaoap'); }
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
// ═════════ [150] os casos das regras próprias (auditoria150), cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra150(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // PL a pele do que zomba bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 abaixo da média do bom e de Jesus: o hex de 8 bits mais perto dá −30,29)
  if ((T === 'peleMau' || T === 'peleMauLimite') && em('02')) { const c0 = window._peleM || (window._peleM = ELENCO.mau.pele), base = new THREE.Color(c0), med = (lumHex(ELENCO.bom.pele) + lumHex(ELENCO.jesus.pele)) / 2;
    const poe = s => { ELENCO.mau.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.mau.pele) - med; };
    if (T === 'peleMau') poe(0.45); else { const [lo] = bis(poe, -30.05, 0.2, 1); poe(lo); } }
  // VC "vira a cara": não vira (o olhar fica onde estava); no LIMITE (look 0,299 < 0,3); já começa virado (0,6) e no LIMITE (0,001 > 0); o rosto do fim triste (não indignado)
  if (em('02') && _vira150 && _pose.joaoap) { const P = _pose.joaoap, M = _vira150;   // [161] João vira para o mar no 02
    if (T === 'viraNao' && t >= M.b) P.look = -0.1;
    if (T === 'viraLimite' && t >= M.b) P.look = 0.299;
    if (T === 'viraJa' && t <= M.a) P.look = 0.6;
    if (T === 'viraJaLimite' && t <= M.a) P.look = 0.001; }
  // OL "olha pra jesus": não olha; no LIMITE (0,299); já começa olhando, no LIMITE (0,001)
  if (em('12') && _olha150 && _pose.joaoap) { const P = _pose.joaoap, M = _olha150;   // [161] João olha para o alto à ESQUERDA (dir −1) no 12
    if (T === 'olhaNao' && t >= M.b) P.look = 0.1;
    if (T === 'olhaLimite' && t >= M.b) P.look = -0.299;
    if (T === 'olhaJaLimite' && t <= M.a) P.look = -0.001; }
  // TU o "você" de JESUS no 13 ([rev 1] era o do outro no 05: lá agora é o DEDO da zombaria, ZB): a palma recolhida para dentro do ombro (u 220); no LIMITE (o punho a
  //   29,99 além do ombro, bissecção no próprio bracoPos); sem a concha; e o bom posto do OUTRO lado (a palma vai para o lado oposto)
  if (em('26') && _tu150 && _pose.joaoap) { const P = _pose.joaoap;   // [161] o "tu" de João para o ancião (à DIREITA: a mão direita, sd 1) no 26
    if (T === 'tuDentro') Object.assign(P.arms, ikBaixo(1, 380, 560));
    if (T === 'tuLimite') { const fora = u => bracoPos({ ...P.arms, ...ikBaixo(1, u, 560) }, 1).mao[0] - OMBRO[1];   // (fora = (u − ombro)·sd, sd = 1: cresce com u)
      let lo = 386, hi = 500; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (fora(md) >= OI_FORA - 0.01) hi = md; else lo = md; } Object.assign(P.arms, ikBaixo(1, lo, 560)); }
    if (T === 'tuSemConcha') P.concha = false;
    if (T === 'tuLado') poe('an4', JD[0] - 1.2, JD[1]); }
  // (ZB a zombaria e AC o acolhido: retirados — não há zombaria nem acolhida nesta história; as regras ficam na AUDIT)
  // PZ o paraíso: uma peça REDONDA acesa no céu (o disco/sol); a luz no corpo do bom; a coluna com uma peça a menos (o limite: a contagem é inteira); a coluna que não
  //   encosta no chão (+0,6 m) e no LIMITE (base a 0,1001); a que nasce DENTRO do quadro (topo 0,85) e no LIMITE (0,999); o bom fora da parte cheia (e 0,8) e no LIMITE
  //   (0,6001); a poça fraca (× 0,2) e no LIMITE (a menor das duas medidas logo abaixo de 40); sem a poça
  // [161] (PZ: retirado — não há _paraiso nesta história; a luz do trono tem a regra própria TR, em testeQuebra161)
  // MD "muda tudo": a luz do fim baixada a 15% (cresce pouco); no LIMITE (a força achada por bissecção na própria medida até a subida ficar em 7,90–7,95: logo abaixo de 8, e a mensagem com 1 casa não arredonda para 8,0)
  if (em('01') && _muda150 && t >= _muda150.b) { const z = _md150[_cena]; if (z && z.ini != null && !z.fim) { const ms = Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === 'joaoap' || g.userData.luzDe === 'joaoap')), o0 = ms.map(m => m.material.opacity), poeF = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    if (T === 'mudaPouco') poeF(0.15);
    if (T === 'mudaLimite') { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const md = (lo + hi) / 2; poeF(md); const v = luzContraste128(['joaoap']).joaoap; if (v != null && v - z.ini < MD_DEGRAU - 0.05) lo = md; else hi = md; } poeF(lo); } } }
  // (SF: retirado — a regra só mede o elenco da 150, PL_KS; o exagero de sofrimento desta história é a RB)
}

// ═════════ [161] os casos das regras próprias (auditoria161) e das gerais de 159 (OB, TP, TU2): cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO
//   (bissecção na PRÓPRIA medida da regra, regra 140) ═════════
function testeQuebra161(T, t, em) {
  // NS: um DISCO de luz (redondo, largura = altura) no céu do 03; e no LIMITE: uma faixa com largura/altura 2,999 (< 3)
  if (em('03') && T === 'nascDisco') glowT('q', PM + 3, cam.position.y + 5.0, PM_MAR - 150, 8, 0.3, 8);
  if (em('03') && T === 'nascDiscoLimite') glowT('q', PM + 3, cam.position.y + 5.0, PM_MAR - 150, 2.999 * 4, 0.3, 4);
  // SB: o anjo NÃO sobe (fica embaixo no fim da subida); e no LIMITE: posto, por bissecção na própria medida, numa altura em que o topo subiu 14,99% (< 15%)
  if (em('03') && _sobe161 && (T === 'sobeNao' || T === 'sobeLimite') && t >= _sobe161.b - 1e-6) { const z = _sb161[_cena], P = cards.anjo1.m.position, x = P.x, zz = P.z;
    const sobe = y => { poe('anjo1', x, zz, y); const Tp = topoCartao('anjo1'); return (proj(Tp.x, Tp.y, Tp.z)[1] - z.ini) / 2; };
    if (T === 'sobeNao') poe('anjo1', x, zz, 0.35);
    else if (z && z.ini !== null) { let lo = 0.35, hi = 2.45; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (sobe(md) < SB_MIN - 0.0001) lo = md; else hi = md; } poe('anjo1', x, zz, lo); } }
  // SL: o fio PARA antes da testa (80% do caminho); e no LIMITE: a ponta a 2,01% da largura da testa; o fio que chega de LADO (na horizontal); e no LIMITE: a 29,99° da horizontal
  if (em('08') && _sela161 && t >= _sela161.b - 1e-6) { const M = _sela161, F0 = frente(rostoCartao(M.k, 0, -48), 0.03);
    const dist = () => { const a = SPx(M.S.clone().lerp(M.F, clamp(M.kf))), f = SPx(F0); return Math.hypot(a[0] - f[0], a[1] - f[1]) / W; };
    if (T === 'selaCurto') M.kf = 0.8;
    if (T === 'selaCurtoLimite') { let lo = 0.5, hi = 1; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; M.kf = md; if (dist() > SL_TOQUE + 0.0001) lo = md; else hi = md; } M.kf = lo; }
    if (T === 'selaLado' || T === 'selaLadoLimite') { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), Up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
      const ang = () => { const f = SPx(F0), s = SPx(M.S); return Math.atan2(f[1] - s[1], Math.abs(f[0] - s[0])) * 180 / Math.PI; };
      const poeS = th => { M.S = F0.clone().addScaledVector(Rt, -0.5 * Math.cos(th)).addScaledVector(Up, 0.5 * Math.sin(th)); M.F = F0.clone(); M.kf = 1; return ang(); };
      if (T === 'selaLado') poeS(0); else { let lo = 0, hi = Math.PI / 4; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (poeS(md) < SL_ANG - 0.01) lo = md; else hi = md; } poeS(lo); } } }
  // TR (no 19): uma peça REDONDA acesa (e no LIMITE: razão 1,5999 < 1,6); a coluna com uma peça a menos; a coluna que não encosta no chão (+0,6 m; LIMITE: base a 0,1001);
  //   a que nasce DENTRO do quadro (topo 0,85; LIMITE 0,999); alguém NO trono (LIMITE: a 0,6995 m do assento); sem a poça
  if (em('19') && _trono161) { const col = POOLS.p.filter(g => g.visible && g.userData.trono);
    if ((T === 'tronoDisco' || T === 'tronoDiscoLimite') && col.length) { const g = col[0]; g.userData.trono = false; g.userData.luzDe = null; g.scale.set(1.0, T === 'tronoDisco' ? 1.0 : 1.5999, 1); g.updateMatrixWorld(true); }
    if (T === 'tronoFalta' && col.length) col[col.length - 1].visible = false;
    const mexe = dy => col.forEach(g => { g.position.y += dy; g.updateMatrixWorld(true); });
    const base = () => Math.min(...col.map(g => g.localToWorld(V3(0, -0.5, 0)).y)), topo = () => Math.max(...col.map(g => { const P = g.localToWorld(V3(0, 0.5, 0)); return proj(P.x, P.y, P.z)[1]; }));
    if (T === 'tronoAlta') mexe(0.6);
    if (T === 'tronoAltaLimite') mexe(TR_BASE + 0.0001 - base());
    if (T === 'tronoDentro' || T === 'tronoDentroLimite') { const alvo = T === 'tronoDentro' ? 0.85 : 0.999; let lo = -14, hi = 0; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; mexe(md); const v = topo(); mexe(-md); if (v < alvo) lo = md; else hi = md; } mexe(hi); if (topo() > alvo) mexe(lo - hi); }
    if (T === 'tronoGente') P_teste('fiel', TRN[0], TRN[1] - 0.1);
    if (T === 'tronoGenteLimite') P_teste('fiel', TRN[0] + TR_LIVRE - 0.0005, TRN[1] - 0.3);
    if (T === 'tronoSemPoca') POCA_H.visible = false; }
  // BR (no 15): o manto de um da multidão cinza; e no LIMITE (lum 229,7: o hex de 8 bits logo abaixo de 230); a faixa VERMELHA; e no LIMITE (R − max(G, B) = 71: o inteiro logo acima de 70)
  if (em('15')) { if (T === 'brancoNao') ELENCO.m3.manto = '#c8c4bc'; if (T === 'brancoLimite') ELENCO.m3.manto = '#e5e6e6';
    if (T === 'vermelho') ELENCO.m3.faixa = '#c03030'; if (T === 'vermelhoLimite') ELENCO.m3.faixa = '#d79090'; }
  // CD (no 19): uma peça VERMELHA no Cordeiro; e no LIMITE (71); o Cordeiro encolhido (80%); e no LIMITE (CORD_S + 0,000002)
  if (em('19') && CORDEIRO.G.visible) { if (T === 'cordFerida' || T === 'cordFeridaLimite') { const m = CORDEIRO.H.children[0]; m.material = m.material.clone(); m.material.color.set(T === 'cordFerida' ? '#c03030' : '#d79090'); }
    if (T === 'cordPequeno') CORDEIRO.G.scale.setScalar(CORD_S * 0.8); if (T === 'cordPequenoLimite') CORDEIRO.G.scale.setScalar(CORD_S + 2e-6); }
  // MV (no 15): todos da multidão com a MESMA pele média; e no LIMITE: os escuros levados à lum 120 exata (a regra pede < 120)
  if (em('15') && _mv161) { if (T === 'nacoesIguais') MULT161.forEach(k => ELENCO[k].pele = '#c08a62');
    if (T === 'nacoesLimite') MULT161.forEach(k => { if (lumC161(ELENCO[k].pele) < MV_ESC) ELENCO[k].pele = '#787878'; }); }
  // PA (no 16, depois das palmas): m3 sem a palma registrada; o ramo de m3 de CABEÇA PARA BAIXO; e no LIMITE: o ramo girado (pela pega) até subir 7,99% (< 8%)
  if (em('16') && _palmas161 && t >= _palmas161.desde - 1e-6) { const sg = _segura.find(s => s.dono === 'm3' && s.nome === 'palma');
    if (T === 'palmaSem' && sg) _segura.splice(_segura.indexOf(sg), 1);
    if ((T === 'palmaBaixa' || T === 'palmaBaixaLimite') && sg) { const A = PALMAS161.find(A => A.m.visible && ptAdereco(A, ...PALMA_PEGA).distanceTo(sg.P) < 0.02); if (A) { const G0 = sg.P.clone(), q0 = proj(G0.x, G0.y, G0.z);
      const gira = th => { A.m.quaternion.copy(cam.quaternion); A.m.rotateZ(th); A.m.updateMatrixWorld(true); A.m.position.add(G0.clone().sub(ptAdereco(A, ...PALMA_PEGA))); A.m.updateMatrixWorld(true); const top = ptAdereco(A, 70, 20), qt = proj(top.x, top.y, top.z); return (qt[1] - q0[1]) / 2; };
      if (T === 'palmaBaixa') gira(Math.PI); else { let lo = 0, hi = Math.PI / 2; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (gira(md) > PA_ALT - 0.0001) lo = md; else hi = md; } gira(hi); } } } }
  // LV (no 29): o pano NÃO entra na água no fundo do mergulho (0,4 m acima); e no LIMITE: a barra de baixo 0,00001 acima da linha d'água; o pano que não fica branco no fim
  //   (lum 196; LIMITE 229,7); o pano já claro antes de lavar (o branco; LIMITE lum 170,11 > 170)
  if (em('29') && _lava161 && PANO161.m.visible) { const { a, m, b } = _lava161;
    if ((T === 'lavaSeco' || T === 'lavaSecoLimite') && Math.abs(t - m) <= 0.05 + 1e-6) { const ag = ptAdereco(BACIA161, 150, BACIA_BOCA_PY), q2 = proj(ag.x, ag.y, ag.z)[1], p0 = PANO161.m.position.y;
      const sobe = dy => { PANO161.m.position.y = p0 + dy; PANO161.m.updateMatrixWorld(true); const fu = ptAdereco(PANO161, ...PANO_FUNDO); return proj(fu.x, fu.y, fu.z)[1] - q2; };
      if (T === 'lavaSeco') sobe(0.4); else { let lo = 0, hi = 0.6; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (sobe(md) >= 0.00001) hi = md; else lo = md; } sobe(hi); } }
    const cor = c => poeAdereco(PANO161, PANO161.m.position.clone(), '#ffffff', c);
    if (T === 'lavaSujo' && t >= b - 1e-6) cor('#c8c4bc'); if (T === 'lavaSujoLimite' && t >= b - 1e-6) cor('#e5e6e6');
    if (T === 'lavaClaro' && t <= a + 1e-6) cor('#f6f2ea'); if (T === 'lavaClaroLimite' && t <= a + 1e-6) cor('#aaaaab'); }
  // AJ: um ancião ajoelhado FORA da lista (_ajoelha) no 23
  if (T === 'ajoelhaFora' && em('21') && _pose.an1) { _pose.an1.aj = 0.6; _pose.an1.solas = true; }
  // [v164 · 3º construtor] AJ no LIMITE EXATO: o mesmo ancião no 23 com aj 0,0101 (a regra acusa aj > 0,01)
  if (T === 'ajoelhaForaLimite' && em('21') && _pose.an1) { _pose.an1.aj = 0.0101; _pose.an1.solas = true; }
  // OB (de 159): o selo do 04 empurrado 1,5 m para a direita da tela; e no LIMITE: o 29 com a câmera deslizada de lado (bissecção na caixaTela) até a borda do objeto em 0,9000–0,9001
  if (T === 'objBorda' && em('04') && _obj) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); SELO161.m.position.addScaledVector(Rt, 1.5); SELO161.m.updateMatrixWorld(true); }
  if (T === 'objBordaLimite' && em('29') && _obj) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), m = dx => { cam.position.copy(P0).addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); return caixaTela(_obj[1]).x1; };
    let lo = 0, hi = 3; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (m(md) > OB_BORDA161) hi = md; else lo = md; } m(hi); }
  // TP (de 159): o 25 com a câmera EXATA do fim do 24 (e o fim do 24 com ela também): o ancião, que está à direita, aparece 1 m à esquerda; e no LIMITE: posto, por bissecção na
  //   mesma medida da regra, a 10,00x% do lugar dele no fim do 24
  if ((T === 'teleporte' || T === 'teleporteLimite') && (em('24') && t > 59.1 || em('25'))) { const al = [(JD[0] + AD[0]) / 2, 1.05, (JD[1] + AD[1]) / 2]; camAt(pos(al, 0, 6.15, 0.1), al, 36);
    if (em('25') && T === 'teleporte') poe('an4', AD[0] - 1.0, AD[1]);
    if (em('25') && T === 'teleporteLimite') { const q = x => { poe('an4', x, AD[1]); const M = poseCartao('an4', 300, 560); return proj(M.x, M.y, M.z); }, q0 = q(AD[0]), d = x => { const r = q(x); return Math.hypot((r[0] - q0[0]) / 2, (r[1] - q0[1]) / 2); };
      let lo = AD[0], hi = AD[0] - 1.2; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (d(md) > TP_POS161) hi = md; else lo = md; } poe('an4', hi, AD[1]); } }
  // [v164 r4 · bloqueante 2] a COR DO ROSTO no véu de luz no LIMITE EXATO: ser1 com #d6d6d6 depois de 46,0 no 21 (15–16% contra o limiar de 15%: acusa);
  //   tingeVeuNao (#dddddd) fica abaixo do limiar e NÃO pode acusar (conferido à parte, fora do testes.sh, que só leva os casos que precisam falhar)
  if (T === 'tingeVeuLimite' && em('21') && t > 46.0) cards.ser1.m.material.color.set('#d6d6d6');
  if (T === 'tingeVeuNao' && em('21') && t > 46.0) cards.ser1.m.material.color.set('#dddddd');
  // [v164 r4 · bloqueante 1] PR o ROSTO NO CHÃO: an4 menos dobrado (kp 0,6: o rosto sobe e vira para a frente); e no LIMITE EXATO, o kp em que o rosto fica a 0,1000–0,1001 m
  //   da linha do chão do desenho (por bissecção na MESMA medida da regra); o desenho é refeito com a pose do teste (pessoa), a medida sai dele
  const refaz22 = (k, mud) => { const c = cards[k].m, po = _pose[k]; pessoa(k, c.position.x, c.position.z, { e: po.e, ajoelhado: po.aj, solas: po.solas, perfil: { ...po.perfil.par, ...mud } }, c.material.color.getStyle(), c.position.y); };
  if ((T === 'rostoAlto' || T === 'rostoAltoLimite') && em('22') && _pose.an4 && _pose.an4.perfil && _prostra161 && t >= _prostra161.a && t <= _prostra161.b) {
    if (T === 'rostoAlto') refaz22('an4', { kp: 0.6 });
    else { const s = cards.an4.m.scale.x, h = kp => (975 - perfilGeo({ perfil: { ..._pose.an4.perfil.par, kp } }).rosto[1]) * 0.002 * s; let lo = 0.5, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (h(md) > 0.10005) lo = md; else hi = md; } refaz22('an4', { kp: lo }); } }
  // PR para onde o rosto olha: virado 30° abaixo da horizontal; e no LIMITE EXATO, 54,99° (< 55°)
  if ((T === 'rostoVirado' || T === 'rostoViradoLimite') && em('22') && _pose.an4 && _pose.an4.perfil) { const a = (T === 'rostoVirado' ? 30 : 54.99) * Math.PI / 180; _pose.an4.perfil.dirRosto = [Math.cos(a) * _pose.an4.perfil.dir, Math.sin(a)]; }
  // PF de perfil com a câmera de LADO: a câmera do 22 girada 70° em volta do alvo (de frente para eles) acusa; e no LIMITE EXATO, girada até o trono ficar a 35,001° da
  //   direção do desenho de an4 (bissecção na MESMA medida); perfilFrenteAj: sem o "de lado", o ajoelhado de perfil volta a precisar da câmera alta (regra 1)
  if ((T === 'perfilFrente' || T === 'perfilFrenteAj' || T === 'perfilFrenteLimite') && em('22') && _pose.an4 && _pose.an4.perfil) { const C = CAM22, al = [TRN[0] + C.ax, C.ay, TRN[1] + C.az], poeY = y => camAt(pos(al, C.yaw + y, C.d, C.h), al, C.fov, false);
    if (T !== 'perfilFrenteLimite') poeY(70);
    else { const P = cards.an4.m.position, v = V3(TRN[0] - P.x, 0, TRN[1] - P.z).normalize(), ang = y => { poeY(y); return Math.acos(Math.min(1, v.dot(camR().multiplyScalar(_pose.an4.perfil.dir)))) * 180 / Math.PI; };
      let lo = 0, hi = 80; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (ang(md) > 35.001) hi = md; else lo = md; } poeY(hi); } }
  // o TAMANHO de quem está de perfil (o corpo desenhado na tela): a câmera do 22 2× mais longe acusa; e no LIMITE EXATO, afastada até o corpo de an4 medir 24,99%
  if ((T === 'perfilPequeno' || T === 'perfilPequenoLimite') && em('22') && _pose.an4 && _pose.an4.perfil) { const C = CAM22, al = [TRN[0] + C.ax, C.ay, TRN[1] + C.az], poeD = f => camAt(pos(al, C.yaw, C.d * f, C.h * f), al, C.fov, false);
    if (T === 'perfilPequeno') poeD(2);
    else { let lo = 1, hi = 3; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; poeD(md); if (perfilAlt('an4') < 0.2499) hi = md; else lo = md; } poeD(hi); } }
}

// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;

