let LUGAR_TESTE158 = null;   // [v161 r4] o lugar de alguém trocado só num caso de teste (a AUDIT LG usa este no lugar do lugar158)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  LUGAR_TESTE158 = null;
  const Ps = _pose.judasI, Pr = _pose.judasI;   // [158] REMAPEADO: o corpo: JUDAS SOZINHO de perto no 24 (53,76–56,52; o corpo parado, o rosto baixa só em 55,6–56,2); o corte com a MESMA pessoa: 23 → 24 (Judas, 53,76)
  const PJ24 = [FILA_8.judasI[0], FILA_8.judasI[1] + PASSO_Z_8], yJ = yM(PJ24[0], PJ24[1]);   // [158] onde Judas está no 24 (o lugar do DJ da 159)
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('24')) { cards.judasI.m.position.x -= 1.6; cards.judasI.m.updateMatrixWorld(); }
  if (T === 'citado' && em('23')) _foco = [];
  if (T === 'antebracoX' && em('24') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('24') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('24') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('23') && _pose.judasI && Math.abs(t - 53.0) < 0.05) _pose.judasI.blink = true;
  if (T === 'fala' && em('24')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('24')) { hemi.intensity *= 1 + 4 * ease(t, 55.26, 55.56); key.intensity *= 1 + 4 * ease(t, 55.26, 55.56); skyMat.uniforms.top.value.multiplyScalar(1 + 1.5 * ease(t, 55.26, 55.56)); skyMat.uniforms.hor.value.multiplyScalar(1 + 1.5 * ease(t, 55.26, 55.56)); }   // [150] + o CÉU (no close do 02 o céu é metade do quadro e as luzes não o tocam)
  if (T === 'brilhoCorte' && em('25')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2);
    for (const k in cards) if (cards[k].m.visible) cards[k].m.material.color.setScalar(0.2); }   // [r4 · 7º] o 25 virou close (Jesus enche o quadro): escurecer só a luz e o céu não muda mais o brilho; o cartão escurece junto
  if (T === 'cabecaFora' && em('24')) camAt([PJ24[0], yJ + 0.6, PJ24[1] + 2.2], [PJ24[0], yJ + 0.45, PJ24[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('24')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.judasI.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.judasI.m.position.x - Rt.x * (hw + 0.05), cards.judasI.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('24')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.judasI.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('24')) { cards.judasI.m.material.transparent = true; cards.judasI.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('24') && t > 55.26) cards.judasI.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [PJ24[0], yJ + 1.2, PJ24[1]], CAM9_0 = () => pos(AL9, 8, 4.4, 0.0);   // [158] a câmera do INÍCIO do 24 (Judas de perto), Judas dos dois lados do corte 23 → 24 (53,76 s)
  if (T === 'tingeCorte' && em('24')) cards.judasI.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('23')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(PJ24[0], yJ + 0.9, PJ24[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('23')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('23')) orbita(0, 1, -0.2);   // [158] no close do 24 (d 4,4) 0,2 m dá 10–15% na tela
  if (T === 'jumpCutAnguloLimite' && em('23')) orbita(14.9, 1, -0.2);
  if (T === 'exprCorte' && em('24') && Pr && t < 54.16) Pr.e = 'sad';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('23')) Pr.e = 'serenoSorri'; if (em('24') && t < 54.16) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('23') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('23') && t > 53.36) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('24') && t < 54.06) Object.assign(Pr.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('24') && Ps && t > 55.26) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (o servo não tem barba: a mão no queixo)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('24') && Ps) { const D = ELENCO.judasI, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('judasI', 300, 400), s1 = poseCartao('judasI', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('24') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('24')) { brilha('judasI', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'judasI') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('24') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('24') && Ps) { Ps.aj = 0.6; Ps.solas = true; }
  if (T === 'luzFrente' && em('24')) { const R0 = rostoCartao('judasI'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('24') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('24') && Ps) Ps.luz = true;
  if (T === 'letra' && em('23') && _pose.judasI) _pose.judasI.perg = true;
  if (T === 'arma' && em('24') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('23') && t > 53.36) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('24') && t < 54.06) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('24') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('judasI'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('24') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('judasI'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('24') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('judasI'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('23') && t > 53.36) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('24') && t < 54.06) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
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
  if (T === 'luzMenteFraca' && em('24') && _luzMente) _luzMente.ks.flatMap(_luzK).forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('24') && _luzMente) luzLim('judasI');
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('24') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('24') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('24') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('24') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('judasI'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('judasI', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('24')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('24')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('24') && Ps && Math.round(t * 30) >= 1658) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('judasI', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('24') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('24') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('24') && Ps && t < 56.06) punW();
  if (T === 'punhosWLimite' && em('24') && Ps) { const f = Math.round(t * 30); if (f >= 1658 && f <= 1661) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('24') && Ps && t < 56.06) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('24') && Ps && t < 56.06) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('24') && Ps && t < 56.06) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('24') && Ps && t < 56.06) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('24') && Ps && t < 56.06) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.pedro, Pv = _pose.jesus;   // [158] Pedro (à esquerda) e Jesus (à direita) no 30
  if (T === 'maosDadas' && em('30') && Ph && Pv && t > 70.4) { const M = cards.pedro.m.position.clone().lerp(cards.jesus.m.position, 0.5); M.y = cards.pedro.m.position.y + (1000 - 560) * 0.002 * cards.pedro.m.scale.x;
    const [u1, v1] = noDesenho('pedro', M, 0, 0), [u2, v2] = noDesenho('jesus', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['pedro', 'jesus']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra139(T, t, em);
  testeQuebra148(T, t, em);
  testeQuebra150(T, t, em);
  testeQuebra159(T, t, em);
  testeQuebra158(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 a luz atrás do homem que ora (22) SEM a subida das peças (glowSemChao desfeito: a peça de baixo do contraluz atravessa o chão) e no LIMITE (a força baixada por
  //   bissecção na própria medida até o degrau ficar em 8,0–8,3)
  if (em('23') && (T === 'glowChao' || T === 'glowChaoLimite')) { const kl = 1; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('judasI', 0.47 * kl); contraluzDe('judasI', 0.39 * kl);
    { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.judasI.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, P.y + 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'judasI'; }   // (uma peça do contraluz ao LADO dele, à vista, com a borda de baixo ATRAVESSANDO o chão, como no render reprovado de 133)
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible), o0 = ms.map(m => m.material.opacity); let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); } }
}// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), REMAPEADOS (150): a palma aberta no cinto no bom sozinho (02), o glow no chão do morro no 19 (e o L5 no contraluz do 17), a raiva do bom no 07 ═════════
//   (retirados por falta de cena: Q1 QUIETO — ninguém fica "quieto e de lado" nesta história —, K7, L6, A3, C1 e o PÔR DO SOL S1 — não há pôr do sol aqui)
function testeQuebra137(T, t, em) {
  const Pf = _pose.judasI, Pa = _pose.tiago;
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (dobra133(1, 612)) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 435..441 = 14,50–14,70 s); o mesmo com
  //   6 quadros (naoCinto6) NÃO pode acusar
  const palmaJ = A => { Object.assign(Pf.arms, A); Pf.palmas = 'd'; Pf.palmasK = 1; };
  if (T === 'naoCinto' && em('24') && Pf && t > 55.26) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('24') && Pf) { const f = Math.round(t * 30); if (f >= 1658 && f <= 1664) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('24') && Pf) { const f = Math.round(t * 30); if (f >= 1658 && f <= 1663) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (19): uma peça de glow com o centro NA PAREDE da rua, e no LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('07')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, -0.6), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (07): o 1º filho com o rosto 'firme' (família da raiva) no "não quero"
  if (T === 'raivaFilho' && em('13') && Pa) Pa.e = 'firme';   // [158] Tiago no 13
}
// ═════════ [139] os casos das regras de 139 que valem aqui (P5, E9, OI), REMAPEADOS (150) ═════════
//   (retirados por falta de cena: AL aponta-longe, NG a negação e J9 a moldura — ninguém aponta longe nem nega com a cabeça, e não há parábola (a J9 só mede com a MOLDURA à vista) —, AG/AF a manga e o pescoço, CB cobrar, ES escolta, RO rolo, LV levanta, SA sai, K9 mesa, A13 a coroa — não há rei, mesa, rolo nem escolta)
function testeQuebra139(T, t, em) {
  const Pj = _pose.jesus, Pf = _pose.judasI;   // [158] a E9 em JESUS (o sorriso proibido): no 25 e no 10
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // P5 (a pele do cartão 'servo', regra herdada que continua na AUDIT) bem mais escura e no LIMITE (30,05)
  if ((T === 'peleServo' || T === 'peleServoLimite') && em('24')) { const c0 = window._pele0 || (window._pele0 = ELENCO.servo.pele), base = new THREE.Color(c0), med = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 6;
    const poe = s => { ELENCO.servo.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.servo.pele) - med; };
    if (T === 'peleServo') poe(0.6); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // E9 Jesus com o sorriso (serenoSorri) no 14 e com os olhos a meio ('calmo') no 16
  if (T === 'jesusSorri' && em('25') && Pj) Pj.e = 'serenoSorri';
  if (T === 'jesusCalmo' && em('10') && Pj) Pj.e = 'calmo';
  // OI a palma de pé AO LADO do ombro (u 499, v 515: a reprovada como "oi") no "não" do 07; no LIMITE: o punho a 30,0x unidades além da linha do ombro
  const emNao = em('24') && Pf && t > 55.26 && t < 55.46;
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
  if (T === 'cruzaOutro' && em('24') && _pose.judasI) { _pose.judasI.cruza = true; _cruzados.push('judasI'); }
  // P6 a pele do sacerdote bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 de luminância abaixo da média dos outros)
  if ((T === 'peleSac' || T === 'peleSacLimite') && em('24')) { const c0 = window._peleS || (window._peleS = ELENCO.sac.pele), base = new THREE.Color(c0), med = P6_OUT.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / P6_OUT.length;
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
  if (em('24')) {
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
// ═════════ [150] os casos das regras de 150 que valem aqui (PL, VC, OL, TU), REMAPEADOS (158) — cada um com o caso que PRECISA falhar e o caso no LIMITE EXATO ═════════
//   (retirados por falta de cena: PZ o paraíso — nenhuma coluna de luz nesta história —, MD "muda tudo" — nenhuma luz que cresce atrás de alguém —, ZB e AC; as regras ficam na AUDIT)
function testeQuebra150(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // PL a pele do que zomba (o cartão 'mau' de 150, regra herdada) bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 abaixo da média do bom e de Jesus)
  if ((T === 'peleMau' || T === 'peleMauLimite') && em('24')) { const c0 = window._peleM || (window._peleM = ELENCO.mau.pele), base = new THREE.Color(c0), med = (lumHex(ELENCO.bom.pele) + lumHex(ELENCO.jesus.pele)) / 2;
    const poe = s => { ELENCO.mau.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.mau.pele) - med; };
    if (T === 'peleMau') poe(0.45); else { const [lo] = bis(poe, -30.05, 0.2, 1); poe(lo); } }
  // VC "vira": Jesus VIRA para os discípulos no 08 (à ESQUERDA: dir −1): não vira; no LIMITE (look·dir 0,299 < 0,3); já começa virado (−0,6) e no LIMITE (look·dir 0,001 > 0)
  if (em('08') && _vira150 && _pose.jesus) { const P = _pose.jesus, M = _vira150;
    if (T === 'viraNao' && t >= M.b) P.look = 0.1;
    if (T === 'viraLimite' && t >= M.b) P.look = -0.299;
    if (T === 'viraJa' && t <= M.a) P.look = -0.6;
    if (T === 'viraJaLimite' && t <= M.a) P.look = -0.001; }
  // OL "olha pra simão": Jesus olha para Pedro no 14 (à ESQUERDA: dir −1): não olha; no LIMITE (0,299); já começa olhando, no LIMITE (0,001)
  if (em('14') && _olha150 && _pose.jesus) { const P = _pose.jesus, M = _olha150;
    if (T === 'olhaNao' && t >= M.b) P.look = 0.1;
    if (T === 'olhaLimite' && t >= M.b) P.look = -0.299;
    if (T === 'olhaJaLimite' && t <= M.a) P.look = -0.001; }
  // TU o "você" de Jesus para Pedro no 15 (à ESQUERDA: a mão esquerda, sd −1): a palma recolhida para dentro do ombro (u 220); no LIMITE (o punho a 29,99 além do ombro,
  //   bissecção no próprio bracoPos); sem a concha; e Pedro posto do OUTRO lado (a palma vai para o lado oposto)
  if (em('15') && _tu150 && _pose.jesus) { const P = _pose.jesus;
    if (T === 'tuDentro') Object.assign(P.arms, ikBaixo(-1, 220, 560));
    if (T === 'tuLimite') { const fora = u => (OMBRO[-1] - bracoPos({ ...P.arms, ...ikBaixo(-1, u, 560) }, -1).mao[0]);   // (fora = (u − ombro)·sd, sd = −1: cresce quando u diminui)
      let lo = 100, hi = 214; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (fora(md) >= OI_FORA - 0.01) lo = md; else hi = md; } Object.assign(P.arms, ikBaixo(-1, hi, 560)); }
    if (T === 'tuSemConcha') P.concha = false;
    if (T === 'tuLado') poe('pedro', JM_8[0] + 1.0, FILA_8.pedro[1]); }
}

// ═════════ [159] os casos das regras de 159 que valem aqui (PJ, VN, TP), REMAPEADOS (158) ═════════
//   (retirados por falta de cena: CT o cerco, a bandeja da VN, TR o nome novo de Aspenaz, CP "compara", RB "robustos", OB o objeto do verbo — nenhum objeto nas mãos nesta
//   história — e TS o tesouro; as regras ficam na AUDIT)
function testeQuebra159(T, t, em) {
  const medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length;
  const base = window._pj159 || (window._pj159 = Object.fromEntries(Object.keys(ELENCO).map(k => [k, ELENCO[k].pele])));
  const tinge = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(base[k]).multiplyScalar(f).getHexString());
  const bisB = (lo, hi, ok) => { for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ok(md)) lo = md; else hi = md; } return [lo, hi]; };   // ok(lo) passa, ok(hi) falha
  if (em('24')) {
    if (T === 'pelePerde') tinge(PJ_PERDE, 0.6);
    if (T === 'pelePerdeLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(PJ_PERDE, f); return medL(PJ_PERDE) - medL(PJ_GANHA) >= -GR_X; }); tinge(PJ_PERDE, hi); }
    if (T === 'peleBab') tinge(PJ_BAB, 0.6);
    if (T === 'peleBabLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(PJ_BAB, f); return Math.abs(medL(PJ_BAB) - medL(PJ_GANHA)) <= GR_X; }); tinge(PJ_BAB, hi); }
  } else if (T.startsWith('pele') && window._pj159) Object.keys(base).forEach(k => ELENCO[k].pele = base[k]);
  // VN rosto de embriaguez ('tonto' e o cansado 'tired') em Judas no 24
  if (T === 'vinhoTonto' && em('24') && _pose.judasI) _pose.judasI.e = 'tonto';
  if (T === 'vinhoCansado' && em('24') && _pose.judasI) _pose.judasI.e = 'tired';
  // TP o TELEPORTE: o 15 com a câmera EXATA do fim do 14 (e o fim do 14 com ela também): Pedro, à esquerda de Jesus, pula 1 m; e no LIMITE: Pedro posto, por bissecção na
  //   mesma medida da regra, a 10,00x% do lugar dele no fim do 14
  if ((T === 'teleporte' || T === 'teleporteLimite') && (em('14') && t > 32.0 || em('15'))) { const al = [(JM_8[0] + FILA_8.pedro[0]) / 2, yM(JM_8[0], 0.55) + 1.0, 0.55]; camAt(pos(al, -9, 6.0, 0.1), al, 36);
    if (em('15')) { const A = FILA_8.pedro, q = x => { poe('pedro', x, A[1], yM(x, A[1])); const M = poseCartao('pedro', 300, 560); return proj(M.x, M.y, M.z); }, q0 = q(A[0]), d = x => { const r = q(x); return Math.hypot((r[0] - q0[0]) / 2, (r[1] - q0[1]) / 2); };
      if (T === 'teleporte') q(A[0] - 1.0);
      else { let lo = A[0], hi = A[0] - 1.2; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (d(md) > TP_POS) hi = md; else lo = md; } q(hi); } } }
}

// ═════════ [158] os casos das regras próprias (auditoria158): cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra158(T, t, em) {
  const base = window._pj158 || (window._pj158 = ELENCO.judasI.pele), med = () => { const v = JD_KS.map(k => lumHex(ELENCO[k].pele)).sort((a, b) => a - b); return (v[5] + v[6]) / 2; };
  const tingeJ = f => { ELENCO.judasI.pele = '#' + new THREE.Color(base).multiplyScalar(f).getHexString(); return lumHex(ELENCO.judasI.pele); };
  // JD a pele de Judas bem mais escura (× 0,6 linear) e no LIMITE (o 1º fator que deixa Judas abaixo da mediana dos doze: bissecção na própria medida); o rosto de vilão
  //   (o sorriso torto 'sorrisoFalso') no 24
  if (em('24')) {
    if (T === 'judasEscuro') tingeJ(0.6);
    if (T === 'judasLimite') { let lo = 1, hi = 0.5; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (tingeJ(md) >= med()) lo = md; else hi = md; } tingeJ(hi); }
    if (T === 'judasVilao' && _pose.judasI) _pose.judasI.e = 'sorrisoFalso';
  } else if (T.startsWith('judas') && window._pj158) ELENCO.judasI.pele = base;
  // NM o nome (19, André, chamado em 41,79): ele não dá o passo (volta para a fila depois do passo) e no LIMITE (o passo de 0,2499 m < 0,25); ele sai ANTES do nome (0,1 m) e no
  //   LIMITE (0,0201 > 0,02); ele não olha para Jesus no LIMITE (look 0,299 < 0,3); ele sem o sorriso ('serenoN')
  if (em('19') && _nome158 && _pose.andre) { const P0 = FILA_8.andre, ap = dz => { poe('andre', P0[0], P0[1] + dz, yM(P0[0], P0[1] + dz)); }, t0 = NOME_8.andre + 0.05;
    if (t >= t0 + PASSO_D_8) { if (T === 'nomeSemPasso') ap(0); if (T === 'nomePassoLimite') ap(0.2499); if (T === 'nomeOlhaLimite') _pose.andre.look = 0.299; if (T === 'nomeSerio') _pose.andre.e = 'serenoN'; }
    if (t < t0 - 0.1) { if (T === 'nomeAntes') ap(0.1); if (T === 'nomeAntesLimite') ap(0.0201); } }
  // TR o traidor (24): o rosto não baixa (queixo 0) e no LIMITE (0,0999 < 0,1); não desvia no LIMITE (look −0,299 > −0,3); uma luz presa a ele (o brilho atrás do peito);
  //   o cartão dele tingido (mais escuro)
  if (em('24') && _traidor158 && _pose.judasI) { const P = _pose.judasI;
    if (t >= _traidor158.b) { if (T === 'traidorNaoBaixa') P.queixo = 0; if (T === 'traidorQueixoLimite') P.queixo = 0.0999; if (T === 'traidorOlhaLimite') P.look = -0.299; }
    if (T === 'traidorLuz') brilha('judasI', 0.5);
    if (T === 'traidorTinge') cards.judasI.m.material.color.multiplyScalar(0.7); }
  // NT a noite (05): o céu que NÃO escurece (a tarde até o fim) e no LIMITE (o topo do céu no fim a 9,99 abaixo do começo); sem estrelas. O amanhecer (07): o céu que não clareia
  //   (a noite até o fim) e no LIMITE (o horizonte 9,99 acima); uma estrela ainda acesa no fim; um DISCO de luz no céu (o sol)
  if (em('05')) { const z = _nt158[_cena];
    if (T === 'noiteSemRampa') { ambiente(AMB.tarde); } else if (T === 'noiteSemEstrela') POOLS.b.forEach(m => { if (m.userData.estrela158) m.visible = false; });
    if (T === 'noiteLimite' && z && z.ini && t >= CORTES158[_cena][1] - 0.04) { const c = skyMat.uniforms.top.value, f = (z.ini.top - 9.99) / lumCor(c); c.multiplyScalar(f); } }
  if (em('07')) { const z = _nt158[_cena];
    if (T === 'amanheceSemRampa') ambiente(AMB.noite158);
    if (T === 'amanheceLimite' && z && z.ini && t >= CORTES158[_cena][1] - 0.04) { const c = skyMat.uniforms.hor.value, f = (z.ini.hor + 9.99) / lumCor(c); c.multiplyScalar(f); }
    if (T === 'amanheceEstrela' && t >= CORTES158[_cena][1] - 0.04) { const d = V3(0.5, 0.8, 0.5).unproject(cam).sub(cam.position).normalize(), G = cam.position.clone().addScaledVector(d, 88), m = glowT('b', G.x, G.y, G.z, 2.6, 0.85); if (m) m.userData.estrela158 = true; }
    if (T === 'amanheceSol') { const d = V3(-0.5, 0.75, 0.5).unproject(cam).sub(cam.position).normalize(), G = cam.position.clone().addScaledVector(d, 80); glowT('q', G.x, G.y, G.z, 8, 0.9); } }
  // SG "seguindo ele" (01): a galera PARADA enquanto Jesus anda; um do fundo no passo errado no LIMITE (o deslocamento dele 5,01% maior que o de Jesus); no 02 um da galera que
  //   anda junto no LIMITE (2,01% da largura na tela: bissecção na própria medida)
  if (em('01') && t > ANDA01_8[0]) { const k = clamp((t - ANDA01_8[0]) / (ANDA01_8[1] - ANDA01_8[0])), dj = (JP1_8[0] - JP0_8[0]) * k;
    if (T === 'segueParado') MUITOS.forEach(g => poe(g, JP0_8[0] + GAL_8[g][0], JP0_8[1] + GAL_8[g][1]));
    if (T === 'seguePassoLimite') poe('falador', JP0_8[0] + GAL_8.falador[0] + dj * 1.0501, JP0_8[1] + GAL_8.falador[1]); }
  if (em('02') && t >= CORTES158[_cena][1] - 0.04 && T === 'someJuntoLimite') { const z = _sg158[_cena]; if (z && z.ini) { const x0 = JP1_8[0] + GAL_8.homem[0], zz = JP1_8[1] + GAL_8.homem[1], x0s = z.ini.xs.homem;
      const d = x => { poe('homem', x, zz); return Math.abs(SPx(cards.homem.m.position)[0] / W - x0s); }; let lo = x0, hi = x0 + 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (d(md) > SG_PARA) hi = md; else lo = md; } d(hi); } }
  // [v161 r1] PS o passo SEM rampa (o de antes: a passada liga e desliga num quadro) no nome de André (19) e no LIMITE (a passada 9,01 px num quadro só, ele parado antes do nome);
  //   o balanço no LIMITE (6,01 px); a inclinação de quem sobe (03) ligando e desligando num quadro (4°) e no LIMITE (1,51°)
  if (em('19') && _pose.andre) { const t0 = NOME_8.andre + 0.05;
    if (T === 'passoSemRampa' && t > t0 && t < t0 + PASSO_D_8) _pose.andre.walk = t * 6.5;
    if (Math.abs(t - 41.6967) < 1 / 60) { if (T === 'passoLimite') _pose.andre.walk = Math.asin(9.01 / 26); if (T === 'bobLimite') _pose.andre.bob = -0.00601; } }
  if (em('03') && _pose.jesus) { if (T === 'leanSalta' && t > SOBE03_8[0] && t < SOBE03_8[1]) _pose.jesus.lean = 4; if (T === 'leanLimite' && Math.abs(t - 5.2133) < 1 / 60) _pose.jesus.lean = 1.51; }
  // [v161 r1] DZ os doze no 26: um deles fora (Judas Iscariotes escondido); um pequeno demais (Judas Iscariotes × 0,15) e no LIMITE (a escala em que a altura dele fica logo abaixo
  //   de 3%: bissecção na própria medida dzAlt); duas cabeças juntas no LIMITE (Simão Zelote chega perto de Tiago de Alfeu até o vão ficar logo abaixo de 1% da largura:
  //   bissecção na própria medida dzVao); um rosto coberto (um figurante posto na frente de Bartolomeu)
  if (em('26') && _doze158) {
    if (T === 'dozeOnze') cards.judasI.m.visible = false;
    const esc = f => { cards.judasI.m.scale.setScalar(f); cards.judasI.m.updateMatrixWorld(); return dzAlt('judasI'); };
    if (T === 'dozePequeno') esc(0.15);
    if (T === 'dozePequenoLimite') { let lo = 1, hi = 0.02; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (esc(md) >= DZ_ALT) lo = md; else hi = md; } esc(hi); }
    if (T === 'dozeVaoLimite') { const A = DOZE26_8.find(q => q[0] === 'tiagoA'), S = DOZE26_8.find(q => q[0] === 'simaoZ'), vs = s => { const [x, z] = pos26_8(S[1], s); poe('simaoZ', x, z, yM(x, z)); return dzVao(cabecaTela('tiagoA'), cabecaTela('simaoZ')); };
      let lo = S[2], hi = A[2]; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (vs(md) >= DZ_VAO * W) lo = md; else hi = md; } vs(hi); }
    if (T === 'dozeCoberto') { const B = DOZE26_8.find(q => q[0] === 'bart'), [x, z] = pos26_8(B[1] - 0.84, B[2]);   // [r4 · 7º] 0,84 m na frente de Bartolomeu (o lugar novo dele no 26; antes o ponto fixo d 12, s 0,055)
      P_teste('jovem1', x, z); cards.jovem1.m.position.y = yM(x, z); cards.jovem1.m.updateMatrixWorld(); } }
  // [v161 r2] DZ também no 10b ("escolher doze": Jesus e os doze no mesmo quadro): um dos doze fora (Judas Iscariotes escondido) e duas cabeças no LIMITE (Tomé chega
  //   perto de Mateus — o par mais junto do 10b — até o vão ficar logo abaixo de 1% da largura: bissecção na própria medida dzVao)
  if (em('10b') && _doze158) {
    if (T === 'dozeOnze10') cards.judasI.m.visible = false;
    if (T === 'dozeVao10Limite') { const A = NOVE10_8.mateus, B = NOVE10_8.tome, vs = s => { const x = lerp(B[0], A[0], s), z = lerp(B[1], A[1], s); poe('tome', x, z, yM(x, z)); return dzVao(cabecaTela('mateus'), cabecaTela('tome')); };
      let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (vs(md) >= DZ_VAO * W) lo = md; else hi = md; } vs(hi); } }
  // [v161 r3] MV a mão do verbo no 10b: a palma levada para o alvo baixo e para fora (u 40, v 450: a 1ª tentativa desta correção, que passava a 1,8% do contorno de Pedro)
  //   e no LIMITE (Pedro trazido na direção de Jesus até a distância ficar logo abaixo de 3% da largura: bissecção na própria medida mvDist)
  if (em('10b') && _maoVerbo158 && _pose.jesus && t >= PALMA10_8[1]) {
    if (T === 'maoVerboToca') { const P0 = [ESPERA10B_8.pedro[0], ESPERA10B_8.pedro[1]], P1 = [JM_8[0], JM_8[1]], ds = s => { const x = lerp(P0[0], P1[0], s), z = lerp(P0[1], P1[1], s); poe('pedro', x, z, yM(x, z)); return mvDist('jesus', -1).mn; };
      let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (ds(md) >= 0.015 * W) lo = md; else hi = md; } ds(hi); }   // [r4] Pedro trazido até 1,5% da palma (a mesma reta do LIMITE): o alvo antigo (u 40, v 450) não toca ninguém no 10b novo
    if (T === 'maoVerboLimite') { const P0 = [ESPERA10B_8.pedro[0], ESPERA10B_8.pedro[1]], P1 = [JM_8[0], JM_8[1]], ds = s => { const x = lerp(P0[0], P1[0], s), z = lerp(P0[1], P1[1], s); poe('pedro', x, z, yM(x, z)); return mvDist('jesus', -1).mn; };
      let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (ds(md) >= MV_MIN * W) lo = md; else hi = md; } ds(hi); } }
  // [v161 r4] MV contra o PRÓPRIO contorno desenhado (cabelo comprido, cabeça, orelhas) no 10b: a palma no alvo REPROVADO no r4 (u 100, v 480: a 1% do cabelo) e no LIMITE (o alvo
  //   levado do alvo do 10b até u 100, v 480 até a folga ficar logo abaixo de 3%: bissecção na própria medida mvCabelo); o antebraço que NÃO aponta para os doze (a palma baixa, no
  //   quadril, u 120, v 640) e no LIMITE (o alvo levado do do 10b até lá até o desvio ficar logo acima de 30°: bissecção na própria medida mvAponta). O mesmo ikBaixo do 10b
  if (em('10b') && _maoVerbo158 && _pose.jesus && t >= PALMA10_8[1] && t < FECHA10_8[0]) { const alvo = (u, v) => Object.assign(_pose.jesus.arms, ikBaixo(-1, u, v)), A0 = ESCOLHE10_8_ALVO;
    if (T === 'maoCabelo') alvo(100, 480);
    if (T === 'maoCabeloLimite') { const f = s => { alvo(lerp(A0[0], 100, s), lerp(A0[1], 480, s)); return mvCabelo('jesus', -1); }; let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (f(md) >= MV_MIN * W) lo = md; else hi = md; } f(hi); }
    if (T === 'apontaFora') alvo(120, 640);
    if (T === 'apontaLimite') { const f = s => { alvo(lerp(A0[0], 120, s), lerp(A0[1], 640, s)); return mvAponta('jesus', -1, DOZE); }; let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (f(md) <= MV_ANG) lo = md; else hi = md; } f(hi); } }
  // [v161 r4] TT (totem) no 10b: Tiago posto com os PÉS no centro da cabeça de Pedro (o raio da câmera por esse ponto até o chão do morro), no LIMITE de lado (deslizado na
  //   horizontal da tela até o pé mais perto ficar logo DENTRO da meia largura da cabeça) e no LIMITE de cima (subido na tela até o pé ficar logo abaixo do limite de cima da
  //   faixa, TT_ACIMA·ay acima do topo): bissecção na própria medida da TT (cabecaTela e os dois pés do toon2)
  if (em('10b') && (T === 'totem' || T === 'totemLimite' || T === 'totemAcimaLimite' || T === 'totemAcima06')) {
    const chao = (x, y) => { const d = V3(x / W * 2 - 1, 1 - y / H * 2, 0.5).unproject(cam).sub(cam.position).normalize(); let lo = 0.1, hi = 120; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, Q = cam.position.clone().addScaledVector(d, m); if (Q.y > yM(Q.x, Q.z)) lo = m; else hi = m; } const Q = cam.position.clone().addScaledVector(d, hi); return [Q.x, Q.z]; };
    const A = cabecaTela('pedro'), top = A.px[1] - A.ay, poeT = (x, y) => { const [qx, qz] = chao(x, y); poe('tiago', qx, qz, yM(qx, qz)); return ttPes('tiago'); };
    if (T === 'totem') poeT(A.px[0], A.px[1]);
    if (T === 'totemLimite') { const f = s => Math.min(...poeT(A.px[0] + s, A.px[1]).map(p => Math.abs(p[0] - A.px[0]))) - A.ax * TT_LAT; let lo = 0, hi = 3 * A.ax; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (f(md) < 0) lo = md; else hi = md; } f(lo); }
    if (T === 'totemAcima06') { const f = s => Math.max(...poeT(A.px[0], A.px[1] - s).map(p => p[1])) - (top - 0.6 * A.ay); let lo = 0, hi = 4 * A.ay; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (f(md) >= 0) lo = md; else hi = md; } f(lo); }   // [r5] os pés a 0,6·ay acima do topo (a medida da r5): com o limite novo de 1,0·ay TEM de acusar (com o de 0,5·ay passava)
    if (T === 'totemAcimaLimite') { const f = s => Math.max(...poeT(A.px[0], A.px[1] - s).map(p => p[1])) - (top - TT_ACIMA * A.ay); let lo = 0, hi = 4 * A.ay; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (f(md) >= 0) lo = md; else hi = md; } f(lo); } }
  // [v161 r4] LG no 14: o lugar de André onde era a fila ANTES desta correção (GX − 0,45; 0,45: 141–204 px dele caíam no quadro) e no LIMITE (o lugar levado do de antes até o novo
  //   até só o primeiro ponto da grade ficar dentro do quadro: bissecção na própria medida lgDentro)
  if (em('14')) { if (T === 'lugarDentro') LUGAR_TESTE158 = { andre: [GX - 0.45, 0.45] };
    if (T === 'lugarLimite') { const A = [GX - 0.45, 0.45], B = FILA_8.andre, f = s => lgDentro('andre', [lerp(A[0], B[0], s), lerp(A[1], B[1], s)]); let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (f(md) > 0) lo = md; else hi = md; } LUGAR_TESTE158 = { andre: [lerp(A[0], B[0], lo), lerp(A[1], B[1], lo)] }; } }
}

// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
