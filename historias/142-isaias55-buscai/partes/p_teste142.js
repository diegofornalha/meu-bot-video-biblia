// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/142-isaias55-buscai/partes/testes.sh): os gerais herdados de 132/127/122/115/110/107 ADAPTADOS aos
//   planos desta história (o close de Ezequiel do 07 → o close de Isaías do 04; o povo do 06 → o povo do 02; o ímpio do 15 → o povo do 15; o plano da luz do 02 → o 05
//   com a luz da praça), alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor ou fé nesta história), e os novos [142] NO LIMITE no fim
//   (regra 140). Saíram os casos da torre, do aviso, do quieto, do virar o rosto, do olhar a mão e do olhar casado, junto com as regras deles
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, cards[k].m.position.y, z); cards[k].m.updateMatrixWorld(); };
  const J = _pose.isaias, C1 = _pose.cort1, Pv = _pose.pv2, P3 = _pose.cort2, Hm = _pose.homem;
  const JX = cards.isaias.m.position;
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  // [revisão v143 r2] na lente distante do povo (D 60) afastar o cartão tira ele do quadro: o caso no limite ENCOLHE o cartão (escala) até a altura visível pedida
  const altEsc = (k, a) => { for (let i = 0; i < 6; i++) { const m = cards[k].m; m.scale.setScalar(m.scale.x * a / altV(k)); m.updateMatrixWorld(); } };
  // a margem DIREITA do contorno DESENHADO (a mesma conta da V10 de p_audit.js) e o deslize lateral até ela dar o alvo
  const margemD = k => { const c = cards[k], q = c.q; let x1 = -1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let b = -1;
      for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) b = i; if (b < 0) continue; const P = doCartao(k, b / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const y = (1 - r[1]) / 2; if (y < 0 || y > 1) continue; x1 = Math.max(x1, (r[0] + 1) / 2); } return 1 - x1; };
  const margemPara = (k, alvo) => { const P0 = cards[k].m.position.clone(), R = camR(); let a = -3, b = 3; for (let i = 0; i < 40; i++) { const m = (a + b) / 2, P = P0.clone().addScaledVector(R, m); mv(k, P.x, P.z); if (margemD(k) > alvo) a = m; else b = m; } const P = P0.clone().addScaledVector(R, a); mv(k, P.x, P.z); };
  const vaoPara = alvo => { for (let i = 0; i < 3; i++) { const v = vaoCabecas('cort1', 'pv2'), ppm = fPx() / cam.position.distanceTo(cards.pv2.m.position), P = cards.pv2.m.position.clone().addScaledVector(camR(), (alvo * W - v) / ppm); mv('pv2', P.x, P.z); } };
  // (gerais, herdados: o close de Isaías é o 04; o povo é o 02)
  if (T === 'cortado' && em('04')) { cards.isaias.m.position.x -= 1.4; cards.isaias.m.updateMatrixWorld(); }
  if (T === 'citado' && em('03')) _foco = [];
  if (T === 'antebracoX' && em('04') && J) Object.assign(J.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('04') && J) Object.assign(J.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('04') && J && t > 7.5) { J.arms = { ...(J.arms || SOLTO_O), ...ikBaixo(1, 470, 560) }; const P = J.arms, m = bracoPos(P, 1).mao, s0 = ramoDe(P, 1); if (Math.round(t * 30) % 2) Object.assign(P, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('04') && J && Math.abs(t - 7.86) < 0.05) J.blink = true;   // [142] o piscar em cima de "enquanto" (7,54–8,05)
  if (T === 'fala' && em('04')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('01')) { hemi.intensity *= 1 + 4 * ease(t, 2.7, 3); key.intensity *= 1 + 4 * ease(t, 2.7, 3); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('17')) camAt([ISP[0], 0.55, ISP[1] + 1.6], [ISP[0], 0.35, ISP[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('04') && J) { J.palmas = 'e'; if (!_falam.includes('isaias')) _falam.push('isaias'); }
  if (T === 'fatia' && em('01') && cards.pv2.m.visible) { _foco = _foco.filter(k => k !== 'pv2'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.pv2.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('pv2', P.x, cards.pv2.m.position.z); }
  if (T === 'maosDadas' && em('01')) { const a = _maos.cort1, b = _maos.pv2; if (a && b) { a[0] = V3(a[0].x, 0.85, a[0].z); b[1] = V3(a[0].x - 0.03, 0.85, a[0].z); } }
  if (T === 'maoCabeca' && em('01') && C1) { const P = cards.pv2.m.position; mv('cort1', P.x - 0.7, P.z); Object.assign(C1.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('04') && J) Object.assign(J.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('01')) cards.merc.m.visible = false;   // [revisão v143 r2] o 01 pede os SEIS do povo inteiros: some merc → só 5 (o limite é 6)
  if (T === 'ceuFaixa' && em('01')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('04') && J) { Object.assign(J.arms, ikRamo(1, 340, 470, 1)); J.palmas = 'd'; J.palmasK = 1; }
  if (T === 'altZero' && em('04')) _alt = 0;
  if (T === 'figRosto' && em('01') && cards.pv2.m.visible) { _foco = _foco.filter(k => k !== 'pv2'); _grupo = null; const P = cards.cort1.m.position; mv('pv2', P.x + 0.05, P.z - 0.2); }   // [r2] 0,2 m atrás: na câmera a 40° o rosto do pv2 cai DENTRO da caixa do cort1 (com 0,4 subia acima da cabeça dele)
  // [142] a câmera do FIM do 13 (Isaías de meio corpo) no começo do 14 (o close dele): o mesmo ângulo e tamanho, o corte 13 → 14 vira jump cut
  const cam13 = () => { const al = [ISP[0], 1.1, ISP[1]]; camAt(pos(al, -23, 5.3, 0.25), al, 38); };
  if (T === 'jumpCut' && em('14') && t < 27.6) cam13();
  if (T === 'maoCai' && em('13') && J && t > 27.1) Object.assign(J.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 13 (no 14 ela está baixa)
  if (T === 'poseSalta' && em('14') && J && t < 27.5) Object.assign(J.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));   // as mãos saltam para os lados nos 1ºs quadros do 14
  if (T === 'surge' && em('01') && t < 3 && cards.pv2.m.visible) cards.pv2.m.visible = false;
  if (T === 'citadoEscondido' && em('03')) { const F = rostoCartao('isaias'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('01') && C1 && Pv) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.5, P.z - 0.4); Object.assign(C1.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('cort1', ...bracoPos(C1.arms, 1).cot), m = uvVis('pv2', Cw); Object.assign(Pv.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && em('19') && J) { _maoPeito = { k: 'isaias', desde: 40.8 }; Object.assign(J.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('01') && cards.pv2.m.visible) { const F = frente(rostoCartao('pv2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('01') && cards.pv2.m.visible) cards.pv2.m.material.opacity = 0.5;
  if (T === 'tinge' && em('01') && cards.pv2.m.visible) cards.pv2.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 2.6, 3.3)));
  if (T === 'tingeCorte' && em('14') && cards.isaias.m.visible) cards.isaias.m.material.color.set('#7a6a70');   // Isaías muda de cor no corte 13 → 14
  if (T === 'maoBarba' && em('04') && J) Object.assign(J.arms, ikRamo(1, 440, 360, ramoDe(J.arms, 1)));
  if (T === 'cabeca12' && em('01') && cards.pv2.m.visible) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('01') && cards.pv2.m.visible) { const P = cards.cort1.m.position; mv('pv2', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('05') && Hm) { Hm.look = 0; Hm.cabeca = 0; }
  if (T === 'sentado' && em('03') && J) J.sd = 1;
  if (T === 'figuraLuz' && em('04') && J) J.luz = true;
  if (T === 'letra' && em('04') && J) J.decreto = true;
  if (T === 'maoMeio' && em('04') && J && t > 7.5) Object.assign(J.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de Ezequiel do 07 ou no povo do 06: a regra continua viva)
  if (T === 'gotaAntes' && em('04') && J && t > 7.4) { chuvaTraco(t, 'isaias', 7.6, -1, 0.9, 7.8, 0.35, 12); J.concha = null; }
  if (T === 'darSalta' && em('04') && t > 7.4 && t < 7.7) { MOEDA_LEAD.position.copy(frente(maoW('isaias', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('isaias', -1), 0.06), palavra: 7.7, desde: 7.3, dono: null, recebe: 'isaias' }; }
  if (T === 'receberSemConcha' && em('04') && J && t > 7.4 && t < 7.9) { MOEDA_LEAD.position.copy(frente(maoW('isaias', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('isaias', -1), 0.06), palavra: 7.7, desde: 7.3, dono: null, recebe: 'isaias' }; J.concha = null; }
  if (T === 'luzAntes' && em('07')) contraluz('homem', 1);   // a luz do Senhor fora dos planos dela (no caminho antes da volta)
  if (T === 'luzCedo' && em('01') && t < 0.08) feixeChao(LUZ_P, FEIXE_O, 1, 1);   // [142] a luz no 01 ANTES de "senhor" (0,08)
  if (T === 'bebeVinho' && em('01') && C1) { C1.calice = 'd'; C1.frente = 'd'; }
  if (T === 'rubor' && em('01') && C1) C1.rubor = 1;
  if (T === 'caliceAlto' && em('01') && C1) { C1.calice = 'd'; Object.assign(C1.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('01')) _fonte = true;
  if (T === 'jatoLonge' && em('01') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('01') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05), t, false); C1.concha = null; }
  if (T === 'bebeLonge' && em('01') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = true; C1.concha = 'd'; }
  if (T === 'bebeSeco' && em('01') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = false; C1.concha = 'd'; }
  if (T === 'gotaRosto' && em('01') && C1) _gotasMao = [rostoCartao('cort1')];
  if (T === 'vendMoeda' && em('01') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = 'e'; Pv.moedas = 'e'; }
  if (T === 'moedaSome' && em('01') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = null; Pv.palmas = 'e'; }
  if (T === 'semRecusa' && em('01') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv2', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = null; }
  if (T === 'naoQueixo' && em('01') && Pv) { Object.assign(Pv.arms, ikBaixo(-1, 266, 489)); Pv.palmas = 'e'; Pv.palmasK = 0.85; _nao = { k: 'pv2', sd: -1 }; }
  if (T === 'cestoCheio' && em('01')) _cestoVazio = { k: 'pv2' };
  if (T === 'cestoSorri' && em('01') && C1) { _cestoVazio = { k: 'cort1' }; C1.e = 'alegre'; }
  // [142] no 15 quem OUVE é o povo (Isaías fala fora do quadro): pv2 ouvindo cort1, que fica à esquerda dele — olhando para longe / sem erguer nem inclinar
  if (T === 'ouveVira' && em('15') && Pv) { _ouve = { ks: ['pv2'], desde: 0, alvo: 'cort1' }; Pv.look = 0.5; }
  if (T === 'ouveReto' && em('15') && Pv) { _ouve = { ks: ['pv2'], desde: 0, alvo: 'cort1' }; Pv.look = -0.5; Pv.ergue = 0; Pv.cabeca = 0; }
  if (T === 'almaSem' && em('01')) _alma = { k: 'pv2', desde: 0 };
  if (T === 'almaFrente' && em('01')) { _alma = { k: 'pv2', desde: 0 }; brilha('pv2', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pv2' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'moedaDupla' && em('01')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('cort1', 1), 0.06)); pessoa('merc', POVO.pv2[0] + 0.6, -0.9, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('04') && t > 7.4) { chuvaTraco(t, 'isaias', 7.6, -1, 0.9, 7.8, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(JX.x - 0.4, JX.y + 1.0 + 0.05 * i, JX.z); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('01') && C1) Object.assign(C1.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('07')) { const px = ss => { const [x, z] = noCaminho(ss); return proj(x, 1.0, z)[0]; }, x0 = px(4.95); let a = 4.95, b = 6.0;   // [revisão v143 r1] NO LIMITE: a ida encurtada até cruzar 32,5% da largura (0,65 em NDC; o limite é 1/3)
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (Math.abs(px(m) - x0) < 0.65) a = m; else b = m; }
    const [x, z] = noCaminho(lerp(4.95, a, clamp((t - CORTES142[6]) / 1.4))); mv('homem', x, z); _partida = { homem: proj(x, 1.0, z)[0] }; }
  if (T === 'gotaDisco' && em('04') && t > 7.4) orbe(V3(JX.x - 0.8, JX.y + 2.0, JX.z), 1);
  if (T === 'bocaAntiga' && em('01') && C1) { Object.assign(C1.arms, ikRamo(1, 400, 440, -1)); C1.frente = 'd'; C1.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('01') && t > 2.8) { _come = { k: 'cort1', palavra: 99 }; migalhas(t, 2.8, frente(poseCartao('cort1', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && em('01') && C1) { paoOferta('cort1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'cort1', O: PAO.m }; }
  if (T === 'gola' && em('19') && J) { _maoPeito = { k: 'isaias', desde: 40.8 }; Object.assign(J.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha/senta é pv2 do 06)
  if (T === 'semSolas' && em('01') && Pv) { Pv.aj = 1; Pv.solas = false; camAt(pos([POVO.pv2[0], 0.6, POVO.pv2[1]], -8, 3.0, 2.6), [POVO.pv2[0], 0.6, POVO.pv2[1]], 34, false); }
  if (T === 'ajoelhaBaixo' && em('01') && Pv) { Pv.aj = 1; Pv.solas = true; const A = camPovo(0, 60, 4.92, [0, 0, 0], 34.4); camAt(A.P, A.al, A.fov, false); }   // [revisão v143 r2] o 01 tem câmera a 40°: o caso baixa a MESMA câmera para 34° (no limite: < 35°) com as solas à mostra
  if (T === 'ajoelhaSalta' && em('01') && Pv && t > 2.8 && t < 3.3) { Pv.aj = Math.round(t * 30) % 2 ? 1 : 0; Pv.solas = true; _ajoelha = { k: 'pv2' }; }
  if (T === 'sentadoFrente' && em('01') && Pv) Pv.sd = 1;
  if (T === 'bordaV10' && em('01') && cards.pv2.m.visible) margemPara('pv2', 0.049);   // [revisão v143 r2] pv2 do grupo com o contorno desenhado a 4,9% da borda direita (no limite: < 5%)
  if (T === 'cabeloMao' && em('01') && Pv) Object.assign(Pv.arms, ikBaixo(-1, 150, 360), ikBaixo(1, 450, 360));   // as mãos junto do VÉU de pv2 (regra 199)
  if (T === 'maoEncosta' && em('01') && C1 && Pv) { const P = cards.pv2.m.position; mv('cort1', P.x - 0.62, P.z); Object.assign(C1.arms, ikRamo(1, 660, 560, 1)); }
  // (C1 herdada de 107: o CLAMOR, com o estado forçado no 19 — nesta história ninguém clama: a regra continua viva)
  if (T === 'clamorSorri' && em('19') && J) { _clamor = { k: 'isaias', desde: 0 }; J.e = 'alegre'; }
  if (T === 'clamorErgue' && em('19') && J) { _clamor = { k: 'isaias', desde: 0 }; J.e = 'falaChoque'; Object.assign(J.arms, ikBaixo(-1, -24, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'silencioFala' && em('04') && J) { _silencio = { k: 'isaias', a: 0, b: 99 }; J.e = 'falaCalmo'; }
  if (T === 'empurra' && em('01') && C1) { _despacha = { k: 'cort1', desde: 0, ate: 99 }; C1.palmas = 'e'; }
  if (T === 'feSemSorriso' && em('04') && J) { _fe = { k: 'isaias', desde: 0 }; J.e = 'serenoN'; J.concha = 'e'; }
  if (T === 'jumpCut78' && em('14') && t < 27.6) cam13();   // a câmera do FIM do 13: o corte 13 → 14 vira jump cut (só no audit-faixa: regra 78)
  // (de 115, adaptados)
  if (T === 'altVisivel' && em('01') && cards.pv2.m.visible) altEsc('pv2', 0.2455);   // pv2 do grupo NO LIMITE EXATO: 24,55% de altura visível (o limite efetivo da R2 é 25% − 0,4 = 24,6%) [r3: era 24,05%]
  if (T === 'pequenoReage' && em('01') && C1) { _grupo = null; _foco = ['pv2']; altEsc('cort1', 0.2485); C1.e = t > 2.6 ? 'ri' : 'serenoN'; }   // [142] cort1 (fora do foco e do grupo) REAGE com 24,85% (o limite da G1 é 24,9%) [r3: era 24,05%]
  if (T === 'festaSemSorriso' && em('01') && Pv) { _festa = { ks: ['pv2', 'cort1'], desde: 0 }; Pv.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('01') && C1) { _festa = { ks: ['pv2', 'cort1'], desde: 0 }; Pv.e = 'alegre'; C1.e = 'alegre'; Object.assign(C1.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'cochichoEncosta' && em('01') && cards.pv2.m.visible) { _cochicha = { ks: ['cort1', 'pv2'], desde: 0 }; vaoPara(0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('01') && cards.pv2.m.visible) { _cochicha = { ks: ['cort1', 'pv2'], desde: 0 }; vaoPara(0.053); }   // 5,3% (> 5%)
  if (T === 'virilha' && em('04') && J && t > 7.49 && t < 7.61) Object.assign(J.arms, ikRamo(1, 404, 616, 1));
  if (T === 'virilhaJuntas' && em('04') && J && t > 7.49 && t < 7.54) Object.assign(J.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'pupilaAlta' && em('04') && J) J.cima = 0.31;
  // (de 122/127/132: a luz do Senhor, o feixe, o braço do peito, o T, a mão no peito — o plano da luz é o 05, na praça, com o homem)
  if (T === 'luzFraca' && em('01') && t > 2.4) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);
    const ps = POOLS.p.filter(m => m.visible), o0 = ps.map(m => m.material.opacity), poe = f => ps.forEach((m, i) => m.material.opacity = o0[i] * f); let a = 0, b = 1;
    for (let i = 0; i < 14; i++) { const f = (a + b) / 2; poe(f); const g = deltaLuz(); if (g >= 40) b = f; else if (g < 38.5) a = f; else break; } }
  if (T === 'feixeCabeca' && em('01') && _feixe) { const k = 'cort1', Rt = camR(); _feixe.k = null;
    const vao = () => { const Fc = rostoCartao(k), qf = SPx(Fc), r = Math.abs(SPx(poseCartao(k, 476, 300))[0] - qf[0]); let rr = 0; for (const m of _feixe.ms) { const hh = 0.5 * m.scale.y, d = (Fc.y - m.position.y) / hh; if (Math.abs(d) < 1) rr = Math.max(rr, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); }
      const A = V3(_feixe.P.x, Fc.y, _feixe.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(Rt, rr))[0] - qa[0]); return { v: Math.abs(qa[0] - qf[0]) - Rpx - r, lado: Math.sign(qa[0] - qf[0]) || 1, ppm: fPx() / cam.position.distanceTo(A) }; };
    for (let i = 0; i < 5; i++) { const o = vao(), dx = -o.lado * (o.v - 0.009 * W) / o.ppm; _feixe.ms.forEach(m => { m.position.addScaledVector(Rt, dx); m.updateMatrixWorld(); }); _feixe.P = _feixe.P.clone().addScaledVector(Rt, dx); } }
  if (T === 'feixeOutro' && em('01') && _feixe) { pessoa('homem', LUZ_P.x - 1.6, LUZ_P.z + 0.6, { e: 'serenoN', ...SOLTO_O }, L_TESTE()); const P0 = cards.homem.m.position.clone(), R = camR(), s = -Math.sign(SPx(P0)[0] - SPx(_feixe.P)[0]) || -1; let a = 0, b = 2.0;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; mv('homem', P0.x + s * R.x * m, P0.z + s * R.z * m); if (vaoFeixe('homem').vao > 0.009 * W) a = m; else b = m; } mv('homem', P0.x + s * R.x * b, P0.z + s * R.z * b); }   // [revisão v143 r2] no 01 (o 05 não mostra mais a luz): o homem, posto ao lado da fileira de trás
  if (T === 'peitoBaixo17' && em('19') && J) { _maoPeito = { k: 'isaias', desde: 40.8 }; const q = 430 + 58 * Math.min(1, J.queixo || 0) - 26 * (J.ergue || 0); Object.assign(J.arms, ikBaixo(-1, 298, 610 - 0.66 * (610 - q))); }
  if (T === 'bracoPeito' && em('04') && J) { const a1 = Math.atan2(-31, Math.sqrt(120 * 120 - 31 * 31)), a2 = Math.atan2(41, -Math.sqrt(120 * 120 - 41 * 41)); J.arms.armR = a1; J.arms.bendR = a2 - a1; }
  if (T === 'bracoTLargo' && em('04') && J) { const a1 = Math.acos(34 / 120); J.arms.armL = a1; J.arms.bendL = -a1; }
  // (B1/B2/B2b de 127, NO LIMITE, nos closes desta história)
  // [142] (B1) a MÃO que SALTA: no 11, quando a palma vai para o povo (20,0–20,5), o quadro de 20,27 leva a mão esquerda 5,1% da largura (o limite é 5%)
  if (T === 'maoSalta' && em('11') && J && t >= 20.25 && t < 20.29) { const A = _maoTela142['isaias|-1|' + (Math.round(t * 30) - 1)];
    if (A) { const d = k => { Object.assign(J.arms, angCaminho(SOLTO_O, FALA_E, k)); const q = SPx(poseCartao('isaias', ...bracoPos(J.arms, -1).mao)); return Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; };
      let a = ease(t, 20.0, 20.5), b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (d(m) < 0.051) a = m; else b = m; } d(b); } }
  if (T === 'bracosW' && em('04') && J && t > 7.5) { const a2 = Math.PI - Math.atan(0.59); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.3, bendR: a2 - 0.3, armL: 0.3, bendL: a2 - 0.3 }); }
  if (T === 'punhosW' && em('04') && J && t > 7.49 && t < 7.62) { const a2 = Math.PI + Math.asin((386 + Math.sin(0.2) * 120 - 358.2) / 120); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.2, bendR: a2 - 0.2, armL: 0.2, bendL: a2 - 0.2 }); }   // as duas mãos altas no peito por 4 quadros (o limite é 3)
  // ——— [142] os casos NOVOS, NO LIMITE (regra 140) ———
  // (E1) no 05, depois de 10,3: o homem ainda com o passo / o rosto erguido só 0,19 (o limite é 0,2) / o olhar 0,29 para a luz (0,3) / a cabeça 2,9 para a luz (3)
  if (T === 'ergueAnda' && em('05') && Hm && t > 10.31) Hm.anda = true;
  if (T === 'ergueBaixo' && em('05') && Hm && t > 10.31) Hm.ergue = 0.19;
  if (T === 'ergueOlha' && em('05') && Hm && t > 10.31) Hm.look = 0.29;
  if (T === 'ergueCabeca' && em('05') && Hm && t > 10.31) Hm.cabeca = 2.9;
  if (T === 'ergueFecha' && em('05') && Hm && t > 10.31) Hm.e = 'sereno';
  // (V2) no 20, a câmera acompanha o homem 5% MAIS RÁPIDO que ele (ele recua um pouquinho na tela a cada quadro) / o olhar 0,29 para a luz (0,3) /
  //   no último quadro do 20 ele cruzou só 32,9% da largura (o limite é 1/3): o s dele achado por bisseção
  if (T === 'voltaRecua' && em('20') && Hm) { const P0 = noCaminho(5.6), P = cards.homem.m.position, d = V3(P.x - P0[0], 0, P.z - P0[1]).multiplyScalar(1.05), B0 = noCaminho(5.1);
    const A = [B0[0] + d.x, 1.0, B0[1] + d.z]; camAt(pos(A, 10, 7.0, 1.4), A, 38, false); }
  if (T === 'voltaOlha' && em('20') && Hm) Hm.look = -0.29;
  if (T === 'voltaCurta' && em('20') && Hm && t > 47.14) { const A = _volAnt142['20 voltar|homem|' + (Math.round(t * 30) - 1)]; if (A) { const lado = ladoLuz('homem', LUZ_E);
    const tot = s => { const [x, z] = noCaminho(s); mv('homem', x, z); return (SPx(cards.homem.m.position)[0] - A.x0) * lado / W; };
    let a = 3.3, b = 5.6; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (tot(m) > 0.329) a = m; else b = m; } tot(a); } }
  // (A2) no 12, depois de 24,0: pv2 com o 'calmo' (pálpebra a meio: lê presunçoso) / o olhar 0,29 para a luz (0,3) / o rosto erguido só 0,14 (0,15)
  if (T === 'alivioCalmo' && em('12') && Pv && t > 24.01) Pv.e = 'calmo';
  if (T === 'alivioOlha' && em('12') && Pv && t > 24.01) Pv.look = -0.29;
  if (T === 'alivioErgue' && em('12') && Pv && t > 24.01) Pv.ergue = 0.14;
  // (P1) no 10, pv2 RI no meio do "pera… mesmo depois de tudo?"
  if (T === 'peraRi' && em('10') && Pv) Pv.e = 'ri';
  // (N1) no 02, pv2 (à DIREITA da luz) olha 0,01 para o lado dela (o limite é 0: ninguém olha para ela)
  if (T === 'costasOlha' && em('01') && Pv) Pv.look = -0.01;
  // (PS1) no 01, vend (a fileira do meio, à esquerda) recua para PERTO da fileira de trás até os pés de cort1 ficarem só 2,9% acima da cabeça dele (o limite é 3%): o z dele por bisseção
  if (T === 'peSobreCabeca' && em('01') && cards.vend.m.visible) { const P0 = cards.vend.m.position.clone(), gap = z => { mv('vend', P0.x, z); return (SPx(topoCartao('vend'))[1] - SPx(cards.cort1.m.position)[1]) / H; };
    let a = P0.z, b = POVO.cort1[1]; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (gap(m) > 0.029) a = m; else b = m; } mv('vend', P0.x, a); }
  // (G1) no 05, uma peça do feixe com a textura de BORDA com alfa 3 (o limite é 2 de 255)
  if (T === 'glowBorda' && em('01')) { const m = POOLS.p.find(q => q.visible); if (m) { if (!m.userData.duro) { const c = canvas(16, 16), g = c.getContext('2d'); g.fillStyle = 'rgba(255,236,170,0.0118)'; g.fillRect(0, 0, 16, 16); m.userData.duro = tex(c); } m.material.map = m.userData.duro; } }
  // (C1) no 07, o céu do caminho com o topo 3 tons mais escuro (o limite é 2)
  if (T === 'ceuNuvem' && em('07')) { const c = skyMat.uniforms.top.value; c.setRGB(c.r - 3 / 255, c.g, c.b); }
}
// a luz da cena para um cartão posto pelo caso de teste (a mesma do quadro)
function L_TESTE() { return '#ffffff'; }
