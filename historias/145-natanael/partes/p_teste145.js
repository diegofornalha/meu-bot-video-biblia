// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os herdados de 128/133/137/139 REMAPEADOS para os planos da 145 e os novos [145] no fim (cada
//   regra nova com um caso grosseiro e um caso no LIMITE, achado por bissecção na PRÓPRIA medida da regra: regra 140)
//   os planos da 145: NATANAEL SOZINHO de corpo inteiro no 16 (50,17–53,8) recebe os casos de pose/corpo; o corte com a MESMA pessoa dos dois lados é o 12 → 13
//   (Natanael, 36,45 s); a palma do "não"/"oi" no 05 (Jesus sozinho); a cópia do glow duro e a raiva no 06; a copa atrás da cabeça no 02; a luz do céu no 15
//   (retirados por não haver cena na 145: o rolo/pergaminho e a borda de objeto carregado (K3/bordaObj), a luz de dentro de 128 (L1), o QUIETO de 137 (Q1), o PÔR DO
//   SOL (S1), e os de 139 que só existiam lá — agarrar, pescoço, cobrar, escolta, rolo, sair, mesa, coroa, moldura, o "não" de cabeça. As regras herdadas continuam
//   na AUDIT; as de 139 que viraram regra da 145 (aponta, levanta, pele, expressão, oi) estão aqui com os casos novos)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Pn = _pose.natanael, SV = NB;
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('16')) { cards.natanael.m.position.x -= 1.6; cards.natanael.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('16') && Pn) Object.assign(Pn.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('16') && Pn) Object.assign(Pn.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('16') && Pn) Object.assign(Pn.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && Pn && Math.abs(t - 0.2) < 0.05) Pn.blink = true;
  if (T === 'fala' && em('16')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('16')) { hemi.intensity *= 1 + 4 * ease(t, 51.0, 51.3); key.intensity *= 1 + 4 * ease(t, 51.0, 51.3); }
  if (T === 'brilhoCorte' && em('05')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('16')) camAt([SV[0], 0.6, SV[1] + 2.2], [SV[0], 0.45, SV[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 16: Natanael sozinho)
  if (T === 'fatia' && em('16')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.natanael.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.natanael.m.position.x - Rt.x * (hw + 0.05), cards.natanael.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('16')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.natanael.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('16')) { cards.natanael.m.material.transparent = true; cards.natanael.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('16') && t > 51.2) cards.natanael.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 12 → 13a (Natanael dos dois lados, 36,45 s): a câmera do INÍCIO do 13a (os dois de perto, AL13A/CAM13A) ———
  const AL13 = AL13A, CAM13_0 = () => pos(AL13A, CAM13A[0], CAM13A[1], CAM13A[2]);
  if (T === 'tingeCorte' && em('13')) cards.natanael.m.material.color.set('#b09070');
  // o JUMP CUT 12 → 13: o 12 com a câmera do INÍCIO do 13, e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('12')) camAt(CAM13_0(), AL13, 40, false);
  // (a câmera gira/aproxima EM VOLTA DE NATANAEL, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(NB[0], 0.9, NB[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM13_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL13).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 40, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 40, false); } };
  if (T === 'jumpCut14' && em('12')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 13 deslizada de lado no 12 (o deslocamento na tela entre 10% e 15%), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('12')) orbita(0, 1, JC_LADO145);
  if (T === 'jumpCutAnguloLimite' && em('12')) orbita(14.9, 1, JC_LADO145);
  if (T === 'exprCorte' && em('13') && Pn && t < 36.9) Pn.e = 'falaN';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'surprised')
  if (T === 'olhosCorte' && Pn) { if (em('12')) Pn.e = 'serenoSorri'; if (em('13') && t < 36.9) Pn.e = 'alegre'; }
  if (T === 'olhoCorte' && em('12') && Pn) Pn.e = 'calmo';
  if (T === 'poseSalta' && Pn) { if (em('12') && t > 36.2) Object.assign(Pn.arms, ikRamo(-1, 200, 450, -1)); if (em('13') && t < 36.75) Object.assign(Pn.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('16') && Pn && t > 51.0) Object.assign(Pn.arms, ikRamo(-1, 292, 440, -1));
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('16') && Pn) { const D = ELENCO.natanael, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('natanael', 300, 400), s1 = poseCartao('natanael', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Pn.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Pn.aceno || 0) + 58 * Math.min(1, Pn.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Pn.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('16') && Pn) Object.assign(Pn.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('16')) { brilha('natanael', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'natanael') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('16') && Pn) Pn.sd = 1;
  if (T === 'ajoelhadoFora' && em('16') && Pn) { Pn.aj = 0.6; Pn.solas = true; }
  if (T === 'luzFrente' && em('16')) { const R0 = rostoCartao('natanael'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('16') && Pn) Pn.e = 'firme';
  if (T === 'figuraLuz' && em('16') && Pn) Pn.luz = true;
  if (T === 'letra' && em('01') && Pn) Pn.perg = true;
  if (T === 'arma' && em('16') && Pn) Pn.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  if (T === 'poseSalta61' && Pn) { if (em('12') && t > 36.2) Object.assign(Pn.arms, ikRamo(-1, 200, 540, -1)); if (em('13') && t < 36.75) Object.assign(Pn.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('16') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('natanael'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('16') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('natanael'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('16') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('natanael'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pn) { if (em('12') && t > 36.2) Object.assign(Pn.arms, ikRamo(-1, 190, 640, -1)); if (em('13') && t < 36.75) Object.assign(Pn.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // B8: a lamparina volta ao quadro (o 16, ao ar livre)
  if (T === 'lamparina' && em('16')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] as regras de 128 que valem aqui (M1, C2, T2), cada uma com o caso no LIMITE ═════════
  // M1: a mão de Natanael no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('16') && Pn) Object.assign(Pn.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('16') && Pn) Object.assign(Pn.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('16') && Pn) Object.assign(Pn.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('16') && Pn) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Pn.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: a COPA da FIGUEIRA posta atrás da cabeça de Natanael no 02 (o close) e no LIMITE (deslizada de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const copaFig = () => FIGUEIRA.children.filter(m => m.isMesh && m.geometry.type !== 'CylinderGeometry');
  const poeFig = s => { const ic = CENARIO.findIndex(c => c.g === FIGUEIRA); CENARIO[ic].fixo = true; CENARIO[ic].fora = false; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); FIGUEIRA.visible = true; FIGUEIRA.children.forEach(m => m.visible = true);
    const F0 = rostoCartao('natanael'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = copaFig()[1];
    FIGUEIRA.position.set(0, 0, 0); FIGUEIRA.updateMatrixWorld(true); const C0 = m0.getWorldPosition(V3(0, 0, 0)), alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); FIGUEIRA.position.copy(alvo.sub(C0)); FIGUEIRA.updateMatrixWorld(true); };
  const folgaFig = () => Math.min(...copaFig().map(m => copaFolga128('natanael', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('02')) poeFig(0);
  if (T === 'copaCabecaLimite' && em('02')) { let lo = 0, hi = 4; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeFig(md); if (folgaFig() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeFig(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 16 (Natanael parado), a partir do quadro 1531 (51,03 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('16') && Pn && Math.round(t * 30) >= 1531) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('natanael', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Pn.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('16') && Pn) Object.assign(Pn.arms, armW(0));
  if (T === 'bracosWLimite' && em('16') && Pn) Object.assign(Pn.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W; o LIMITE: só 4 quadros (o menor número que passa de 3: os quadros 1530..1533)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Pn.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('16') && Pn && t < 52.0) punW();
  if (T === 'punhosWLimite' && em('16') && Pn) { const f = Math.round(t * 30); if (f >= 1530 && f <= 1533) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito: as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('16') && Pn && t < 52.0) Object.assign(Pn.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('16') && Pn && t < 52.0) Object.assign(Pn.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS: a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('16') && Pn && t < 52.0) Pn.concha = 'e';
  if (T === 'darOmbrosLimite' && em('16') && Pn && t < 52.0) { Object.assign(Pn.arms, ikBaixo(-1, 130, 601)); Pn.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('16') && Pn && t < 52.0) { Object.assign(Pn.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Pn.concha = true; }
  // T1 MÃOS DADAS (14): a mão direita de Natanael e a esquerda de Jesus no mesmo ponto entre os dois
  const Ph = _pose.natanael, Pv = _pose.jesus;
  if (T === 'maosDadas' && em('14') && Ph && Pv && t > 43.0) { const M = cards.natanael.m.position.clone().lerp(cards.jesus.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.natanael.m.scale.x;
    const [u1, v1] = noDesenho('natanael', M, 0, 0), [u2, v2] = noDesenho('jesus', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['natanael', 'jesus']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra145(T, t, em);
}
const JC_LADO145 = -0.26;   // [rev 2: era −0,22; com a câmera nova do 13a o deslocamento caía em 9,97%] (o deslize de lado do jumpCutAngulo: a câmera do 13 está a ~5,7 m; acertado para o deslocamento na tela cair entre 10% e 15%)
function testeQuebra2(T, t, em) {
  // L5 uma peça de luz ao LADO de Jesus no 15 com a borda de baixo ATRAVESSANDO o chão (como o contraluz reprovado de 133) e no LIMITE (a força baixada por bissecção
  //   na própria medida até o degrau ficar em 8,0–8,3)
  if (em('15') && (T === 'glowChao' || T === 'glowChaoLimite') && t >= CEU_T + 1.0) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.jesus.m.position.clone().addScaledVector(Rt, -0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5, 1.4);   // [rev 2] à ESQUERDA de Jesus: com Filipe 0,9 m à direita e à frente, o cartão dele cobria a linha do chão do lado direito (o degrau caía para 2,6)
    if (m) { m.userData.luzDe = 'jesus';
      if (T === 'glowChaoLimite') { let lo = 0, hi = 0.5; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; } m.material.opacity = hi; } } }
}
// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), cada uma com o caso no LIMITE ═════════
function testeQuebra137(T, t, em) {
  const Pn = _pose.natanael, Pj = _pose.jesus;
  // N2 a PALMA DO NÃO no CINTO (05, Jesus sozinho): a pose reprovada (dobra133(1, 612): o punho em v 612) e no LIMITE (o punho em v 541, logo abaixo de 540, por EXATAMENTE
  //   7 quadros: 330..336, 11,00–11,20 s; a conta é UMA por quadro); o mesmo com 6 quadros NÃO pode acusar (naoCinto6, rodado à parte)
  const palmaJ = A => { Object.assign(Pj.arms, A); Pj.palmas = 'd'; Pj.palmasK = 1; };
  if (T === 'naoCinto' && em('05') && Pj && t > 10.85) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('05') && Pj) { const f = Math.round(t * 30); if (f >= 330 && f <= 336) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('05') && Pj) { const f = Math.round(t * 30); if (f >= 330 && f <= 335) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 GLOW COM BORDA DURA (06): uma peça de glow posta com o centro NO MORRO do fundo (o morro corta a peça numa linha) e no LIMITE (a força baixada por bissecção na
  //   própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('06')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, 0.35), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (06): Natanael com o rosto 'firme' (família da raiva) na pergunta
  if (T === 'raivaNatanael' && em('06') && Pn) Pn.e = 'firme';
}
// ═════════ [145] os casos das regras próprias (auditoria145), cada uma com um caso grosseiro e o caso no LIMITE (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra145(T, t, em) {
  const Pn = _pose.natanael, Pf = _pose.filipe, Pj = _pose.jesus;
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  const Rt = () => { const r = V3(1, 0, 0).applyQuaternion(cam.quaternion); r.y = 0; return r.normalize(); };
  // ——— AL (11b, Jesus aponta para a figueira; a palma esquerda, sd −1) ———
  const angAL = A => { const b = bracoPos(A, -1); return Math.abs(Math.atan2(b.sh[1] - b.mao[1], Math.abs(b.mao[0] - b.sh[0]))) * 180 / Math.PI; };
  const emAL = em('11b') && _apontaLonge && Pj;
  if (T === 'apontaAlto' && emAL) Object.assign(Pj.arms, ikBaixo(-1, 80, 330));
  //   o LIMITE: a linha ombro → mão a 30,5° (> 30): o v da mão achado por bissecção na própria medida (u fixo a 150 do ombro)
  if (T === 'apontaLimite' && emAL) { const u = OMBRO[-1] - 150, f = v => -angAL({ ...Pj.arms, ...ikBaixo(-1, u, v) }); const [, hi] = bis(f, -30.5, 250, 470); Object.assign(Pj.arms, ikBaixo(-1, u, hi)); }
  //   o COTOVELO acima do ombro (o braço dobrado para cima, a mão ainda ao lado)
  if (T === 'apontaCotovelo' && emAL) Object.assign(Pj.arms, ikRamo(-1, 120, 470, -1));   // s = −1: o ramo do cotovelo PARA CIMA (v ≈ 354 < 455 do ombro; com s = +1 o cotovelo ficava embaixo e o caso não acusava)
  //   a PALMA fechada (o dedo): sem a concha
  if (T === 'apontaDedo' && emAL) Pj.concha = null;
  //   a mão a 2% da borda (a câmera deslizada de lado) e no LIMITE a 4,99% (< 5%), bissecção no próprio pixel
  if ((T === 'apontaBorda' || T === 'apontaBordaLimite') && emAL) { const P0 = cam.position.clone(), R = Rt(), mv = s => { cam.position.copy(P0).addScaledVector(R, s); cam.updateMatrixWorld(true); return SPx(maoW('jesus', -1))[0] / W; };
    const alvo = T === 'apontaBorda' ? 0.02 : 0.0499; let lo = 0, hi = 6; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > alvo) lo = md; else hi = md; } mv(lo); }
  // ——— LV (14): Natanael que NÃO se levanta, e no LIMITE: o fim do levantar com o joelho a meio, até a cabeça subir só 14,9% do corpo ———
  if (T === 'levantaNao' && em('14') && _levanta145 && Pn) Pn.aj = 1;
  if (T === 'levantaLimite' && em('14') && _levanta145 && Pn && t >= _levanta145.b && _lv145[_cena] !== undefined) {
    const f = a => { Pn.aj = a; return -(_lv145[_cena] - SPx(topoCartao('natanael'))[1]) / (Math.abs(SPx(poseCartao('natanael', 300, 975))[1] - SPx(poseCartao('natanael', 300, 150))[1]) || 1); };
    const [, hi] = bis(f, -(LEVANTA_MIN - 0.001), 0, 1); f(hi); }
  // ——— CO (03): Filipe que mal corre (no fim, puxado 0,9 m de volta para o começo); no LIMITE: 33,2% da largura ———
  if ((T === 'correPouco' || T === 'correLimite') && em('03') && _corre145 && _corre145.ka >= 0.999) { const X1 = cards.filipe.m.position.clone(), x0 = SPx(V3(_corre145.x0[0], X1.y, _corre145.x0[1]))[0], R = Rt();
    const f = s => { cards.filipe.m.position.copy(X1).addScaledVector(R, s); cards.filipe.m.updateMatrixWorld(true); return -Math.abs(SPx(cards.filipe.m.position)[0] - x0) / W; };
    if (T === 'correPouco') f(0.9); else { const [, hi] = bis(f, -(CORRE_MIN - 0.001), 0, 1.5); f(hi); } }
  // ——— CO2 (08a): Natanael que mal atravessa (no último quadro, puxado 0,8 m de volta); no LIMITE: 33,2% ———
  if ((T === 'andaPouco' || T === 'andaLimite') && em('08a') && _anda145 && _anda145.fim) { const X1 = cards.natanael.m.position.clone(), x0 = SPx(V3(_anda145.x0[0], X1.y, _anda145.x0[1]))[0], R = Rt();
    const f = s => { cards.natanael.m.position.copy(X1).addScaledVector(R, -s); cards.natanael.m.updateMatrixWorld(true); return -Math.abs(SPx(cards.natanael.m.position)[0] - x0) / W; };
    if (T === 'andaPouco') f(0.8); else { const [, hi] = bis(f, -(CORRE_MIN - 0.001), 0, 1.6); f(hi); } }
  // ——— P6: a pele de Natanael bem mais escura (× 0,6) e no LIMITE (−30,05); a de Filipe bem mais clara e no LIMITE (+30,05) ———
  const medP = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda', 'servo', 'colega'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 8;
  const pele = (k, s) => { const c0 = (window._pele0 = window._pele0 || {})[k] || (window._pele0[k] = ELENCO[k].pele); ELENCO[k].pele = '#' + new THREE.Color(c0).lerp(new THREE.Color(s < 0 ? '#000000' : '#ffffff'), Math.abs(s)).getHexString(); return lumHex(ELENCO[k].pele) - medP; };
  if (T === 'peleNatanael' && em('16')) pele('natanael', -0.4);
  if (T === 'peleNatanaelLimite' && em('16')) { const [, hi] = bis(s => -pele('natanael', -s), 30.05, 0, 1); pele('natanael', -hi); }
  if (T === 'peleFilipe' && em('16')) pele('filipe', 0.6);
  if (T === 'peleFilipeLimite' && em('16')) { const [, hi] = bis(s => pele('filipe', s), 30.05, 0, 1); pele('filipe', hi); }
  // ——— E9: Jesus com o sorriso de olhos fechados (05), Filipe sorrindo de olhos fechados (04), Natanael de olhos fechados (16, 'sereno', da lista FECHA) ———
  if (T === 'jesusSorri' && em('05') && Pj) Pj.e = 'serenoSorri';
  if (T === 'filipeSorri' && em('04') && Pf) Pf.e = 'serenoSorri';
  if (T === 'natanaelFecha' && em('16') && Pn) Pn.e = 'sereno';
  // ——— DS (02): o desconfiado BRAVO ('firme'), DEBOCHADO ('confuso'), a cabeça TOMBADA 8° e no LIMITE 4,01° (> 4) ———
  if (T === 'desconfiadoBravo' && em('02') && Pn) Pn.e = 'firme';
  if (T === 'desconfiadoDeboche' && em('02') && Pn) Pn.e = 'confuso';
  if (T === 'desconfiadoTomba' && em('02') && Pn) Pn.cabeca = 8;
  if (T === 'desconfiadoTombaLimite' && em('02') && Pn) Pn.cabeca = CABECA_TOMBA + 0.01;
  // ——— VC: "vira a chave" sem espanto (12, depois de 35,84: o 'perplexo' de antes); a REVERÊNCIA (13, depois da troca): de pé (aj 0,5) e no LIMITE aj 0,998 (< 0,999);
  //     sem as mãos postas; sem o rosto erguido (0) e no LIMITE 0,099 (< 0,1); com o sorriso ('alegre') ———
  if (T === 'chaveSemEspanto' && em('12') && Pn && t >= CHAVE_T[0]) Pn.e = 'perplexo';
  const emRev = em('13') && Pn && _chave145 && t >= POSTA_T[1];
  if (T === 'reverenciaEmPe' && emRev) Pn.aj = 0.5;
  if (T === 'reverenciaEmPeLimite' && emRev) Pn.aj = 0.998;
  if (T === 'reverenciaSemOra' && emRev) Pn.ora = false;
  if (T === 'reverenciaErgue' && emRev) Pn.ergue = 0;
  if (T === 'reverenciaErgueLimite' && emRev) Pn.ergue = 0.099;
  if (T === 'reverenciaSorri' && emRev) Pn.e = 'alegre';
  // [rev 1 da v146] as MÃOS POSTAS medidas no desenho (13a, depois de POSTA_T): sem as palmas e no LIMITE palmasK 0,499 (< 0,5); as palmas SEPARADAS (punhos a 100) e no
  //   LIMITE a 60,01 (> 60); os punhos ALTOS (v 480) e no LIMITE v 489,99 (< 490); BAIXOS no LIMITE v 520,01 (> 520); o ANTEBRAÇO raso (punhos em v 515: ~26°) e no LIMITE
  //   29,99° (< 30); e a CONFISSÃO pequena (o 13a de longe) e no LIMITE 39,99% (< 40%)
  const ora = (uL, uR, v) => Object.assign(Pn.arms, ikRamo(-1, uL, v, -1), ikRamo(1, uR, v, 1));
  const angA = () => { const b = bracoPos(Pn.arms, -1); return Math.atan2(b.cot[1] - b.mao[1], Math.abs(b.mao[0] - b.cot[0])) * 180 / Math.PI; };
  const emOra = em('13a') && Pn && t >= POSTA_T[1];
  if (T === 'reverenciaSemPalmas' && emOra) Pn.palmas = null;
  if (T === 'reverenciaPalmasLimite' && emOra) Pn.palmasK = ORA_KMIN - 0.001;
  if (T === 'reverenciaSeparadas' && emOra) ora(250, 350, 505);
  if (T === 'reverenciaSeparadasLimite' && emOra) ora(300 - (ORA_JUNTAS + 0.01) / 2, 300 + (ORA_JUNTAS + 0.01) / 2, 505);
  if (T === 'reverenciaPunhoAlto' && emOra) ora(280, 320, 480);
  if (T === 'reverenciaPunhoAltoLimite' && emOra) ora(280, 320, ORA_V[0] - 0.01);
  if (T === 'reverenciaPunhoBaixoLimite' && emOra) ora(280, 320, ORA_V[1] + 0.01);
  if (T === 'reverenciaAntebraco' && emOra) ora(280, 320, 515);
  if (T === 'reverenciaAntebracoLimite' && emOra) { const f = v => { ora(280, 320, v); return -angA(); }; const [, hi] = bis(f, -(ORA_ANG - 0.01), 505, 519); ora(280, 320, hi); }
  const altN = () => { const m = cards.natanael.m, T0 = topoCartao('natanael'), qt = proj(T0.x, T0.y, T0.z), qp = proj(m.position.x, m.position.y, m.position.z); return (qt[1] - qp[1]) / 2; };
  const camC = d => camAt(pos(AL13A, -14, d, 0.3), AL13A, 40, false);
  if (T === 'confissaoPequena' && em('13a') && t >= 37.76) camC(8.0);
  if (T === 'confissaoLimite' && em('13a') && t >= 37.76) { const [, hi] = bis(d => { camC(d); return -altN(); }, -(CONFISSAO_ALT - 0.0001), 5.0, 8.0); camC(hi); }
  // ——— FG (01): a copa apertada (os centros e a largura das esferas × f) até ler TUFO, e no LIMITE (razão 1,199); a copa baixada até o tronco quase sumir, e no LIMITE
  //     (29,9% da altura) — sempre a partir das posições ORIGINAIS (guardadas no 1º quadro) ———
  if ((T.startsWith('figueira')) && em('01') && _obj && visivel(FIGUEIRA)) { const copa = FIGUEIRA.children.filter(m => m.geometry.type !== 'CylinderGeometry');
    const o0 = window._fg0 || (window._fg0 = copa.map(m => [m.position.clone(), m.scale.clone()])), cx = FIGUEIRA.children[0].position.x;
    const poe = (f, dy) => { copa.forEach((m, i) => { m.position.set(cx + (o0[i][0].x - cx) * f, o0[i][0].y - dy, o0[i][0].z); m.scale.set(o0[i][1].x * f, o0[i][1].y, o0[i][1].z); m.updateMatrixWorld(true); }); };
    const mede = () => { const tudo = cenaTela128([FIGUEIRA]), cc = cenaTela128(copa); return [(cc.x1 - cc.x0) / Math.max(1, cc.y1 - cc.y0), (tudo.y1 - cc.y1) / Math.max(1, tudo.y1 - tudo.y0)]; };
    if (T === 'figueiraTufo') poe(0.45, 0);
    if (T === 'figueiraTufoLimite') { const [lo] = bis(f => { poe(f, 0); return mede()[0]; }, COPA_RAZAO - 0.001, 0.3, 1); poe(lo, 0); }
    if (T === 'figueiraSemTronco') poe(1, 2.2);
    if (T === 'figueiraSemTroncoLimite') { const [, hi] = bis(dy => { poe(1, dy); return -mede()[1]; }, -(TRONCO_VIS - 0.0006), 0, 3); poe(1, hi); } }
  // ——— CA (15): o céu aberto ———
  const emCA = em('15') && _anjos145 && _feixe && t >= CEU_T + 1.0;
  //   [rev 3] A18f com os CARTÕES ESCONDIDOS na amostra (a coluna passa atrás do corpo): o feixe tingido de LARANJA (o caso 'colunaLaranja' de 108) ainda acusa
  //   MARROM/CARAMELO na linha DOS OMBROS (o morro atrás), agora sem o cabelo de Jesus na amostra (regra 151: a checagem mudada continua pegando)
  if (T === 'colunaLaranja' && emCA) _feixe.ms.forEach(m => m.material.color.set('#ff7a1a'));
  //   o FEIXE fora de Jesus (todas as peças e o eixo deslizados 1,5 m de lado) e no LIMITE (o eixo 0,5 px além da meia-largura do cartão)
  if ((T === 'feixeFora' || T === 'feixeForaLimite') && emCA) { const R = Rt(), P0 = _feixe.P.clone(), m0 = _feixe.ms.map(m => m.position.clone()), J = cards.jesus;
    const mv = s => { _feixe.P.copy(P0).addScaledVector(R, s); _feixe.ms.forEach((m, i) => { m.position.copy(m0[i]).addScaledVector(R, s); m.updateMatrixWorld(true); });
      const ax = SPx(_feixe.P)[0], cx = SPx(J.m.position)[0], half = Math.abs(SPx(poseCartao('jesus', 430, 700))[0] - SPx(poseCartao('jesus', 300, 700))[0]); return Math.abs(ax - cx) - half; };
    if (T === 'feixeFora') mv(1.5); else { const [, hi] = bis(mv, 0.5, 0, 1.5); mv(hi); } }
  //   o FEIXE pega Natanael (ele levado para dentro do miolo) e no LIMITE (0,5 px dentro do miolo)
  if ((T === 'feixePega' || T === 'feixePegaLimite') && emCA) { const R = Rt(), X1 = cards.natanael.m.position.clone(), meio = _feixe.ms.find(m => m.userData.feixe === 'largo');
    const hf = () => 0.5 * meio.scale.x * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / cam.position.distanceTo(meio.position) * 0.6;
    const mv = s => { cards.natanael.m.position.copy(X1).addScaledVector(R, s); cards.natanael.m.updateMatrixWorld(true); const ox = SPx(cards.natanael.m.position)[0], oh = Math.abs(SPx(poseCartao('natanael', 430, 700))[0] - SPx(poseCartao('natanael', 300, 700))[0]); return -(Math.abs(ox - SPx(_feixe.P)[0]) - oh - hf()); };
    if (T === 'feixePega') mv(0.9); else { const [, hi] = bis(mv, 0.5, 0, 1.2); mv(hi); } }
  //   a POÇA que não pousa
  if (T === 'semPoca' && emCA && t >= CEU_T + 1.5) POCA_H.visible = false;
  //   um ANJO (o brilho mais forte) LONGE do eixo (2 m de lado) e no LIMITE (0,5 px além de ANJO_EIXO = 1× a meia-largura do cartão de Jesus) [rev 1: não mais a meia-largura do feixe]
  //   [rev 3] os anjos são CARTÕES (a figura aprovada): anjoE() é o anjo visível MAIOR (escala), anjo() o cartão dele; mede-se no MEIO do desenho (anjoCentro145)
  const anjoE = () => { const l = _anjos145.ms.filter(x => x.m.visible); return l.length ? l.reduce((a, b) => b.m.scale.x > a.m.scale.x ? b : a) : null; }, anjo = () => { const e = anjoE(); return e ? e.m : null; };
  if ((T === 'anjoFora' || T === 'anjoForaLimite') && emCA) { const e = anjoE(); if (e) { const m = e.m, R = Rt(), P0 = m.position.clone();
      const mv = s => { m.position.copy(P0).addScaledVector(R, s); m.updateMatrixWorld(true); const half = Math.abs(SPx(poseCartao('jesus', 430, 700))[0] - SPx(poseCartao('jesus', 300, 700))[0]); return Math.abs(SPx(anjoCentro145(e))[0] - SPx(_feixe.P)[0]) - ANJO_EIXO * half; };
      const s0 = Math.sign(SPx(anjoCentro145(e))[0] - SPx(_feixe.P)[0]) || 1; if (T === 'anjoFora') mv(2 * s0); else { const [, hi] = bis(s => mv(s * s0), 0.5, 0, 3); mv(hi * s0); } } }
  //   [rev 1] os ANJOS fora da LUZ: o feixe a 30% da força (o risco fica onde ele soma < 40) e no LIMITE (a força baixada por bissecção até o menor ganho ficar logo abaixo de 40)
  if ((T === 'anjoSemLuz' || T === 'anjoSemLuzLimite') && emCA && _feixe.kd >= 0.999) { const o0 = _feixe.ms.map(m => m.material.opacity), f = k => { _feixe.ms.forEach((m, i) => m.material.opacity = o0[i] * k); const g = anjoGanho145(); return g ? g.g : 99; };
    if (T === 'anjoSemLuz') f(0.3); else { const [lo] = bis(f, ANJO_GANHO, 0.3, 1, 14); f(lo); } }
  //   [rev 3] PICO NA CABEÇA (o defeito da rodada 2: a coluna MAIS FRACA no alto e o máximo junto da cabeça, um oval em volta dela): um glow 'p' de 0,9 m centrado
  //   0,2 m acima do topo da cabeça de Jesus (força 0,5) e as peças de CIMA da coluna (todas menos a da base) a 30% da força; no LIMITE as de cima baixadas, por
  //   bissecção, só até o máximo junto da cabeça ficar 0,1 acima do máximo da coluna (o menor passo da medida, arredondada a 1 casa)
  //   (um oval só, com a coluna inteira, NÃO passa a coluna: somado à luz que já está ali satura — cab ~132 contra col ~136 —; o que a regra pega é a coluna que não
  //   continua forte acima da cabeça)
  if ((T === 'picoCabeca' || T === 'picoCabecaLimite') && emCA && _feixe.kd >= 0.999) { const P = _feixe.P, U0 = _feixe.U0, h = (topoCartao('jesus').y + 0.2 - P.y) / U0.y, Q = P.clone().addScaledVector(U0, h);
    const cima = _feixe.ms.slice(1), o0 = cima.map(m => m.material.opacity), baixa = d => cima.forEach((m, i) => m.material.opacity = o0[i] * (1 - d));
    const m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, 0.5, 0.9); if (m) { m.userData.feixe = 'largo'; _feixe.ms.push(m);
      if (T === 'picoCabeca') baixa(0.7); else { const f = d => { baixa(d); const pc = feixePico145(); return pc ? +(pc.cab - pc.col).toFixed(1) : -99; }; const [, hi] = bis(f, 0.1, 0, 0.7, 20); f(hi); } } }
  //   [rev 3] CANAL ESTOURADO colorido (amarelo 255,255,x): as peças a 2,5× a força e no LIMITE (o menor fator, por bissecção, em que aparece o 1º pixel com dois canais ≥ 250)
  if ((T === 'feixeCanal' || T === 'feixeCanalLimite') && emCA && _feixe.kd >= 0.999) { const o0 = _feixe.ms.map(m => m.material.opacity), f = k => { _feixe.ms.forEach((m, i) => m.material.opacity = Math.min(1, o0[i] * k)); return feixeBranco145().nc; };
    if (T === 'feixeCanal') f(2.5); else { const [, hi] = bis(k => f(k) > 0 ? 1 : 0, 0.5, 1, 3, 14); f(hi); } }
  //   [rev 1] o feixe ESTOURADO em branco neutro: as peças a 3× a força e no LIMITE (o fator mais baixo, por bissecção, em que o 1º pixel neutro aparece)
  if ((T === 'feixeEstoura' || T === 'feixeEstouraLimite') && emCA && _feixe.kd >= 0.999) { const o0 = _feixe.ms.map(m => m.material.opacity), f = k => { _feixe.ms.forEach((m, i) => m.material.opacity = Math.min(1, o0[i] * k)); return feixeBranco145().n; };
    if (T === 'feixeEstoura') f(3); else { const [, hi] = bis(k => f(k) > 0 ? 1 : 0, 0.5, 1, 3, 14); f(hi); } }
  //   [rev 1] o VINCO na borda do feixe: a textura das peças trocada por um degradê (alfa em função de x = r/62); casos: o LINEAR da base (parte em ~1× a média: quina) e
  //   no LIMITE (a mistura linear/suave, por bissecção, que parte logo acima de 0,7×); ESTREITO (smoothstep só nos 12% de fora: sobe em < 60 px) e no LIMITE (a faixa do
  //   smoothstep, por bissecção, que sobe em 59 px); PARTIDA dura (rampa linear nos 3% de fora) e no LIMITE (a rampa, por bissecção, que parte logo acima de 0,02/px)
  const texP = fa => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 62);
    for (let i = 0; i <= 64; i++) { const x = i / 64; gr.addColorStop(x, `rgba(255,236,170,${Math.max(0, Math.min(1, fa(x))).toFixed(4)})`); } g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const tx = new THREE.CanvasTexture(c); POOLS.p.forEach(m => { m.material.map = tx; m.material.needsUpdate = true; }); };
  const ss = (x, w) => { const u = Math.max(0, Math.min(1, (1 - x) / w)); return u * u * (3 - 2 * u); }, rampa = () => feixeRampa145() || { ini: 0, px: 999, partida: 0 };
  if ((T === 'feixeVinco' || T === 'feixeVincoLimite') && emCA && _feixe.kd >= 0.999) { const f = b => { texP(x => (1 - b) * ss(x, 0.7) + b * (1 - x)); return rampa().partida; };
    if (T === 'feixeVinco') f(1); else { const [, hi] = bis(f, FEIXE_RAMPA_SUAVE + 0.001, 0, 1, 14); f(hi); } }   // [rev 2] alvo 0,701: a partida volta arredondada a 3 casas e a bissecção em 0,7 parava em 0,700 (= o limite, não acusa)
  if ((T === 'feixeEstreito' || T === 'feixeEstreitoLimite') && emCA && _feixe.kd >= 0.999) { const f = w => { texP(x => ss(x, w)); return rampa().px; };
    if (T === 'feixeEstreito') f(0.12); else { const [lo] = bis(f, FEIXE_RAMPA_PX, 0.1, 0.7, 14); f(lo); } }
  if ((T === 'feixePartida' || T === 'feixePartidaLimite') && emCA && _feixe.kd >= 0.999) { const f = w => { texP(x => (1 - x) / w); return rampa().ini; };
    if (T === 'feixePartida') f(0.03); else { const [lo] = bis(w => -f(w), -FEIXE_RAMPA_INI, 0.01, 0.5, 14); f(lo); } }
  //   um ANJO na FRENTE do cartão de Jesus (trazido para a câmera) e no LIMITE (0,049 m atrás do cartão: < 0,05)
  if ((T === 'anjoFrente' || T === 'anjoFrenteLimite') && emCA) { const m = anjo(); if (m) { const fw = cam.getWorldDirection(V3(0, 0, 0)), pr = P => P.clone().sub(cam.position).dot(fw), alvo = pr(cards.jesus.m.position) + (T === 'anjoFrente' ? -0.5 : 0.049);
      m.position.addScaledVector(fw, alvo - pr(m.position)); m.updateMatrixWorld(true); } }
  //   um ANJO junto da cabeça de Jesus (folga 0,2 raio) e no LIMITE (0,499 raio: < 0,5), subindo do rosto na tela, na profundidade do brilho
  if ((T === 'anjoCabeca' || T === 'anjoCabecaLimite') && emCA) { const e = anjoE(); if (e) { const m = e.m, fw = cam.getWorldDirection(V3(0, 0, 0)), dd = m.position.clone().sub(cam.position).dot(fw), F0 = rostoCartao('jesus'), E0 = poseCartao('jesus', 450, 292);
      const qf = SPx(F0), r = Math.abs(SPx(E0)[0] - qf[0]), poe = d => { const y = qf[1] - r * (1 + d), dir = V3(qf[0] / W * 2 - 1, 1 - y / H * 2, 0.5).unproject(cam).sub(cam.position).normalize(); m.position.copy(cam.position).addScaledVector(dir, dd / dir.dot(fw)); m.updateMatrixWorld(true);
        return anjoFolga145(e, 'jesus'); };   // [rev 3] os PÉS do anjo sobre o rosto de Jesus, subindo na tela; a folga medida como na AUDIT (o ponto do anjo mais perto da cabeça)
      if (T === 'anjoCabeca') { const [lo] = bis(poe, 0.2, -1, 3); poe(lo); } else { const [lo] = bis(poe, ANJO_FOLGA - 0.001, -1, 3); poe(lo); } } }
  //   a BORDA do quad de luz com alfa 40/255 e no LIMITE o MENOR alfa acima de zero que a textura guarda: 1/255 = 0,0039 (o canvas é de 8 bits: 0,01 já seria 3/255)
  if ((T === 'luzBorda' || T === 'luzBordaLimite') && emCA) { const m = _feixe.ms[0]; if (m) {   // [rev 3] numa peça do FEIXE (os anjos agora são cartões)
      const cv = m.material.map.image, g = cv.getContext('2d'), a = T === 'luzBorda' ? 40 : 1;
      g.clearRect(0, 0, 1, 1); g.fillStyle = `rgba(255,214,140,${a / 255})`; g.fillRect(0, 0, 1, 1); } }
  //   os ANJOS parados (presos na TELA no lugar de cada um: nem sobem nem descem) e os LIMITES, um por sentido (regra 140; [rev 4] o revisor: com os que descem parados,
  //   o 'anjosLimite' acusaria mesmo com a subida em 10,1% — a checagem é um OU): no 'anjosLimite' só o trecho que SOBE fica preso e anda EXATAMENTE 9,9% da altura;
  //   os trechos que descem andam a rota normal (≥ 10%); no 'desceLimite', o simétrico. Cada trecho (anjo × sentido) anda 9,9% linear por 1,8 s a partir do 1º quadro
  //   dele (a conta da AUDIT recomeça quando o sentido muda: o anjo1 desce, pousa e sobe), preso na tela por desprojeção na profundidade do anjo
  const anjoLim = { anjosParados: 0, anjosLimite: 1, desceLimite: -1 }[T];
  if (anjoLim !== undefined && em('15') && _anjos145) { const fw = cam.getWorldDirection(V3(0, 0, 0)), base = window._an0 || (window._an0 = {}), t1 = window._an1 || (window._an1 = {});
    for (const e of _anjos145.ms) { const { m, sg, i } = e; if (anjoLim !== 0 && sg !== anjoLim) continue;   // o outro sentido: a rota normal
      const C0 = anjoCentro145(e), dd = C0.clone().sub(cam.position).dot(fw), q = SPx(C0), ch = `${i}:${sg}`; if (!base[ch]) { base[ch] = [q[0], q[1]]; t1[ch] = t; }   // preso pelo MEIO do anjo
      const k = anjoLim !== 0 ? clamp((t - t1[ch]) / 1.8) : 0, x = base[ch][0], y = base[ch][1] - anjoLim * 0.099 * H * k;
      const dir = V3(x / W * 2 - 1, 1 - y / H * 2, 0.5).unproject(cam).sub(cam.position).normalize(); m.position.add(cam.position.clone().addScaledVector(dir, dd / dir.dot(fw)).sub(C0)); m.updateMatrixWorld(true); } }
  // ——— OI (05): a palma de pé AO LADO do ombro (u 499, v 515) e no LIMITE: o punho levado para fora até ficar 30,0x unidades além da linha do ombro (v 532) ———
  const emNao = em('05') && Pj && t > 10.95 && t < 11.15;
  if (T === 'naoOi' && emNao) { Object.assign(Pj.arms, ikBaixo(1, 499, 515)); Pj.palmas = 'd'; Pj.palmasK = 1; }
  if (T === 'naoOiLimite' && emNao) { Pj.palmas = 'd'; Pj.palmasK = 1; const f = u => { Object.assign(Pj.arms, ikBaixo(1, u, 532)); return bracoPos(Pj.arms, 1).mao[0] - OMBRO[1]; };
    let lo = 386, hi = 470; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (f(md) > 30) hi = md; else lo = md; } f(hi); }
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
