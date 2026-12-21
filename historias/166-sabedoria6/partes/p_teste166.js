// [166] os casos de 159 REMAPEADOS: o BUSCADOR SOZINHO no 02 (2,90–7,62; o corpo parado); o corte com a MESMA pessoa: 01 → 02 (2,90 s, o mesmo da 159); a luz que cresce atrás da vizinha no 15; o VIRA no 07 e o OLHA no 03; o glow duro na parede do 12; o TP no corte 09 → 10
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Ps = _pose.buscador, Pr = _pose.buscador;   // [159] REMAPEADO: o corpo: DANIEL SOZINHO no 02 (2,90–4,92; o rosto vira em 4,45–4,85, o corpo parado); o corte com a MESMA pessoa: 01 → 02 (Daniel, 2,90)
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('02')) { cards.buscador.m.position.addScaledVector(V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), 0.7); cards.buscador.m.updateMatrixWorld(); }
  if (T === 'citado' && em('03')) _foco = [];   // [166] o 01 não tem CITA: o 03 ("quem ama", 9,04–9,52)
  if (T === 'antebracoX' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && _pose.buscador && Math.abs(t - 0.2) < 0.05) _pose.buscador.blink = true;
  if (T === 'fala' && em('02')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('02')) { hemi.intensity *= 1 + 4 * ease(t, 4.4, 4.7); key.intensity *= 1 + 4 * ease(t, 4.4, 4.7); skyMat.uniforms.top.value.multiplyScalar(1 + 1.5 * ease(t, 4.4, 4.7)); skyMat.uniforms.hor.value.multiplyScalar(1 + 1.5 * ease(t, 4.4, 4.7)); }   // [150] + o CÉU (no close do 02 o céu é metade do quadro e as luzes não o tocam)
  if (T === 'brilhoCorte' && em('03')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('02')) camAt([BA166[0], 0.6, BA166[1] + 2.2], [BA166[0], 0.45, BA166[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('02')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.buscador.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect, nx = cards.buscador.m.position.clone().project(cam).x, o = hw * (1 + nx) + 0.05; P_teste('fiel', cards.buscador.m.position.x - Rt.x * o, cards.buscador.m.position.z - Rt.z * o); }   // [166] o buscador fora do centro (x NDC nx): a borda esquerda fica a hw·(1+nx) dele
  if (T === 'cabecas' && em('02')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.buscador.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('02')) { cards.buscador.m.material.transparent = true; cards.buscador.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('02') && t > 4.4) cards.buscador.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [AX - 1.34, 1.3, -0.1], CAM9_0 = () => pos(AL9, -30, 8.2, -0.5);   // [166] a câmera do INÍCIO do 02 (o buscador dos dois lados do corte 01 → 02, 2,90 s)   // [159] a câmera do INÍCIO do 02 (Daniel de perto), Daniel dos dois lados do corte 01 → 02 (2,90 s)
  if (T === 'tingeCorte' && em('02')) cards.buscador.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('01')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(BA166[0], 0.9, BA166[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('01')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('01')) orbita(0, 1, 0.38);   // [166] no 02 (a 8,2 m, o buscador à direita): 0,38 m para a DIREITA dá 10–15% na tela sem cortá-lo   // [159] no close do 02 (d 3,7) 0,16 m já dá 10–15% na tela
  if (T === 'jumpCutAnguloLimite' && em('01')) orbita(14.9, 1, 0.38);
  if (T === 'exprCorte' && em('02') && Pr && t < 3.3) Pr.e = 'sad';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('01')) Pr.e = 'serenoSorri'; if (em('02') && t < 3.3) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('01') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('01') && t > 2.5) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('02') && t < 3.2) Object.assign(Pr.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('02') && Ps && t > 4.4) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (o servo não tem barba: a mão no queixo)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('02') && Ps) { const D = ELENCO.buscador, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('buscador', 300, 400), s1 = poseCartao('buscador', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('15')) { brilha('vizinha', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'vizinha') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('02') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('02') && Ps) { Ps.aj = 0.6; Ps.solas = true; }
  if (T === 'luzFrente' && em('15')) { const R0 = rostoCartao('vizinha'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('02') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('02') && Ps) Ps.luz = true;
  if (T === 'letra' && em('01') && _pose.buscador) _pose.buscador.perg = true;
  if (T === 'arma' && em('02') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('01') && t > 2.5) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('02') && t < 3.2) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('02') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('buscador'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('02') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('buscador'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('02') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('buscador'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('01') && t > 2.5) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('02') && t < 3.2) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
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
  if (T === 'luzMenteFraca' && em('15') && _luzMente) _luzMente.ks.flatMap(_luzK).forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('15') && _luzMente) luzLim('vizinha');
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('02') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('02') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('02') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('buscador'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('buscador', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('02')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('02')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('02') && Ps && Math.round(t * 30) >= 132) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('buscador', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('02') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('02') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('02') && Ps && t < 5.2) punW();
  if (T === 'punhosWLimite' && em('02') && Ps) { const f = Math.round(t * 30); if (f >= 132 && f <= 135) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('02') && Ps && t < 5.2) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('02') && Ps && t < 5.2) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('02') && Ps && t < 5.2) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('02') && Ps && t < 5.2) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('02') && Ps && t < 5.2) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  // (maosDadas: retirado — ninguém fica lado a lado com outro nesta história; a regra fica na AUDIT)
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra139(T, t, em);
  testeQuebra148(T, t, em);
  testeQuebra150(T, t, em);
  testeQuebra159(T, t, em);
  testeQuebra166(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 a luz atrás do homem que ora (22) SEM a subida das peças (glowSemChao desfeito: a peça de baixo do contraluz atravessa o chão) e no LIMITE (a força baixada por
  //   bissecção na própria medida até o degrau ficar em 8,0–8,3)
  if (em('14') && (T === 'glowChao' || T === 'glowChaoLimite')) { const kl = 1; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('vizinha', 0.47 * kl); contraluzDe('vizinha', 0.39 * kl);
    { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.vizinha.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'vizinha'; }   // (uma peça do contraluz ao LADO dele, à vista, com a borda de baixo ATRAVESSANDO o chão, como no render reprovado de 133)
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible), o0 = ms.map(m => m.material.opacity); let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); } }
}// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), REMAPEADOS (150): a palma aberta no cinto no bom sozinho (02), o glow no chão do morro no 19 (e o L5 no contraluz do 17), a raiva do bom no 07 ═════════
//   (retirados por falta de cena: Q1 QUIETO — ninguém fica "quieto e de lado" nesta história —, K7, L6, A3, C1 e o PÔR DO SOL S1 — não há pôr do sol aqui)
function testeQuebra137(T, t, em) {
  const Pf = _pose.buscador, Pa = _pose.aspenaz;
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (dobra133(1, 612)) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 435..441 = 14,50–14,70 s); o mesmo com
  //   6 quadros (naoCinto6) NÃO pode acusar
  const palmaJ = A => { Object.assign(Pf.arms, A); Pf.palmas = 'd'; Pf.palmasK = 1; };
  if (T === 'naoCinto' && em('02') && Pf && t > 4.4) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('02') && Pf) { const f = Math.round(t * 30); if (f >= 132 && f <= 138) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('02') && Pf) { const f = Math.round(t * 30); if (f >= 132 && f <= 137) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (19): uma peça de glow com o centro NA PAREDE da rua, e no LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('12')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, -0.6), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (07): o 1º filho com o rosto 'firme' (família da raiva) no "não quero"
  if (T === 'raivaFilho' && em('02') && Pf && t > 4.4) Pf.e = 'firme';   // [166] o buscador no 02
}
// ═════════ [139] os casos das regras de 139 que valem aqui (P5, E9, OI), REMAPEADOS (150) ═════════
//   (retirados por falta de cena: AL aponta-longe, NG a negação e J9 a moldura — ninguém aponta longe nem nega com a cabeça, e não há parábola (a J9 só mede com a MOLDURA à vista) —, AG/AF a manga e o pescoço, CB cobrar, ES escolta, RO rolo, LV levanta, SA sai, K9 mesa, A13 a coroa — não há rei, mesa, rolo nem escolta)
function testeQuebra139(T, t, em) {
  const Pj = _pose.rei, Pf = _pose.buscador;   // [159] a E9 vale para o REI (o sorriso proibido): o rei do 06 e o do 34
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // P5 (a pele do cartão 'servo', regra herdada que continua na AUDIT) bem mais escura e no LIMITE (30,05)
  if ((T === 'peleServo' || T === 'peleServoLimite') && em('02')) { const c0 = window._pele0 || (window._pele0 = ELENCO.servo.pele), base = new THREE.Color(c0), med = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 6;
    const poe = s => { ELENCO.servo.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.servo.pele) - med; };
    if (T === 'peleServo') poe(0.6); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // E9 Jesus com o sorriso (serenoSorri) no 14 e com os olhos a meio ('calmo') no 16
  // (E9 jesusSorri/jesusCalmo: retirados — não há rei nem Jesus nesta história; a regra fica na AUDIT)
  // OI a palma de pé AO LADO do ombro (u 499, v 515: a reprovada como "oi") no "não" do 07; no LIMITE: o punho a 30,0x unidades além da linha do ombro
  const emNao = em('02') && Pf && t > 4.4 && t < 4.6;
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
  if (T === 'cruzaOutro' && em('02') && _pose.buscador) { _pose.buscador.cruza = true; _cruzados.push('buscador'); }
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
  if (em('07') && _vira150 && _pose.buscador) { const P = _pose.buscador, M = _vira150;   // [166] o buscador vira para a lamparina à porta (à DIREITA: dir +1) no 07
    if (T === 'viraNao' && t >= M.b) P.look = -0.1;
    if (T === 'viraLimite' && t >= M.b) P.look = 0.299;
    if (T === 'viraJa' && t <= M.a) P.look = 0.6;
    if (T === 'viraJaLimite' && t <= M.a) P.look = 0.001; }
  // OL "olha pra jesus": não olha; no LIMITE (0,299); já começa olhando, no LIMITE (0,001)
  if (em('03') && _olha150 && _pose.buscador) { const P = _pose.buscador, M = _olha150;   // [166] o buscador olha para a lamparina (à ESQUERDA: dir −1) no 03
    if (T === 'olhaNao' && t >= M.b) P.look = 0.1;
    if (T === 'olhaLimite' && t >= M.b) P.look = -0.299;
    if (T === 'olhaJaLimite' && t <= M.a) P.look = -0.001; }
  // TU o "você" de JESUS no 13 ([rev 1] era o do outro no 05: lá agora é o DEDO da zombaria, ZB): a palma recolhida para dentro do ombro (u 220); no LIMITE (o punho a
  //   29,99 além do ombro, bissecção no próprio bracoPos); sem a concha; e o bom posto do OUTRO lado (a palma vai para o lado oposto)
  // (TU o "você": retirado — ninguém aponta "você" nesta história; a regra fica na AUDIT)
  // (ZB a zombaria e AC o acolhido: retirados — não há zombaria nem acolhida nesta história; as regras ficam na AUDIT)
  // PZ o paraíso: uma peça REDONDA acesa no céu (o disco/sol); a luz no corpo do bom; a coluna com uma peça a menos (o limite: a contagem é inteira); a coluna que não
  //   encosta no chão (+0,6 m) e no LIMITE (base a 0,1001); a que nasce DENTRO do quadro (topo 0,85) e no LIMITE (0,999); o bom fora da parte cheia (e 0,8) e no LIMITE
  //   (0,6001); a poça fraca (× 0,2) e no LIMITE (a menor das duas medidas logo abaixo de 40); sem a poça
  // (PZ o paraíso: retirado — não há coluna nem poça de Deus nesta história; a regra fica na AUDIT)
  // MD "muda tudo": a luz do fim baixada a 15% (cresce pouco); no LIMITE (a força achada por bissecção na própria medida até a subida ficar em 7,90–7,95: logo abaixo de 8, e a mensagem com 1 casa não arredonda para 8,0)
  if (em('15') && _muda150 && t >= _muda150.b) { const z = _md150[_cena]; if (z && z.ini != null && !z.fim) { const ms = Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === 'vizinha' || g.userData.luzDe === 'vizinha')), o0 = ms.map(m => m.material.opacity), poeF = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    if (T === 'mudaPouco') poeF(0.15);
    if (T === 'mudaLimite') { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const md = (lo + hi) / 2; poeF(md); const v = luzContraste128(['vizinha']).vizinha; if (v != null && v - z.ini < MD_DEGRAU - 0.05) lo = md; else hi = md; } poeF(lo); } } }
  // (SF: retirado — a regra só mede o elenco da 150, PL_KS; o exagero de sofrimento desta história é a RB)
}

// ═════════ [159] os casos das regras próprias (auditoria159): cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra159(T, t, em) {
  const medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length;
  const base = window._pj159 || (window._pj159 = Object.fromEntries(Object.keys(ELENCO).map(k => [k, ELENCO[k].pele])));
  const tinge = (ks, f) => ks.forEach(k => ELENCO[k].pele = '#' + new THREE.Color(base[k]).multiplyScalar(f).getHexString());
  const bisB = (lo, hi, ok) => { for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ok(md)) lo = md; else hi = md; } return [lo, hi]; };   // ok(lo) passa, ok(hi) falha
  // PJ quem fica pior (os outros e os magos) bem mais escuro (× 0,6 linear) e no LIMITE (o primeiro fator que já passa de −10); os babilônios todos mais escuros e no LIMITE
  if (em('02')) {
    if (T === 'pelePerde') tinge(PJ_PERDE, 0.6);
    if (T === 'pelePerdeLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(PJ_PERDE, f); return medL(PJ_PERDE) - medL(PJ_GANHA) >= -GR_X; }); tinge(PJ_PERDE, hi); }
    if (T === 'peleBab') tinge(PJ_BAB, 0.6);
    if (T === 'peleBabLimite') { const [, hi] = bisB(1, 0.5, f => { tinge(PJ_BAB, f); return Math.abs(medL(PJ_BAB) - medL(PJ_GANHA)) <= GR_X; }); tinge(PJ_BAB, hi); }
  } else if (T.startsWith('pele') && window._pj159) Object.keys(base).forEach(k => ELENCO[k].pele = base[k]);
  // (CT o cerco: retirado — não há tendas nesta história; a regra fica na AUDIT)
  // VN o vinho: o rosto 'tonto' em Daniel diante da mesa do rei (19); a bandeja SEGURA pelo encarregado no 30 com o centro na linha dos ombros (v 400) e no LIMITE
  //   (v 455,0: ≤ 455, bissecção no próprio paraCartao)
  if (T === 'vinhoTonto' && em('02') && _pose.buscador) _pose.buscador.e = 'tonto';   // [166] no 02
  // (bandeja, TR o nome, CP compara, RB robustos: retirados — sem bandeja, troca de nome, comparação nem robustos nesta história; as regras ficam na AUDIT)
  // [r1] VN o rosto cansado ('tired', pálpebra caída) num dos outros no 29b
  if (T === 'vinhoCansado' && em('02') && _pose.buscador) _pose.buscador.e = 'tired';   // [166] no 02
  // [r1] OB o objeto do verbo pela borda: o jarro do 19 empurrado 1,5 m para a direita da tela; e no LIMITE (o 09: a câmera deslizada de lado, por bissecção na própria
  //   caixaTela, até a borda direita da mesa com as tábuas ficar em 0,9000–0,9001)
  if (T === 'objBorda' && em('01') && _obj) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); LAMP166.position.addScaledVector(Rt, -1.5); LAMP166.updateMatrixWorld(true); }   // [166] a lamparina do 01 empurrada 1,5 m para a esquerda
  if (T === 'objBordaLimite' && em('01') && _obj) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), m = dx => { cam.position.copy(P0).addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); return caixaTela(_obj[1]).x1; };
    let lo = 0, hi = 3; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (m(md) > OB_BORDA) hi = md; else lo = md; } m(hi); }
  // [r1] TP o TELEPORTE: o 15 com a câmera EXATA do fim do 14 (e o fim do 14 com ela também): Aspenaz, que no 14 está à direita, aparece à esquerda (1 m de pulo);
  //   e no LIMITE: Aspenaz posto, por bissecção na mesma medida da regra, a 10,00x% do lugar dele no fim do 14
  if ((T === 'teleporte' || T === 'teleporteLimite') && (em('09') && t > 32.8 || em('10'))) { const A = [BP166, -0.1], al = [BP166 + 0.05, 1.4, -0.1]; camAt(pos(al, 0, 4.1, -0.4), al, 36);   // [166] o 10 com a câmera EXATA do fim do 09 (o buscador parado em BP166; o pulo de 0,25 m para a direita fica dentro do quadro)
    if (em('10') && T === 'teleporte') poe('buscador', A[0] + 0.25, A[1]);
    if (em('10') && T === 'teleporteLimite') { const q = x => { poe('buscador', x, A[1]); const M = poseCartao('buscador', 300, 560); return proj(M.x, M.y, M.z); }, q0 = q(A[0]), d = x => { const r = q(x); return Math.hypot((r[0] - q0[0]) / 2, (r[1] - q0[1]) / 2); };
      let lo = A[0], hi = A[0] - 1.2; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (d(md) > TP_POS) hi = md; else lo = md; } poe('buscador', hi, A[1]); } }
  // (TS o tesouro: retirado — não há tesouro nesta história; a regra fica na AUDIT, só no plano '05 tesouro')
}

// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;

// ═════════ [166] os casos das regras próprias (auditoria166): cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra,
//   o valor posto logo ALÉM do limite: também precisa acusar — regra 140) ═════════
function testeQuebra166(T, t, em) {
  const bis = (lo, hi, ok, n = 50) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (ok(md)) lo = md; else hi = md; } return [lo, hi]; };   // ok(lo) passa, ok(hi) falha
  const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
  // SB: um cartão fora do _foco no plano da lamparina (01); no LIMITE a borda esquerda dele em x 0,9999 (deslizado de lado até entrar 0,0001 no quadro)
  if ((T === 'sabFigura' || T === 'sabFiguraLimite') && em('01')) { const B = cards.buscador.m.position, poeF = dx => { P_teste('fiel', B.x + Rt.x * dx, B.z + Rt.z * dx); cards.fiel.m.updateMatrixWorld(true); return caixaNDC166([cards.fiel.m]); };
    if (T === 'sabFigura') poeF(-1.4);
    else { const [, hi] = bis(4, 1, dx => { const c = poeF(dx); return !c || c.x0 > 0.9999; }); poeF(hi); } }
  // SB: a "figura de luz" (ELENCO.luz) no plano da lamparina (01) — o próprio buscador marcado como luz
  if (T === 'sabLuz') { if (em('01')) ELENCO.buscador.luz = true; else delete ELENCO.buscador.luz; }
  // LT: a lamparina pequena na palavra "ver" (03: 10,48–10,56) — empurrada 30 m para trás; no LIMITE a altura dela em 9,99x% (bissecção no próprio altObj)
  if ((T === 'lampPequena' || T === 'lampPequenaLimite') && em('03') && LAMP166.visible) { const P0 = LAMP166.position.clone(), B = V3(0, 0, -1).applyQuaternion(cam.quaternion); B.y = 0; B.normalize();
    const poeL = d => { LAMP166.position.copy(P0).addScaledVector(B, d); LAMP166.updateMatrixWorld(true); return altObj([LAMP166]); };
    if (T === 'lampPequena') poeL(30); else { const [, hi] = bis(0, 40, d => poeL(d) >= LT_MIN - 0.00008); poeL(hi); } }
  // LT: a lamparina ainda surgindo no FIM de "aparece" (06: 18,99–19,52) — escala 0,9; no LIMITE escala 0,99899 (logo abaixo de 0,999)
  if ((T === 'lampTarde' || T === 'lampTardeLimite') && em('06') && t >= 19.4 && LAMP166.visible) { LAMP166.scale.setScalar(T === 'lampTarde' ? 0.9 : 0.99899); LAMP166.updateMatrixWorld(true); }
  // CH: a chama encolhe com a lamparina de pé (02) — metade; no LIMITE 0,8999 da de sempre
  if ((T === 'chamaPequena' || T === 'chamaPequenaLimite') && em('02') && LAMP166.visible) { const f = T === 'chamaPequena' ? 0.5 : 0.8999; CHAMA166.scale.set(CHAMA166_S * f, CHAMA166_S * f, CHAMA166_S * f); CHAMA166.updateMatrixWorld(true); }
  // MU: a flor quase não murcha (02, depois de 5,6) — murcha 0,3; no LIMITE a murcha achada por bissecção até a cabeça descer 14,99x% (logo abaixo de 15%)
  if ((T === 'florViva' || T === 'florVivaLimite') && em('02') && t >= 5.6 && FLOR166.visible) {
    const dy = m => { florMurcha(0); const P0 = FLOR166_CAB.getWorldPosition(V3(0, 0, 0)), v = proj(P0.x, P0.y, P0.z); florMurcha(m); const P1 = FLOR166_CAB.getWorldPosition(V3(0, 0, 0)), a = proj(P1.x, P1.y, P1.z); return (v[1] - a[1]) / 2; };
    if (T === 'florViva') florMurcha(0.3); else { const [lo] = bis(0, 1, m => dy(m) < MU_DY - 0.00008); florMurcha(lo); } }
  // MU: a flor pela borda (02) — empurrada 1 m para a esquerda; no LIMITE a borda dela em x −0,9001 (bissecção na própria caixa)
  if ((T === 'florBorda' || T === 'florBordaLimite') && em('02') && FLOR166.visible) { const P0 = FLOR166.position.clone(), poeF = d => { FLOR166.position.copy(P0).addScaledVector(Rt, -d); FLOR166.updateMatrixWorld(true); return caixaNDC166([FLOR166]).x0; };
    if (T === 'florBorda') poeF(1.0); else { const [, hi] = bis(0, 2, d => poeF(d) >= -0.9); poeF(hi); } }
  // PO: a lamparina longe da porta no plano da porta (08) — 1 m para a direita; no LIMITE a 0,6001 m do degrau
  if ((T === 'portaLonge' || T === 'portaLongeLimite') && em('08') && LAMP166.visible) { const d = T === 'portaLonge' ? 1.0 : 0.6001; LAMP166.position.set(DEG166.x + d, LAMP166.position.y, DEG166.z); LAMP166.updateMatrixWorld(true); }
  // PO: a lamparina no ar (08) — 5 cm acima do degrau; no LIMITE 1,01 cm acima
  if ((T === 'portaAr' || T === 'portaArLimite') && em('08') && LAMP166.visible) { LAMP166.position.y = DEG166_H + (T === 'portaAr' ? 0.05 : 0.0101); LAMP166.updateMatrixWorld(true); }
  // PO: o vão da porta fora do quadro (08) — a câmera deslizada 2,5 m para a esquerda; no LIMITE o meio do vão em x −0,9001 (bissecção na própria projeção)
  if ((T === 'portaFora' || T === 'portaForaLimite') && em('08')) { const P0 = cam.position.clone(), m = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.updateMatrixWorld(true); return proj(PORTA_J[0], 1.05, PORTA_J[1] + 0.03)[0]; };
    if (T === 'portaFora') m(2.5); else { const [, hi] = bis(0, 3, dx => m(dx) >= -0.9); m(hi); } }
  // AU: um brilho da lamparina no rosto do buscador (11); no LIMITE o centro dele a 2,99x% da largura à direita da caixa da cabeça (logo DENTRO da folga de 3%)
  if ((T === 'aureola' || T === 'aureolaLimite') && em('11')) { const R0 = rostoCartao('buscador'), F = frente(R0, 0.3), m = glowT('q', F.x, F.y, F.z, 0.3, 0.3);
    if (m) { m.userData.luzDe = 'sabedoria'; _lampGlows166.push(m);
      if (T === 'aureolaLimite') { const h = cabecaNDC166('buscador'), alvo = h.x1 + AU_D * 2, poeG = d => { m.position.copy(F).addScaledVector(Rt, d); m.updateMatrixWorld(true); return proj(m.position.x, m.position.y, m.position.z)[0]; };
        const [lo] = bis(0, 2, d => poeG(d) < alvo); poeG(lo); } } }
  // PE: a pedra longe das mãos enquanto segura (12, antes de "livre") — 30 cm para a direita; no LIMITE a mão mais longe a 2,50x% da largura (bissecção na própria medida)
  if ((T === 'pedraLonge' || T === 'pedraLongeLimite') && em('12') && _pedra166 && _pedra166.solta < 0.05 && _pedra166.kl < 0.05) { const P0 = PEDRA166.position.clone(), k = _pedra166.k;
    const dMax = d => { PEDRA166.position.copy(P0).addScaledVector(Rt, d); PEDRA166.updateMatrixWorld(true); const c = caixaNDC166([PEDRA166]);
      return Math.max(...[-1, 1].map(sd => { const [u, v] = bracoPos(_pose[k].arms, sd).mao, M = poseCartao(k, u, v), q = proj(M.x, M.y, M.z); const dx = Math.max(0, c.x0 - q[0], q[0] - c.x1) / 2, dy = Math.max(0, c.y0 - q[1], q[1] - c.y1) / 2 * H / W; return Math.hypot(dx, dy); })); };
    if (T === 'pedraLonge') dMax(0.3); else { const [, hi] = bis(0, 0.5, d => dMax(d) <= PE_D); dMax(hi); } }
  // PE: a pedra solta no AR (12, depois da queda) — 10 cm acima do chão; no LIMITE a base a 2,01 cm acima
  if ((T === 'pedraAr' || T === 'pedraArLimite') && em('12') && _pedra166 && _pedra166.pousa >= 0.999) { const b = new THREE.Box3().setFromObject(PEDRA166), dz = (T === 'pedraAr' ? 0.1 : 0.0201) - b.min.y; PEDRA166.position.y += dz; PEDRA166.updateMatrixWorld(true); }
  // [r1] PE a pedra FORA da tela enquanto ele a segura (o 1º quadro do 12 da rodada 1: a pedra ficava no lugar do 11) — 3 m de lado; no LIMITE a borda dela em x 1,0000x
  //   (deslizada de lado por bissecção na própria caixa até sair 0,0000x do quadro)
  if ((T === 'pedraFora' || T === 'pedraForaLimite') && em('12') && _pedra166 && _pedra166.solta < 0.05) { const P0 = PEDRA166.position.clone(), poeP = d => { PEDRA166.position.copy(P0).addScaledVector(Rt, d); PEDRA166.updateMatrixWorld(true); const c = caixaNDC166([PEDRA166]); return c ? c.x1 : 9; };
    if (T === 'pedraFora') poeP(3); else { const [, hi] = bis(0, 3, d => poeP(d) <= 1); poeP(hi); } }
  // [r1] MA a poça do 13 NA FRENTE dela (a da rodada 1: z 0,9 entre a câmera e o cartão, a barra do manto acendia); no LIMITE a força achada por bissecção no próprio
  //   mantoD166 até o manto subir logo acima de 12
  if ((T === 'mantoLuz' || T === 'mantoLuzLimite') && em('13') && cards.vizinha.m.visible) { const x = cards.vizinha.m.position.x, ms = [[1.0, 0.55], [1.8, 0.25]].map(([s, o]) => [glowT('q', x - 0.05, 0.07 + s * 0.15, 0.9, s, o * GLOW166_DIA, s * 0.3), o * GLOW166_DIA]).filter(([m]) => m);
    if (T === 'mantoLuzLimite') { const poeF = f => ms.forEach(([m, o]) => m.material.opacity = o * f); const [, hi] = bis(0, 1, f => { poeF(f); const d = mantoD166('vizinha'); return d == null || d <= MA_D; }, 30); poeF(hi); } }
}
