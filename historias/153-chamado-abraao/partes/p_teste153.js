// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/153-chamado-abraao/partes/testes.sh) — GERADO por partes/gerar_teste153.py a partir de p_teste.js (135):
//   os casos herdados levados para os planos de 153 (07 = Abrão de perto, 15,5–15,9; 13v = Abrão e Ló, 34,0–34,3; 01 = Abrão de perto, 1,0–1,6; 22 = o fim, 58,5–59,9; os cortes
//   01 → 02, 03 → 04, 06 → 07 e 13v → 14), alguns com o estado forçado (a regra continua viva sem fonte, cesto, joelho ou moeda nesta história) e os casos próprios [153] (A1–A8).
//   SEM os casos de objetos que NÃO existem aqui: a padiola e o jovem (V1–V7, V10–V14, V17), a notícia que corre (V8) e o temor (V9) de 135, as torres, a muralha e o portão
//   de 105/110 (arestaTorre, muroPonta, ameiaRente, arcoCabeca), o rosto de Jesus (jesusBravo) e o mercador/moldura de 129.
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const quinaAtras = (k, ex, ez) => { const C = cam.position, z = ez + 2, s = (z - C.z) / (ez - C.z); mv(k, C.x + s * (ex - C.x), z); };   // [135 retomada] k na linha câmera → quina (ex, ez), 2 m à frente dela: a quina cai atrás da cabeça
  const bordaD = k => { const c = cards[k], q = c.q; let x1 = -1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let b = -1;   // (o contorno DESENHADO mais à direita, como a V10 mede)
    for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) b = i; if (b < 0) continue; const P = doCartao(k, b / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const y = (1 - r[1]) / 2; if (y < 0 || y > 1) continue; x1 = Math.max(x1, (r[0] + 1) / 2); } return x1; };
  const bis = (set, med, alvo, lo, hi) => { let a = lo, b = hi; const sa = Math.sign(med(set(a)) - alvo); for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (Math.sign(med(set(m)) - alvo) === sa) a = m; else b = m; } set(b); return b; };
  const Jp = _pose.abrao, Pp = _pose.abrao, D3p = _pose.lo;   // [153] Abrão faz o papel de Jesus e de Pedro; Ló o do d3   // [129] o d3 faz o papel do d4 de 124 nos casos do grupo (o d4 não entra nesta história)
  // (gerais, herdados de 107/105/101/099/095) — Jesus de perto com a palma: o 03 ("quem o povo diz", 7,05–8,23)
  if (T === 'cortado' && em('07')) { cards.abrao.m.position.x -= 1.4; cards.abrao.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('07') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('07') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('01') && Jp && t > 1) { Object.assign(Jp.arms, ikRamo(1, 380, 520, 1)); const Pa = Jp.arms, m = bracoPos(Pa, 1).mao, s0 = ramoDe(Pa, 1); if (Math.round(t * 30) % 2) Object.assign(Pa, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('07') && Jp && Math.abs(t - 15.67) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('07')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('22')) { const f = 1 - 0.8 * ease(t, 59.2, 59.5); hemi.intensity *= f; key.intensity *= f; skyMat.uniforms.top.value.multiplyScalar(f); skyMat.uniforms.hor.value.multiplyScalar(f); }   // [153] o 22 ESCURECE no meio do plano (o brilho cai > 30 em 0,5 s)
  if (T === 'brilhoCorte' && em('07')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }   // [153] o 07 escuro: o brilho salta no corte 06 → 07
  if (T === 'cabecaFora' && em('13v')) camAt([AS[0], 0.55, AS[1] + 1.6], [AS[0], 0.35, AS[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('07') && Jp) { Jp.palmas = 'e'; _falam.push('abrao'); }   // (o estado forçado: Jesus fala no 04)
  if (T === 'fatia' && em('13v') && cards.lo.m.visible) { _foco = _foco.filter(k => k !== 'lo'); _grupo = null; const R = camR(), X0 = cards.lo.m.position.x, Z0 = cards.lo.m.position.z; bis(m => (mv('lo', X0 + m * R.x, Z0 + m * R.z), m), () => proj(cards.lo.m.position.x, 1.0, cards.lo.m.position.z)[0], 1.0, 0, 4); }   // [153] Ló (fora do _foco) com o MEIO do corpo na borda direita: meio dentro, meio fora
  if (T === 'maosDadas' && em('13v')) { const a = _maos.abrao, b = _maos.lo; if (a && b) { a[1] = a[1].clone(); a[1].y = 1.0; b[0] = V3(a[1].x + 0.03, 1.0, a[1].z); } }   // [153] (os nomes de 153) as duas mãos erguidas e juntas
  if (T === 'maoCabeca' && em('13v') && D3p) { const P = cards.abrao.m.position; mv('lo', P.x + 0.7, P.z); Object.assign(D3p.arms, ikRamo(-1, -10, 330, -1)); }
  if (T === 'bracoT' && em('07') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('13')) cards.cn1.m.visible = false;   // [153] (o grupo de 3 do 13 pede 3 à vista: ficam 2)
  if (T === 'ceuFaixa' && em('07')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('07') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('07')) _alt = 0;
  if (T === 'figRosto' && em('13v') && cards.lo.m.visible) { _foco = _foco.filter(k => k !== 'lo'); _grupo = null; const P = cards.abrao.m.position; mv('lo', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('14') && t < 36.9) { const al = [SIQ + A_X13V, 1.2, A_Z13V]; camAt(pos(al, A_YAW13V, A_D13V - 0.3, 1.1), al, F_ABERTO, false); }   // [153] a câmera do FIM do 13v no começo do 14 (Abrão nos dois)
  if (T === 'maoCai' && em('13v') && Jp && t > 36.2) Object.assign(Jp.arms, ikRamo(-1, 160, 470, -1));   // [153] a mão esquerda de Abrão ERGUIDA no fim do 13v (no começo do 14 ela está caída)
  if (T === 'poseSalta' && em('14') && Jp && t < 36.9) { const m = bracoPos(Jp.arms, 1).mao; Object.assign(Jp.arms, ikRamo(1, m[0] - POSE_U, m[1] - POSE_U, ramoDe(Jp.arms, 1))); }   // [regra 81 no LIMITE] a mão direita de Abrão anda ~85 px no corte 13v → 14
  if (T === 'surge' && em('14') && t < 36.9 && cards.abrao.m.visible) cards.abrao.m.visible = false;   // [153] Abrão some no começo do 14 e SURGE no meio do plano
  if (T === 'citadoEscondido' && em('02')) { const F = rostoCartao('sarai'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.7); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }   // [135 retomada] no 02 ("dela", 4,36–6,22): com a câmera do alto do 01 quem fica na frente do rosto da mãe fica mais LONGE da câmera que o rosto
  if (T === 'bracoEnganchado' && em('13v') && D3p) { const P = cards.abrao.m.position; mv('lo', P.x + 0.45, P.z - 0.5); Object.assign(D3p.arms, ikRamo(-1, 165, 560, -1)); }
  if (T === 'peitoBaixo' && em('01') && Jp && t > 1) { _maoPeito = { k: 'abrao', desde: 0.8 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('13v') && cards.lo.m.visible) { const F = frente(rostoCartao('lo'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('13v') && cards.lo.m.visible) cards.lo.m.material.opacity = 0.5;
  if (T === 'tinge' && em('22') && cards.abrao.m.visible) cards.abrao.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 59.1, 59.8)));
  if (T === 'tingeCorte' && em('07') && cards.abrao.m.visible) cards.abrao.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('07') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('13v') && cards.lo.m.visible) { const P = cards.abrao.m.position; mv('lo', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('13v') && cards.lo.m.visible) { const P = cards.abrao.m.position; mv('lo', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('04') && Jp) { Jp.look = 0; Jp.cabeca = 0; }   // [153] o olhar para a casa ("casa", 9,0–9,45: _olhar do 04) que não vira
  if (T === 'sentado' && em('13v') && Pp) Pp.sd = 1;
  if (T === 'figuraLuz' && em('07') && Jp) Jp.luz = true;
  if (T === 'letra' && em('07') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('07') && Jp && t > 15.6) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado num plano desta história: a regra continua viva)
  if (T === 'gotaAntes' && em('01') && Jp && t > 1) { chuvaTraco(t, 'abrao', 1.19, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'luzAntes' && em('13v')) contraluz('abrao', 1);   // (a luz divina só vale no 10, depois de 28,88)
  if (T === 'luzCedo' && em('03') && t < 6.55) contraluz('abrao', 0.5);   // [LIMITE] a luz 1 quadro ANTES de 6,55 (o começo da janela da luz do 03)
  if (T === 'bebeVinho' && em('13v') && Pp) { Pp.calice = 'd'; Pp.frente = 'd'; }
  if (T === 'rubor' && em('13v') && Pp) Pp.rubor = 1;
  if (T === 'caliceAlto' && em('13v') && Pp) { Pp.calice = 'd'; Object.assign(Pp.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('13v')) _fonte = true;
  if (T === 'jatoLonge' && em('13v') && Pp) { _fonte = true; _beber = { k: 'abrao', desde: 99 }; jatoAte(frente(maoW('abrao', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('13v') && Pp) { _fonte = true; _beber = { k: 'abrao', desde: 99 }; jatoAte(frente(maoW('abrao', 1), 0.05), t, false); Pp.concha = null; }
  if (T === 'bebeLonge' && em('13v') && Pp) { _beber = { k: 'abrao', desde: 0 }; POCA_MAO.visible = true; Pp.concha = 'd'; }
  if (T === 'bebeSeco' && em('13v') && Pp) { _beber = { k: 'abrao', desde: 0 }; POCA_MAO.visible = false; Pp.concha = 'd'; }
  if (T === 'gotaRosto' && em('13v') && Pp) _gotasMao = [rostoCartao('abrao')];
  if (T === 'vendMoeda' && em('13v') && Pp && D3p) { _semPreco = { dono: 'abrao', vend: 'lo', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = 'e'; D3p.moedas = 'e'; }
  if (T === 'moedaSome' && em('13v') && Pp && D3p) { _semPreco = { dono: 'abrao', vend: 'lo', desde: 0, ate: 99 }; Pp.moedas = null; D3p.palmas = 'e'; }
  if (T === 'semRecusa' && em('13v') && Pp && D3p) { _semPreco = { dono: 'abrao', vend: 'lo', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = null; }
  if (T === 'naoQueixo' && em('13v') && D3p) { Object.assign(D3p.arms, ikBaixo(-1, 266, 489)); D3p.palmas = 'e'; D3p.palmasK = 0.85; _nao = { k: 'lo', sd: -1 }; }
  if (T === 'cestoCheio' && em('13v')) _cestoVazio = { k: 'lo' };
  if (T === 'cestoSorri' && em('13v') && Pp) { _cestoVazio = { k: 'abrao' }; Pp.e = 'alegre'; }
  if (T === 'ouveVira' && em('13v') && Pp) { _ouve = { ks: ['abrao'], desde: 0, alvo: 'lo' }; Pp.look = -0.5; }
  if (T === 'ouveReto' && em('13v') && Pp) { _ouve = { ks: ['abrao'], desde: 0, alvo: 'lo' }; Pp.ergue = 0; Pp.cabeca = 0; }
  if (T === 'almaSem' && em('22')) _alma = { k: 'abrao', desde: 0 };   // (o estado forçado na mãe: Pedro já saiu do quadro no 17)
  if (T === 'almaFrente' && em('22')) { _alma = { k: 'abrao', desde: 0 }; brilha('abrao', 1); GLOWS.forEach(m => { if (m.userData.dono === 'abrao' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('13v') && Pp) { _come = { k: 'abrao', palavra: t }; Pp.paoMao = 'd'; Object.assign(Pp.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('13v') && Pp) { _come = { k: 'abrao', palavra: t - 0.3 }; Pp.paoMao = 'd'; Pp.paoMordido = false; }
  if (T === 'moedaDupla' && em('13v')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('abrao', 1), 0.06)); pessoa('merc', AS[0] + 1.6, AS[1] - 2.1, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('01') && t > 1) { chuvaTraco(t, 'abrao', 1.19, -1, 0.9, 4.4, 0.35, 12); const Jq = cards.abrao.m.position; _tracos.forEach((m, i) => { m.position.set(Jq.x - 0.4, 1.0 + 0.05 * i, Jq.z); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('13v') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('08')) { const x = AH[0] + 0.5 * clamp((t - 18.3) / 3.5); mv('abrao', x, AH[1]); _partida = { abrao: proj(x, 1.0, AH[1])[0] }; }   // [153] a partida encurtada para 0,5 m (a câmera FIXA do 08)
  if (T === 'gotaDisco' && em('01') && t > 1) { const Jq = cards.abrao.m.position; orbe(V3(Jq.x - 0.8, 2.0, Jq.z), 1); }
  if (T === 'bocaAntiga' && em('13v') && Pp) { Object.assign(Pp.arms, ikRamo(1, 400, 440, -1)); Pp.frente = 'd'; Pp.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('13v') && t > 34) { _come = { k: 'abrao', palavra: 99 }; migalhas(t, 34, frente(poseCartao('abrao', 300, 425), 0.12)); }   // [107] as migalhas da boca de quem come
  if (T === 'paoQueixo' && em('13v') && Pp) { paoOferta('abrao', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'abrao', O: PAO.m }; }
  if (T === 'gola' && em('01') && Jp && t > 1) { _maoPeito = { k: 'abrao', desde: 0.8 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // [110] (o ajoelhar, forçado em Pedro: ninguém se ajoelha nesta história, mas a regra continua viva)
  if (T === 'semSolas' && em('13v') && Pp) { Pp.aj = 1; Pp.solas = false; }
  if (T === 'ajoelhaBaixo' && em('13v') && Pp) { Pp.aj = 1; Pp.solas = true; }
  if (T === 'ajoelhaSalta' && em('13v') && Pp && t > 34 && t < 34.4) { _ajoelha = { k: 'abrao', a: 33.9, b: 34.5 }; Pp.aj = Math.round(t * 30) % 2 ? 1 : 0; Pp.solas = true; }
  if (T === 'sentadoFrente' && em('22') && _pose.abrao) _pose.abrao.sd = 1;
  if (T === 'bordaV10' && em('13v') && cards.lo.m.visible) { _foco = [..._foco, 'lo']; const R = camR(), X0 = cards.lo.m.position.x, Z0 = cards.lo.m.position.z; bis(m => (mv('lo', X0 + m * R.x, Z0 + m * R.z), m), () => 1 - bordaD('lo'), 0.02, 0, 4); }   // [153] Ló NOMEADO (no _foco) com o contorno a 2% da borda direita
  if (T === 'borda04' && em('13v') && cards.lo.m.visible) { _foco = [..._foco, 'lo']; const R = camR(), X0 = cards.lo.m.position.x, Z0 = cards.lo.m.position.z; bis(m => (mv('lo', X0 + m * R.x, Z0 + m * R.z), m), () => 1 - bordaD('lo'), 0.049, 0, 4); }   // [regra 156 no LIMITE] Ló nomeado até o contorno desenhado ficar a 4,9% da borda (limite 5%)
  if (T === 'cabeloMao' && em('07') && Jp) Object.assign(Jp.arms, ikBaixo(1, 352, 400));   // [153] a mão direita junto da BARBA de Abrão (regra 199)
  if (T === 'maoEncosta' && em('13v') && Pp && D3p) { const P = cards.abrao.m.position; mv('lo', P.x + 0.62, P.z); Object.assign(Pp.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'arestaPorta' && em('04')) quinaAtras('abrao', CASA_H[0] + CASA_H[2] / 2, CASA_H[1] + CASA_H[4] / 2);   // [153] a QUINA da casa de Harã (à vista no 04) atrás da cabeça de Abrão
  // [124] os casos de 124 que valem aqui
  if (T === 'luzDois' && em('01')) { const P = cards.abrao.m.position; mv('lo', P.x + 0.3, P.z - 0.3); cards.lo.m.visible = true; }   // [153] Ló posto DENTRO da coluna de luz sobre Abrão (L2: luz para UM)
  if (T === 'pedraCabeca' && em('07')) {   { PEDRA_G.visible = true; { const bb = new THREE.Box3().setFromObject(PEDRA_G), cc = bb.getCenter(V3(0, 0, 0)), Pa = cards.abrao.m.position; PEDRA_G.position.x += Pa.x - cc.x; PEDRA_G.position.z += Pa.z - 3.0 - cc.z; PEDRA_G.updateMatrixWorld(true); }   /* [153] a rocha de 135 trazida para trás de Abrão */ PEDRA_G.traverse(m => m.visible = true); const Fj0 = rostoCartao('abrao'), qf0 = proj(Fj0.x, Fj0.y, Fj0.z), x0 = PEDRA_G.position.x, cx = () => { PEDRA_G.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(PEDRA_G), c = b.getCenter(V3(0, 0, 0)); return proj(c.x, c.y, c.z)[0] - qf0[0]; };
     let lo = -30, hi = 30; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; PEDRA_G.position.x = x0 + md; if (cx() < 0) lo = md; else hi = md; } PEDRA_G.position.x = x0 + lo; PEDRA_G.updateMatrixWorld(true); }   // [135] a rocha levada para trás da cabeça de Jesus (no 04 ela fica fora do quadro)
      // [P1 no LIMITE] o topo da rocha subido até 2,5% abaixo do topo da cabeça de Jesus (limite 3%)
    const Tj = topoCartao('abrao'), qt = proj(Tj.x, Tj.y, Tj.z); let topo = -9, Vt = null; PEDRA_G.updateMatrixWorld(true); const m = PEDRA_M, g = m.geometry.attributes.position;
    const Fj = rostoCartao('abrao'), qf = proj(Fj.x, Fj.y, Fj.z), E = poseCartao('abrao', 476, 300), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
    for (let i = 0; i < g.count; i++) { const v = V3(g.getX(i), g.getY(i), g.getZ(i)).applyMatrix4(m.matrixWorld), q = proj(v.x, v.y, v.z); if (Math.abs(q[0] - qf[0]) < r && q[1] > topo) { topo = q[1]; Vt = v; } }
    if (Vt) { const alvoY = qt[1] - 0.05, d = cam.position.distanceTo(Vt), dy = (alvoY - topo) * d * Math.tan(cam.fov * Math.PI / 360); PEDRA_G.position.y += dy; PEDRA_G.updateMatrixWorld(true); } }
  // [revisão v125] os casos novos
  if (T === 'cotoveloDentro' && em('13v') && Pp && t > 34) Object.assign(Pp.arms, ikRamo(-1, 175, 687, 1));   // [C1 no LIMITE] o braço da chave com o cotovelo 23 px para DENTRO (limite 20)
  if (T === 'serioSorri' && em('07') && Jp) { _serioJ = { k: 'abrao', a: 14.87, b: 18.06 }; Jp.e = 'alegre'; }   // [153] (o estado forçado: o 07 sério)
  if (T === 'medo' && em('13v') && Pp) Pp.e = 'medo';

  // ——— [128] C2, T2 e M2, levados para estes planos ———
  if (T === 'bracoMenor' && em('07') && t > 15.5 && Jp) Object.assign(Jp.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('07') && t > 15.5 && Jp) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];   // [C2 no LIMITE] o cotovelo 40,0 para dentro
    let lo = 400, hi = 520; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) lo = md; else hi = md; } Object.assign(Jp.arms, ikRamo(1, lo, 525, -1)); }
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (k, s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao(k), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 4).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = k => Math.min(...arb().children.map(m => copaFolga128(k, m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('13v')) poeArb('abrao', 0);
  if (T === 'copaCabecaLimite' && em('13v')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb('abrao', md); if (folgaArb('abrao') < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb('abrao', lo); }   // [T2 no LIMITE] folga 0,59
  if (T === 'maoPeito' && em('13v') && Pp) Object.assign(Pp.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('13v') && Pp) Object.assign(Pp.arms, ikRamo(-1, 237, 538, -1));   // [M2 no LIMITE] no canto da caixa do peito
  // ——— [129] os casos novos ———
  // W1: a câmera do 01 a 0,92 m/s (eles a 0,85): andam DE COSTAS na tela; e no LIMITE (0,89 m/s: ~0,3 px por quadro para trás, o limite da W1)
  if ((T === 'costas' || T === 'costasLimite') && em('22')) { const v = T === 'costas' ? 1.10 : COSTAS_LIM, x0 = fim22(57.86).p[0], f = tt => { const al = [x0 + 0.12 + v * (fim22(tt).p[0] - x0), 1.2, -0.4]; camAt(pos(al, -8, A_D22, 0.4), al, F_PERTO, false); }; f(t); _camSpec = { a: 57.86, b: DUR, f }; }   // [153] W1: a câmera do 22 MAIS RÁPIDA que Abrão (de costas na tela); e no LIMITE
  // W2: Pedro anda para a DIREITA (o contrário do caminho) no 21
  if (T === 'contraMao' && em('08') && t > 19.0) { const P = abraoH(t).p; mv('abrao', P[0] - 1.6 * (t - 19.0), P[1]); }   // [153] Abrão anda para a ESQUERDA no 08 (o caminho é para a direita, _anda.dir +1)
  // S1: Pedro passa para a FRENTE de Jesus no 21 (à esquerda dele na tela)
  if (T === 'segueFrente' && em('11') && t > 26.5) { _segue = { lider: 'abrao', ks: ['sarai'], desde: 26.4 }; const P = cards.abrao.m.position; mv('sarai', P.x + 0.85, P.z); }   // [153] (o estado forçado: Sarai na FRENTE de Abrão, no 11)
  // D1: as duas palmas para cima abaixo do peito (as mãos em v 534, LIMITE 530) e uma só no quadril (v 604, LIMITE 600), achadas por bissecção no alvo do ik
  const vMao = (sd, u, alvo) => { let lo = 400, hi = 700; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (bracoPos({ ...SOLTO_O, ...ikBaixo(sd, u, md) }, sd).mao[1] < alvo) lo = md; else hi = md; } return ikBaixo(sd, u, lo); };
  if (T === 'ombros' && em('07') && Jp) { Object.assign(Jp.arms, vMao(-1, 110, 534), vMao(1, 490, 534)); Jp.concha = true; }
  if (T === 'ombros1' && em('07') && Jp) { Object.assign(Jp.arms, vMao(1, 490, 604)); Jp.concha = 'd'; }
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
  const mb0 = () => { const P = poseCartao('lo', 175, 560); Object.assign(Pp.arms, maoNoB('abrao', 1, P)); _maoBraco = { quem: 'abrao', sd: 1, outro: 'lo', P }; };   // (o estado forçado: a mão direita de Pedro no antebraço de d3)
  if (T === 'maoLonge' && em('13v') && Pp) { mb0(); const o = proj(_maoBraco.P.x, _maoBraco.P.y, _maoBraco.P.z), Q = V3(o[0] + 0.064, o[1], o[2]).unproject(cam); _maoBraco.P = Q; }
  if (T === 'maoAlta' && em('13v') && Pp) { const P = cards.abrao.m.position; mv('lo', P.x + 0.55, P.z); mb0(); const B = poseCartao('lo', 195, 470); Object.assign(Pp.arms, maoNoB('abrao', 1, B)); _maoBraco.P = B; }   // [153] Ló junto de Abrão e a mão no ombro/pescoço dele (v 470 < 500)
  if (T === 'bracoEsticado' && em('13v') && Pp) { mb0(); Pp.arms.bendR = Math.sign(Pp.arms.bendR || 1) * 0.43; }
  // [129] o jump cut entre planos (regra 78, só no audit-faixa): no começo do 11, a câmera do FIM do 10 deslocada 25 cm de lado (~12% de deslocamento: o ramo 10–15% da regra 78)
  if (T === 'jumpCut78' && em('04') && t < 8.4) { const al = [AH[0] + JC78_DX, 1.35, AH[1]]; camAt(pos(al, 12, 4.05, 0.3), al, 34, false); }   // [153] a câmera do FIM do 03 deslocada de lado no começo do 04 (o ramo 10–15% da regra 78)
  // [129 revisão 2] o OLHO DESENHADO no corte: Jesus de pálpebra caída ('calmo', família "neutro" como o serenoN do 08) no começo do 09; e Pedro 'tired' no começo do 11
  //   (família "triste" como o 'sad' do 10: a regra 81 deixa passar, o olho desenhado — pálpebra pesada, sem a sobrancelha de tristeza — não)
  if (T === 'olhoCorte' && em('02') && Jp && t < 2.55) Jp.e = 'calmo';   // [153] Abrão de pálpebra caída ('calmo', família "neutro" como o serenoN do 01) no começo do 02
  if (T === 'olhoSobrancelha' && Jp && ((em('01') && t > 2.3) || (em('02') && t < 2.55))) Jp.e = em('01') ? 'sad' : 'tired';   // [153] 'sad' no fim do 01 e 'tired' no começo do 02 (a mesma família "triste": a regra 81 deixa passar, o olho desenhado não)
  // [129 revisão 2] N1 (o "não"): Pedro SEM a palma durante "isso não vai acontecer"; e a mão de Jesus subida até v 452 (LIMITE 455: lê "psiu") em "pra trás de mim"
  if (T === 'naoSemPalma' && em('07') && Jp && t > 15.5) { _naoConta = { k: 'abrao', desde: 15.4, ate: 16.3 }; Jp.palmas = null; }   // (o estado forçado: o "não" de 129 sem a palma)
  if (T === 'naoPsiu' && em('07') && Jp && t > 15.5) { _naoConta = { k: 'abrao', desde: 15.4, ate: 16.3 }; Object.assign(Jp.arms, ikRamo(1, 330, 452, 1)); Jp.palmas = 'd'; }
  // ——— [135] a LUZ DO PAI de 129 (forçada no 09: Jesus de perto) para os casos dela ———
  if ((T === 'luzFraca' || T === 'luzHaloDentro' || T === 'luzDois') && em('01')) { _luzPai = { k: 'abrao', o: 1 }; const oL = T === 'luzFraca' ? 0.45 : 1; colunaSobre('abrao', oL); contraluz('abrao', oL);
    const P = cards.abrao.m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.3); glowT('p', P.x + d.x, 0.05, P.z + d.z, 1.6, 0.5 * oL, 1.0); }
  // ——— [135] os casos novos (V1–V9 e B1/B2/B2b de 127): os "no LIMITE" passam do limite por pouco ———
  const ndc = (P, dx) => { const o = proj(P.x, P.y, P.z); return V3(o[0] + dx, o[1], o[2]).unproject(cam); };
  if (T === 'maoSalta135' && em('01') && Jp && Math.round(t * 30) === 45) { const m = bracoPos(Jp.arms, -1).mao, r = ramoDe(Jp.arms, -1), q0 = SPx(poseCartao('abrao', ...m)); bis(dx => (Object.assign(Jp.arms, ikRamo(-1, m[0] - dx, m[1], r)), dx), () => Math.hypot(...SPx(poseCartao('abrao', ...bracoPos(Jp.arms, -1).mao)).map((v, i) => v - q0[i])) / W, 0.051, 0, 120); }   // [B1 no LIMITE] a mão esquerda salta 5,1% num quadro (limite 5%), por bisseção
  if (T === 'bracosW135' && em('07') && Jp) { const a2 = Math.PI - Math.atan(0.59); Object.assign(Jp.arms, { armR: 0.3, bendR: a2 - 0.3, armL: 0.3, bendL: a2 - 0.3 }); }
  if (T === 'punhosW135' && em('07') && Jp && t >= 15.6 && t < 15.73) Object.assign(Jp.arms, ikRamo(-1, 262, 475, -1), ikRamo(1, 338, 475, 1));   // [B2b no LIMITE] 4 quadros (limite 3)
  // ——— [135 retomada] os casos NO LIMITE das checagens V10–V16: cada um acha, por bisseção, o ponto em que a medida passa do limite por POUCO (o mesmo cálculo da AUDIT) ———
  const camAnda = (dx, dz) => { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), F = cam.getWorldDirection(V3(0, 0, 0)); return m => { cam.position.copy(C0t).addScaledVector(R, dx * m).addScaledVector(F, -dz * m); cam.updateMatrixWorld(); return m; }; };
  const C0t = cam.position.clone();
  const vaoJovem = k => { const E = cabecaCamaTela(), C = cabecaTela(k), dx = C.px[0] - E.c[0], dy = C.px[1] - E.c[1], d = Math.hypot(dx, dy), c = dx / d, sn = dy / d;
    return d - rrRot(E, c, sn) - 1 / Math.sqrt((c * c) / (C.ax * C.ax) + (sn * sn) / (C.ay * C.ay)); };
  const sentaMed = () => { const topo = th => Math.min(...elipseCama(th, 0).map(Q => SPx(Q)[1])), y0 = topo(-1.47), y1 = topo(_cama.th), yq = SPx(ptAdereco(CAMA2D, ...camaPx(300, 700, _cama.th, 0)))[1]; return [(y0 - y1) / H, (yq - y1) / H]; };
  if (T === 'cabecaSobre' && em('13v') && cards.abrao.m.visible && cards.lo.m.visible) { const P = cards.abrao.m.position.clone();   // [V15 no LIMITE] d3 atrás de Pedro, com a cabeça meia altura acima da dele e
    const hz = () => { const A = cabecaTela('lo'), B = cabecaTela('abrao'); return { r: Math.abs(A.px[0] - B.px[0]) / (A.ax + B.ax), vao: (B.px[1] - B.ay) - (A.px[1] + A.ay), hh: A.ay + B.ay }; };   //   o centro a 0,49 da soma das larguras (limite 0,5)
    let s0 = 0; const put = (s, y) => { cards.lo.m.position.set(P.x + s, y, P.z - 0.6); cards.lo.m.updateMatrixWorld(); };
    const y = bis(y => { put(s0, y); return y; }, () => { const h = hz(); return h.vao / h.hh; }, 0.5, 0, 1.5);
    bis(s => { put(s, y); return s; }, () => hz().r, 0.49, 0, 1.0); }
  if (T === 'ruaVazia' && em('21')) { _fimLugar = { ks: CARAV }; cards.lo.m.visible = false; }   // [V16, o estado forçado no 21] Ló some do último plano do caminho
  if (T === 'ruaBorda' && em('21')) { _fimLugar = { ks: CARAV }; const maxC = () => Math.max(...CARAV.filter(k => cards[k].m.visible).flatMap(k => [80, 520].flatMap(u => [150, 960].map(v => { const Q = poseCartao(k, u, v); return Math.abs(proj(Q.x, Q.y, Q.z)[0]); }))));
    bis(camAnda(1, 0), maxC, 1.002, 0, 2); }   // [V16 no LIMITE] a câmera anda de lado até um canto ficar 0,2% fora da tela
  // ——— [153] os casos próprios (A1–A8): os "no LIMITE" passam do limite por POUCO (a medida achada por bisseção, com o mesmo cálculo da AUDIT) ———
  const LD = _luzDeus;
  if ((T === 'luzRedonda' || T === 'luzRedondaLimite') && em('03') && LD && t > 7.2) { const r = T === 'luzRedonda' ? 1.0 : LUZ_ALONG * 0.99; LD.pcs.forEach(m => { m.scale.y = m.scale.x * r; m.updateMatrixWorld(); }); }   // [A1 no LIMITE] 1,98× a largura (limite 2×)
  if ((T === 'luzDentro' || T === 'luzDentroLimite') && em('03') && LD && t > 7.2) LD.S = V3(T === 'luzDentro' ? 0.5 : 0.99, 0.9, LD.S.clone().project(cam).z).unproject(cam);   // [A1 no LIMITE] a origem 1% DENTRO da borda
  if ((T === 'luzFrente' || T === 'luzFrenteLimite') && em('03') && LD && t > 7.2) { const F = cam.getWorldDirection(V3(0, 0, 0)), dk = profCam(cards.abrao.m.position), alvo = T === 'luzFrente' ? -0.2 : 0.099;
    LD.pcs.forEach(m => { m.position.addScaledVector(F, alvo - (profCam(m.position) - dk)); m.updateMatrixWorld(); }); }   // [A1 no LIMITE] as peças 0,099 m atrás do cartão (limite 0,1)
  if ((T === 'semReacao' || T === 'semReacaoLimite') && em('03') && Jp && t > 7.5) Jp.look = T === 'semReacao' ? 0 : REAGE_LOOK - 0.01;   // [A2 no LIMITE] look 0,39 para o lado da luz (limite 0,4)
  if ((T === 'luzFraca153' || T === 'luzFraca153Limite') && em('03') && LD && t > 7.2) { const o0 = LD.pcs.map(m => m.material.opacity), set = f => { LD.pcs.forEach((m, i) => m.material.opacity = o0[i] * f); return f; };
    if (T === 'luzFraca153') set(0.15); else bis(set, () => deltaPool('d'), LUZ_GANHO - 0.9, 0.02, 1.0); }   // [A3 no LIMITE] a luz apagada até o ganho ficar em ~39,1 (limite 40; com 39,5 o log arredondava para "40 < 40")
  if (T === 'altarDesce' && em('16') && t > 43.0 && _altar) { altar(ALTAR1, 7); _altar.n = 7; }   // [A4] o altar perde duas pedras depois de pronto
  const medPedra = () => { const k = _pedra.k, a = mTela(k, -1), b = mTela(k, 1), p = SPx(_pedra.P); return Math.hypot((a[0] + b[0]) / 2 - p[0], (a[1] + b[1]) / 2 - p[1]) / W; };
  if (T === 'pedraLonge' && em('16') && _pedra) { const P0 = _pedra.P.clone(); bis(dx => { _pedra.P = ndc(P0, dx); PEDRA_MAO.position.copy(_pedra.P); return dx; }, medPedra, MAO_PEDRA + 0.001, 0, 0.3); }   // [A4 no LIMITE] a pedra a 3,1% do meio das mãos (limite 3%)
  if (T === 'altarDesceLimite' && em('16') && t > 43.0 && _altar) { altar(ALTAR1, 8); _altar.n = 8; }   // [A4 no LIMITE] o altar perde UMA pedra só (a menor queda possível: 9 → 8)
  if (T === 'pedraMuito' && em('16') && _pedra) { _pedra.P = ndc(_pedra.P, 0.12); PEDRA_MAO.position.copy(_pedra.P); }   // [A4] a pedra bem longe das mãos (~6% da largura)
  if (T === 'pedraMuito19' && em('19') && _pedra) { _pedra.P = ndc(_pedra.P, 0.12); PEDRA_MAO.position.copy(_pedra.P); }   // [A4 no 19 refeito] a pedra longe das mãos no 2º altar
  if (T === 'pedraLonge19' && em('19') && _pedra) { const P0 = _pedra.P.clone(); bis(dx => { _pedra.P = ndc(P0, dx); PEDRA_MAO.position.copy(_pedra.P); return dx; }, medPedra, MAO_PEDRA + 0.001, 0, 0.3); }   // [A4 no LIMITE, 19] 3,1% (limite 3%)
  // [A9 · revisão 1] os altares e a pilha INTEIROS a ≥ 5% das bordas: a câmera do plano deslocada de lado (o objeto vai para a borda)
  const camLado = m0 => { const R = camR(), P0 = cam.position.clone(); return m => { cam.position.copy(P0).addScaledVector(R, m); cam.updateMatrixWorld(); return m; }; };
  if (T === 'altarBorda' && em('16')) camLado()(-0.6);   // [A9] o 1º altar cortado pela borda direita
  if (T === 'altarBordaLimite' && em('16')) bis(camLado(), () => { const m = margemObj(ALTAR1.G); return m === null ? -1 : m; }, OBJ_BORDA - 0.001, 0, -1.0);   // [A9 no LIMITE] o altar a 4,9% da borda (limite 5%)
  if (T === 'pilhaBorda' && em('16')) camLado()(0.6);   // [A9] a PILHA cortada pela borda esquerda
  if (T === 'altar2Borda' && em('20')) camLado()(-0.9);   // [A9] o 2º altar cortado pela borda no 20
  if (T === 'tendaDesce' && em('18') && t > 47.6) { TENDA.scale.y = 1 - 0.3 * ease(t, 47.6, 47.9); TENDA.updateMatrixWorld(true); }   // [A5] a tenda BAIXA depois de armada
  if (T === 'tendaDesceLimite' && em('18') && t > 47.6) { TENDA.scale.y = 1 - 1e-5 * (Math.round(t * 30) - 1428); TENDA.updateMatrixWorld(true); }   // [A5 no LIMITE] baixa 0,00001 por quadro (a tolerância é 0,000001)
  const medCorda = () => { const a = mTela(_tenda.dono, _tenda.sd), p = SPx(_tenda.mao); return Math.hypot(a[0] - p[0], a[1] - p[1]) / W; };
  if (T === 'cordaLonge' && em('18') && _tenda) { const M0 = _tenda.mao.clone(); bis(dx => { _tenda.mao = ndc(M0, dx); corda(TOPO_MASTRO(), _tenda.mao); return dx; }, medCorda, MAO_CORDA + 0.001, 0, 0.3); }   // [A5 no LIMITE] a ponta da corda a 3,1% da mão (limite 3%)
  if (T === 'cordaMuito' && em('18') && _tenda && _tenda.mao) { _tenda.mao = ndc(_tenda.mao, 0.12); corda(TOPO_MASTRO(), _tenda.mao); }   // [A5] a ponta da corda bem longe da mão (~6% da largura)
  if ((T === 'andaNoLugar' || T === 'andaNoLugarLimite') && em('22')) { const v = T === 'andaNoLugar' ? 0 : ANDA_MIN - 0.01, P = fim22(57.86).p; mv('abrao', P[0] + v * (t - 57.86), P[1]); }   // [A6 no LIMITE] 0,39 m/s com o passo (limite 0,4)
  if (T === 'peleIgual' && em('13')) _peles = { cn1: ELENCO.cn2.pele, cn3: ELENCO.cn2.pele };   // [A7] os três cananeus com a MESMA pele
  if (T === 'peleIgualLimite' && em('13')) { const l2 = lumaHex(ELENCO.cn2.pele); _peles = { cn1: new THREE.Color(ELENCO.cn2.pele).multiplyScalar((l2 - (PELE_DIF - 0.1)) / l2) }; }   // [A7 no LIMITE] a pele de cn1 só 11,9 mais escura que a de cn2 (limite 12)
  if ((T === 'luzNaoChega' || T === 'luzNaoChegaLimite') && em('15') && _luzChao && t > 40.4) { const P = cards.abrao.m.position, d = T === 'luzNaoChega' ? 1.5 : LUZ_PES + 0.01; _luzChao.P = V3(P.x - d, 0.06, P.z); }   // [A8 no LIMITE] a frente da luz a 0,31 m dos pés (limite 0,3)
}
const SALTA_U = 43, POSE_U = 60, COSTAS_LIM = 1.025, JC78_DX = 0.17;   // (os passos dos casos no LIMITE, acertados medindo: ver testes.sh)
