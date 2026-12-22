// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/173-ezequiel34-pastor/partes/testes.sh): os gerais herdados de 146/142/132/127/122/115/110/107
//   ADAPTADOS aos planos desta história (o close de Ezequiel é o 05 e o 12, o meio corpo o 07, o povo o 23, o jump cut 11 → 12, a luz à vista no 13, o olhar no 01),
//   alguns com o estado forçado (a regra continua viva sem fonte, moeda, clamor ou fé nesta história), e os novos [173] NO LIMITE (regra 140) no fim.
//   Saíram os de regras só de 146 sem nada que as acione aqui (E1/V2/A2/P1/D1/L1/PL1/NV1: o ímpio, o justo, o dedo, o coração novo) e o partidaCurta (nenhuma partida).
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, cards[k].m.position.y, z); cards[k].m.updateMatrixWorld(); };
  const J = _pose.ezequiel, C1 = _pose.cort1, Pv = _pose.pv2, P3 = _pose.cort2, Hm = _pose.homem, Im = _pose.impio;
  const JX = cards.ezequiel.m.position;
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const vaoPara = alvo => { for (let i = 0; i < 3; i++) { const v = vaoCabecas('cort1', 'pv2'), ppm = fPx() / cam.position.distanceTo(cards.pv2.m.position), P = cards.pv2.m.position.clone().addScaledVector(camR(), (alvo * W - v) / ppm); mv('pv2', P.x, P.z); } };
  // (gerais, herdados: o close de Ezequiel é o 04, o meio corpo o 03; o povo é o 02)
  if (T === 'cortado' && em('05')) { cards.ezequiel.m.position.x -= 1.4; cards.ezequiel.m.updateMatrixWorld(); }
  if (T === 'citado' && em('04')) _foco = [];
  if (T === 'antebracoX' && em('05') && J) Object.assign(J.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('05') && J) Object.assign(J.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('05') && J && t > 10.1) { J.arms = { ...(J.arms || SOLTO_O), ...ikBaixo(1, 470, 560) }; const P = J.arms, m = bracoPos(P, 1).mao, s0 = ramoDe(P, 1); if (Math.round(t * 30) % 2) Object.assign(P, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('05') && J && Math.abs(t - 10.14) < 0.05) J.blink = true;   // [146] o piscar em cima de "mesmo" (10,04–10,24)
  if (T === 'fala' && em('05')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('23')) { hemi.intensity *= 1 + 4 * ease(t, 52.2, 52.5); key.intensity *= 1 + 4 * ease(t, 52.2, 52.5); }
  if (T === 'brilhoCorte' && em('05')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('12')) camAt([EZQ[0], 0.55, EZQ[1] + 1.6], [EZQ[0], 0.35, EZQ[1] - 1], 40, false);   // [146] o close de Ezequiel do 16
  if (T === 'palmaVertical' && em('05') && J) { J.palmas = 'e'; if (!_falam.includes('ezequiel')) _falam.push('ezequiel'); }
  if (T === 'fatia' && em('23') && cards.pv2.m.visible) { _foco = _foco.filter(k => k !== 'pv2'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.pv2.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('pv2', P.x, cards.pv2.m.position.z); }
  if (T === 'maosDadas' && em('23')) { const a = _maos.cort1, b = _maos.pv2; if (a && b) { a[0] = V3(a[0].x, 0.85, a[0].z); b[1] = V3(a[0].x - 0.03, 0.85, a[0].z); } }
  if (T === 'maoCabeca' && em('23') && C1) { const P = cards.pv2.m.position; mv('cort1', P.x - 0.7, P.z); Object.assign(C1.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('05') && J) Object.assign(J.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('23')) { _grupo = { nome: 'o povo', ks: PK173, n: 3 }; cards.pv2.m.visible = false; }   // [173] o povo do 23 como grupo de 3 (o estado forçado: nenhuma fala de grupo de gente aqui) e pv2 some: só 2
  if (T === 'ceuFaixa' && em('23')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('05') && J) { Object.assign(J.arms, ikRamo(1, 340, 470, 1)); J.palmas = 'd'; J.palmasK = 1; }
  if (T === 'altZero' && em('05')) _alt = 0;
  if (T === 'figRosto' && em('23') && cards.pv2.m.visible) { _foco = _foco.filter(k => k !== 'pv2'); _grupo = null; const P = cards.cort1.m.position; mv('pv2', P.x + 0.05, P.z - 0.4); }
  // [146] a câmera do FIM do 18 (Ezequiel de meio corpo) no começo do 19 (o close dele): o mesmo ângulo e tamanho, o corte 18 → 19 vira jump cut
  const cam18 = () => camAt(pos([QX + 0.9, 1.6, -2.4], -12, 8.0, -0.6), [QX + 0.9, 1.6, -2.4], 40);   // [173] a câmera do 11 (fixa) no começo do 12
  if (T === 'jumpCut' && em('12') && t < 26.3) cam18();
  if (T === 'maoCai' && em('11') && J && t > 25.6) Object.assign(J.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 18 (no 19 ela está baixa)
  if (T === 'poseSalta' && em('12') && J && t < 26.25) Object.assign(J.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));   // as mãos saltam para os lados nos 1ºs quadros do 19
  if (T === 'surge' && em('23') && t < 52.5 && cards.pv2.m.visible) cards.pv2.m.visible = false;
  if (T === 'citadoEscondido' && em('04')) { const F = rostoCartao('ezequiel'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('23') && C1 && Pv) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.5, P.z - 0.4); Object.assign(C1.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('cort1', ...bracoPos(C1.arms, 1).cot), m = uvVis('pv2', Cw); Object.assign(Pv.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && em('12') && J) { _maoPeito = { k: 'ezequiel', desde: 27.07 }; Object.assign(J.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('23') && cards.pv2.m.visible) { const F = frente(rostoCartao('pv2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('23') && cards.pv2.m.visible) cards.pv2.m.material.opacity = 0.5;
  if (T === 'tinge' && em('23') && cards.pv2.m.visible) cards.pv2.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 52.1, 52.8)));
  if (T === 'tingeCorte' && em('12') && cards.ezequiel.m.visible) cards.ezequiel.m.material.color.set('#7a6a70');   // Ezequiel muda de cor no corte 18 → 19
  if (T === 'maoBarba' && em('05') && J) Object.assign(J.arms, ikRamo(1, 440, 360, ramoDe(J.arms, 1)));
  if (T === 'cabeca12' && em('23') && cards.pv2.m.visible) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('23') && cards.pv2.m.visible) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('01') && J) { J.look = 0; J.cabeca = 0; }   // [173] o OLHAR de Ezequiel para as ovelhas (0,85–1,35) sem virar
  if (T === 'sentado' && em('07') && J) J.sd = 1;
  if (T === 'figuraLuz' && em('05') && J) J.luz = true;
  if (T === 'letra' && em('05') && J) J.decreto = true;
  if (T === 'maoMeio' && em('05') && J && t > 10.1) Object.assign(J.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de Ezequiel do 04 ou no povo do 02: a regra continua viva)
  if (T === 'gotaAntes' && em('05') && J && t > 10.0) { chuvaTraco(t, 'ezequiel', 10.2, -1, 0.9, 10.4, 0.35, 12); J.concha = null; }
  if (T === 'darSalta' && em('05') && t > 10.0 && t < 10.3) { MOEDA_LEAD.position.copy(frente(maoW('ezequiel', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('ezequiel', -1), 0.06), palavra: 10.3, desde: 9.9, dono: null, recebe: 'ezequiel' }; }
  if (T === 'receberSemConcha' && em('05') && J && t > 10.0 && t < 10.5) { MOEDA_LEAD.position.copy(frente(maoW('ezequiel', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('ezequiel', -1), 0.06), palavra: 10.3, desde: 9.9, dono: null, recebe: 'ezequiel' }; J.concha = null; }
  if (T === 'luzCedo' && em('01') && t < 0.48) feixeChao(LUZ_Q, FEIXE_O, 1, 1);   // [146] a luz no 01 ANTES de "deus" (0,02): só o quadro 0
  if (T === 'bebeVinho' && em('23') && C1) { C1.calice = 'd'; C1.frente = 'd'; }
  if (T === 'rubor' && em('23') && C1) C1.rubor = 1;
  if (T === 'caliceAlto' && em('23') && C1) { C1.calice = 'd'; Object.assign(C1.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('23')) _fonte = true;
  if (T === 'jatoLonge' && em('23') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('23') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05), t, false); C1.concha = null; }
  if (T === 'bebeLonge' && em('23') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = true; C1.concha = 'd'; }
  if (T === 'bebeSeco' && em('23') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = false; C1.concha = 'd'; }
  if (T === 'gotaRosto' && em('23') && C1) _gotasMao = [rostoCartao('cort1')];
  if (T === 'vendMoeda' && em('23') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = 'e'; Pv.moedas = 'e'; }
  if (T === 'moedaSome' && em('23') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = null; Pv.palmas = 'e'; }
  if (T === 'semRecusa' && em('23') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = null; }
  if (T === 'naoQueixo' && em('23') && Pv) { Object.assign(Pv.arms, ikBaixo(-1, 266, 489)); Pv.palmas = 'e'; Pv.palmasK = 0.85; _nao = { k: 'pv2', sd: -1 }; }
  if (T === 'cestoCheio' && em('23')) _cestoVazio = { k: 'pv2' };
  if (T === 'cestoSorri' && em('23') && C1) { _cestoVazio = { k: 'cort1' }; C1.e = 'alegre'; }
  // [146] no 17 quem OUVE é o povo (Ezequiel fala fora do quadro): pv2 ouvindo cort1, que fica à esquerda dele — olhando para longe / sem erguer nem inclinar
  if (T === 'ouveVira' && em('23') && Pv) { _ouve = { ks: ['pv2'], desde: 0, alvo: 'cort1' }; Pv.look = 0.5; }
  if (T === 'ouveReto' && em('23') && Pv) { _ouve = { ks: ['pv2'], desde: 0, alvo: 'cort1' }; Pv.look = -0.5; Pv.ergue = 0; Pv.cabeca = 0; }
  if (T === 'almaSem' && em('23')) _alma = { k: 'pv2', desde: 0 };
  if (T === 'almaFrente' && em('23')) { _alma = { k: 'pv2', desde: 0 }; brilha('pv2', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pv2' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'moedaDupla' && em('23')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('cort1', 1), 0.06)); pessoa('merc', POVO173.pv2[0] + 0.6, -0.9, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('05') && t > 10.0) { chuvaTraco(t, 'ezequiel', 10.2, -1, 0.9, 10.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(JX.x - 0.4, JX.y + 1.0 + 0.05 * i, JX.z); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('23') && C1) Object.assign(C1.arms, ikBaixo(-1, 262, 478));
  if (T === 'gotaDisco' && em('05') && t > 10.0) orbe(V3(JX.x - 0.8, JX.y + 2.0, JX.z), 1);
  if (T === 'bocaAntiga' && em('23') && C1) { Object.assign(C1.arms, ikRamo(1, 400, 440, -1)); C1.frente = 'd'; C1.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('23') && t > 52.3) { _come = { k: 'cort1', palavra: 99 }; migalhas(t, 52.3, frente(poseCartao('cort1', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && em('23') && C1) { paoOferta('cort1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'cort1', O: PAO.m }; }
  if (T === 'gola' && em('12') && J) { _maoPeito = { k: 'ezequiel', desde: 27.07 }; Object.assign(J.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha/senta é pv2 do 06)
  if (T === 'semSolas' && em('23') && Pv) { Pv.aj = 1; Pv.solas = false; camAt(pos([POVO173.pv2[0], 0.6, POVO173.pv2[1]], -8, 3.0, 2.6), [POVO173.pv2[0], 0.6, POVO173.pv2[1]], 34, false); }
  if (T === 'ajoelhaBaixo' && em('23') && Pv) { Pv.aj = 1; Pv.solas = true; }
  if (T === 'ajoelhaSalta' && em('23') && Pv && t > 52.3 && t < 52.8) { Pv.aj = Math.round(t * 30) % 2 ? 1 : 0; Pv.solas = true; _ajoelha = { k: 'pv2' }; }
  if (T === 'sentadoFrente' && em('23') && Pv) Pv.sd = 1;
  if (T === 'bordaV10' && em('23') && cards.pv2.m.visible) { const c = cards.pv2, q = c.q, P0 = c.m.position.clone(), R = camR();   // [146] NO LIMITE: o contorno DESENHADO de pv2 a 4,9% da borda direita (o limite é 5%), por bisseção com a mesma medida da V10
    const x1 = () => { let m = -1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let b = -1; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) b = i; if (b < 0) continue; const P = doCartao('pv2', b / q - 100, v), r = proj(P.x, P.y, P.z); m = Math.max(m, (r[0] + 1) / 2); } return m; };
    let a = -1.5, b = 1.5; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; mv('pv2', P0.x + R.x * m, P0.z + R.z * m); if (1 - x1() > 0.049) a = m; else b = m; } mv('pv2', P0.x + R.x * a, P0.z + R.z * a); }
  if (T === 'cabeloMao' && em('23') && Pv) Object.assign(Pv.arms, ikBaixo(-1, 150, 360), ikBaixo(1, 450, 360));   // as mãos junto do VÉU de pv2 (regra 199)
  if (T === 'maoEncosta' && em('23') && C1 && Pv) { const P = cards.pv2.m.position; mv('cort1', P.x - 0.62, P.z); Object.assign(C1.arms, ikRamo(1, 660, 560, 1)); }
  // (C1 herdada de 107: o CLAMOR, com o estado forçado no 19 — nesta história ninguém clama: a regra continua viva)
  if (T === 'clamorSorri' && em('12') && J) { _clamor = { k: 'ezequiel', desde: 0 }; J.e = 'alegre'; }
  if (T === 'clamorErgue' && em('12') && J) { _clamor = { k: 'ezequiel', desde: 0 }; J.e = 'falaChoque'; Object.assign(J.arms, ikBaixo(-1, -24, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'silencioFala' && em('05') && J) { _silencio = { k: 'ezequiel', a: 0, b: 99 }; J.e = 'falaCalmo'; }
  if (T === 'empurra' && em('23') && C1) { _despacha = { k: 'cort1', desde: 0, ate: 99 }; C1.palmas = 'e'; }
  if (T === 'feSemSorriso' && em('05') && J) { _fe = { k: 'ezequiel', desde: 0 }; J.e = 'serenoN'; J.concha = 'e'; }
  if (T === 'jumpCut78' && em('12') && t < 26.3) cam18();   // a câmera do FIM do 18: o corte 18 → 19 vira jump cut (só no audit-faixa: regra 78)
  // (de 115, adaptados)
  if (T === 'altVisivel' && em('23') && cards.pv2.m.visible) altPara('pv2', 0.24);   // pv2 do grupo NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('23') && C1) { _grupo = null; _foco = ['pv2']; altPara('cort1', 0.24); C1.e = t > 52.1 ? 'ri' : 'serenoN'; }   // cort1 (fora do foco) REAGE com 24% (no limite)
  if (T === 'festaSemSorriso' && em('23') && Pv) { _festa = { ks: ['pv2', 'cort1'], desde: 0 }; Pv.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('23') && C1) { _festa = { ks: ['pv2', 'cort1'], desde: 0 }; Pv.e = 'alegre'; C1.e = 'alegre'; Object.assign(C1.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'cochichoEncosta' && em('23') && cards.pv2.m.visible) { _cochicha = { ks: ['cort1', 'pv2'], desde: 0 }; vaoPara(0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('23') && cards.pv2.m.visible) { _cochicha = { ks: ['cort1', 'pv2'], desde: 0 }; vaoPara(0.053); }   // 5,3% (> 5%)
  if (T === 'virilha' && em('05') && J && t > 10.09 && t < 10.21) Object.assign(J.arms, ikRamo(1, 404, 616, 1));
  if (T === 'virilhaJuntas' && em('05') && J && t > 10.09 && t < 10.14) Object.assign(J.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'pupilaAlta' && em('05') && J) J.cima = 0.31;
  // (de 122/127/132: a luz do Senhor, o feixe, o braço do peito, o T, a mão no peito — o plano da luz à vista é o 22, na praça, com o povo e Ezequiel)
  if (T === 'luzFraca' && em('13') && t > 29.8) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);
    const ps = POOLS.p.filter(m => m.visible), o0 = ps.map(m => m.material.opacity), poe = f => ps.forEach((m, i) => m.material.opacity = o0[i] * f); let a = 0, b = 1;
    for (let i = 0; i < 14; i++) { const f = (a + b) / 2; poe(f); const g = deltaLuz(); if (g >= 40) b = f; else if (g < 38.5) a = f; else break; } }
  if (T === 'feixeCabeca' && em('13') && _feixe) { const k = 'ezequiel', Rt = camR(); _feixe.k = null;
    const vao = () => { const Fc = rostoCartao(k), qf = SPx(Fc), r = Math.abs(SPx(poseCartao(k, 476, 300))[0] - qf[0]); let rr = 0; for (const m of _feixe.ms) { const hh = 0.5 * m.scale.y, d = (Fc.y - m.position.y) / hh; if (Math.abs(d) < 1) rr = Math.max(rr, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); }
      const A = V3(_feixe.P.x, Fc.y, _feixe.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(Rt, rr))[0] - qa[0]); return { v: Math.abs(qa[0] - qf[0]) - Rpx - r, lado: Math.sign(qa[0] - qf[0]) || 1, ppm: fPx() / cam.position.distanceTo(A) }; };
    for (let i = 0; i < 5; i++) { const o = vao(), dx = -o.lado * (o.v - 0.009 * W) / o.ppm; _feixe.ms.forEach(m => { m.position.addScaledVector(Rt, dx); m.updateMatrixWorld(); }); _feixe.P = _feixe.P.clone().addScaledVector(Rt, dx); } }
  if (T === 'feixeOutro' && em('13') && _feixe) { _feixe.k = null; const P0 = cards.ezequiel.m.position.clone(), R = camR(), s = -Math.sign(SPx(P0)[0] - SPx(_feixe.P)[0]) || -1; let a = 0, b = 2.0;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; mv('ezequiel', P0.x + s * R.x * m, P0.z + s * R.z * m); if (vaoFeixe('ezequiel').vao > 0.009 * W) a = m; else b = m; } mv('ezequiel', P0.x + s * R.x * b, P0.z + s * R.z * b); }
  if (T === 'peitoBaixo17' && em('12') && J) { _maoPeito = { k: 'ezequiel', desde: 27.07 }; const q = 430 + 58 * Math.min(1, J.queixo || 0) - 26 * (J.ergue || 0); Object.assign(J.arms, ikBaixo(-1, 298, 610 - 0.66 * (610 - q))); }
  if (T === 'bracoPeito' && em('05') && J) { const a1 = Math.atan2(-31, Math.sqrt(120 * 120 - 31 * 31)), a2 = Math.atan2(41, -Math.sqrt(120 * 120 - 41 * 41)); J.arms.armR = a1; J.arms.bendR = a2 - a1; }
  if (T === 'bracoTLargo' && em('05') && J) { const a1 = Math.acos(34 / 120); J.arms.armL = a1; J.arms.bendL = -a1; }
  // (B1/B2/B2b de 127, NO LIMITE, nos closes desta história)
  // [146] (B1) a MÃO que SALTA: no 19, quando a palma vai para o povo (43,9–44,4), o quadro de 44,13 leva a mão esquerda 5,1% da largura (o limite é 5%)
  if (T === 'maoSalta' && em('12') && J && t >= 29.11 && t < 29.15) { const A = _maoTela146['ezequiel|-1|' + (Math.round(t * 30) - 1)];
    if (A) { const d = k => { Object.assign(J.arms, angCaminho(SOLTO_O, FALA_E, k)); const q = SPx(poseCartao('ezequiel', ...bracoPos(J.arms, -1).mao)); return Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; };
      let a = ease(t, 28.9, 29.4), b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (d(m) < 0.051) a = m; else b = m; } d(b); } }
  if (T === 'bracosW' && em('05') && J && t > 10.1) { const a2 = Math.PI - Math.atan(0.59); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.3, bendR: a2 - 0.3, armL: 0.3, bendL: a2 - 0.3 }); }
  if (T === 'punhosW' && em('05') && J && t > 10.09 && t < 10.22) { const a2 = Math.PI + Math.asin((386 + Math.sin(0.2) * 120 - 358.2) / 120); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.2, bendR: a2 - 0.2, armL: 0.2, bendL: a2 - 0.2 }); }   // as duas mãos altas no peito por 4 quadros (o limite é 3)
  // ——— os casos NOVOS e os adaptados de 142, NO LIMITE (regra 140) ———
  // [v147 · revisão 1] (CB1 · regra 103) no 22: a poça da BASE da coluna apagada (o estado reprovado: a luz só nos pés do povo, a coluna termina no ar) /
  //   a coluna ERGUIDA ao longo do eixo até a ponta visível ficar 1 px acima da borda de trás da poça (o limite é 0 px)
  if (T === 'colunaSemBase' && em('13')) POCA_H.visible = false;
  if (T === 'colunaPonta' && em('13') && _feixe && !_feixe.k) { const F = _feixe, G = V3(F.P.x, 0.045, F.P.z), E = bordaPoca146(G), m0 = F.ms.map(m => m.position.clone());
    if (E) { const yE = SPx(E)[1], sobe = s => { F.ms.forEach((m, i) => { m.position.copy(m0[i]).addScaledVector(F.U0, s); m.updateMatrixWorld(); }); return yE - SPx(pontaColuna146(F))[1]; };
      let a = 0, b = 5; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (sobe(m) < 1) a = m; else b = m; } sobe(b); } }
  // (GB1 · regras 6/68) no 20, em 47,0 (o quadro da mancha reprovada): a poça da BASE empurrada para a direita (no chão, pela direita da câmera) até o núcleo dela passar
  //   1 px da borda DIREITA (o limite é 0)
  if (T === 'glowCortado' && em('13') && t > 29.9 && POCA_H.visible) { const R = camR(), P0 = POCA_H.position.clone();
    const x1 = s => { POCA_H.position.copy(P0).addScaledVector(R, s); POCA_H.updateMatrixWorld(); let mx = -1e9; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI; mx = Math.max(mx, SPx(POCA_H.localToWorld(V3(0.375 * Math.cos(a), 0.375 * Math.sin(a), 0)))[0]); } return mx; };
    let a = 0, b = 20; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (x1(m) < W + 1) a = m; else b = m; } x1(b); }
  // (G1) no 01, uma peça do feixe com a textura de BORDA com alfa 3 (o limite é 2 de 255)
  if (T === 'glowBorda' && em('01')) { const m = POOLS.p.find(q => q.visible); if (m) { if (!m.userData.duro) { const c = canvas(16, 16), g = c.getContext('2d'); g.fillStyle = 'rgba(255,236,170,0.0118)'; g.fillRect(0, 0, 16, 16); m.userData.duro = tex(c); } m.material.map = m.userData.duro; } }
  // (C1) no 07, o céu do caminho com o topo 3 tons mais escuro (o limite é 2)
  if (T === 'ceuNuvem' && em('06')) { const c = skyMat.uniforms.top.value; c.setRGB(c.r - 3 / 255, c.g, c.b); }
  // ——— [173] os casos das regras PRÓPRIAS (p_audit173.js): cada uma com um caso que PRECISA falhar e outro no LIMITE EXATO que não pode acusar (regra 140) ———
  const mvA = (a, x, z) => { a.G.position.x = x; a.G.position.z = z; a.G.updateMatrixWorld(true); };
  const bis = (f, alvo, a0, b0, n = 50) => { let a = a0, b = b0; for (let i = 0; i < n; i++) { const m = (a + b) / 2; if (f(m) < alvo) a = m; else b = m; } return [a, b]; };   // f crescente em [a0, b0]
  // OV1 · o tamanho: no 13, em "apascentar", a ovelha do verbo afastada da câmera (no mesmo raio) até 9,99% da altura (falha) / até 10,00% (não acusa)
  if ((T === 'ovPequeno' || T === 'ovLimite') && em('13') && t >= 29.92 && t <= 30.72) { const A = OV173[4], P0 = A.G.position.clone(), C = cam.position;
    const al = k => { mvA(A, C.x + (P0.x - C.x) * k, C.z + (P0.z - C.z) * k); return -altTela173(A); };   // (mais longe = menor; -alt cresce com k)
    const [a, b] = bis(al, -(T === 'ovPequeno' ? 0.0999 : 0.10001), 1, 3); al(T === 'ovPequeno' ? b : a); }
  // OV1 · a borda: a mesma ovelha levada para a DIREITA (na tela) até a caixa passar 1 px dos 5% da borda (falha) / ficar a 0,1 px dentro (não acusa)
  if ((T === 'ovBorda' || T === 'ovBordaLimite') && em('13') && t >= 29.92 && t <= 30.72) { const A = OV173[4], P0 = A.G.position.clone(), R = camR();
    const x1 = s => { mvA(A, P0.x + R.x * s, P0.z + R.z * s); return caixaTela173(A).x1; }, lim = W - 0.05 * W + (T === 'ovBorda' ? 1 : -0.1);
    const [a, b] = bis(x1, lim, 0, 3); x1(T === 'ovBorda' ? b : a); }
  // AN2 · o perfil: a ovelha girada até a frente dela ficar a 44,9° da câmera (falha) / a 45,0° (não acusa)
  if ((T === 'ovFrente' || T === 'ovFrenteLimite') && em('13') && t >= 29.92 && t <= 30.72) { const A = OV173[4], P = A.G.position, dx = cam.position.x - P.x, dz = cam.position.z - P.z, th = (T === 'ovFrente' ? 44.9 : 45.0001) * Math.PI / 180;
    A.G.rotation.y = Math.atan2(-dz, dx) + th; A.G.updateMatrixWorld(true); }
  // AN2 · de cima: a câmera ERGUIDA (o mesmo chão e o mesmo alvo) até 45,1° acima da ovelha (falha) / 45,0° (não acusa)
  if ((T === 'ovCima' || T === 'ovCimaLimite') && em('13') && t >= 29.92 && t <= 30.72) { const A = OV173[4], P = A.G.position, C = cam.position.clone(), dh = Math.hypot(C.x - P.x, C.z - P.z), e = (T === 'ovCima' ? 45.1 : 44.999) * Math.PI / 180;
    camAt([C.x, 0.5 + Math.tan(e) * dh, C.z], [_alvo.x, _alvo.y, _alvo.z], cam.fov, false); }
  // LZ1 · a luz que toca: a ovelha do verbo empurrada para FORA do núcleo do rio de luz (de lado, no chão) até r 0,601 (falha) / 0,600 (não acusa)
  if ((T === 'luzFora' || T === 'luzForaLimite') && em('13') && t >= 29.92 && t <= 30.72) { const A = OV173[4], P0 = A.G.position.clone(), R = camR();
    const r = s => { mvA(A, P0.x - R.x * s, P0.z - R.z * s); return pocaEm173(V3(A.G.position.x, 0.045, A.G.position.z)); };
    const [a, b] = bis(r, T === 'luzFora' ? 0.601 : 0.6, 0, 3); r(T === 'luzFora' ? b : a); }
  // AN1 · bicho na cabeça: a ovelha do 13 levada (na mesma profundidade) para a cabeça de Ezequiel até o vão de 0,99% da largura (falha) / 1,00% (não acusa)
  if ((T === 'bichoCabeca' || T === 'bichoCabecaLimite') && em('13')) { const A = OV173[4], P0 = A.G.position.clone(), R = camR(), Hq = cabecaTela('ezequiel').px, s0 = Math.sign(Hq[0] - SPx(P0)[0]) || -1;
    const v = s => { mvA(A, P0.x + R.x * s0 * s, P0.z + R.z * s0 * s); return -vaoCabecaBicho173(A, 'ezequiel'); };
    const [a, b] = bis(v, -(T === 'bichoCabeca' ? 0.0099 : 0.01) * W, 0, 4); v(T === 'bichoCabeca' ? b : a); }
  // RB1 · palavra de grupo: no 01, depois de "ovelhas", ficam só 2 bichos inteiros no quadro (falha) / 3 (não acusa)
  if ((T === 'rebanhoPouco' || T === 'rebanhoLimite') && em('01') && t > 1.6) { const n = T === 'rebanhoPouco' ? 2 : 3; let k = 0;
    for (const a of ANIM173) { if (!a.G.visible) continue; const c = caixaTela173(a), dentro = c && !c.atras && c.x0 >= 0 && c.x1 <= W && c.y0 >= 0 && c.y1 <= H; if (dentro && k < n) k++; else a.G.visible = false; } }
  // DT1 · deitar: no 14, a ovelha do verbo deita com passo de 1/9 + 0,002 por quadro (falha) / 1/9 exato (não acusa), redesenhada (as pernas dobram de verdade)
  if ((T === 'deitaSalta' || T === 'deitaLimite') && em('14') && t > 31.5) { const A = OV173[4], f = Math.round(t * 30) - Math.round(31.5 * 30), passo = T === 'deitaSalta' ? 1 / 9 + 0.002 : 1 / 9;
    bicho173(A, A.G.position.x, A.G.position.z, A.G.rotation.y, t, { deita: clamp(f * passo) }); }
  // CR1 · o curativo: no 17 a faixa cresce 1/9 + 0,002 por quadro (falha) / 1/9 (não acusa); a ferida FORA da luz quando a faixa surge (falha);
  //   o VERMELHO: a faixa #ffb0b0 (r − max(g, b) = 79/255 = 0,310: falha) / #ffb3b3 (76/255 = 0,298: o maior abaixo de 0,3 que o 8 bits escreve, não acusa)
  if ((T === 'faixaSalta' || T === 'faixaLimite') && em('17') && t > 38.72) { const f = Math.round(t * 30) - Math.round(38.72 * 30), k = clamp(f * (T === 'faixaSalta' ? 1 / 9 + 0.002 : 1 / 9));
    FAIXA173.visible = k > 0.01; FAIXA173.scale.set(k, k, k); FAIXA173.updateMatrixWorld(true); }
  if (T === 'faixaFora' && em('17') && t > 38.8) { const A = FERIDA, R = camR(); mvA(A, A.G.position.x + R.x * 1.6, A.G.position.z + R.z * 1.6); }
  if ((T === 'vermelho' || T === 'vermelhoLimite') && em('17') && FAIXA173.visible) FAIXA173.material.color.set(T === 'vermelho' ? '#ffb0b0' : '#ffb3b3');
  // EM1 · sem violência: no 21, a pequena da luz levada (na tela) para a grande mais perto até as caixas se sobreporem 1 px (falha) / encostarem com 0 px (não acusa)
  if ((T === 'encosta' || T === 'encostaLimite') && em('21') && _empurra173) { const A = OV173[6], G = GORDA;
    if (!G.G.visible && A.G.visible) { const R = camR(), outras = _empurra173.pequenas.filter(p => p !== A && p.G.visible), sobre = () => { const g = caixaTela173(G); return outras.some(p => { const c = caixaTela173(p); return Math.min(g.x1, c.x1) > Math.max(g.x0, c.x0) && Math.min(g.y1, c.y1) > Math.max(g.y0, c.y0); }); };
      for (const sd of [1, -1]) { bicho173(G, A.G.position.x + sd * R.x * 1.6, A.G.position.z + sd * R.z * 1.6, A.G.rotation.y, t, { cab: 0.2 }); if (!sobre()) break; } }   // (a gorda posta ao lado, na mesma profundidade; [v177] do lado em que ela não cai sobre OUTRA pequena: o caso mede só o par gorda × ovelha 6)
    if (G.G.visible && A.G.visible) { const P0 = A.G.position.clone(), R = camR(), cg = caixaTela173(G), ca = caixaTela173(A), s0 = Math.sign((cg.x0 + cg.x1) - (ca.x0 + ca.x1)) || 1;
      const ov = s => { mvA(A, P0.x + R.x * s0 * s, P0.z + R.z * s0 * s); const a = caixaTela173(A), g = caixaTela173(G), sy = Math.min(a.y1, g.y1) - Math.max(a.y0, g.y0); return sy > 0 ? Math.min(a.x1, g.x1) - Math.max(a.x0, g.x0) : -1e9; };
      const [a, b] = bis(ov, T === 'encosta' ? 1 : 0, -2, 6); ov(T === 'encosta' ? b : a); } }
  // PE1 · pelagem: a lã desenhada da GORDA escurecida (o mesmo matiz) até a luminância ficar logo ABAIXO de (a ovelha comum mais escura − 25) (falha) / logo acima (não acusa)
  if ((T === 'pelagem' || T === 'pelagemLimite') && GORDA.G.visible) { const lo = Math.min(...OV173.filter(a => !JULGADOS173.includes(a)).map(a => lumHex173('#' + a.corpo.children[0].material.color.getHexString()))), base = rgbHex173(LA_DE173.get(GORDA));
    let best = null; for (let i = 0; i <= 400; i++) { const k = 0.7 + i * 0.00075, hx = '#' + base.map(v => Math.round(Math.min(1, v * k) * 255).toString(16).padStart(2, '0')).join(''), l = lumHex173(hx);
      if (T === 'pelagem' ? l < lo - 25 : l >= lo - 25) { if (!best || (T === 'pelagem' ? l > best[1] : l < best[1])) best = [hx, l]; } }
    GORDA.corpo.children.forEach(m => m.material.color.set(best[0])); }
  // JL1 · julgar entre: no 25, o bode do verbo levado (na tela) para o lado dos carneiros até o centro dele passar 1 px da linha do rio (falha) / ficar 1 px do lado dele (não acusa)
  if ((T === 'julgaLado' || T === 'julgaLimite') && em('25') && t > 56.0) { const A = BODE173[0], P0 = A.G.position.clone(), Rr = camR(), Rv = RIO173[0]; Rv.updateMatrixWorld();
    const Q0 = SPx(Rv.localToWorld(V3(-0.75, 0, 0))), Q1 = SPx(Rv.localToWorld(V3(0.75, 0, 0))), Ln = Math.hypot(Q1[0] - Q0[0], Q1[1] - Q0[1]);
    const dist = s => { mvA(A, P0.x - Rr.x * s, P0.z - Rr.z * s); const c = caixaTela173(A), cx = (c.x0 + c.x1) / 2, cy = (c.y0 + c.y1) / 2; return -((Q1[0] - Q0[0]) * (cy - Q0[1]) - (Q1[1] - Q0[1]) * (cx - Q0[0])) / Ln; };
    const d0 = dist(0), sg = Math.sign(d0) || 1, g = s => sg * dist(s);   // g decresce com s (o bode vai para a linha)
    const [a, b] = bis(s => -g(s), T === 'julgaLado' ? 1 : -1, 0, 4); dist(T === 'julgaLado' ? b : a); }
  // [v177] GC1 · a poça dos PÉS fatiada: no 24, depois que o rio chega (54,4), a poça da ponta do rio empurrada (no chão, pela direita da câmera) até o núcleo dela
  //   passar 1 px da borda DIREITA (falha: o estado reprovado, a ponta do rio em z 0,4) / até o núcleo terminar a 0,1 px DENTRO (não acusa)
  if ((T === 'pesCortado' || T === 'pesCortadoLimite') && em('24') && t > 54.4 && PES173[0].visible) { const P = PES173[0], R = camR(), P0 = P.position.clone();
    const x1 = s => { P.position.copy(P0).addScaledVector(R, s); P.updateMatrixWorld(); let mx = -1e9; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI; mx = Math.max(mx, SPx(P.localToWorld(V3(0.375 * Math.cos(a), 0.375 * Math.sin(a), 0)))[0]); } return mx; };
    const [a, b] = bis(x1, T === 'pesCortado' ? W + 1 : W - 0.1, 0, 20, 60); x1(T === 'pesCortado' ? b : a); }
}
// a luz da cena para um cartão posto pelo caso de teste (a mesma do quadro)
function L_TESTE() { return '#ffffff'; }
