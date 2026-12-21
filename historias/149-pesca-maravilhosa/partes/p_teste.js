// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/149-pesca-maravilhosa/partes/testes.sh): os gerais herdados de 114/111/110/107 (os que valem nesta
//   história, mirados nos planos dela) e os NOVOS [149] da pesca (P1–P10), com casos no LIMITE EXATO (regra 140): 3,1% (limite 3%), 5,2% (5%), 0,021 m (0,02), 67,0% (66,7%),
//   0,91 m (0,9), 0,49 m (0,5), y 0,051 (0,05), 31° (30°), 0,998 (0,999), buraco 0,20 (> 0,2)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n), fq = Math.round(t * 30);
  const mv = (k, x, z) => { const c = cards[k].m; c.position.set(x, c.position.y, z); c.updateMatrixWorld(); };
  const Jp = _pose.jesus, Pp = _pose.pedro, D1p = _pose.d1, D3p = _pose.d3, D4p = _pose.d4;
  // deslocamento no mundo que dá f (fração da LARGURA do quadro) na tela, à distância de P, na direção da direita da câmera
  const Rc = () => V3(1, 0, 0).applyQuaternion(cam.quaternion);
  const offW = (P, f) => 2 * f * cam.position.distanceTo(P) * Math.tan(cam.fov * Math.PI / 360) * (W / H);
  const centroDe = G => new THREE.Box3().setFromObject(G).getCenter(V3());
  // (gerais) — '21 ' é o close de Jesus falando com a palma DIREITA para cima (53,20–55,35)
  if (T === 'cortado' && em('21 ')) { cards.jesus.m.position.x -= 1.4; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('20')) _foco = [];   // CITA: "jesus" (51,30) no 20
  if (T === 'antebracoX' && em('21 ') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('21 ') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'fala' && em('21 ')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('25')) { hemi.intensity *= 1 + 4 * ease(t, 63.0, 63.3); key.intensity *= 1 + 4 * ease(t, 63.0, 63.3); }
  if (T === 'brilhoCorte' && em('06 ')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('09')) { const P = cards.pedro.m.position; camAt([P.x, P.y + 0.55, P.z + 1.6], [P.x, P.y + 0.35, P.z - 1], 40, false); }
  if (T === 'palmaVertical' && em('21 ') && Jp) Jp.palmas = 'e';
  if (T === 'fatia' && em('19 ') && cards.d4.m.visible) { _foco = _foco.filter(k => k !== 'd4'); _grupo = null; const q = V3(-1.0, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d4.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d4', P.x, P.z); }   // d4 fora do _foco, cortado pela borda
  if (T === 'maosDadas' && em('01 ')) { const a = _maos.pedro, b = _maos.d1; if (a && b) { b[1] = V3(a[0].x, a[0].y, a[0].z); b[1].x -= 0.03; } }
  if (T === 'maoCabeca' && em('24') && Pp) { const P = cards.jesus.m.position; mv('pedro', P.x - 0.7, P.z); Object.assign(Pp.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('21 ') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('19 ')) cards.d4.m.visible = false;
  if (T === 'ceuFaixa' && em('04')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('21 ') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('21 ')) _alt = 0;
  if (T === 'figRosto' && em('06b')) { const J = cards.jesus.m.position, C = cam.position, d = V3(J.x - C.x, 0, J.z - C.z), dh = d.length(); d.normalize(); mv('a1', J.x + d.x * 0.6, J.z + d.z * 0.6); }   // a1 (figurante) logo ATRÁS de Jesus (o _foco), na linha da câmera: o rosto dela coberto pelo cartão dele
  if (T === 'jumpCut' && em('12') && t < 31.85) { const al = [XN + 0.82, 0.9, ZN]; camAt(pos(al, 184, 8.2, 2.6), al, 38); }   // a câmera do 11 no começo do 12
  if (T === 'surge' && em('19 ') && t < 47.6) cards.d4.m.visible = false;
  if (T === 'citadoEscondido' && em('20')) { const F = rostoCartao('jesus'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); const m5 = cards.d5.m; m5.position.y = cards.jesus.m.position.y + 0.6; m5.updateMatrixWorld(); }   // d5 entre a câmera e o rosto de Jesus (de pé mais alto: a câmera é alta)
  if (T === 'bracoEnganchado' && em('19 ') && D3p && D4p) { const P = cards.d4.m.position; mv('d3', P.x + 0.45, P.z + 0.15); Object.assign(D3p.arms, ikRamo(1, 440, 560, 1)); }   // d3 (atrás) com a mão direita no cotovelo esquerdo de d4 (na frente)
  if (T === 'translucido' && em('19 ') && cards.d4.m.visible) cards.d4.m.material.opacity = 0.5;
  if (T === 'tinge' && em('21 ') && cards.jesus.m.visible) cards.jesus.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 54.0, 54.7)));
  if (T === 'tingeCorte' && em('10 ') && cards.pedro.m.visible) cards.pedro.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('21 ') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('19 ') && cards.d4.m.visible) { const P = cards.d3.m.position; mv('d4', P.x - 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('19 ') && cards.d4.m.visible) { const P = cards.d3.m.position, C = cam.position, d = P.clone().sub(C).normalize(); mv('d4', C.x + d.x * (C.distanceTo(P) - 0.6), C.z + d.z * (C.distanceTo(P) - 0.6)); }
  if ((T === 'objCortado' || T === 'objBorda') && em('13')) { const x0 = SACO.position.x, V = V3(); let best = null;   // a REDE (o objeto-chave do 13) cortada pela borda / a < 5% dela
    const sil = () => { SACO.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(SACO); let a = 9, b = -9; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const q = proj(x, y, z); a = Math.min(a, q[0]); b = Math.max(b, q[0]); } return [a, b]; };
    for (let d = 0; d <= 6; d += 0.01) { for (const sg of [1, -1]) { SACO.position.x = x0 + sg * d; const [a, b] = sil(); if (T === 'objCortado' ? (b > 1.02 && a < 0.95) : (b > 0.92 && b < 0.94)) { best = sg * d; break; } } if (best !== null) break; }
    SACO.position.x = x0 + (best ?? 0); SACO.updateMatrixWorld(true); }
  if (T === 'olhar' && em('17 ') && Pp && t > 41.0) { Pp.look = 0; Pp.cabeca = 0; }
  if (T === 'sentado' && em('08') && Jp) Jp.sd = 1;
  if (T === 'figuraLuz' && em('21 ') && Jp) Jp.luz = true;
  if (T === 'letra' && em('21 ') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('21 ') && Jp) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'semSolas' && em('18') && Pp) Pp.solas = false;
  if (T === 'ajoelhaBaixo' && em('18')) { const P = cards.pedro.m.position; camAt([P.x + 0.5, 1.2, P.z + 4.0], [P.x, 0.8, P.z], 38, false); }
  if (T === 'ajoelhaSalta' && em('17b') && Pp && t > 41.5 && t < 41.8) Pp.aj = fq % 2 ? 1 : 0;
  if (T === 'sentadoFrente' && em('24') && Pp) Pp.sd = 1;
  if (T === 'cabeloMao' && em('21 ') && Jp) { Object.assign(Jp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Jp.concha = true; }
  if (T === 'maoEncosta' && em('01 ') && Pp && D1p) { const P = cards.pedro.m.position; mv('d1', P.x - 0.62, P.z); Object.assign(Pp.arms, ikRamo(-1, 60, 560, -1)); }
  if (T === 'jumpCut78' && em('06b') && t < 16.5) { const Jq = noBarco('jesus'), ry = 258 * Math.PI / 180, sx = 0.13 * Math.cos(ry), sz = -0.13 * Math.sin(ry), al = [Jq[0] + sx, Jq[2] + 1.15, Jq[1] - 0.05 + sz]; camAt(pos(al, 258, 3.0, 0.25), al, 34); }   // o 1º quadro do 06b com quase a câmera do fim do 06: o mesmo ângulo, ~11% mais perto e 13 cm de lado (deslocamento 10–15%: só a regra 78 pega)
  if (T === 'grupoGeralVerbo' && em('19 ') && _grupo) _grupo.geral = 'de longe';
  if (T === 'grupoSemAlt' && em('19 ')) _alt = 0;
  if (T === 'grupoBaixo' && em('19 ')) { const al = [XN + 0.15, 1.0, ZN - 1.3]; camAt(pos(al, 165, 16, 1.0), al, 40); }
  if (T === 'contornoBarco' && em('08')) { const P = cards.jesus.m.position; BARCO2.visible = true; BARCO2.position.set(P.x + 0.4, 0.95, P.z - 3.0); BARCO2.rotation.set(0, 0, 0); BARCO2.updateMatrixWorld(true); }   // a borda de um barco na altura da cabeça, atrás dela
  if (T === 'pesFora' && em('08')) { _sobreAgua.push('jesus'); _pes = true; const P = cards.jesus.m.position; camAt([P.x, 1.9, P.z + 3.2], [P.x, 2.3, P.z], 36, false); }
  if (T === 'foraSuperficie' && em('03 ')) { _sobreAgua.push('jesus'); cards.jesus.m.position.y = 0.3; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'noLago' && em('19 ')) { const c = cards.d3.m; c.position.set(XN - 0.2, 0, ZN + 1.6); c.updateMatrixWorld(); }
  if (T === 'medoSorri' && em('15') && t > 38.7 && D4p) D4p.e = 'alegre';
  if (T === 'medoErgue' && em('15') && t > 38.7 && D3p) Object.assign(D3p.arms, ikRamo(1, 470, 330, 1));
  if (T === 'jesusBravo' && em('21 ') && Jp) Jp.e = 'angry';
  if (T === 'geralReage' && em('06b') && t > 17.4 && _pose.a1) _pose.a1.e = 'medo';
  if (T === 'geralRema' && em('06b') && t > 17.0 && _pose.a1) _pose.a1.arms = { ...(_pose.a1.arms || {}), ...ikBaixo(1, 470, 540 + 60 * Math.sin(t * 9)) };
  if (T === 'geralAjoelha' && em('06b') && t > 17.4 && _pose.a1) _pose.a1.aj = 1;
  if (T === 'geralTitulo' && em('21b')) _grupo = { nome: 'todos', ks: ['jesus'], n: 1, geral: 'de longe (teste)' };
  if (T === 'verboSemFoco' && em('22')) { _foco = []; _alt = 0; _grupo = null; }
  if (T === 'maoQuadrilDentro' && em('21 ') && Jp) Jp.arms = { ...Jp.arms, ...ikBaixo(-1, 196, 640) };
  if (T === 'maoQuadril2' && em('21 ') && Jp && fq >= 1620 && fq <= 1621) Jp.arms = { ...Jp.arms, ...ikBaixo(-1, 196, 640) };   // no quadril por só 2 quadros (o limite)
  if (T === 'gestoReto' && em('20') && Jp && t > 51.62 && t < 52.05) { const r = reta(SOLTO_O, FALA_JE, ease(t, 51.62, 52.05)); Object.assign(Jp.arms, { armL: r.armL, bendL: r.bendL }); Jp.concha = 'e'; }
  if (T === 'maoBarriga' && em('21 ') && Jp) { const op = [1, -1].map(q => ikRamo(-1, 262, 585, q)).sort((a, b) => bracoPos({ ...SOLTO_O, ...a }, -1).cot[0] - bracoPos({ ...SOLTO_O, ...b }, -1).cot[0]); Object.assign(Jp.arms, op[0]); Jp.concha = 'e'; }
  if (T === 'bracoT474' && em('21 ') && Jp) Object.assign(Jp.arms, { armR: 1.41, bendR: 0.15 - 1.41 });
  if (T === 'declFalta' && em('22')) _partida = null;
  if (T === 'partidaCurta' && em('03 ')) { const x = LX - 4.45 + 0.25 * (t - 7.80), c = cards.jesus.m; c.position.x = x; c.updateMatrixWorld(); _partida = { jesus: proj(x, 1.0, SH + 1.3)[0] }; }
  // ═══ [149] os casos NOVOS da pesca (P1–P10), com os do LIMITE EXATO ═══
  // P1 · a rede LANÇADA (11: soltura 30,32, pousa 30,87)
  if (T === 'lancaLonge' && em('11') && fq === 910 && visivel(DISCO)) { const po = _pose.pedro, a = bracoPos(po.arms, -1).mao, b = bracoPos(po.arms, 1).mao, M = poseCartao('pedro', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    DISCO.position.add(M.clone().sub(centroDe(DISCO))); DISCO.updateMatrixWorld(true); DISCO.position.addScaledVector(Rc(), offW(M, 0.031)); DISCO.updateMatrixWorld(true); }   // sai a 3,1% das mãos (o limite é 3%)
  if (T === 'lancaSalta' && em('11') && fq === 916 && visivel(DISCO)) { const voo = clamp((t - 1 / 30 - 30.32) / 0.55),   /* (o quadro anterior: t − 1/30) */ PS = gestoP(REDE_RETA, LANCA_SOLTA, ease(30.32, 30.30, 30.48)), a = bracoPos(PS, -1).mao, b = bracoPos(PS, 1).mao, P0 = poseCartao('pedro', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2), C = C_REDE_149();   // (as mãos na soltura: o lanceP(SOLTA) do 11)
    const Pant = arcoP(P0, V3(C.x, 0.02, C.z), vooU149(voo), 0.7); DISCO.position.copy(Pant).addScaledVector(Rc(), offW(Pant, 0.052)); DISCO.updateMatrixWorld(true); }   // no quadro 916, a 5,2% de onde estava no quadro anterior (o limite é 5%)
  if (T === 'lancaFlutua' && em('11') && t >= 30.87 && visivel(DISCO)) { DISCO.position.y = 0.051; DISCO.updateMatrixWorld(true); }   // pousa 1 mm acima do limite (0,05)
  if (T === 'lancaTarde' && em('11') && _lanca) _lanca = { ..._lanca, pousa: 30.89 };   // pousa 0,01 s depois de "lançam" (30,88)
  if (T === 'lancaDupla' && em('11') && t > 30.4 && Pp) Pp.rede = true;   // a rede desenhada E a 3D: dois donos
  if (T === 'lancaSem' && em('11') && t < 30.3 && Pp) Pp.rede = false;   // sem a rede nas mãos antes de lançar
  // P2 · APONTAR (14: Simão faz sinal para o 2º barco)
  if (T === 'aponta31' && em('14') && _aponta2 && t >= 34.95) { const po = _pose.pedro, b = bracoPos(po.arms, 1), sh = poseCartao('pedro', ...b.sh), mo = poseCartao('pedro', ...b.mao);
    const S = proj(sh.x, sh.y, sh.z), M = proj(mo.x, mo.y, mo.z), Sx = (S[0] + 1) / 2 * W, Sy = (1 - S[1]) / 2 * H, Mx = (M[0] + 1) / 2 * W, My = (1 - M[1]) / 2 * H, a = Math.atan2(My - Sy, Mx - Sx) - 31 * Math.PI / 180;
    const Qx = Sx + Math.cos(a) * 400, Qy = Sy + Math.sin(a) * 400, A = V3(Qx / W * 2 - 1, 1 - Qy / H * 2, 0.6).unproject(cam);
    _aponta2 = { ..._aponta2, ks: ['pedro'], alvo: () => A }; }   // o alvo a 31° da linha ombro → mão (o limite é 30°)
  if (T === 'apontaAtras' && em('21b') && _aponta2) { const A = cam.position.clone().addScaledVector(V3(0, 0, -1).applyQuaternion(cam.quaternion), -3); _aponta2 = { ..._aponta2, alvo: () => A }; }   // o alvo atrás da câmera
  // P3 · AFUNDANDO (15: 36,95–40,35; b = 39,75) — o barco de Simão (BARCO), com a fórmula do 15 (AF 0,215, MAR_F 0,12)
  const fb16 = tt => { const kf = ease(tt, 38.45, 39.75); barcoEm(XN, ZN, tt, lerp(0.25, MAR_F_149, kf), AF_149 * kf, 1); const v = bordaLivre(BARCO); return v; };
  const volta16 = () => fb16(t);
  if (T === 'afunda67' && em('15') && t >= 39.75) { const ini = fb16(36.95), cur = volta16();   /* a 1ª medida do plano (o 1º quadro da janela do teste, 36,95) */ BARCO.position.y += ini * 0.6705 - cur; BARCO.updateMatrixWorld(true); }   // a borda livre em 67,0% da inicial (o limite é 66,7%)
  if (T === 'afundaConves' && em('15') && t >= 39.5) { const deck = BARCO.localToWorld(V3(0, DECK, 0)).y; BARCO.position.y += -0.01 - deck; BARCO.updateMatrixWorld(true); }   // o convés 1 cm abaixo da água
  if (T === 'afundaSalta' && em('15') && fq === 1170) { const ant = fb16(t - 1 / 30), cur = volta16(); BARCO.position.y += (ant - 0.021) - cur; BARCO.updateMatrixWorld(true); }   // desce 0,021 m num quadro (o limite é 0,02)
  if (T === 'afundaDesfeito' && em('19b')) { const v = bordaLivre(BARCO2); BARCO2.position.y += AF_NOM * 2 / 3 + 0.013 - v; BARCO2.updateMatrixWorld(true); }   // o 2º barco volta a boiar 1 mm acima da tolerância
  // P4 · ENCHENDO (15: 37,05–37,95) e a continuidade dos peixes
  if (T === 'encheEncolhe' && em('15') && fq === 1126) { BARCO2.userData.pilhas[0].scale.y *= 0.9; }
  if (T === 'encheIncompleto' && em('15') && t >= 37.95) BARCO2.userData.pilhas.forEach(P => P.scale.y = 0.998);   // 0,998 (o limite é 0,999)
  if (T === 'peixesSomem' && em('17 ')) BARCO2.userData.pilhas[1].visible = false;
  // P5 · AOS PÉS (17b, 20)
  if (T === 'aosPes91' && em('20') && Pp) { const a = cards.pedro.m.position, b = cards.jesus.m.position, d = Math.hypot(a.x - b.x, a.z - b.z), ux = (a.x - b.x) / d, uz = (a.z - b.z) / d; mv('pedro', b.x + ux * 0.91, b.z + uz * 0.91); }   // 0,91 m (o limite é 0,9)
  if (T === 'aosPesSentado' && em('17b') && Jp) Jp.sd = 1;
  // P6 · LARGA (23: solta 58,62, no chão 58,98)
  if (T === 'largaLonge' && em('23') && fq === 1759 && visivel(MONTE_A)) { const po = _pose.pedro, h = bracoPos(po.arms, 1).mao, M = poseCartao('pedro', h[0], h[1]), bb = new THREE.Box3().setFromObject(MONTE_A), top = V3((bb.min.x + bb.max.x) / 2, bb.max.y, (bb.min.z + bb.max.z) / 2);
    MONTE_A.position.add(M.clone().sub(top)).addScaledVector(Rc(), offW(M, 0.031)); MONTE_A.updateMatrixWorld(true); }   // o topo a 3,1% da mão (o limite é 3%)
  if (T === 'largaFlutua' && em('23') && t >= 58.98 && visivel(MONTE_A)) { const bb = new THREE.Box3().setFromObject(MONTE_A); MONTE_A.position.y += 0.051 - bb.min.y; MONTE_A.updateMatrixWorld(true); }   // o fundo a 0,051 m (o limite é 0,05)
  if (T === 'largaFlutuaDepois' && em('24') && visivel(MONTE_A)) { const bb = new THREE.Box3().setFromObject(MONTE_A); MONTE_A.position.y += 0.051 - bb.min.y; MONTE_A.updateMatrixWorld(true); }
  if (T === 'largaDupla' && em('23') && t > 58.7 && Pp) Pp.rede = true;
  // P7 · a REDE num dono só (12: o saco à vista)
  if (T === 'redeDupla' && em('12') && D1p) D1p.rede = true;
  // P8 · APERTA (03b: 8,95–9,75) — a1 chega só 0,49 m mais perto (o limite é 0,5)
  if (T === 'aperta49' && em('03b') && t >= AP_149.b) { const X0 = LX - 3.7, ini = Math.hypot(0, AP_149.povo[1][2] - AP_149.zJ0), J = cards.jesus.m.position; mv('a1', J.x, J.z + ini - 0.49); }   // [r2] a1 (x igual ao de Jesus) termina só 0,49 m mais perto que no 1º quadro (o limite é 0,5)
  if (T === 'apertaRecua' && em('03b') && fq === 280) { const a = cards.a1.m.position; mv('a1', a.x, a.z + 0.3); }   // a1 dá um passo para TRÁS
  // P8b · [r2] o APERTO medido NA TELA (03b: 8,80–9,95; Jesus recua 9,35–9,75)
  const sx = P => (proj(P.x, P.y, P.z)[0] + 1) / 2 * W;
  if (T === 'apertaTela' && em('03b') && t >= AP_149.b) { const r = AP_149.povo.find(x => x[0] === 'am2'), X0 = LX - 3.7, P0 = V3(X0 + r[1], 1.0, SH + r[2]), x0 = sx(P0); let lo = r[3], hi = r[2];   // am2 avança 14,9% da largura (o limite é 15%)
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if ((sx(V3(P0.x, 1.0, SH + m)) - x0) / W > 0.149) lo = m; else hi = m; } mv('am2', P0.x, SH + (lo + hi) / 2); }
  if (T === 'apertaPoucos' && em('03b')) { cards.a2.m.visible = false; cards.d5.m.visible = false; }   // só 4 dos 6 (o mínimo é 5)
  if (T === 'apertaCamera' && em('03b') && t > 9.5) { cam.position.x += 0.01; cam.updateMatrixWorld(); }   // a câmera anda 1 cm no meio do plano
  if (T === 'apertaBeira' && em('03b') && t >= AP_149.jB) { const J = cards.jesus.m.position; mv('jesus', J.x, SH + 0.36); }   // Jesus para a 0,36 m da água (o limite é 0,35)
  // [r2 · regras 105/188] figurante ATRÁS de quem está no _foco com a base do cartão 1,9% da altura acima do topo da cabeça dele (a isenção só vale acima de 2%) e metade do corpo coberta
  if (T === 'figMeio' && em('03b')) { const A = cards.a1.m.position, Tk = topoCartao('a1'), yT = proj(Tk.x, Tk.y, Tk.z)[1] + 0.019, yb = x => proj(x, 0, A.z)[1]; let lo = A.x - 6, hi = A.x - 0.3;   // lo: longe (a base alta na tela)
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (yb(m) > yT) lo = m; else hi = m; } const xd = (lo + hi) / 2;
    const ext = kk => { const a = poseCartao(kk, 160, 560), b = poseCartao(kk, 440, 560), xa = proj(a.x, a.y, a.z)[0], xb = proj(b.x, b.y, b.z)[0]; return [Math.min(xa, xb), Math.max(xa, xb)]; }, ea = ext('a1'), alvo = ea[1];   // o centro de d5 na borda direita do corpo de a1: metade coberta
    let zlo = A.z - 3, zhi = A.z + 3; for (let i = 0; i < 40; i++) { const m = (zlo + zhi) / 2; mv('d5', xd, m); const e = ext('d5'); if ((e[0] + e[1]) / 2 > alvo) zlo = m; else zhi = m; } mv('d5', xd, (zlo + zhi) / 2); }
  // P11 · [r2] o X DE MADEIRA: o 2º barco de volta onde estava no r1 (a 5,6 m do de Simão: a popa e a proa se cruzam na tela) e no limite exato (o vão a 1,99% da largura; o limite é 2%)
  if (T === 'xMadeira' && em('23') && BARCO2.visible) { BARCO2.position.x = LX - 3.6; BARCO2.updateMatrixWorld(true); }
  if (T === 'xMadeiraLim' && em('24') && BARCO2.visible) { let lo = LX - 7.0, hi = LX - 3.6;   // lo: longe (vão grande); hi: cruzando
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; BARCO2.position.x = m; BARCO2.updateMatrixWorld(true); if (vaoPontas149().d > 0.0199 * W) lo = m; else hi = m; } BARCO2.position.x = hi; BARCO2.updateMatrixWorld(true); }
  // P12 · [r3] ARESTA de cenário encostando na barba/cabelo num close: o 04 como era no r2 (Jesus em LX − 1,8, câmera yaw −8 a 4,4 m: a popa colada na barba) e no limite (vão 2,9%; o limite é 3%)
  const cam04r2 = () => { mv('jesus', LX - 1.8, SH + 0.6); const al = [LX - 1.8 + 0.22, 1.3, SH + 0.6]; camAt(pos(al, -8, 4.4, 0.1), al, 34, false); };
  if (T === 'arestaBarba' && em('04')) cam04r2();
  if (T === 'arestaBarbaLim' && em('04')) { cam04r2(); const P0 = cards.jesus.m.position.clone(), R = Rc(); let lo = 0, hi = 1.5;   // Jesus vai para a esquerda até o vão ficar em 2,9%
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; mv('jesus', P0.x - R.x * m, P0.z - R.z * m); const v = vaoCenarioCabeca149('jesus'); if (v && v.d < 0.029 * W) lo = m; else hi = m; } mv('jesus', P0.x - R.x * lo, P0.z - R.z * lo); }
  // P13 · [r3] PÉS SOBRE A CABEÇA: o 06b como era no r2 (a3 e d5 a 6,9/6,8 m: os pés no véu de a1 e na cabeça do velho) e no limite (a3 com os pés 4,9% acima do topo de a1; o limite é 5%)
  if (T === 'peNaCabeca' && em('06b')) { mv('a3', LX + 2.2, SH + 6.9); mv('d5', LX + 3.3, SH + 6.8); }
  if (T === 'peNaCabecaLim' && em('06b')) { const fol = () => { const T1 = topoCartao('a1'), F = poseCartao('a3', 300, 975); return ((proj(F.x, F.y, F.z)[1] - proj(T1.x, T1.y, T1.z)[1]) / 2); }; let lo = 6.9, hi = 12;
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; mv('a3', LX + 2.2, SH + m); if (fol() < 0.049) lo = m; else hi = m; } mv('a3', LX + 2.2, SH + lo); }
  // P9 · RASGA (13: 33,55–33,95)
  if (T === 'rasgaAntes' && em('13') && t < 33.5) { RASGO.visible = true; SACO.updateMatrixWorld(true); }
  if (T === 'rasgaPouco' && em('13') && t >= 33.95) { BURACO.scale.x = 0.2; SACO.updateMatrixWorld(true); }   // o buraco em 0,20 (precisa ser > 0,2)
  // P10 · nenhuma luz divina nesta história
  if (T === 'luzVisivel' && em('21 ')) { const F = cards.jesus.m.position; glowT('q', F.x, F.y + 2.6, F.z, 0.4, 0.6); }
}
