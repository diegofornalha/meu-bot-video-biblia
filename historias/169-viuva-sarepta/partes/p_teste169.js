// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/169-viuva-sarepta/partes/testes.sh) — GERADO por partes/gerar_teste169.py a partir de p_teste153.js:
//   os casos herdados levados para os planos de 169 (06 = Elias de perto, 15,5–15,9; 16 = Elias e a viúva, 44,5–44,8; 15 = Elias de perto, 41,0–41,6; 27 = a mãe e o filho, 73,0–74,4;
//   os cortes 01 → 02, 05 → 06, 16 → 17), alguns com o estado forçado (a regra continua viva sem fonte, cesto, joelho, luz ou moeda nesta história) e os casos próprios [169] (S1–S9).
//   SEM: luzCedo (o limite da janela da luz divina do 03 de 153; aqui não há luz divina) e os casos próprios de 153 (A1–A8: luz, altar, tenda, pedra, corda).
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const quinaAtras = (k, ex, ez) => { const C = cam.position, z = ez + 2, s = (z - C.z) / (ez - C.z); mv(k, C.x + s * (ex - C.x), z); };   // [135 retomada] k na linha câmera → quina (ex, ez), 2 m à frente dela: a quina cai atrás da cabeça
  const bordaD = k => { const c = cards[k], q = c.q; let x1 = -1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let b = -1;   // (o contorno DESENHADO mais à direita, como a V10 mede)
    for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) b = i; if (b < 0) continue; const P = doCartao(k, b / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const y = (1 - r[1]) / 2; if (y < 0 || y > 1) continue; x1 = Math.max(x1, (r[0] + 1) / 2); } return x1; };
  const bis = (set, med, alvo, lo, hi) => { let a = lo, b = hi; const sa = Math.sign(med(set(a)) - alvo); for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (Math.sign(med(set(m)) - alvo) === sa) a = m; else b = m; } set(b); return b; };
  const J = _pose.elias ? 'elias' : 'viuva', Jp = _pose[J], Pp = _pose.elias, D3p = _pose.viuva;   // [169] J = Elias onde ele está (06, 15, 16), a viúva no 01/02/27; D3p (o Ló de 153) = a viúva
  // (gerais, herdados de 107/105/101/099/095) — Jesus de perto com a palma: o 03 ("quem o povo diz", 7,05–8,23)
  if (T === 'cortado' && em('06')) { cards[J].m.position.x -= 1.4; cards[J].m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('06') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('06') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('15') && Jp && t > 41) { Object.assign(Jp.arms, ikRamo(1, 380, 520, 1)); const Pa = Jp.arms, m = bracoPos(Pa, 1).mao, s0 = ramoDe(Pa, 1); if (Math.round(t * 30) % 2) Object.assign(Pa, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('06') && Jp && Math.abs(t - 15.67) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('06')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('27')) { const f = 1 - 0.8 * ease(t, 73.7, 74); hemi.intensity *= f; key.intensity *= f; skyMat.uniforms.top.value.multiplyScalar(f); skyMat.uniforms.hor.value.multiplyScalar(f); }   // [153] o 22 ESCURECE no meio do plano (o brilho cai > 30 em 0,5 s)
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }   // [169] o 06 escuro: o brilho salta no corte 05 → 06
  if (T === 'cabecaFora' && em('16')) camAt([E2[0], 0.55, E2[1] + 1.6], [E2[0], 0.35, E2[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('06') && Jp) { Jp.palmas = 'e'; _falam.push(J); }   // (o estado forçado: Jesus fala no 04)
  if (T === 'fatia' && em('16') && cards.viuva.m.visible) { _foco = _foco.filter(k => k !== 'viuva'); _grupo = null; const R = camR(), X0 = cards.viuva.m.position.x, Z0 = cards.viuva.m.position.z; bis(m => (mv('viuva', X0 + m * R.x, Z0 + m * R.z), m), () => proj(cards.viuva.m.position.x, 1.0, cards.viuva.m.position.z)[0], 1.0, 0, 4); }   // [153] Ló (fora do _foco) com o MEIO do corpo na borda direita: meio dentro, meio fora
  if (T === 'maosDadas' && em('16')) { const a = _maos[J], b = _maos.viuva; if (a && b) { a[1] = a[1].clone(); a[1].y = 1.0; b[0] = V3(a[1].x + 0.03, 1.0, a[1].z); } }   // [153] (os nomes de 153) as duas mãos erguidas e juntas
  if (T === 'maoCabeca' && em('16') && D3p) { const P = cards[J].m.position; mv('viuva', P.x + 0.7, P.z); Object.assign(D3p.arms, ikRamo(-1, -10, 330, -1)); }
  if (T === 'bracoT' && em('06') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('25')) cards.filho.m.visible = false;   // [169] (o grupo de 3 do 25 pede 3 à vista: ficam 2)
  if (T === 'ceuFaixa' && em('06')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('06') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('06')) _alt = 0;
  if (T === 'figRosto' && em('16') && cards.viuva.m.visible) { _foco = _foco.filter(k => k !== 'viuva'); _grupo = null; const P = cards[J].m.position; mv('viuva', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('17') && t < 46.4) { const al = [SAR - 0.72, 0.95, -3.7]; camAt(pos(al, 6, 7.15, 0.4), al, F_ABERTO, false); }   // [169] a câmera do FIM do 16 no começo do 17 (Elias nos dois)
  if (T === 'maoCai' && em('16') && Pp && t > 45.7) Object.assign(Pp.arms, ikRamo(-1, 160, 470, -1));   // [169] a mão esquerda de Elias ERGUIDA no fim do 16 (no começo do 17 ela está caída)
  if (T === 'poseSalta' && em('17') && Pp && t < 46.4) { const m = bracoPos(Pp.arms, 1).mao; Object.assign(Pp.arms, ikRamo(1, m[0] - POSE_U, m[1] - POSE_U, ramoDe(Pp.arms, 1))); }   // [regra 81 no LIMITE] a mão direita de Elias anda no corte 16 → 17
  if (T === 'surge' && em('17') && t < 46.4 && cards.elias.m.visible) cards.elias.m.visible = false;   // [169] Elias some no começo do 17 e SURGE no meio do plano
  if (T === 'citadoEscondido' && em('05')) { const F = rostoCartao('viuva'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.7); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }   // [169] no 05 ("ela", 12,78–13,02): um figurante posto na frente do rosto da viúva
  if (T === 'bracoEnganchado' && em('16') && D3p) { const P = cards[J].m.position; mv('viuva', P.x + 0.45, P.z - 0.5); Object.assign(D3p.arms, ikRamo(-1, 165, 560, -1)); }
  if (T === 'peitoBaixo' && em('15') && Jp && t > 41) { _maoPeito = { k: J, desde: 40.8 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('16') && cards.viuva.m.visible) { const F = frente(rostoCartao('viuva'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('16') && cards.viuva.m.visible) cards.viuva.m.material.opacity = 0.5;
  if (T === 'tinge' && em('27') && cards[J].m.visible) cards[J].m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 73.6, 74.3)));
  if (T === 'tingeCorte' && em('06') && cards.elias.m.visible) cards.elias.m.material.color.set('#7a6a70');   // [169] o rosto de Elias muda de cor no corte 05 → 06
  if (T === 'maoBarba' && em('06') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('16') && cards.viuva.m.visible) { const P = cards[J].m.position; mv('viuva', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('16') && cards.viuva.m.visible) { const P = cards[J].m.position; mv('viuva', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('05') && _pose.elias) { _pose.elias.look = 0; _pose.elias.cabeca = 0; }   // [169] o "vê" (12,55–12,9: _olhar do 05) que não vira
  if (T === 'sentado' && em('16') && Pp) Pp.sd = 1;
  if (T === 'figuraLuz' && em('06') && Jp) Jp.luz = true;
  if (T === 'letra' && em('06') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('06') && Jp && t > 15.6) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado num plano desta história: a regra continua viva)
  if (T === 'gotaAntes' && em('15') && Jp && t > 41) { chuvaTraco(t, J, 41.19, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'luzAntes' && em('16')) contraluz(J, 1);   // (a luz divina só vale no 10, depois de 28,88)
  if (T === 'bebeVinho' && em('16') && Pp) { Pp.calice = 'd'; Pp.frente = 'd'; }
  if (T === 'rubor' && em('16') && Pp) Pp.rubor = 1;
  if (T === 'caliceAlto' && em('16') && Pp) { Pp.calice = 'd'; Object.assign(Pp.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('16')) _fonte = true;
  if (T === 'jatoLonge' && em('16') && Pp) { _fonte = true; _beber = { k: J, desde: 99 }; jatoAte(frente(maoW(J, 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('16') && Pp) { _fonte = true; _beber = { k: J, desde: 99 }; jatoAte(frente(maoW(J, 1), 0.05), t, false); Pp.concha = null; }
  if (T === 'bebeLonge' && em('16') && Pp) { _beber = { k: J, desde: 0 }; POCA_MAO.visible = true; Pp.concha = 'd'; }
  if (T === 'bebeSeco' && em('16') && Pp) { _beber = { k: J, desde: 0 }; POCA_MAO.visible = false; Pp.concha = 'd'; }
  if (T === 'gotaRosto' && em('16') && Pp) _gotasMao = [rostoCartao(J)];
  if (T === 'vendMoeda' && em('16') && Pp && D3p) { _semPreco = { dono: J, vend: 'viuva', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = 'e'; D3p.moedas = 'e'; }
  if (T === 'moedaSome' && em('16') && Pp && D3p) { _semPreco = { dono: J, vend: 'viuva', desde: 0, ate: 99 }; Pp.moedas = null; D3p.palmas = 'e'; }
  if (T === 'semRecusa' && em('16') && Pp && D3p) { _semPreco = { dono: J, vend: 'viuva', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = null; }
  if (T === 'naoQueixo' && em('16') && D3p) { Object.assign(D3p.arms, ikBaixo(-1, 266, 489)); D3p.palmas = 'e'; D3p.palmasK = 0.85; _nao = { k: 'viuva', sd: -1 }; }
  if (T === 'cestoCheio' && em('16')) _cestoVazio = { k: 'viuva' };
  if (T === 'cestoSorri' && em('16') && Pp) { _cestoVazio = { k: J }; Pp.e = 'alegre'; }
  if (T === 'ouveVira' && em('16') && Pp) { _ouve = { ks: [J], desde: 0, alvo: 'viuva' }; Pp.look = -0.5; }
  if (T === 'ouveReto' && em('16') && Pp) { _ouve = { ks: [J], desde: 0, alvo: 'viuva' }; Pp.ergue = 0; Pp.cabeca = 0; }
  if (T === 'almaSem' && em('27')) _alma = { k: J, desde: 0 };   // (o estado forçado na mãe: Pedro já saiu do quadro no 17)
  if (T === 'almaFrente' && em('27')) { _alma = { k: J, desde: 0 }; brilha(J, 1); GLOWS.forEach(m => { if (m.userData.dono === J && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('16') && Pp) { _come = { k: J, palavra: t }; Pp.paoMao = 'd'; Object.assign(Pp.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('16') && Pp) { _come = { k: J, palavra: t - 0.3 }; Pp.paoMao = 'd'; Pp.paoMordido = false; }
  if (T === 'moedaDupla' && em('16')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW(J, 1), 0.06)); pessoa('merc', E2[0] + 1.6, E2[1] - 2.1, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('15') && t > 41) { chuvaTraco(t, J, 41.19, -1, 0.9, 4.4, 0.35, 12); const Jq = cards[J].m.position; _tracos.forEach((m, i) => { m.position.set(Jq.x - 0.4, 1.0 + 0.05 * i, Jq.z); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('16') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('08')) { const x = VP[0] + 0.5 * clamp((t - 20.3) / 3.9); mv('viuva', x, VP[1]); _partida = { viuva: proj(x, 1.0, VP[1])[0] }; }   // [169] a partida encurtada para 0,5 m (a câmera FIXA do 08)
  if (T === 'gotaDisco' && em('15') && t > 41) { const Jq = cards[J].m.position; orbe(V3(Jq.x - 0.8, 2.0, Jq.z), 1); }
  if (T === 'bocaAntiga' && em('16') && Pp) { Object.assign(Pp.arms, ikRamo(1, 400, 440, -1)); Pp.frente = 'd'; Pp.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('16') && t > 44.5) { _come = { k: J, palavra: 99 }; migalhas(t, 44.5, frente(poseCartao(J, 300, 425), 0.12)); }   // [107] as migalhas da boca de quem come
  if (T === 'paoQueixo' && em('16') && Pp) { paoOferta(J, '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: J, O: PAO.m }; }
  if (T === 'gola' && em('15') && Jp && t > 41) { _maoPeito = { k: J, desde: 40.8 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // [110] (o ajoelhar, forçado em Pedro: ninguém se ajoelha nesta história, mas a regra continua viva)
  if (T === 'semSolas' && em('16') && Pp) { Pp.aj = 1; Pp.solas = false; }
  if (T === 'ajoelhaBaixo' && em('16') && Pp) { Pp.aj = 1; Pp.solas = true; }
  if (T === 'ajoelhaSalta' && em('16') && Pp && t > 44.5 && t < 44.9) { _ajoelha = { k: J, a: 44.4, b: 45 }; Pp.aj = Math.round(t * 30) % 2 ? 1 : 0; Pp.solas = true; }
  if (T === 'sentadoFrente' && em('27') && _pose[J]) _pose[J].sd = 1;
  if (T === 'bordaV10' && em('16') && cards.viuva.m.visible) { _foco = [..._foco, 'viuva']; const R = camR(), X0 = cards.viuva.m.position.x, Z0 = cards.viuva.m.position.z; bis(m => (mv('viuva', X0 + m * R.x, Z0 + m * R.z), m), () => 1 - bordaD('viuva'), 0.02, 0, 4); }   // [153] Ló NOMEADO (no _foco) com o contorno a 2% da borda direita
  if (T === 'borda04' && em('16') && cards.viuva.m.visible) { _foco = [..._foco, 'viuva']; const R = camR(), X0 = cards.viuva.m.position.x, Z0 = cards.viuva.m.position.z; bis(m => (mv('viuva', X0 + m * R.x, Z0 + m * R.z), m), () => 1 - bordaD('viuva'), 0.049, 0, 4); }   // [regra 156 no LIMITE] Ló nomeado até o contorno desenhado ficar a 4,9% da borda (limite 5%)
  if (T === 'cabeloMao' && em('06') && Jp) Object.assign(Jp.arms, ikBaixo(1, 352, 400));   // [153] a mão direita junto da BARBA de Abrão (regra 199)
  if (T === 'maoEncosta' && em('16') && Pp && D3p) { const P = cards[J].m.position; mv('viuva', P.x + 0.62, P.z); Object.assign(Pp.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'arestaPorta' && em('04')) quinaAtras('elias', PORTA_X + 1.0, MURO_Z + 0.72 + 0.03);   // [169] a QUINA do vão da PORTA DA CIDADE (à vista no 04) atrás da cabeça de Elias
  // [124] os casos de 124 que valem aqui
  if (T === 'luzDois' && em('09')) { const P = cards.elias.m.position; mv('viuva', P.x + 0.3, P.z - 0.3); cards.viuva.m.visible = true; }   // [169] a viúva posta DENTRO da coluna de luz sobre Elias (L2: luz para UM)
  if (T === 'pedraCabeca' && em('06')) {   { PEDRA_G.visible = true; { const bb = new THREE.Box3().setFromObject(PEDRA_G), cc = bb.getCenter(V3(0, 0, 0)), Pa = cards[J].m.position; PEDRA_G.position.x += Pa.x - cc.x; PEDRA_G.position.z += Pa.z - 3.0 - cc.z; PEDRA_G.updateMatrixWorld(true); }   /* [153] a rocha de 135 trazida para trás de Abrão */ PEDRA_G.traverse(m => m.visible = true); const Fj0 = rostoCartao(J), qf0 = proj(Fj0.x, Fj0.y, Fj0.z), x0 = PEDRA_G.position.x, cx = () => { PEDRA_G.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(PEDRA_G), c = b.getCenter(V3(0, 0, 0)); return proj(c.x, c.y, c.z)[0] - qf0[0]; };
     let lo = -30, hi = 30; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; PEDRA_G.position.x = x0 + md; if (cx() < 0) lo = md; else hi = md; } PEDRA_G.position.x = x0 + lo; PEDRA_G.updateMatrixWorld(true); }   // [135] a rocha levada para trás da cabeça de Jesus (no 04 ela fica fora do quadro)
      // [P1 no LIMITE] o topo da rocha subido até 2,5% abaixo do topo da cabeça de Jesus (limite 3%)
    const Tj = topoCartao(J), qt = proj(Tj.x, Tj.y, Tj.z); let topo = -9, Vt = null; PEDRA_G.updateMatrixWorld(true); const m = PEDRA_M, g = m.geometry.attributes.position;
    const Fj = rostoCartao(J), qf = proj(Fj.x, Fj.y, Fj.z), E = poseCartao(J, 476, 300), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
    for (let i = 0; i < g.count; i++) { const v = V3(g.getX(i), g.getY(i), g.getZ(i)).applyMatrix4(m.matrixWorld), q = proj(v.x, v.y, v.z); if (Math.abs(q[0] - qf[0]) < r && q[1] > topo) { topo = q[1]; Vt = v; } }
    if (Vt) { const alvoY = qt[1] - 0.05, d = cam.position.distanceTo(Vt), dy = (alvoY - topo) * d * Math.tan(cam.fov * Math.PI / 360); PEDRA_G.position.y += dy; PEDRA_G.updateMatrixWorld(true); } }
  // [revisão v125] os casos novos
  if (T === 'cotoveloDentro' && em('16') && Pp && t > 44.5) Object.assign(Pp.arms, ikRamo(-1, 175, 687, 1));   // [C1 no LIMITE] o braço da chave com o cotovelo 23 px para DENTRO (limite 20)
  if (T === 'serioSorri' && em('06') && Jp) { _serioJ = { k: 'elias', a: 14.15, b: 16.7 }; Jp.e = 'alegre'; }   // [169] (o estado forçado: o 06 sério)
  if (T === 'medo' && em('16') && Pp) Pp.e = 'medo';

  // ——— [128] C2, T2 e M2, levados para estes planos ———
  if (T === 'bracoMenor' && em('06') && t > 15.5 && Jp) Object.assign(Jp.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('06') && t > 15.5 && Jp) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];   // [C2 no LIMITE] o cotovelo 40,0 para dentro
    let lo = 400, hi = 520; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) lo = md; else hi = md; } Object.assign(Jp.arms, ikRamo(1, lo, 525, -1)); }
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (k, s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao(k), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 4).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = k => Math.min(...arb().children.map(m => copaFolga128(k, m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('16')) poeArb(J, 0);
  if (T === 'copaCabecaLimite' && em('16')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(J, md); if (folgaArb(J) < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(J, lo); }   // [T2 no LIMITE] folga 0,59
  if (T === 'maoPeito' && em('16') && Pp) Object.assign(Pp.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('16') && Pp) Object.assign(Pp.arms, ikRamo(-1, 237, 538, -1));   // [M2 no LIMITE] no canto da caixa do peito
  // ——— [129] os casos novos ———
  // W1: a câmera do 01 a 0,92 m/s (eles a 0,85): andam DE COSTAS na tela; e no LIMITE (0,89 m/s: ~0,3 px por quadro para trás, o limite da W1)
  if ((T === 'costas' || T === 'costasLimite') && em('08')) { const v = T === 'costas' ? 1.10 : COSTAS_LIM, x0 = viuvaP(20.3).p[0], f = tt => { const al = [x0 + 0.5 + v * (viuvaP(tt).p[0] - x0), 1.0, -3.9]; camAt(pos(al, 0, 6.6, 0.6), al, F_ABERTO, false); }; f(t); _camSpec = { a: 19.6, b: 21.4, f }; }   // [169] W1: a câmera do 08 ANDA mais rápido que a viúva (de costas na tela); e no LIMITE
  // W2: Pedro anda para a DIREITA (o contrário do caminho) no 21
  if (T === 'contraMao' && em('08') && t > 20.4) { const P = viuvaP(t).p; mv('viuva', P[0] - 1.6 * (t - 20.4), P[1]); }   // [169] a viúva anda para a ESQUERDA no 08 (o caminho é para a direita, _anda.dir +1)
  // S1: Pedro passa para a FRENTE de Jesus no 21 (à esquerda dele na tela)
  if (T === 'segueFrente' && em('16') && t > 44.4) { _segue = { lider: 'elias', ks: ['viuva'], desde: 44.3 }; const P = cards.elias.m.position; mv('viuva', P.x - 0.85, P.z); }   // [169] (o estado forçado: a viúva na FRENTE de Elias, no 16: sem _anda, o caminho é para a esquerda)
  // D1: as duas palmas para cima abaixo do peito (as mãos em v 534, LIMITE 530) e uma só no quadril (v 604, LIMITE 600), achadas por bissecção no alvo do ik
  const vMao = (sd, u, alvo) => { let lo = 400, hi = 700; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (bracoPos({ ...SOLTO_O, ...ikBaixo(sd, u, md) }, sd).mao[1] < alvo) lo = md; else hi = md; } return ikBaixo(sd, u, lo); };
  if (T === 'ombros' && em('06') && Jp) { Object.assign(Jp.arms, vMao(-1, 110, 534), vMao(1, 490, 534)); Jp.concha = true; }
  if (T === 'ombros1' && em('06') && Jp) { Object.assign(Jp.arms, vMao(1, 490, 604)); Jp.concha = 'd'; }
  // T1: o mercador SEM a moldura; e a moldura com Pedro dentro
  // Q1: as moedas 3D 17% maiores na troca (LIMITE 15%); paradas no ar; o rosto alegre antes de largar; as moedas sumidas da palma antes de largar
  // B1: o mercador deslizado até a margem dele ficar a 4,7% da borda INTERNA da moldura (LIMITE 5%): bissecção na própria medida
  const margemM = k => { const c = cards[k], q = c.q; let x0 = 1e9, x1 = -1e9;
    for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
      for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
      for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < 0.0445 || y > 1 - 0.0445) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
    return x0 - 0.0445; };
  // R1: Pedro recua só 0,48 m (LIMITE 0,5) e recua sem baixar a cabeça (queixo 0,28: LIMITE 0,3)
  // A1: a mão de Pedro 3,2% longe do braço (LIMITE 3%); a mão no ombro (v 495: LIMITE 500); o braço esticado (cotovelo ~155°: LIMITE 150°)
  const mb0 = () => { const P = poseCartao('viuva', 175, 560); Object.assign(Pp.arms, maoNoB(J, 1, P)); _maoBraco = { quem: J, sd: 1, outro: 'viuva', P }; };   // (o estado forçado: a mão direita de Pedro no antebraço de d3)
  if (T === 'maoLonge' && em('16') && Pp) { mb0(); const o = proj(_maoBraco.P.x, _maoBraco.P.y, _maoBraco.P.z), Q = V3(o[0] + 0.064, o[1], o[2]).unproject(cam); _maoBraco.P = Q; }
  if (T === 'maoAlta' && em('16') && Pp) { const P = cards.elias.m.position; mv('viuva', P.x + 0.55, P.z); mb0(); const B = poseCartao('viuva', 195, 470); Object.assign(Pp.arms, maoNoB('elias', 1, B)); _maoBraco.P = B; }   // [169] a viúva junto de Elias e a mão no ombro/pescoço dela (v 470 < 500)
  if (T === 'bracoEsticado' && em('16') && Pp) { mb0(); Pp.arms.bendR = Math.sign(Pp.arms.bendR || 1) * 0.43; }
  // [129] o jump cut entre planos (regra 78, só no audit-faixa): no começo do 11, a câmera do FIM do 10 deslocada 25 cm de lado (~12% de deslocamento: o ramo 10–15% da regra 78)
  if (T === 'jumpCut78' && em('02') && t < 3.2) { const al = [H_R[0] + JC78_DX, 1.3, H_R[1]]; camAt(pos(al, -3, 3.15, 0.1), al, 34, true); }   // [169] a câmera do FIM do 01 deslocada de lado no começo do 02 (o ramo 10–15% da regra 78; spec = true: no 1º quadro do plano nuvensDoPlano() repõe a câmera de _camSpec)
  // [129 revisão 2] o OLHO DESENHADO no corte: Jesus de pálpebra caída ('calmo', família "neutro" como o serenoN do 08) no começo do 09; e Pedro 'tired' no começo do 11
  //   (família "triste" como o 'sad' do 10: a regra 81 deixa passar, o olho desenhado — pálpebra pesada, sem a sobrancelha de tristeza — não)
  if (T === 'olhoCorte' && em('16') && Pp && t < 43.89) Pp.e = 'calmo';   // [169] Elias de pálpebra caída ('calmo', família "neutro"?) no começo do 16 — ver testes.sh
  if (T === 'olhoSobrancelha' && _pose.viuva && ((em('01') && t > 2.55) || (em('02') && t < 2.97))) _pose.viuva.e = em('01') ? 'sad' : 'tired';   // [169] 'sad' no fim do 01 e 'tired' no começo do 02 (a mesma família "triste": a regra 81 deixa passar, o olho desenhado não)
  // [129 revisão 2] N1 (o "não"): Pedro SEM a palma durante "isso não vai acontecer"; e a mão de Jesus subida até v 452 (LIMITE 455: lê "psiu") em "pra trás de mim"
  if (T === 'naoSemPalma' && em('06') && Jp && t > 15.5) { _naoConta = { k: J, desde: 15.4, ate: 16.3 }; Jp.palmas = null; }   // (o estado forçado: o "não" de 129 sem a palma)
  if (T === 'naoPsiu' && em('06') && Jp && t > 15.5) { _naoConta = { k: J, desde: 15.4, ate: 16.3 }; Object.assign(Jp.arms, ikRamo(1, 330, 452, 1)); Jp.palmas = 'd'; }
  // ——— [135] a LUZ DO PAI de 129 (forçada no 09: Jesus de perto) para os casos dela ———
  if ((T === 'luzFraca' || T === 'luzHaloDentro' || T === 'luzDois') && em('09')) { _luzPai = { k: J, o: 1 }; const oL = T === 'luzFraca' ? 0.45 : 1; colunaSobre(J, oL); contraluz(J, oL);
    const P = cards[J].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.3); glowT('p', P.x + d.x, 0.05, P.z + d.z, 1.6, 0.5 * oL, 1.0); }
  // ——— [135] os casos novos (V1–V9 e B1/B2/B2b de 127): os "no LIMITE" passam do limite por pouco ———
  const ndc = (P, dx) => { const o = proj(P.x, P.y, P.z); return V3(o[0] + dx, o[1], o[2]).unproject(cam); };
  if (T === 'maoSalta135' && em('15') && Jp && Math.round(t * 30) === 1245) { const m = bracoPos(Jp.arms, -1).mao, r = ramoDe(Jp.arms, -1), q0 = SPx(poseCartao(J, ...m)); bis(dx => (Object.assign(Jp.arms, ikRamo(-1, m[0] - dx, m[1], r)), dx), () => Math.hypot(...SPx(poseCartao(J, ...bracoPos(Jp.arms, -1).mao)).map((v, i) => v - q0[i])) / W, 0.051, 0, 120); }   // [B1 no LIMITE] a mão esquerda salta 5,1% num quadro (limite 5%), por bisseção
  if (T === 'bracosW135' && em('06') && Jp) { const a2 = Math.PI - Math.atan(0.59); Object.assign(Jp.arms, { armR: 0.3, bendR: a2 - 0.3, armL: 0.3, bendL: a2 - 0.3 }); }
  if (T === 'punhosW135' && em('06') && Jp && t >= 15.6 && t < 15.73) Object.assign(Jp.arms, ikRamo(-1, 262, 475, -1), ikRamo(1, 338, 475, 1));   // [B2b no LIMITE] 4 quadros (limite 3)
  // ——— [135 retomada] os casos NO LIMITE das checagens V10–V16: cada um acha, por bisseção, o ponto em que a medida passa do limite por POUCO (o mesmo cálculo da AUDIT) ———
  const camAnda = (dx, dz) => { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), F = cam.getWorldDirection(V3(0, 0, 0)); return m => { cam.position.copy(C0t).addScaledVector(R, dx * m).addScaledVector(F, -dz * m); cam.updateMatrixWorld(); return m; }; };
  const C0t = cam.position.clone();
  const vaoJovem = k => { const E = cabecaCamaTela(), C = cabecaTela(k), dx = C.px[0] - E.c[0], dy = C.px[1] - E.c[1], d = Math.hypot(dx, dy), c = dx / d, sn = dy / d;
    return d - rrRot(E, c, sn) - 1 / Math.sqrt((c * c) / (C.ax * C.ax) + (sn * sn) / (C.ay * C.ay)); };
  const sentaMed = () => { const topo = th => Math.min(...elipseCama(th, 0).map(Q => SPx(Q)[1])), y0 = topo(-1.47), y1 = topo(_cama.th), yq = SPx(ptAdereco(CAMA2D, ...camaPx(300, 700, _cama.th, 0)))[1]; return [(y0 - y1) / H, (yq - y1) / H]; };
  if (T === 'cabecaSobre' && em('16') && cards[J].m.visible && cards.viuva.m.visible) { const P = cards[J].m.position.clone();   // [V15 no LIMITE] d3 atrás de Pedro, com a cabeça meia altura acima da dele e
    const hz = () => { const A = cabecaTela('viuva'), B = cabecaTela(J); return { r: Math.abs(A.px[0] - B.px[0]) / (A.ax + B.ax), vao: (B.px[1] - B.ay) - (A.px[1] + A.ay), hh: A.ay + B.ay }; };   //   o centro a 0,49 da soma das larguras (limite 0,5)
    let s0 = 0; const put = (s, y) => { cards.viuva.m.position.set(P.x + s, y, P.z - 0.6); cards.viuva.m.updateMatrixWorld(); };
    const y = bis(y => { put(s0, y); return y; }, () => { const h = hz(); return h.vao / h.hh; }, 0.5, 0, 1.5);
    bis(s => { put(s, y); return s; }, () => hz().r, 0.49, 0, 1.0); }
  if (T === 'ruaVazia' && em('27')) { _fimLugar = { ks: ['viuva', 'filho'] }; cards.filho.m.visible = false; }   // [V16, o estado forçado no 27] o menino some do último plano
  if (T === 'ruaBorda' && em('27')) { _fimLugar = { ks: ['viuva', 'filho'] }; const maxC = () => Math.max(...['viuva', 'filho'].filter(k => cards[k].m.visible).flatMap(k => [80, 520].flatMap(u => [150, 960].map(v => { const Q = poseCartao(k, u, v); return Math.abs(proj(Q.x, Q.y, Q.z)[0]); }))));
    bis(camAnda(1, 0), maxC, 1.002, 0, 2); }   // [V16 no LIMITE] a câmera anda de lado até um canto ficar 0,2% fora da tela
  // ——— [169] os casos próprios (S1–S9): cada regra com o caso que FALHA e o caso NO LIMITE (passa do limite por POUCO, achado por bisseção com o mesmo cálculo da AUDIT) ———
  const dePx = (px, py, z) => V3(px / W * 2 - 1, 1 - py / H * 2, z).unproject(cam);   // (o ponto do mundo no pixel (px, py) da tela, na profundidade z do NDC)
  const camLado169 = () => { const R = camR(), P0 = cam.position.clone(); return m => { cam.position.copy(P0).addScaledVector(R, m); cam.updateMatrixWorld(); return m; }; };
  // S1 · o pote nas mãos (12, depois de erguido): levado 12% da largura para o lado; e NO LIMITE (3,1% do meio das mãos; limite 3%)
  const medSolto = () => { const k = _segObj.k, a = mTela(k, -1), b = mTela(k, 1), p = SPx(_segObj.C); return Math.hypot((a[0] + b[0]) / 2 - p[0], (a[1] + b[1]) / 2 - p[1]) / W; };
  const levaPote = dx => { const q = SPx(_segObj.C0 || (_segObj.C0 = _segObj.C.clone())), Q = dePx(q[0] + dx * W, q[1], _segObj.C0.clone().project(cam).z); POTE.position.add(Q.clone().sub(_segObj.C)); POTE.updateMatrixWorld(true); _segObj.C = Q; return dx; };
  if (T === 'objSolto' && em('12') && _segObj && t > 31.7) levaPote(0.12);
  if (T === 'objSoltoLimite' && em('12') && _segObj && t > 31.7) bis(levaPote, medSolto, MAO_OBJ + 0.001, 0, 0.2);
  // S2 · os objetos do banco (19): a câmera de lado até o pote sair pela borda; e NO LIMITE (4,9% da borda; limite 5%)
  const margemTodos = () => { const ms = OBJS169().map(([, G]) => margemObj(G)).filter(m => m !== null); return ms.length ? Math.min(...ms) : -1; };
  if (T === 'objBorda' && em('19')) camLado169()(0.6);
  if (T === 'objBordaLimite' && em('19')) bis(camLado169(), margemTodos, OBJ_BORDA - 0.001, 0, 0.6);
  // S3 · o pote pousado no banco (19) erguido 5 cm; e NO LIMITE (2,1 cm; limite 2 cm)
  if (T === 'objAr' && em('19')) { POTE.position.y += 0.05; POTE.updateMatrixWorld(true); }
  if (T === 'objArLimite' && em('19')) { POTE.position.y += 0.021; POTE.updateMatrixWorld(true); }
  // S4 · o pote CHEIO antes do milagre (19) e VAZIO depois dos dias (23); e NO LIMITE (0,21 > 0,2; 0,89 < 0,9)
  if (T === 'poteCheio' && em('19')) poteNivel(1.0);
  if (T === 'poteCheioLimite' && em('19')) poteNivel(POTE_POUCO + 0.01);
  if (T === 'poteVazio' && em('23')) poteNivel(0.12);
  if (T === 'poteVazioLimite' && em('23')) poteNivel(POTE_CHEIO - 0.01);
  // S5 · o azeite (24, o fio descendo): deitado na tela; NO LIMITE (69% vertical; limite 70%); o bico junto do rosto; NO LIMITE (1 cm dentro); o fio que não chega; NO LIMITE (2,1 cm)
  const fioPx = v => { const a = SPx(_fio.bico), L = 0.08 * H; _fio.fim = dePx(a[0] + L * Math.sqrt(1 - v * v), a[1] + L * v, _fio.bico.clone().project(cam).z); };
  if (T === 'azeiteDeitado' && em('24') && _fio) fioPx(0.2);
  if (T === 'azeiteDeitadoLimite' && em('24') && _fio) fioPx(FIO_VERT - 0.01);
  const bicoA = dd => { const F = rostoCartao(_fio.k), d = frente(F, 0.3).sub(F).normalize(); _fio.bico = F.clone().addScaledVector(d, dd); };
  if (T === 'bicoRosto' && em('24') && _fio) bicoA(0.2);
  if (T === 'bicoRostoLimite' && em('24') && _fio) bicoA(BICO_ROSTO * cards[_fio.k].m.scale.x - 0.01);
  if (T === 'azeiteNaoChega' && em('24') && _fio && _fio.chega) _fio.fim = _fio.alvo.clone().add(V3(0, 0.06, 0));
  if (T === 'azeiteNaoChegaLimite' && em('24') && _fio && _fio.chega) _fio.fim = _fio.alvo.clone().add(V3(0, FIO_CHEGA + 0.001, 0));
  // S6 · o céu do 22 (a troca de dia): cinza; e NO LIMITE (o céu desbotado até max−min ficar 24,9 numa altura; limite 25)
  const ceu0 = () => (skyMat.userData.c0 = skyMat.userData.c0 && skyMat.userData.t0 === t ? skyMat.userData.c0 : (skyMat.userData.t0 = t, [skyMat.uniforms.top.value.clone(), skyMat.uniforms.hor.value.clone()]));
  const desbota = f => { const [a, b] = ceu0(); for (const [u, c] of [[skyMat.uniforms.top, a], [skyMat.uniforms.hor, b]]) { const l = 0.299 * c.r + 0.587 * c.g + 0.114 * c.b; u.value.setRGB(l + (c.r - l) * f, l + (c.g - l) * f, l + (c.b - l) * f); } return f; };
  const mmCeu = () => Math.min(...[0, 0.25, 0.5, 0.75, 1].map(fr => { const c = ceuEm(fr), r = c.r * 255, g = c.g * 255, b = c.b * 255, l = 0.299 * r + 0.587 * g + 0.114 * b; return l < 230 ? Math.max(r, g, b) - Math.min(r, g, b) : 999; }));
  if (T === 'ceuCinza' && em('22')) desbota(0.05);
  if (T === 'ceuCinzaLimite' && em('22')) bis(desbota, mmCeu, CEU_MM - 0.1, 1, 0);
  // S7 · o TELEPORTE no corte 16 → 17: a câmera do fim do 16 no começo do 17 e Elias posto 0,9 m de lado; e NO LIMITE (10,05% de lugar; limite 10%)
  const camFim16 = () => { const al = [SAR - 0.72, 0.95, -3.7]; camAt(pos(al, 6, 7.45, 0.4), al, F_ABERTO, true); };   // (spec = true: no 1º quadro do plano nuvensDoPlano() repõe a câmera de _camSpec; sem isso a câmera do teste some no quadro do corte)
  const tpMed = () => { cards.elias.m.rotation.set(0, yawDe(cards.elias.m), 0); cards.elias.m.updateMatrixWorld(); const P = _tp169, B = tpFoto169(), a = P && P.ks.elias, b = B.ks.elias; return a && b ? Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2) : 0; };
  if (T === 'teleporte' && em('17') && t < 46.0) { camFim16(); mv('elias', E2[0] + 0.9, E2[1]); }
  if (T === 'teleporteLimite' && em('17') && t < 46.0 && _tp169 && _tp169.cena !== _cena) { camFim16(); bis(dx => (mv('elias', E2[0] + dx, E2[1]), dx), tpMed, TP_POS + 0.0005, 0, 0.9); }
  // S8 · a viúva com o passo e PARADA no 08; e NO LIMITE (0,39 m/s; limite 0,4)
  if ((T === 'andaNoLugar' || T === 'andaNoLugarLimite') && em('08') && t > 20.4) { const v = T === 'andaNoLugar' ? 0 : ANDA_MIN - 0.01; mv('viuva', VP[0] + v * (t - 20.4), VP[1]); }
  // S9 · os três do 25 com a MESMA pele; e NO LIMITE (a pele do menino só 11,9 mais clara que a da mãe; limite 12)
  if (T === 'peleIgual' && em('25')) _peles = { elias: ELENCO.viuva.pele, filho: ELENCO.viuva.pele };
  if (T === 'peleIgualLimite' && em('25')) { const l2 = lumaHex(ELENCO.viuva.pele); _peles = { filho: new THREE.Color(ELENCO.viuva.pele).multiplyScalar((l2 + (PELE_DIF - 0.1)) / l2) }; }
  // (regra 78 NO LIMITE) a câmera do fim do 01 deslocada de lado no começo do 02 até o deslocamento ficar logo abaixo de 15% (o ramo 10–15% da regra 78 ainda acusa)
  if (T === 'jumpCut78Limite' && em('02') && t < 3.2) { const al = [H_R[0] + JC78_LIM, 1.3, H_R[1]]; camAt(pos(al, -3, 3.15, 0.1), al, 34, true); }
  // (regra 68 dos objetos parados) o objeto do banco que ficaria CORTADO pela borda fica à vista mesmo assim: a S2 acusa (o caso propCortado está no p_render169.js: bancoProps)
}
const SALTA_U = 43, POSE_U = 60, COSTAS_LIM = 1.045, JC78_DX = 0.13, JC78_LIM = 0.162;   // (os passos dos casos no LIMITE, acertados medindo: ver testes.sh)
