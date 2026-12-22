// [180] gerado por partes/gerar_teste180.py a partir de p_teste151.js (151, aprovada) + p_teste180_proprios.js — NÃO editar à mão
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
  const Pn = _pose.joao, SV = JD;   // [180] o corpo inteiro sozinho: João no 01
  // (gerais, herdados de 099/101/104/108) — no 03, Jesus sozinho de corpo inteiro
  if (T === 'cortado' && em('01')) { cards.joao.m.position.x -= 1.6; cards.joao.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('01') && Pn) Object.assign(Pn.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('01') && Pn) Object.assign(Pn.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('01') && Pn) Object.assign(Pn.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && Pn && Math.abs(t - 0.2) < 0.05) Pn.blink = true;
  if (T === 'fala' && em('01')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('01')) { hemi.intensity *= 1 + 4 * ease(t, 2.0, 2.3); key.intensity *= 1 + 4 * ease(t, 2.0, 2.3); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('01')) camAt([SV[0], 0.6, SV[1] + 2.2], [SV[0], 0.45, SV[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas (no 03: Jesus sozinho)
  if (T === 'fatia' && em('01')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.joao.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.joao.m.position.x - Rt.x * (hw + 0.05), cards.joao.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('01')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.joao.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('01')) { cards.joao.m.material.transparent = true; cards.joao.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('01') && t > 2.2) cards.joao.m.material.color.set('#c0a080');
  // ——— [180] os testes de CORTE no 09 → 10 (João dos dois lados, 40,72 s): a câmera do INÍCIO do 10 ———
  const AL21 = [JJ[0] - 0.3, 0.45, JJ[1]], CAM21_0 = () => pos(AL21, -6, 4.2, 0.5);   // [180] a câmera do 1º quadro do 10
  if (T === 'tingeCorte' && em('10')) cards.joao.m.material.color.set('#b09070');
  // o JUMP CUT 20 → 21: o 20 com a câmera do INÍCIO do 21, e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('09')) camAt(CAM21_0(), AL21, 38, false);
  // (a câmera gira/aproxima EM VOLTA DE JESUS, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(JJ[0], 0.3, JJ[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM21_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL21).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 38, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 38, false); } };
  if (T === 'jumpCut14' && em('09')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 21 deslizada de lado no 20 (o deslocamento na tela entre 10% e 15%), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('09')) orbita(0, 1, JC_LADO151);
  if (T === 'jumpCutAnguloLimite' && em('09')) orbita(14.9, 1, JC_LADO151);
  if (T === 'exprCorte' && em('10') && Pn && t < 41.17) Pn.e = 'firme';
  if (T === 'olhosCorte' && Pn) { if (em('09')) Pn.e = 'serenoSorri'; if (em('10') && t < 41.17) Pn.e = 'alegre'; }
  if (T === 'olhoCorte' && Pn) { if (em('09')) Pn.e = 'calmo'; if (em('10') && t < 41.17) Pn.e = 'surprised'; }
  if (T === 'poseSalta' && Pn) { if (em('09') && t > 40.47) Object.assign(Pn.arms, ikRamo(-1, 200, 450, -1)); if (em('10') && t < 41.02) Object.assign(Pn.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('01') && Pn && t > 2.0) Object.assign(Pn.arms, ikRamo(-1, 292, 440, -1));
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('01') && Pn) { const D = ELENCO.joao, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('joao', 300, 400), s1 = poseCartao('joao', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Pn.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Pn.aceno || 0) + 58 * Math.min(1, Pn.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Pn.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('01') && Pn) Object.assign(Pn.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('01')) { brilha('joao', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'joao') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('01') && Pn) Pn.sd = 1;
  if (T === 'ajoelhadoFora' && em('01') && Pn) { Pn.aj = 0.6; Pn.solas = true; }
  if (T === 'luzFrente' && em('01')) { const R0 = rostoCartao('joao'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('01') && Pn) Pn.e = 'firme';
  if (T === 'figuraLuz' && em('01') && Pn) Pn.luz = true;
  if (T === 'letra' && em('01') && Pn) Pn.perg = true;
  if (T === 'arma' && em('01') && Pn) Pn.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  if (T === 'poseSalta61' && Pn) { if (em('09') && t > 40.47) Object.assign(Pn.arms, ikRamo(-1, 200, 540, -1)); if (em('10') && t < 41.02) Object.assign(Pn.arms, ikRamo(-1, 200, 601, -1)); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('01') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('joao'), E = naTela(c.qf[0] + 2 * (c.r + 0.01 * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('01') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('joao'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('01') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('joao'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pn) { if (em('09') && t > 40.47) Object.assign(Pn.arms, ikRamo(-1, 190, 640, -1)); if (em('10') && t < 41.02) Object.assign(Pn.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // B8: a lamparina volta ao quadro (o 03, ao ar livre)
  if (T === 'lamparina' && em('01')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] M1, C2, T2, cada uma com o caso no LIMITE ═════════
  // M1: a mão de Jesus no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('01') && Pn) Object.assign(Pn.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('01') && Pn) Object.assign(Pn.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('01') && Pn) Object.assign(Pn.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('01') && Pn) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Pn.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: a COPA da FIGUEIRA posta atrás da cabeça de Jesus no 03 e no LIMITE (deslizada de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const copaFig = () => FIGUEIRA.children.filter(m => m.isMesh && m.geometry.type !== 'CylinderGeometry');
  const poeFig = s => { const ic = CENARIO.findIndex(c => c.g === FIGUEIRA); CENARIO[ic].fixo = true; CENARIO[ic].fora = false; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); FIGUEIRA.visible = true; FIGUEIRA.children.forEach(m => m.visible = true);
    const F0 = rostoCartao('joao'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = copaFig()[1];
    FIGUEIRA.position.set(0, 0, 0); FIGUEIRA.updateMatrixWorld(true); const C0 = m0.getWorldPosition(V3(0, 0, 0)), alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); FIGUEIRA.position.copy(alvo.sub(C0)); FIGUEIRA.updateMatrixWorld(true); };
  const folgaFig = () => Math.min(...copaFig().map(m => copaFolga128('joao', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('01')) poeFig(0);
  if (T === 'copaCabecaLimite' && em('01')) { let lo = 0, hi = 4; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeFig(md); if (folgaFig() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeFig(lo); }

  // ═════════ [133] B1, B2, B2b, P3, D2, T1, cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 03 (Jesus parado), a partir do quadro 151 (5,033 s) a mão esquerda numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('01') && Pn && Math.round(t * 30) >= 61) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('joao', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Pn.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W; o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('01') && Pn) Object.assign(Pn.arms, armW(0));
  if (T === 'bracosWLimite' && em('01') && Pn) Object.assign(Pn.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W; o LIMITE: só 4 quadros (o menor número que passa de 3: os quadros 150..153)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Pn.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('01') && Pn && t < 4.3) punW();
  if (T === 'punhosWLimite' && em('01') && Pn) { const f = Math.round(t * 30); if (f >= 60 && f <= 63) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito: as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('01') && Pn && t < 4.3) Object.assign(Pn.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('01') && Pn && t < 4.3) Object.assign(Pn.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS; os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('01') && Pn && t < 4.3) Pn.concha = 'e';
  if (T === 'darOmbrosLimite' && em('01') && Pn && t < 4.3) { Object.assign(Pn.arms, ikBaixo(-1, 130, 601)); Pn.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('01') && Pn && t < 4.3) { Object.assign(Pn.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Pn.concha = true; }
  // T1 MÃOS DADAS (15, na água): a mão ESQUERDA de João e a DIREITA de Jesus no mesmo ponto entre os dois
  const Pa = _pose.joao, Pq = _pose.jesus;
  if (T === 'maosDadas' && em('13') && Pa && Pq && t > 55.9) { const M = cards.joao.m.position.clone().lerp(cards.jesus.m.position, 0.5); M.y = cards.jesus.m.position.y + (1000 - 560) * 0.002 * cards.jesus.m.scale.x;
    const [u1, v1] = noDesenho('joao', M, 0, 0), [u2, v2] = noDesenho('jesus', M, 0, 0); Object.assign(Pa.arms, ikBaixo(-1, u1, v1)); Object.assign(Pq.arms, ikBaixo(1, u2, v2));
    for (const k of ['joao', 'jesus']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra145(T, t, em);
  testeQuebra180(T, t, em);
}
const JC_LADO151 = -0.22;   // [180] a câmera do 12 a 4,2 m (151: 2,9 m)   // o deslize de lado do jumpCutAngulo (a câmera do 21 está a 3,2 m; acertado para o deslocamento na tela cair entre 10% e 15%)
function testeQuebra2(T, t, em) {
  // L5 uma peça de luz ao LADO de Jesus no 03 com a borda de baixo ATRAVESSANDO o chão e no LIMITE (a força baixada por bissecção até o degrau ficar em 8,0–8,3)
  if (em('01') && (T === 'glowChao' || T === 'glowChaoLimite')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.joao.m.position.clone().addScaledVector(Rt, -0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5, 1.4);
    if (m) { m.userData.luzDe = 'joao';
      if (T === 'glowChaoLimite') { let lo = 0, hi = 0.5; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; } m.material.opacity = hi; } } }
}
// ═════════ [137] N2, G2 (R1 de Natanael retirado), cada uma com o caso no LIMITE ═════════
function testeQuebra137(T, t, em) {
  const Pj = _pose.jesus;
  // N2 a PALMA DO NÃO no CINTO (07): a pose reprovada (o punho em v 612) e no LIMITE (o punho em v 541 por EXATAMENTE 7 quadros: 450..456, 15,00–15,20 s); com 6 NÃO acusa
  const palmaJ = A => { Object.assign(Pj.arms, A); Pj.palmas = 'd'; Pj.palmasK = 1; };
  if (T === 'naoCinto' && em('14') && Pj && t > 57.95) palmaJ(dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('14') && Pj) { const f = Math.round(t * 30); if (f >= 1740 && f <= 1746) palmaJ(ikBaixo(1, 372, 541)); }
  if (T === 'naoCinto6' && em('14') && Pj) { const f = Math.round(t * 30); if (f >= 1740 && f <= 1745) palmaJ(ikBaixo(1, 372, 541)); }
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
  // [180] o AL no 12: JOÃO aponta com o braço ESQUERDO (sd −1): os casos de 151 espelhados (u → 600 − u)
  const Pjo = _pose.joao;
  const angAL = A => { const b = bracoPos(A, -1); return Math.abs(Math.atan2(b.sh[1] - b.mao[1], Math.abs(b.mao[0] - b.sh[0]))) * 180 / Math.PI; };
  const emAL = em('10') && _apontaLonge && Pjo;
  if (T === 'apontaAlto' && emAL) Object.assign(Pjo.arms, ikBaixo(-1, 80, 330));
  if (T === 'apontaLimite' && emAL) { const u = OMBRO[-1] - 150, f = v => -angAL({ ...Pjo.arms, ...ikBaixo(-1, u, v) }); const [, hi] = bis(f, -30.5, 250, 470); Object.assign(Pjo.arms, ikBaixo(-1, u, hi)); }
  if (T === 'apontaCotovelo' && emAL) Object.assign(Pjo.arms, ikRamo(-1, 120, 470, APONTA_RAMO180));
  if (T === 'apontaDedo' && emAL) Pjo.concha = null;
  //   a mão a 2% da borda DIREITA (a câmera deslizada para a esquerda) e no LIMITE a 4,99% (< 5%), bissecção no próprio pixel
  if ((T === 'apontaBorda' || T === 'apontaBordaLimite') && emAL) { const P0 = cam.position.clone(), R = Rt(), mv = s => { cam.position.copy(P0).addScaledVector(R, s); cam.updateMatrixWorld(true); return SPx(maoW('joao', -1))[0] / W; };
    const alvo = T === 'apontaBorda' ? 0.02 : 0.0499; let lo = 0, hi = 6; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > alvo) lo = md; else hi = md; } mv(lo); }
  // ——— CO2 (02): Jesus que mal atravessa (no último quadro, puxado 1,0 m de volta); no LIMITE: 33,2% ———
  if ((T === 'andaPouco' || T === 'andaLimite') && em('12') && _anda145 && _anda145.fim) { const X1 = cards.jesus.m.position.clone(), x0 = SPx(V3(_anda145.x0[0], X1.y, _anda145.x0[1]))[0], R = Rt();
    const f = s => { cards.jesus.m.position.copy(X1).addScaledVector(R, -s); cards.jesus.m.updateMatrixWorld(true); return -Math.abs(SPx(cards.jesus.m.position)[0] - x0) / W; };
    if (T === 'andaPouco') f(1.0); else { const [, hi] = bis(f, -(CORRE_MIN - 0.001), 0, 1.4); f(hi); } }
  // ——— E9: Jesus com o sorriso de olhos fechados (07) ———
  if (T === 'jesusSorri' && em('14') && Pj) Pj.e = 'serenoSorri';
  // ——— FX (18): a coluna de luz sobre Jesus, inteira ———
  const emCA = em('18') && _feixe && t >= 68.08;   // [180] a coluna inteira no 18 (a voz)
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
  if (T === 'semPoca' && emCA && t >= 68.5) POCA_H.visible = false;
  if ((T === 'picoCabeca' || T === 'picoCabecaLimite') && emCA && _feixe.kd >= 0.999) { const P = _feixe.P, U0 = _feixe.U0, h = (topoCartao('jesus').y + 0.2 - P.y) / U0.y, Q = P.clone().addScaledVector(U0, h);
    const cima = _feixe.ms.slice(1), o0 = cima.map(m => m.material.opacity), baixa = d => cima.forEach((m, i) => m.material.opacity = o0[i] * (1 - d));
    const m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, 0.5, 0.9); if (m) { m.userData.feixe = 'largo'; _feixe.ms.push(m);
      if (T === 'picoCabeca') baixa(0.7); else { const f = o => { m.material.opacity = o; const pc = feixePico145(); return pc ? +(pc.cab - pc.col).toFixed(1) : -99; }; const [, hi] = bis(f, 0.1, 0, 0.5, 24); f(hi); } } }   // [v185 rev 1] o LIMITE pela força da peça junto da cabeça (com a coluna da 180 a d de baixar as peças de cima não chega ao limite: a base sozinha já é mais fraca que a peça)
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
  const emNao = em('14') && Pj && t > 58.05 && t < 58.25;
  if (T === 'naoOi' && emNao) { Object.assign(Pj.arms, ikBaixo(1, 499, 515)); Pj.palmas = 'd'; Pj.palmasK = 1; }
  if (T === 'naoOiLimite' && emNao) { Pj.palmas = 'd'; Pj.palmasK = 1; const f = u => { Object.assign(Pj.arms, ikBaixo(1, u, 532)); return bracoPos(Pj.arms, 1).mao[0] - OMBRO[1]; };
    let lo = 386, hi = 470; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (f(md) > 30) hi = md; else lo = md; } f(hi); }
}
// ═════════ [180] os casos das regras PRÓPRIAS (auditoria180): um caso grosseiro e um no LIMITE EXATO de cada ═════════
//   (o limite de medida contínua é achado por bissecção na PRÓPRIA medida da regra; o de contagem/categoria é o vizinho imediato que a regra acusa)
const APONTA_RAMO180 = -1;
function testeQuebra180(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 50) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  const Rt = () => { const r = V3(1, 0, 0).applyQuaternion(cam.quaternion); r.y = 0; return r.normalize(); };
  // EL — um figurante (fiel) no 03 (só João) e, no LIMITE, entrando pela borda ESQUERDA com a borda direita do desenho 1 px dentro do quadro (a regra conta ≥ 1 px)
  if (T === 'elencoFigura' && _cena.startsWith('03')) { const R = Rt(), J = cards.joao.m.position; P_teste('fiel', J.x - R.x * 0.7, J.z - R.z * 0.7); }
  if (T === 'elencoLimite' && _cena.startsWith('03')) { const R = Rt(), J = cards.joao.m.position; P_teste('fiel', J.x - R.x * 0.7, J.z - R.z * 0.7); const X1 = cards.fiel.m.position.clone();
    const f = s => { cards.fiel.m.position.copy(X1).addScaledVector(R, s); cards.fiel.m.updateMatrixWorld(true); return caixaCartao180('fiel').x1; };   // x1 cresce com s
    const [, hi] = bis(f, -1 + 2 / W + 1e-7, -8, 0); f(hi); }
  // QA — quem mergulha com a cabeça 0,3 m mais fundo (no 05, no fundo do mergulho) e, no LIMITE, a menor descida que deixa o ponto abaixo da barba DENTRO da água
  const povo = cards.povo1, y0 = povo.m.position.y;
  const desce = s => { povo.m.position.y = y0 - s; povo.m.updateMatrixWorld(true); return -folgaQueixo180('povo1'); };
  if (T === 'queixoAgua' && em('05') && naAgua180('povo1')) desce(0.3);
  if (T === 'queixoAguaLimite' && em('05') && naAgua180('povo1')) { const [, hi] = bis(desce, 1e-9, 0, 1); desce(hi); }
  // BT — o mergulho SEM a mão de João no ombro (05 e 15); no LIMITE da condição (km = 0,05 + 1e-6, logo acima de 0,05) e, para a inclinação, PARA João / 0 / o menor erro de sinal
  if (T === 'batismoSemMao' && em('05') && _mergulho180) _ombro = null;
  if (T === 'batismoSemMaoLimite' && em('05') && _mergulho180) { _ombro = null; _mergulho180.km = 0.05 + 1e-6; }
  if (T === 'batismoSemMaoJesus' && em('15') && _mergulho180) _ombro = null;
  const lado = () => Math.sign(SPx(cards.joao.m.position)[0] - SPx(cards.povo1.m.position)[0]);
  if (T === 'batismoLean' && em('05') && _pose.povo1 && _mergulho180) _pose.povo1.lean = lado() * MERG_LEAN;
  if (T === 'batismoLeanZero' && em('05') && _pose.povo1 && _mergulho180) _pose.povo1.lean = 0;
  if (T === 'batismoLeanLimite' && em('05') && _pose.povo1 && _mergulho180) _pose.povo1.lean = lado() * 1e-6;
  // MA — o machado MEXENDO (o topo do cabo 0,2 m fora; no LIMITE MACHADO_MEXE + 1e-9) e NO AR (a lâmina 0,3 m acima do chão; no LIMITE 0,08 + 1e-9), no 08 depois da descida da câmera
  if ((T === 'machadoMexe' || T === 'machadoMexeLimite') && em('08') && visivel(MACHADO180)) { const x0 = MACHADO180.position.x, f = s => { MACHADO180.position.x = x0 + s; MACHADO180.updateMatrixWorld(true); return machadoTopo180().distanceTo(MACHADO180.userData.topo0); };
    if (T === 'machadoMexe') f(0.2); else { const [, hi] = bis(f, MACHADO_MEXE + 1e-9, 0, 1); f(hi); } }
  if ((T === 'machadoAr' || T === 'machadoArLimite') && em('08') && visivel(MACHADO180)) { const y1 = MACHADO180.position.y, tp0 = MACHADO180.userData.topo0.clone(), f = s => { MACHADO180.position.y = y1 + s; MACHADO180.updateMatrixWorld(true); MACHADO180.userData.topo0 = machadoTopo180(); return machadoBaixo180(); };   // (topo0 refeito: só o NO AR dispara)
    if (T === 'machadoAr') f(0.3); else { const [, hi] = bis(f, 0.08 + 1e-9, 0, 1); f(hi); } }
  // PF — a pele de fa1 bem escura (grosseiro) e, no LIMITE, o primeiro passo inteiro de 1 unidade RGB (escurecendo ou clareando) que passa de PELE_FAIXA da média
  const h0 = ELENCO.fa1.pele, c0 = [1, 3, 5].map(i => parseInt(h0.slice(i, i + 2), 16)), hex = (d) => '#' + c0.map(v => Math.max(0, Math.min(255, v + d)).toString(16).padStart(2, '0')).join('');
  const dPele = () => lumPele180('fa1') - PELE_REF180.reduce((a, k) => a + lumPele180(k), 0) / PELE_REF180.length;
  if (T === 'peleEscura') ELENCO.fa1.pele = '#2a1a12';
  if (T === 'peleEscuraLimite') { for (let d = 0; d >= -200; d--) { ELENCO.fa1.pele = hex(d); if (Math.abs(dPele()) > PELE_FAIXA) break; } }
  if (T === 'peleClaraLimite') { for (let d = 0; d <= 200; d++) { ELENCO.fa1.pele = hex(d); if (Math.abs(dPele()) > PELE_FAIXA) break; } }
  // RV — João com 'firme' (família raiva) no 07a e fa1 com 'choque' (na lista RAIVA, o vizinho que a regra acusa) / 'panico' no 07b
  if (T === 'raivaJoao' && em('07a') && _pose.joao) _pose.joao.e = 'firme';
  if (T === 'raivaChoque' && em('07b') && _pose.fa1) _pose.fa1.e = 'choque';
  if (T === 'raivaPanico' && em('07b') && _pose.fa1) _pose.fa1.e = 'panico';
  // PO — a pomba 1 m mais baixa (na cabeça) e, no LIMITE, a menor descida com a folga abaixo de POMBA_FOLGA; a pomba 2 m para o lado (fora da luz) e no LIMITE logo além da meia-largura;
  //      e a pomba que NÃO desceu (y0 = onde está) e, no LIMITE, a descida 1e-6 da altura abaixo de POMBA_DESCE
  if (_cena.startsWith('17') && POMBA180.visible && _feixe) { const P1 = POMBA180.position.clone(), R = Rt();
    const baixa = s => { POMBA180.position.copy(P1); POMBA180.position.y -= s; POMBA180.updateMatrixWorld(true); return -(SPx(topoCartao('jesus'))[1] - pombaBaixo180()[1]) / H; };
    if (T === 'pombaCabeca') baixa(1.0);
    if (T === 'pombaCabecaLimite') { const [, hi] = bis(baixa, -POMBA_FOLGA + 1e-9, 0, 2); baixa(hi); }
    const lado2 = s => { POMBA180.position.copy(P1).addScaledVector(R, s); POMBA180.updateMatrixWorld(true); return Math.abs(SPx(POMBA180.position)[0] - SPx(_feixe.P)[0]); };
    const half = Math.abs(SPx(poseCartao('jesus', 430, 700))[0] - SPx(poseCartao('jesus', 300, 700))[0]);
    if (T === 'pombaFora') lado2(2.0);
    if (T === 'pombaForaLimite') { const [, hi] = bis(lado2, half + 1e-6, 0, 3); lado2(hi); }
    if (T === 'pombaNaoDesce' && _pomba180 && _pomba180.y0 !== undefined) _pomba180.y0 = SPx(POMBA180.position)[1];
    if (T === 'pombaNaoDesceLimite' && _pomba180 && _pomba180.y0 !== undefined) _pomba180.y0 = SPx(POMBA180.position)[1] - (POMBA_DESCE - 1e-6) * H; }
  // AN — [v185 rev 1] a AURÉOLA NO QUADRO: no 18, um brilho quente REDONDO atrás da cabeça de Jesus (o ponto mais claro da luz em volta da cabeça, como a coroa de areia +
  //      coluna da rodada 1) e, no LIMITE, a força dele achada por bissecção na PRÓPRIA medida (a menor que deixa o anel acima da coluna)
  if (em('18') && _feixe && _feixe.kd >= 0.999 && (T === 'aureolaAnel' || T === 'aureolaLimite')) { const P = atrasCam(rostoCartao('jesus'), 'jesus', 0.1), m = glowT('q', P.x, P.y, P.z, 1.0, 0.8, 1.0);
    if (m && T === 'aureolaLimite') { const f = o => { m.material.opacity = o; const a = aureola180('jesus'); return a ? a.anel - a.col : -99; }; const [, hi] = bis(f, 1e-6, 0, 0.8, 30); f(hi); } }
  //    e com a POMBA À VISTA (regra 151: a pomba fica fora das medidas da luz; o defeito de luz escondido ATRÁS dela ainda tem de ser pego): um pico de luz centrado atrás da
  //      pomba que paira acima da cabeça (dentro da faixa da PICO NA CABEÇA) e, no LIMITE, a força dele por bissecção na própria medida da PICO (cab − col ≥ 0,1)
  if (em('18') && _feixe && _feixe.kd >= 0.999 && POMBA180.visible && (T === 'picoPomba' || T === 'picoPombaLimite')) { const Q = atrasCam(POMBA180.position, 'jesus', FX180.atras), m = glowT('p', Q.x, Q.y, Q.z, 0.6, 0.5, 0.6);
    if (m) { m.userData.feixe = 'largo'; _feixe.ms.push(m); if (T === 'picoPombaLimite') { const f = o => { m.material.opacity = o; const pc = feixePico145(); return pc ? +(pc.cab - pc.col).toFixed(1) : -99; }; const [, hi] = bis(f, 0.1, 0, 0.5, 24); f(hi); } } }
  // MD — [v185 rev 1] MÃOS DADAS NA ÁGUA (o caso grosseiro é o maosDadas herdado, na altura REAL das mãos no 13: v 560, 0,88 m acima do pé do cartão); no LIMITE de distância,
  //      as duas mãos afastadas na tela até 1e-6 abaixo de MAOS_DIST180 (bissecção na própria medida) na mesma altura real; no LIMITE de altura, o ponto comum logo acima de
  //      MAOS_ALT180 do pé do cartão (bissecção na altura medida das mãos desenhadas)
  if (em('13') && _pose.joao && _pose.jesus && t > 55.9 && (T === 'maosDadasLimite' || T === 'maosDadasAlturaLimite')) { const Pa = _pose.joao, Pq = _pose.jesus, yp = cards.jesus.m.position.y, R = Rt();
    const poe = (Mj, Mq) => { const [u1, v1] = noDesenho('joao', Mj, 0, 0), [u2, v2] = noDesenho('jesus', Mq, 0, 0); Object.assign(Pa.arms, ikBaixo(-1, u1, v1)); Object.assign(Pq.arms, ikBaixo(1, u2, v2)); for (const k of ['joao', 'jesus']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); };
    const dist = () => { const a = _maos.joao[0], b = _maos.jesus[1], qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.hypot(qa[0] - qb[0], (qa[1] - qb[1]) * H / W) / 2; };
    const M = cards.joao.m.position.clone().lerp(cards.jesus.m.position, 0.5);
    if (T === 'maosDadasLimite') { M.y = yp + (1000 - 560) * 0.002 * cards.jesus.m.scale.x; const f = s => { poe(M.clone().addScaledVector(R, s), M.clone().addScaledVector(R, -s)); return dist(); }; const [lo] = bis(f, MAOS_DIST180 - 1e-6, 0, 0.5); f(lo); }
    if (T === 'maosDadasAlturaLimite') { const f = h => { const Mh = M.clone(); Mh.y = yp + h; poe(Mh, Mh); return Math.max(_maos.joao[0].y - cards.joao.m.position.y, _maos.jesus[1].y - yp); }; const [, hi] = bis(f, MAOS_ALT180 + 1e-4, 0.5, 1.0); f(hi); } }
  // PQ — [v185 r3] a pomba FORA DO QUADRO: 2 m mais alta (na palavra \"pomba\", 66,8–67,0: fora da tela, o defeito da r2) e, no LIMITE, a menor subida que deixa o desenho dela abaixo de POMBA_BORDA (5%) da borda de cima;
  //      e para o lado (2 m) e, no LIMITE, a menor volta lateral que deixa a borda do desenho abaixo de POMBA_BORDA da borda esquerda
  if (POMBA180.visible && (_cena.startsWith('17') || _cena.startsWith('18'))) { const P2 = POMBA180.position.clone(), R2 = Rt();
    const margem = () => { const ys = [], xs = []; for (const sx of [-0.4, 0.4]) for (const sy of [-0.3, 0.3]) { const q = SPx(POMBA180.localToWorld(V3(sx, sy, 0))); xs.push(q[0]); ys.push(q[1]); } return { t: Math.min(...ys) / H, l: Math.min(...xs) / W }; };
    const sobe = s => { POMBA180.position.copy(P2); POMBA180.position.y += s; POMBA180.updateMatrixWorld(true); return -margem().t; };
    const lado3 = s => { POMBA180.position.copy(P2).addScaledVector(R2, -s); POMBA180.updateMatrixWorld(true); return -margem().l; };
    if (T === 'pombaQuadro') sobe(2.0);
    if (T === 'pombaQuadroLimite') { const [, hi] = bis(sobe, -POMBA_BORDA + 1e-9, 0, 4); sobe(hi); }
    if (T === 'pombaQuadroLado') lado3(2.0);
    if (T === 'pombaQuadroLadoLimite') { const [, hi] = bis(lado3, -POMBA_BORDA + 1e-9, 0, 4); lado3(hi); } }
  // NB — [v185 r3 · regra 68] NUVEM180 CORTADA NA BORDA (a checagem N da base não vê NUV180): aberta (k = 1, no 18) com a metade da direita empurrada 2 m para dentro do quadro e, no LIMITE, a menor volta
  //      que leva a borda de dentro da caixa ao ≤ 1 (NDC); e fechada (k = 0, no 16 antes de \"abre\") com a metade da esquerda 8 m mais para fora e, no LIMITE, o menor passo que leva a borda de fora a ≤ −1
  if (_abre180 && (T === 'nuvemCorta180' || T === 'nuvemCorta180Limite' || T === 'nuvemFechadaCorta180' || T === 'nuvemFechadaCorta180Limite')) { const R3 = Rt(), xsN = G => { const b = new THREE.Box3().setFromObject(G), xs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) xs.push(proj(x, y, z)[0]); return [Math.min(...xs), Math.max(...xs)]; };
    const aberta = _cena.startsWith('18') && _abre180.k >= 0.999, fechada = _cena.startsWith('16') && _abre180.k <= 0.001;
    const G1 = NUV180[1], G0 = NUV180[0], p1 = G1.position.clone(), p0 = G0.position.clone();
    const dentro = s => { G1.position.copy(p1).addScaledVector(R3, -s); G1.updateMatrixWorld(true); return -xsN(G1)[0]; };   // a borda de DENTRO da metade da direita (cresce com s; corta quando xmin ≤ 1)
    const fora0 = s => { G0.position.copy(p0).addScaledVector(R3, -s); G0.updateMatrixWorld(true); return -xsN(G0)[0]; };   // a borda de FORA da metade da esquerda (corta quando xmin ≤ −1)
    if (aberta && T === 'nuvemCorta180') dentro(2.0);
    if (aberta && T === 'nuvemCorta180Limite') { const [, hi] = bis(dentro, -1, 0, 8); dentro(hi); }
    if (fechada && T === 'nuvemFechadaCorta180') fora0(8.0);
    if (fechada && T === 'nuvemFechadaCorta180Limite') { const [, hi] = bis(fora0, 1, 0, 20); fora0(hi); } }
  // NA — as nuvens já abertas ANTES de "abre" (k = 1) e, no LIMITE, o menor k com a distância logo acima de NUV_FECHA; as nuvens fechadas DEPOIS (k = 0) e, no LIMITE, o maior k com a distância logo abaixo de NUV_ABRE
  if (_cena.startsWith('16') && _abre180) { const f = k => { nuvens180(k); return nuvGap180(); };
    if (T === 'nuvensCedo' && t < ABRE16_T[0] - 0.05) f(1);
    if (T === 'nuvensCedoLimite' && t < ABRE16_T[0] - 0.05) { const [, hi] = bis(f, NUV_FECHA + 1e-9, 0, 1); f(hi); }
    if (T === 'nuvensFechadas' && t >= ABRE16_T[1] + 0.05) f(0);
    if (T === 'nuvensFechadasLimite' && t >= ABRE16_T[1] + 0.05) { const [lo] = bis(f, NUV_ABRE, 0, 1); f(lo); } }
  // PE — a palha SEM voar (nenhuma lasca), com 2 lascas (o vizinho de 3) e, no LIMITE, a mais longe logo abaixo de PALHA_LONGE; os grãos: nenhum e 3 (o vizinho de 4); a peneira com o aro 1,6× maior (mãos soltas) e no LIMITE ARO_MAO + 1e-9
  if (em('11') && _peneira180 && _palha180) { const pl = _palha180.palha, c = SPx(_peneira180.P), R = Rt(), b0 = pl.map(m => m.position.clone());
    if (T === 'palhaNaoVoa') _palha180 = { graos: _palha180.graos, palha: [] };
    if (T === 'palhaDuas') _palha180 = { graos: _palha180.graos, palha: pl.slice(0, 2) };
    if (T === 'palhaPertoLimite') { const f = s => { pl.forEach((m, i) => { m.position.copy(b0[i]).addScaledVector(R, -s); m.updateMatrixWorld(true); }); return -Math.max(-1, ...pl.map(m => (SPx(m.position)[0] - c[0]) / W)); }; const [, hi] = bis(f, -PALHA_LONGE + 1e-9, 0, 3); f(hi); }
    if (T === 'graosNenhum') _palha180 = { graos: [], palha: pl };
    if (T === 'graosTres') _palha180 = { graos: _palha180.graos.slice(0, 3), palha: pl };
    const aro = f => { PENEIRA180.scale.setScalar(s0 * f); PENEIRA180.updateMatrixWorld(true); const k = _peneira180.k, c2 = SPx(PENEIRA180.position), r = Math.abs(SPx(PENEIRA180.localToWorld(V3(0.23, 0, 0)))[0] - c2[0]);
      return Math.max(...[-1, 1].map(sd => { const h = SPx(maoW(k, sd)); return Math.abs(Math.hypot(h[0] - c2[0], h[1] - c2[1]) - r) / W; })); };
    const s0 = PENEIRA180.scale.x;
    if (T === 'peneiraSolta') aro(1.6);
    if (T === 'peneiraSoltaLimite') { const [, hi] = bis(aro, ARO_MAO + 1e-9, 1, 3); aro(hi); } }
}

// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
