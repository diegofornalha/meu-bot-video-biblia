// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh): os de 121/096 levados para os planos e tempos de 170 + os das regras próprias [170 P1–P5]
//   (regra 140: os limites são testados no LIMITE exato — o 1º passo além do limite acusa — e a CONTRAPROVA um passo antes NÃO pode acusar)
const _q = (t, t0) => Math.round((t - t0) * 30);   // o índice do quadro a partir de t0 (os testes de limite contam quadros)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  // ——— as regras herdadas (096/121), nos planos de 170 ———
  if (T === 'cortado' && em('06')) { cards.marido.m.position.addScaledVector(camR(), 0.9); cards.marido.m.updateMatrixWorld(); }
  if (T === 'citado' && em('06')) _foco = ['mulher'];   // (o marido é citado em 16,24–16,56: "o marido")
  if (T === 'antebracoX' && em('05') && _pose.mulher) Object.assign(_pose.mulher.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('05') && _pose.mulher) Object.assign(_pose.mulher.arms, ikRamo(1, 420, 640, 1));
  // o limite da MÃO NO QUADRIL é 1 quadro: 2 quadros seguidos PRECISAM acusar; 1 quadro (contraprova) não
  if ((T === 'quadril2' || T === 'quadril1') && em('05') && _pose.mulher) { const f = _q(t, 13.0); if (f >= 3 && f < (T === 'quadril2' ? 5 : 4)) Object.assign(_pose.mulher.arms, ikRamo(1, 420, 640, 1)); }
  if (T === 'cotoveloVira' && em('07') && _pose.marido && t > 19.3) { const Pp = _pose.marido.arms, m = bracoPos(Pp, -1).mao, s0 = ramoDe(Pp, -1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(-1, m[0], m[1], -s0)); }
  if (T === 'fala' && em('04')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('11')) { hemi.intensity *= 1 + 4 * ease(t, 28.0, 28.3); key.intensity *= 1 + 4 * ease(t, 28.0, 28.3); }
  if (T === 'brilhoCorte' && em('05')) { hemi.intensity *= 0.3; key.intensity *= 0.3; for (const c of Object.values(cards)) if (c.m.visible) c.m.material.color.multiplyScalar(0.35); }
  if (T === 'cabecaFora' && em('07')) camAt([MR[0], 1.1, MR[1] + 1.7], [MR[0], 0.35, MR[1]], 40, false);
  if (T === 'maoCabeca' && em('06') && _pose.marido) { const P = cards.mulher.m.position; cards.marido.m.position.set(P.x + 0.6, 0, P.z); cards.marido.m.updateMatrixWorld(); const [u, v] = uvVis('marido', rostoCartao('mulher')); Object.assign(_pose.marido.arms, ikRamo(-1, u, v, 1)); }
  if (T === 'bracoT' && em('05') && _pose.mulher) Object.assign(_pose.mulher.arms, ikFora(1, 500, 575));
  if ((T === 'bracoT4' || T === 'bracoT3') && em('05') && _pose.mulher) { const f = _q(t, 13.0); if (f >= 3 && f < (T === 'bracoT4' ? 7 : 6)) Object.assign(_pose.mulher.arms, ikFora(1, 500, 575)); }
  if (T === 'grupoPouco' && em('03')) cards.a2.m.visible = false;
  if (T === 'grupoSem' && em('03')) _grupo = null;
  if (T === 'ceuFaixa' && em('02')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  if (T === 'altZero' && em('08')) _alt = 0;
  // jump cut, pose e expressão no corte
  if (T === 'jumpCut' && em('13')) cc(31.89, 30.35, 31.90, [MK[0], 1.05, MK[1]], -14, -12, 3.5, 3.45, 27, 27, 38);   // (a câmera do fim do 12 no começo do 13)
  if (T === 'maoCai' && em('03') && _pose.a1 && t > 8.3) Object.assign(_pose.a1.arms, ikRamo(-1, 285, 470, -1));   // (a mão da vizinha erguida no fim do 03; no 04 ela começa solta)
  if (T === 'poseSalta' && em('04') && _pose.a1 && t < 8.6) Object.assign(_pose.a1.arms, ikRamo(1, 520, 640, 1));
  if (T === 'exprCorte' && em('04') && _pose.a1 && t < 8.6) _pose.a1.e = 'sad';
  if (T === 'surge' && em('09') && t < 22.5) cards.marido.m.visible = false;
  if (T === 'bracoEnganchado' && em('03') && _pose.a1 && _pose.v1) { const P = cards.v1.m.position; cards.a1.m.position.set(P.x - 0.5, 0, P.z - 0.25); cards.a1.m.updateMatrixWorld(); Object.assign(_pose.a1.arms, ikRamo(1, 430, 560, 1)); }
  if (T === 'peitoBaixo' && em('19') && _pose.mulher && t > 47.6) Object.assign(_pose.mulher.arms, ikRamo(-1, 262, 520, -1));
  if (T === 'rostoFig' && em('03') && cards.a2.m.visible) { const F = frente(rostoCartao('a2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'rostoTodos' && em('03') && cards.a1.m.visible) { const P = cards.a2.m.position; cards.a1.m.position.set(P.x + 0.05, 0, P.z + 0.7); cards.a1.m.updateMatrixWorld(); }
  if (T === 'translucido' && em('08')) cards.mulher.m.material.opacity = 0.5;
  if (T === 'cabecas' && em('03')) { const P = cards.a1.m.position; cards.a2.m.position.set(P.x + 0.45, 0, P.z - 0.9); cards.a2.m.updateMatrixWorld(); }
  if (T === 'sumiu' && em('06')) cards.marido.m.visible = false;
  if (T === 'camFora' && em('06')) { cam.position.x = KX - 4.6; cam.updateMatrixWorld(); }
  if (T === 'panelaSolta' && em('09')) { PANELA.m.position.y += 0.25; PANELA.m.updateMatrixWorld(); }
  if (T === 'panelaLonge' && em('08')) { PANELA.m.position.addScaledVector(camR(), 0.15); PANELA.m.updateMatrixWorld(); _segura.forEach(s => s.P.addScaledVector(camR(), 0.15)); }
  if (T === 'panelaPequena' && em('08')) PANELA.m.scale.setScalar(0.45);
  if (T === 'olharNao' && em('06') && _pose.marido) { _pose.marido.look = 0.1; _pose.marido.cabeca = 0; }
  // (regra 197) a mão no meio com o cotovelo para FORA: 7 quadros (o 1º além do limite de 6) PRECISAM acusar; 6 quadros (contraprova) não
  if ((T === 'maoMeio7' || T === 'maoMeio6') && em('05') && _pose.mulher) { const f = _q(t, 13.0); if (f >= 3 && f < (T === 'maoMeio7' ? 10 : 9)) Object.assign(_pose.mulher.arms, ikFora(1, 372, 530)); }
  // (regra 199) a mão do MARIDO a 2,9% do contorno desenhado da barba (precisa acusar) e a 3,1% (contraprova); a altura v da mão é calculada para a distância pedida
  if ((T === 'maoBarba29' || T === 'maoBarba31') && em('07') && _pose.marido) { const po = _pose.marido, D = ELENCO.marido, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178, cv = (top + bot) / 2 + (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), ay = (bot - top) / 2;   // (o contorno da AUDIT, com os números do desenho do marido)
    const s0 = poseCartao('marido', 300, 400), s1 = poseCartao('marido', 300, 500), esc = Math.abs(proj(s1.x, s1.y, s1.z)[1] - proj(s0.x, s0.y, s0.z)[1]) / 2 * H / 100, alvo = (T === 'maoBarba29' ? 0.029 : 0.031) * W;
    const dMed = () => { const [u, vv] = bracoPos(po.arms, 1).mao; return (Math.hypot((u - 300 - (po.nega || 0)) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc; };
    delete po.concha; delete po.palmas; let v = cv + 19 + ay * (1 + alvo / (Math.min(ax, ay) * esc));
    for (let i = 0; i < 30; i++) { Object.assign(po.arms, ikBaixo(1, 300, v)); const e = dMed() - alvo; if (Math.abs(e) < 0.15) break; v -= e / esc * 0.9; } }
  // (regra 194) a COR DO ROSTO muda dentro do plano / no corte (o fator 0,70 fica logo acima do limite de 15%, como em 121)
  if (T === 'tinge' && em('05') && t > 13.5) cards.mulher.m.material.color.multiplyScalar(0.70);
  if (T === 'tingeCorte' && em('06') && cards.mulher.m.visible) cards.mulher.m.material.color.multiplyScalar(0.70);
  // (regra 109) a QUINA DA SALA a 1,9% do contorno da cabeça da viúva no 17 (precisa acusar) e a 2,2% (contraprova): a viúva é deslizada de lado até a distância pedida,
  //   medida como na AUDIT (só com a aresta e a cabeça NA TELA e a aresta atrás da cabeça)
  const mA = T.match(/^aresta(\d\d)$/); if (mA && em('17') && cards.viuva.m.visible) { const k = 'viuva', alvo = +mA[1] / 1000 * W, m = cards[k].m, Rr = camR(), x0 = m.position.clone();
    const gapAt = (a, dd) => { m.position.copy(x0).addScaledVector(Rr, dd); m.updateMatrixWorld(); const T0 = topoCartao(k), qt = proj(T0.x, T0.y, T0.z), E = cabecaTela(k), qa = proj(a[0], a[2], a[1]), qb = proj(a[0], a[3], a[1]);
      if (!E || qt[2] >= 1 || qt[1] <= Math.min(qa[1], qb[1]) || qt[1] >= Math.max(qa[1], qb[1])) return NaN; const xe = qa[0] + (qb[0] - qa[0]) * (qt[1] - qa[1]) / (qb[1] - qa[1]); if (Math.abs(xe) > 1 || Math.abs(E.q[0]) > 1) return NaN; return Math.abs((xe + 1) / 2 * W - E.px[0]) - E.ax; };
    let best = null; for (const a of ARESTAS121.filter(a => a[4] === 'quina da sala')) for (let dd = -1.0; dd <= 1.0; dd += 0.005) { const g = gapAt(a, dd); if (g > 0 && Math.abs(g - alvo) < 3 && (!best || Math.abs(dd) < Math.abs(best.dd))) best = { a, dd }; }
    if (best) { let lo = best.dd - 0.01, hi = best.dd + 0.01; const f = dd => gapAt(best.a, dd) - alvo, sl = f(hi) > f(lo); for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if ((f(md) > 0) === sl) hi = md; else lo = md; } gapAt(best.a, (lo + hi) / 2); } else m.position.copy(x0); m.updateMatrixWorld();
    // [r2 · 2º] a viúva leva junto o cesto que segura pela alça (o teste é só da ARESTA: a mão continua na alça)
    const dV = m.position.clone().sub(x0); if (CESTO_H.m.visible) { CESTO_H.m.position.add(dV); CESTO_H.m.updateMatrixWorld(); } for (const sg of _segura) if (sg.dono === k) sg.P.add(dV); }
  // (V2) o friso posto EXATAMENTE em v 430 atrás da mulher no 12 (precisa acusar: a ponta conta) e em v 429 (contraprova); idem 500 / 501
  const mF = T.match(/^friso(\d{3})$/); if (mF && em('12') && cards.mulher.m.visible) { const alvo = +mF[1], F = globalThis.FRISO122, y0 = F.map(m => m.position.y);
    const vEm = dy => { F.forEach((m, i) => { m.position.y = y0[i] + dy; m.updateMatrixWorld(); }); return frisoV('mulher'); };
    let lo = -6, hi = 4; const g = dy => { const v = vEm(dy); return v === null ? NaN : v - alvo; }, glo = g(lo);
    for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2, gm = g(md); if (Math.sign(gm) === Math.sign(glo)) lo = md; else hi = md; } const quer = alvo >= 430 && alvo <= 500, dentro = v => v !== null && v >= 430 && v <= 500, dyF = [lo, hi].find(d => dentro(vEm(d)) === quer) ?? (lo + hi) / 2; vEm(dyF); }
  // ——— [170] as regras PRÓPRIAS (P1–P5): cada uma no limite exato e com a contraprova ———
  // (P1) o FUSO pousado no copinho (plano 10, sem mão) erguido 4,1 cm acima do apoio (acusa) / 3,9 cm (contraprova); o fio é refeito até o fuso (a P3 não entra)
  const m1 = T.match(/^p1_(\d\d)$/); if (m1 && em('10')) { const ap = _apoio170.find(x => x[1] === FUSO), dy = ap[3] + (+m1[1]) / 1000 - ptAdereco(FUSO, ...FUSO_BASE).y; FUSO.m.position.y += dy; FUSO.m.updateMatrixWorld(); fioRF(ptAdereco(ROCA, ...ROCA_LA), ptAdereco(FUSO, ...FUSO_TOPO)); }
  // (P2) "segura a roca" (30,76): a mão SOLTA a roca no 1º quadro da janela (30,76 + 0,30 s: acusa) / só nos quadros ANTES dela (contraprova). A roca fica de pé no chão (a P1 não entra)
  if ((T === 'p2_dentro' || T === 'p2_antes') && em('12')) { const w = 30.76 + 0.30, solta = T === 'p2_dentro' ? (t >= w && t < w + 1 / 30) : (t >= w - 2 / 30 && t < w); if (solta) _segura = _segura.filter(sg => sg.nome !== 'roca'); }
  // (P3) o FIO deslocado 2,1 cm ao longo dele (as duas pontas saem 2,1 cm: acusa) / 1,9 cm (contraprova), no plano 12 (r2: o fio só aparece quando ela fia)
  const m3 = T.match(/^p3_(\d\d)$/); if (m3 && em('12') && FIO.visible) { const d = V3(0, 0, 1).applyQuaternion(FIO.quaternion); FIO.position.addScaledVector(d, (+m3[1]) / 1000); FIO.updateMatrixWorld(); }
  // (P4) os RUBIS reduzidos até 9,9% da altura do quadro (acusa) / 10,1% (contraprova), na palavra "rubi" (r2: o limite subiu de 6% para 10%)
  const m4 = T.match(/^p4_(\d+)$/); if (m4 && em('05') && RUBIS.visible) { const alvo = (+m4[1]) / 1000; for (let i = 0; i < 8; i++) { const a = altObj([RUBIS]); RUBIS.scale.multiplyScalar(alvo / a); RUBIS.updateMatrixWorld(true); } }
  // (P5) a pétala 0, depois de cair, posta 3,1 cm acima do tampo (acusa) / 2,9 cm (contraprova)
  const m5 = T.match(/^p5_(\d\d)$/); if (m5 && em('21') && t > 54.35) { const p = PETALAS[0], P = p.getWorldPosition(new THREE.Vector3()), dy = BANQ.h + (+m5[1]) / 1000 - P.y; p.position.y += dy / VASO.scale.y; p.updateMatrixWorld(); }
  // [r2] (P6) BRAÇO SUPERIOR CRUZA O TRONCO: no 05, o braço direito da mulher com o cotovelo EXATAMENTE N px para dentro do ombro (u 386 − N), o antebraço voltando
  //   para fora (o "Z"); N = 44 acusa (> 43) / N = 43 é a contraprova (o limite: 43 passa). O arredondamento nunca passa de N
  const m6 = T.match(/^p6_(\d\d)$/); if (m6 && em('05') && _pose.mulher) { const N = +m6[1]; let a = -Math.asin(N / 120); if (-Math.sin(a) * 120 > N) a *= 1 - 1e-12;
    Object.assign(_pose.mulher.arms, { armR: a, bendR: 0.5 }); }
  // [r2] (P7) LÃ NA CABEÇA num close: no 12 (antes de a mão chegar à roca), a ROCA é levada de lado (na direção da câmera, camR) até o tufo mais perto ficar a N/1000 da largura
  //   do contorno da cabeça da mulher: N = 29 acusa (< 3%) / N = 31 é a contraprova; o fio é refeito até a roca nova (a P3 não entra)
  // [r2 · 3º] (P8) a FLOR do 21 (o vaso com a haste e as pétalas) levada de lado, para a ESQUERDA (−camR), até a caixa dela ficar a N/1000 da borda: N = 49 acusa (< 5%) /
  //   N = 51 é a contraprova
  const m8 = T.match(/^p8_(\d\d)$/); if (m8 && em('21') && VASO.visible) { const alvo = (+m8[1]) / 1000, x0 = VASO.position.clone(), R = camR();
    const mg = d => { VASO.position.copy(x0).addScaledVector(R, -d); VASO.updateMatrixWorld(true); const r = margemObj(VASO); return r ? r.m : 9; };
    let lo = 0, hi = 2; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (mg(md) > alvo) lo = md; else hi = md; }
    mg(+m8[1] < 50 ? hi : lo); }
  const m7 = T.match(/^p7_(\d\d)$/); if (m7 && em('12')) { const alvo = (+m7[1]) / 1000 * W, x0 = ROCA.m.position.clone(), R = camR();
    const gap = d => { ROCA.m.position.copy(x0).addScaledVector(R, d); ROCA.m.updateMatrixWorld(); const g = laCabecaGap('mulher'); return g ? g.g : 1e9; };
    let lo = 0, hi = 0.8; for (let i = 0; i < 60; i++) { const md = (lo + hi) / 2; if (gap(md) > alvo) lo = md; else hi = md; }
    gap(+m7[1] < 30 ? hi : lo); if (FIO.visible) fioRF(ptAdereco(ROCA, ...ROCA_LA), ptAdereco(FUSO, ...FUSO_TOPO)); }
}
