// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh): os de 096 levados para os planos e tempos novos + os das regras novas [121]
//   (regra 140: os contadores são testados no LIMITE exato — o 1º quadro que passa do limite — e a contraprova um quadro antes NÃO pode acusar)
const _q = (t, t0) => Math.round((t - t0) * 30);   // o índice do quadro a partir de t0 (os testes de limite contam quadros)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  if (T === 'cortado' && em('20')) { cards.jesus.m.position.x -= 0.9; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('03')) _foco = ['jesus'];
  if (T === 'antebracoX' && em('16') && _pose.marta) Object.assign(_pose.marta.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('25') && _pose.marta) Object.assign(_pose.marta.arms, ikRamo(1, 420, 640, 1));
  // [121 · regra 140] o limite da MÃO NO QUADRIL é 1 quadro: 2 quadros seguidos PRECISAM acusar; 1 quadro (contraprova) não
  if ((T === 'quadril2' || T === 'quadril1') && em('25') && _pose.marta) { const f = _q(t, 46.0); if (f >= 3 && f < (T === 'quadril2' ? 5 : 4)) Object.assign(_pose.marta.arms, ikRamo(1, 420, 640, 1)); }
  if (T === 'cotoveloVira' && em('18') && _pose.jesus && t > 33.3) { const Pp = _pose.jesus.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('05') && _pose.maria && Math.abs(t - 8.6) < 0.05) _pose.maria.blink = true;
  if (T === 'fala' && em('20')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('26')) { hemi.intensity *= 1 + 4 * ease(t, 49.5, 49.8); key.intensity *= 1 + 4 * ease(t, 49.5, 49.8); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.3; key.intensity *= 0.3; for (const c of Object.values(cards)) if (c.m.visible) c.m.material.color.multiplyScalar(0.35); }
  if (T === 'cabecaFora' && em('20')) camAt([JP[0], 1.1, JP[1] + 1.7], [JP[0], 0.35, JP[1]], 40, false);
  if (T === 'palmaVertical' && em('20') && _pose.jesus) _pose.jesus.palmas = 'd';
  if (T === 'fatia' && em('20') && cards.jesus.m.visible) { cards.jesus.m.position.addScaledVector(camR(), -0.75); cards.jesus.m.updateMatrixWorld(); }   /* [v122] Jesus no 20 (no 22 de 096 Marta não está no quadro; no 26 a FATIA não acusava com Marta deslizada — ver a lista de questionáveis) */
  if (T === 'maoCabeca' && em('05') && _pose.marta && cards.maria.m.visible) { const [u, v] = uvVis('marta', rostoCartao('maria')); Object.assign(_pose.marta.arms, ikRamo(-1, u, v, 1)); }
  if (T === 'bracoT' && em('25') && _pose.marta) Object.assign(_pose.marta.arms, ikFora(1, 500, 575));
  if ((T === 'bracoT4' || T === 'bracoT3') && em('25') && _pose.marta) { const f = _q(t, 46.0); if (f >= 3 && f < (T === 'bracoT4' ? 7 : 6)) Object.assign(_pose.marta.arms, ikFora(1, 500, 575)); }
  if (T === 'grupoPouco' && em('02')) cards.d2.m.visible = false;
  if (T === 'ceuFaixa' && em('02')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  if (T === 'palmaBarba' && em('20') && _pose.jesus) { Object.assign(_pose.jesus.arms, ikRamo(1, 340, 505, 1)); _pose.jesus.palmas = 'd'; _pose.jesus.palmasK = 1; }
  if (T === 'altZero' && em('06')) _alt = 0;
  if (T === 'figRosto' && em('05') && cards.maria.m.visible) { const P = cards.marta.m.position; cards.maria.m.position.set(P.x + 0.05, 0, P.z - 0.35); cards.maria.m.updateMatrixWorld(); }
  // (091) jump cut e pose no corte
  if (T === 'jumpCut' && em('23')) { const sv = _cena; _cena = '22'; casaCam(42.04, 39.25, 42.05, [TRIO[0], 0.7, TRIO[1]], -6, -6, 4.0, 3.85, 3.1, 3.0, 44); _cena = sv; }   // (a câmera do fim do plano 22 no começo do 23)
  if (T === 'maoCai' && em('15') && _pose.marta && t > 26.45) Object.assign(_pose.marta.arms, ikRamo(-1, 285, 470, -1));   // (a mão de Marta erguida no fim do 15; no 16 ela começa solta)
  if (T === 'poseSalta' && em('16') && _pose.marta && t < 26.9) Object.assign(_pose.marta.arms, ikRamo(1, 520, 640, 1));
  // [121 · regra 81] a EXPRESSÃO salta no corte: Marta 'abatido' no fim do 25 e 'alegre' no 1º quadro do 26
  if (T === 'exprCorte' && em('26') && _pose.marta && t < 49.1) _pose.marta.e = 'alegre';
  // (088) cartão que surge, citado escondido, braço enganchado
  if (T === 'surge' && em('26') && t < 49.4 && cards.maria.m.visible) cards.maria.m.visible = false;
  if (T === 'citadoEscondido' && em('17') && cards.jesus.m.visible && t > 30.7) { const F = rostoCartao('maria'), C = cam.position, d = F.clone().sub(C).normalize(), Q = C.clone().addScaledVector(d, (JY + 0.9 - C.y) / d.y); cards.jesus.m.position.set(Q.x, JY, Q.z); cards.jesus.m.updateMatrixWorld(); }
  if (T === 'bracoEnganchado' && em('02') && _pose.d1 && _pose.jesus) { const P = cards.jesus.m.position; cards.d1.m.position.set(P.x - 0.5, 0, P.z - 0.25); cards.d1.m.updateMatrixWorld(); Object.assign(_pose.d1.arms, ikRamo(1, 430, 560, 1)); }
  // (090) altura da mão no peito, figurante clareado
  if (T === 'peitoBaixo' && em('08') && _pose.maria && t > 14.5) Object.assign(_pose.maria.arms, ikRamo(-1, 262, 520, -1));
  if (T === 'rostoFig' && em('02') && cards.d2.m.visible) { const F = frente(rostoCartao('d2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'rostoTodos' && em('02') && cards.d1.m.visible) { const P = cards.d2.m.position; cards.d1.m.position.set(P.x + 0.05, 0, P.z + 0.7); cards.d1.m.updateMatrixWorld(); }
  if (T === 'translucido' && em('06') && cards.jesus.m.visible) cards.jesus.m.material.opacity = 0.5;
  // [096 revisão] regra 195 com as posições REPROVADAS do plano da estrada (os três juntos)
  if (T === 'cabecas01' && em('02')) { const P = cards.jesus.m.position; cards.d1.m.position.set(P.x - 0.45, 0, P.z - 0.9); cards.d2.m.position.set(P.x - 0.9, 0, P.z - 1.1); cards.d1.m.updateMatrixWorld(); cards.d2.m.updateMatrixWorld(); }
  if (T === 'sumiu' && em('17')) cards.jesus.m.visible = false;   // (Jesus tirado do plano com o lugar dele à vista: o defeito do v97)
  if (T === 'camFora' && em('17')) { cam.position.x = KX - 4.6; cam.updateMatrixWorld(); }
  if (T === 'sentadoFrente' && em('26') && _pose.jesus) _pose.jesus.ch = false;
  if (T === 'chaoJesus30' && em('20')) camAt(pos([JP[0], 1.0, JP[1]], 0, 3.2, 1.7), [JP[0], 1.0, JP[1]], 38, false);
  // [096]
  if (T === 'assentoCoberto' && em('07')) { cards.maria.m.position.set(JP[0], 0, -0.62); cards.maria.m.updateMatrixWorld(); _assento.jesus = { m: ASSENTOS.banco, x0: JP[0] - 0.2, x1: JP[0] + 0.2 }; }
  if (T === 'chaoBaixo' && em('08')) camAt(pos([MP[0], 0.72, MP[1]], -6, 2.2, 0.8), [MP[0], 0.72, MP[1]], 38, false);
  if (T === 'panelaSolta' && em('11')) { PANELA.m.position.y += 0.25; PANELA.m.updateMatrixWorld(); }
  if (T === 'panelaLonge' && em('09')) { PANELA.m.position.addScaledVector(camR(), 0.15); PANELA.m.updateMatrixWorld(); _segura.forEach(s => s.P.addScaledVector(camR(), 0.15)); }
  if (T === 'pratosSoltos' && em('11') && t > 20.3) { PRATOS.m.position.y += 0.2; PRATOS.m.updateMatrixWorld(); }
  if (T === 'panelaPequena' && em('09')) PANELA.m.scale.setScalar(0.8);
  if (T === 'pratosPequenos' && em('11')) PRATOS.m.scale.setScalar(0.45);
  if (T === 'tretaDedo' && em('16') && _pose.marta) _pose.marta.dedo = true;
  if (T === 'tretaRaiva' && em('16') && _pose.marta) _pose.marta.e = 'angry';
  if (T === 'tretaMao' && em('16') && _pose.marta) Object.assign(_pose.marta.arms, ikBaixo(-1, 90, 400));
  if (T === 'jesusBravo' && em('24') && _pose.jesus) _pose.jesus.e = 'firme';
  if (T === 'jesusPalma' && em('20') && _pose.jesus) { delete _pose.jesus.concha; _pose.jesus.concha = null; _pose.jesus.palmas = 'd'; }
  if (T === 'grupoSem' && em('02')) _grupo = null;
  if (T === 'sentadoBaixo' && em('20')) { camAt(pos([JP[0], 1.0, JP[1]], 0, 2.8, 0.25), [JP[0], 1.0, JP[1]], 38, false); _aberto = cam.position.y - _alvo.y >= 1.2; }
  if (T === 'olharNao' && em('18') && _pose.jesus) { _pose.jesus.look = 0.1; _pose.jesus.cabeca = 0; }
  if (T === 'olharNaoMaria' && em('05') && _pose.maria) { _pose.maria.look = 0.1; _pose.maria.cabeca = 0; }   // ("maria vê jesus" sem virar a cabeça)
  if (T === 'ombro10' && em('17') && _pose.jesus) { const P = poseCartao('marta', ...OMBRO_DES[1]).add(V3(0, -0.26, 0)); _ombro = { quem: 'jesus', sd: 1, P, outro: 'marta' }; _consolo = { quem: 'jesus', outro: 'marta' }; const [u, v] = uvVis('jesus', P); Object.assign(_pose.jesus.arms, ikBaixo(1, u, v)); }
  // ——— [121] as regras novas ———
  // (regra 197) a mão no meio com o cotovelo para FORA: 7 quadros (o 1º além do limite de 6) PRECISAM acusar; 6 quadros (contraprova) não
  if ((T === 'maoMeio7' || T === 'maoMeio6') && em('25') && _pose.marta) { const f = _q(t, 46.0); if (f >= 3 && f < (T === 'maoMeio7' ? 10 : 9)) Object.assign(_pose.marta.arms, ikFora(1, 372, 530)); }   /* [v122] v 530 (era 560: a 560 a mão já caía na faixa do QUADRIL e a contraprova acusava a outra regra) */
  // (regra 199) a mão de Jesus a 2,9% do contorno DESENHADO da barba (precisa acusar) e a 3,1% (contraprova: não acusa); a altura v da mão é calculada para a distância pedida
  if ((T === 'maoBarba29' || T === 'maoBarba31') && em('20') && _pose.jesus) { const D = ELENCO.jesus, po = _pose.jesus, cv = (128 + 470) / 2 + 58 * Math.min(1, po.queixo || 0), ay = (470 - 128) / 2;
    const s0 = poseCartao('jesus', 300, 400), s1 = poseCartao('jesus', 300, 500), esc = Math.abs(proj(s1.x, s1.y, s1.z)[1] - proj(s0.x, s0.y, s0.z)[1]) / 2 * H / 100, alvo = (T === 'maoBarba29' ? 0.029 : 0.031) * W;
    const dMed = () => { const [u, vv] = bracoPos(po.arms, 1).mao; return (Math.hypot((u - 300 - (po.nega || 0)) / 184, (vv - 19 - cv) / ay) - 1) * Math.min(184, ay) * esc; };   // (a mesma conta da AUDIT, na mão DESENHADA)
    delete po.concha; delete po.palmas; let v = cv + 19 + ay * (1 + alvo / (Math.min(184, ay) * esc));
    for (let i = 0; i < 30; i++) { Object.assign(po.arms, ikBaixo(1, 300, v)); const e = dMed() - alvo; if (Math.abs(e) < 0.15) break; v -= e / esc * 0.9; } }
  // (regra 194) a COR DO ROSTO de Marta muda dentro do plano / no corte (precisa acusar: o limite é 15%) [v122: o fator 0,83 media só 8% no quadro (a cor do cartão é refeita a cada render e o produto não se acumula como o esperado); 0,70 mede 15,x% (> 15%) no quadro da AUDIT: logo acima do limite]
  if (T === 'tinge' && em('25') && t > 47.0 && cards.marta.m.visible) cards.marta.m.material.color.multiplyScalar(0.70);
  if (T === 'tingeCorte' && em('26') && cards.marta.m.visible) cards.marta.m.material.color.multiplyScalar(0.70);
  // (regra 109) a ARESTA do batente da porta de Marta a 1,9% do contorno da cabeça dela (precisa acusar) e a 2,2% (contraprova: não acusa): Marta é deslizada de lado
  //   até a aresta ficar nessa distância, medida como na AUDIT
  if ((T === 'aresta19' || T === 'aresta22') && em('01') && cards.marta.m.visible) { const alvo = (T === 'aresta19' ? 0.019 : 0.022) * W, [ex, ez, y0, y1] = ARESTAS121.find(a => a[4] === 'batente da porta de Marta'), m = cards.marta.m, Rr = camR();
    const gap = () => { m.updateMatrixWorld(); const T0 = topoCartao('marta'), qt = proj(T0.x, T0.y, T0.z), E = cabecaTela('marta'), qa = proj(ex, y0, ez), qb = proj(ex, y1, ez), xe = qa[0] + (qb[0] - qa[0]) * (qt[1] - qa[1]) / (qb[1] - qa[1]); return [Math.abs((xe + 1) / 2 * W - E.px[0]) - E.ax, (xe + 1) / 2 * W - E.px[0]]; };
    for (let i = 0; i < 400; i++) { const [g, dx] = gap(); if (Math.abs(g - alvo) < 0.6) break; m.position.addScaledVector(Rr, (g > alvo ? 1 : -1) * Math.sign(dx) * 0.0015); } m.updateMatrixWorld(); }
}
