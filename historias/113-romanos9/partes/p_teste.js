let _brancoT = null, _cinzaT = null;
const GLO_FRACA = 0.33;   // [revisão 7] remedido com os feixes que abrem pela largura e a luz do alto que desce: 0,33 → o topo clareia 39,x (falha, 36,60 s); 0,335 já passa
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Pp = _pose.paulo, Jp = _pose.jesus, A1 = _pose.a1, Hm = _pose.homem;
  // (gerais, herdados de 110/107/105/101/099/095, com o estado forçado num plano DESTA história: a regra continua viva)
  if (T === 'cortado' && em('05')) { cards.paulo.m.position.x -= 1.0; cards.paulo.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('05') && Pp) Object.assign(Pp.arms, ikRamo(-1, 330, 640, -1), ikRamo(1, 270, 640, 1));
  if (T === 'quadril' && em('18') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('05') && Pp && t > 10.1) { Object.assign(Pp.arms, ikRamo(1, 430, 600, 1)); if (Math.round(t * 30) % 2) Object.assign(Pp.arms, ikRamo(1, 430, 600, -1)); }
  if (T === 'piscaChave' && em('05') && Pp && Math.abs(t - 10.6) < 0.05) Pp.blink = true;
  if (T === 'fala' && em('05')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('22')) { hemi.intensity *= 1 + 4 * ease(t, 57.0, 57.3); key.intensity *= 1 + 4 * ease(t, 57.0, 57.3); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('04')) camAt([RX, 0.6, 2.2], [RX, 0.3, -1], 40, false);
  if (T === 'palmaVertical' && em('05') && Pp) Pp.palmas = 'e';
  if (T === 'fatia' && em('04') && cards.d4.m.visible) { _foco = _foco.filter(k => k !== 'd4'); _grupo = null; cards.d4.m.position.x += 0.9; cards.d4.m.updateMatrixWorld(); }
  if (T === 'maosDadas' && em('04')) { const a = _maos.homem, b = _maos.a3; if (a && b) { a[1].y = Math.max(a[1].y, 0.9); b[0] = V3(a[1].x + 0.03, a[1].y, a[1].z); } }
  if (T === 'maoCabeca' && em('04') && Hm) { const P = cards.a3.m.position; mv('homem', P.x - 0.7, P.z); Object.assign(Hm.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('18') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('04')) cards.a3.m.visible = false;
  if (T === 'ceuFaixa' && em('04')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('05') && Pp) { Object.assign(Pp.arms, ikRamo(1, 340, 470, 1)); Pp.palmas = 'd'; Pp.palmasK = 1; }
  if (T === 'altZero' && em('05')) _alt = 0;
  if (T === 'figRosto' && em('04') && cards.a3.m.visible) { _foco = _foco.filter(k => k !== 'a3'); _grupo = null; const P = cards.homem.m.position; mv('a3', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('03') && t < 4.8) closeAt([PQ[0] + 0.05, PQ[1]], t, 13, 5.4, 1.0, 34);   // a câmera do FIM do 02
  if (T === 'maoCai' && em('18') && Jp && t > 47.3) Object.assign(Jp.arms, ikRamo(-1, 160, 470, -1));   // a mão ERGUIDA no fim do 18 (no 19 ela está caída)
  if (T === 'partidaCurta' && em('08')) { const x = lerp(PS0, PS0 - 0.3, sm(clamp((t - 25.15) / 1.4))); mv('paulo', x, PQ[1]); _partida = { paulo: proj(x, 1.0, PQ[1])[0] }; }
  if (T === 'jumpCut78' && em('03') && t < 4.8) closeAt([PQ[0] + 0.03, PQ[1]], t, 14, 5.15, 1.05, 34);   // quase a câmera do 02 (mesmo ângulo, tamanho e deslocamento < 15%)
  if (T === 'poseSalta' && em('08') && Pp && t < 22.6) { Object.assign(Pp.arms, ikRamo(-1, 250, 560, -1), ikRamo(1, 350, 560, 1)); }
  if (T === 'surge' && em('04') && t < 6.4 && cards.a3.m.visible) cards.a3.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('paulo'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'rostoFig' && em('04') && cards.a3.m.visible) { const F = frente(rostoCartao('a3'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('04') && cards.a3.m.visible) cards.a3.m.material.opacity = 0.5;
  if (T === 'tinge' && em('22') && cards.paulo.m.visible) cards.paulo.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 57.0, 57.7)));
  if (T === 'tingeCorte' && em('02') && cards.paulo.m.visible) cards.paulo.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('05') && Pp) Object.assign(Pp.arms, ikRamo(1, 440, 360, ramoDe(Pp.arms, 1)));
  if (T === 'cabeca12' && em('04') && cards.a3.m.visible) { const P = cards.homem.m.position; mv('a3', P.x + 0.3, P.z - 0.05); }
  if (T === 'rostoTodos' && em('04') && cards.a3.m.visible) { const P = cards.homem.m.position; mv('a3', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('13') && _pose.am2) { _pose.am2.look = 0; _pose.am2.cabeca = 0; }
  if (T === 'sentado' && em('04') && Hm) Hm.sd = 1;
  if (T === 'figuraLuz' && em('05') && Pp) Pp.luz = true;
  if (T === 'letra' && em('05') && Pp) Pp.decreto = true;
  if (T === 'maoMeio' && em('18') && Jp && t > 46.3) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'luzAntes' && em('03')) contraluz('paulo', 1);   // [revisão 4] o 07 agora é plano da luz: o caso vai para o 03
  if (T === 'peitoBaixo' && em('18') && Jp && t > 46.2) { _maoPeito = { k: 'jesus', desde: 45.9 }; Object.assign(Jp.arms, ikRamo(-1, 262, 560, -1)); }
  if (T === 'gola' && em('18') && Jp && t > 46.2) { _maoPeito = { k: 'jesus', desde: 45.9 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  if (T === 'barbaPerto' && em('05') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'cabeloMao' && em('09') && A1) { Object.assign(A1.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); A1.concha = true; }
  if (T === 'maoEncosta' && em('04') && Hm) { const P = cards.a3.m.position; mv('homem', P.x - 0.62, P.z); Object.assign(Hm.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'bordaV10' && em('04') && cards.a3.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.a3.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('a3', P.x - 0.05, cards.a3.m.position.z); }
  if (T === 'sentadoFrente' && em('22') && Pp) Pp.sd = 1;
  if (T === 'jesusBravo' && em('19') && Jp) Jp.e = 'angry';
  if (T === 'arcoCabeca' && em('04')) { scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += RX - GX_H; m.userData.arcoMov = true; } }); ARCOS_H[0][0] = RX; }   // o PORTÃO da muralha atrás das cabeças do povo
  if (T === 'estrelaCabeca' && em('15')) { const T0 = topoCartao('velho'), q = proj(T0.x, T0.y + 0.03, T0.z); ESTRELAS.forEach(m => m.visible = false); estrelasEm(t, 30, 0, [[q[0], q[1]]], 1); }
  // [113] os casos novos
  if (T === 'arcoIrisCabeca' && em('13') && ARCO.visible) { ARCO.scale.setScalar(0.1); ARCO.position.set(cards.d5.m.position.x, 1.95 - ARCO_R * 0.1, cards.d5.m.position.z - 1.5); ARCO.updateMatrixWorld(true); }   // o arco perto, a faixa passando pela cabeça
  if (T === 'arcoForaPlano' && em('14')) arcoIris(1);
  if (T === 'arcoSalta' && em('13') && ARCO.visible) { ARCO.scale.setScalar(Math.round(t * 30) % 2 ? 1 : 0.5); ARCO.updateMatrixWorld(true); }
  if (T === 'arcoTransl' && em('13') && ARCO.visible) ARCO.children.forEach(m => { m.material.transparent = true; m.material.opacity = 0.5; });
  if (T === 'arcoAusente' && em('13') && t > 36.7) ARCO.visible = false;
  if (T === 'arcoCortado' && em('13') && ARCO.visible) { ARCO.position.x += 9; ARCO.updateMatrixWorld(true); }
  if (T === 'arcoSolto' && em('13') && ARCO.visible) { ARCO.position.y += 7; ARCO.scale.setScalar(ARCO.scale.x * 0.8); ARCO.updateMatrixWorld(true); }
  if (T === 'separaNaLuz' && em('08') && t > 26.6) mv('paulo', LUZ_S.x - 0.3, PQ[1]);
  if (T === 'separaForaAntes' && em('08') && t < 25.1) mv('paulo', PQ[0] - 0.95, PQ[1]);
  if (T === 'separaLuzSome' && em('08') && t > 26.6) luzSobre(CIL_A, POCA_A, 0);
  if (T === 'separaLuzAnda' && em('08') && t > 26.6) { CIL_A.G.position.x = cards.paulo.m.position.x + 0.2; }
  if (T === 'separaSorri' && em('08') && Pp && t > 26.6) Pp.e = 'alegre';
  if (T === 'penaAr' && em('01') && _pena === 'mao') { const rx = V3(1, 0, 0).applyQuaternion(cam.quaternion), dm = () => dTela(maoW('paulo', 1), PENA.localToWorld(V3(0, 0.06, 0)));   // [revisão 3] a ponta a 4,2% da mão (limiar 4%)
    for (let i = 0; i < 4; i++) { const P = PENA.getWorldPosition(V3(0, 0, 0)), wM = 2 * cam.position.distanceTo(P) * Math.tan(cam.fov * Math.PI / 360) * W / H; PENA.position.addScaledVector(rx, (0.042 - dm()) * wM); PENA.updateMatrixWorld(true); } }
  if (T === 'penaSolta' && em('07')) { PENA.position.x += 0.032; PENA.updateMatrixWorld(true); }   // [revisão 3] 3,2 cm de lado (limiar 3 cm)
  if (T === 'penaSoltaY' && em('07')) { PENA.position.y += 0.022; PENA.updateMatrixWorld(true); }   // 2,2 cm acima (limiar 2 cm)
  if (T === 'gloriaDisco' && em('13') && t > 36.1) { const d = V3(0, 0.6, 0.5).unproject(cam).sub(cam.position).normalize(), P = cam.position.clone().addScaledVector(d, 40); glowT('p', P.x, P.y, P.z, 46, 0.4, 15); }
  if (T === 'gloriaFraca' && em('13') && _gloria) [...RAIOS, GLORIA_M].forEach(m => { m.material.opacity *= GLO_FRACA; });   // [revisão 4] os feixes E a luz do alto   // [revisão 3] os feixes no fator que leva o contraste a logo abaixo de 40
  if (T === 'tristeSorri' && em('07') && Pp && t > 19.2) Pp.e = 'alegre';
  if (T === 'luzFora' && em('10')) contraluz('paulo', 1);
  if (T === 'estrelaGrande' && em('15')) ESTR113.forEach(m => { if (m.visible) { m.scale.multiplyScalar(4); m.updateMatrixWorld(true); } });
  if (T === 'ceuClaroEstrelas' && em('15')) skyMat.uniforms.top.value.setRGB(100 / 255, 113 / 255, 136 / 255);   // [revisão 3] luminância 111,7 (limiar 110)
  if (T === 'faixaMuro' && em('04') && cards.a3.m.visible && _juntasMuro.length) {   // a textura de BLOCOS volta (p_pos) e uma junta cai sobre a3
    const T0 = topoCartao('a3'), dir = T0.clone().sub(cam.position), Xh = cam.position.x + dir.x * (MURO_FRENTE - cam.position.z) / dir.z, passo = MURO_L / 3 / 8;
    const j = _juntasMuro.reduce((a, x) => Math.abs(x - Xh) < Math.abs(a - Xh) ? x : a), dx = Xh - j;
    if (Math.abs(dx) > 1e-6) { MURO_M.forEach(m => { m.material.map.offset.x -= dx / (MURO_L / 3); }); for (let i = 0; i < _juntasMuro.length; i++) _juntasMuro[i] += dx; } }
  if (T === 'ameiaCabeca' && em('14')) {   // a CÂMERA desce até o raio câmera → topo da cabeça de a1 bater na muralha na altura das AMEIAS (meio da faixa 4,2–4,75 m)
    const T0 = topoCartao('a1'), c = cam.position, kz = (MURO_FRENTE - c.z) / (T0.z - c.z), yA = (MURO_TOPO + AMEIA_TOPO) / 2;
    if (kz > 1) { cam.position.y = (yA - T0.y * kz) / (1 - kz); cam.updateMatrixWorld(true); } }
  if (T === 'oraCinto' && em('14') && A1 && t > 38.8) Object.assign(A1.arms, ikRamo(-1, 262, 640, 1), ikRamo(1, 338, 640, -1));
  if (T === 'leiPequena' && em('14') && visivel(TABUAS)) { const hT = () => { const b = new THREE.Box3().setFromObject(TABUAS), f = y => { const q = proj((b.min.x + b.max.x) / 2, y, (b.min.z + b.max.z) / 2); return (1 - q[1]) / 2 * H; }; return Math.abs(f(b.min.y) - f(b.max.y)) / H; };
    TABUAS.scale.multiplyScalar(0.098 / hT()); TABUAS.updateMatrixWorld(true); }   // [revisão 3] 9,8% da altura (limiar 10%)
  // ——— [revisão 2] ———
  if (T === 'abracoCabecas' && em('12')) { ESC.servo = 1; abraco('anc2', 'servo', ADO.servo[0], ADO.servo[1], 1, 1, { e: 'alegre' }, { e: 'alegre' }, ambiente(AMB.cafar)); }   // o abraço SEM isenção: as cabeças sobrepostas acusam
  if (T === 'bracoSome' && em('05') && Pp && t > 10.3) Pp.semBraco = 'd';
  if (T === 'maoMesa' && em('05') && Pp) Object.assign(Pp.arms, maoNoB('paulo', 1, V3(ESCR.x - 0.1, ESCR_H - 0.3, PQ[1])));
  if (T === 'maoSalta' && em('05') && Pp && Math.round(t * 30) === 300) { const [u, v] = bracoPos(Pp.arms, 1).mao, sp = (uu) => { const P = poseCartao('paulo', uu, v), q = proj(P.x, P.y, P.z); return (q[0] + 1) / 2 * W; }, pxU = Math.abs(sp(u + 10) - sp(u)) / 10;
    Object.assign(Pp.arms, ikRamo(1, u - 0.052 * W / pxU, v, ramoDe(Pp.arms, 1))); }   // [revisão 3] um quadro com a mão 5,2% da largura para o lado (limiar 5%)
  if (T === 'gloriaEstoura' && em('13') && _gloria) {   // [revisão 3] uma faixa BRANCA de 12 px × as 80 linhas de cima (as bordas suavizadas: ~10–11 colunas inteiras ≈ 1,0–1,1%; limiar 1%)
    if (!_brancoT) { _brancoT = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, depthTest: false, toneMapped: false, transparent: true, opacity: 1 })); _brancoT.renderOrder = 999; scene.add(_brancoT); }   // [revisão 4] a faixa na lista transparente (renderOrder 999: por cima dos feixes, que agora são de mistura normal)
    const dd = 1, mpx = 2 * dd * Math.tan(cam.fov * Math.PI / 360) / H, P = V3(0, 1 - 2 * 50 / H, 0.5).unproject(cam).sub(cam.position).normalize(), D = cam.getWorldDirection(V3(0, 0, 0));
    _brancoT.visible = true; _brancoT.position.copy(cam.position).addScaledVector(P, dd / P.dot(D)); _brancoT.quaternion.copy(cam.quaternion); _brancoT.scale.set(12 * mpx, 100 * mpx, 1); _brancoT.updateMatrixWorld(true); }
  // [revisão 7] a EMENDA NEUTRA (R15b): uma faixa CINZA (148,147,143, a cor da emenda da r6) por cima de tudo, no alto do 13, alinhada aos pixels (bordas sem mistura).
  //   emendaNeutra: 40% da largura × 8 px a 23% da altura (o defeito da r6); emenda22: 22 px de largura (2,04% > 2%: PRECISA falhar); emenda21: 21 px (1,94%: não pode falhar)
  if ((T === 'emendaNeutra' || T === 'emenda22' || T === 'emenda21') && em('13') && _gloria) {
    if (!_cinzaT) { _cinzaT = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(148 / 255, 147 / 255, 143 / 255, THREE.SRGBColorSpace), fog: false, depthTest: false, toneMapped: false, transparent: true, opacity: 1 })); _cinzaT.renderOrder = 999; scene.add(_cinzaT); }
    const wpx = T === 'emendaNeutra' ? 432 : T === 'emenda22' ? 22 : 21, cx = T === 'emendaNeutra' ? 540 : 950 + (wpx % 2) / 2, cy = 444, dd = 1, mpx = 2 * dd * Math.tan(cam.fov * Math.PI / 360) / H;
    const P = V3(2 * cx / W - 1, 1 - 2 * cy / H, 0.5).unproject(cam).sub(cam.position).normalize(), D = cam.getWorldDirection(V3(0, 0, 0));
    _cinzaT.visible = true; _cinzaT.position.copy(cam.position).addScaledVector(P, dd / P.dot(D)); _cinzaT.quaternion.copy(cam.quaternion); _cinzaT.scale.set(wpx * mpx, 8 * mpx, 1); _cinzaT.updateMatrixWorld(true); }
  if (T === 'pupilaAlta' && em('15') && _pose.velho) _pose.velho.cima = 0.31;   // [revisão 3] limiar 0,3
  if ((T === 'maoTabuas' || T === 'maoTabuasE') && em('14') && visivel(TABUAS) && _lei) {   // [revisão 3] as tábuas deslizam de lado até a mão (direita / esquerda) ficar a 2,6% delas (limiar 2,5%)
    const sd = T === 'maoTabuas' ? 1 : -1, rx = V3(1, 0, 0).applyQuaternion(cam.quaternion), SPx = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; };
    const dm = () => { const bb = new THREE.Box3().setFromObject(TABUAS), pts = []; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) pts.push(SPx(V3(x, y, z)));
      const x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1])), m = SPx(poseCartao(_lei.k, ...bracoPos(_pose[_lei.k].arms, sd).mao));
      return { d: Math.hypot(Math.max(x0 - m[0], 0, m[0] - x1), Math.max(y0 - m[1], 0, m[1] - y1)) / W, x0, x1, m }; };
    for (let i = 0; i < 6; i++) { const r = dm(), wM = 2 * cam.position.distanceTo(TABUAS.position) * Math.tan(cam.fov * Math.PI / 360) * W / H, alvo = sd > 0 ? r.m[0] - 0.026 * W : r.m[0] + 0.026 * W, borda = sd > 0 ? r.x1 : r.x0;
      TABUAS.position.addScaledVector(rx, (alvo - borda) / W * wM); TABUAS.updateMatrixWorld(true); } }
  // ——— [revisão 3] os casos das regras novas ———
  if (T === 'penaSome' && em('05') && Math.round(t * 30) === 280) PENA.visible = false;   // UM quadro sem a pena (o teletransporte, no limite)
  if (T === 'tinteiroOculto' && em('05') && t > 9.5 && TINT_M) { const x0 = TINT_M.position.x;   // o pote anda para trás da prancha até a boca ficar logo abaixo de 50% à vista (limite)
    for (let dx = 0; dx < 0.5; dx += 0.004) { TINT_M.position.x = TINT.x + dx; TINT_M.updateMatrixWorld(true); if (tinteiroVisto() < 0.5) break; } }
  if (T === 'antebracoCoberto' && em('05') && Pp && t > 10.0) { const Pc = uvVis('paulo', PRANCHA.localToWorld(V3(-0.21, 0.035, 0.17))); let ok = false;   // a mão desce atrás da borda alta da prancha até o antebraço ficar logo abaixo de 50% à vista (o espinho da r3)
    for (let du = 20; du <= 160 && !ok; du += 10) for (let v = Pc[1] - 30; v < Pc[1] + 80; v += 1) { Object.assign(Pp.arms, ikBaixo(1, Pc[0] + du, v)); if (antebracoVisto('paulo', 1) < 0.5) { ok = true; break; } } }
  if (T === 'luzVazia' && em('06') && CIL_A.G.visible && t > 15.4) { const m = cards.paulo.m, a = yawDe(m), y = m.position.y + 0.9, rx = V3(1, 0, 0).applyQuaternion(cam.quaternion); rx.y = 0; rx.normalize();   // o eixo a 1,03 meia-largura (limiar 1)
    for (let i = 0; i < 6; i++) { const cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * Math.cos(a), y, m.position.z - 0.45 * m.scale.x * Math.sin(a))[0] - cx), lx = proj(CIL_A.G.position.x, y, CIL_A.G.position.z)[0];
      const dC = cam.position.distanceTo(V3(CIL_A.G.position.x, y, CIL_A.G.position.z)), wM = 2 * dC * Math.tan(cam.fov * Math.PI / 360) * W / H; CIL_A.G.position.addScaledVector(rx, (cx + 1.03 * hw - lx) / 2 * wM); } }
  if ((T === 'ceu13' && em('13')) || (T === 'ceu21' && em('21'))) skyMat.uniforms.top.value.g += 2.2 / 255;   // [revisão 4] o céu do lugar com 2,2/255 a mais num canal (limiar Δ 2: no limite)
  if (T === 'penaLonge' && em('01') && _pena === 'mao') { const ry = V3(0, 1, 0).applyQuaternion(cam.quaternion); let n = 0; while (penaFolhaD() <= 0.025 && n++ < 400) { PENA.position.addScaledVector(ry, 0.001); PENA.updateMatrixWorld(true); } }   // a pena sobe até a ponta ficar logo além de 2,5% da folha (limite)
  if (T === 'tabuasPedestal' && em('14') && visivel(TABUAS)) { const b = new THREE.Box3().setFromObject(TABUAS), C = V3((b.min.x + b.max.x) / 2, b.min.y, (b.min.z + b.max.z) / 2);   // a pedra da r2/r3 sob as tábuas
    PEDRA_T.visible = true; PEDRA_T.position.set(C.x, C.y / 2, C.z - 0.05); PEDRA_T.scale.set(0.62, C.y, 0.34); PEDRA_T.rotation.y = yawDe(TABUAS); PEDRA_T.updateMatrixWorld(true); }
}
