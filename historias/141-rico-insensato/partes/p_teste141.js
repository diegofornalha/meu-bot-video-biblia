// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh): os herdados de 128/133 REMAPEADOS para os planos da 141 e os novos [141] no fim (no LIMITE: regra 140)
//   os planos da 141: JESUS na praça 01/02/04/05/06/07/18/19/20 (de perto: 04/06) · o HOMEM e o IRMÃO 02/03 · o RICO na parábola 08–15/17 (de perto: 09/13/15) · ninguém: 16.
//   Os testes de CORTE usam o 10 → 11 (30,75 s): o RICO dos dois lados, no mesmo lugar (RA)
//   (retirados por não haver cena: os objetos da 133 — pena, pergaminho, pão, bolsa, tigela, tábuas e rocha, lamparina, prateleira/nicho/escrivaninha —, o CONTRAPLANO E2
//   (nenhum plano declara _contra133), a luz atrás da pessoa de 128 (L1 luzMente: aqui a luz é a COLUNA da casa, com os casos próprios [141] L1) e o segura/A1/A2 (ninguém
//   segura nada nesta história))
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Pr = _pose.rico, Pj = _pose.jesus;
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('09')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cards.rico.m.position.addScaledVector(Rt, 1.1); cards.rico.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('09') && Pr) Object.assign(Pr.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('09') && Pr) Object.assign(Pr.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('15') && Pr) Object.assign(Pr.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('09') && Pr && Math.abs(t - 27.0) < 0.05) Pr.blink = true;
  if (T === 'fala' && em('12')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('09')) { const k = ease(t, 26.9, 27.2); hemi.intensity *= 1 + 8 * k; key.intensity *= 1 + 8 * k; skyMat.uniforms.top.value.multiplyScalar(1 + 0.8 * k); skyMat.uniforms.hor.value.multiplyScalar(1 + 0.8 * k); }   // (o céu dourado ocupa meio quadro: sobe junto)
  if (T === 'brilhoCorte' && em('10')) { hemi.intensity *= 0.05; key.intensity *= 0.05; skyMat.uniforms.top.value.multiplyScalar(0.05); skyMat.uniforms.hor.value.multiplyScalar(0.05); }
  if (T === 'cabecaFora' && em('09')) camAt([RS[0] + 2.2, 0.6, RS[1]], [RS[0] - 1, 0.45, RS[1]], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 09: o rico sozinho)
  if (T === 'fatia' && em('09')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.rico.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('d1', cards.rico.m.position.x - Rt.x * (hw + 0.05), cards.rico.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('09')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); P_teste('d1', RS[0] - Rt.x * 0.45, RS[1] - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('09')) { cards.rico.m.material.transparent = true; cards.rico.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('13') && t > 38.5) cards.rico.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 10b → 11 (o rico dos dois lados, no mesmo lugar RA): a câmera do 10 trocada pela do INÍCIO do 11 (CAM11_0) ———
  const AL11 = [RA[0] + 0.6, 1.3, RA[1]], CAM11_0 = () => cAng(AL11, -26, 7.7, 21);
  if (T === 'tingeCorte' && em('11')) cards.rico.m.material.color.set('#b09070');
  // [rev 4] no 10b o rico anda ~0,5 m acompanhando a parede: nos testes de CORTE ele volta ao lugar do 11 (RA) no fim do 10b, para o corte ter a MESMA pessoa no MESMO lugar
  if (T.startsWith('jumpCut') && em('10b')) { poe('rico', ...RA); }
  if (T === 'jumpCut' && em('10')) camAt(CAM11_0(), AL11, 36, false);
  // (as órbitas EM VOLTA DO RICO: ele fica no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(RA[0], 0.9, RA[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM11_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL11).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('10')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 11 deslizada 0,34 m de lado no 10 (a 7,7 m: deslocamento ~12%, entre 10 e 15%), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('10')) orbita(0, 1, 0.34);
  if (T === 'jumpCutAnguloLimite' && em('10')) orbita(14.9, 1, 0.34);
  if (T === 'exprCorte' && em('11') && Pr && t < 31.0) Pr.e = 'sad';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('10')) Pr.e = 'serenoSorri'; if (em('11') && t < 31.0) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && Pr) { if (em('10')) Pr.e = 'calmo'; if (em('11') && t < 31.0) Pr.e = 'serenoN'; }
  const solta = P => { Object.assign(P.arms, { ...SOLTO_O }); delete P.concha; };
  if (T === 'poseSalta' && Pr) { if (em('10') && t > 30.55) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('11') && t < 31.0) solta(Pr); }
  if (T === 'poseSalta61' && Pr) { if (em('10') && t > 30.55) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('11') && t < 31.0) { solta(Pr); Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('10') && t > 30.55) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('11') && t < 31.0) { solta(Pr); Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); } }
  // de 104: mão na barba, mão no meio, brilho longe
  if (T === 'maoBarba' && em('13') && Pr && t > 38.0) Object.assign(Pr.arms, ikRamo(-1, 292, 486, -1));
  if (T === 'maoBarbaAberto' && em('09') && Pr) Object.assign(Pr.arms, ikRamo(-1, 290, BARBA_V, -1), ikRamo(1, 310, BARBA_V, 1));   // perto do LIMITE (v 495)
  if (T === 'maoMeio' && em('15') && Pr) Object.assign(Pr.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('15')) { brilha('rico', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'rico') g.position.x += 1.2; }); }
  // de 108
  if (T === 'sentado' && em('13') && Pr) Pr.sd = 1;
  if (T === 'ajoelhadoFora' && em('09') && Pr) { Pr.aj = 0.6; Pr.solas = true; }
  if (T === 'luzFrente' && em('15')) { const R0 = rostoCartao('rico'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('09') && Pr) Pr.e = 'firme';
  if (T === 'figuraLuz' && em('09') && Pr) Pr.luz = true;
  if (T === 'letra' && em('01') && Pj) Pj.perg = true;
  if (T === 'arma' && em('09') && Pr) Pr.lanca = true;
  // ——— as ARESTAS de cenário (regras 109/120/174) atrás da cabeça do rico ———
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  // (a câmera do 09 olha para −x: o bloco alto da cena vai para trás da cabeça pelo eixo da CÂMERA — a aresta esquerda dele no meio do rosto, 1 m atrás do cartão, rente ao chão)
  if (T === 'arestaCenario' && em('09') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const c = cabeca('rico'), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); const E = naTela(c.qf[0], c.qf[1], c.d + 1.0); E.y = 1.5; poeBloco(o.m, E.addScaledVector(Rt, 1.0), 2.0, 3.0, 0.02); o.m.lookAt(cam.position.x, 1.5, cam.position.z); o.m.updateMatrixWorld(true); } }
  // [rev 1] arestaDentro / arestaMeioEscondida / arestaHorizontal no LIMITE MEDIDO: a mesma medida da AUDIT (regra 109: a distância (dn − 1)·min(r, ry) do ponto da aresta à
  //   elipse da cabeça, só nos pontos à vista, atrás do cartão, na parte de cima da cabeça), com a posição do bloco achada por BISSECÇÃO até ela ficar em 3,95–4,0% (< 4%)
  const arestaMed = (m, k) => { const fwA = cam.getWorldDirection(V3(0, 0, 0)), prof = P => P.clone().sub(cam.position).dot(fwA), pxq = q => [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H], T0 = topoCartao(k), F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qt = proj(T0.x, T0.y, T0.z), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z);
    const pf = pxq(qf), r = Math.abs(qe[0] - qf[0]) * W / 2, ry = Math.abs(pxq(qt)[1] - pf[1]), dCard = prof(F0), rc = new THREE.Raycaster();
    const oculto = P => { const d = P.clone().sub(cam.position), L = d.length(); rc.set(cam.position, d.normalize()); rc.near = 0; rc.far = Math.max(0, L - 0.05);
      return rc.intersectObjects(scene.children, true).some(h => { let p = h.object; if (!h.object.isMesh || h.object.material.transparent || h.object.material === inkMat || h.object.material.side === THREE.BackSide) return false;
        while (p) { if (!p.visible || Object.values(cards).some(c => c.m === p) || p === TEMP || p === ceu || p === CIL_H.G) return false; p = p.parent; } return true; }); };
    m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox, Vx = [0, 1, 2, 3, 4, 5, 6, 7].map(i => m.localToWorld(V3(i & 4 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 1 ? bb.max.z : bb.min.z)));
    let best = Infinity; for (const [ia, ib] of [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]) { const A = Vx[ia], B = Vx[ib], qa = proj(A.x, A.y, A.z), qb = proj(B.x, B.y, B.z);
      if (qa[2] < 1 && qb[2] < 1) { const pa = pxq(qa), pb = pxq(qb); if (Math.hypot(pb[0] - pa[0], pb[1] - pa[1]) < 0.03 * H) continue; }
      for (let i = 0; i <= 24; i++) { const P = A.clone().lerp(B, i / 24), q = proj(P.x, P.y, P.z); if (q[2] >= 1) continue; const pp = pxq(q); if (pp[0] < 0 || pp[0] > W || pp[1] < 0 || pp[1] > H || pp[1] > pf[1] + 0.3 * ry) continue;
        if (prof(P) <= dCard + 0.05 || oculto(P)) continue; best = Math.min(best, Math.max(0, Math.hypot((pp[0] - pf[0]) / r, (pp[1] - pf[1]) / ry) - 1) * Math.min(r, ry) / W); } }
    return best; };
  const noLimite = (poe, m) => { let lo = 0, hi = 0.2; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poe(md); if (arestaMed(m, 'rico') < 0.0398) lo = md; else hi = md; } poe(lo); window._arestaMed = arestaMed(m, 'rico'); };
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('09') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('rico');
      const poe = fr => { const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
        if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
          window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } };
      noLimite(poe, m); } }
  if (T === 'arestaHorizontal' && em('09') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('rico');
      noLimite(fr => { const E = naTela(c.qf[0], c.qt[1] + 2 * fr * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); }, m); } }

  // ═════════ [128] as regras de 128 que valem aqui (M1, D1, C2, T2, T1), cada uma com o caso no LIMITE ═════════
  // P (de 128, a regra da MÃO NO PEITO com a checagem LIGADA — revisão 1: "ligue _maoPeito para Jesus no 06"): no 06 o teste declara _maoPeito = jesus e põe a mão esquerda
  //   BAIXA no peito (v 540: 0,39 do cinto ao queixo < 2/3); o LIMITE: 1 unidade FORA da caixa do peito (u 234 < 235); e a palma VERTICAL no peito (regra 183)
  const peito = (u, v) => { _maoPeito = { k: 'jesus', desde: 18.1 }; Object.assign(Pj.arms, ikRamo(-1, u, v, -1)); };
  if (T === 'maoPeito' && em('06') && Pj) peito(300, 540);
  if (T === 'maoPeitoLimite' && em('06') && Pj) peito(234, 480);
  if (T === 'maoPeitoPalma' && em('06') && Pj) { peito(300, 480); Pj.palmas = 'e'; }
  // D1: a DÚVIDA do rico (09, "o que eu faço?") com o gesto da OFERTA; ele SORRINDO na dúvida; e o LIMITE: só neutro (ninguém lê dúvida)
  if (T === 'duvidaOferta' && em('09') && _duvida && t >= _duvida.desde && Pr) Object.assign(Pr.arms, { ...OFERTA });
  if (T === 'duvidaAlegre' && em('09') && _duvida && t >= _duvida.desde && Pr) Pr.e = 'alegre';
  if (T === 'duvidaNeutra' && em('09') && _duvida && t >= _duvida.desde) for (const k of _duvida.ks) if (_pose[k]) _pose[k].e = 'serenoN';
  // C2: o braço esquerdo do rico (15) em "<" e no LIMITE (o cotovelo 40 para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('15') && Pr) Object.assign(Pr.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('15') && Pr) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Pr.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do rico no 09 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('rico'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('rico', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('09')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('09')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }
  // T1 MÃOS DADAS: no 03, a mão direita do homem e a esquerda do irmão juntas entre eles à altura da cintura (_maos refeito com a pose nova, como pessoa() faz)
  if (T === 'maosDadas' && em('03') && _pose.homem && _pose.irmao) { const M = cards.homem.m.position.clone().lerp(cards.irmao.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.homem.m.scale.x;
    const [u1, v1] = noDesenho('homem', M, 0, 0), [u2, v2] = noDesenho('irmao', M, 0, 0); Object.assign(_pose.homem.arms, ikBaixo(1, u1, v1)); Object.assign(_pose.irmao.arms, ikBaixo(-1, u2, v2));
    for (const k of ['homem', 'irmao']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
}
function testeQuebra2(T, t, em) {
  const Pr = _pose.rico;
  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, K5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 15 (o rico parado), a partir do quadro 1335 (44,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('15') && Pr && Math.round(t * 30) >= 1335) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('rico', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Pr.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO; o LIMITE: inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('09') && Pr) Object.assign(Pr.arms, armW(0));
  if (T === 'bracosWLimite' && em('09') && Pr) Object.assign(Pr.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 15); o LIMITE: só 4 quadros (1335–1338)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Pr.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('15') && Pr && t < 45.0) punW();
  if (T === 'punhosWLimite' && em('15') && Pr) { const f = Math.round(t * 30); if (f >= 1335 && f <= 1338) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 17: no 14/15 a mão do rico SEGURA o pão, e a P3 dispensa quem segura): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('17') && Pr && t < 49.4) Object.assign(Pr.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('17') && Pr && t < 49.4) Object.assign(Pr.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 15): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('15') && Pr && t < 45.0) Pr.concha = 'e';
  if (T === 'darOmbrosLimite' && em('15') && Pr && t < 45.0) { Object.assign(Pr.arms, ikBaixo(-1, 130, 601)); Pr.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('15') && Pr && t < 45.0) { Object.assign(Pr.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Pr.concha = true; }
  // K5 (CENÁRIO FATIADO) nas peças da 141: a câmera deslizada de lado (bissecção na própria caixa) até a borda da peça passar 0,2% para FORA do quadro (o LIMITE):
  //   um SACO (12), a MESA (13), um FEIXE (08)
  const K5L = { sacoLimite: ['12', 'o saco 0'], mesaLimite: ['13', 'a mesa'], feixeLimite: ['08', 'o feixe 0'] };
  if (K5L[T] && em(K5L[T][0])) { const pc = PECAS_K5().find(([n]) => n === K5L[T][1]); if (pc) { const ms = pc[1], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone(), c0 = caixaTela(ms);
      const sd = (c0.x0 + c0.x1) / 2 > 0 ? -1 : 1, g = s => { cam.position.copy(P0).addScaledVector(Rt, sd * s); cam.lookAt(L0.clone().addScaledVector(Rt, sd * s)); cam.updateMatrixWorld(true); const c = caixaTela(ms); return sd < 0 ? c.x1 : -c.x0; };
      let lo = 0, hi = 4; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (g(md) >= 1.002) hi = md; else lo = md; } g(hi); } }

  // ═════════ [141] as regras próprias (auditoria141), cada uma com o caso no LIMITE ═════════
  // M1 MOSTRA: no 10 (depois de 30,35 s), o alvo trocado pelo celeiro do OUTRO lado; a palma fechada; o braço encolhido (a mão solta) e o LIMITE: a mão a 99 do ombro (< 100)
  if (em('10') && _mostra141 && Pr) {
    if (T === 'mostraLado') _mostra141.alvo = portaW(CEL_G);
    if (T === 'mostraSemPalma') delete Pr.concha;
    if (T === 'mostraEncolhido') Object.assign(Pr.arms, { armL: SOLTO_O.armL, bendL: SOLTO_O.bendL });
    if (T === 'mostraLimite') { const v = bracoPos(Pr.arms, -1).mao[1]; Object.assign(Pr.arms, ikBaixo(-1, OMBRO[-1] - 99, v)); } }
  // J1 a JANELA: escura declarada acesa (17, antes de apagar) e no LIMITE (lum 149 < 150); clara declarada apagada (17, depois de 50,0 s) e no LIMITE (lum 81 > 80)
  if (T === 'janelaEscura' && em('17') && _janela141 && _janela141.acesa) JANELA.material.color.set('#3a2a20');
  if (T === 'janelaEscuraLimite' && em('17') && _janela141 && _janela141.acesa) JANELA.material.color.setRGB(149 / 255, 149 / 255, 149 / 255);
  if (T === 'janelaClaraLimite' && em('17') && _janela141 && !_janela141.acesa) JANELA.material.color.setRGB(81 / 255, 81 / 255, 81 / 255);
  // J1 a JANELA TAPADA (17, antes de apagar): o rico de volta ao eixo da câmera (o lugar de antes da correção) e o LIMITE: deslizado de lado até a borda da caixa dele passar
  //   o meio da janela (bissecção na própria medida tapaJanela141: o menor deslocamento que ainda tapa)
  if ((T === 'janelaTapada' || T === 'janelaTapadaLimite') && em('17') && _janela141 && _janela141.acesa) { const m = cards.rico.m, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); const P0 = m.position.clone();
    const poe = s => { m.position.copy(P0).addScaledVector(Rt, s); m.updateMatrixWorld(true); return tapaJanela141(); };
    if (T === 'janelaTapada') poe(0.75); else { let lo = 0, hi = 0.75; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (poe(md)) hi = md; else lo = md; } poe(hi); } }
  // Q1 QUIETO (17, depois de 48,7 s): o rico falando; acenando; e a mão esquerda fora do repouso no LIMITE (30,5 > 30, bissecção na própria medida)
  if (em('17') && _quieto141 && Pr) {
    if (T === 'quietoFala') { _falam.push('rico'); Pr.e = 'falaN'; }
    if (T === 'quietoAceno') Pr.aceno = 4;
    if (T === 'quietoMaoLimite') { const [u0, v0] = bracoPos(SOLTO_O, -1).mao, d = dv => { const a = bracoPos({ ...SOLTO_O, ...ikBaixo(-1, u0, v0 - dv) }, -1).mao; return Math.hypot(a[0] - u0, a[1] - v0); };
      let lo = 0, hi = 100; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (d(md) >= 30.5) hi = md; else lo = md; } Object.assign(Pr.arms, ikBaixo(-1, u0, v0 - hi)); } }
  // C1 o CELEIRO SEM NINGUÉM (16): o rico posto diante da pilha
  if (T === 'celeiroGente' && em('16')) { const P = PORTA_SACOS(); P_teste('rico', P.x - 1.2, P.z + 1.5); }
  // T1 a MESA (13, revisão 1: "atrás da mesa, só o busto: lê vendedor"): o rico ATRÁS do meio da mesa; o LIMITE: deslizado de lado (pelo eixo da câmera) só até os pés
  //   entrarem 0,2% na caixa da mesa na tela (bissecção na própria medida); LONGE da mesa (1,5 m) e o LIMITE: a 1,01 m da ponta (> 1 m)
  if (em('13') && _mesa141) { const m = cards.rico.m, c = caixaTela([MESA_G]), pe = () => { m.updateMatrixWorld(true); const P = poseCartao('rico', 300, 960); return proj(P.x, P.y, P.z); };
    if (T === 'mesaAtras') { m.position.set(M41.x, m.position.y, M41.z - M41_D / 2 - 0.25); m.updateMatrixWorld(true); }
    if (T === 'mesaAtrasLimite' && c) { const P0 = m.position.clone(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize(); const poe = s2 => { m.position.copy(P0).addScaledVector(Rt, -s2); return pe(); };
      let lo = 0, hi = 2; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (poe(md)[0] < c.x1 - 0.004) hi = md; else lo = md; } poe(hi); }
    if (T === 'mesaLonge' || T === 'mesaLongeLimite') { m.position.x = M41.x + M41_W / 2 + (T === 'mesaLonge' ? 1.5 : 1.01); m.position.z = M41.z; m.updateMatrixWorld(true); } }
  testeQuebra141(T, t, em);
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;
// ═════════ [141 · revisão 1] os casos das regras novas (L2, NG, OI/P2, OB, G1, C2): cada um com o caso no LIMITE, quase sempre por BISSECÇÃO na própria medida da AUDIT ═════════
function testeQuebra141(T, t, em) {
  const Pr = _pose.rico, Pj = _pose.jesus, f = Math.round(t * 30), DG = Math.PI / 180;
  // ——— L2 a LUZ DE DEUS (15: o feixe já chegou desde 41,0 s): todas as peças da luz (o feixe, a poça, os brilhos do rico) deslizadas juntas de lado, ou estreitadas ———
  if (em('15') && _feixe && _feixe.kd >= 0.999 && _feixe141) {
    const luz = [..._feixe.ms, POCA_H, ...Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === 'rico' || g.userData.luzDe === 'rico'))].filter(m => m && m.visible);
    const base = luz.map(m => [m.position.clone(), m.scale.clone()]), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize();
    const desliza = s2 => { luz.forEach((m, i) => { m.position.copy(base[i][0]).addScaledVector(Rt, s2); m.updateMatrixWorld(true); }); return perfilFeixe141(); };
    const estreita = c => { _feixe.ms.forEach(m => { const i = luz.indexOf(m); m.scale.set(base[i][1].x * c, base[i][1].y, base[i][1].z); m.updateMatrixWorld(true); }); return perfilFeixe141(); };
    const bis = (g, ok, lo, hi) => { for (let i = 0; i < 22; i++) { const md = (lo + hi) / 2; if (ok(g(md))) hi = md; else lo = md; } g(hi); return hi; };
    const fora = p => p && Math.abs(p.xm - p.xc) > p.hw, perto = p => p && p.e.x10 !== null && p.d.x10 !== null && Math.min(p.e.x10 / W, (W - 1 - p.d.x10) / W) < FEIXE_BORDA;
    const dura = p => p && Math.min(p.e.rampa ?? 999, p.d.rampa ?? 999) < FEIXE_RAMPA;
    if (T === 'feixeFora') desliza(0.8);
    if (T === 'feixeForaLimite') window._feixeS = bis(desliza, fora, 0, 1.5);                 // o eixo 1 px além da meia-largura do cartão
    if (T === 'feixeBorda') desliza(-0.5);
    if (T === 'feixeBordaLimite') window._feixeS = bis(s2 => desliza(-s2), perto, 0, 0.5);      // a borda de 10% a pouco menos de 15% da borda do quadro
    if (T === 'feixeDura') estreita(0.08);   // o feixe estreitado a 8%: a rampa fica curta (borda dura; o LIMITE abaixo para em ~15%)
    if (T === 'feixeDuraLimite') window._feixeS = bis(c => estreita(1 - c), dura, 0, 0.98);    // estreitado até a rampa ficar em 39 px
    // a ARESTA do cenário no MEIO da rampa: um painel de teste com a quina vertical no ponto de 50% do lado esquerdo, 1 m atrás do rico; o LIMITE: o cinza do painel
    //   achado por bissecção até o salto do fundo ficar logo acima de 25
    if ((T === 'feixeAresta' || T === 'feixeArestaLimite')) { const p = perfilFeixe141(); if (p && p.e.x50 !== null) {
        if (!window._painel) { window._painel = new THREE.Mesh(box(3, 6, 0.02), new THREE.MeshBasicMaterial({ color: '#202020' })); window._painel.userData.teste = true; scene.add(window._painel); }
        const P = window._painel, F0 = rostoCartao('rico'), fw = cam.getWorldDirection(V3(0, 0, 0)), dd = F0.clone().sub(cam.position).dot(fw) + 1.0, qy = proj(F0.x, topoCartao('rico').y + 0.35, F0.z)[1];
        const dir = V3(p.e.x50 / W * 2 - 1, qy, 0.5).unproject(cam).sub(cam.position).normalize(), E = cam.position.clone().addScaledVector(dir, dd / dir.dot(fw));
        P.visible = true; P.quaternion.copy(cam.quaternion); P.position.copy(E).addScaledVector(V3(1, 0, 0).applyQuaternion(cam.quaternion), -1.5); P.updateMatrixWorld(true);
        if (T === 'feixeArestaLimite') { const g = k => { P.material.color.setScalar(k); const q = perfilFeixe141(); return q && q.e.aresta; };
          let lo = 0, hi = 1, l0 = g(1) < g(0) ? 1 : 0; for (let i = 0; i < 22; i++) { const md = (lo + hi) / 2, k = l0 ? 1 - md : md; if (g(k) >= FEIXE_ARESTA) hi = md; else lo = md; } window._feixeS = g(l0 ? 1 - hi : hi); } } }
    if (T === 'feixeNaoOlha' && Pr) { Pr.cima = 0; Pr.ergue = 0; }
    if (T === 'feixeNaoOlhaLimite' && Pr) Pr.cima = 0.49; }
  // ——— NG o "não" de Jesus (06, 20,15–21,30) ———
  if (em('06') && _nao141 && Pj && t >= _nao141.a && t <= _nao141.b) {
    if (T === 'naoSemCabeca') Pj.nega = 0;
    if (T === 'naoSemCabecaLimite') Pj.nega = clamp(Pj.nega || 0, -7.99, 7.99);                     // a amplitude 7,99 (< 8)
    if (T === 'naoUmLado') Pj.nega = Math.abs(Pj.nega || 0) * (t < 20.6 ? 1 : 0);                  // vai para um lado só: nenhuma troca
    if (T === 'naoMaoErguida') Object.assign(Pj.arms, ikRamo(1, 430, 470, 1));
    if (T === 'naoMaoErguidaLimite') Object.assign(Pj.arms, ikRamo(1, 421.5, 559.5, 1)); }         // o punho a 0,5 acima de v 560
  // ——— OI / P2 a PALMA DE PÉ (06, Jesus) ———
  if (em('06') && Pj) {
    if (T === 'palmaPeito') { Object.assign(Pj.arms, ikRamo(1, 330, 520, 1)); Pj.palmas = 'd'; }
    if (T === 'palmaPeitoLimite') { Object.assign(Pj.arms, ikRamo(1, 330, 520, 1)); Pj.palmas = 'd'; Pj.palmasK = 0.51; }   // palmasK 0,51 (> 0,5)
    if (T === 'palmaOi') { Object.assign(Pj.arms, ikRamo(1, 460, 470, 1)); Pj.palmas = 'd'; }
    if (T === 'palmaOiLimite') { Object.assign(Pj.arms, ikRamo(1, OMBRO[1] + 30.1, 540, 1)); Pj.palmas = 'd'; } }                // 30,1 para fora do ombro (> 30)
  // ——— OB a OBRA do celeiro grande ———
  if (T === 'obraAntes' && (em('08') || em('09') || em('10'))) { CEL_G.visible = true; CEL_G.children.forEach(m => m.visible = true); if (em('10')) CEL_G.position.set(CEL_P.userData.x + 1.5, 0, CEL_P.userData.z - 3); CEL_G.updateMatrixWorld(true); }   // [rev 2] no 10 a câmera girou: o grande vai para trás do pequeno, NO quadro (só no teste)
  if (em('11')) { const o = obraK(t);
    if (T === 'obraSalta') celeiroObra(CEL_G, f < 927 ? 0 : Math.max(o.h, 0.4), o.tel);                // de 0 a 0,40 num quadro
    if (T === 'obraSaltaLimite') celeiroObra(CEL_G, f < 927 ? 0 : Math.max(o.h, 0.251), o.tel);        // de 0 a 0,251 num quadro (> 0,25)
    if (T === 'obraVolta') celeiroObra(CEL_G, f >= 960 ? Math.min(o.h, 0.5) : o.h, o.tel); }          // as paredes descem de novo
  if (T === 'obraDesfeitaLimite' && em('12') && t > 34.0) celeiroObra(CEL_G, 0.999, 1);               // [rev 3] o celeiro pronto volta 0,001
  // ——— DE o celeiro pequeno DERRUBADO (10) [rev 2/3], no LIMITE ———
  if (em('10')) { const d = derrK(t);
    if (T === 'derrubaFica' && t > DERR_FIM) celeiroTomba(0);                                              // o celeiro continua de pé
    if (T === 'derrubaFicaLimite' && t > DERR_FIM) celeiroTomba(0.999);                                    // falta 0,001 para deitar
    if (T === 'derrubaSalta') celeiroTomba(f < 900 ? d.k : f === 900 ? derrK(t - 1 / 30).k + 0.4 : Math.max(d.k, derrK(t - 2 / 30).k + 0.4));        // tomba +0,40 num quadro (sobre o quadro anterior)
    if (T === 'derrubaSaltaLimite') celeiroTomba(f < 900 ? d.k : f === 900 ? derrK(t - 1 / 30).k + 0.251 : Math.max(d.k, derrK(t - 2 / 30).k + 0.251));   // +0,251 num quadro (> 0,25)
    if (T === 'derrubaVolta') celeiroTomba(f === 905 ? derrK(t - 1 / 30).k - 0.001 : d.k);                    // volta a se erguer 0,001 sobre o quadro anterior
    if ((T === 'derrubaFora' || T === 'derrubaForaLimite') && t >= DERR_T[0][0] && t <= DERR_FIM) { const R0 = CEL_P.position.clone(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize();
      const poe = s2 => { CEL_P.position.copy(R0).addScaledVector(Rt, -s2); CEL_P.updateMatrixWorld(true); return caixaTela([CEL_P]); };
      if (T === 'derrubaFora') poe(1.5);
      else { let lo = 0, hi = 3; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2, c = poe(md); if (c.x0 < -0.9) hi = md; else lo = md; } poe(hi); } }   // o canto esquerdo logo além de −0,9
    if ((T === 'derrubaPequeno' || T === 'derrubaPequenoLimite') && t >= DERR_VERBO[0] && t <= DERR_VERBO[1]) { const S0 = CEL_P.scale.clone(), P0 = CEL_P.position.clone(), alt = s2 => { CEL_P.scale.copy(S0).multiplyScalar(s2); CEL_P.position.copy(P0); CEL_P.updateMatrixWorld(true); const c = caixaTela([CEL_P]); return (Math.min(c.y1, 1) - Math.max(c.y0, -1)) / 2; };
      if (T === 'derrubaPequeno') alt(0.3);
      else { let lo = 0.05, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (alt(md) < 0.1499) lo = md; else hi = md; } alt(lo); } }   // a altura em 14,99% (< 15%)
    if ((T === 'empurraLonge' || T === 'empurraLongeLimite') && _empurra141 && Pr) { const H0 = poseCartao('rico', ...bracoPos(Pr.arms, -1).mao), a0 = proj(H0.x, H0.y, H0.z);
      if (T === 'empurraLonge') _empurra141.maos[0][1] = _empurra141.maos[0][1].clone().add(V3(0, 0.3, 0));
      else { const U = V3(0, 1, 0), dist = s2 => { const P = H0.clone().addScaledVector(U, s2), b = proj(P.x, P.y, P.z); return Math.hypot(a0[0] - b[0], (a0[1] - b[1]) * H / W) / 2; };
        let lo = 0, hi = 0.5; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (dist(md) > 0.0301) hi = md; else lo = md; } _empurra141.maos[0][1] = H0.clone().addScaledVector(U, hi); } } }   // o alvo a 3,01% da mão
  // [rev 4] NA o celeiro SOLTO NO AR no tombo (10b), CO o COLHER (08) e a regra 29 do motor (_transf: o celeiro se move ≥ 15% da altura), no LIMITE
  if (em('10b') && t >= DERR_T[0][0] && t <= DERR_FIM && (T === 'derrubaNoAr' || T === 'derrubaNoArLimite')) { const y0 = new THREE.Box3().setFromObject(CEL_P, true).min.y;
    CEL_P.position.y += (T === 'derrubaNoAr' ? 0.15 : 0.021 - y0); CEL_P.updateMatrixWorld(true); }                       // a base 0,021 m acima do chão (> 0,020)
  if (em('10b') && _transf && _transf.fim && (T === 'transfParado' || T === 'transfParadoLimite')) { const P0 = _transf.P0, P1 = _transf.P.clone(), d = P => { const a = proj(P0.x, P0.y, P0.z), b = proj(P.x, P.y, P.z); return Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2; };
    if (T === 'transfParado') _transf.P = P0.clone();
    else { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (d(P0.clone().lerp(P1, md)) < 0.1499) lo = md; else hi = md; } _transf.P = P0.clone().lerp(P1, lo); } }   // movido 14,99% (< 15%: a mensagem do motor arredonda para "15%")
  if (em('08') && Pr && (T === 'colheRaso' || T === 'colheRasoLimite') && Math.abs(t - COL_T[1]) <= 0.034) Pr.lean = T === 'colheRaso' ? 3 : 9.94;   // o corpo a 9,94° na pega (< 10°)
  if (em('08') && t >= COL_T[2] && FEIXE_C.visible && (T === 'colheBaixo' || T === 'colheBaixoLimite')) { const y0 = new THREE.Box3().setFromObject(FEIXE_C, true).min.y;
    FEIXE_C.position.y += (T === 'colheBaixo' ? 0.05 : 0.1994) - y0; FEIXE_C.updateMatrixWorld(true); }                  // o pé do feixe a 0,1994 m do chão (< 0,200)
  if (T === 'derrubaDepois' && em('13')) { celeiroTomba(0); CEL_P.visible = true; }                                               // o celeiro derrubado volta num plano seguinte
  // ——— G1 o GIRO de Jesus para o povo (05) ———
  if (em('05') && _giroD141 && _giro141.jesus) { const sg = Math.sign(_giro141.jesus);
    if (T === 'giroPouco' && t >= _giroD141.a) _giro141.jesus = sg * 8 * DG * clamp((t - _giroD141.a) / 0.5);
    if (T === 'giroPoucoLimite' && t >= _giroD141.a) _giro141.jesus = sg * 14.9 * DG * clamp((t - _giroD141.a) / 0.55);   // 14,9° (< 15°), sem saltar
    if (T === 'giroSalta' && f === 510) _giro141.jesus += sg * 10 * DG;
    if (T === 'giroSaltaLimite' && f === 510) _giro141.jesus += sg * 4.1 * DG; }                       // 4,1° num quadro, com o giro parado (> 4°)
  // ——— C2 COME (13) ———
  if (em('13') && _come141 && Pr) {
    if (T === 'comeSemPao') Pr.segura = false;
    if (Math.abs(t - _come141.palavra) < 0.08) {
      if (T === 'comeLonge') Object.assign(Pr.arms, { ...BOCA_ESPERA });
      if (T === 'comeLongeLimite') { const bv = BOCA_UV[1] + 58 * Math.min(1, Pr.queixo || 0) - 26 * (Pr.ergue || 0); Object.assign(Pr.arms, ikRamo(-1, BOCA_UV[0], bv + 22 + 25.1, -1)); }   // o pão a 25,1 da boca
      if (T === 'comeAtras') delete Pr.frente; } }
}
