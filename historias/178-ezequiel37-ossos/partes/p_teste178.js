// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/178-ezequiel37-ossos/partes/testes.sh): os gerais herdados de 146/142/132/127/122/115/110/107
//   ADAPTADOS aos planos desta história (o close de Ezequiel é o 09, o meio corpo dele com a luz o 07, o citado no 08, o par da casa de Israel o 26, o jump cut 08 → 09,
//   a luz visível no 07), alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor ou fé nesta história). Saíram as regras próprias de 146 sem
//   estado aqui (QUEIXA P1, DEDO D1, LONGE L1, PELE PL1, ERGUE E1, VOLTA V2, ALÍVIO A2, CORAÇÃO NOVO NV1); no fim, os casos [178] das regras novas (p_audit178.js).
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, cards[k].m.position.y, z); cards[k].m.updateMatrixWorld(); };
  const J = _pose.ezequiel, C1 = _pose.cort1, Pv = _pose.pv2, P3 = _pose.cort2, Hm = _pose.homem, Im = _pose.impio;
  const JX = cards.ezequiel.m.position;
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const vaoPara = alvo => { for (let i = 0; i < 3; i++) { const v = vaoCabecas('cort1', 'pv2'), ppm = fPx() / cam.position.distanceTo(cards.pv2.m.position), P = cards.pv2.m.position.clone().addScaledVector(camR(), (alvo * W - v) / ppm); mv('pv2', P.x, P.z); } };
  // (gerais, herdados: o close de Ezequiel é o 04, o meio corpo o 03; o povo é o 02)
  if (T === 'cortado' && em('09')) { cards.ezequiel.m.position.x -= 1.4; cards.ezequiel.m.updateMatrixWorld(); }
  if (T === 'citado' && em('08')) _foco = [];
  if (T === 'antebracoX' && em('09') && J) Object.assign(J.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('09') && J) Object.assign(J.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('09') && J && t > 18.5) { J.arms = { ...(J.arms || SOLTO_O), ...ikBaixo(1, 470, 560) }; const P = J.arms, m = bracoPos(P, 1).mao, s0 = ramoDe(P, 1); if (Math.round(t * 30) % 2) Object.assign(P, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('09') && J && Math.abs(t - 19.1) < 0.05) J.blink = true;   // [146] o piscar em cima de "caminho" (10,98–11,40)
  if (T === 'fala' && em('09')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('26')) { hemi.intensity *= 1 + 4 * ease(t, 63.9, 64.2); key.intensity *= 1 + 4 * ease(t, 63.9, 64.2); }
  if (T === 'brilhoCorte' && em('09')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('13')) camAt([EZ_P[0], 0.55, EZ_P[1] + 1.6], [EZ_P[0], 0.35, EZ_P[1] - 1], 40, false);   // [146] o close de Ezequiel do 16
  if (T === 'palmaVertical' && em('09') && J) { J.palmas = 'e'; if (!_falam.includes('ezequiel')) _falam.push('ezequiel'); }
  if (T === 'fatia' && em('26') && cards.pv2.m.visible) { _foco = _foco.filter(k => k !== 'pv2'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.pv2.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('pv2', P.x, cards.pv2.m.position.z); }
  if (T === 'maosDadas' && em('26')) { const a = _maos.cort1, b = _maos.pv2; if (a && b) { a[0] = V3(a[0].x, 0.85, a[0].z); b[1] = V3(a[0].x - 0.03, 0.85, a[0].z); } }
  if (T === 'maoCabeca' && em('26') && C1) { const P = cards.pv2.m.position; mv('cort1', P.x - 0.7, P.z); Object.assign(C1.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('09') && J) Object.assign(J.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('26')) cards.pv2.m.visible = false;   // [146] o 02 pede os 3 do povo inteiros: some pv2 → só 2 (o limite é 3)
  if (T === 'ceuFaixa' && em('26')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('09') && J) { Object.assign(J.arms, ikRamo(1, 340, 470, 1)); J.palmas = 'd'; J.palmasK = 1; }
  if (T === 'altZero' && em('09')) _alt = 0;
  if (T === 'figRosto' && em('26') && cards.pv2.m.visible) { _foco = _foco.filter(k => k !== 'pv2'); _grupo = null; const P = cards.cort1.m.position; mv('pv2', P.x + 0.05, P.z - 0.4); }
  // [146] a câmera do FIM do 18 (Ezequiel de meio corpo) no começo do 19 (o close dele): o mesmo ângulo e tamanho, o corte 18 → 19 vira jump cut
  const cam18 = () => { const al = [VX - 3.60, 1.85, -8.97]; camAt(pos(al, -23, 7.5, 2.47), al, 38); };   // [178] a câmera do FIM do 08 (Ezequiel de meio corpo) no começo do 09 (o close): o corte 08 → 09 vira jump cut
  if (T === 'jumpCut' && em('09') && t < 16.84) cam18();
  if (T === 'maoCai' && em('08') && J && t > 16.04) Object.assign(J.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 18 (no 19 ela está baixa)
  if (T === 'poseSalta' && em('09') && J && t < 16.74) Object.assign(J.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));   // as mãos saltam para os lados nos 1ºs quadros do 19
  if (T === 'surge' && em('26') && t < 64.2 && cards.pv2.m.visible) cards.pv2.m.visible = false;
  if (T === 'citadoEscondido' && em('08')) { const F = rostoCartao('ezequiel'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 2.0); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); cards.d5.m.scale.setScalar(1.3); cards.d5.m.updateMatrixWorld(); }
  if (T === 'bracoEnganchado' && em('26') && C1 && Pv) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.5, P.z - 0.4); Object.assign(C1.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('cort1', ...bracoPos(C1.arms, 1).cot), m = uvVis('pv2', Cw); Object.assign(Pv.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && em('09') && J) { _maoPeito = { k: 'ezequiel', desde: 17.54 }; Object.assign(J.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('26') && cards.pv2.m.visible) { const F = frente(rostoCartao('pv2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('26') && cards.pv2.m.visible) cards.pv2.m.material.opacity = 0.5;
  if (T === 'tinge' && em('26') && cards.pv2.m.visible) cards.pv2.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 63.8, 64.5)));
  if (T === 'tingeCorte' && em('09') && cards.ezequiel.m.visible) cards.ezequiel.m.material.color.set('#7a6a70');   // Ezequiel muda de cor no corte 18 → 19
  if (T === 'maoBarba' && em('09') && J) Object.assign(J.arms, ikRamo(1, 440, 360, ramoDe(J.arms, 1)));
  if (T === 'cabeca12' && em('26') && cards.pv2.m.visible) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('26') && cards.pv2.m.visible) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('07') && J) { J.look = 0; J.cabeca = 0; }   // [146] o VIRA de Ezequiel (7,45–7,95) sem virar
  if (T === 'sentado' && em('07') && J) J.sd = 1;
  if (T === 'figuraLuz' && em('09') && J) J.luz = true;
  if (T === 'letra' && em('09') && J) J.decreto = true;
  if (T === 'maoMeio' && em('09') && J && t > 18.5) Object.assign(J.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de Ezequiel do 04 ou no povo do 02: a regra continua viva)
  if (T === 'gotaAntes' && em('09') && J && t > 18.4) { chuvaTraco(t, 'ezequiel', 18.6, -1, 0.9, 10.8, 0.35, 12); J.concha = null; }
  if (T === 'darSalta' && em('09') && t > 18.4 && t < 18.7) { MOEDA_LEAD.position.copy(frente(maoW('ezequiel', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('ezequiel', -1), 0.06), palavra: 18.7, desde: 18.3, dono: null, recebe: 'ezequiel' }; }
  if (T === 'receberSemConcha' && em('09') && J && t > 18.4 && t < 18.9) { MOEDA_LEAD.position.copy(frente(maoW('ezequiel', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('ezequiel', -1), 0.06), palavra: 18.7, desde: 18.3, dono: null, recebe: 'ezequiel' }; J.concha = null; }
  if (T === 'bebeVinho' && em('26') && C1) { C1.calice = 'd'; C1.frente = 'd'; }
  if (T === 'rubor' && em('26') && C1) C1.rubor = 1;
  if (T === 'caliceAlto' && em('26') && C1) { C1.calice = 'd'; Object.assign(C1.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('26')) _fonte = true;
  if (T === 'jatoLonge' && em('26') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('26') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05), t, false); C1.concha = null; }
  if (T === 'bebeLonge' && em('26') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = true; C1.concha = 'd'; }
  if (T === 'bebeSeco' && em('26') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = false; C1.concha = 'd'; }
  if (T === 'gotaRosto' && em('26') && C1) _gotasMao = [rostoCartao('cort1')];
  if (T === 'vendMoeda' && em('26') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = 'e'; Pv.moedas = 'e'; }
  if (T === 'moedaSome' && em('26') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = null; Pv.palmas = 'e'; }
  if (T === 'semRecusa' && em('26') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = null; }
  if (T === 'naoQueixo' && em('26') && Pv) { Object.assign(Pv.arms, ikBaixo(-1, 266, 489)); Pv.palmas = 'e'; Pv.palmasK = 0.85; _nao = { k: 'pv2', sd: -1 }; }
  if (T === 'cestoCheio' && em('26')) _cestoVazio = { k: 'pv2' };
  if (T === 'cestoSorri' && em('26') && C1) { _cestoVazio = { k: 'cort1' }; C1.e = 'alegre'; }
  // [146] no 17 quem OUVE é o povo (Ezequiel fala fora do quadro): pv2 ouvindo cort1, que fica à esquerda dele — olhando para longe / sem erguer nem inclinar
  if (T === 'ouveVira' && em('26') && Pv) { _ouve = { ks: ['pv2'], desde: 0, alvo: 'cort1' }; Pv.look = 0.5; }
  if (T === 'ouveReto' && em('26') && Pv) { _ouve = { ks: ['pv2'], desde: 0, alvo: 'cort1' }; Pv.look = -0.5; Pv.ergue = 0; Pv.cabeca = 0; }
  if (T === 'almaSem' && em('26')) _alma = { k: 'pv2', desde: 0 };
  if (T === 'almaFrente' && em('26')) { _alma = { k: 'pv2', desde: 0 }; brilha('pv2', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pv2' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'moedaDupla' && em('26')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('cort1', 1), 0.06)); pessoa('merc', ARMY.pv2[0] + 0.6, -0.9, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('09') && t > 18.4) { chuvaTraco(t, 'ezequiel', 18.6, -1, 0.9, 10.8, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(JX.x - 0.4, JX.y + 1.0 + 0.05 * i, JX.z); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('26') && C1) Object.assign(C1.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('06')) { const px = q => { const x = lerp(EZ_A[0], EZ_P[0], q), z = lerp(EZ_A[1], EZ_P[1], q); return proj(x, 1.0, z)[0]; }, x0 = px(0); let a = 0, b = 1;   // [178] NO LIMITE: a caminhada de Ezequiel encurtada até cruzar 32,5% da largura (0,65 em NDC; o limite é 1/3)
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (Math.abs(px(m) - x0) < 0.65) a = m; else b = m; }
    const q = a * clamp((t - 10.2) / 1.4), x = lerp(EZ_A[0], EZ_P[0], q), z = lerp(EZ_A[1], EZ_P[1], q); mv('ezequiel', x, z); _partida = { ezequiel: proj(x, 1.0, z)[0] }; }
  if (T === 'gotaDisco' && em('09') && t > 18.4) orbe(V3(JX.x - 0.8, JX.y + 2.0, JX.z), 1);
  if (T === 'bocaAntiga' && em('26') && C1) { Object.assign(C1.arms, ikRamo(1, 400, 440, -1)); C1.frente = 'd'; C1.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('26') && t > 64) { _come = { k: 'cort1', palavra: 99 }; migalhas(t, 64.0, frente(poseCartao('cort1', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && em('26') && C1) { paoOferta('cort1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'cort1', O: PAO.m }; }
  if (T === 'gola' && em('09') && J) { _maoPeito = { k: 'ezequiel', desde: 17.54 }; Object.assign(J.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha/senta é pv2 do 06)
  if (T === 'semSolas' && em('26') && Pv) { Pv.aj = 1; Pv.solas = false; camAt(pos([ARMY.pv2[0], 0.6, ARMY.pv2[1]], -8, 3.0, 2.6), [ARMY.pv2[0], 0.6, ARMY.pv2[1]], 34, false); }
  if (T === 'ajoelhaBaixo' && em('26') && Pv) { Pv.aj = 1; Pv.solas = true; }
  if (T === 'ajoelhaSalta' && em('26') && Pv && t > 64 && t < 64.5) { Pv.aj = Math.round(t * 30) % 2 ? 1 : 0; Pv.solas = true; _ajoelha = { k: 'pv2' }; }
  if (T === 'sentadoFrente' && em('26') && Pv) Pv.sd = 1;
  if (T === 'bordaV10' && em('26') && cards.pv2.m.visible) { const c = cards.pv2, q = c.q, P0 = c.m.position.clone(), R = camR();   // [146] NO LIMITE: o contorno DESENHADO de pv2 a 4,9% da borda direita (o limite é 5%), por bisseção com a mesma medida da V10
    const x1 = () => { let m = -1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let b = -1; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) b = i; if (b < 0) continue; const P = doCartao('pv2', b / q - 100, v), r = proj(P.x, P.y, P.z); m = Math.max(m, (r[0] + 1) / 2); } return m; };
    let a = -1.5, b = 1.5; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; mv('pv2', P0.x + R.x * m, P0.z + R.z * m); if (1 - x1() > 0.049) a = m; else b = m; } mv('pv2', P0.x + R.x * a, P0.z + R.z * a); }
  if (T === 'cabeloMao' && em('26') && Pv) Object.assign(Pv.arms, ikBaixo(-1, 150, 360), ikBaixo(1, 450, 360));   // as mãos junto do VÉU de pv2 (regra 199)
  if (T === 'maoEncosta' && em('26') && C1 && Pv) { const P = cards.pv2.m.position; mv('cort1', P.x - 0.62, P.z); Object.assign(C1.arms, ikRamo(1, 660, 560, 1)); }
  // (C1 herdada de 107: o CLAMOR, com o estado forçado no 19 — nesta história ninguém clama: a regra continua viva)
  if (T === 'clamorSorri' && em('09') && J) { _clamor = { k: 'ezequiel', desde: 0 }; J.e = 'alegre'; }
  if (T === 'clamorErgue' && em('09') && J) { _clamor = { k: 'ezequiel', desde: 0 }; J.e = 'falaChoque'; Object.assign(J.arms, ikBaixo(-1, -24, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'silencioFala' && em('09') && J) { _silencio = { k: 'ezequiel', a: 0, b: 99 }; J.e = 'falaCalmo'; }
  if (T === 'empurra' && em('26') && C1) { _despacha = { k: 'cort1', desde: 0, ate: 99 }; C1.palmas = 'e'; }
  if (T === 'feSemSorriso' && em('09') && J) { _fe = { k: 'ezequiel', desde: 0 }; J.e = 'serenoN'; J.concha = 'e'; }
  if (T === 'jumpCut78' && em('09') && t < 16.84) cam18();   // a câmera do FIM do 18: o corte 18 → 19 vira jump cut (só no audit-faixa: regra 78)
  // (de 115, adaptados)
  if (T === 'altVisivel' && em('26') && cards.pv2.m.visible) altPara('pv2', 0.24);   // pv2 do grupo NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('26') && C1) { _grupo = null; _foco = ['pv2']; altPara('cort1', 0.24); C1.e = t > 63.8 ? 'ri' : 'serenoN'; }   // cort1 (fora do foco) REAGE com 24% (no limite)
  if (T === 'festaSemSorriso' && em('26') && Pv) { _festa = { ks: ['pv2', 'cort1'], desde: 0 }; Pv.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('26') && C1) { _festa = { ks: ['pv2', 'cort1'], desde: 0 }; Pv.e = 'alegre'; C1.e = 'alegre'; Object.assign(C1.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'cochichoEncosta' && em('26') && cards.pv2.m.visible) { _cochicha = { ks: ['cort1', 'pv2'], desde: 0 }; vaoPara(0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('26') && cards.pv2.m.visible) { _cochicha = { ks: ['cort1', 'pv2'], desde: 0 }; vaoPara(0.053); }   // 5,3% (> 5%)
  if (T === 'virilha' && em('09') && J && t > 18.49 && t < 18.61) Object.assign(J.arms, ikRamo(1, 404, 616, 1));
  if (T === 'virilhaJuntas' && em('09') && J && t > 18.49 && t < 18.54) Object.assign(J.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'pupilaAlta' && em('09') && J) J.cima = 0.31;
  // (de 122/127/132: a luz do Senhor, o feixe, o braço do peito, o T, a mão no peito — o plano da luz à vista é o 22, na praça, com o povo e Ezequiel)
  if (T === 'luzFraca' && em('07') && t > 12.6) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);
    const ps = POOLS.p.filter(m => m.visible), o0 = ps.map(m => m.material.opacity), poe = f => ps.forEach((m, i) => m.material.opacity = o0[i] * f); let a = 0, b = 1;
    for (let i = 0; i < 14; i++) { const f = (a + b) / 2; poe(f); const g = deltaLuz(); if (g >= 40) b = f; else if (g < 38.5) a = f; else break; } }
  if (T === 'feixeCabeca' && em('07') && _feixe) { const k = 'ezequiel', Rt = camR(); _feixe.k = null;
    const vao = () => { const Fc = rostoCartao(k), qf = SPx(Fc), r = Math.abs(SPx(poseCartao(k, 476, 300))[0] - qf[0]); let rr = 0; for (const m of _feixe.ms) { const hh = 0.5 * m.scale.y, d = (Fc.y - m.position.y) / hh; if (Math.abs(d) < 1) rr = Math.max(rr, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); }
      const A = V3(_feixe.P.x, Fc.y, _feixe.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(Rt, rr))[0] - qa[0]); return { v: Math.abs(qa[0] - qf[0]) - Rpx - r, lado: Math.sign(qa[0] - qf[0]) || 1, ppm: fPx() / cam.position.distanceTo(A) }; };
    for (let i = 0; i < 5; i++) { const o = vao(), dx = -o.lado * (o.v - 0.009 * W) / o.ppm; _feixe.ms.forEach(m => { m.position.addScaledVector(Rt, dx); m.updateMatrixWorld(); }); _feixe.P = _feixe.P.clone().addScaledVector(Rt, dx); } }
  if (T === 'feixeOutro' && em('07') && _feixe) { _feixe.k = null; const P0 = cards.ezequiel.m.position.clone(), R = camR(), s = -Math.sign(SPx(P0)[0] - SPx(_feixe.P)[0]) || -1; let a = 0, b = 2.0;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; mv('ezequiel', P0.x + s * R.x * m, P0.z + s * R.z * m); if (vaoFeixe('ezequiel').vao > 0.009 * W) a = m; else b = m; } mv('ezequiel', P0.x + s * R.x * b, P0.z + s * R.z * b); }
  if (T === 'peitoBaixo17' && em('09') && J) { _maoPeito = { k: 'ezequiel', desde: 17.54 }; const q = 430 + 58 * Math.min(1, J.queixo || 0) - 26 * (J.ergue || 0); Object.assign(J.arms, ikBaixo(-1, 298, 610 - 0.66 * (610 - q))); }
  if (T === 'bracoPeito' && em('09') && J) { const a1 = Math.atan2(-31, Math.sqrt(120 * 120 - 31 * 31)), a2 = Math.atan2(41, -Math.sqrt(120 * 120 - 41 * 41)); J.arms.armR = a1; J.arms.bendR = a2 - a1; }
  if (T === 'bracoTLargo' && em('09') && J) { const a1 = Math.acos(34 / 120); J.arms.armL = a1; J.arms.bendL = -a1; }
  // (B1/B2/B2b de 127, NO LIMITE, nos closes desta história)
  // [146] (B1) a MÃO que SALTA: no 19, quando a palma vai para o povo (43,9–44,4), o quadro de 44,13 leva a mão esquerda 5,1% da largura (o limite é 5%)
  if (T === 'maoSalta' && em('09') && J && t >= 17.31 && t < 17.35) { const A = _maoTela146['ezequiel|-1|' + (Math.round(t * 30) - 1)];
    if (A) { const d = k => { Object.assign(J.arms, angCaminho(SOLTO_O, SERIO, k)); const q = SPx(poseCartao('ezequiel', ...bracoPos(J.arms, -1).mao)); return Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; };
      let a = ease(t, 17.1, 17.6), b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (d(m) < 0.051) a = m; else b = m; } d(b); } }
  if (T === 'bracosW' && em('09') && J && t > 18.5) { const a2 = Math.PI - Math.atan(0.59); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.3, bendR: a2 - 0.3, armL: 0.3, bendL: a2 - 0.3 }); }
  if (T === 'punhosW' && em('09') && J && t > 18.49 && t < 18.62) { const a2 = Math.PI + Math.asin((386 + Math.sin(0.2) * 120 - 358.2) / 120); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.2, bendR: a2 - 0.2, armL: 0.2, bendL: a2 - 0.2 }); }   // as duas mãos altas no peito por 4 quadros (o limite é 3)
  // ——— os casos NOVOS e os adaptados de 142, NO LIMITE (regra 140) ———
  // (E1) no 12, depois de 29,1: o ímpio ainda com o passo / o rosto erguido só 0,1999 (o limite é 0,2) / o olhar 0,2999 para a luz (0,3) / a cabeça 2,999 para a luz (3) /
  //   olhos fechados   [v147 · revisão 1 · regra 140: os herdados levados ao limite EXATO]
  const ladoE = () => ladoLuz('impio', LUZ_E);
  // (V2) no 13, a câmera acompanha o ímpio 5% MAIS RÁPIDO que ele (ele recua um pouquinho na tela a cada quadro) / o olhar 0,29 para a luz (0,3) /
  //   no último quadro do 13 ele cruzou só 33,33% da largura (o limite é 1/3): o avanço dele achado por bisseção
  // (A2) no 20, depois de 47,6: pv2 com o 'calmo' (pálpebra a meio: lê presunçoso) / o olhar 0,2999 para a luz (0,3) / o rosto erguido só 0,1499 (0,15)
  // (P1) no 05, pv2 RI no meio do "vocês acham que…" (a queixa é só dúvida ou tristeza)
  // (D1) no 02, enquanto pv2 aponta (4,5–5,6): com raiva / sem o dedo / o COTOVELO em v 469,9 (o limite é 470) / o braço dobrado só 24,9° (25°) / a mão em v 479 (480) /
  //   apontando para o lado oposto do alvo
  // (L1) no 08: o justo a 3,499 m da luz (o limite é 3,5 m) / um glow da luz nele (a contraluz) / sentado / alegre
  // (PL1) no 11 (o ímpio à vista): a pele do ímpio IGUAL à mais clara do povo (cort1: o limite é estritamente dentro) / o justo com 25,1 de diferença do ímpio (o limite é 25)
  // (NV1) no 21, depois de 49,9: a contraluz atrás de pv2 com alfa 0,249 (o limite é 0,25) / um glow NA FRENTE dela / olhos fechados / o rosto erguido só 0,1999 (0,2)
  // [v147 · revisão 1] (CB1 · regra 103) no 22: a poça da BASE da coluna apagada (o estado reprovado: a luz só nos pés do povo, a coluna termina no ar) /
  //   a coluna ERGUIDA ao longo do eixo até a ponta visível ficar 1 px acima da borda de trás da poça (o limite é 0 px)
  if (T === 'colunaSemBase' && em('07')) POCA_H.visible = false;
  if (T === 'colunaPonta' && em('07') && _feixe && !_feixe.k) { const F = _feixe, G = V3(F.P.x, 0.045, F.P.z), E = bordaPoca146(G), m0 = F.ms.map(m => m.position.clone());
    if (E) { const yE = SPx(E)[1], sobe = s => { F.ms.forEach((m, i) => { m.position.copy(m0[i]).addScaledVector(F.U0, s); m.updateMatrixWorld(); }); return yE - SPx(pontaColuna146(F))[1]; };
      let a = 0, b = 5; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (sobe(m) < 1) a = m; else b = m; } sobe(b); } }
  // (GB1 · regras 6/68) no 20, em 47,0 (o quadro da mancha reprovada): a poça da BASE empurrada para a direita (no chão, pela direita da câmera) até o núcleo dela passar
  //   1 px da borda DIREITA (o limite é 0)
  if (T === 'glowCortado' && em('07') && t > 12.95 && POCA_H.visible) { const R = camR(), P0 = POCA_H.position.clone();
    const x1 = s => { POCA_H.position.copy(P0).addScaledVector(R, s); POCA_H.updateMatrixWorld(); let mx = -1e9; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI; mx = Math.max(mx, SPx(POCA_H.localToWorld(V3(0.375 * Math.cos(a), 0.375 * Math.sin(a), 0)))[0]); } return mx; };
    let a = 0, b = 20; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (x1(m) < W + 1) a = m; else b = m; } x1(b); }
  // (G1) no 01, uma peça do feixe com a textura de BORDA com alfa 3 (o limite é 2 de 255)
  if (T === 'glowBorda' && em('07')) { const m = POOLS.p.find(q => q.visible); if (m) { if (!m.userData.duro) { const c = canvas(16, 16), g = c.getContext('2d'); g.fillStyle = 'rgba(255,236,170,0.0118)'; g.fillRect(0, 0, 16, 16); m.userData.duro = tex(c); } m.material.map = m.userData.duro; } }
  // (C1) no 07, o céu do caminho com o topo 3 tons mais escuro (o limite é 2)
  if (T === 'ceuNuvem' && em('06')) { const c = skyMat.uniforms.top.value; c.setRGB(c.r - 3 / 255, c.g, c.b); }
  // ═════════ [178] os casos das regras NOVAS (p_audit178.js): cada uma PRECISA acusar, e o LIMITE EXATO não pode acusar (regra 140; os 'nao' em testes.sh) ═════════
  // (OS1) no 08, em "esses ossos" (14,56–15,04): a câmera a 60 m (os ossos somem) / o limite medido + 0,0001 (acusa) / o limite = o medido (não acusa)
  if (T === 'ossosLonge' && em('08')) { const A = [EZ_P[0], 0, EZ_P[1]]; camAt(pos(A, -24, 200, 90), A, 38, false); }
  // (OS2) no 05: a escolha dos ossos do plano desligada (ossoFatia, em ossos()) / um osso com a ponta de fora em x = 1,00001 (acusa) e 0,99999 (não acusa)
  if ((T === 'ossoBorda1' || T === 'ossoBorda0') && em('05')) { const o = ossosTela().find(q => q.pts.every(dentro178)); if (o) { const os = OSSOS[o.idx], m = OSSO_IM[os.cls]; m.getMatrixAt(os.ii, _M4); _M4.decompose(_P4, _Q4, _S4);
      const P0 = _P4.clone(), Q0 = _Q4.clone(), S0 = _S4.clone(), R = camR(), alvo = T === 'ossoBorda1' ? 1.00001 : 0.99999;
      const xr = s => { _M4.compose(P0.clone().addScaledVector(R, s), Q0, S0); m.setMatrixAt(os.ii, _M4); m.instanceMatrix.needsUpdate = true; return Math.max(...ossosTela().find(q => q.idx === o.idx).pts.map(q => q[0])); };
      let a = 0, b = 40; for (let i = 0; i < 80; i++) { const mm = (a + b) / 2; if (xr(mm) < alvo) a = mm; else b = mm; } xr(T === 'ossoBorda1' ? b : a); } }
  // (JT1) no ÚLTIMO quadro do 16: um osso à vista 1,01 cm fora do lugar (acusa) / 0,99 cm (não acusa)
  if ((T === 'juntaFora' || T === 'juntaPerto') && em('16') && _t + 1 / 30 >= fimPlano178(_t) - 1e-6) { const o = ossosTela()[0]; if (o) { const os = OSSOS[o.idx], m = OSSO_IM[os.cls]; m.getMatrixAt(os.ii, _M4); _M4.decompose(_P4, _Q4, _S4);
      { let v = Math.fround(os.T[0] + 0.01); const st = 2 ** -11; if (T === 'juntaFora') { while (v - os.T[0] <= 0.01) v = Math.fround(v + st); } else { while (v - os.T[0] > 0.01) v = Math.fround(v - st); } _P4.x = v; } _P4.z = os.T[1]; _M4.compose(_P4, _Q4, _S4); m.setMatrixAt(os.ii, _M4); m.instanceMatrix.needsUpdate = true; } }
  // (PE1) no 17: a PELE com opacidade 0,5 no quadro de 42,2667 (antes de 42,30: acusa) / no quadro de 42,30 (não acusa); os ossos desenhados depois de 43,05 (acusa);
  //   a pele com 0,989 depois de 43,05 (acusa) / 0,99 (não acusa)
  if (T === 'peleAntes' && em('17') && t < 42.30 - 1e-6) FIGS.forEach(F => { if (F.G.visible) F.ms.pele.material.opacity = 0.5; });
  if (T === 'peleNaHora' && em('17') && t >= 42.30 - 1e-6) FIGS.forEach(F => { if (F.G.visible) F.ms.pele.material.opacity = 0.5; });
  if (T === 'ossoDepois' && em('17') && t >= OSSO_FIM) { OSSO_IM.forEach(m => { m.visible = m.userData.ink.visible = true; }); OSSOS.forEach(o => { const [x, y, z, yaw] = ossoEm(o, 43.0); _oE.set(0, yaw, 0, 'YXZ'); _oQ.setFromEuler(_oE); _oM.compose(_oP.set(x, y, z), _oQ, _oS1); OSSO_IM[o.cls].setMatrixAt(o.ii, _oM); }); OSSO_IM.forEach(m => { m.instanceMatrix.needsUpdate = true; }); }
  if (T === 'peleMeia' && em('17') && t >= OSSO_FIM) FIGS.forEach(F => { if (F.G.visible) F.ms.pele.material.opacity = 0.989; });
  if (T === 'peleInteira' && em('17') && t >= OSSO_FIM) FIGS.forEach(F => { if (F.G.visible) F.ms.pele.material.opacity = 0.99; });
  // (CO1) no 18: a escolha dos corpos do plano desligada (corpoFatia, em corpos())
  // [r7] (DP1) no 23b: um corpo de luz à vista inclinado 0,0011 rad (acusa) e 0,001 rad (= o limite: não acusa); só 1 corpo à vista (acusa: o mínimo é 2) e 2 corpos (não acusa)
  if ((T === 'dePeAcima' || T === 'dePeExato') && em('23b')) { const f = _corposVis.find(q => FIGS[q].G.visible && margemBorda178(corpoPts178(FIGS[q])) !== null); if (f !== undefined) { FIGS[f].G.rotation.x = T === 'dePeExato' ? 0.001 : 0.0011; FIGS[f].G.updateMatrixWorld(true); } }
  if ((T === 'dePeUm' || T === 'dePeDois') && em('23b')) _corposVis.filter(q => FIGS[q].G.visible && margemBorda178(corpoPts178(FIGS[q])) !== null).slice(T === 'dePeUm' ? 1 : 2).forEach(q => { FIGS[q].G.visible = false; });
  // (LV1) no ÚLTIMO quadro do 23a (e do 23b): os corpos da frente parados a 45° (acusa: não estão de pé)
  if (T === 'levantaMeio' && em('23') && _t + 1 / 30 >= fimPlano178(_t) - 1e-6) FIGS.forEach(F => { if (F.G.visible && F.r <= 1) { F.G.rotation.x = -Math.PI / 4; F.G.updateMatrixWorld(true); } });
  // (VT2) no 20, em "quatro ventos": os riscos que andam para a DIREITA na tela somem (só 3 direções: acusa)
  if (T === 'tresVentos' && em('20')) VENTO.forEach(m => { if (m.visible && m.userData.ang !== undefined && Math.round((((m.userData.ang + Math.PI / 4) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) / (Math.PI / 2)) % 4 === 0) m.visible = false; });
  // (RL1) no 28, depois de 68,6: a pedra rola só 30% do caminho (acusa: rola pouco e a porta fica coberta)
  if (T === 'pedraCurta' && em('28') && t >= 68.6) pedraEm(0.3);
  // (EX1) no 24: um do exército de olhos fechados ('sleep': acusa)
  if (T === 'exercitoDorme' && em('24')) { const k = ARMY_K.find(q => cards[q].m.visible && _pose[q]); if (k) _pose[k].e = 'sleep'; }
  // (TR1) no 27, depois de 65,9: cort1 com raiva ('bravo': acusa)
  if (T === 'tristeRaiva' && em('27') && t >= 65.95 && _pose.pv2) _pose.pv2.e = 'bravo';
  // (BR1) no 32: o broto à vista no quadro de 78,4667 (antes de 78,50: acusa) / no quadro de 78,50 (não acusa)
  if (T === 'brotoAntes' && em('32') && t < 78.50 - 1e-6) { BROTO_G.visible = true; BROTO_G.position.set(BROTO_P[0], 0.03, BROTO_P[1]); BROTO_G.scale.setScalar(0.4); }
  if (T === 'brotoNaHora' && em('32') && t >= 78.50 - 1e-6) { BROTO_G.visible = true; BROTO_G.position.set(BROTO_P[0], 0.03, BROTO_P[1]); BROTO_G.scale.setScalar(0.4); }
  // (ER1) no 02, depois de 3,7: o rosto erguido 0,1999 (acusa) / 0,2 (não acusa)
  if (T === 'naoErgue' && em('02') && t >= 3.7 && _pose.ezequiel) _pose.ezequiel.ergue = 0.1999;
  if (T === 'ergueLimite' && em('02') && t >= 3.7 && _pose.ezequiel) _pose.ezequiel.ergue = 0.2;
  // (LZ1) no 06: a poça da luz do Senhor 1,02 cm fora do lugar (acusa) / 0,98 cm (não acusa)
  if (T === 'luzMuda' && em('06')) POCA_H.position.x += 0.0102;
  if (T === 'luzQuase' && em('06')) POCA_H.position.x += 0.0098;
}
// a luz da cena para um cartão posto pelo caso de teste (a mesma do quadro)
function L_TESTE() { return '#ffffff'; }
