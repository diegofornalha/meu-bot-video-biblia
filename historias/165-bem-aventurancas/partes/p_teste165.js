function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  // [r2] os casos GERAIS do corpo sozinho no 09 medem o CORPO sem objeto: a tigela sai das mãos (e do quadro) antes deles (só os casos tg/ot/baTigela ficam com ela)
  if (_cena.startsWith('09') && T !== 'nenhum' && !/^(tg|ot|baTigela)/.test(T)) { TIG165.visible = false; _segura = _segura.filter(sg => sg.dono !== 'povo1'); if (_pose.povo1) _pose.povo1.segura = false; _obj = null; _objMin = 0; _tigela165 = null; }
  const Ps = _pose.povo1, Pr = _pose.joao;   // [165] REMAPEADO: o corpo SOZINHO e parado: o VELHO no 09 (16,30–18,70; a mão só sobe em 17,2); o corte com a MESMA pessoa: 21 → 22 (JOÃO, 42,88)
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('09')) { cards.povo1.m.position.x += 1.6; cards.povo1.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('09') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('09') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('09') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && _pose.jesus && Math.abs(t - 0.2) < 0.05) _pose.jesus.blink = true;
  if (T === 'fala' && em('09')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('09')) { hemi.intensity *= 1 + 4 * ease(t, 16.6, 16.9); key.intensity *= 1 + 4 * ease(t, 16.6, 16.9); skyMat.uniforms.top.value.multiplyScalar(1 + 1.5 * ease(t, 16.6, 16.9)); skyMat.uniforms.hor.value.multiplyScalar(1 + 1.5 * ease(t, 16.6, 16.9)); }   // [150] + o CÉU (no close do 02 o céu é metade do quadro e as luzes não o tocam)
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('09')) { const Q = ARCO.povo1; camAt([Q[0], 0.3, Q[1] - 1.4], [Q[0], 0.05, Q[1] + 1], 40, false); }   // [r2] o povo1 ajoelhado: a câmera mais baixa e mais perto corta a cabeça em cima
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('09')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.povo1.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.povo1.m.position.x - Rt.x * (hw + 0.05), cards.povo1.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('09')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.povo1.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('09')) { cards.povo1.m.material.transparent = true; cards.povo1.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('09') && t > 16.6) cards.povo1.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [(RJ_SAI[0][0] + RJ_SAI[1][0]) / 2, 0.95, -5.6], CAM9_0 = () => pos(AL9, 4, 6.4, 0.35);   // [165] a câmera do INÍCIO do 22 (João dos dois lados do corte 21 → 22, 42,88 s)   // [159] a câmera do INÍCIO do 02 (Daniel de perto), Daniel dos dois lados do corte 01 → 02 (2,90 s)
  if (T === 'tingeCorte' && em('22')) cards.joao.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('21')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(RJ.joao[0], 0.9, RJ.joao[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('21')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('21')) orbita(0, 1, -0.28);   // [165] no 22 (d 6,4) 0,28 m dá os mesmos 10–15% na tela que 0,16 m no close de 159   // [159] no close do 02 (d 3,7) 0,16 m já dá 10–15% na tela
  if (T === 'jumpCutAnguloLimite' && em('21')) orbita(14.9, 1, -0.28);
  if (T === 'exprCorte' && em('22') && Pr && t < 43.3) Pr.e = 'alegre';   // [165] João está triste dos dois lados: o salto é para o alegre
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('21')) Pr.e = 'serenoSorri'; if (em('22') && t < 43.3) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('21') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('21') && t > 42.5) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('22') && t < 43.2) Object.assign(Pr.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('09') && Ps && t > 16.6) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (o servo não tem barba: a mão no queixo)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('09') && Ps) { const D = ELENCO.povo1, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('povo1', 300, 400), s1 = poseCartao('povo1', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao, rTop = (Ps.concha === true || Ps.concha === (sd < 0 ? 'e' : 'd')) ? 26 : 19; return (Math.hypot((u - 300) / ax, (vv - rTop - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };   // [r1] o mesmo rTop da W13 (26 com a palma em concha: o povo1 agora está com as duas em concha)
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('09') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('24')) { brilha('joao', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'joao') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('09') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('09') && Ps) { Ps.aj = 0.6; Ps.solas = true; _ajoelha = null; }   // [r2] o povo1 agora ajoelha DE VERDADE no 09 (com _ajoelha): o caso tira o pedido
  if (T === 'luzFrente' && em('24')) { const R0 = rostoCartao('joao'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('09') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('09') && Ps) Ps.luz = true;
  if (T === 'letra' && em('01') && _pose.jesus) _pose.jesus.perg = true;
  if (T === 'arma' && em('09') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('21') && t > 42.5) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('22') && t < 43.2) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('09') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('povo1'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('09') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('povo1'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('09') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('povo1'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('21') && t > 42.5) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('22') && t < 43.2) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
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
  if (T === 'luzMenteLimite' && em('24') && _luzMente) luzLim('joao');
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('09') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('09') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('09') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('09') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('povo1'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('povo1', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('09')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('09')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('09') && Ps && Math.round(t * 30) >= 498) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('povo1', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('09') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('09') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('09') && Ps && t < 17.4) punW();
  if (T === 'punhosWLimite' && em('09') && Ps) { const f = Math.round(t * 30); if (f >= 498 && f <= 501) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('09') && Ps && t < 17.4) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('09') && Ps && t < 17.4) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('09') && Ps && t < 17.4) { Object.assign(Ps.arms, { armL: SOLTO_O.armL, bendL: SOLTO_O.bendL }); Ps.concha = 'e'; }   // [r1] a mão esquerda SOLTA (o povo1 agora está com as duas em concha no peito)
  if (T === 'darOmbrosLimite' && em('09') && Ps && t < 17.4) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('09') && Ps && t < 17.4) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.povo2, Pv = _pose.vizinha;   // [165] a amiga (à esquerda) e a mulher que chorava (à direita) no 13
  if (T === 'maosDadas' && em('13') && Ph && Pv && t > 24.45) { const M = cards.povo2.m.position.clone().lerp(cards.vizinha.m.position, 0.5); M.y = cards.povo2.m.position.y + (1000 - 560) * 0.002 * cards.povo2.m.scale.x;
    const [u1, v1] = noDesenho('povo2', M, 0, 0), [u2, v2] = noDesenho('vizinha', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['povo2', 'vizinha']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra139(T, t, em);
  testeQuebra148(T, t, em);
  testeQuebra150(T, t, em);
  testeQuebra159(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 a luz atrás do homem que ora (22) SEM a subida das peças (glowSemChao desfeito: a peça de baixo do contraluz atravessa o chão) e no LIMITE (a força baixada por
  //   bissecção na própria medida até o degrau ficar em 8,0–8,3)
  if (em('24') && (T === 'glowChao' || T === 'glowChaoLimite')) { const kl = 1; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('joao', 0.47 * kl); contraluzDe('joao', 0.39 * kl);
    { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.joao.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'joao'; }   // (uma peça do contraluz ao LADO dele, à vista, com a borda de baixo ATRAVESSANDO o chão, como no render reprovado de 133)
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible), o0 = ms.map(m => m.material.opacity); let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); } }
}// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), REMAPEADOS (150): a palma aberta no cinto no bom sozinho (02), o glow no chão do morro no 19 (e o L5 no contraluz do 17), a raiva do bom no 07 ═════════
//   (retirados por falta de cena: Q1 QUIETO — ninguém fica "quieto e de lado" nesta história —, K7, L6, A3, C1 e o PÔR DO SOL S1 — não há pôr do sol aqui)
function testeQuebra137(T, t, em) {
  const Pf = _pose.povo1, Pa = _pose.pedro;
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (dobra133(1, 612)) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 435..441 = 14,50–14,70 s); o mesmo com
  //   6 quadros (naoCinto6) NÃO pode acusar
  const palmaJ = A => { Object.assign(Pf.arms, A); Pf.palmas = 'd'; Pf.palmasK = 1; };
  if (T === 'naoCinto' && em('09') && Pf && t > 16.6) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('09') && Pf) { const f = Math.round(t * 30); if (f >= 498 && f <= 504) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('09') && Pf) { const f = Math.round(t * 30); if (f >= 498 && f <= 503) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (19): uma peça de glow com o centro NA PAREDE da rua, e no LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('13')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, -0.6), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (07): o 1º filho com o rosto 'firme' (família da raiva) no "não quero"
  if (T === 'raivaFilho' && em('08') && Pa) Pa.e = 'firme';   // [165] Pedro no 08
}
// ═════════ [139] os casos das regras de 139 que valem aqui (P5, E9, OI), REMAPEADOS (150) ═════════
//   (retirados por falta de cena: AL aponta-longe, NG a negação e J9 a moldura — ninguém aponta longe nem nega com a cabeça, e não há parábola (a J9 só mede com a MOLDURA à vista) —, AG/AF a manga e o pescoço, CB cobrar, ES escolta, RO rolo, LV levanta, SA sai, K9 mesa, A13 a coroa — não há rei, mesa, rolo nem escolta)
function testeQuebra139(T, t, em) {
  const Pj = _pose.jesus, Pf = _pose.povo1;   // [165] a E9 em JESUS: o do 07 e o do 30
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // P5 (a pele do cartão 'servo', regra herdada que continua na AUDIT) bem mais escura e no LIMITE (30,05)
  if ((T === 'peleServo' || T === 'peleServoLimite') && em('09')) { const c0 = window._pele0 || (window._pele0 = ELENCO.servo.pele), base = new THREE.Color(c0), med = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 6;
    const poe = s => { ELENCO.servo.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.servo.pele) - med; };
    if (T === 'peleServo') poe(0.6); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // E9 Jesus com o sorriso (serenoSorri) no 14 e com os olhos a meio ('calmo') no 16
  if (T === 'jesusSorri' && em('07') && Pj) Pj.e = 'serenoSorri';
  if (T === 'jesusCalmo' && em('30') && Pj) Pj.e = 'calmo';
  // OI a palma de pé AO LADO do ombro (u 499, v 515: a reprovada como "oi") no "não" do 07; no LIMITE: o punho a 30,0x unidades além da linha do ombro
  const emNao = em('09') && Pf && t > 16.6 && t < 16.8;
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
  if (T === 'cruzaOutro' && em('09') && _pose.povo1) { _pose.povo1.cruza = true; _cruzados.push('povo1'); }
  // P6 a pele do sacerdote bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 de luminância abaixo da média dos outros)
  if ((T === 'peleSac' || T === 'peleSacLimite') && em('09')) { const c0 = window._peleS || (window._peleS = ELENCO.sac.pele), base = new THREE.Color(c0), med = P6_OUT.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / P6_OUT.length;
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
  if (em('09')) {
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
  if ((T === 'peleMau' || T === 'peleMauLimite') && em('09')) { const c0 = window._peleM || (window._peleM = ELENCO.mau.pele), base = new THREE.Color(c0), med = (lumHex(ELENCO.bom.pele) + lumHex(ELENCO.jesus.pele)) / 2;
    const poe = s => { ELENCO.mau.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.mau.pele) - med; };
    if (T === 'peleMau') poe(0.45); else { const [lo] = bis(poe, -30.05, 0.2, 1); poe(lo); } }
  // VC "vira a cara": não vira (o olhar fica onde estava); no LIMITE (look 0,299 < 0,3); já começa virado (0,6) e no LIMITE (0,001 > 0); o rosto do fim triste (não indignado)
  if (em('13') && _vira150 && _pose.vizinha) { const P = _pose.vizinha, M = _vira150, d = M.dir;   // [165] a mulher que chorava vira para a amiga no 13 (os valores vezes o lado do alvo)
    if (T === 'viraNao' && t >= M.b) P.look = -0.1 * d;
    if (T === 'viraLimite' && t >= M.b) P.look = 0.299 * d;
    if (T === 'viraJa' && t <= M.a + 1e-6) P.look = 0.6 * d;
    if (T === 'viraJaLimite' && t <= M.a + 1e-6) P.look = 0.001 * d; }
  // OL "olha pra jesus": não olha; no LIMITE (0,299); já começa olhando, no LIMITE (0,001)
  if (em('16') && _olha150 && _pose.jesus) { const P = _pose.jesus, M = _olha150, d = M.dir;   // [165] Jesus corre o olhar pela multidão no 16 (para a DIREITA: dir +1)
    if (T === 'olhaNao' && t >= M.b) P.look = -0.1 * d;
    if (T === 'olhaLimite' && t >= M.b) P.look = 0.299 * d;
    if (T === 'olhaJaLimite' && t <= M.a + 1e-6) P.look = 0.001 * d; }
  // TU o "você" de JESUS no 13 ([rev 1] era o do outro no 05: lá agora é o DEDO da zombaria, ZB): a palma recolhida para dentro do ombro (u 220); no LIMITE (o punho a
  //   29,99 além do ombro, bissecção no próprio bracoPos); sem a concha; e o bom posto do OUTRO lado (a palma vai para o lado oposto)
  if (em('13') && _tu150 && _pose.povo2) { const P = _pose.povo2;   // [165] o "você" da amiga para a mulher que chorava (à DIREITA: a mão direita, sd 1) no 13
    if (T === 'tuDentro') Object.assign(P.arms, ikBaixo(1, 380, 560));
    if (T === 'tuLimite') { const fora = u => bracoPos({ ...P.arms, ...ikBaixo(1, u, 560) }, 1).mao[0] - OMBRO[1];   // (fora = (u − ombro)·sd, sd = 1: cresce com u)
      let lo = 386, hi = 500; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (fora(md) >= OI_FORA - 0.01) hi = md; else lo = md; } Object.assign(P.arms, ikBaixo(1, lo, 560)); }
    if (T === 'tuSemConcha') P.concha = false;
    if (T === 'tuLado') poe('vizinha', ARCO.vizinha[0] + 1.9, ARCO.vizinha[1]); }
  // (ZB a zombaria e AC o acolhido: retirados — não há zombaria nem acolhida nesta história; as regras ficam na AUDIT)
  // PZ o paraíso: uma peça REDONDA acesa no céu (o disco/sol); a luz no corpo do bom; a coluna com uma peça a menos (o limite: a contagem é inteira); a coluna que não
  //   encosta no chão (+0,6 m) e no LIMITE (base a 0,1001); a que nasce DENTRO do quadro (topo 0,85) e no LIMITE (0,999); o bom fora da parte cheia (e 0,8) e no LIMITE
  //   (0,6001); a poça fraca (× 0,2) e no LIMITE (a menor das duas medidas logo abaixo de 40); sem a poça
  if (em('28') && _paraiso) {   // [165] a coluna de Deus no 28 (os três discípulos)
    if (T === 'paraisoDisco') { const P = cam.position.clone().addScaledVector(cam.getWorldDirection(V3(0, 0, 0)), 7).add(V3(0, 1.6, 0)); glowT('q', P.x, P.y, P.z, 0.9, 0.5); }
    if (T === 'paraisoCorpo') luzAtras('joao', 0.47);
    const col = POOLS.p.filter(g => g.visible && g.userData.paraiso), mexe = dy => col.forEach(g => { g.position.y += dy; g.updateMatrixWorld(true); });
    const base = () => Math.min(...col.map(g => g.localToWorld(V3(0, -0.5, 0)).y)), topo = () => Math.max(...col.map(g => { const P = g.localToWorld(V3(0, 0.5, 0)); return proj(P.x, P.y, P.z)[1]; }));
    if (col.length && T === 'paraisoFalta') col[col.length - 1].visible = false;
    if (col.length && T === 'paraisoAlta') mexe(0.6);
    if (col.length && T === 'paraisoAltaLimite') mexe(0.1001 - base());
    if (col.length && (T === 'paraisoDentro' || T === 'paraisoDentroLimite')) { const alvo = T === 'paraisoDentro' ? 0.85 : 0.999; let lo = -8, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; mexe(md); const v = topo(); mexe(-md); if (v < alvo) lo = md; else hi = md; } mexe(hi); if (topo() > alvo) mexe(lo - hi); }
    const naE = e => { const rx = 0.75 * POCA_H.scale.x, rz = 0.75 * POCA_H.scale.y, a = Math.PI - 0.15; poe('joao', POCA_H.position.x + rx * e * Math.cos(a), POCA_H.position.z + rz * e * Math.sin(a)); };
    if (T === 'paraisoFora') naE(0.8);
    if (T === 'paraisoForaLimite') naE(0.6001);
    const o0 = POCA_H.material.opacity;
    if (T === 'paraisoFraca') POCA_H.material.opacity = o0 * 0.2;
    if (T === 'paraisoFracaLimite') { const mn = () => Math.min(...DISC3.map(k => pocaNaFrente(k) ?? 999)); let lo = 0, hi = 1;
      for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; POCA_H.material.opacity = o0 * md; if (mn() < POCA_CONTRASTE) lo = md; else hi = md; } POCA_H.material.opacity = o0 * lo; }
    if (T === 'paraisoSemPoca') POCA_H.visible = false; }
  // MD "muda tudo": a luz do fim baixada a 15% (cresce pouco); no LIMITE (a força achada por bissecção na própria medida até a subida ficar em 7,90–7,95: logo abaixo de 8, e a mensagem com 1 casa não arredonda para 8,0)
  if (em('24') && _muda150 && t >= _muda150.b) { const z = _md150[_cena]; if (z && z.ini != null && !z.fim) { const ms = Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === 'joao' || g.userData.luzDe === 'joao')), o0 = ms.map(m => m.material.opacity), poeF = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    if (T === 'mudaPouco') poeF(0.15);
    if (T === 'mudaLimite') { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const md = (lo + hi) / 2; poeF(md); const v = luzContraste128(['joao']).joao; if (v != null && v - z.ini < MD_DEGRAU - 0.05) lo = md; else hi = md; } poeF(lo); } } }
  // (SF: retirado — a regra só mede o elenco da 150, PL_KS; o exagero de sofrimento desta história é a RB)
}

// ═════════ [159] os casos das regras próprias (auditoria159): cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra159(T, t, em) {
  const medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length;
  const base = window._pj159 || (window._pj159 = Object.fromEntries(Object.keys(ELENCO).map(k => [k, ELENCO[k].pele])));
  const tinge = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(base[k]).multiplyScalar(f).getHexString());
  const bisB = (lo, hi, ok) => { for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ok(md)) lo = md; else hi = md; } return [lo, hi]; };   // ok(lo) passa, ok(hi) falha
  // [r1 · higiene] PJ é a regra de PELE dos grupos do ELENCO herdado de 159 (magos, babilônios, judeus: cartões que existem no motor mas não entram em 165); fica ligada e testada como está
  // PJ quem fica pior (os outros e os magos) bem mais escuro (× 0,6 linear) e no LIMITE (o primeiro fator que já passa de −10); os babilônios todos mais escuros e no LIMITE
  if (em('09')) {
    if (T === 'pelePerde') tinge(PJ_PERDE, 0.6);
    if (T === 'pelePerdeLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(PJ_PERDE, f); return medL(PJ_PERDE) - medL(PJ_GANHA) >= -GR_X; }); tinge(PJ_PERDE, hi); }
    if (T === 'peleBab') tinge(PJ_BAB, 0.6);
    if (T === 'peleBabLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(PJ_BAB, f); return Math.abs(medL(PJ_BAB) - medL(PJ_GANHA)) <= GR_X; }); tinge(PJ_BAB, hi); }
  } else if (T.startsWith('pele') && window._pj159) Object.keys(base).forEach(k => ELENCO[k].pele = base[k]);
  // (CT o cerco, VN o vinho/a bandeja, TR o nome novo, CP compara, RB robustos e TS o tesouro: retirados — sem cena nesta história; as regras ficam na AUDIT)
  // [165] OB o objeto do verbo pela borda: a BALANÇA do 12 (com a mesa) empurrada 1,5 m para a direita da tela; e no LIMITE (o 15: a câmera deslizada de lado, por
  //   bissecção na própria caixaTela, até a borda direita da balança e da mesa ficar em 0,9000–0,9001)
  if (T === 'objBorda' && em('12') && _obj) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); for (const o of _obj[1]) { o.position.addScaledVector(Rt, 1.5); o.updateMatrixWorld(true); } }
  if (T === 'objBordaLimite' && em('15') && _obj) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), m = dx => { cam.position.copy(P0).addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); return caixaTela(_obj[1]).x1; };
    let lo = 0, hi = 3; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (m(md) > OB_BORDA) hi = md; else lo = md; } m(hi); }
  // [165] TP o TELEPORTE: o fim do 21 e o 22 com a MESMA câmera (a do início do 22): João posto 1 m à esquerda no 22; e no LIMITE: João posto, por bissecção na mesma
  //   medida da regra, a 10,00x% do lugar dele no fim do 21
  if ((T === 'teleporte' || T === 'teleporteLimite') && (em('21') && t > 42.7 || em('22'))) { const A = RJ.joao, al = [(RJ_SAI[0][0] + RJ_SAI[1][0]) / 2, 0.95, -5.6]; camAt(pos(al, 4, 6.4, 0.35), al, 36);
    if (em('22') && T === 'teleporte') poe('joao', A[0] - 1.0, A[1]);
    if (em('22') && T === 'teleporteLimite') { const q = x => { poe('joao', x, A[1]); const M = poseCartao('joao', 300, 560); return proj(M.x, M.y, M.z); }, q0 = q(A[0]), d = x => { const r = q(x); return Math.hypot((r[0] - q0[0]) / 2, (r[1] - q0[1]) / 2); };
      let lo = A[0], hi = A[0] - 1.2; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (d(md) > TP_POS) hi = md; else lo = md; } poe('joao', hi, A[1]); } }
  testeQuebra165(T, t, em);
}

// ═════════ [165] os casos das regras próprias (auditoria165): cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra165(T, t, em) {
  const medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length;
  const base = window._pj165 || (window._pj165 = Object.fromEntries(Object.keys(ELENCO).map(k => [k, ELENCO[k].pele])));
  const tinge = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(base[k]).multiplyScalar(f).getHexString());
  const bisB = (lo, hi, ok) => { for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ok(md)) lo = md; else hi = md; } return [lo, hi]; };   // ok(lo) passa, ok(hi) falha
  const Rt = () => V3(1, 0, 0).applyQuaternion(cam.quaternion);
  // PE quem rejeita/briga todos mais escuros (× 0,6 linear) e no LIMITE (o primeiro fator que já passa de −GR_X); o pobre mais escuro e no LIMITE
  if (em('09')) {
    if (T === 'peleRej') tinge(REJ165, 0.6);
    if (T === 'peleRejLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(REJ165, f); return medL(REJ165) - medL(PE_OUT) >= -GR_X; }); tinge(REJ165, hi); }
    if (T === 'pelePobre') tinge([POBRE165], 0.6);
    if (T === 'pelePobreLimite') { const [, hi] = bisB(1, 0.5, f => { tinge([POBRE165], f); return medL([POBRE165]) - medL(PE_OUT) >= -GR_X; }); tinge([POBRE165], hi); }
  } else if ((T.startsWith('peleRej') || T.startsWith('pelePobre')) && window._pj165) Object.keys(base).forEach(k => ELENCO[k].pele = base[k]);
  // PR quem rejeita ENCOSTA: o colega posto colado em João (21); e no LIMITE: o colega deslizado, por bissecção no próprio escGap139, até a folga ficar logo abaixo de PR_MIN
  if (em('21') && _rej165) { const J = RJ.joao, C = RJ.colega;
    if (T === 'prPerto') poe('colega', J[0] + 0.35, C[1]);
    if (T === 'prLimite') { const [lo] = bisB(J[0] + 0.3, C[0], x => { poe('colega', x, C[1]); cards.colega.m.updateMatrixWorld(true); return escGap139('colega', 'joao').d < PR_MIN - 0.00005; }); poe('colega', lo, C[1]); } }
  // BA os sinais: o pobre sem a palma (09); a mulher sem o choro (10); o manso sem a mão no peito (11: a mão volta para baixo e a marca sai); a palma do "herdar" que não
  //   aponta (14); a balança do 12 quase reta (5°) e no LIMITE (BA_BAL_MIN − 0,001); a do 15 ainda torta (5°) e no LIMITE (BA_BAL_EQ + 0,001)
  const rebal = a => { if (!_bal165) return; const M = _bal165.M; poeAdereco(BALANCA165, V3(0, 0, 0), _bal165.L, a.toFixed(3)); ancora(BALANCA165, ...BAL_BASE, V3(M.x, M.h, M.z), _bal165.L, a.toFixed(3)); _bal165.a = a; };
  if (T === 'baTigela' && em('09') && _pose.povo1) { _segura = _segura.filter(sg => sg.dono !== 'povo1'); TIG165.visible = false; }   // [r2] o sinal do "pobre" é a tigela vazia nas mãos
  // TG (revisão r2) a tigela ESCONDIDA (fora do quadro); PEQUENA (× 0,4); e no LIMITE: encolhida, por bissecção na própria altura da TG, até TG_ALT − 0,00005
  if (em('09') && _tigela165) { const alt = () => { TIG165.updateMatrixWorld(true); const c = caixaTela([TIG165]); return c ? (c.y1 - c.y0) / 2 : 0; }, sc = f => { TIG165.scale.setScalar(f); return alt(); };
    if (T === 'tgEscondida') TIG165.visible = false;
    if (T === 'tgPequena') sc(0.4 * TIG165.scale.x);   // [r3] relativo: a escala de base agora vem das mãos (≈ 0,87)
    if (T === 'tgLimite') { const [lo] = bisB(0.3, 1, f => sc(f) < TG_ALT - 0.00005); sc(lo); }
    // [r3] o interior claro: a parede da cor do exterior (falha) e, no limite, a parede misturada até ficar TG_ESC − 0,00005 abaixo do exterior
    const ud = TIG165.userData, cE = ud.fora.material.color.clone(), dlP = f => { ud.parede.material.color.copy(new THREE.Color(COR_TIG165_PAREDE).lerp(cE, f)); return lumCor165(cE) - lumCor165(ud.parede.material.color); };
    if (T === 'tgClaro') ud.parede.material.color.copy(cE);
    if (T === 'tgClaroLimite') { const [, hi] = bisB(0, 1, f => dlP(f) >= TG_ESC - 0.00005); dlP(hi); }
    // [r3 · conferência] o exterior da cor da PELE: o exterior pintado com a pele do povo1 (falha: 0) e, no limite, misturado até ficar TG_PELE − 0,00005 da pele
    if (T === 'tgPele') ud.fora.material.color.set(ELENCO.povo1.pele);
    if (T === 'tgPeleLimite') { const c0 = cE.clone(), cS = new THREE.Color(ELENCO.povo1.pele), dP = f => { ud.fora.material.color.copy(c0.clone().lerp(cS, f)); return tgPele165('povo1'); };
      const [, hi] = bisB(0, 1, f => dP(f) >= TG_PELE - 0.00005); dP(hi); }
    // [r3] o centro claro: o fundo da cor da borda (o degradê claro da r2)
    if (T === 'tgCentro') ud.fundo.material.color.set(COR_TIG165_BORDA);
    if (T === 'tgCentroLimite') { const cP = ud.parede.material.color.clone(), dF = f => { ud.fundo.material.color.copy(new THREE.Color(COR_TIG165_FUNDO).lerp(cP, f)); return lumCor165(ud.fundo.material.color) - lumCor165(cP); };
      const [, hi] = bisB(0, 2, f => dF(f) <= 0.00005); dF(hi); }   // o fundo 0,00005 mais CLARO que a parede (passa do lerp 1: a cor vai além da parede)
    // [r3] a borda de trás atrás do cartão: a tigela empurrada para o corpo até a borda de trás entrar 2 cm (falha) ou 0,05 mm (no limite) atrás do plano do cartão
    if (T === 'tgTras' || T === 'tgTrasLimite') { const cd = cards.povo1.m, n = V3(0, 0, 1).applyQuaternion(cd.getWorldQuaternion(new THREE.Quaternion())).normalize();
      if (n.dot(cam.position.clone().sub(cd.getWorldPosition(V3(0, 0, 0)))) < 0) n.negate();
      const alvo = T === 'tgTras' ? -0.02 : -0.00005, d0 = tgBordaTras165('povo1'); TIG165.position.addScaledVector(n, alvo - d0); TIG165.updateMatrixWorld(true); } }
  if (T === 'baChora' && em('10') && _pose.vizinha) _pose.vizinha.e = 'sad';
  if (T === 'baPeito' && em('11') && _pose.vizinho) { Object.assign(_pose.vizinho.arms, { ...SOLTO_O }); _maoPeito = null; }
  if (T === 'baHerda' && em('14') && _pose.vizinho) { Object.assign(_pose.vizinho.arms, { ...SOLTO_O }); _apontaLonge = null; }
  if (em('12') && T === 'baBalanca') rebal(5);
  if (em('12') && T === 'baBalancaLimite') rebal(BA_BAL_MIN - 0.001);
  if (em('15') && t >= BAL_T14[1] && T === 'baSaciado') rebal(5);
  if (em('15') && t >= BAL_T14[1] && T === 'baSaciadoLimite') rebal(BA_BAL_EQ + 0.001);
  // CS o consolo: ela continua triste depois da palavra; a amiga longe (+1,5 m) e no LIMITE (a amiga deslizada até os rostos ficarem a CS_DIST + 0,0001 m); ela já sorri antes
  if (em('13') && _bemav165 && _bemav165.sinal === 'consolo') { const V = ARCO.vizinha, A1 = [V[0] + 0.95, V[1] + 0.05], d = () => rostoCartao('vizinha').distanceTo(rostoCartao('povo2'));
    if (T === 'csTriste' && t >= _bemav165.desde) _pose.vizinha.e = 'sad';
    if (T === 'csLonge' && t >= _bemav165.desde) poe('povo2', A1[0] + 1.5, A1[1]);
    if (T === 'csLimite' && t >= _bemav165.desde) { const [lo, hi] = bisB(A1[0], A1[0] + 1.5, x => { poe('povo2', x, A1[1]); return d() <= CS_DIST + 0.0001; }); poe('povo2', hi, A1[1]); }
    if (T === 'csAntes' && t < _bemav165.desde - 0.5) _pose.vizinha.e = 'alegre'; }
  // PZ a paz: no fim o falador ainda olha para longe e no LIMITE (look·dir 0,299); no começo os dois já se olham e no LIMITE (look·dir 0); o pacificador posto FORA do meio
  if (em('19') && _paz165) { const [p, q] = _paz165.ks, dp = Math.sign(SPx(cards[q].m.position)[0] - SPx(cards[p].m.position)[0]), P = _pose[p];
    if (T === 'pzNaoVira' && t >= _paz165.b) P.look = -0.5 * dp;
    if (T === 'pzLimite' && t >= _paz165.b) P.look = 0.299 * dp;
    if (T === 'pzJa' && t <= _paz165.a + 1e-6) P.look = 0.4 * dp;
    if (T === 'pzJaLimite' && t <= _paz165.a + 1e-6) P.look = 0;
    if (T === 'pzMeio') poe('f2', ARCO.falador[0] - 0.95, ARCO.f2[1]); }
  // DE uma FIGURA (um cartão) posta na luz do 28; e no LIMITE: o cartão deslizado de lado até o centro ficar em |x| = DE_X − 0,0001 da tela
  if (em('28') && _deus165) { const C = cards.pedro.m.position, R = Rt(), x = s => { P_teste('jesus', C.x + R.x * s, C.z + R.z * s); return Math.abs(proj(cards.jesus.m.position.x, cards.jesus.m.position.y + 0.9, cards.jesus.m.position.z)[0]); };
    if (T === 'deFigura') x(0.4);
    if (T === 'deLimite') { const [lo] = bisB(0.4, 6, s => x(s) < DE_X - 0.0001); x(lo); } }
  // FP (revisão r1) PÉS NA CABEÇA: o fiel posto logo atrás de Jesus, na vertical dele (01); e no LIMITE: o fiel recuado, por bissecção no próprio fpGap165, até a
  //   folga ficar logo abaixo de FP_MIN (FP_MIN − 0,00005)
  if (em('01') && cards.fiel && cards.fiel.m.visible) { const z = PE0[1], g = x => { poe('fiel', x, z, hM(x, z)); cards.fiel.m.updateMatrixWorld(true); return fpGap165('jesus', 'fiel'); };
    if (T === 'fpPes') g(PE0[0] - 4.0);
    if (T === 'fpLimite') { const [lo] = bisB(PE0[0] - 4.0, PE0[0] - 8.5, x => { const v = g(x); return v != null && v < FP_MIN - 0.00005; }); g(lo); } }
  // AP (revisão r1) APONTAR o morro: o braço do "você" (LONGE_D148: o antebraço de lado à altura da cintura, a palma para cima) no lugar do braço que aponta (14); e no
  //   LIMITE: o alvo subido, por bissecção no próprio apAng165, até o pior ângulo passar AP_ANG por 0,00005°
  if (em('14') && _aponta165) {
    if (T === 'apAntebraco') { const A = vai(LONGE_D148, 1); Object.assign(_pose.vizinho.arms, { armR: A.armR, bendR: A.bendR }); }
    if (T === 'apLimite') { const A = _aponta165.alvo, y0 = A.y, pior = y => { A.y = y0 + y; const a = apAng165(_aponta165); return a ? Math.max(a.ant, a.mao) : 999; };
      const [, hi] = bisB(0, 60, y => pior(y) <= AP_ANG + 0.00005); pior(hi); } }
  // OT (revisão r2) o braço em T com a mão no ombro: a "concha de asas" da r1 (as duas mãos a v 478, cotovelos para fora) no velho do 09; e no LIMITE: o braço esquerdo
  //   com o cotovelo a OT_DV − 0,0001 px abaixo do ombro e o antebraço voltando até o ombro (a mão a ~0 px dele)
  if (em('09') && _pose.povo1) { const P = _pose.povo1;
    if (T === 'otAsas') Object.assign(P.arms, ikFora(-1, 221, 478), ikFora(1, 379, 478));
    if (T === 'otLimite') { const a1 = -Math.acos((OT_DV - 0.0001) / 120), a2 = a1 + Math.PI; Object.assign(P.arms, { armL: -a1, bendL: a1 - a2 }); } }
  // SE Jesus "levanta" no meio da fala (07: aj 0,5) e no LIMITE (aj SE_AJ − 0,0001)
  if (em('07') && _senta165 && _pose.jesus) { if (T === 'seMeio') _pose.jesus.aj = 0.5; if (T === 'seLimite') _pose.jesus.aj = SE_AJ - 0.0001; }
}

// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
