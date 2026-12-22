// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/146-ezequiel18-caminho/partes/testes.sh): os gerais herdados de 142/132/127/122/115/110/107
//   ADAPTADOS aos planos desta história (o close de Ezequiel é o 04, o meio corpo dele o 03, o povo o 02, o jump cut 18 → 19, a luz visível no 22 e no 07),
//   alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor ou fé nesta história), e os novos [146] NO LIMITE no fim (regra 140):
//   QUEIXA (P1), DEDO (D1), LONGE (L1), PELE (PL1), CORAÇÃO NOVO (NV1). Saíram: o N1 (de costas, com a regra) e o luzAntes (no lugar dele o L1 'longeGlow')
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, cards[k].m.position.y, z); cards[k].m.updateMatrixWorld(); };
  const J = _pose.ezequiel, C1 = _pose.cort1, Pv = _pose.pv2, P3 = _pose.cort2, Hm = _pose.homem, Im = _pose.impio;
  const JX = cards.ezequiel.m.position;
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const vaoPara = alvo => { for (let i = 0; i < 3; i++) { const v = vaoCabecas('cort1', 'pv2'), ppm = fPx() / cam.position.distanceTo(cards.pv2.m.position), P = cards.pv2.m.position.clone().addScaledVector(camR(), (alvo * W - v) / ppm); mv('pv2', P.x, P.z); } };
  // (gerais, herdados: o close de Ezequiel é o 04, o meio corpo o 03; o povo é o 02)
  if (T === 'cortado' && em('04')) { cards.ezequiel.m.position.x -= 1.4; cards.ezequiel.m.updateMatrixWorld(); }
  if (T === 'citado' && em('03')) _foco = [];
  if (T === 'antebracoX' && em('04') && J) Object.assign(J.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('04') && J) Object.assign(J.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('04') && J && t > 10.5) { J.arms = { ...(J.arms || SOLTO_O), ...ikBaixo(1, 470, 560) }; const P = J.arms, m = bracoPos(P, 1).mao, s0 = ramoDe(P, 1); if (Math.round(t * 30) % 2) Object.assign(P, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('04') && J && Math.abs(t - 11.1) < 0.05) J.blink = true;   // [146] o piscar em cima de "caminho" (10,98–11,40)
  if (T === 'fala' && em('04')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('02')) { hemi.intensity *= 1 + 4 * ease(t, 2.7, 3); key.intensity *= 1 + 4 * ease(t, 2.7, 3); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('16')) camAt([EZP[0], 0.55, EZP[1] + 1.6], [EZP[0], 0.35, EZP[1] - 1], 40, false);   // [146] o close de Ezequiel do 16
  if (T === 'palmaVertical' && em('04') && J) { J.palmas = 'e'; if (!_falam.includes('ezequiel')) _falam.push('ezequiel'); }
  if (T === 'fatia' && em('02') && cards.pv2.m.visible) { _foco = _foco.filter(k => k !== 'pv2'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.pv2.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('pv2', P.x, cards.pv2.m.position.z); }
  if (T === 'maosDadas' && em('02')) { const a = _maos.cort1, b = _maos.pv2; if (a && b) { a[0] = V3(a[0].x, 0.85, a[0].z); b[1] = V3(a[0].x - 0.03, 0.85, a[0].z); } }
  if (T === 'maoCabeca' && em('02') && C1) { const P = cards.pv2.m.position; mv('cort1', P.x - 0.7, P.z); Object.assign(C1.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('04') && J) Object.assign(J.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('02')) cards.pv2.m.visible = false;   // [146] o 02 pede os 3 do povo inteiros: some pv2 → só 2 (o limite é 3)
  if (T === 'ceuFaixa' && em('02')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('04') && J) { Object.assign(J.arms, ikRamo(1, 340, 470, 1)); J.palmas = 'd'; J.palmasK = 1; }
  if (T === 'altZero' && em('04')) _alt = 0;
  if (T === 'figRosto' && em('02') && cards.pv2.m.visible) { _foco = _foco.filter(k => k !== 'pv2'); _grupo = null; const P = cards.cort1.m.position; mv('pv2', P.x + 0.05, P.z - 0.4); }
  // [146] a câmera do FIM do 18 (Ezequiel de meio corpo) no começo do 19 (o close dele): o mesmo ângulo e tamanho, o corte 18 → 19 vira jump cut
  const cam18 = () => { const al = [EZP[0], 1.1, EZP[1]]; camAt(pos(al, -52, 5.3, 0.3), al, 38); };
  if (T === 'jumpCut' && em('19') && t < 44.1) cam18();
  if (T === 'maoCai' && em('18') && J && t > 43.3) Object.assign(J.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 18 (no 19 ela está baixa)
  if (T === 'poseSalta' && em('19') && J && t < 44.0) Object.assign(J.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));   // as mãos saltam para os lados nos 1ºs quadros do 19
  if (T === 'surge' && em('02') && t < 3 && cards.pv2.m.visible) cards.pv2.m.visible = false;
  if (T === 'citadoEscondido' && em('03')) { const F = rostoCartao('ezequiel'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('02') && C1 && Pv) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.5, P.z - 0.4); Object.assign(C1.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('cort1', ...bracoPos(C1.arms, 1).cot), m = uvVis('pv2', Cw); Object.assign(Pv.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && em('19') && J) { _maoPeito = { k: 'ezequiel', desde: 44.8 }; Object.assign(J.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('02') && cards.pv2.m.visible) { const F = frente(rostoCartao('pv2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('02') && cards.pv2.m.visible) cards.pv2.m.material.opacity = 0.5;
  if (T === 'tinge' && em('02') && cards.pv2.m.visible) cards.pv2.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 2.6, 3.3)));
  if (T === 'tingeCorte' && em('19') && cards.ezequiel.m.visible) cards.ezequiel.m.material.color.set('#7a6a70');   // Ezequiel muda de cor no corte 18 → 19
  if (T === 'maoBarba' && em('04') && J) Object.assign(J.arms, ikRamo(1, 440, 360, ramoDe(J.arms, 1)));
  if (T === 'cabeca12' && em('02') && cards.pv2.m.visible) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('02') && cards.pv2.m.visible) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('03') && J) { J.look = 0; J.cabeca = 0; }   // [146] o VIRA de Ezequiel (7,45–7,95) sem virar
  if (T === 'sentado' && em('03') && J) J.sd = 1;
  if (T === 'figuraLuz' && em('04') && J) J.luz = true;
  if (T === 'letra' && em('04') && J) J.decreto = true;
  if (T === 'maoMeio' && em('04') && J && t > 10.5) Object.assign(J.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de Ezequiel do 04 ou no povo do 02: a regra continua viva)
  if (T === 'gotaAntes' && em('04') && J && t > 10.4) { chuvaTraco(t, 'ezequiel', 10.6, -1, 0.9, 10.8, 0.35, 12); J.concha = null; }
  if (T === 'darSalta' && em('04') && t > 10.4 && t < 10.7) { MOEDA_LEAD.position.copy(frente(maoW('ezequiel', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('ezequiel', -1), 0.06), palavra: 10.7, desde: 10.3, dono: null, recebe: 'ezequiel' }; }
  if (T === 'receberSemConcha' && em('04') && J && t > 10.4 && t < 10.9) { MOEDA_LEAD.position.copy(frente(maoW('ezequiel', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('ezequiel', -1), 0.06), palavra: 10.7, desde: 10.3, dono: null, recebe: 'ezequiel' }; J.concha = null; }
  if (T === 'luzCedo' && em('01') && t < 0.02) feixeChao(LUZ_P, FEIXE_O, 1, 1);   // [146] a luz no 01 ANTES de "deus" (0,02): só o quadro 0
  if (T === 'bebeVinho' && em('02') && C1) { C1.calice = 'd'; C1.frente = 'd'; }
  if (T === 'rubor' && em('02') && C1) C1.rubor = 1;
  if (T === 'caliceAlto' && em('02') && C1) { C1.calice = 'd'; Object.assign(C1.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('02')) _fonte = true;
  if (T === 'jatoLonge' && em('02') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('02') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05), t, false); C1.concha = null; }
  if (T === 'bebeLonge' && em('02') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = true; C1.concha = 'd'; }
  if (T === 'bebeSeco' && em('02') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = false; C1.concha = 'd'; }
  if (T === 'gotaRosto' && em('02') && C1) _gotasMao = [rostoCartao('cort1')];
  if (T === 'vendMoeda' && em('02') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = 'e'; Pv.moedas = 'e'; }
  if (T === 'moedaSome' && em('02') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = null; Pv.palmas = 'e'; }
  if (T === 'semRecusa' && em('02') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = null; }
  if (T === 'naoQueixo' && em('02') && Pv) { Object.assign(Pv.arms, ikBaixo(-1, 266, 489)); Pv.palmas = 'e'; Pv.palmasK = 0.85; _nao = { k: 'pv2', sd: -1 }; }
  if (T === 'cestoCheio' && em('02')) _cestoVazio = { k: 'pv2' };
  if (T === 'cestoSorri' && em('02') && C1) { _cestoVazio = { k: 'cort1' }; C1.e = 'alegre'; }
  // [146] no 17 quem OUVE é o povo (Ezequiel fala fora do quadro): pv2 ouvindo cort1, que fica à esquerda dele — olhando para longe / sem erguer nem inclinar
  if (T === 'ouveVira' && em('17') && Pv) { _ouve = { ks: ['pv2'], desde: 0, alvo: 'cort1' }; Pv.look = 0.5; }
  if (T === 'ouveReto' && em('17') && Pv) { _ouve = { ks: ['pv2'], desde: 0, alvo: 'cort1' }; Pv.look = -0.5; Pv.ergue = 0; Pv.cabeca = 0; }
  if (T === 'almaSem' && em('02')) _alma = { k: 'pv2', desde: 0 };
  if (T === 'almaFrente' && em('02')) { _alma = { k: 'pv2', desde: 0 }; brilha('pv2', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pv2' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'moedaDupla' && em('02')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('cort1', 1), 0.06)); pessoa('merc', POVO.pv2[0] + 0.6, -0.9, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('04') && t > 10.4) { chuvaTraco(t, 'ezequiel', 10.6, -1, 0.9, 10.8, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(JX.x - 0.4, JX.y + 1.0 + 0.05 * i, JX.z); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('02') && C1) Object.assign(C1.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && _cena.startsWith('07b')) { const px = ss => { const [x, z] = noCaminho(ss); return proj(x, 1.0, z)[0]; }, x0 = px(-1.5); let a = -1.5, b = 1.6;   // [146] NO LIMITE: a ida do justo encurtada até cruzar 32,5% da largura (0,65 em NDC; o limite é 1/3)
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (Math.abs(px(m) - x0) < 0.65) a = m; else b = m; }
    const [x, z] = noCaminho(lerp(-1.5, a, clamp((t - 17.15) / 1.5))); mv('homem', x, z); _partida = { homem: proj(x, 1.0, z)[0] }; }
  if (T === 'gotaDisco' && em('04') && t > 10.4) orbe(V3(JX.x - 0.8, JX.y + 2.0, JX.z), 1);
  if (T === 'bocaAntiga' && em('02') && C1) { Object.assign(C1.arms, ikRamo(1, 400, 440, -1)); C1.frente = 'd'; C1.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('02') && t > 2.8) { _come = { k: 'cort1', palavra: 99 }; migalhas(t, 2.8, frente(poseCartao('cort1', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && em('02') && C1) { paoOferta('cort1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'cort1', O: PAO.m }; }
  if (T === 'gola' && em('19') && J) { _maoPeito = { k: 'ezequiel', desde: 44.8 }; Object.assign(J.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha/senta é pv2 do 06)
  if (T === 'semSolas' && em('02') && Pv) { Pv.aj = 1; Pv.solas = false; camAt(pos([POVO.pv2[0], 0.6, POVO.pv2[1]], -8, 3.0, 2.6), [POVO.pv2[0], 0.6, POVO.pv2[1]], 34, false); }
  if (T === 'ajoelhaBaixo' && em('02') && Pv) { Pv.aj = 1; Pv.solas = true; }
  if (T === 'ajoelhaSalta' && em('02') && Pv && t > 2.8 && t < 3.3) { Pv.aj = Math.round(t * 30) % 2 ? 1 : 0; Pv.solas = true; _ajoelha = { k: 'pv2' }; }
  if (T === 'sentadoFrente' && em('02') && Pv) Pv.sd = 1;
  if (T === 'bordaV10' && em('02') && cards.pv2.m.visible) { const c = cards.pv2, q = c.q, P0 = c.m.position.clone(), R = camR();   // [146] NO LIMITE: o contorno DESENHADO de pv2 a 4,9% da borda direita (o limite é 5%), por bisseção com a mesma medida da V10
    const x1 = () => { let m = -1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let b = -1; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) b = i; if (b < 0) continue; const P = doCartao('pv2', b / q - 100, v), r = proj(P.x, P.y, P.z); m = Math.max(m, (r[0] + 1) / 2); } return m; };
    let a = -1.5, b = 1.5; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; mv('pv2', P0.x + R.x * m, P0.z + R.z * m); if (1 - x1() > 0.049) a = m; else b = m; } mv('pv2', P0.x + R.x * a, P0.z + R.z * a); }
  if (T === 'cabeloMao' && em('02') && Pv) Object.assign(Pv.arms, ikBaixo(-1, 150, 360), ikBaixo(1, 450, 360));   // as mãos junto do VÉU de pv2 (regra 199)
  if (T === 'maoEncosta' && em('02') && C1 && Pv) { const P = cards.pv2.m.position; mv('cort1', P.x - 0.62, P.z); Object.assign(C1.arms, ikRamo(1, 660, 560, 1)); }
  // (C1 herdada de 107: o CLAMOR, com o estado forçado no 19 — nesta história ninguém clama: a regra continua viva)
  if (T === 'clamorSorri' && em('19') && J) { _clamor = { k: 'ezequiel', desde: 0 }; J.e = 'alegre'; }
  if (T === 'clamorErgue' && em('19') && J) { _clamor = { k: 'ezequiel', desde: 0 }; J.e = 'falaChoque'; Object.assign(J.arms, ikBaixo(-1, -24, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'silencioFala' && em('04') && J) { _silencio = { k: 'ezequiel', a: 0, b: 99 }; J.e = 'falaCalmo'; }
  if (T === 'empurra' && em('02') && C1) { _despacha = { k: 'cort1', desde: 0, ate: 99 }; C1.palmas = 'e'; }
  if (T === 'feSemSorriso' && em('04') && J) { _fe = { k: 'ezequiel', desde: 0 }; J.e = 'serenoN'; J.concha = 'e'; }
  if (T === 'jumpCut78' && em('19') && t < 44.1) cam18();   // a câmera do FIM do 18: o corte 18 → 19 vira jump cut (só no audit-faixa: regra 78)
  // (de 115, adaptados)
  if (T === 'altVisivel' && em('02') && cards.pv2.m.visible) altPara('pv2', 0.24);   // pv2 do grupo NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('02') && C1) { _grupo = null; _foco = ['pv2']; altPara('cort1', 0.24); C1.e = t > 2.6 ? 'ri' : 'serenoN'; }   // cort1 (fora do foco) REAGE com 24% (no limite)
  if (T === 'festaSemSorriso' && em('02') && Pv) { _festa = { ks: ['pv2', 'cort1'], desde: 0 }; Pv.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('02') && C1) { _festa = { ks: ['pv2', 'cort1'], desde: 0 }; Pv.e = 'alegre'; C1.e = 'alegre'; Object.assign(C1.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'cochichoEncosta' && em('02') && cards.pv2.m.visible) { _cochicha = { ks: ['cort1', 'pv2'], desde: 0 }; vaoPara(0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('02') && cards.pv2.m.visible) { _cochicha = { ks: ['cort1', 'pv2'], desde: 0 }; vaoPara(0.053); }   // 5,3% (> 5%)
  if (T === 'virilha' && em('04') && J && t > 10.49 && t < 10.61) Object.assign(J.arms, ikRamo(1, 404, 616, 1));
  if (T === 'virilhaJuntas' && em('04') && J && t > 10.49 && t < 10.54) Object.assign(J.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'pupilaAlta' && em('04') && J) J.cima = 0.31;
  // (de 122/127/132: a luz do Senhor, o feixe, o braço do peito, o T, a mão no peito — o plano da luz à vista é o 22, na praça, com o povo e Ezequiel)
  if (T === 'luzFraca' && em('22') && t > 52.0) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);
    const ps = POOLS.p.filter(m => m.visible), o0 = ps.map(m => m.material.opacity), poe = f => ps.forEach((m, i) => m.material.opacity = o0[i] * f); let a = 0, b = 1;
    for (let i = 0; i < 14; i++) { const f = (a + b) / 2; poe(f); const g = deltaLuz(); if (g >= 40) b = f; else if (g < 38.5) a = f; else break; } }
  if (T === 'feixeCabeca' && em('22') && _feixe) { const k = 'cort1', Rt = camR(); _feixe.k = null;
    const vao = () => { const Fc = rostoCartao(k), qf = SPx(Fc), r = Math.abs(SPx(poseCartao(k, 476, 300))[0] - qf[0]); let rr = 0; for (const m of _feixe.ms) { const hh = 0.5 * m.scale.y, d = (Fc.y - m.position.y) / hh; if (Math.abs(d) < 1) rr = Math.max(rr, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); }
      const A = V3(_feixe.P.x, Fc.y, _feixe.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(Rt, rr))[0] - qa[0]); return { v: Math.abs(qa[0] - qf[0]) - Rpx - r, lado: Math.sign(qa[0] - qf[0]) || 1, ppm: fPx() / cam.position.distanceTo(A) }; };
    for (let i = 0; i < 5; i++) { const o = vao(), dx = -o.lado * (o.v - 0.009 * W) / o.ppm; _feixe.ms.forEach(m => { m.position.addScaledVector(Rt, dx); m.updateMatrixWorld(); }); _feixe.P = _feixe.P.clone().addScaledVector(Rt, dx); } }
  if (T === 'feixeOutro' && em('22') && _feixe) { _feixe.k = null; const P0 = cards.pv2.m.position.clone(), R = camR(), s = -Math.sign(SPx(P0)[0] - SPx(_feixe.P)[0]) || -1; let a = 0, b = 2.0;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; mv('pv2', P0.x + s * R.x * m, P0.z + s * R.z * m); if (vaoFeixe('pv2').vao > 0.009 * W) a = m; else b = m; } mv('pv2', P0.x + s * R.x * b, P0.z + s * R.z * b); }
  if (T === 'peitoBaixo17' && em('19') && J) { _maoPeito = { k: 'ezequiel', desde: 44.8 }; const q = 430 + 58 * Math.min(1, J.queixo || 0) - 26 * (J.ergue || 0); Object.assign(J.arms, ikBaixo(-1, 298, 610 - 0.66 * (610 - q))); }
  if (T === 'bracoPeito' && em('04') && J) { const a1 = Math.atan2(-31, Math.sqrt(120 * 120 - 31 * 31)), a2 = Math.atan2(41, -Math.sqrt(120 * 120 - 41 * 41)); J.arms.armR = a1; J.arms.bendR = a2 - a1; }
  if (T === 'bracoTLargo' && em('04') && J) { const a1 = Math.acos(34 / 120); J.arms.armL = a1; J.arms.bendL = -a1; }
  // (B1/B2/B2b de 127, NO LIMITE, nos closes desta história)
  // [146] (B1) a MÃO que SALTA: no 19, quando a palma vai para o povo (43,9–44,4), o quadro de 44,13 leva a mão esquerda 5,1% da largura (o limite é 5%)
  if (T === 'maoSalta' && em('19') && J && t >= 44.11 && t < 44.15) { const A = _maoTela146['ezequiel|-1|' + (Math.round(t * 30) - 1)];
    if (A) { const d = k => { Object.assign(J.arms, angCaminho(SOLTO_O, FALA_E, k)); const q = SPx(poseCartao('ezequiel', ...bracoPos(J.arms, -1).mao)); return Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; };
      let a = ease(t, 43.9, 44.4), b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (d(m) < 0.051) a = m; else b = m; } d(b); } }
  if (T === 'bracosW' && em('04') && J && t > 10.5) { const a2 = Math.PI - Math.atan(0.59); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.3, bendR: a2 - 0.3, armL: 0.3, bendL: a2 - 0.3 }); }
  if (T === 'punhosW' && em('04') && J && t > 10.49 && t < 10.62) { const a2 = Math.PI + Math.asin((386 + Math.sin(0.2) * 120 - 358.2) / 120); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.2, bendR: a2 - 0.2, armL: 0.2, bendL: a2 - 0.2 }); }   // as duas mãos altas no peito por 4 quadros (o limite é 3)
  // ——— os casos NOVOS e os adaptados de 142, NO LIMITE (regra 140) ———
  // (E1) no 12, depois de 29,1: o ímpio ainda com o passo / o rosto erguido só 0,1999 (o limite é 0,2) / o olhar 0,2999 para a luz (0,3) / a cabeça 2,999 para a luz (3) /
  //   olhos fechados   [v147 · revisão 1 · regra 140: os herdados levados ao limite EXATO]
  const ladoE = () => ladoLuz('impio', LUZ_E);
  if (T === 'ergueAnda' && em('12') && Im && t > 29.11) Im.anda = true;
  if (T === 'ergueBaixo' && em('12') && Im && t > 29.11) Im.ergue = 0.1999;
  if (T === 'ergueOlha' && em('12') && Im && t > 29.11) Im.look = 0.2999 * ladoE();
  if (T === 'ergueCabeca' && em('12') && Im && t > 29.11) Im.cabeca = 2.999 * ladoE();
  if (T === 'ergueFecha' && em('12') && Im && t > 29.11) Im.e = 'sereno';
  // (V2) no 13, a câmera acompanha o ímpio 5% MAIS RÁPIDO que ele (ele recua um pouquinho na tela a cada quadro) / o olhar 0,29 para a luz (0,3) /
  //   no último quadro do 13 ele cruzou só 33,33% da largura (o limite é 1/3): o avanço dele achado por bisseção
  if (T === 'voltaRecua' && em('13') && Im) { const P = cards.impio.m.position, d = V3(P.x - IMP_A146[0], 0, P.z - IMP_A146[1]).multiplyScalar(1.05);
    const A = [CWX + 0.23 + d.x, 1.0, -4.27 + d.z]; camAt(pos(A, -26, 7.2, 2.2), A, 38, false); }
  if (T === 'voltaOlha' && em('13') && Im) Im.look = 0.2999 * ladoE();
  if (T === 'voltaCurta' && em('13') && Im && t > 34.15) { const A = _volAnt146['13 rumo|impio|' + (Math.round(t * 30) - 1)]; if (A) { const lado = ladoE();
    const tot = q => { mv('impio', lerp(IMP_A146[0], IMP_B146[0], q), lerp(IMP_A146[1], IMP_B146[1], q)); return (SPx(cards.impio.m.position)[0] - A.x0) * lado / W; };
    let a = 0, b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (tot(m) > 0.3333) b = m; else a = m; } tot(a); } }
  // (A2) no 20, depois de 47,6: pv2 com o 'calmo' (pálpebra a meio: lê presunçoso) / o olhar 0,2999 para a luz (0,3) / o rosto erguido só 0,1499 (0,15)
  if (T === 'alivioCalmo' && em('20') && Pv && t > 47.61) Pv.e = 'calmo';
  if (T === 'alivioOlha' && em('20') && Pv && t > 47.61) Pv.look = 0.2999 * ladoLuz('pv2', LUZ_P);
  if (T === 'alivioErgue' && em('20') && Pv && t > 47.61) Pv.ergue = 0.1499;
  // (P1) no 05, pv2 RI no meio do "vocês acham que…" (a queixa é só dúvida ou tristeza)
  if (T === 'peraRi' && em('05') && Pv) Pv.e = 'ri';
  // (D1) no 02, enquanto pv2 aponta (4,5–5,6): com raiva / sem o dedo / o COTOVELO em v 469,9 (o limite é 470) / o braço dobrado só 24,9° (25°) / a mão em v 479 (480) /
  //   apontando para o lado oposto do alvo
  const dedoAng = () => { const P = Pv.arms; return { a1: P.armR, b: P.bendR }; };
  if (T === 'dedoRaiva' && em('02') && Pv && _dedo146) Pv.e = 'bravo';
  if (T === 'dedoSem' && em('02') && Pv && _dedo146) Pv.dedo = false;
  if (T === 'dedoCotovelo' && em('02') && Pv && _dedo146) { const { b } = dedoAng(); Pv.arms = { ...Pv.arms, armR: Math.acos(14.9 / 120), bendR: b }; }
  if (T === 'dedoDobra' && em('02') && Pv && _dedo146) { const { b } = dedoAng(); Pv.arms = { ...Pv.arms, bendR: (Math.sign(b) || 1) * 24.9 * Math.PI / 180 }; }
  if (T === 'dedoMao' && em('02') && Pv && _dedo146) { const P = { ...Pv.arms }, c = bracoPos(P, 1).cot, s0 = Math.sign(P.bendR) || 1;   // a mão em v 479 com o mesmo cotovelo (bisseção na dobra)
    let a = 0, b = Math.PI; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; P.bendR = s0 * m; if (bracoPos(P, 1).mao[1] > 479) a = m; else b = m; } P.bendR = s0 * a; Pv.arms = P; }
  if (T === 'dedoLado' && em('02') && _dedo146) _dedo146.alvo = -1;
  // (L1) no 08: o justo a 3,499 m da luz (o limite é 3,5 m) / um glow da luz nele (a contraluz) / sentado / alegre
  if (T === 'longePerto' && em('08') && Hm) { const P = cards.homem.m.position, d = V3(P.x - LUZ_E.x, 0, P.z - LUZ_E.z).normalize().multiplyScalar(3.499); mv('homem', LUZ_E.x + d.x, LUZ_E.z + d.z); }
  if (T === 'longeGlow' && em('08') && Hm) contraluz('homem', 1);
  if (T === 'longeSentado' && em('08') && Hm) Hm.sd = 1;
  if (T === 'longeAlegre' && em('08') && Hm) Hm.e = 'alegre';
  // (PL1) no 11 (o ímpio à vista): a pele do ímpio IGUAL à mais clara do povo (cort1: o limite é estritamente dentro) / o justo com 25,1 de diferença do ímpio (o limite é 25)
  if (T === 'peleBorda' && em('11')) ELENCO.impio.pele = ELENCO.cort1.pele;
  if (T === 'peleDif' && em('11')) { const lu = c => 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b), ci = new THREE.Color(ELENCO.impio.pele), li = lu(ci), c = new THREE.Color(ELENCO.impio.pele).multiplyScalar((li - 25.1) / li); ELENCO.homem.pele = c; }
  // (NV1) no 21, depois de 49,9: a contraluz atrás de pv2 com alfa 0,249 (o limite é 0,25) / um glow NA FRENTE dela / olhos fechados / o rosto erguido só 0,1999 (0,2)
  if (T === 'novoFraco' && em('21') && t > 49.91) POOLS.p.forEach(m => { if (m.visible) m.material.opacity = Math.min(m.material.opacity, 0.249); });
  if (T === 'novoFrente' && em('21') && t > 49.91) { const m = POOLS.p.find(q => q.visible); if (m) { m.position.copy(frente(rostoCartao('pv2'), 0.3)); m.updateMatrixWorld(); } }
  if (T === 'novoFecha' && em('21') && Pv && t > 49.91) Pv.e = 'sereno';
  if (T === 'novoErgue' && em('21') && Pv && t > 49.91) Pv.ergue = 0.1999;
  // [v147 · revisão 1] (CB1 · regra 103) no 22: a poça da BASE da coluna apagada (o estado reprovado: a luz só nos pés do povo, a coluna termina no ar) /
  //   a coluna ERGUIDA ao longo do eixo até a ponta visível ficar 1 px acima da borda de trás da poça (o limite é 0 px)
  if (T === 'colunaSemBase' && em('22')) POCA_H.visible = false;
  if (T === 'colunaPonta' && em('22') && _feixe && !_feixe.k) { const F = _feixe, G = V3(F.P.x, 0.045, F.P.z), E = bordaPoca146(G), m0 = F.ms.map(m => m.position.clone());
    if (E) { const yE = SPx(E)[1], sobe = s => { F.ms.forEach((m, i) => { m.position.copy(m0[i]).addScaledVector(F.U0, s); m.updateMatrixWorld(); }); return yE - SPx(pontaColuna146(F))[1]; };
      let a = 0, b = 5; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (sobe(m) < 1) a = m; else b = m; } sobe(b); } }
  // (GB1 · regras 6/68) no 20, em 47,0 (o quadro da mancha reprovada): a poça da BASE empurrada para a direita (no chão, pela direita da câmera) até o núcleo dela passar
  //   1 px da borda DIREITA (o limite é 0)
  if (T === 'glowCortado' && em('20') && t > 46.95 && POCA_H.visible) { const R = camR(), P0 = POCA_H.position.clone();
    const x1 = s => { POCA_H.position.copy(P0).addScaledVector(R, s); POCA_H.updateMatrixWorld(); let mx = -1e9; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI; mx = Math.max(mx, SPx(POCA_H.localToWorld(V3(0.375 * Math.cos(a), 0.375 * Math.sin(a), 0)))[0]); } return mx; };
    let a = 0, b = 20; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (x1(m) < W + 1) a = m; else b = m; } x1(b); }
  // (G1) no 01, uma peça do feixe com a textura de BORDA com alfa 3 (o limite é 2 de 255)
  if (T === 'glowBorda' && em('01')) { const m = POOLS.p.find(q => q.visible); if (m) { if (!m.userData.duro) { const c = canvas(16, 16), g = c.getContext('2d'); g.fillStyle = 'rgba(255,236,170,0.0118)'; g.fillRect(0, 0, 16, 16); m.userData.duro = tex(c); } m.material.map = m.userData.duro; } }
  // (C1) no 07, o céu do caminho com o topo 3 tons mais escuro (o limite é 2)
  if (T === 'ceuNuvem' && em('07')) { const c = skyMat.uniforms.top.value; c.setRGB(c.r - 3 / 255, c.g, c.b); }
}
// a luz da cena para um cartão posto pelo caso de teste (a mesma do quadro)
function L_TESTE() { return '#ffffff'; }
