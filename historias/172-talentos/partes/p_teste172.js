// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os herdados de 128/133/137/139/144 REMAPEADOS para os planos da 172 e os novos [172] no fim (no
//   LIMITE: regra 140). [172] os planos: o SENHOR sozinho no 12 (a praça no fim da tarde, 28,85–31,85: o MESMO lugar e luz do 12 da 144) recebe os casos de pose/corpo; o
//   corte com a MESMA pessoa dos dois lados é o 22 → 23 (o senhor e o de um, 65,5 s); a moeda no close 10 (a moeda do de um na palma); o pôr do sol no 12; as mãos dadas no
//   07 (o de cinco e o comerciante); a raiva no 22. Retirados por falta de cena na 172: o QUIETO (Q1: ninguém fica parado sem trabalho), a QUEIXA, o APERTO, a FILA, a
//   palma que aponta os das cinco e o grupo com moeda (as regras próprias da 144, que saíram com o p_audit144)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Ps = _pose.dono, Pr = _pose.dono;
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('12')) { const P = cards.dono.m.position, s = proj(P.x, 1.0, P.z)[0] > 0 ? 1 : -1, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); P.addScaledVector(Rt, s * 1.6); cards.dono.m.updateMatrixWorld(); }   // [172] para a borda mais perto (no 12 o senhor anda)
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('12') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && _pose.dono && Math.abs(t - 0.2) < 0.05) _pose.dono.blink = true;
  if (T === 'fala' && em('12')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('12')) { hemi.intensity *= 1 + 4 * ease(t, 29.3, 29.6); key.intensity *= 1 + 4 * ease(t, 29.3, 29.6); }
  if (T === 'brilhoCorte' && em('12')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('12')) { const D0 = cards.dono.m.position; camAt([D0.x, 0.6, D0.z + 2.2], [D0.x, 0.45, D0.z - 1], 40, false); }
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('12')) { const fw = cam.getWorldDirection(V3(0, 0, 0)), d = cards.dono.m.position.clone().sub(cam.position).dot(fw), dir = V3(-1.0, -0.2, 0.5).unproject(cam).sub(cam.position).normalize(), P = cam.position.clone().addScaledVector(dir, d / dir.dot(fw)); P_teste('fiel', P.x, P.z); }   // [172] o figurante com o meio NA borda esquerda (meio dentro, meio fora)
  if (T === 'cabecas' && em('12')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.dono.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('12')) { cards.dono.m.material.transparent = true; cards.dono.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('12') && t > 29.6) cards.dono.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [SH[0] - 0.42, 1.05, SH[1] + 0.2], CAM9_0 = () => pos(AL9, CAM172['23'][3], CAM172['23'][4], CAM172['23'][5]);   // (172: o corte 22 → 23, a câmera do INÍCIO do 23, o SENHOR dos dois lados, 65,5 s)
  if (T === 'tingeCorte' && em('23')) cards.dono.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('22')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(SH[0], 0.9, SH[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('22')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('22')) orbita(0, 1, -0.22);
  if (T === 'jumpCutAnguloLimite' && em('22')) orbita(14.9, 1, -0.22);
  if (T === 'exprCorte' && em('23') && Pr && t < 65.9) Pr.e = 'alegre';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('22')) Pr.e = 'serenoSorri'; if (em('23') && t < 65.9) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('22') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('22') && t > 64.65) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('23') && t < 65.85) Object.assign(Pr.arms, { armL: SOLTO_O.armL, bendL: SOLTO_O.bendL }); }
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
  if (T === 'bordaObj' && em('10') && visivel(MOEDAS172[0].m)) { _borda5.push(['a moeda', [MOEDAS172[0].m]]); MOEDAS172[0].m.position.x -= 1.9; MOEDAS144[0].m.updateMatrixWorld(true); }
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
  if (T === 'poseSalta61' && Pr) { if (em('22') && t > 64.65) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('23') && t < 65.85) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'moedaCortada' && em('10') && visivel(MOEDAS172[0].m)) bordaX([MOEDAS172[0].m], 1.02);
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
  if (T === 'poseSaltaBaixa' && Pr) { if (em('22') && t > 64.65) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('23') && t < 65.85) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // B8: a lamparina volta ao quadro (um plano da casa: o 07)
  if (T === 'lamparina' && em('12')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] as regras de 128 que valem aqui (K3, L1, M1, C2, T2), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  if (T === 'k3MoedaLimite' && em('10') && visivel(MOEDAS172[0].m)) bordaObj(MOEDAS172[0].m, 0.0499);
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
  if ((T === 'punhosJuntos' || T === 'punhosJuntosLimite') && em('12')) { SACO172.m.visible = false; for (let i = _segura.length - 1; i >= 0; i--) if (_segura[i].dono === 'dono') _segura.splice(i, 1); }   // [172] (no 12 o senhor leva o saquinho: sem ele, as mãos ficam vazias, o caso da P3)
  if (T === 'punhosJuntos' && em('12') && Ps && t < 30.0) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('12') && Ps && t < 30.0) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('12') && Ps && t < 30.0) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('12') && Ps && t < 30.0) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('12') && Ps && t < 30.0) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.a2, Pv = _pose.b2;
  if (T === 'maosDadas' && em('07') && Ph && Pv && t > 19.9) { const M = cards.a2.m.position.clone().lerp(cards.b2.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.a2.m.scale.x;
    const [u1, v1] = noDesenho('a2', M, 0, 0), [u2, v2] = noDesenho('b2', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['a2', 'b2']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra172(T, t, em);
}
function testeQuebra2(T, t, em) {
  // (L5 glowChao: sem luz que cresce na 172 — retirado)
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
  if (T === 'raivaQueixa' && em('22') && _pose.a1) _pose.a1.e = 'firme';   // [172] o de um no 22 (a fala dura do senhor): rosto 'firme' = raiva (R1)
  // S1 PÔR DO SOL (08): o céu CINZA (as cores do céu trocadas pela própria luminância); no LIMITE: o céu misturado com o cinza (bissecção no próprio pixel) até R − B ficar em 39
  const cinza = (c0, k) => { const l = 0.299 * c0.r + 0.587 * c0.g + 0.114 * c0.b; return c0.clone().lerp(new THREE.Color(l, l, l), k); };
  if ((T === 'solCinza' || T === 'solLimite') && em('12') && _sol) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);   // (o quadro como o render o desenha: o céu e as nuvens no lugar)
    const U = skyMat.uniforms, T0 = U.top.value.clone(), H0 = U.hor.value.clone(), mix = k => { U.top.value.copy(cinza(T0, k)); U.hor.value.copy(cinza(H0, k)); };
    if (T === 'solCinza') mix(1); else { let lo = 0, hi = 1; for (let i = 0; i < 16; i++) { const md = (lo + hi) / 2; mix(md); const m = ceuSol137(_sol.ks[0]); if (!m) break; if (m.rb >= SOL_QUENTE) lo = md; else hi = md; } mix(hi); } }
}
// ═════════ [144] os casos das regras próprias (auditoria144), cada uma com o caso no LIMITE ═════════
// ═════════ [172] os casos das regras próprias (auditoria172), cada uma com o caso no LIMITE EXATO (regra 140) ═════════
function testeQuebra172(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  const mover = (k, dx) => { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cards[k].m.position.addScaledVector(Rt, dx); cards[k].m.updateMatrixWorld(true); };
  const E = _insert && _ins172 ? _ins172.E : null, f30 = Math.round(t * 30);
  const grupo = g => E ? E.moedas.filter(c => c.g === g && !c.leva) : [];
  // IC a CONTAGEM (o insert 04, "dá cinco" 12,62–13,08): a 2ª moeda posta EM CIMA da 1ª; no LIMITE: encostada até a distância dos centros ficar 0,01 px abaixo do diâmetro;
  //   uma moeda a MENOS; o raio baixado até 2,998% da altura (o limite é 3%); uma moeda empurrada até a borda ficar 0,01 px dentro dos 5%
  if (em('04') && E) { const G = grupo('cinco');
    if (T === 'contaJunta' && G.length >= 2) { G[1].x = G[0].x + 10; G[1].y = G[0].y; }
    if (T === 'contaJuntaLimite' && G.length >= 2) { const d = 2 * RI172 - 0.01; G[1].x = G[0].x + d; G[1].y = G[0].y; }
    if (T === 'contaMenos' && G.length) E.moedas.splice(E.moedas.indexOf(G[0]), 1);
    if (T === 'contaPequenaLimite') G.forEach(c => { c.r = (IC_ALT * IH172 - 0.01) / 2; });
    if (T === 'contaBordaLimite' && G.length) { const c = G.reduce((a, b) => a.x < b.x ? a : b); c.x = IC_BORDA * IW172 + RI172 - 0.01; } }
  // IC no 3D (o close 10, "o de um" 25,36): a moeda some da palma
  if (T === 'conta3d' && em('10')) { _moedas172.forEach(o => o.A.m.visible = false); }
  // IM a moeda LEVADA solta da mão (o 04 antes do 1º pouso, 11,9–12,3): uma moeda 100 px abaixo da pega; no LIMITE: a 54,01 px (o máximo é 54)
  if (em('04') && E && (T === 'insSolta' || T === 'insSoltaLimite')) { const c = E.moedas.find(x => x.leva); if (c) { const m = E.maos[c.mao], P = [m.x, m.y + (m.de === 'cima' ? 60 : -60)];
      if (T === 'insSolta') c.y = P[1] + 100; else { c.x = P[0]; c.y = P[1] + IM_MAX + 0.01; } } }
  // IS o SALTO no insert (o 04, quadro 360 = 12,0 s): a mão do senhor posta 200 px ao lado; no LIMITE: 5,01% da largura (o máximo é 5%)
  if (em('04') && E && (T === 'insSalta' || T === 'insSaltaLimite') && f30 === 360) { const m = E.maos.find(x => x.k === 'dono'), o = estadoI172('distribui', 359 / 30).maos.find(x => x.k === 'dono');
    if (m && o) { const d = T === 'insSalta' ? 200 : (IS_MAX + 0.0001) * IW172, dx = o.x + d - m.x, dy = o.y - m.y; m.x += dx; m.y += dy; E.moedas.forEach(c => { if (c.leva && E.maos[c.mao] === m) { c.x += dx; c.y += dy; } }); } }   // (as moedas levadas vão junto: só o SALTO acusa)
  // IB a BORDA do insert (o 04): a palma da 1ª mão em x 40; no LIMITE: a palma com a borda 0,01 px dentro dos 5%
  if (em('04') && E && T === 'insBorda') E.maos[0].x = 40;
  if (em('04') && E && T === 'insBordaLimite') E.maos[0].x = IW172 * 0.05 + 56 - 0.01;
  // P7 a PELE do servo mau (o 22): a1 com a pele de a2 (a mais escura); no LIMITE: a pele de a1 escurecida até ficar logo abaixo da média dos outros dois (−0,x)
  const tom = (k, alvo, lado) => { const c0 = window['_pele172' + k] || (window['_pele172' + k] = ELENCO[k].pele), x = parseInt(c0.slice(1), 16), R = x >> 16 & 255, G = x >> 8 & 255, B = x & 255; let best = null;
    for (let s = 1000; s >= 300; s--) { const hx = '#' + [R, G, B].map(v => Math.round(v * s / 1000).toString(16).padStart(2, '0')).join(''); ELENCO[k].pele = hx; if (alvo() < lado) { best = hx; break; } }
    ELENCO[k].pele = best || c0; };
  const medS = () => lumHex172(ELENCO.a1.pele) - (lumHex172(ELENCO.a2.pele) + lumHex172(ELENCO.e1.pele)) / 2;
  if (T === 'peleMau' && em('22')) ELENCO.a1.pele = ELENCO.a2.pele;
  if (T === 'peleMauLimite' && em('22')) tom('a1', medS, 0);
  // SN o SENHOR: rosto de raiva na repreensão (22); alegre na repreensão (22); um BRILHO preso a ele (01); a COLUNA de luz acesa (01)
  if (T === 'senhorRaiva' && em('22') && _pose.dono) _pose.dono.e = 'bravo';
  if (T === 'senhorAlegre' && em('22') && _pose.dono) _pose.dono.e = 'alegre';
  if (T === 'senhorLuz' && em('01')) brilha('dono', 0.4);
  if (T === 'colunaLuz' && em('01')) CIL_H.set(1);
  // [v174 r3: a passagem agora é a PEGA PELA BORDA em 67,0667; o quadro antes dela é 67,0333] [v174 r2] TV o TIRAR no INSERT 24 (o quadro antes da passagem, 66,40: a pega chega a 45 px da moeda em 66,4333): a mão do senhor 300 px acima; no LIMITE: subida até a folga ficar 0,01 px ACIMA de 3% da largura
  //   (precisa falhar) e 0,01 px abaixo (tiraDentro: NÃO pode acusar)
  const emTira = em('24') && E && E.tira && _ins172.t < E.tira.tP - 1e-6 && _ins172.t >= E.tira.tP - 1 / 30 - 1e-6, Sd = E && E.maos.find(m => m.k === 'dono' && m.tipo !== 'concha'), Ct = E && E.moedas.find(c => c.g === 'tirado');
  const folgaT = () => folgaMaoI172(Sd, { x: Ct.x, y: Ct.y, d: 2 * (Ct.r ?? RI172) });
  if (T === 'tiraLonge' && emTira && Sd) Sd.y -= 300;
  if ((T === 'tiraLimite' || T === 'tiraDentro') && emTira && Sd && Ct) { const y0 = Sd.y, f = dy => { Sd.y = y0 - dy; return folgaT(); };
    const alvo = TV_MAX * IW172 + (T === 'tiraLimite' ? 0.01 : -0.01), [lo, hi] = bis(f, alvo, 0, 400); const dy = Math.abs(f(hi) - alvo) < Math.abs(f(lo) - alvo) ? hi : lo; f(dy); }
  // [v174 r2] VB o verbo "tirar" (insert 24, 65,98–66,09: a moeda inteira na palma do de um): o raio baixado até 2,999% da altura (o limite é 3%); a mão do senhor baixada 40 px
  //   (cobre a moeda); no LIMITE: baixada até a folga ficar −0,01 px (precisa falhar) e +0,01 px (tiraCobertaDentro: NÃO pode acusar)
  const emVB = em('24') && E && t >= 66.08 - IC_ANTES - 1 / 60 && t <= 66.08 + 1 / 60 && Sd && Ct && !Ct.leva;
  if (T === 'tiraPequenaLimite' && emVB) Ct.r = (IC_ALT * IH172 - 0.01) / 2;
  if (T === 'tiraCoberta' && emVB) Sd.y += 40;
  if ((T === 'tiraCobertaLimite' || T === 'tiraCobertaDentro') && emVB) { const y0 = Sd.y, f = dy => { Sd.y = y0 + dy; return -folgaT(); };
    const alvo = T === 'tiraCobertaLimite' ? 0.01 : -0.01, [lo, hi] = bis(f, alvo, 0, 200); const dy = Math.abs(f(hi) - alvo) < Math.abs(f(lo) - alvo) ? hi : lo; f(dy); }
  // [v174 r3] a colocação da RODADA 2 no insert 24 (o defeito do parecer r2, reconstruído): a mão do senhor descendo sobre a moeda desde 66,10 (66,70: 1370), a moeda nos dedos
  //   a partir do 1º quadro com a pega ≤ 45 px (≈ 66,43) e levada no ponto de pega (60 px abaixo da palma: a fatia de 59 × 24 px sob os dedos) até 68,05
  const velhoR2 = () => { const KV = [[65.85, 540, 1200], [66.00, 540, 1270], [66.10, 540, 1270], [66.70, 540, 1370], [67.10, 540, 1000], [67.40, 540, 1000], [68.05, 540, 1370], [68.2, 540, 1370], [68.6, 540, 1000]];
    const tq = _ins172.t, q = trajI172(tq, KV); Sd.x = q[0]; Sd.sx = q[0]; Sd.y = q[1];
    let tP = 66.70; for (let f = Math.ceil(66.10 * 30); f <= Math.floor(66.70 * 30); f++) if (trajI172(f / 30, KV)[1] >= 1325) { tP = f / 30; break; }
    if (tq < tP) { Ct.x = 540; Ct.y = 1430; delete Ct.leva; } else if (tq < 68.05) { Ct.x = Sd.x; Ct.y = tq < 66.70 ? 1430 : Sd.y + 60; Ct.leva = true; Ct.mao = E.maos.indexOf(Sd); } };
  // [v174 r3] VN o NOME "talento" (insert 24, 66,46–66,95: a moeda inteira na palma do de um, a mão do senhor esperando acima): a colocação da r2 (precisa falhar); o raio baixado
  //   até 2,999% da altura (o limite é 3%); no LIMITE: a mão do senhor baixada até a folga ficar −0,01 px (precisa falhar) e +0,01 px (talentoCobertoDentro: NÃO pode acusar)
  const emVN = em('24') && E && t >= 66.56 - IC_ANTES - 1 / 60 && t <= 66.88 + 2 / 30 && Sd && Ct;
  if (T === 'talentoVelho' && emVN) velhoR2();
  if (T === 'talentoPequenaLimite' && emVN) Ct.r = (IC_ALT * IH172 - 0.01) / 2;
  if ((T === 'talentoCobertoLimite' || T === 'talentoCobertoDentro') && emVN && !Ct.leva) { const y0 = Sd.y, f = dy => { Sd.y = y0 + dy; return -folgaT(); };
    const alvo = T === 'talentoCobertoLimite' ? 0.01 : -0.01, [lo, hi] = bis(f, alvo, 0, 200); const dy = Math.abs(f(hi) - alvo) < Math.abs(f(lo) - alvo) ? hi : lo; f(dy); }
  // [v174 r3] VT o TRANSPORTE (insert 24, "dar" 67,64–67,76: a moeda presa pela borda, o ouro todo à vista): a colocação da r2 (a fatia sob os dedos: precisa falhar); no LIMITE:
  //   a moeda subida para baixo dos dedos até a parte à vista ficar abaixo de 50% do disco, 0,01 px além do degrau da medida (darMetadeLimite: precisa falhar) e 0,01 px aquém
  //   (darMetadeDentro: NÃO pode acusar a metade); o mesmo para os 3% da altura (darAltLimite / darAltDentro). (bissecção de 40 passos no degrau: lo passa, hi falha)
  const emVT = em('24') && E && t >= 66.40 - 1 / 60 && t <= 2044 / 30 + 1 / 60 && Sd && Ct;
  if (T === 'darVelho' && emVT) velhoR2();
  if (['darMetadeLimite', 'darMetadeDentro', 'darAltLimite', 'darAltDentro'].includes(T) && emVT && Ct.leva) { const y0 = Ct.y, met = T.startsWith('darMetade');
    const falha = dy => { Ct.y = y0 - dy; const v = vistaMoedaI172(E, Ct); return met ? v.frac < VT_FRAC : v.alt < IC_ALT; };
    let lo = 0, hi = 2 * RI172; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (falha(md)) hi = md; else lo = md; }
    Ct.y = y0 - (T.endsWith('Limite') ? hi + 0.01 : lo - 0.01); }
  // [v174 r2] IC_ANTES (o insert 24, "dez" 68,52): a mão do senhor posta sobre a pilha da direita no quadro 68,4333 (dentro da janela que começa 0,1 s antes da palavra:
  //   precisa falhar) e em 68,40 (o 1º quadro FORA dela, 68,52 − 0,10 − 1/60 = 68,4033: contaAntesFora NÃO pode acusar)
  if ((T === 'contaAntes' && Math.round(t * 30) === 2053 || T === 'contaAntesFora' && Math.round(t * 30) === 2052) && em('24') && Sd) { Sd.x = 750; Sd.sx = 750; Sd.y = 1050; }
  // [v174 r2] IC no 3D do de dois (08b, "dois" 22,32): uma das duas moedas some da palma
  if (T === 'conta3dDois' && em('08b')) { const o = _moedas172.find(q => q.k === 'e1'); if (o) o.A.m.visible = false; }
  // [v174 r2] MA a moeda ATRÁS do desenho de um cartão (23, a moeda na palma do de um): empurrada 0,3 m no raio da câmera; no LIMITE: empurrada até a folga ficar −0,0005 m
  //   (precisa falhar) e +0,0005 m (moedaAtrasDentro: NÃO pode acusar); e a colocação ANTIGA (naFrente de base, medida no PÉ do cartão: o defeito da r1) que precisa falhar
  if (['moedaAtras', 'moedaAtrasLimite', 'moedaAtrasDentro', 'moedaAtrasVelha'].includes(T) && em('23') && visivel(MOEDAS172[0].m)) { const A = MOEDAS172[0], P0 = A.m.position.clone(), d0 = cam.position.distanceTo(P0);
    const empurra = dd => { A.m.position.copy(cam.position).addScaledVector(P0.clone().sub(cam.position).normalize(), d0 + dd); A.m.updateMatrixWorld(true); };
    if (T === 'moedaAtras') empurra(0.3);
    else if (T === 'moedaAtrasVelha') {   // (o quadro da r1, 66,0–66,17: a mão do senhor estendida até a palma do de um, 4 cm acima, e a moeda posta pelo naFrente de base)
      const Hc = maoW('a1', 1), PT = { ...SOLTO_O, ...ikBaixo(-1, ...uvVis('dono', Hc.clone().add(V3(0, 0.04, 0)))), concha: 'e' }, U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion);
      pessoa('dono', SH[0], SH[1], { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O, armL: PT.armL, bendL: PT.bendL, concha: 'e' }, '#ffffff');
      ancora(A, ...MOEDA_GRIP, naFrente(maoW('a1', 1), ['dono', 'a1']).addScaledVector(U0, 0.075), '#ffffff'); }
    else { const f = dd => { empurra(dd); return -folgaMoedaCartao172(A).folga; }, alvo = T === 'moedaAtrasLimite' ? 0.0005 : -0.0005, [lo, hi] = bis(f, alvo, 0, 0.6); const dd = Math.abs(f(hi) - alvo) < Math.abs(f(lo) - alvo) ? hi : lo; f(dd); } }
  // OF a OFERTA (20, a palma estendida 58,2–58,9): a palma fechada; no LIMITE: a mão a 119,9 unidades para fora do ombro; a palma VAZIA (a moeda some)
  const emOf = em('20') && _da172 && _pose.a1;
  if (T === 'ofertaFechada' && emOf) _pose.a1.concha = null;
  if (T === 'ofertaPertoLimite' && emOf) Object.assign(_pose.a1.arms, ikBaixo(1, OMBRO[1] + OF_FORA - 0.1, 515));
  if (T === 'ofertaVazia' && emOf) { _moedas172.forEach(o => { if (o.k === 'a1') o.A.m.visible = false; }); }
  // [v174] IC a moeda contada COBERTA (24, "dez" 68,52–68,74): a mão do senhor no caminho antigo (x 750, a manga por cima da pilha da direita); no LIMITE: a mão e a
  //   manga deslizadas para a direita até a menor folga ficar −0,01 px (precisa falhar); e a de +0,01 px (contaCobertaDentro) que NÃO pode acusar
  //   [v174 r3] no LIMITE a mão parte da altura do POUSO (y 850, entre as pilhas do de cinco, onde ela esteve 0,4 s antes): no caminho novo ela já está no alto (y ≈ 426) em "dez",
  //   e deslizada de lado lá em cima nunca chegaria às pilhas
  if (em('24') && E && ['contaCoberta', 'contaCobertaLimite', 'contaCobertaDentro'].includes(T)) { const S = E.maos.find(m => m.k === 'dono' && m.tipo !== 'concha');
    if (S && T === 'contaCoberta') { S.x = 750; S.sx = 750; S.y = 1050; }
    else if (S) { S.y = 1000 - 40 - PEGA_I172; const cs = E.moedas.filter(c => ['s5A', 's5B'].includes(c.g) && !c.leva).map(c => ({ x: c.x, y: c.y, d: 2 * (c.r ?? RI172) })), x0 = S.x, s0 = S.sx;
      const f = dx => -Math.min(...cs.map(c => folgaMaoI172({ ...S, x: x0 + dx, sx: s0 + dx }, c)));   // (cresce com dx: a mão vai para a pilha da direita)
      const alvo = T === 'contaCobertaLimite' ? 0.01 : -0.01, [lo, hi] = bis(f, alvo, 0, 200); const dx = Math.abs(f(hi) - alvo) < Math.abs(f(lo) - alvo) ? hi : lo; S.x = x0 + dx; S.sx = s0 + dx; } }
  // HR o LUGAR e a HORA (12, a praça no fim da tarde): marcado de manhã; sem hora; o céu da manhã posto depois; no LIMITE: o céu deslocado 0,0101 num canal
  if (T === 'horaErrada' && em('12') && _hora172) _hora172.h = 'manha';
  if (T === 'horaSem' && em('12')) _hora172 = null;
  if (T === 'horaCeu' && em('12')) { skyMat.uniforms.top.value.set(AMB.manha.top); skyMat.uniforms.hor.value.set(AMB.manha.hor); }
  if (T === 'horaCeuLimite' && em('12') && _hora172) { const c = skyMat.uniforms.top.value; c.r = _hora172.top.r + (_hora172.top.r > 0.5 ? -1 : 1) * (HORA_TOL172 + 0.0001); }
  // MT a MESA (15, as duas pilhas de 5 já postas): uma moeda some da mesa; uma moeda a MAIS aparece nela
  if (T === 'mesaSome' && em('15')) { const A = MOEDAS_MESA172.find(x => visivel(x.m)); if (A) A.m.visible = false; }
  if (T === 'mesaSobra' && em('15')) { const A = MOEDAS_MESA172.find(x => !visivel(x.m)); if (A) { A.m.visible = true; A.m.position.copy(MESA172).add(V3(0, MESA172_TOPO + 0.06, 0)); A.m.updateMatrixWorld(true); } }
  // MO a moeda SOLTA (10, a moeda do de um): o disco 0,5 m acima da palma; no LIMITE: subido até 2,001 diâmetros do punho
  const M0 = MOEDAS172[0], subeM = dy => { const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion); M0.m.position.addScaledVector(U0, dy); M0.m.updateMatrixWorld(true); };
  const rM = () => { const a = SPx(ptAdereco(M0, 60, 60)), h = SPx(maoW('a1', -1)); return Math.hypot(a[0] - h[0], a[1] - h[1]) / (diamMoeda172(M0) || 1); };
  if (T === 'moedaSolta172' && em('10') && visivel(M0.m)) subeM(0.5);
  if (T === 'moedaSolta172Limite' && em('10') && visivel(M0.m)) { const P0 = M0.m.position.clone(), f = dy => { M0.m.position.copy(P0); M0.m.updateMatrixWorld(true); subeM(dy); return rM(); };
    const [, hi] = bis(f, MOEDA_DIAM172 + 0.001, 0, 0.3); f(hi); }
  // TL a TROCA DE LUGAR no corte 22 → 23 (65,5 s): o 1º quadro do 23 com a câmera do FIM do 22 (a câmera igual) e o senhor e o de um TROCADOS de lugar; no LIMITE: com a
  //   câmera igual, o de um deslizado de lado até o x dele andar o MENOR valor ≥ 15% (precisa falhar); e o de 14,99% (trocaLugarDentro) que NÃO pode acusar (rodado à parte)
  //   [v174 r2] o corte 22 → 23 agora em 64,95 s
  if (['trocaLugar', 'trocaLugarLimite', 'trocaLugarDentro'].includes(T) && em('23') && t < 65.01) {
    const c = CAM172['22'], al = [SH[0] - 0.3 + c[0], 1.0 + c[1], SH[1] + 0.1 + c[2]]; camAt(pos(al, c[6], c[7], c[8]), al, c[9] || 36, false);
    poe('dono', ..._pos22.dono); poe('a1', ..._pos22.a1);
    const xA = (() => { const M = poseCartao('a1', 300, 560); return proj(M.x, M.y, M.z)[0]; })();   // (o x do de um no FIM do 22: a mesma câmera, o mesmo lugar)
    if (T === 'trocaLugar') { poe('dono', ..._pos22.a1); poe('a1', ..._pos22.dono); }
    else { const x0 = cards.a1.m.position.clone(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), f = d => { cards.a1.m.position.copy(x0).addScaledVector(Rt, d); cards.a1.m.updateMatrixWorld(true); const M = poseCartao('a1', 300, 560), q = proj(M.x, M.y, M.z); return tlDx172({ x: xA }, { x: q[0] }); };
      const [lo, hi] = bis(f, T === 'trocaLugarLimite' ? TL_MAX + 0.00001 : TL_MAX - 0.0001, 0, 2.5); f(T === 'trocaLugarLimite' ? hi : lo); } }
}
const _pos22 = { dono: [SH[0], SH[1]], a1: [FRENTE1_172[0], FRENTE1_172[1]] };   // (onde estão o senhor e o de um no fim do 22: o TL do teste parte deles)
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
