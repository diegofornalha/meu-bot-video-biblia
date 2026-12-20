// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/131-mulher-adultera/partes/testes.sh): os gerais herdados de 107/106/105/103 e de [110]/[119]/[124]/[128],
//   adaptados a ESTES planos (alguns com o estado forçado: a regra continua viva mesmo sem fonte, moeda, cesto ou luz nesta história) e os novos [131].
//   Os casos "no LIMITE" (regra 140) passam do limite por pouco: poseSalta, borda04, cotoveloDentro, linhaRente, pedraBorda, pedraLimite, pedraDesvia, quina131, peitoLimite.
//   Planos usados: 14 (Jesus de perto, a palma de "quem", 27,95–29,45), 08 (os acusadores, 16,35–18,85), 05 (fa1 de perto, 10,25–12,75), 12 (fa1 e fa2, 24,78–26,45),
//   06 (anc1 de perto com a pedra), 10/13 (Jesus escreve/levanta), 18 (a saída), 22–26 (o perdão).
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = _pose.jesus, Fp = _pose.fa1, F2p = _pose.fa2, Mp = _pose.mulher, Ap = _pose.anc1;
  // ——— (gerais, herdados de 107/105/101/099/095) — Jesus de perto com a palma: o 14 ("quem aí tiver sem pecado", palma desde 28,2) ———
  if (T === 'cortado' && em('14')) { cards.jesus.m.position.x -= 1.4; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('14') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('14') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('14') && Jp && t > 28.45) { const Pa = Jp.arms, m = bracoPos(Pa, 1).mao, s0 = ramoDe(Pa, 1); if (Math.round(t * 30) % 2) Object.assign(Pa, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('14') && Jp && Math.abs(t - 28.50) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('14')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('26')) { hemi.intensity *= 1 + 4 * ease(t, 55.8, 56.1); key.intensity *= 1 + 4 * ease(t, 55.8, 56.1); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('11')) camAt([LMU[0], 0.55, LMU[1] + 1.6], [LMU[0], 0.35, LMU[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('14') && Jp) Jp.palmas = 'e';
  if (T === 'fatia' && em('08') && cards.fa2.m.visible) { _foco = _foco.filter(k => k !== 'fa2'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.fa2.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('fa2', P.x, P.z); }   // fa2 fora do _foco, fatiado pela borda direita
  if (T === 'maosDadas' && em('08')) { const a = _maos.fa1, b = _maos.fa2; if (a && b) { a[1] = a[1].clone(); a[1].y = 1.0; b[0] = V3(a[1].x + 0.03, 1.0, a[1].z); } }   // as duas mãos erguidas e juntas
  if (T === 'maoCabeca' && em('08') && F2p) { const P = cards.fa1.m.position; mv('fa2', P.x + 0.7, P.z); Object.assign(F2p.arms, ikRamo(-1, -10, 330, -1)); }
  if (T === 'bracoT' && em('14') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('08')) cards.fa2.m.visible = false;
  if (T === 'ceuFaixa' && em('05')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('14') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('14')) _alt = 0;
  if (T === 'figRosto' && em('08') && cards.fa2.m.visible) { _foco = _foco.filter(k => k !== 'fa2'); _grupo = null; const P = cards.fa1.m.position; mv('fa2', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('23') && t < 44.95) { const al = [OX - 0.42, 1.15, -1.2]; camAt(pos(al, -17, 6.9, 0.45), al, 38, false); }   // a câmera do FIM do 22 (yaw −17, d 6,9) no começo do 23 (a mulher nos dois: mesmo tamanho, mesmo lugar)
  if (T === 'maoCai' && em('24') && Jp && t > 49.0) Object.assign(Jp.arms, ikRamo(-1, 160, 470, -1));   // a mão esquerda de Jesus ERGUIDA no fim do 24 (no 25 ela está caída)
  if (T === 'poseSalta' && em('25') && Jp && t < 49.5) Object.assign(Jp.arms, POSE_SALTA_131);   // [regra 81 no LIMITE] no corte 24 → 25 a mão esquerda de Jesus salta 84 px (limite 80)
  if (T === 'surge' && em('04') && t < 8.8 && cards.fa1.m.visible) cards.fa1.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('jesus'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, 0.55 * F.distanceTo(Cc)); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }   // [rev 1] (a câmera BAIXA do 01 fica abaixo de 1,62: o d5 no meio do raio câmera → rosto)
  if (T === 'bracoEnganchado' && em('08') && F2p) { const P = cards.fa1.m.position; mv('fa2', P.x + 0.45, P.z - 0.15); Object.assign(F2p.arms, ikRamo(-1, 165, 560, -1)); }
  if (T === 'peitoBaixo' && em('14') && Jp && t > 28.4) { _maoPeito = { k: 'jesus', desde: 28.2 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('08') && cards.fa2.m.visible) { const F = frente(rostoCartao('fa2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('08') && cards.fa2.m.visible) cards.fa2.m.material.opacity = 0.5;
  if (T === 'tinge' && em('26') && cards.mulher.m.visible) cards.mulher.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 55.6, 56.3)));
  if (T === 'tingeCorte' && em('14') && cards.jesus.m.visible) cards.jesus.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('14') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('08') && cards.fa2.m.visible) { const P = cards.fa1.m.position; mv('fa2', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('08') && cards.fa2.m.visible) { const P = cards.fa1.m.position; mv('fa2', P.x + 0.05, P.z - 0.6); }
  if (T === 'objCortado' && em('06') && visivel(PEDRAS[0])) { PEDRAS[0].position.add(camR().multiplyScalar(1.6)); PEDRAS[0].updateMatrixWorld(true); }   // a pedra (objeto-chave do 06) cortada pela borda direita
  if (T === 'olhar' && em('08') && Fp) { Fp.look = 0; Fp.cabeca = 0; }
  if (T === 'sentado' && em('05') && Fp) Fp.sd = 1;
  if (T === 'figuraLuz' && em('14') && Jp) Jp.luz = true;
  if (T === 'letra' && em('14') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('14') && Jp && t > 28.45) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // ——— (de 107, com o estado forçado num plano desta história: a regra continua viva) ———
  if (T === 'gotaAntes' && em('24') && Jp && t > 47.0) { chuvaTraco(t, 'jesus', 47.19, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'luzAntes' && em('05')) contraluz('fa1', 1);
  if (T === 'bebeVinho' && em('05') && Fp) { Fp.calice = 'd'; Fp.frente = 'd'; }
  if (T === 'rubor' && em('05') && Fp) Fp.rubor = 1;
  if (T === 'caliceAlto' && em('05') && Fp) { Fp.calice = 'd'; Object.assign(Fp.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('05')) _fonte = true;
  if (T === 'jatoLonge' && em('05') && Fp) { _fonte = true; _beber = { k: 'fa1', desde: 99 }; jatoAte(frente(maoW('fa1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('05') && Fp) { _fonte = true; _beber = { k: 'fa1', desde: 99 }; jatoAte(frente(maoW('fa1', 1), 0.05), t, false); Fp.concha = null; }
  if (T === 'bebeLonge' && em('05') && Fp) { _beber = { k: 'fa1', desde: 0 }; POCA_MAO.visible = true; Fp.concha = 'd'; }
  if (T === 'bebeSeco' && em('05') && Fp) { _beber = { k: 'fa1', desde: 0 }; POCA_MAO.visible = false; Fp.concha = 'd'; }
  if (T === 'gotaRosto' && em('05') && Fp) _gotasMao = [rostoCartao('fa1')];
  if (T === 'vendMoeda' && em('12') && Fp && F2p) { _semPreco = { dono: 'fa1', vend: 'fa2', desde: 0, ate: 99 }; Fp.moedas = 'd'; F2p.palmas = 'e'; F2p.moedas = 'e'; }
  if (T === 'moedaSome' && em('12') && Fp && F2p) { _semPreco = { dono: 'fa1', vend: 'fa2', desde: 0, ate: 99 }; Fp.moedas = null; F2p.palmas = 'e'; }
  if (T === 'semRecusa' && em('12') && Fp && F2p) { _semPreco = { dono: 'fa1', vend: 'fa2', desde: 0, ate: 99 }; Fp.moedas = 'd'; F2p.palmas = null; }
  if (T === 'naoQueixo' && em('12') && F2p) { Object.assign(F2p.arms, ikBaixo(-1, 266, 489)); F2p.palmas = 'e'; F2p.palmasK = 0.85; _nao = { k: 'fa2', sd: -1 }; }
  if (T === 'cestoCheio' && em('05')) _cestoVazio = { k: 'fa1' };
  if (T === 'cestoSorri' && em('05') && Fp) { _cestoVazio = { k: 'fa1' }; Fp.e = 'alegre'; }
  if (T === 'ouveVira' && em('22') && Mp) { _ouve = { ks: ['mulher'], desde: 0, alvo: 'jesus' }; Mp.look = 0.5; }
  if (T === 'ouveReto' && em('22') && Mp) { _ouve = { ks: ['mulher'], desde: 0, alvo: 'jesus' }; Mp.ergue = 0; Mp.cabeca = 0; }
  if (T === 'almaSem' && em('23')) _alma = { k: 'mulher', desde: 0 };
  if (T === 'almaFrente' && em('23')) { _alma = { k: 'mulher', desde: 0 }; brilha('mulher', 1); GLOWS.forEach(m => { if (m.userData.dono === 'mulher' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('05') && Fp) { _come = { k: 'fa1', palavra: t }; Fp.paoMao = 'd'; Object.assign(Fp.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('05') && Fp) { _come = { k: 'fa1', palavra: t - 0.3 }; Fp.paoMao = 'd'; Fp.paoMordido = false; }
  if (T === 'moedaDupla' && em('05')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('fa1', 1), 0.06)); pessoa('merc', LF1[0] + 0.9, LF1[1] - 1.2, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('24') && t > 47.0) { chuvaTraco(t, 'jesus', 47.19, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(LJ[0] - 0.4, 1.0 + 0.05 * i, LJ[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('05') && Fp) Object.assign(Fp.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('18')) { const x = LA1[0] + 0.5 * clamp((t - 35.5) / 1.35); mv('anc1', x, LA1[1]); _partida = { anc1: proj(x, 1.0, LA1[1])[0] }; }
  if (T === 'gotaDisco' && em('24') && t > 47.0) orbe(V3(LJ[0] - 0.8, 2.0, LJ[1]), 1);
  if (T === 'bocaAntiga' && em('05') && Fp) { Object.assign(Fp.arms, ikRamo(1, 400, 440, -1)); Fp.frente = 'd'; Fp.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('05') && t > 11.0) { _come = { k: 'fa1', palavra: 99 }; migalhas(t, 11.0, frente(poseCartao('fa1', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && em('05') && Fp) { paoOferta('fa1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'fa1', O: PAO.m }; }
  if (T === 'gola' && em('14') && Jp && t > 28.4) { _maoPeito = { k: 'jesus', desde: 28.2 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // ——— [110] o ajoelhar (aqui é Jesus que se senta sobre os calcanhares: as regras valem de verdade) ———
  if (T === 'semSolas' && em('10') && Jp) Jp.solas = false;
  if (T === 'ajoelhaBaixo' && em('05') && Fp) { Fp.aj = 1; Fp.solas = true; }   // fa1 ajoelhado num plano de câmera baixa (de frente)
  if (T === 'ajoelhaSalta' && em('10') && Jp && t > 21.0 && t < 21.4) { _ajoelha = { k: 'jesus', a: 20.9, b: 21.5 }; Jp.aj = Math.round(t * 30) % 2 ? 1 : 0; }
  if (T === 'sentadoFrente' && em('25') && Mp) Mp.sd = 1;
  if (T === 'bordaV10' && em('08') && cards.fa2.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.fa2.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('fa2', P.x - 0.32, cards.fa2.m.position.z); }
  if (T === 'borda04' && em('08') && cards.fa2.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.fa2.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('fa2', P.x - BORDA04_DX, cards.fa2.m.position.z); }   // [regra 156 no LIMITE] fa2 a ~4,6% da borda direita
  if (T === 'cabeloMao' && em('14') && Jp) { Object.assign(Jp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Jp.concha = true; }   // as mãos junto do CABELO comprido de Jesus (regra 199)
  if (T === 'maoEncosta' && em('08') && Fp && F2p) { const P = cards.fa1.m.position; mv('fa2', P.x + 0.62, P.z); Object.assign(Fp.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'jesusBravo' && em('24') && Jp) Jp.e = 'angry';
  if (T === 'medo' && em('05') && Fp) Fp.e = 'medo';
  // [124] (C1 no LIMITE) o braço com o cotovelo 23 px para DENTRO (limite 20)
  if (T === 'cotoveloDentro' && em('05') && Fp) Object.assign(Fp.arms, ikRamo(-1, 175, 687, 1));
  // ——— [131] o cenário: a ARESTA (R1) das colunas do santuário e o ARCO escuro da porta (A1) atrás da cabeça; a LINHA do templo rente ao topo (M1, no LIMITE) ———
  const atras = (k, A, d) => { const F = rostoCartao(k), dir = F.clone().sub(A).normalize(), C = F.clone().addScaledVector(dir, d); camAt(C.toArray(), F.toArray(), 34, false); const m = cards[k].m; poe(k, m.position.x, m.position.z); };
  if (T === 'arestaColuna' && em('11')) atras('mulher', V3(CASA_O[0] - 1.0 + 0.26, 4.6, CASA_O[1] + 2.55 + 0.26), 3.4);   // a quina da COLUNA do santuário bem atrás da cabeça
  if (T === 'arcoCabeca' && em('11')) atras('mulher', V3(PORTA_O[0], 2.75, PORTA_O[1]), 3.4);   // o arco escuro da porta do templo atrás da cabeça
  // [rev 2 · M1 no LIMITE, regra 188] o 05 com a câmera um pouco mais baixa (dy 0,38 em vez de 0,5): a faixa dourada a ~2,2–2,5% ACIMA do topo do TURBANTE de fa1 (o topo SEM turbante, topoCartao, fica longe)
  if (T === 'turbanteRente' && em('05')) { const al = [LF1[0], 1.3, LF1[1]]; camMove(t, 10.25, 12.75, pos(al, 14, 3.55, TURB_DY), pos(al, 12, 3.4, TURB_DY), al, al, 34, 34, false); }
  if (T === 'linhaRente' && em('14')) {   // [M1 no LIMITE] a câmera SOBE (mesma direção) até a linha do topo do pódio (y 3,4) ficar a 2,5% da altura ABAIXO do topo da cabeça de Jesus (limite 3%) [rev 2: medido no topo DESENHADO, como a M1]
    const [y, z, x0, x1] = TEMPLO_LINHAS[0], y0 = cam.position.y;
    const gap = () => { cam.updateMatrixWorld(true); const Tq = topoDesenho('jesus'), F = rostoCartao('jesus'), E = poseCartao('jesus', 476, 300), qt = proj(Tq.x, Tq.y, Tq.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
      let hi = -9; for (let x = x0; x <= x1; x += 0.15) { const q = proj(x, y, z + 0.15); if (Math.abs(q[0] - qf[0]) < r) hi = Math.max(hi, (q[1] - qt[1]) / 2); } return hi; };
    let a = -1.5, b = 0; for (let i = 0; i < 26; i++) { const m = (a + b) / 2; cam.position.y = y0 + m; if (gap() < -0.025) a = m; else b = m; } cam.position.y = y0 + a; cam.updateMatrixWorld(true); }   // (a câmera DESCE, mesma direção: a cabeça, mais perto, sobe no quadro até a linha do pódio)
  // ——— [128] portadas: K3 (a pedra na borda), M1 (a mão no peito), C2 ("<" sobre o peito), T2 (a copa atrás da cabeça), N1 (a direção na tela) ———
  if (T === 'pedraBorda' && em('06') && visivel(PEDRAS[0])) {   // [K3 no LIMITE] a pedra a 4,5% da borda direita, medida no desenho (limite 5%)
    for (let i = 0; i < 3; i++) { const c = cenaTela128([PEDRAS[0]]); if (!c) break; const d = cam.position.distanceTo(PEDRAS[0].position), mpp = 2 * d * Math.tan(cam.fov * Math.PI / 360) / H; PEDRAS[0].position.add(camR().multiplyScalar(((W - 0.045 * W) - c.x1) * mpp)); PEDRAS[0].updateMatrixWorld(true); }
    _pedra.forEach(P => { if (P.i === 0) P.P = PEDRAS[0].position.clone(); }); }
  if (T === 'maoPeito128' && em('05') && Fp) Object.assign(Fp.arms, ikBaixo(-1, 300, 490));   // a mão no peito sem a checagem _maoPeito
  if (T === 'peitoLimite' && em('05') && Fp) Object.assign(Fp.arms, ikBaixo(-1, 237, 538));   // [M1 no LIMITE] a mão 2 u dentro da caixa do peito (u ≥ 235, v ≤ 540)
  if (T === 'c2Peito' && em('05') && Fp) { const o = [1, -1].map(s => ikRamo(-1, 196, 600, s)).sort((x, y) => bracoPos({ ...SOLTO_O, ...y }, -1).cot[0] - bracoPos({ ...SOLTO_O, ...x }, -1).cot[0])[0]; Object.assign(Fp.arms, o); }
  if (T === 'copaCabeca' && em('22')) { const c = CENARIO.find(c => c.tipo === 'oliveira'); if (c && !c.g.userData.mov131) { let topo = null; c.g.children.forEach(m => { if (m.isMesh && m.geometry.type !== 'CylinderGeometry') { const P = m.getWorldPosition(V3(0, 0, 0)); if (!topo || P.y > topo.y) topo = P; } });
      const F = rostoCartao('jesus'), alvo = F.clone().add(F.clone().sub(cam.position).normalize().multiplyScalar(3.0)); c.g.position.add(alvo.sub(topo)); c.g.updateMatrixWorld(true); c.g.userData.mov131 = true; } if (c) { const i = CENARIO.indexOf(c); if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(i); c.g.visible = true; } }   // (a oliveira, longe, estava fora do plano: aqui ela é posta atrás da cabeça e mostrada)
  if (T === 'andaContra' && em('18') && t > SAI.anc1 + 0.1) { const [x, z] = posSai('anc1', t); mv('anc1', 2 * LA1[0] + 3 - x, z); }   // anc1 desenhado andando para a ESQUERDA (o verbo é "saindo" para a direita)
  // ——— [131] os casos novos ———
  const pedraNaMao = () => { const A = frente(maoW('anc1', 1), 0.05); PEDRAS[0].position.copy(A); PEDRAS[0].updateMatrixWorld(true); _pedra.forEach(P => { if (P.i === 0) P.P = A.clone(); }); _segura.forEach(sg => { if (sg.nome === 'pedra' && sg.dono === 'anc1') sg.P = A.clone(); }); };   // a pedra vai junto com a mão
  if (T === 'pedraErguida' && em('06') && Ap) { Object.assign(Ap.arms, ikRamo(1, 470, 380, 1)); pedraNaMao(); }   // (PD1) o braço com a pedra ERGUIDO acima do ombro (o gesto de atirar)
  if (T === 'pedraLimite' && em('06') && Ap) { Object.assign(Ap.arms, ikBaixo(1, 430, 598)); pedraNaMao(); }    // [PD1 no LIMITE] a mão com a pedra em v 598 (limite 600)
  if (T === 'pedraSolta' && em('06')) _pedra = _pedra.filter(P => P.i !== 0);                  // a pedra à vista sem estado (no ar, sem mão)
  if (T === 'pedraSobe' && em('18')) _pedra.forEach(P => { if (P.i === 0 && P.estado === 'cai' && Math.round(t * 30) % 2) P.P.y += 0.06; });   // (PD2) a pedra que cai SOBE num quadro
  if (T === 'pedraDesvia' && em('18')) _pedra.forEach(P => { if (P.i === 0 && P.estado !== 'mao') P.P.x += 0.105; });   // [PD2 no LIMITE] 10,5 cm do ponto onde pousa (limite 10)
  // [rev 2 · TR4] o traço SAINDO DE BAIXO de Jesus em pé: no 22 os sulcos vão junto com ele (como se não tivesse dado o passo): nascem no calcanhar (o "rabo" reprovado)
  if (T === 'tracoRabo' && em('22')) TRACOS_TESTE(TRACOS.map(Tr => ({ ...Tr, p: Tr.p.map(([u, w]) => [u + LJ2[0] - LJ[0], w - (LJ2[1] - LJ[1])]) })));
  //   [TR4 no LIMITE] no 20 (sentado, câmera da rev 4), Jesus 5,8 cm mais perto dos sulcos: o mais perto a ~2,9% do contorno (limite 3%; sem o deslocamento, ~5,3%)
  if (T === 'tracoLimite' && em('20')) { const P = cards.jesus.m.position; mv('jesus', P.x + 0.058, P.z); }
  // [rev 4 · regra 7 no LIMITE, SEM S1] o 20 com a câmera RECUANDO na mesma direção até Jesus SENTADO medir 24% REAIS na tela (topo do cartão − pé; o mesmo número que
  //      a AUDIT usa para todos): 24% < 25% tem de FALHAR ("jesus pequeno")
  if (T === 'sentadoPequeno' && em('20')) {
    const al = [OX + K20[0], K20[1], K20[2]], k = 'jesus';
    const alt = () => { cam.updateMatrixWorld(true); const T = topoCartao(k), P = cards[k].m.position, qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z); return (qt[1] - qp[1]) / 2; };
    const poe = f => camAt(pos(al, K20[3], K20[4] * f, K20[5] * f), al, K20[6], false);
    let a = 1, b = 3; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; poe(m); if (alt() > 0.24) a = m; else b = m; } poe(b); cam.updateMatrixWorld(true); }
  // [rev 4 · TR4 no LIMITE, o PÉ dentro do raio do dedo] no 10 parado (o 1º traço pronto, o dedo no fim dele), a câmera abre o fov 2,4× (Jesus pequeno): o raio de 8% em volta do dedo
  //      passa a cobrir o PÉ direito, e o sulco junto do dedo fica a ~2,9% do contorno do pé (limite 3%). Antes da rev 4 o ponto era isento e isto passava; agora PRECISA acusar
  if (T === 'peNoRaio' && em('10') && t > 22.1) { cam.fov *= 2.4; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); }
  if (T === 'letra131' && em('10')) TRACOS_TESTE(TRACOS_X);   // (TR1) dois riscos RETOS que se CRUZAM: um "X"
  if (T === 'quina131' && em('10')) TRACOS_TESTE(TRACOS_QUINA);   // [TR1 no LIMITE] uma curva de raio 1,8 cm (limite 2 cm)
  if (T === 'dedoLonge' && em('10') && Jp && t > 21.4) Object.assign(Jp.arms, SOLTO_O);   // (TR2) o traço cresce sem o dedo nele
  if (T === 'tracoPequeno' && em('10')) TRACOS_TESTE(TRACOS.map(Tr => ({ ...Tr, p: Tr.p.map(([u, w]) => [0.4 + (u - 0.4) * 0.3, 0.42 + (w - 0.42) * 0.3]) })));   // (TR3) os traços a 30%
  if (T === 'levantaPouco' && em('13') && Jp && t > 26.9) Jp.aj = Math.max(Jp.aj, 0.4);   // (LV1) ele só se ergue até a metade
  if (T === 'climaoSorri' && em('17') && Fp && t > 34.2) Fp.e = 'sorrisoFalso';   // (CL1) o sorriso torto depois do climão
  if (T === 'perdaoCalmo' && em('24') && Jp && t > 48.0) Jp.e = 'calmo';   // (P1) o "calmo" (o meio sorriso de canto) no perdão
  if (T === 'alivioTriste' && em('25') && Mp && t > 50.7) Mp.ergue = 0;   // (P1) ela não ergue o rosto no alívio
  if (T === 'olhosCorte' && em('23') && Mp && t < 44.7) Mp.e = 'chora';   // [128] os olhos fechados ↔ abertos no corte 22 → 23 (a mesma família triste)
  if (T === 'jumpCut78' && em('23') && t < 44.95) { const al = [OX - 0.42 + JC78_DX, 1.15, -1.2]; camAt(pos(al, -17, 6.9, 0.45), al, 38, false); }   // [rev 1] (o corte 09 → 10 não existe mais) a câmera do FIM do 22 no começo do 23, deslocada de lado: o ramo da regra 78 (deslocamento 10–15%)
  // [rev 1 v132] (JC2) o corte 09 → 10 REPROVADO, refeito: o mesmo cartão no mesmo x, a câmera girando 20° (o chão gira) e descendo. A JC herdada não via; a JC2 (o rosto) PRECISA acusar
  if (T === 'jcRosto' && em('10')) { if (t < 20.50) { _cena = '09 nao compra'; const al = [LJ[0], 0.8, LJ[1]]; camAt(pos(al, -2, 2.52, 2.2), al, 36, false); } else { const al = [LJ[0] + 0.01, 1.2, LJ[1]]; camAt(pos(al, 18, 2.6, 1.95), al, 36, false); } }
  // [rev 1 v132] (K3, a dispensa no LIMITE: regra 151) fa1 ainda entrando pela borda com a pedra, mas o _entra acaba em 6,05 (a pedra a 1,6–4,1% da borda até 6,13): logo DEPOIS do 'ate' a dispensa acabou e a pedra
  //   na borda PRECISA acusar (a dispensa vale só antes do 'ate')
  if (T === 'k3Ate' && em('03') && _entra && t > 6.05) _entra = { ..._entra, ate: 6.05 };
  // [rev 1 v132] (T2S no LIMITE) Jesus sentado escrevendo com o cotovelo em v 520 (5 acima do limite 525) e o antebraço caído na vertical: PRECISA acusar
  if (T === 'tSentado' && em('10') && Jp && t > 21.5) Object.assign(Jp.arms, { armR: Math.acos(65 / 120), bendR: -Math.acos(65 / 120) });
}
// [131] os traços dos casos de teste (o render já desenhou os de verdade; a AUDIT TR1/TR3 lê TRACOS)
const TRACOS_X = [{ p: [[0.30, 0.30], [0.45, 0.45]], a: 21.30, b: 21.95 }, { p: [[0.30, 0.45], [0.45, 0.30]], a: 22.10, b: 22.70 }, ...TRACOS.slice(1)];
const TRACOS_QUINA = (() => { const r = 0.018, p = []; for (let i = 0; i <= 10; i++) p.push([0.30 + 0.01 * i, 0.30]); for (let i = 1; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI / 2; p.push([0.40 + r * Math.cos(a), 0.30 + r + r * Math.sin(a)]); } for (let i = 1; i <= 12; i++) p.push([0.40 + r, 0.30 + r + 0.01 * i]);
  return [{ p, a: 21.30, b: 21.95 }, ...TRACOS.slice(1)]; })();
const TRACOS_TESTE = L => { TRACOS = L; _riscoKey = ''; desenhaRiscos(_t); };
const POSE_SALTA_131 = (() => { const m = bracoPos(SOLTO_O, -1).mao; return ikBaixo(-1, m[0] - 20, m[1] - 81.6); })();   // 84 px da mão solta (√(20² + 81,6²))
const BORDA04_DX = 0.37, JC78_DX = 0.32, TURB_DY = 0.38;
if (TESTE === 'jcRosto') CORTES.splice(CORTES.indexOf(23.12), 0, 20.50);   // (o corte reprovado, só neste caso)
