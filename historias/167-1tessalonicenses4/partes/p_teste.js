let LUZ_F = [0.74, 0.75];   // [167 · revisão r1] K7: recalibrado no 18 só com o contraluz (luzCal74 acusa < 40; luzCal75 não acusa em 45,7–46,1); ver partes/testes.sh
let _brancoT = null, _cinzaT = null;
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, cards[k].m.position.y, z); cards[k].m.updateMatrixWorld(); };
  // [167] os planos de referência: Paulo de perto = 10 (25,54–28,44, pena no tinteiro); Jesus = 07 (17,90–19,74, mãos abertas depois de 19,3);
  //   o grupo da rua = 03 (anc2, servo, d1); a filha do avô = 05/09/20; a luz = 18; o corte do mesmo personagem = 19 → 20 (a1)
  const Pp = _pose.paulo, Jp = _pose.jesus, A1 = _pose.a1, Hm = _pose.anc2, Sv = _pose.servo;
  // (gerais, herdados de 110/107/105/101/099/095 e 164, com o estado forçado num plano DESTA história: a regra continua viva)
  if (T === 'cortado' && em('10')) { cards.paulo.m.position.x -= 1.0; cards.paulo.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('10') && Pp) Object.assign(Pp.arms, ikRamo(-1, 330, 640, -1), ikRamo(1, 270, 640, 1));
  if (T === 'quadril' && em('07') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('10') && Pp && t > 26.4) { Object.assign(Pp.arms, ikRamo(1, 430, 600, 1)); if (Math.round(t * 30) % 2) Object.assign(Pp.arms, ikRamo(1, 430, 600, -1)); }
  if (T === 'piscaChave' && em('10') && Pp && Math.abs(t - 26.6) < 0.05) Pp.blink = true;
  if (T === 'fala' && em('10')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('22')) { hemi.intensity *= 1 + 4 * ease(t, 55.6, 55.9); key.intensity *= 1 + 4 * ease(t, 55.6, 55.9); }
  if (T === 'brilhoCorte' && em('03')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('03')) camAt([RX, 0.6, 2.2], [RX, 0.3, -1], 40, false);
  if (T === 'palmaVertical' && em('10') && Pp) Pp.palmas = 'e';
  if (T === 'fatia' && em('03') && cards.d1.m.visible) { _foco = _foco.filter(k => k !== 'd1'); _grupo = null; cards.d1.m.position.x += 0.9; cards.d1.m.updateMatrixWorld(); }
  if (T === 'maosDadas' && em('03')) { const a = _maos.anc2, b = _maos.servo; if (a && b) { a[1].y = Math.max(a[1].y, 0.9); b[0] = V3(a[1].x + 0.03, a[1].y, a[1].z); } }
  if (T === 'maoCabeca' && em('03') && Hm) { const P = cards.servo.m.position; mv('anc2', P.x - 0.7, P.z); Object.assign(Hm.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('07') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('03')) cards.servo.m.visible = false;
  if (T === 'ceuFaixa' && em('03')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('10') && Pp) { Object.assign(Pp.arms, ikRamo(1, 340, 470, 1)); Pp.palmas = 'd'; Pp.palmasK = 1; }
  if (T === 'altZero' && em('10')) _alt = 0;
  if (T === 'figRosto' && em('03') && cards.servo.m.visible) { _foco = _foco.filter(k => k !== 'servo'); _grupo = null; const P = cards.anc2.m.position; mv('servo', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('20') && t < 50.3) { const al = [RX, 1.75, 0.1]; camAt(pos(al, -8, 9.2, -0.45), al, 42); }   // [167] a câmera do FIM do 19 no começo do 20 (a1 nos dois)
  if (T === 'maoCai' && em('19') && A1 && t > 49.7) Object.assign(A1.arms, ikRamo(-1, 160, 470, -1));   // [167] a mão de a1 ERGUIDA no fim do 19 (no 20 ela está na concha baixa)
  if (T === 'jumpCut78' && em('20') && t < 50.3) { const al = [RX - 0.03, 1.75, 0.1]; camAt(pos(al, -9, 8.9, -0.45), al, 42); }   // [167] quase a câmera do fim do 19 (mesmo ângulo, tamanho e deslocamento < 15%)
  if (T === 'poseSalta' && em('20') && A1 && t < 50.3) { Object.assign(A1.arms, ikRamo(-1, 250, 600, -1), ikRamo(1, 350, 600, 1)); }   // [167] a1 entra no 20 com as mãos juntas embaixo (no fim do 19 estão abertas)
  if (T === 'surge' && em('03') && t < 6.0 && cards.servo.m.visible) cards.servo.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('paulo'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'rostoFig' && em('03') && cards.servo.m.visible) { const F = frente(rostoCartao('servo'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('03') && cards.servo.m.visible) cards.servo.m.material.opacity = 0.5;
  if (T === 'tinge' && em('22') && cards.paulo.m.visible) cards.paulo.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 55.6, 56.3)));
  if (T === 'tingeCorte' && em('20') && cards.a1.m.visible) cards.a1.m.material.color.set('#7a6a70');   // [167] a1 nos planos 19 e 20
  if (T === 'maoBarba' && em('10') && Pp) Object.assign(Pp.arms, ikRamo(1, 440, 360, ramoDe(Pp.arms, 1)));
  if (T === 'cabeca12' && em('03') && cards.servo.m.visible) { const P = cards.anc2.m.position; mv('servo', P.x + 0.3, P.z - 0.05); }
  if (T === 'rostoTodos' && em('03') && cards.servo.m.visible) { const P = cards.anc2.m.position; mv('servo', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('24') && Sv) { Sv.look = 0; Sv.cabeca = 0; }   // [167] o rapaz não vira para o amigo em "segurar"
  if (T === 'sentado' && em('03') && Hm) Hm.sd = 1;
  if (T === 'figuraLuz' && em('10') && Pp) Pp.luz = true;
  if (T === 'letra' && em('10') && Pp) Pp.decreto = true;
  if (T === 'maoMeio' && em('07') && Jp && t > 19.3) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'luzAntes' && em('01')) contraluz('paulo', 1);
  if (T === 'peitoBaixo' && em('07') && Jp && t > 19.3) { _maoPeito = { k: 'jesus', desde: 19.0 }; Object.assign(Jp.arms, ikRamo(-1, 262, 560, -1)); }
  if (T === 'gola' && em('07') && Jp && t > 19.3) { _maoPeito = { k: 'jesus', desde: 19.0 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  if (T === 'barbaPerto' && em('10') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'cabeloMao' && em('05') && A1) { Object.assign(A1.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); A1.concha = true; }
  if (T === 'maoEncosta' && em('03') && Hm) { const P = cards.servo.m.position; mv('anc2', P.x - 0.62, P.z); Object.assign(Hm.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'bordaV10' && em('03') && cards.servo.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.servo.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('servo', P.x - 0.05, cards.servo.m.position.z); }
  if (T === 'sentadoFrente' && em('22') && Pp) Pp.sd = 1;
  if (T === 'jesusBravo' && em('07') && Jp) Jp.e = 'angry';
  if (T === 'arcoCabeca' && em('03')) { scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += RX - GX_H; m.userData.arcoMov = true; } }); ARCOS_H[0][0] = RX; }   // o PORTÃO da muralha atrás das cabeças
  if (T === 'estrelaCabeca' && em('09')) { const T0 = topoCartao('a1'), q = proj(T0.x, T0.y + 0.03, T0.z); ESTRELAS.forEach(m => m.visible = false); estrelasEm(t, 22.9, 0, [[q[0], q[1]]], 1); }
  // [113] os casos herdados
  if (T === 'arcoForaPlano' && em('09')) arcoIris(1);
  if (T === 'penaAr' && em('01') && _pena === 'mao') { const rx = V3(1, 0, 0).applyQuaternion(cam.quaternion), dm = () => dTela(maoW('paulo', 1), PENA.localToWorld(V3(0, 0.06, 0)));   // a ponta a 4,2% da mão (limiar 4%)
    for (let i = 0; i < 4; i++) { const P = PENA.getWorldPosition(V3(0, 0, 0)), wM = 2 * cam.position.distanceTo(P) * Math.tan(cam.fov * Math.PI / 360) * W / H; PENA.position.addScaledVector(rx, (0.042 - dm()) * wM); PENA.updateMatrixWorld(true); } }
  if (T === 'penaSolta' && em('10')) { PENA.position.x += 0.032; PENA.updateMatrixWorld(true); }   // 3,2 cm de lado (limiar 3 cm)
  if (T === 'penaSoltaY' && em('10')) { PENA.position.y += 0.022; PENA.updateMatrixWorld(true); }   // 2,2 cm acima (limiar 2 cm)
  if (T === 'luzFora' && em('10')) contraluz('paulo', 1);
  if (T === 'estrelaGrande' && em('09')) ESTR113.forEach(m => { if (m.visible) { m.scale.multiplyScalar(4); m.updateMatrixWorld(true); } });
  if (T === 'ceuClaroEstrelas' && em('09')) skyMat.uniforms.top.value.setRGB(100 / 255, 113 / 255, 136 / 255);   // luminância 111,7 (limiar 110)
  if (T === 'ameiaCabeca' && em('18')) {   // a CÂMERA desce até o raio câmera → topo da cabeça de a1 bater na muralha na altura das AMEIAS
    const T0 = topoCartao('a1'), c = cam.position, kz = (MURO_FRENTE - c.z) / (T0.z - c.z), yA = (MURO_TOPO + AMEIA_TOPO) / 2;
    if (kz > 1) { cam.position.y = (yA - T0.y * kz) / (1 - kz); cam.updateMatrixWorld(true); } }
  if (T === 'abracoCabecas' && em('23')) { ESC.servo = 1; abraco('anc2', 'servo', CONS2.servo[0], CONS2.servo[1], 1, 1, { e: 'alegre' }, { e: 'alegre' }, ambiente(AMB.cafar)); }   // o abraço SEM isenção: as cabeças sobrepostas acusam
  if (T === 'bracoSome' && em('10') && Pp && t > 26.6) Pp.semBraco = 'd';
  if (T === 'maoMesa' && em('10') && Pp) Object.assign(Pp.arms, maoNoB('paulo', 1, V3(ESCR.x - 0.1, ESCR_H - 0.3, PQ[1])));
  if (T === 'maoSalta' && em('10') && Pp && Math.round(t * 30) === 798) { const [u, v] = bracoPos(Pp.arms, 1).mao, sp = (uu) => { const P = poseCartao('paulo', uu, v), q = proj(P.x, P.y, P.z); return (q[0] + 1) / 2 * W; }, pxU = Math.abs(sp(u + 10) - sp(u)) / 10;
    Object.assign(Pp.arms, ikRamo(1, u - 0.052 * W / pxU, v, ramoDe(Pp.arms, 1))); }   // um quadro com a mão 5,2% da largura para o lado (limiar 5%)
  if (T === 'pupilaAlta' && em('09') && A1) A1.cima = 0.31;   // limiar 0,3
  if (T === 'penaSome' && em('10') && Math.round(t * 30) === 798) PENA.visible = false;   // UM quadro sem a pena
  if (T === 'tinteiroOculto' && em('10') && t > 26.6 && TINT_M) { for (let dx = 0; dx < 0.5; dx += 0.004) { TINT_M.position.x = TINT.x + dx; TINT_M.updateMatrixWorld(true); if (tinteiroVisto() < 0.5) break; } }
  if (T === 'antebracoCoberto' && em('10') && Pp && t > 26.6) { const Pc = uvVis('paulo', PRANCHA.localToWorld(V3(-0.21, 0.035, 0.17))); let ok = false;
    for (let du = 20; du <= 160 && !ok; du += 10) for (let v = Pc[1] - 30; v < Pc[1] + 80; v += 1) { Object.assign(Pp.arms, ikBaixo(1, Pc[0] + du, v)); if (antebracoVisto('paulo', 1) < 0.5) { ok = true; break; } } }
  if (T === 'luzVazia' && em('14') && t > 37.0) { const m = cards.a1.m, a = yawDe(m), y = m.position.y + 0.9, rx = V3(1, 0, 0).applyQuaternion(cam.quaternion); rx.y = 0; rx.normalize();   // a coluna a 1,03 meia-largura à ESQUERDA de a1 (a da ponta)
    CIL_G.G.position.set(m.position.x, 4.5, m.position.z - 0.3);
    for (let i = 0; i < 6; i++) { const cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * Math.cos(a), y, m.position.z - 0.45 * m.scale.x * Math.sin(a))[0] - cx), lx = proj(CIL_G.G.position.x, y, CIL_G.G.position.z)[0];
      const dC = cam.position.distanceTo(V3(CIL_G.G.position.x, y, CIL_G.G.position.z)), wM = 2 * dC * Math.tan(cam.fov * Math.PI / 360) * W / H; CIL_G.G.position.addScaledVector(rx, (cx - 1.03 * hw - lx) / 2 * wM); } }
  if (T === 'penaLonge' && em('01') && _pena === 'mao') { const ry = V3(0, 1, 0).applyQuaternion(cam.quaternion); let n = 0; while (penaFolhaD() <= 0.025 && n++ < 400) { PENA.position.addScaledVector(ry, 0.001); PENA.updateMatrixWorld(true); } }
  // [164] R4 · a glória de feixes/faixa de 113 acesa de novo (lia como sol) PRECISA acusar
  if (T === 'gloriaVolta' && em('18')) gloriaFeixes(1, cam.position.z + 46, 1);
  // [164] K5 · o rosto erguido medido no desenho (a1 no 20, "encontrar o Senhor"): o ergue 1 do começo do plano PRECISA falhar; o ergue que dá 14,9% falha e o de 15,0% passa;
  //   e o contraluz apagado (0,49) PRECISA falhar
  if (T === 'olhaR1' && em('20') && A1 && t >= 50.45) { A1.ergue = 1; A1.cabeca = 0; }
  if ((T === 'olhaBaixo' || T === 'olhaLimite') && em('20') && A1 && t >= 50.45) { const alvo = T === 'olhaBaixo' ? 0.149 : 0.150; let a = 0, b = 3;
    for (let i = 0; i < 60; i++) { const m = (a + b) / 2; A1.ergue = m; if (rostoErguido('a1') >= alvo) b = m; else a = m; } A1.ergue = b; }
  if (T === 'olhaSemLuz' && em('20') && t >= 50.45) _contra164 = { k: 0.49, quem: ['a1'] };
  // [164] K7 · a luz encosta (18): a luz longe do grupo PRECISA acusar; a luz inteira × LUZ_F[0] PRECISA acusar e × LUZ_F[1] não pode acusar
  if (T === 'luzLonge' && em('18') && t > 45.6) { POOLS.p.forEach(m => m.visible = false); CIL_G.G.position.x += 2.5; POCA_G.position.x += 2.5; }
  if ((T === 'luzFraca' || T === 'luzFracaOk' || /^luzCal/.test(T)) && em('18') && t > 45.6) { const f = /^luzCal/.test(T) ? +T.slice(6) / 100 : LUZ_F[T === 'luzFraca' ? 0 : 1];
    POOLS.p.forEach(m => { if (m.visible) m.material.opacity *= f; }); CIL_G.set(CIL_G.o * f); POCA_G.material.opacity *= f; }
  // [164] K4 · a lamparina (a1 no 09): da base à chama 9,9% (falha) e 10,1% (passa); a mão esquerda a 2,6% (falha) e a 2,4% (passa)
  if ((T === 'lampa99' || T === 'lampa101') && em('09') && visivel(LAMPA_H)) { const alvo = T === 'lampa99' ? 0.099 : 0.101, SPy = P => (1 - proj(P.x, P.y, P.z)[1]) / 2 * H;
    for (let i = 0; i < 5; i++) { LAMPA_H.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(LAMPA_H), hb = SPy(V3((bb.min.x + bb.max.x) / 2, bb.min.y, (bb.min.z + bb.max.z) / 2)), ht = SPy(CHAMA_H.localToWorld(V3(0, 0.05, 0)));
      LAMPA_H.scale.multiplyScalar(alvo / (Math.abs(hb - ht) / H)); } LAMPA_H.updateMatrixWorld(true); }
  if ((T === 'lampaMao26' || T === 'lampaMao24') && em('09') && visivel(LAMPA_H) && A1) { const alvo = T === 'lampaMao26' ? 0.026 : 0.024, rx = V3(1, 0, 0).applyQuaternion(cam.quaternion), SPx = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; };
    for (let i = 0; i < 6; i++) { LAMPA_H.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(LAMPA_H), pts = []; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) pts.push(SPx(V3(x, y, z)));
      const x0 = Math.min(...pts.map(p => p[0])), m = SPx(poseCartao('a1', ...bracoPos(A1.arms, -1).mao)), wM = 2 * cam.position.distanceTo(LAMPA_H.position) * Math.tan(cam.fov * Math.PI / 360) * W / H;
      LAMPA_H.position.addScaledVector(rx, (m[0] + alvo * W - x0) / W * wM); } LAMPA_H.updateMatrixWorld(true); }
  // ═════════ [167] os casos das regras próprias: um que PRECISA falhar e um no LIMITE EXATO que NÃO pode acusar ═════════
  // OB · o banco do 02: a borda direita da caixa dele em x = 0,9010 (falha) e 0,8990 (passa), empurrado para a direita na tela
  if ((T === 'objBorda' || T === 'objBordaOk') && em('02') && _obj) { const alvo = T === 'objBorda' ? 0.901 : 0.899, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = BANCO_A.position.clone(); let a = -2, b = 3;
    for (let i = 0; i < 50; i++) { const m = (a + b) / 2; BANCO_A.position.copy(P0).addScaledVector(Rt, m); BANCO_A.updateMatrixWorld(true); if (caixaTela(_obj[1]).x1 >= alvo) b = m; else a = m; }
    BANCO_A.position.copy(P0).addScaledVector(Rt, T === 'objBorda' ? b : a); BANCO_A.updateMatrixWorld(true); }
  // TP · o 1º quadro do 24 com a câmera do fim do 23 (mesmo ângulo e tamanho) e o rapaz deslocado na tela 10,1% (falha) ou 9,9% (passa) de onde estava
  if ((T === 'teleporte' || T === 'teleporteOk') && em('24') && _tp167 && _tp167.cena.startsWith('23') && _tp167.ks.servo) { nuvensDoPlano();   /* o 1º render do plano enche o cache das nuvens e REPÕE a câmera do plano: enche antes, para a câmera do teste valer */
    const al = [(CONS2.servo[0] + CONS2.anc2[0]) / 2 - 0.05, 1.0, -0.2]; camAt(pos(al, 5, 5.6, 0.7), al, 38, false);
    const A = _tp167.ks.servo, alvo = T === 'teleporte' ? 0.101 : 0.099, x0 = cards.servo.m.position.x, z0 = cards.servo.m.position.z, d = () => { const M = poseCartao('servo', 300, 560), q = proj(M.x, M.y, M.z); return Math.hypot((q[0] - A.x) / 2, (q[1] - A.y) / 2); };
    let a = 0, b = 2; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; mv('servo', x0 - m, z0); if (d() >= alvo) b = m; else a = m; } mv('servo', x0 - (T === 'teleporte' ? b : a), z0); }
  // V1 · o banco do avô: o avô posto em pé junto do banco a Δx 0,79 m (falha) e 0,80 m (passa) do centro dele, na mesma profundidade
  if ((T === 'lugar79' || T === 'lugar80') && em('02')) pessoa('velho', BANCO_A.position.x - (T === 'lugar79' ? 0.79 : 0.80), BANCO_A.position.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff');
  if (T === 'lugarSentado' && em('02')) pessoa('velho', BANCO_A.position.x, BANCO_A.position.z, { e: 'serenoN', ...SOLTO_O, sentado: true }, '#ffffff');
  // D1 · a luz que desce (14): o miolo já no MEIO do céu no 1º quadro (falha); parado com o pé a 0,09 m do chão (falha) e com o pé a 0,02 m (passa)
  if (T === 'desceMeio' && em('14')) { _desce167Fim = 36.85; colunaDesce(['a1', 'cana', 'servo'], 'cana', Math.max(0.5, ease(t, 36.10, 36.80)), ease(t, 36.06, 36.95)); }
  if ((T === 'desceCurta' || T === 'desceOk') && em('14') && t >= 36.80) { const k = T === 'desceCurta' ? 0.99 : 1 - 0.02 / 9; colunaDesce(['a1', 'cana', 'servo'], 'cana', k, 1); }
  // O1 · as ondas (15): um anel ERGUIDO a 1,6 m (falha: fora do chão); um anel no chão aberto até passar a 2,9% da cabeça de cana (falha) e a 3,1% (passa)
  //   (no 15 a câmera é baixa e as cabeças ficam ACIMA do horizonte: nenhum anel do chão chega nelas; o caso põe a câmera no alto para a regra ser exercitada)
  if (T === 'anelAlto' && em('15') && _aneis167.length) { _aneis167[0].m.position.y = 1.6; _aneis167[0].m.updateMatrixWorld(true); }
  if ((T === 'anel29' || T === 'anel31') && em('15') && _aneis167.length) { { const al = [RX, 1.0, 0.2]; camAt(pos(al, -12, 6.5, 3.0), al, 40, false); }   // a câmera ALTA (as cabeças abaixo do horizonte: só assim o anel do chão chega perto delas)
    const m = _aneis167[0].m, alvo = T === 'anel29' ? 0.029 : 0.031, c = cabecaTela('cana'), SPa = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
    const dist = () => { m.updateMatrixWorld(true); let best = 1e9; for (const k of Object.keys(cards)) { if (!cards[k].m.visible) continue; const h = cabecaTela(k); if (!h || h.q[2] >= 1) continue;
      for (let i = 0; i < 48; i++) { const a = i * 2 * Math.PI / 48, p = SPa(m.localToWorld(V3(Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0))); if (p[2] >= 1) continue; const r = Math.hypot((p[0] - h.px[0]) / h.ax, (p[1] - h.px[1]) / h.ay); if (r <= 1e-9) return 0;
        best = Math.min(best, Math.max(0, Math.hypot(p[0] - h.px[0], p[1] - h.px[1]) * (1 - 1 / r)) / W); } } return best; };
    let a = 1, b = 8; for (let i = 0; i < 60; i++) { const r = (a + b) / 2; m.scale.set(r, r * 0.8, 1); if (dist() <= alvo) b = r; else a = r; } const r = T === 'anel29' ? b : a; m.scale.set(r, r * 0.8, 1); m.updateMatrixWorld(true); }
  // A1 · acordar (16, revisão r1: o AVÔ na padiola): os olhos ainda fechados até 42,68 s (um quadro dentro da palavra: falha) e até 42,635 s (passa); os olhos já abertos
  //   no começo (falha); a luz começando em 42,60 (um quadro antes da palavra: falha) e em 42,64 (a do vídeo: passa); sentado com a cabeça subindo 14,9% da tela (falha)
  //   e 15,0% (passa) (o ângulo do tronco achado por bisseção)
  if ((T === 'acordaTarde' || T === 'acordaOk') && em('16') && _cama && t < (T === 'acordaTarde' ? 42.68 : 42.635)) _cama.p = { ..._cama.p, e: 'reverente' };
  if (T === 'jaAcordado' && em('16') && _cama && t < 42.2) _cama.p = { ..._cama.p, e: 'alegre' };
  if ((T === 'luzCedo' || T === 'luzNaPalavra') && em('16') && _acorda167) _acorda167.luz = ease(t, T === 'luzCedo' ? 42.60 : 42.64, 42.95);
  if ((T === 'acordaErg149' || T === 'acordaErg150') && em('16') && _cama && _acorda167 && t >= _acorda167.fim) { const alvo = T === 'acordaErg149' ? 0.149 : 0.150;
    const top = th => { const [x, y] = camaPx(300, 150, th, _cama.ki || 0), P = ptAdereco(CAMA2D, x, y); return proj(P.x, P.y, P.z)[1]; }, sobe = th => (top(th) - top(-1.47)) / 2;
    let a = -1.47, b = 0; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (sobe(m) >= alvo) b = m; else a = m; } _cama.th = T === 'acordaErg149' ? a : b; }
  // R6C · a cabeça do avô no catre contra a da filha (16, revisão r2): a filha de volta ao lugar da r2 (x RX + 0,5: a cabeça dele, sentado, entra na dela: falha);
  //   e a filha posta, por bisseção em x entre a r2 e o lugar de agora, com o vão de 0,99% (falha) e de 1,00% da largura (passa) até a cabeça dele sentado
  if (T === 'catreCab' && em('16') && t > 43.9) mv('filha', RX + 0.5, FILHA16[1]);
  if ((T === 'catreVao099' || T === 'catreVao100') && em('16') && t > 43.9) { const alvo = (T === 'catreVao099' ? 0.0099 : 0.0100) * W; let a = RX + 0.5, b = FILHA16[0];
    for (let i = 0; i < 60; i++) { const m = (a + b) / 2; mv('filha', m, FILHA16[1]); if (vaoCatre167('filha') >= alvo) b = m; else a = m; } mv('filha', T === 'catreVao099' ? a : b, FILHA16[1]); }
  // R6M · a regra 185 com a cabeça do catre (16, revisão r3), nos dois sentidos:
  //   catreMao: a filha no lugar da r2 (x RX + 0,5): a mão esquerda dela fica a 23 px (2,1%) da cabeça do avô sentado (falha); catreMao299/catreMao300: a filha posta,
  //   por bisseção em x entre a r2 e o lugar de agora, com a mão a 2,99% (falha) e a 3,00% da largura (passa) da cabeça dele;
  //   catreMaoAvo: a filha levada (o cartão inteiro, em linha reta no mundo) até a cabeça dela cobrir a mão direita do avô (falha); catreMaoAvo299/catreMaoAvo300: no mesmo
  //   caminho, por bisseção, a mão do avô a 2,99% (falha) e a 3,00% da largura (passa) da cabeça dela
  if (T === 'catreMao' && em('16') && t > 43.9) mv('filha', RX + 0.5, FILHA16[1]);
  if ((T === 'catreMao299' || T === 'catreMao300') && em('16') && t > 43.9) { const alvo = (T === 'catreMao299' ? 0.0299 : 0.0300) * W; let a = RX + 0.5, b = FILHA16[0];
    for (let i = 0; i < 60; i++) { const m = (a + b) / 2; mv('filha', m, FILHA16[1]); if (maoCatre167('filha') >= alvo) b = m; else a = m; } mv('filha', T === 'catreMao299' ? a : b, FILHA16[1]); }
  if ((T === 'catreMaoAvo' || T === 'catreMaoAvo299' || T === 'catreMaoAvo300') && em('16') && t > 43.9 && _cama) { const c = cards.filha.m, P0 = c.position.clone();
    const [u, v] = bracoPos(_cama.p, 1).mao, [x, y] = camaPx(u, v, _cama.th, _cama.ki || 0), Hm = ptAdereco(CAMA2D, x, y), Cf = poseCartao('filha', 300, 299), dl = Hm.clone().sub(Cf);
    const em_ = s => { c.position.copy(P0).addScaledVector(dl, s); c.updateMatrixWorld(); };
    if (T === 'catreMaoAvo') em_(1); else { const alvo = (T === 'catreMaoAvo299' ? 0.0299 : 0.0300) * W; let a = 1, b = 0;
      for (let i = 0; i < 60; i++) { const m = (a + b) / 2; em_(m); if (maoAvoCatre167('filha') >= alvo) b = m; else a = m; } em_(T === 'catreMaoAvo299' ? a : b); } }
  // C1 · troca de pessoa no corte (18 → 19): no 1º quadro do 19, o retrato do último quadro do 18 ganha o RAPAZ com a cabeça exatamente onde está agora a do avô
  //   (a r1: o rapaz do meio "vira" o avô: falha); e a cabeça que a FILHA tinha no 18 é posta, na mesma direção, a um vão de 0,99% da largura (falha) e de 1,00% (passa)
  //   da cabeça do avô (bisseção na distância). (Com as câmeras desta versão as cabeças do 19 ficam 13% mais baixas; o caso mexe no retrato, não na cena)
  //   trocaTam349/trocaTam350: o rapaz posto no lugar do avô (como trocaPessoa) e as cabeças de quem continua (a filha e a cananeia) no 18 maiores que as do 19
  //   em 34,9% (a mesma cena: falha) e em 35,0% (enquadramento claramente outro: passa)
  if ((T === 'trocaTam349' || T === 'trocaTam350') && em('19') && _c1167 && _c1167.cena.startsWith('18') && Math.abs(_c1167.t - t) > 0.001) {
    const Bc = cabecaTela('velho'), f = T === 'trocaTam349' ? 1.349 : 1.35;
    _c1167.hs = [..._c1167.hs.filter(([k]) => k !== 'servo').map(([k, E]) => { const N = cabecaTela(k); return N ? [k, { ...E, ax: N.ax * f, ay: N.ay * f }] : [k, E]; }), ['servo', { ...Bc, px: [...Bc.px] }]]; }
  if ((T === 'trocaPessoa' || T === 'trocaVao099' || T === 'trocaVao100') && em('19') && _c1167 && _c1167.cena.startsWith('18') && Math.abs(_c1167.t - t) > 0.001) {
    const Bc = cabecaTela('velho');
    if (T === 'trocaPessoa') _c1167.hs = [..._c1167.hs.filter(([k]) => k !== 'servo'), ['servo', { ...Bc, px: [...Bc.px] }]];
    else { const i = _c1167.hs.findIndex(([k]) => k === 'a1'), Ac = _c1167.hs[i][1], alvo = (T === 'trocaVao099' ? 0.0099 : 0.0100) * W;
      const ux = Ac.px[0] - Bc.px[0], uy = Ac.px[1] - Bc.px[1], L = Math.hypot(ux, uy), c = ux / L, sn = uy / L, rr = E => 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (sn * sn) / (E.ay * E.ay)), r0 = rr(Ac) + rr(Bc);
      const d = r0 + alvo;   /* vão = d − r0 = alvo */
      _c1167.hs[i] = ['a1', { ...Ac, px: [Bc.px[0] + c * d, Bc.px[1] + sn * d] }]; } }
  // B1 · barra no toque (24): o amigo de volta a 0,74 m (a r1) e o braço do rapaz refeito até o ombro dele (a BARRA reta: falha); a mão do rapaz levada para fora pelo
  //   ombro do amigo até o cotovelo ficar 39,9 px (falha) e 40,0 px (passa) abaixo do ombro (bisseção no alvo da mão)
  if (T === 'barraToque' && em('24') && t > 62.1 && _pose.servo) { mv('d4', UNS.servo[0] - 0.74, UNS.d4[1]); Object.assign(_pose.servo.arms, maoOmbro('servo', 'd4', -1, 1, 0)); }
  if ((T === 'barra399' || T === 'barra400') && em('24') && t > 62.1 && _pose.servo) { const alvo = T === 'barra399' ? 39.9 : 40.0, M0 = bracoPos(_pose.servo.arms, -1).mao;
    const drop = l => { const r = ikBaixo(-1, M0[0] - l, M0[1]), b2 = bracoPos({ ..._pose.servo.arms, ...r }, -1); return b2.cot[1] - b2.sh[1]; };
    let a = 0, b = 200; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (drop(m) >= alvo) a = m; else b = m; } Object.assign(_pose.servo.arms, ikBaixo(-1, M0[0] - (T === 'barra399' ? b : a), M0[1])); }
  // faixaMuro (regra 109, devolvido na r1): a textura de BLOCOS volta (p_pos) e uma junta cai sobre a cabeça do rapaz no 03
  if (T === 'faixaMuro' && em('03') && cards.servo.m.visible && _juntasMuro.length) {
    const T0 = topoCartao('servo'), dir = T0.clone().sub(cam.position), Xh = cam.position.x + dir.x * (MURO_FRENTE - cam.position.z) / dir.z;
    const j = _juntasMuro.reduce((a, x) => Math.abs(x - Xh) < Math.abs(a - Xh) ? x : a), dx = Xh - j;
    if (Math.abs(dx) > 1e-6) { MURO_M.forEach(m => { m.material.map.offset.x -= dx / (MURO_L / 3); }); for (let i = 0; i < _juntasMuro.length; i++) _juntasMuro[i] += dx; } }
  // N1 · a nuvem (19): a subida que dá 14,9% da tela (falha) e 15,0% (passa) depois do fim da subida; a nuvem baixada até os pés ficarem a 0,301 m (falha) e 0,300 m (passa);
  //   a nuvem empurrada para a direita até sair pela borda (cortada: falha)
  if ((T === 'nuvem149' || T === 'nuvem150') && em('19') && t >= 48.70 && _nuvem167) { const alvo = T === 'nuvem149' ? 0.149 : 0.150, ks = ['a1', 'velho', 'cana'];
    const sobe = y => Math.min(...ks.map(k => { const T0 = topoCartao(k), yk = cards[k].m.position.y, a = proj(T0.x, T0.y - yk + y, T0.z), b = proj(T0.x, T0.y - yk, T0.z); return (a[1] - b[1]) / 2; }));
    let a = 0, b = 3; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (sobe(m) >= alvo) b = m; else a = m; } const y = T === 'nuvem149' ? a : b;
    for (const k of ks) { cards[k].m.position.y = y; cards[k].m.updateMatrixWorld(true); } nuvemSob(RX, 0.15, y, 0.82); Object.assign(_nuvem167, { ks, fim: 48.70 }); }
  if ((T === 'pes301' || T === 'pes300') && em('19') && t >= 48.70 && _nuvem167) { const alvo = T === 'pes301' ? 0.301 : 0.300, esfD = () => { NUVEM_L.updateMatrixWorld(true); const esf = NUVEM_L.children.map(m => m.getWorldPosition(V3(0, 0, 0)));
      return Math.max(...['a1', 'velho', 'cana'].map(k => { const Pp2 = poseCartao(k, 300, 975); return Math.min(...esf.map(E => Math.hypot(E.x - Pp2.x, (E.y - Pp2.y) * 2, (E.z - Pp2.z) * 0.5))); })); };
    const y0 = NUVEM_L.position.y; let a = 0, b = 1.5; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; NUVEM_L.position.y = y0 - m; if (esfD() >= alvo) b = m; else a = m; } NUVEM_L.position.y = y0 - (T === 'pes301' ? b : a); NUVEM_L.updateMatrixWorld(true); }
  if (T === 'nuvemCortada' && em('19') && _nuvem167) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); NUVEM_L.position.addScaledVector(Rt, 1.0); NUVEM_L.updateMatrixWorld(true); }
  // P1 · não passa na frente (12): o rapaz andando até o lugar do avô (falha); a caminhada que dá 33,32% da largura (falha) e 33,34% (passa) (o ponto de partida aproximado)
  if (T === 'passaFrente' && em('12') && t > 32.3) { mv('servo', PASSA_V[0] - 0.1, PASSA_Z); }
  if ((T === 'passa3332' || T === 'passa3334') && em('12') && _passa167) { const alvo = T === 'passa3332' ? 0.3332 : 0.3334, x1 = cards.servo.m.position.x, z = _passa167.z;
    const d = x0 => Math.abs(proj(x1, 0.9, z)[0] - proj(x0, 0.9, z)[0]) / 2; let a = x1 - 3, b = x1; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (d(m) >= alvo) a = m; else b = m; } _passa167.x0 = T === 'passa3332' ? b : a; }
}
