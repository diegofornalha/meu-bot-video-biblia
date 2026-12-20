// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/129-mateus16-cruz/partes/testes.sh): os gerais herdados de 107/106/105/103, [110], [124] e [128],
//   levados para ESTES planos (04 = Jesus de perto; 11 = os quatro; 07 = Pedro de perto; alguns com o estado forçado: a regra continua viva mesmo sem fonte, cesto
//   ou joelho nesta história) e os novos [129]. Os casos "no LIMITE" (regra 140) passam do limite por pouco (ver o fim do arquivo e o testes.sh).
//   (sem os casos da chave e do "não" de 124 — chave*, giro*, darSalta, receberSemConcha: as regras deles não estão nesta AUDIT)
//   [135] levados para os planos de 135: 04 = Jesus de perto (11,5–11,9); 14 = Pedro e d3 (42,0–42,3); 09 = Jesus de perto (25,0–25,6); 17 = o fim; o corte 10 → 11 (33,10).
//   SEM os casos do mercador/moedas de 129 (mercFora, molduraMistura, moedaGrande, moedaParada, moedaAlegre, moedaSem, molduraBorda: o mercador e a moldura
//   não existem aqui) e do RECUO (recuaPouco, recuaCabeca: a regra mede a partir de J1/P2, posições de 129 que não existem aqui)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const quinaAtras = (k, ex, ez) => { const C = cam.position, z = ez + 2, s = (z - C.z) / (ez - C.z); mv(k, C.x + s * (ex - C.x), z); };   // [135 retomada] k na linha câmera → quina (ex, ez), 2 m à frente dela: a quina cai atrás da cabeça
  const bordaD = k => { const c = cards[k], q = c.q; let x1 = -1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let b = -1;   // (o contorno DESENHADO mais à direita, como a V10 mede)
    for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) b = i; if (b < 0) continue; const P = doCartao(k, b / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const y = (1 - r[1]) / 2; if (y < 0 || y > 1) continue; x1 = Math.max(x1, (r[0] + 1) / 2); } return x1; };
  const bis = (set, med, alvo, lo, hi) => { let a = lo, b = hi; const sa = Math.sign(med(set(a)) - alvo); for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (Math.sign(med(set(m)) - alvo) === sa) a = m; else b = m; } set(b); return b; };
  const Jp = _pose.jesus, Pp = _pose.pedro, D3p = _pose.d3;   // [129] o d3 faz o papel do d4 de 124 nos casos do grupo (o d4 não entra nesta história)
  // (gerais, herdados de 107/105/101/099/095) — Jesus de perto com a palma: o 03 ("quem o povo diz", 7,05–8,23)
  if (T === 'cortado' && em('04')) { cards.jesus.m.position.x -= 1.4; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('04') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('04') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('09') && Jp && t > 25.0) { Object.assign(Jp.arms, ikRamo(1, 380, 520, 1)); const Pa = Jp.arms, m = bracoPos(Pa, 1).mao, s0 = ramoDe(Pa, 1); if (Math.round(t * 30) % 2) Object.assign(Pa, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('04') && Jp && Math.abs(t - 11.62) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('04')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('17')) { hemi.intensity *= 1 + 4 * ease(t, 51.2, 51.5); key.intensity *= 1 + 4 * ease(t, 51.2, 51.5); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('11')) camAt([JOV[0], 0.55, JOV[1] + 1.6], [JOV[0], 0.35, JOV[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('04') && Jp) { Jp.palmas = 'e'; _falam.push('jesus'); }   // (o estado forçado: Jesus fala no 04)
  if (T === 'fatia' && em('14') && cards.d3.m.visible) { _foco = _foco.filter(k => k !== 'd3'); _grupo = null; cards.d3.m.position.x += 0.75; cards.d3.m.updateMatrixWorld(); }   // d4 fora do _foco, fatiado pela borda direita
  if (T === 'maosDadas' && em('14')) { const a = _maos.pedro, b = _maos.d3; if (a && b) { a[1] = a[1].clone(); a[1].y = 1.0; b[0] = V3(a[1].x + 0.03, 1.0, a[1].z); } }   // as duas mãos erguidas e juntas
  if (T === 'maoCabeca' && em('14') && D3p) { const P = cards.pedro.m.position; mv('d3', P.x + 0.7, P.z); Object.assign(D3p.arms, ikRamo(-1, -10, 330, -1)); }
  if (T === 'bracoT' && em('04') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('12')) { cards.d3.m.visible = false; cards.am1.m.visible = false; }   // (o grupo de 4 do 12 pede 3 à vista: ficam 2)
  if (T === 'ceuFaixa' && em('04')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('04') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('04')) _alt = 0;
  if (T === 'figRosto' && em('14') && cards.d3.m.visible) { _foco = _foco.filter(k => k !== 'd3'); _grupo = null; const P = cards.pedro.m.position; mv('d3', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('11') && t < 33.4) { const al = [B2, 0.95, -0.6]; camAt(pos(al, 0, 6.35, 2.1), al, 38, false); }   // a câmera do FIM do 10 no começo do 11 (Jesus e a mãe nos dois)
  if (T === 'maoCai' && em('10') && Jp && t > 32.8) Object.assign(Jp.arms, ikRamo(-1, 160, 470, -1));   // a mão esquerda de Jesus ERGUIDA no fim do 10 (no começo do 11 ela está caída)
  if (T === 'poseSalta' && em('11') && Jp && t < 33.4) { const m = bracoPos(Jp.arms, 1).mao; Object.assign(Jp.arms, ikRamo(1, m[0] - POSE_U, m[1] - POSE_U, ramoDe(Jp.arms, 1))); }   // [regra 81 no LIMITE] a mão direita de Jesus ~85 px de onde estava no fim do 10 (limite 80)   // [regra 81 no LIMITE] no corte 10 → 11 a mão esquerda de Pedro salta 84 px (limite 80)
  if (T === 'surge' && em('11') && t < 33.4 && cards.viuva.m.visible) cards.viuva.m.visible = false;
  if (T === 'citadoEscondido' && em('02')) { const F = rostoCartao('viuva'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.7); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }   // [135 retomada] no 02 ("dela", 4,36–6,22): com a câmera do alto do 01 quem fica na frente do rosto da mãe fica mais LONGE da câmera que o rosto
  if (T === 'bracoEnganchado' && em('14') && D3p) { const P = cards.pedro.m.position; mv('d3', P.x + 0.45, P.z - 0.5); Object.assign(D3p.arms, ikRamo(-1, 165, 560, -1)); }
  if (T === 'peitoBaixo' && em('09') && Jp && t > 25.0) { _maoPeito = { k: 'jesus', desde: 24.8 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('14') && cards.d3.m.visible) { const F = frente(rostoCartao('d3'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('14') && cards.d3.m.visible) cards.d3.m.material.opacity = 0.5;
  if (T === 'tinge' && em('17') && cards.viuva.m.visible) cards.viuva.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 51.1, 51.8)));
  if (T === 'tingeCorte' && em('04') && cards.jesus.m.visible) cards.jesus.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('04') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('14') && cards.d3.m.visible) { const P = cards.pedro.m.position; mv('d3', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('14') && cards.d3.m.visible) { const P = cards.pedro.m.position; mv('d3', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('06') && Jp) { Jp.look = 0; Jp.cabeca = 0; }
  if (T === 'sentado' && em('14') && Pp) Pp.sd = 1;
  if (T === 'figuraLuz' && em('04') && Jp) Jp.luz = true;
  if (T === 'letra' && em('04') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('04') && Jp && t > 11.60) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado num plano desta história: a regra continua viva)
  if (T === 'gotaAntes' && em('09') && Jp && t > 25.0) { chuvaTraco(t, 'jesus', 25.19, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'luzAntes' && em('14')) contraluz('pedro', 1);   // (a luz divina só vale no 10, depois de 28,88)
  if (T === 'luzCedo' && em('10') && t < 28.88) contraluz('jesus', 0.5);   // [LIMITE] a luz 1 quadro ANTES de 28,88 (a janela da luz do 10)
  if (T === 'bebeVinho' && em('14') && Pp) { Pp.calice = 'd'; Pp.frente = 'd'; }
  if (T === 'rubor' && em('14') && Pp) Pp.rubor = 1;
  if (T === 'caliceAlto' && em('14') && Pp) { Pp.calice = 'd'; Object.assign(Pp.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('14')) _fonte = true;
  if (T === 'jatoLonge' && em('14') && Pp) { _fonte = true; _beber = { k: 'pedro', desde: 99 }; jatoAte(frente(maoW('pedro', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('14') && Pp) { _fonte = true; _beber = { k: 'pedro', desde: 99 }; jatoAte(frente(maoW('pedro', 1), 0.05), t, false); Pp.concha = null; }
  if (T === 'bebeLonge' && em('14') && Pp) { _beber = { k: 'pedro', desde: 0 }; POCA_MAO.visible = true; Pp.concha = 'd'; }
  if (T === 'bebeSeco' && em('14') && Pp) { _beber = { k: 'pedro', desde: 0 }; POCA_MAO.visible = false; Pp.concha = 'd'; }
  if (T === 'gotaRosto' && em('14') && Pp) _gotasMao = [rostoCartao('pedro')];
  if (T === 'vendMoeda' && em('14') && Pp && D3p) { _semPreco = { dono: 'pedro', vend: 'd3', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = 'e'; D3p.moedas = 'e'; }
  if (T === 'moedaSome' && em('14') && Pp && D3p) { _semPreco = { dono: 'pedro', vend: 'd3', desde: 0, ate: 99 }; Pp.moedas = null; D3p.palmas = 'e'; }
  if (T === 'semRecusa' && em('14') && Pp && D3p) { _semPreco = { dono: 'pedro', vend: 'd3', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = null; }
  if (T === 'naoQueixo' && em('14') && D3p) { Object.assign(D3p.arms, ikBaixo(-1, 266, 489)); D3p.palmas = 'e'; D3p.palmasK = 0.85; _nao = { k: 'd3', sd: -1 }; }
  if (T === 'cestoCheio' && em('14')) _cestoVazio = { k: 'd3' };
  if (T === 'cestoSorri' && em('14') && Pp) { _cestoVazio = { k: 'pedro' }; Pp.e = 'alegre'; }
  if (T === 'ouveVira' && em('14') && Pp) { _ouve = { ks: ['pedro'], desde: 0, alvo: 'd3' }; Pp.look = -0.5; }
  if (T === 'ouveReto' && em('14') && Pp) { _ouve = { ks: ['pedro'], desde: 0, alvo: 'd3' }; Pp.ergue = 0; Pp.cabeca = 0; }
  if (T === 'almaSem' && em('17')) _alma = { k: 'viuva', desde: 0 };   // (o estado forçado na mãe: Pedro já saiu do quadro no 17)
  if (T === 'almaFrente' && em('17')) { _alma = { k: 'viuva', desde: 0 }; brilha('viuva', 1); GLOWS.forEach(m => { if (m.userData.dono === 'viuva' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('14') && Pp) { _come = { k: 'pedro', palavra: t }; Pp.paoMao = 'd'; Object.assign(Pp.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('14') && Pp) { _come = { k: 'pedro', palavra: t - 0.3 }; Pp.paoMao = 'd'; Pp.paoMordido = false; }
  if (T === 'moedaDupla' && em('14')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('pedro', 1), 0.06)); pessoa('merc', RX + 3.5, -2.5, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('09') && t > 25.0) { chuvaTraco(t, 'jesus', 25.19, -1, 0.9, 4.4, 0.35, 12); const Jq = cards.jesus.m.position; _tracos.forEach((m, i) => { m.position.set(Jq.x - 0.4, 1.0 + 0.05 * i, Jq.z); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('14') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('17')) { const x = B2 + 2.0 + 0.5 * clamp((t - 50.5) / 1.35); pessoa('d4', x, -3.0, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); _partida = { d4: proj(x, 1.0, -3.0)[0] }; }   // (a câmera FIXA do 17)
  if (T === 'gotaDisco' && em('09') && t > 25.0) { const Jq = cards.jesus.m.position; orbe(V3(Jq.x - 0.8, 2.0, Jq.z), 1); }
  if (T === 'bocaAntiga' && em('14') && Pp) { Object.assign(Pp.arms, ikRamo(1, 400, 440, -1)); Pp.frente = 'd'; Pp.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('14') && t > 42.0) { _come = { k: 'pedro', palavra: 99 }; migalhas(t, 42.0, frente(poseCartao('pedro', 300, 425), 0.12)); }   // [107] as migalhas da boca de quem come
  if (T === 'arestaTorre' && em('01')) { const Q = TORRES_H.flatMap(([x, z, w, hh, d]) => [-1, 1].map(sx => [x + sx * w / 2, z + d / 2])).filter(([ex, ez]) => Math.abs(proj(ex, 2, ez)[0]) < 0.6)[0]; if (Q) quinaAtras('viuva', ...Q); }   // as TORRES da muralha voltam (TORRES_HON) e a mãe vai para a linha câmera → QUINA de uma torre, 2 m à frente dela: a quina atrás da cabeça ([135 retomada] com a câmera do alto do 01 nenhuma quina caía atrás de cabeça sozinha)
  if (T === 'paoQueixo' && em('14') && Pp) { paoOferta('pedro', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'pedro', O: PAO.m }; }
  if (T === 'gola' && em('09') && Jp && t > 25.0) { _maoPeito = { k: 'jesus', desde: 24.8 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // [110] (o ajoelhar, forçado em Pedro: ninguém se ajoelha nesta história, mas a regra continua viva)
  if (T === 'semSolas' && em('14') && Pp) { Pp.aj = 1; Pp.solas = false; }
  if (T === 'ajoelhaBaixo' && em('14') && Pp) { Pp.aj = 1; Pp.solas = true; }
  if (T === 'ajoelhaSalta' && em('14') && Pp && t > 42.0 && t < 42.4) { _ajoelha = { k: 'pedro', a: 41.9, b: 42.5 }; Pp.aj = Math.round(t * 30) % 2 ? 1 : 0; Pp.solas = true; }
  if (T === 'sentadoFrente' && em('17') && _pose.viuva) _pose.viuva.sd = 1;
  if (T === 'bordaV10' && em('14') && cards.d3.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d3.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d3', P.x - 0.32, cards.d3.m.position.z); }
  if (T === 'borda04' && em('14') && cards.d3.m.visible) { const X0 = cards.d3.m.position.x, Z0 = cards.d3.m.position.z; bis(m => (mv('d3', X0 + m, Z0), m), () => 1 - bordaD('d3'), 0.049, 0, 1.5); }   // [regra 156 no LIMITE] d3 anda para a direita até o contorno desenhado ficar a 4,9% da borda (limite 5%)
  if (T === 'cabeloMao' && em('04') && Jp) { Object.assign(Jp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Jp.concha = true; }   // as mãos junto do CABELO comprido de Jesus (regra 199)
  if (T === 'maoEncosta' && em('14') && Pp && D3p) { const P = cards.pedro.m.position; mv('d3', P.x + 0.62, P.z); Object.assign(Pp.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'arestaPorta' && em('14')) { const Q = [PORTA_C.x + 0.62, -1.2]; mv('pedro', ...Q); closeAt(Q, t, -8, 3.3, 1.2); }   // a quina da PORTA atrás da cabeça (a câmera vai junto)
  if (T === 'jesusBravo' && em('09') && Jp) Jp.e = 'angry';
  if (T === 'arcoCabeca' && em('09')) { scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += HX + 4 - GX_H; m.userData.arcoMov = true; } }); ARCOS_H[0][0] = HX + 4;
    mv('jesus', HX + 4, -0.3); const al = [HX + 4, 1.0, -0.3]; camAt(pos(al, 1, 8.2, 0.35), al, 38); }   // o portão de volta em HX + 4 (onde estava no v111 reprovado) e Jesus na frente dele: o arco atrás de uma cabeça
  // [124] os casos de 124 que valem aqui
  if (T === 'luzDois' && em('09')) { const P = cards.jesus.m.position; mv('viuva', P.x + 0.35, P.z - 0.5); cards.viuva.m.visible = true; }   // (a mãe, escondida fora do 09, posta DENTRO da coluna de luz de Jesus)   // (L2) d3 dentro da coluna de luz de Jesus
  if (T === 'pedraCabeca' && em('04')) {   { PEDRA_G.visible = true; PEDRA_G.traverse(m => m.visible = true); const Fj0 = rostoCartao('jesus'), qf0 = proj(Fj0.x, Fj0.y, Fj0.z), x0 = PEDRA_G.position.x, cx = () => { PEDRA_G.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(PEDRA_G), c = b.getCenter(V3(0, 0, 0)); return proj(c.x, c.y, c.z)[0] - qf0[0]; };
     let lo = -30, hi = 30; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; PEDRA_G.position.x = x0 + md; if (cx() < 0) lo = md; else hi = md; } PEDRA_G.position.x = x0 + lo; PEDRA_G.updateMatrixWorld(true); }   // [135] a rocha levada para trás da cabeça de Jesus (no 04 ela fica fora do quadro)
      // [P1 no LIMITE] o topo da rocha subido até 2,5% abaixo do topo da cabeça de Jesus (limite 3%)
    const Tj = topoCartao('jesus'), qt = proj(Tj.x, Tj.y, Tj.z); let topo = -9, Vt = null; PEDRA_G.updateMatrixWorld(true); const m = PEDRA_M, g = m.geometry.attributes.position;
    const Fj = rostoCartao('jesus'), qf = proj(Fj.x, Fj.y, Fj.z), E = poseCartao('jesus', 476, 300), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
    for (let i = 0; i < g.count; i++) { const v = V3(g.getX(i), g.getY(i), g.getZ(i)).applyMatrix4(m.matrixWorld), q = proj(v.x, v.y, v.z); if (Math.abs(q[0] - qf[0]) < r && q[1] > topo) { topo = q[1]; Vt = v; } }
    if (Vt) { const alvoY = qt[1] - 0.05, d = cam.position.distanceTo(Vt), dy = (alvoY - topo) * d * Math.tan(cam.fov * Math.PI / 360); PEDRA_G.position.y += dy; PEDRA_G.updateMatrixWorld(true); } }
  // [revisão v125] os casos novos
  if (T === 'cotoveloDentro' && em('14') && Pp && t > 42.0) Object.assign(Pp.arms, ikRamo(-1, 175, 687, 1));   // [C1 no LIMITE] o braço da chave com o cotovelo 23 px para DENTRO (limite 20)
  if (T === 'ameiaRente' && em('14')) {   // [M1 no LIMITE] a câmera SOBE (mesma direção) até a linha das ameias (y 4,75) ficar a 2,5% da altura ABAIXO do topo da cabeça de Pedro (limite 3%)
    const z = MURO_H[1] + MURO_H[4] / 2 + 0.15, x0 = MURO_H[0] - MURO_H[2] / 2, x1 = MURO_H[0] + MURO_H[2] / 2, y0 = cam.position.y;
    const gap = () => { cam.updateMatrixWorld(true); const T = topoCartao('pedro'), F = rostoCartao('pedro'), E = poseCartao('pedro', 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
      let hi = -9; for (let x = x0; x <= x1; x += 0.2) { const q = proj(x, 4.75, z); if (Math.abs(q[0] - qf[0]) < r) hi = Math.max(hi, (q[1] - qt[1]) / 2); } return hi; };
    let a = -1.2, b = 3.0; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; cam.position.y = y0 + m; if (gap() < -0.025) a = m; else b = m; } cam.position.y = y0 + a; cam.updateMatrixWorld(true); }
  if (T === 'serioSorri' && em('04') && Jp) Jp.e = 'alegre';
  if (T === 'medo' && em('14') && Pp) Pp.e = 'medo';

  // ——— [128] C2, T2 e M2, levados para estes planos ———
  if (T === 'bracoMenor' && em('04') && t > 11.5 && Jp) Object.assign(Jp.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('04') && t > 11.5 && Jp) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];   // [C2 no LIMITE] o cotovelo 40,0 para dentro
    let lo = 400, hi = 520; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) lo = md; else hi = md; } Object.assign(Jp.arms, ikRamo(1, lo, 525, -1)); }
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (k, s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao(k), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 4).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = k => Math.min(...arb().children.map(m => copaFolga128(k, m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('14')) poeArb('pedro', 0);
  if (T === 'copaCabecaLimite' && em('14')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb('pedro', md); if (folgaArb('pedro') < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb('pedro', lo); }   // [T2 no LIMITE] folga 0,59
  if (T === 'maoPeito' && em('14') && Pp) Object.assign(Pp.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('14') && Pp) Object.assign(Pp.arms, ikRamo(-1, 237, 538, -1));   // [M2 no LIMITE] no canto da caixa do peito
  // ——— [129] os casos novos ———
  // W1: a câmera do 01 a 0,92 m/s (eles a 0,85): andam DE COSTAS na tela; e no LIMITE (0,89 m/s: ~0,3 px por quadro para trás, o limite da W1)
  if ((T === 'costas' || T === 'costasLimite') && em('01')) { const v = T === 'costas' ? 1.10 : 1.05, f = tt => { const al = [padX(0) - 1.265 + v * (padX(tt) - padX(0)), 1.2, -0.45]; camAt(pos(al, 0, 6.7, 0.35), al, 34, false); }; f(t); _camSpec = { a: 0, b: 3.55, f }; }   // [135] a câmera do 01 a 1,10 (e 1,05: LIMITE) da velocidade do cortejo
  // W2: Pedro anda para a DIREITA (o contrário do caminho) no 21
  if (T === 'contraMao' && em('03') && t > 8.0) { const P = ONDEp('jesus', t); mv('jesus', P[0] + 1.6 * (t - 8.0), P[1]); }   // [135] Jesus anda para a DIREITA no 03 (o caminho dele é para a esquerda, _anda.dir −1); [135 retomada] no 17 ninguém anda mais (sem _anda)
  // S1: Pedro passa para a FRENTE de Jesus no 21 (à esquerda dele na tela)
  if (T === 'segueFrente' && em('17') && t > 51.0) { _segue = { lider: 'jesus', ks: ['viuva'], desde: 50.6 }; const P = cards.jesus.m.position; mv('viuva', P.x + 0.85 * ((_anda && _anda.dir) || -1), P.z); }   // (o estado forçado: a mãe na FRENTE de Jesus, do lado para onde o caminho vai: sem _anda no 17, a regra lê dir −1)
  // D1: as duas palmas para cima abaixo do peito (as mãos em v 534, LIMITE 530) e uma só no quadril (v 604, LIMITE 600), achadas por bissecção no alvo do ik
  const vMao = (sd, u, alvo) => { let lo = 400, hi = 700; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (bracoPos({ ...SOLTO_O, ...ikBaixo(sd, u, md) }, sd).mao[1] < alvo) lo = md; else hi = md; } return ikBaixo(sd, u, lo); };
  if (T === 'ombros' && em('04') && Jp) { Object.assign(Jp.arms, vMao(-1, 110, 534), vMao(1, 490, 534)); Jp.concha = true; }
  if (T === 'ombros1' && em('04') && Jp) { Object.assign(Jp.arms, vMao(1, 490, 604)); Jp.concha = 'd'; }
  // T1: o mercador SEM a moldura; e a moldura com Pedro dentro
  if (T === 'mercFora' && em('17')) MOLDURA.visible = false;
  if (T === 'molduraMistura' && em('17')) pessoa('pedro', MC9[0] + 0.9, MC9[1] - 0.3, { e: 'serenoN', ...SOLTO_O }, '#ffffff');
  // Q1: as moedas 3D 17% maiores na troca (LIMITE 15%); paradas no ar; o rosto alegre antes de largar; as moedas sumidas da palma antes de largar
  if (T === 'moedaGrande' && em('17')) MOEDAS3.forEach(m => { if (m.visible) { m.scale.multiplyScalar(1.17); m.updateMatrixWorld(); } });
    if (T === 'moedaAlegre' && em('17') && _pose.merc && t < 44.3) _pose.merc.e = 'alegre';
  if (T === 'moedaSem' && em('17') && _pose.merc && t < 44.3) _pose.merc.moedas = null;
  // B1: o mercador deslizado até a margem dele ficar a 4,7% da borda INTERNA da moldura (LIMITE 5%): bissecção na própria medida
  const margemM = k => { const c = cards[k], q = c.q; let x0 = 1e9, x1 = -1e9;
    for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
      for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
      for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < 0.0445 || y > 1 - 0.0445) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
    return x0 - 0.0445; };
  if (T === 'molduraBorda' && em('17')) { const m = cards.merc.m, x0 = m.position.x, z0 = m.position.z, R0 = camR(); let lo = 0, hi = 1;
    for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; mv('merc', x0 - R0.x * md, z0 - R0.z * md); if (margemM('merc') > 0.047) lo = md; else hi = md; } mv('merc', x0 - R0.x * hi, z0 - R0.z * hi); }
  // R1: Pedro recua só 0,48 m (LIMITE 0,5) e recua sem baixar a cabeça (queixo 0,28: LIMITE 0,3)
  // A1: a mão de Pedro 3,2% longe do braço (LIMITE 3%); a mão no ombro (v 495: LIMITE 500); o braço esticado (cotovelo ~155°: LIMITE 150°)
  const mb0 = () => { const P = poseCartao('d3', 175, 560); Object.assign(Pp.arms, maoNoB('pedro', 1, P)); _maoBraco = { quem: 'pedro', sd: 1, outro: 'd3', P }; };   // (o estado forçado: a mão direita de Pedro no antebraço de d3)
  if (T === 'maoLonge' && em('14') && Pp) { mb0(); const o = proj(_maoBraco.P.x, _maoBraco.P.y, _maoBraco.P.z), Q = V3(o[0] + 0.064, o[1], o[2]).unproject(cam); _maoBraco.P = Q; }
  if (T === 'maoAlta' && em('14') && Pp) { mb0(); const B = poseCartao('d3', 195, 495); Object.assign(Pp.arms, maoNoB('pedro', 1, B)); _maoBraco.P = B; }
  if (T === 'bracoEsticado' && em('14') && Pp) { mb0(); Pp.arms.bendR = Math.sign(Pp.arms.bendR || 1) * 0.43; }
  // [129] o jump cut entre planos (regra 78, só no audit-faixa): no começo do 11, a câmera do FIM do 10 deslocada 25 cm de lado (~12% de deslocamento: o ramo 10–15% da regra 78)
  if (T === 'jumpCut78' && em('11') && t < 33.6) { const al = [B2 + X10 + 0.35, Y10, -0.4]; camAt(pos(al, 0, D10 - 0.1, DY10), al, 38, false); }   // [135] a câmera do FIM do 10 deslocada 35 cm de lado no começo do 11 ([135 retomada] com os valores do 10 de agora)
  // [129 revisão 2] o OLHO DESENHADO no corte: Jesus de pálpebra caída ('calmo', família "neutro" como o serenoN do 08) no começo do 09; e Pedro 'tired' no começo do 11
  //   (família "triste" como o 'sad' do 10: a regra 81 deixa passar, o olho desenhado — pálpebra pesada, sem a sobrancelha de tristeza — não)
  if (T === 'olhoCorte' && em('10') && Jp && t < 28.95) Jp.e = 'calmo';
  if (T === 'olhoSobrancelha' && em('07') && _pose.viuva && t < 17.98) _pose.viuva.e = 'tired';
  // [129 revisão 2] N1 (o "não"): Pedro SEM a palma durante "isso não vai acontecer"; e a mão de Jesus subida até v 452 (LIMITE 455: lê "psiu") em "pra trás de mim"
  if (T === 'naoSemPalma' && em('04') && Jp && t > 11.5) { _naoConta = { k: 'jesus', desde: 11.4, ate: 12.3 }; Jp.palmas = null; }   // (o estado forçado: o "não" de 129 sem a palma)
  if (T === 'naoPsiu' && em('04') && Jp && t > 11.5) { _naoConta = { k: 'jesus', desde: 11.4, ate: 12.3 }; Object.assign(Jp.arms, ikRamo(1, 330, 452, 1)); Jp.palmas = 'd'; }
  // ——— [135] a LUZ DO PAI de 129 (forçada no 09: Jesus de perto) para os casos dela ———
  if ((T === 'luzFraca' || T === 'luzHaloDentro' || T === 'luzDois') && em('09')) { _luzPai = { k: 'jesus', o: 1 }; const oL = T === 'luzFraca' ? 0.45 : 1; colunaSobre('jesus', oL); contraluz('jesus', oL);
    const P = cards.jesus.m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.3); glowT('p', P.x + d.x, 0.05, P.z + d.z, 1.6, 0.5 * oL, 1.0); }
  // ——— [135] os casos novos (V1–V9 e B1/B2/B2b de 127): os "no LIMITE" passam do limite por pouco ———
  const ndc = (P, dx) => { const o = proj(P.x, P.y, P.z); return V3(o[0] + dx, o[1], o[2]).unproject(cam); };
  if (T === 'maoSalta135' && em('09') && Jp && Math.round(t * 30) === 765) { const m = bracoPos(Jp.arms, -1).mao; Object.assign(Jp.arms, ikRamo(-1, m[0] - SALTA_U, m[1], ramoDe(Jp.arms, -1))); }   // [B1 no LIMITE] a mão esquerda salta ~5,2% num quadro (limite 5%)
  if (T === 'bracosW135' && em('04') && Jp) { const a2 = Math.PI - Math.atan(0.59); Object.assign(Jp.arms, { armR: 0.3, bendR: a2 - 0.3, armL: 0.3, bendL: a2 - 0.3 }); }
  if (T === 'punhosW135' && em('04') && Jp && t >= 11.60 && t < 11.73) Object.assign(Jp.arms, ikRamo(-1, 262, 475, -1), ikRamo(1, 338, 475, 1));   // [B2b no LIMITE] 4 quadros (limite 3)
  if (T === 'varaSolta' && em('05') && _padiola) _padiola.PE = ndc(_padiola.PE, VARA_DX);   // [V1 no LIMITE] a ponta da vara a ~2,6% da mão de am2 (limite 2,5%)
  if (T === 'varaSemCarregador' && em('05')) cards.am2.m.visible = false;
  if (T === 'padiolaSalta' && em('06') && Math.round(t * 30) === 480) { CAMA2D.m.position.copy(ndc(CAMA2D.m.position, 0.104)); CAMA2D.m.updateMatrixWorld(); }   // [V2 no LIMITE] ~5,2% num quadro (limite 5%)
  if (T === 'jovemOlhoCedo' && em('10') && _cama && t < 29.4) _cama.p.e = 'serenoN';
  if (T === 'jovemFechado' && em('10') && _cama && t > 29.6) _cama.p.e = 'reverente';
  if (T === 'jovemSentaCedo' && em('10') && _cama && t < 30.3) _cama.th = -1.38;   // [V3 no LIMITE] th −1,38 (limite −1,4)
  if (T === 'jovemMedo' && em('10') && _cama) _cama.p.e = 'medo';
  if (T === 'encostaLonge' && em('08') && _encosta) _encosta.P = ndc(_encosta.P, 0.064);   // [V5 no LIMITE] ~3,2% (limite 3%)
  if (T === 'maosSoltas' && em('16') && cards.jovem.m.visible) { cards.jovem.m.position.copy(ndc(cards.jovem.m.position, MAOS_DX)); cards.jovem.m.updateMatrixWorld(); }   // [V7 no LIMITE] ~3,2% (limite 3%)
  if (T === 'cameraCorre' && em('15')) { const f = tt => { const al = [MX + 0.51 - 0.92 * NOT_V * (tt - 43.2), 0.95, -0.6]; camAt(pos(al, 0, 6.2, 0.5), al, 40, false); }; f(t); _camSpec = { a: 43.2, b: 46.75, f }; }   // [V8 no LIMITE] 0,92 (limite 0,9)
  if (T === 'temorMedo' && em('12') && Pp) Pp.e = 'medo';
  if (T === 'temorRiso' && em('13') && _pose.a1) _pose.a1.e = 'alegre';
  // ——— [135 retomada] os casos NO LIMITE das checagens V10–V16: cada um acha, por bisseção, o ponto em que a medida passa do limite por POUCO (o mesmo cálculo da AUDIT) ———
  const camAnda = (dx, dz) => { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), F = cam.getWorldDirection(V3(0, 0, 0)); return m => { cam.position.copy(C0t).addScaledVector(R, dx * m).addScaledVector(F, -dz * m); cam.updateMatrixWorld(); return m; }; };
  const C0t = cam.position.clone();
  const vaoJovem = k => { const E = cabecaCamaTela(), C = cabecaTela(k), dx = C.px[0] - E.c[0], dy = C.px[1] - E.c[1], d = Math.hypot(dx, dy), c = dx / d, sn = dy / d;
    return d - rrRot(E, c, sn) - 1 / Math.sqrt((c * c) / (C.ax * C.ax) + (sn * sn) / (C.ay * C.ay)); };
  if (T === 'cabecaJovemLimite' && em('10') && _cama && cards.viuva.m.visible) { const P = cards.viuva.m.position.clone(), D = ptAdereco(CAMA2D, ...camaPx(300, 274, _cama.th, _cama.ki || 0)).sub(rostoCartao('viuva'));   // [V10 no LIMITE] a
    bis(m => { cards.viuva.m.position.copy(P).addScaledVector(D, m); cards.viuva.m.updateMatrixWorld(); return m; }, () => vaoJovem('viuva') / W, 0.009, 0, 1.0); }   //   mãe vem na direção da cabeça desenhada até o vão ficar em 0,9% (limite 1%)
  const sentaMed = () => { const topo = th => Math.min(...elipseCama(th, 0).map(Q => SPx(Q)[1])), y0 = topo(-1.47), y1 = topo(_cama.th), yq = SPx(ptAdereco(CAMA2D, ...camaPx(300, 700, _cama.th, 0)))[1]; return [(y0 - y1) / H, (yq - y1) / H]; };
  if (T === 'sentaPouco' && em('10') && _cama && _cama.th >= -0.1) bis(camAnda(0, 1), () => sentaMed()[0], 0.149, 0, 20);   // [V11 no LIMITE] a câmera recua até a cabeça subir 14,9% (limite 15%)
  if (T === 'sentaPequeno' && em('10') && _cama && _cama.th >= -0.1) bis(camAnda(0, 1), () => sentaMed()[1], 0.249, 0, 20);   // [V11 no LIMITE] sentado em 24,9% da altura (limite 25%)
  if (T === 'esquifeBorda' && em('05')) bis(camAnda(1, 0), () => SPx(ptAdereco(CAMA2D, 40, 1820))[0] / W, 0.049, 0, 3);   // [V12 no LIMITE] a ponta da vara a 4,9% da borda (limite 5%)
  if (T === 'barraTronco' && em('05') && cards.a1.m.visible) { const P = cards.a1.m.position.clone(), Pd = CAMA2D.m.position;   // [V13 no LIMITE] a1 atrás da padiola, descendo até UM ponto do tronco cair atrás da vara
    bis(y => { cards.a1.m.position.set(Pd.x, y, Pd.z - 0.4); cards.a1.m.updateMatrixWorld(); return y; }, () => troncoCoberto('a1') > 0 ? 1 : 0, 0.5, 1.5, -0.5); }
  if ((T === 'encostaMeia' || T === 'encostaPouca') && em('08') && _encosta && _t >= _encosta.desde) { const P0 = CAMA2D.m.position.clone(), U = V3(0, 1, 0).applyQuaternion(cam.quaternion);   // [V14b / V14 no LIMITE] a padiola sobe até
    const set = m => { CAMA2D.m.position.copy(P0).addScaledVector(U, m); CAMA2D.m.updateMatrixWorld(); return m; };                                                                         //   79% da mão à vista (limite 80%) / 1,45% (limite 1,5%)
    if (T === 'encostaMeia') bis(set, () => maoVisivelFr(_encosta.k, _encosta.sd), 0.79, 0, 0.4); else bis(set, () => maoVisivelPx(_encosta.k, _encosta.sd) / W, 0.0145, 0, 0.6); }
  if (T === 'cabecaSobre' && em('14') && cards.pedro.m.visible && cards.d3.m.visible) { const P = cards.pedro.m.position.clone();   // [V15 no LIMITE] d3 atrás de Pedro, com a cabeça meia altura acima da dele e
    const hz = () => { const A = cabecaTela('d3'), B = cabecaTela('pedro'); return { r: Math.abs(A.px[0] - B.px[0]) / (A.ax + B.ax), vao: (B.px[1] - B.ay) - (A.px[1] + A.ay), hh: A.ay + B.ay }; };   //   o centro a 0,49 da soma das larguras (limite 0,5)
    let s0 = 0; const put = (s, y) => { cards.d3.m.position.set(P.x + s, y, P.z - 0.6); cards.d3.m.updateMatrixWorld(); };
    const y = bis(y => { put(s0, y); return y; }, () => { const h = hz(); return h.vao / h.hh; }, 0.5, 0, 1.5);
    bis(s => { put(s, y); return s; }, () => hz().r, 0.49, 0, 1.0); }
  if (T === 'ruaVazia' && em('17')) cards.velho.m.visible = false;   // [V16] o velho some do último plano da rua
  if (T === 'ruaBorda' && em('17')) { const maxC = () => Math.max(...RUA17.filter(k => cards[k].m.visible).flatMap(k => [80, 520].flatMap(u => [150, 960].map(v => { const Q = poseCartao(k, u, v); return Math.abs(proj(Q.x, Q.y, Q.z)[0]); }))));
    bis(camAnda(1, 0), maxC, 1.002, 0, 2); }   // [V16 no LIMITE] a câmera anda de lado até um canto ficar 0,2% fora da tela
  if (T === 'muroPonta' && em('12') && cards.d3.m.visible) {   // [135] d3 vai para a linha câmera → PONTA da muralha curta (64 m): a quina cai atrás da cabeça dele
    quinaAtras('d3', MURO_H[0] + MURO_H[2] / 2, MURO_H[1] + MURO_H[4] / 2); }   // [135 retomada] 2 m à frente da ponta (com a câmera do alto do 12 a cabeça dele, onde estava, ficava abaixo do pé da quina)
}
const SALTA_U = 43, VARA_DX = 0.048, MAOS_DX = 0.064, POSE_U = 60;   // (os passos dos casos no LIMITE, acertados medindo: ver testes.sh)
