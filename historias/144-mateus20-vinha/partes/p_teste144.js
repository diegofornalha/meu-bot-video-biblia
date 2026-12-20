// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os herdados de 128/133/137/139 REMAPEADOS para os planos da 144 e os novos [144] no fim (no LIMITE: regra 140)
//   [144] os planos da 144: o DONO sozinho no 12 (28,45–30,45) recebe os casos de pose/corpo; o corte com a MESMA pessoa dos dois lados é o 23 → 24 (o dono, 53,6 s); a
//   moeda no close 03; o QUIETO no 06 (b1 parado); o pôr do sol no 11; a queixa no 20; o aperto no 04; a entrega no 17
//   (retirados por falta de cena na 144: a LUZ que cresce atrás de alguém (L1: luzMenteFraca/Limite) e o "não" de cabeça (NG) — nenhum dos dois existe nesta história)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Ps = _pose.dono, Pr = _pose.dono;
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('12')) { cards.dono.m.position.x -= 1.6; cards.dono.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && _pose.dono && Math.abs(t - 0.2) < 0.05) _pose.dono.blink = true;
  if (T === 'fala' && em('12')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('12')) { hemi.intensity *= 1 + 4 * ease(t, 29.3, 29.6); key.intensity *= 1 + 4 * ease(t, 29.3, 29.6); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('12')) camAt([DN[0], 0.6, DN[1] + 2.2], [DN[0], 0.45, DN[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('12')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.dono.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.dono.m.position.x - Rt.x * (hw + 0.05), cards.dono.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('12')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.dono.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('12')) { cards.dono.m.material.transparent = true; cards.dono.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('12') && t > 29.6) cards.dono.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [VD[0] + 0.05, 1.2, VD[1]], CAM9_0 = () => pos(AL9, -18, 3.6, 0.05);   // (144: o corte 23 → 24, a câmera do INÍCIO do 24, o DONO dos dois lados, 53,6 s)
  if (T === 'tingeCorte' && em('24')) cards.dono.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('23')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(VD[0], 0.9, VD[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('23')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('23')) orbita(0, 1, -0.22);
  if (T === 'jumpCutAnguloLimite' && em('23')) orbita(14.9, 1, -0.22);
  if (T === 'exprCorte' && em('24') && Pr && t < 54.0) Pr.e = 'alegre';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('23')) Pr.e = 'serenoSorri'; if (em('24') && t < 54.0) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('23') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('23') && t > 53.3) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('24') && t < 53.95) Object.assign(Pr.arms, { armL: SOLTO_O.armL, bendL: SOLTO_O.bendL }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('12') && Ps && t > 29.3) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (a mão na barba do dono)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('12') && Ps) { const D = ELENCO.dono, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('dono', 300, 400), s1 = poseCartao('dono', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('12')) { brilha('dono', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'dono') g.position.x += 1.2; }); }
  if (T === 'bordaObj' && em('03') && visivel(MOEDAS144[0].m)) { _borda5.push(['a moeda', [MOEDAS144[0].m]]); MOEDAS144[0].m.position.x -= 1.9; MOEDAS144[0].m.updateMatrixWorld(true); }
  // de 108
  if (T === 'sentado' && em('12') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('12') && Ps) { Ps.aj = 0.6; Ps.solas = true; }
  if (T === 'luzFrente' && em('12')) { const R0 = rostoCartao('dono'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('12') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('12') && Ps) Ps.luz = true;
  if (T === 'letra' && em('01') && _pose.dono) _pose.dono.perg = true;
  if (T === 'arma' && em('12') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('23') && t > 53.3) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('24') && t < 53.95) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'moedaCortada' && em('03') && visivel(MOEDAS144[0].m)) bordaX([MOEDAS144[0].m], 1.02);
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('12') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('dono'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('12') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('dono'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('12') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('dono'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('23') && t > 53.3) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('24') && t < 53.95) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // B8: a lamparina volta ao quadro (um plano da casa: o 07)
  if (T === 'lamparina' && em('12')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] as regras de 128 que valem aqui (K3, L1, M1, C2, T2), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  if (T === 'k3MoedaLimite' && em('03') && visivel(MOEDAS144[0].m)) bordaObj(MOEDAS144[0].m, 0.0499);
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('12') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('12') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('dono'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('dono', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('12')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('12')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('12') && Ps && Math.round(t * 30) >= 880) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('dono', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('12') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('12') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('12') && Ps && t < 30.0) punW();
  if (T === 'punhosWLimite' && em('12') && Ps) { const f = Math.round(t * 30); if (f >= 880 && f <= 883) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('12') && Ps && t < 30.0) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('12') && Ps && t < 30.0) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('12') && Ps && t < 30.0) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('12') && Ps && t < 30.0) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('12') && Ps && t < 30.0) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.e1, Pv = _pose.e2;
  if (T === 'maosDadas' && em('13') && Ph && Pv && t > 31.0) { const M = cards.e1.m.position.clone().lerp(cards.e2.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.e1.m.scale.x;
    const [u1, v1] = noDesenho('e1', M, 0, 0), [u2, v2] = noDesenho('e2', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['e1', 'e2']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra144(T, t, em);
}
function testeQuebra2(T, t, em) {
  // (L5 glowChao: sem luz que cresce na 144 — retirado)
}
// ═════════ [137] os casos das regras próprias (auditoria137), cada uma com o caso no LIMITE ═════════
function testeQuebra137(T, t, em) {
  const Ps = _pose.dono, Pp = _pose.b1, Pj = _pose.dono;
  // Q1 QUIETO (07, depois de 19,6): o sábio FALA; a mão em v 559 (logo acima de 560); o olhar 0,299 (< 0,3); a cabeça 2,99 (< 3); o queixo 0,149 (< 0,15)
  if (em('06') && _quieto && Pp) {
    if (T === 'quietoFala') Pp.e = 'falaN';
    if (T === 'quietoMaoLimite') Object.assign(Pp.arms, ikBaixo(1, 470, 559));
    if (T === 'quietoOlharLimite') Pp.look = 0.299;
    if (T === 'quietoCabecaLimite') Pp.cabeca = 2.99;
    if (T === 'quietoQueixoLimite') Pp.queixo = 0.149; }
  // N2 [rev 1] a PALMA DO NÃO no CINTO (13): a pose reprovada (dobra133(1, 612): o punho em v 612) e no LIMITE (o punho em v 541, logo abaixo de 540)
  // [rev 2] o 04 não tem mais palma (o "não" é a cabeça): os casos da N2 PÕEM a palma aberta (palmas 'd', palmasK 1) no Jesus e a levam ao cinto
  const palmaJ = A => { Object.assign(Pj.arms, A); Pj.palmas = 'd'; Pj.palmasK = 1; };
  if (T === 'naoCinto' && em('12') && Pj && t > 29.3) palmaJ(dobra133(1, 612));
  // [rev · regra 140] o LIMITE com EXATAMENTE 7 quadros (> 6) com o punho em v 541 (logo abaixo de 540): os quadros 330..336 (11,00–11,20 s); a conta é UMA por quadro
  //   (antes contava em dobro e o caso passava com 4 quadros)
  if (T === 'naoCintoLimite' && em('12') && Pj) { const f = Math.round(t * 30); if (f >= 880 && f <= 886) palmaJ(ikBaixo(1, 372, 541)); }
  // [rev] o mesmo com 6 quadros (330..335): NÃO pode acusar a N2 (rodado à parte: a conta não dobra)
  if (T === 'naoCinto6' && em('12') && Pj) { const f = Math.round(t * 30); if (f >= 880 && f <= 885) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 [rev 1] GLOW COM BORDA DURA (19): uma peça de glow posta com o centro NA PAREDE do fundo (a parede corta a peça numa linha, como o glow da porta reprovado) e no
  //   LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('12')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, 0.35), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (14): o servo com o rosto 'firme' (família da raiva) cobrando
  if (T === 'raivaQueixa' && em('20') && _pose.a1) _pose.a1.e = 'firme';
  // S1 PÔR DO SOL (08): o céu CINZA (as cores do céu trocadas pela própria luminância); no LIMITE: o céu misturado com o cinza (bissecção no próprio pixel) até R − B ficar em 39
  const cinza = (c0, k) => { const l = 0.299 * c0.r + 0.587 * c0.g + 0.114 * c0.b; return c0.clone().lerp(new THREE.Color(l, l, l), k); };
  if ((T === 'solCinza' || T === 'solLimite') && em('11') && _sol) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);   // (o quadro como o render o desenha: o céu e as nuvens no lugar)
    const U = skyMat.uniforms, T0 = U.top.value.clone(), H0 = U.hor.value.clone(), mix = k => { U.top.value.copy(cinza(T0, k)); U.hor.value.copy(cinza(H0, k)); };
    if (T === 'solCinza') mix(1); else { let lo = 0, hi = 1; for (let i = 0; i < 16; i++) { const md = (lo + hi) / 2; mix(md); const m = ceuSol137(_sol.ks[0]); if (!m) break; if (m.rb >= SOL_QUENTE) lo = md; else hi = md; } mix(hi); } }
}
// ═════════ [144] os casos das regras próprias (auditoria144), cada uma com o caso no LIMITE ═════════
function testeQuebra144(T, t, em) {
  const mover = (k, dx) => { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cards[k].m.position.addScaledVector(Rt, dx); cards[k].m.updateMatrixWorld(true); };
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  const Pd = _pose.dono;
  // AP o APERTO: a1 afastado 0,3 m (as mãos não se tocam); no LIMITE: afastado até as mãos ficarem a 3,01% (bissecção na própria medida); a mão do dono ERGUIDA (v 420)
  //   e no LIMITE (v 489,9: logo acima de 490)
  if (T === 'apertoLonge' && em('04') && _aperto) mover('a1', 0.3);
  if (T === 'apertoLimite' && em('04') && _aperto) { const X0 = cards.a1.m.position.clone(), f = dx => { cards.a1.m.position.copy(X0); mover('a1', dx); return dTela144(maoW('dono', 1), maoW('a1', -1)); };
    const [, hi] = bis(f, 0.0301, 0, 0.5); f(hi); }
  if (T === 'apertoAlto' && em('04') && _aperto && Pd) Object.assign(Pd.arms, ikBaixo(1, 430, 420));
  if (T === 'apertoAltoLimite' && em('04') && _aperto && Pd) Object.assign(Pd.arms, ikBaixo(1, 430, 489.9));
  // MD o "vai pra vinha" (09): a palma FECHADA; a mão perto do corpo (u 470) e no LIMITE (119,9 unidades para fora do ombro); a mão no quadril (v 620) e no LIMITE (v 560,1)
  const emManda = em('09') && _manda144 && Pd;
  if (T === 'mandaSemPalma' && emManda) Pd.concha = false;
  if (T === 'mandaPerto' && emManda) Object.assign(Pd.arms, ikBaixo(1, 470, 505));
  if (T === 'mandaPertoLimite' && emManda) Object.assign(Pd.arms, ikBaixo(1, OMBRO[1] + MANDA_FORA - 0.1, 505));
  if (T === 'mandaBaixa' && emManda) Object.assign(Pd.arms, ikBaixo(1, 540, 620));
  if (T === 'mandaBaixaLimite' && emManda) Object.assign(Pd.arms, ikBaixo(1, 540, MANDA_V + 0.1));
  // PG paga LONGE da mão (17): e1 afastado 0,3 m no quadro da entrega; no LIMITE: afastado até 3,01%
  const emPaga = em('17') && _paga144 && t < _paga144.tP && t >= _paga144.tP - 1 / 30 - 1e-6;
  if (T === 'pagaLonge' && emPaga) mover('e2', 0.3);   // [rev 3] o 17 paga e2 (e1 já pago, à frente)
  if (T === 'pagaLimite' && emPaga) { const X0 = cards.e2.m.position.clone(), f = dx => { cards.e2.m.position.copy(X0); mover('e2', dx); return dTela144(maoW('adm', 1), maoW('e2', -1)); };
    const [, hi] = bis(f, 0.0301, 0, 0.5); f(hi); }
  // [rev 3] PG a SEGUNDA entrega do 19 (a mão ESQUERDA do adm na palma DIREITA de a2): a2 afastado 0,3 m; no LIMITE: afastado até 3,01%
  const pg19 = em('19') && _paga144 && [].concat(_paga144).find(p => p.para === 'a2'), emPaga19 = pg19 && t < pg19.tP && t >= pg19.tP - 1 / 30 - 1e-6;
  if (T === 'paga2Longe' && emPaga19) mover('a2', -0.3);
  if (T === 'paga2Limite' && emPaga19) { const X0 = cards.a2.m.position.clone(), f = dx => { cards.a2.m.position.copy(X0); mover('a2', -dx); return dTela144(maoW('adm', -1), maoW('a2', 1)); };
    const [, hi] = bis(f, 0.0301, 0, 0.5); f(hi); }
  // [rev 3] FL a FILA do 16: a1 recuado 0,5 m; no LIMITE: a1 a 1,301 m de a2 (e a 0,899 m); a1 fora do quadro; a fila fora de ordem (a1 trocado com a2)
  const emFila = em('16 ') && _fila144, filaGap = g => { const A = cards.a2.m.position, B = cards.a1.m.position, dx = B.x - A.x, dz = B.z - A.z, n = Math.hypot(dx, dz); B.x = A.x + dx / n * g; B.z = A.z + dz / n * g; cards.a1.m.updateMatrixWorld(true); };
  if (T === 'filaLonge' && emFila) filaGap(FILA_PASSO + 0.5);
  if (T === 'filaLimite' && emFila) filaGap(FILA_MAX + 0.001);
  if (T === 'filaCurtaLimite' && emFila) filaGap(FILA_MIN - 0.001);
  if (T === 'filaFora' && emFila) mover('a1', 3);
  if (T === 'filaOrdem' && emFila) { const A = cards.a2.m.position.clone(); cards.a2.m.position.copy(cards.a1.m.position); cards.a1.m.position.copy(A); cards.a1.m.updateMatrixWorld(true); cards.a2.m.updateMatrixWorld(true); }
  // [rev 3] AL a palma que APONTA (20b): a mão posta num ângulo θ (tela) a partir do ombro; no LIMITE: θ achado por bissecção até 30,1° da horizontal / da linha ombro → e1
  const Pp = _pose.a1, emAp = em('20b') && _aponta144 && Pp;
  if (emAp && (T === 'apontaAlta' || T === 'apontaHorizLimite' || T === 'apontaLinhaLimite')) {
    const bp0 = bracoPos(Pp.arms, 1), sh = bp0.sh, R = Math.hypot(bp0.mao[0] - sh[0], bp0.mao[1] - sh[1]), A0 = { ...Pp.arms }, ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, dif = (x, y) => Math.abs(((x - y + 540) % 360) - 180);
    const poe = th => { Object.assign(Pp.arms, A0, ikBaixo(1, sh[0] + R * Math.cos(th * Math.PI / 180), sh[1] - R * Math.sin(th * Math.PI / 180))); const bp = bracoPos(Pp.arms, 1), S = SPx(poseCartao('a1', bp.sh[0], bp.sh[1])), Hh = SPx(poseCartao('a1', bp.mao[0], bp.mao[1])), aM = ang(S, Hh);
      return { hz: Math.min(dif(aM, 0), dif(aM, 180)), ln: dif(aM, ang(S, SPx(rostoCartao('e1')))) }; };
    if (T === 'apontaAlta') poe(60);
    else { const key = T === 'apontaHorizLimite' ? 'hz' : 'ln', [, hi] = bis(th => poe(th)[key], 30.1, 0, 80); poe(hi); } }
  // QX a QUEIXA (20): o punho fechado (sem a palma); a palma ERGUIDA (v 430) e no LIMITE (v 489,9); o rosto de RISO ('alegre') e o NEUTRO ('serenoN': a queixa sem dúvida)
  const Pa = _pose.a1, emQx = em('20') && _queixa && Pa && t >= _queixa.a && t <= _queixa.b;
  if (T === 'queixaPunho' && emQx) Pa.concha = false;   // [rev 3] a queixa é com a palma ESQUERDA (concha 'e'): o punho é sem concha
  if (T === 'queixaAlta' && emQx) Object.assign(Pa.arms, ikBaixo(-1, 48, 430));
  if (T === 'queixaAltaLimite' && emQx) Object.assign(Pa.arms, ikBaixo(-1, 48, QUEIXA_V[0] - 0.1));
  if (T === 'queixaRiso' && emQx) Pa.e = 'alegre';
  if (T === 'queixaNeutra' && emQx) Pa.e = 'serenoN';
  if (T === 'queixaPerplexo' && emQx) Pa.e = 'perplexo';   // [rev 3] a dúvida (sobrancelha de pergunta) não é a queixa aflita
  if (T === 'queixaPerto' && emQx) Object.assign(Pa.arms, ikBaixo(-1, 160, 525));
  if (T === 'queixaPertoLimite' && emQx) { const [, hi] = bis(u => { Object.assign(Pa.arms, ikBaixo(-1, u, 525)); return bracoPos(Pa.arms, -1).mao[0]; }, OMBRO[-1] - QUEIXA_FORA + 0.1, 0, 214); Object.assign(Pa.arms, ikBaixo(-1, hi, 525)); }
  // E9 o DONO (26, "generosidade"): o sorriso de olhos fechados (serenoSorri) e no LIMITE só os olhos fechados sem sorriso ('sereno', da lista FECHA); e o riso aberto no 24
  if (T === 'donoSorri' && em('26') && Pd) Pd.e = 'serenoSorri';
  if (T === 'donoFecha' && em('26') && Pd) Pd.e = 'sereno';
  if (T === 'donoAlegre' && em('24') && Pd) Pd.e = 'alegre';
  // P6 as PELES (12): b2 com a pele de b1 (a dupla de um tom só); no LIMITE: a pele de b2 escurecida até Δ ficar logo abaixo de 40 (o hex inteiro mais perto: 39,x);
  //   a1 (quem reclama) com a pele de e2 (a mais escura); no LIMITE: a pele de a1 escurecida até ficar logo abaixo da média (−0,x)
  const tom = (k, alvo, lado) => { const c0 = window['_pele144' + k] || (window['_pele144' + k] = ELENCO[k].pele), x = parseInt(c0.slice(1), 16), R = x >> 16 & 255, G = x >> 8 & 255, B = x & 255; let best = null;
    for (let s = 1000; s >= 300; s--) { const hx = '#' + [R, G, B].map(v => Math.round(v * s / 1000).toString(16).padStart(2, '0')).join(''); ELENCO[k].pele = hx; const m = alvo(); if (m < lado) { best = hx; break; } }
    ELENCO[k].pele = best || c0; };
  const medT = () => { const v = TURMAS144.flat().map(k => lumHex144(ELENCO[k].pele)); return v.reduce((a, b) => a + b, 0) / v.length; };
  if (T === 'peleDupla' && em('12')) ELENCO.b2.pele = ELENCO.b1.pele;
  if (T === 'peleDuplaLimite' && em('12')) tom('b2', () => lumHex144(ELENCO.b2.pele) - lumHex144(ELENCO.b1.pele), PELE_MIX);
  if (T === 'peleQueixa' && em('12')) ELENCO.a1.pele = ELENCO.e2.pele;
  if (T === 'peleQueixaLimite' && em('12')) tom('a1', () => lumHex144(ELENCO.a1.pele) - medT(), 0);
  // HR a HORA (12, "às cinco"): o plano marcado com a hora das nove; sem hora; o céu do meio-dia posto depois da hora; no LIMITE: o céu deslocado 0,0101 num canal
  if (T === 'horaErrada' && em('12') && _hora144) _hora144.h = 'nove';
  if (T === 'horaSem' && em('12')) _hora144 = null;
  if (T === 'horaCeu' && em('12')) { skyMat.uniforms.top.value.set(AMB.campo.top); skyMat.uniforms.hor.value.set(AMB.campo.hor); }
  if (T === 'horaCeuLimite' && em('12') && _hora144) { const c = skyMat.uniforms.top.value; c.r = _hora144.top.r + (_hora144.top.r > 0.5 ? -1 : 1) * (HORA_TOL + 0.0001); }
  // MO a MOEDA SOLTA (18, o close): o disco 0,5 m acima da palma; no LIMITE: subido até 2,001 diâmetros do punho
  const M0 = MOEDAS144[0], subeM = dy => { const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion); M0.m.position.addScaledVector(U0, dy); M0.m.updateMatrixWorld(true); };
  const rM = () => { const a = SPx(ptAdereco(M0, 60, 60)), h = SPx(maoW('e1', -1)); return Math.hypot(a[0] - h[0], a[1] - h[1]) / (diamMoeda144(M0) || 1); };
  if (T === 'moedaSolta' && em('18') && visivel(M0.m)) subeM(0.5);   // (0,15 m não bastava: no close de 2,5 m o disco tem ~0,16 m de diâmetro na tela)
  if (T === 'moedaSoltaLimite' && em('18') && visivel(M0.m)) { const P0 = M0.m.position.clone(), f = dy => { M0.m.position.copy(P0); M0.m.updateMatrixWorld(true); subeM(dy); return rM(); };
    const [, hi] = bis(f, MOEDA_DIAM + 0.001, 0, 0.3); f(hi); }
  // GM [rev 5] o 'todo mundo' do 26b: e1 de mão vazia (a moeda dele some, como no bug da r4); a palma fechada; no LIMITE: a moeda de e1 subida até 2,001 diâmetros do punho
  if (em('26b')) { const iE = _moedas144.findIndex(o => o.k === 'e1');
    if (T === 'grupoSemMoeda' && iE >= 0) { _moedas144[iE].A.m.visible = false; _moedas144.splice(iE, 1); }
    if (T === 'grupoPalmaFechada' && _pose.e1) _pose.e1.concha = false;
    if (T === 'grupoMoedaLimite' && iE >= 0) { const ME = _moedas144[iE].A, P0 = ME.m.position.clone(), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion);
      const f = dy => { ME.m.position.copy(P0).addScaledVector(U0, dy); ME.m.updateMatrixWorld(true); const a = SPx(ptAdereco(ME, 60, 60)), h = SPx(maoW('e1', _moedas144[iE].sd)); return Math.hypot(a[0] - h[0], a[1] - h[1]) / (diamMoeda144(ME) || 1); };
      const [, hi] = bis(f, MOEDA_DIAM + 0.001, 0, 0.3); f(hi); } }
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
