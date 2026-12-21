// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os herdados de 128/133/137/139/145 REMAPEADOS para os planos da 151 e os novos [151] no fim
//   (cada regra nova com um caso grosseiro e um caso no LIMITE EXATO, achado por bissecção na PRÓPRIA medida da regra quando a medida é contínua: regra 140)
//   os planos da 151: JESUS SOZINHO de corpo inteiro no 03 (3,84–6,67, parado) recebe os casos de pose/corpo; o corte com a MESMA pessoa dos dois lados é o 20 → 21
//   (Jesus, 60,22 s); a palma do "não" no 07; o glow duro no 06; a copa atrás da cabeça no 03; a coluna de luz (FX) no 17; o "longe" no 16 (braço DIREITO, sd +1);
//   a travessia andando no 02; as mãos dadas no 19 (Jesus e anjo1, depois da entrega)
//   (retirados por não haver cena na 151: os de Natanael/Filipe — levanta, corrida, pele, desconfiado, "vira a chave", reverência, confissão —, a FIGUEIRA como objeto
//   do 01 (figueira*), os ANJOS do céu aberto de 145 (anjo* dentro do feixe, sobem/descem) e os já retirados na 145. As regras continuam na AUDIT; as que não têm cena
//   ficam sem disparar)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Pn = _pose.jesus, SV = J_D;
  // (gerais, herdados de 099/101/104/108) — no 03, Jesus sozinho de corpo inteiro
  if (T === 'cortado' && em('03')) { cards.jesus.m.position.x -= 1.6; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('03') && Pn) Object.assign(Pn.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('03') && Pn) Object.assign(Pn.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('03') && Pn) Object.assign(Pn.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && Pn && Math.abs(t - 0.2) < 0.05) Pn.blink = true;
  if (T === 'fala' && em('03')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('03')) { hemi.intensity *= 1 + 4 * ease(t, 5.0, 5.3); key.intensity *= 1 + 4 * ease(t, 5.0, 5.3); }
  if (T === 'brilhoCorte' && em('05')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('03')) camAt([SV[0], 0.6, SV[1] + 2.2], [SV[0], 0.45, SV[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas (no 03: Jesus sozinho)
  if (T === 'fatia' && em('03')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.jesus.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.jesus.m.position.x - Rt.x * (hw + 0.05), cards.jesus.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('03')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.jesus.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('03')) { cards.jesus.m.material.transparent = true; cards.jesus.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('03') && t > 5.2) cards.jesus.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 20 → 21 (Jesus dos dois lados, 60,22 s): a câmera do INÍCIO do 21 (closeA de J_P, yaw 22, d 2,9, y 1,3, fov 38, dy −0,35) ———
  const AL21 = [J_P[0], 1.3, J_P[1]], CAM21_0 = () => pos(AL21, 22, 2.9, -0.35);
  if (T === 'tingeCorte' && em('21')) cards.jesus.m.material.color.set('#b09070');
  // o JUMP CUT 20 → 21: o 20 com a câmera do INÍCIO do 21, e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('20')) camAt(CAM21_0(), AL21, 38, false);
  // (a câmera gira/aproxima EM VOLTA DE JESUS, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(J_P[0], 0.9, J_P[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM21_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL21).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 38, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 38, false); } };
  if (T === 'jumpCut14' && em('20')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 21 deslizada de lado no 20 (o deslocamento na tela entre 10% e 15%), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('20')) orbita(0, 1, JC_LADO151);
  if (T === 'jumpCutAnguloLimite' && em('20')) orbita(14.9, 1, JC_LADO151);
  if (T === 'exprCorte' && em('21') && Pn && t < 60.67) Pn.e = 'firme';
  if (T === 'olhosCorte' && Pn) { if (em('20')) Pn.e = 'serenoSorri'; if (em('21') && t < 60.67) Pn.e = 'alegre'; }
  if (T === 'olhoCorte' && Pn) { if (em('20')) Pn.e = 'calmo'; if (em('21') && t < 60.67) Pn.e = 'surprised'; }
  if (T === 'poseSalta' && Pn) { if (em('20') && t > 59.97) Object.assign(Pn.arms, ikRamo(-1, 200, 450, -1)); if (em('21') && t < 60.52) Object.assign(Pn.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('03') && Pn && t > 5.0) Object.assign(Pn.arms, ikRamo(-1, 292, 440, -1));
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('03') && Pn) { const D = ELENCO.jesus, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('jesus', 300, 400), s1 = poseCartao('jesus', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Pn.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Pn.aceno || 0) + 58 * Math.min(1, Pn.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Pn.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('03') && Pn) Object.assign(Pn.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('03')) { brilha('jesus', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'jesus') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('03') && Pn) Pn.sd = 1;
  if (T === 'ajoelhadoFora' && em('03') && Pn) { Pn.aj = 0.6; Pn.solas = true; }
  if (T === 'luzFrente' && em('03')) { const R0 = rostoCartao('jesus'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('03') && Pn) Pn.e = 'firme';
  if (T === 'figuraLuz' && em('03') && Pn) Pn.luz = true;
  if (T === 'letra' && em('01') && Pn) Pn.perg = true;
  if (T === 'arma' && em('03') && Pn) Pn.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  if (T === 'poseSalta61' && Pn) { if (em('20') && t > 59.97) Object.assign(Pn.arms, ikRamo(-1, 200, 540, -1)); if (em('21') && t < 60.52) Object.assign(Pn.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('03') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('jesus'), E = naTela(c.qf[0] + 2 * (c.r + 0.01 * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('03') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('jesus'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('03') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('jesus'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pn) { if (em('20') && t > 59.97) Object.assign(Pn.arms, ikRamo(-1, 190, 640, -1)); if (em('21') && t < 60.52) Object.assign(Pn.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // B8: a lamparina volta ao quadro (o 03, ao ar livre)
  if (T === 'lamparina' && em('03')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] M1, C2, T2, cada uma com o caso no LIMITE ═════════
  // M1: a mão de Jesus no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('03') && Pn) Object.assign(Pn.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('03') && Pn) Object.assign(Pn.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('03') && Pn) Object.assign(Pn.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('03') && Pn) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Pn.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: a COPA da FIGUEIRA posta atrás da cabeça de Jesus no 03 e no LIMITE (deslizada de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const copaFig = () => FIGUEIRA.children.filter(m => m.isMesh && m.geometry.type !== 'CylinderGeometry');
  const poeFig = s => { const ic = CENARIO.findIndex(c => c.g === FIGUEIRA); CENARIO[ic].fixo = true; CENARIO[ic].fora = false; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); FIGUEIRA.visible = true; FIGUEIRA.children.forEach(m => m.visible = true);
    const F0 = rostoCartao('jesus'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = copaFig()[1];
    FIGUEIRA.position.set(0, 0, 0); FIGUEIRA.updateMatrixWorld(true); const C0 = m0.getWorldPosition(V3(0, 0, 0)), alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); FIGUEIRA.position.copy(alvo.sub(C0)); FIGUEIRA.updateMatrixWorld(true); };
  const folgaFig = () => Math.min(...copaFig().map(m => copaFolga128('jesus', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('03')) poeFig(0);
  if (T === 'copaCabecaLimite' && em('03')) { let lo = 0, hi = 4; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeFig(md); if (folgaFig() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeFig(lo); }

  // ═════════ [133] B1, B2, B2b, P3, D2, T1, cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 03 (Jesus parado), a partir do quadro 151 (5,033 s) a mão esquerda numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('03') && Pn && Math.round(t * 30) >= 151) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('jesus', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Pn.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W; o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('03') && Pn) Object.assign(Pn.arms, armW(0));
  if (T === 'bracosWLimite' && em('03') && Pn) Object.assign(Pn.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W; o LIMITE: só 4 quadros (o menor número que passa de 3: os quadros 150..153)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Pn.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('03') && Pn && t < 6.0) punW();
  if (T === 'punhosWLimite' && em('03') && Pn) { const f = Math.round(t * 30); if (f >= 150 && f <= 153) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito: as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('03') && Pn && t < 6.0) Object.assign(Pn.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('03') && Pn && t < 6.0) Object.assign(Pn.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS; os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('03') && Pn && t < 6.0) Pn.concha = 'e';
  if (T === 'darOmbrosLimite' && em('03') && Pn && t < 6.0) { Object.assign(Pn.arms, ikBaixo(-1, 130, 601)); Pn.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('03') && Pn && t < 6.0) { Object.assign(Pn.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Pn.concha = true; }
  // T1 MÃOS DADAS (19, depois da entrega do pão): a mão esquerda do anjo1 e a direita de Jesus no mesmo ponto entre os dois
  const Pa = _pose.anjo1;
  if (T === 'maosDadas' && em('19') && Pa && Pn && t > 55.9) { const M = cards.anjo1.m.position.clone().lerp(cards.jesus.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.jesus.m.scale.x;
    const [u1, v1] = noDesenho('anjo1', M, 0, 0), [u2, v2] = noDesenho('jesus', M, 0, 0); Object.assign(Pa.arms, ikBaixo(-1, u1, v1)); Object.assign(Pn.arms, ikBaixo(1, u2, v2));
    for (const k of ['anjo1', 'jesus']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra145(T, t, em);
  testeQuebra151(T, t, em);
}
const JC_LADO151 = -0.15;   // o deslize de lado do jumpCutAngulo (a câmera do 21 está a 3,2 m; acertado para o deslocamento na tela cair entre 10% e 15%)
function testeQuebra2(T, t, em) {
  // L5 uma peça de luz ao LADO de Jesus no 03 com a borda de baixo ATRAVESSANDO o chão e no LIMITE (a força baixada por bissecção até o degrau ficar em 8,0–8,3)
  if (em('03') && (T === 'glowChao' || T === 'glowChaoLimite')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.jesus.m.position.clone().addScaledVector(Rt, -0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5, 1.4);
    if (m) { m.userData.luzDe = 'jesus';
      if (T === 'glowChaoLimite') { let lo = 0, hi = 0.5; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; } m.material.opacity = hi; } } }
}
// ═════════ [137] N2, G2 (R1 de Natanael retirado), cada uma com o caso no LIMITE ═════════
function testeQuebra137(T, t, em) {
  const Pj = _pose.jesus;
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (o punho em v 612) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 450..456, 15,00–15,20 s); com 6 NÃO acusa
  const palmaJ = A => { Object.assign(Pj.arms, A); Pj.palmas = 'd'; Pj.palmasK = 1; };
  if (T === 'naoCinto' && em('07') && Pj && t > 14.95) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('07') && Pj) { const f = Math.round(t * 30); if (f >= 450 && f <= 456) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('07') && Pj) { const f = Math.round(t * 30); if (f >= 450 && f <= 455) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (06): uma peça de glow com o centro NO CHÃO/duna do fundo e no LIMITE (a força baixada por bissecção até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('06')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, 0.35), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
}
// ═════════ [145] os casos das regras de 145 que têm cena aqui (AL, CO2, E9, OI, e as medidas da COLUNA que a FX da 151 roda no 17) ═════════
function testeQuebra145(T, t, em) {
  const Pj = _pose.jesus;
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  const Rt = () => { const r = V3(1, 0, 0).applyQuaternion(cam.quaternion); r.y = 0; return r.normalize(); };
  // ——— AL (16, Jesus: "sai daqui" com o braço DIREITO, sd +1) ———
  const angAL = A => { const b = bracoPos(A, 1); return Math.abs(Math.atan2(b.sh[1] - b.mao[1], Math.abs(b.mao[0] - b.sh[0]))) * 180 / Math.PI; };
  const emAL = em('16') && _apontaLonge && Pj;
  if (T === 'apontaAlto' && emAL) Object.assign(Pj.arms, ikBaixo(1, 520, 330));
  if (T === 'apontaLimite' && emAL) { const u = OMBRO[1] + 150, f = v => -angAL({ ...Pj.arms, ...ikBaixo(1, u, v) }); const [, hi] = bis(f, -30.5, 250, 470); Object.assign(Pj.arms, ikBaixo(1, u, hi)); }
  if (T === 'apontaCotovelo' && emAL) Object.assign(Pj.arms, ikRamo(1, 480, 470, 1));
  if (T === 'apontaDedo' && emAL) Pj.concha = null;
  //   a mão a 2% da borda DIREITA (a câmera deslizada para a esquerda) e no LIMITE a 4,99% (< 5%), bissecção no próprio pixel
  if ((T === 'apontaBorda' || T === 'apontaBordaLimite') && emAL) { const P0 = cam.position.clone(), R = Rt(), mv = s => { cam.position.copy(P0).addScaledVector(R, -s); cam.updateMatrixWorld(true); return 1 - SPx(maoW('jesus', 1))[0] / W; };
    const alvo = T === 'apontaBorda' ? 0.02 : 0.0499; let lo = 0, hi = 6; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > alvo) lo = md; else hi = md; } mv(lo); }
  // ——— CO2 (02): Jesus que mal atravessa (no último quadro, puxado 1,0 m de volta); no LIMITE: 33,2% ———
  if ((T === 'andaPouco' || T === 'andaLimite') && em('02') && _anda145 && _anda145.fim) { const X1 = cards.jesus.m.position.clone(), x0 = SPx(V3(_anda145.x0[0], X1.y, _anda145.x0[1]))[0], R = Rt();
    const f = s => { cards.jesus.m.position.copy(X1).addScaledVector(R, -s); cards.jesus.m.updateMatrixWorld(true); return -Math.abs(SPx(cards.jesus.m.position)[0] - x0) / W; };
    if (T === 'andaPouco') f(1.0); else { const [, hi] = bis(f, -(CORRE_MIN - 0.001), 0, 1.4); f(hi); } }
  // ——— E9: Jesus com o sorriso de olhos fechados (07) ———
  if (T === 'jesusSorri' && em('07') && Pj) Pj.e = 'serenoSorri';
  // ——— FX (17): a coluna de luz sobre Jesus, depois de acender (LUZ17_T + 1,0) ———
  const emCA = em('17') && _feixe && t >= LUZ17_T + 1.0;
  if (T === 'colunaLaranja' && emCA) _feixe.ms.forEach(m => m.material.color.set('#ff7a1a'));
  if ((T === 'feixeFora' || T === 'feixeForaLimite') && emCA) { const R = Rt(), P0 = _feixe.P.clone(), m0 = _feixe.ms.map(m => m.position.clone()), J = cards.jesus;
    const mv = s => { _feixe.P.copy(P0).addScaledVector(R, s); _feixe.ms.forEach((m, i) => { m.position.copy(m0[i]).addScaledVector(R, s); m.updateMatrixWorld(true); });
      const ax = SPx(_feixe.P)[0], cx = SPx(J.m.position)[0], half = Math.abs(SPx(poseCartao('jesus', 430, 700))[0] - SPx(poseCartao('jesus', 300, 700))[0]); return Math.abs(ax - cx) - half; };
    if (T === 'feixeFora') mv(1.5); else { const [, hi] = bis(mv, 0.5, 0, 1.5); mv(hi); } }
  //   o FEIXE pega um figurante posto só para o teste (levado para dentro do miolo) e no LIMITE (0,5 px dentro do miolo)
  if ((T === 'feixePega' || T === 'feixePegaLimite') && emCA) { const R = Rt(), J = cards.jesus.m.position; P_teste('fiel', J.x + R.x * 2.5, J.z + R.z * 2.5); const X1 = cards.fiel.m.position.clone(), meio = _feixe.ms.find(m => m.userData.feixe === 'largo');
    const hf = () => 0.5 * meio.scale.x * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / cam.position.distanceTo(meio.position) * 0.6;
    const mv = s => { cards.fiel.m.position.copy(X1).addScaledVector(R, -s); cards.fiel.m.updateMatrixWorld(true); const ox = SPx(cards.fiel.m.position)[0], oh = Math.abs(SPx(poseCartao('fiel', 430, 700))[0] - SPx(poseCartao('fiel', 300, 700))[0]); return -(Math.abs(ox - SPx(_feixe.P)[0]) - oh - hf()); };
    if (T === 'feixePega') mv(1.9); else { const [, hi] = bis(mv, 0.5, 0, 2.5); mv(hi); } }
  if (T === 'semPoca' && emCA && t >= LUZ17_T + 1.5) POCA_H.visible = false;
  if ((T === 'picoCabeca' || T === 'picoCabecaLimite') && emCA && _feixe.kd >= 0.999) { const P = _feixe.P, U0 = _feixe.U0, h = (topoCartao('jesus').y + 0.2 - P.y) / U0.y, Q = P.clone().addScaledVector(U0, h);
    const cima = _feixe.ms.slice(1), o0 = cima.map(m => m.material.opacity), baixa = d => cima.forEach((m, i) => m.material.opacity = o0[i] * (1 - d));
    const m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, 0.5, 0.9); if (m) { m.userData.feixe = 'largo'; _feixe.ms.push(m);
      if (T === 'picoCabeca') baixa(0.7); else { const f = d => { baixa(d); const pc = feixePico145(); return pc ? +(pc.cab - pc.col).toFixed(1) : -99; }; const [, hi] = bis(f, 0.1, 0, 0.7, 20); f(hi); } } }
  if ((T === 'feixeCanal' || T === 'feixeCanalLimite') && emCA && _feixe.kd >= 0.999) { const o0 = _feixe.ms.map(m => m.material.opacity), f = k => { _feixe.ms.forEach((m, i) => m.material.opacity = Math.min(1, o0[i] * k)); return feixeBranco145().nc; };
    if (T === 'feixeCanal') f(2.5); else { const [, hi] = bis(k => f(k) > 0 ? 1 : 0, 0.5, 1, 3, 14); f(hi); } }
  if ((T === 'feixeEstoura' || T === 'feixeEstouraLimite') && emCA && _feixe.kd >= 0.999) { const o0 = _feixe.ms.map(m => m.material.opacity), f = k => { _feixe.ms.forEach((m, i) => m.material.opacity = Math.min(1, o0[i] * k)); return feixeBranco145().n; };
    if (T === 'feixeEstoura') f(3); else { const [, hi] = bis(k => f(k) > 0 ? 1 : 0, 0.5, 1, 3, 14); f(hi); } }
  const texP = fa => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 62);
    for (let i = 0; i <= 64; i++) { const x = i / 64; gr.addColorStop(x, `rgba(255,236,170,${Math.max(0, Math.min(1, fa(x))).toFixed(4)})`); } g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const tx = new THREE.CanvasTexture(c); POOLS.p.forEach(m => { m.material.map = tx; m.material.needsUpdate = true; }); };
  const ss = (x, w) => { const u = Math.max(0, Math.min(1, (1 - x) / w)); return u * u * (3 - 2 * u); }, rampa = () => feixeRampa145() || { ini: 0, px: 999, partida: 0 };
  if ((T === 'feixeVinco' || T === 'feixeVincoLimite') && emCA && _feixe.kd >= 0.999) { const f = b => { texP(x => (1 - b) * ss(x, 0.7) + b * (1 - x)); return rampa().partida; };
    if (T === 'feixeVinco') f(1); else { const [, hi] = bis(f, FEIXE_RAMPA_SUAVE + 0.001, 0, 1, 14); f(hi); } }
  if ((T === 'feixeEstreito' || T === 'feixeEstreitoLimite') && emCA && _feixe.kd >= 0.999) { const f = w => { texP(x => ss(x, w)); return rampa().px; };
    if (T === 'feixeEstreito') f(0.12); else { const [lo] = bis(f, FEIXE_RAMPA_PX, 0.1, 0.7, 14); f(lo); } }
  if ((T === 'feixePartida' || T === 'feixePartidaLimite') && emCA && _feixe.kd >= 0.999) { const f = w => { texP(x => (1 - x) / w); return rampa().ini; };
    if (T === 'feixePartida') f(0.03); else { const [lo] = bis(w => -f(w), -FEIXE_RAMPA_INI, 0.01, 0.5, 14); f(lo); } }
  if ((T === 'luzBorda' || T === 'luzBordaLimite') && emCA) { const m = _feixe.ms[0]; if (m) { const cv = m.material.map.image, g = cv.getContext('2d'), a = T === 'luzBorda' ? 40 : 1;
      g.clearRect(0, 0, 1, 1); g.fillStyle = `rgba(255,214,140,${a / 255})`; g.fillRect(0, 0, 1, 1); } }
  // ——— OI (07): a palma de pé AO LADO do ombro (u 499, v 515) e no LIMITE: o punho levado para fora até ficar 30,0x unidades além da linha do ombro (v 532) ———
  const emNao = em('07') && Pj && t > 15.05 && t < 15.25;
  if (T === 'naoOi' && emNao) { Object.assign(Pj.arms, ikBaixo(1, 499, 515)); Pj.palmas = 'd'; Pj.palmasK = 1; }
  if (T === 'naoOiLimite' && emNao) { Pj.palmas = 'd'; Pj.palmasK = 1; const f = u => { Object.assign(Pj.arms, ikBaixo(1, u, 532)); return bracoPos(Pj.arms, 1).mao[0] - OMBRO[1]; };
    let lo = 386, hi = 470; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (f(md) > 30) hi = md; else lo = md; } f(hi); }
}
// ═════════ [151] os casos das regras PRÓPRIAS (auditoria151): um caso grosseiro e um no LIMITE EXATO de cada ═════════
function testeQuebra151(T, t, em) {
  const Pj = _pose.jesus;
  const bis = (f, alvo, lo, hi, n = 50) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  const Rt = () => { const r = V3(1, 0, 0).applyQuaternion(cam.quaternion); r.y = 0; return r.normalize(); };
  // EL — um figurante (o "tentador" de corpo) no 05; no LIMITE: entrando pela borda ESQUERDA com a borda direita do desenho 1 px dentro do quadro (a regra conta ≥ 1 px)
  if (T === 'tentadorFigura' && em('05')) P_teste('fiel', J_D[0] - 1.2, J_D[1] + 0.3);
  if (T === 'tentadorLimite' && em('05')) { const R = Rt(), J = cards.jesus.m.position; P_teste('fiel', J.x - R.x * 1.2, J.z - R.z * 1.2); const X1 = cards.fiel.m.position.clone();
    const f = s => { cards.fiel.m.position.copy(X1).addScaledVector(R, s); cards.fiel.m.updateMatrixWorld(true); return caixaCartao151('fiel').x1; };   // x1 cresce com s
    const [, hi] = bis(f, -1 + 2 / W + 1e-7, -8, 0); f(hi); }
  //   um ANJO fora do 19 (no 20, ao lado de Jesus)
  if (T === 'anjoFora19' && em('20')) { const R = Rt(); P_teste('anjo1', J_P[0] + R.x * 0.9, J_P[1] + R.z * 0.9); }
  // VA — um tufo do vento a 1,6 m (de pé) e no LIMITE a VENTO_TETO + 0,0001 m (05, com o vento entrando)
  const tufo = () => _vento151 && _vento151.ps && _vento151.ps.find(m => m && m.visible && m.material.opacity >= 0.05);
  if ((T === 'ventoAlto' || T === 'ventoAltoLimite') && em('05')) { const m = tufo(); if (m) { m.position.y = T === 'ventoAlto' ? 1.6 : VENTO_TETO + 0.0001; m.position.x -= 0; m.updateMatrixWorld(true); } }
  // VR — um tufo NO ROSTO (posto na frente da cabeça, mais perto da câmera) e no LIMITE: descido até a folga ficar logo abaixo de 0 (bissecção na própria medida)
  if ((T === 'ventoRosto' || T === 'ventoRostoLimite') && em('05')) { const m = tufo(); if (m) { const F0 = rostoCartao('jesus'), dir = F0.clone().sub(cam.position).normalize(), C = F0.clone().addScaledVector(dir, -0.6);
      const poe = s => { m.position.copy(C).add(V3(0, -s, 0)); m.updateMatrixWorld(true); return folgaVento151(m, 'jesus'); };
      if (T === 'ventoRosto') poe(0); else { const [lo] = bis(poe, 0, 0, 3); poe(lo); } } }
  // PC — o pão já nas pedras no 06; no LIMITE: no 18 no quadro 1615 (53,833 s), o último antes de PAO_DESDE151 (53,84, o corte do 19), o pão na mão (aberta) de Jesus
  if (T === 'paoCedo' && em('06')) { PAO12.m.visible = true; PAO12.m.position.copy(PP).add(V3(0, 0.15, 0)); PAO12.m.updateMatrixWorld(true); }
  if (T === 'paoCedoLimite' && em('18') && Math.round(t * 30) === 1615) { PAO12.m.visible = true; PAO12.m.position.copy(cards.jesus.m.position).add(V3(0.3, 0.9, 0.1)); PAO12.m.updateMatrixWorld(true); }
  // GF — uma cúpula acesa no 17 (0,6) e no LIMITE (GLORIA_FORA + 0,0001)
  if ((T === 'gloriaFora' || T === 'gloriaForaLimite') && em('17')) REINOS[0][1].material.emissiveIntensity = T === 'gloriaFora' ? 0.6 : GLORIA_FORA + 0.0001;
  // GL — a glória fraca no 14 depois de "glória" (todas a 0,5) e no LIMITE (todas a GLORIA_MIN − 0,0001)
  if ((T === 'gloriaFraca' || T === 'gloriaFracaLimite') && em('14') && t >= GLORIA_T[1]) REINOS.forEach(([, cup]) => cup.material.emissiveIntensity = T === 'gloriaFraca' ? 0.5 : GLORIA_MIN - 0.0001);
  // FM — a mão da fome NO PEITO (v 500) e no LIMITE (o punho EXATAMENTE em v 540: a regra pede > 540); no QUADRIL (v 690) e no LIMITE (o punho logo acima de v 640)
  const fome = (u, v) => { Object.assign(Pj.arms, ikRamo(-1, u, v, -1)); return bracoPos(Pj.arms, -1).mao[1]; };
  const emFM = em('04') && Pj && t >= FOME_T[1];
  if (T === 'fomePeito' && emFM) fome(300, 500);
  if (T === 'fomePeitoLimite' && emFM) { const [lo] = bis(v => fome(300, v), FOME_V[0], 520, 560); fome(300, lo); }   // o maior alvo com o punho medido ≤ 540
  if (T === 'fomeQuadril' && emFM) fome(300, 690);
  if (T === 'fomeQuadrilLimite' && emFM) { const [, hi] = bis(v => fome(300, v), FOME_V[1] + 1e-9, 620, 660); fome(300, hi); }   // o menor alvo com o punho medido > 640
  // BR — Jesus na BEIRA (0,2 m além) e no LIMITE (TEMPLO_Z − BEIRA_FOLGA + 0,0001)
  if ((T === 'beiraPula' || T === 'beiraLimite') && em('10')) { cards.jesus.m.position.z = T === 'beiraPula' ? TEMPLO_Z + 0.2 : TEMPLO_Z - BEIRA_FOLGA + 0.0001; cards.jesus.m.updateMatrixWorld(true); }
  // ——— [r1] os casos das regras novas (grosseiro + LIMITE EXATO por bissecção na própria medida) ———
  const RtW = () => V3(1, 0, 0).applyQuaternion(cam.quaternion);
  // MB — a mão do anjo1 com o pão SOBRE o corpo (u 260) e no LIMITE (a mão medida logo acima de MAO_LUZ_U)
  const A1 = _pose.anjo1;
  if ((T === 'maoLuz' || T === 'maoLuzLimite') && em('19') && A1 && _maoLuz151) { const v = bracoPos(A1.arms, -1).mao[1], poe = u => { Object.assign(A1.arms, ikBaixo(-1, u, v)); return bracoPos(A1.arms, -1).mao[0]; };
    if (T === 'maoLuz') poe(260); else { const [, hi] = bis(poe, MAO_LUZ_U + 1e-6, 100, 200); poe(hi); } }
  // AC — o anjo1 já do tamanho inteiro no 1º quadro do 19, e no LIMITE (a altura na tela logo acima de ANJO_CORTE_ALT)
  if ((T === 'anjoCorte' || T === 'anjoCorteLimite') && em('19') && t < CORTES151[18] + 1.5 / 30 && cards.anjo1.m.visible) { const m = cards.anjo1.m, s0 = m.scale.clone(), poe = f => { m.scale.copy(s0).multiplyScalar(f); m.updateMatrixWorld(true); return altTela151('anjo1'); };
    if (T === 'anjoCorte') poe(1 / ANJO_K0); else { const [, hi] = bis(poe, ANJO_CORTE_ALT + 1e-7, 1, 3); poe(hi); } }
  // QN — o céu de DIA em "noites" (5,6), e no LIMITE (o topo do céu com luminância NOITE_LUM + 0,0001); as estrelas: só 4 no quadro
  if (em('03') && t >= 5.5 && t <= 5.7) { const c = skyMat.uniforms.top.value, c0 = c.clone();
    if (T === 'semNoite') c.set('#3a7ed4');
    if (T === 'semNoiteLimite') { const poe = f => { c.copy(c0).multiplyScalar(f); return lumCeu151(); }; const [, hi] = bis(poe, NOITE_LUM + 0.0001, 1, 20); poe(hi); }
    if (T === 'poucasEstrelas') { let n = 0; ESTRELAS.forEach(m => { if (m.visible && ++n > 4) m.visible = false; }); } }
  // VT — o vento todo fora do quadro (5 m à esquerda) em 9,7–10,4, e no LIMITE (o tufo mais à direita com o centro em x −1,0001)
  if ((T === 'ventoTarde' || T === 'ventoTardeLimite') && em('05') && t >= CHEGA_W + 0.1 && _vento151) { const ts = _vento151.ps.filter(m => m.visible), b0 = ts.map(m => m.position.clone()), R0 = RtW();
    const poe = d => { ts.forEach((m, i) => { m.position.copy(b0[i]).addScaledVector(R0, d); m.updateMatrixWorld(true); }); return Math.max(...ts.map(m => proj(m.position.x, m.position.y, m.position.z)[0])); };
    if (T === 'ventoTarde') poe(-5); else { const [lo] = bis(poe, -1.0001, -6, 0); poe(lo); } }
  // VC — o vento fraco (opacidade × 0,05) no 05, e no LIMITE (a opacidade baixada até o ganho medido ficar logo abaixo de VENTO_GANHO)
  if ((T === 'ventoFraco' || T === 'ventoFracoLimite') && em('05') && t >= 9.7 && t <= 10.4 && _vento151) { const ts = _vento151.ps.filter(m => m.visible), o0 = ts.map(m => m.material.opacity);
    const poe = f => { ts.forEach((m, i) => m.material.opacity = o0[i] * f); return ventoGanho151(); };
    if (T === 'ventoFraco') poe(0.05); else { const [lo] = bis(poe, VENTO_GANHO, 0, 1, 18); poe(lo); } }
  // BA — as casas do pátio 200 m para o lado (nada lá embaixo no quadro), e no LIMITE (as casas deslocadas até a de centro mais dentro ficar a 0,0001 fora da borda)
  if ((T === 'semPatio' || T === 'semPatioLimite') && em('11')) { CASAS_PATIO.forEach(m => { if (!m.userData.base) m.userData.base = m.position.clone(); });
    const fol = () => Math.max(...CASAS_PATIO.map(m => { const q = proj(...m.getWorldPosition(V3(0, 0, 0)).toArray()); return q[2] < 1 ? 1 - Math.max(Math.abs(q[0]), Math.abs(q[1])) : -9; })), R0 = RtW();
    const poe = d => { CASAS_PATIO.forEach(m => { m.position.copy(m.userData.base).addScaledVector(R0, d); m.updateMatrixWorld(true); }); return -fol(); };
    if (T === 'semPatio') poe(200); else { const [, hi] = bis(poe, 0.0001, 0, 40); poe(hi); } }
  // OB — o queixo de Jesus parado (0) no 11 depois de "se joga", e no LIMITE (OLHA11_QX − 0,0001)
  if ((T === 'olhaReto11' || T === 'olhaReto11Limite') && em('11') && t >= OLHA11_T[1] && Pj) Pj.queixo = T === 'olhaReto11' ? 0 : OLHA11_QX - 0.0001;
  // RI — os reinos 60 m para o lado (nenhum inteiro) no 14, e no LIMITE (deslocados até a maior folga ficar em −0,0001)
  if ((T === 'reinoCortado' || T === 'reinoCortadoLimite') && em('14')) { REINOS.forEach(([G]) => { if (!G.userData.base) G.userData.base = G.position.clone(); }); const R0 = RtW();
    const poe = d => { REINOS.forEach(([G]) => { G.position.copy(G.userData.base).addScaledVector(R0, d); G.updateMatrixWorld(true); }); return -Math.max(...REINOS.map(([G]) => folgaCaixa151(G))); };
    if (T === 'reinoCortado') poe(60); else { const [, hi] = bis(poe, 0.0001, 0, 60); poe(hi); } }
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
