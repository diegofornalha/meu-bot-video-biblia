// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh): os de 121/096/170 levados para os planos e tempos de 175 + os das regras próprias [175 Q1–Q8]
//   (regra 140: os limites são testados no LIMITE exato — o 1º passo além do limite acusa — e a CONTRAPROVA um passo antes NÃO pode acusar)
const _q = (t, t0) => Math.round((t - t0) * 30);   // o índice do quadro a partir de t0 (os testes de limite contam quadros)
const _armsDe = P => ({ armL: P.armL, bendL: P.bendL, armR: P.armR, bendR: P.bendR });
// desliza o objeto o (Object3D) ao longo de R até f(d) = alvo (f crescente em d); devolve o d achado
function _busca(f, alvo, lo, hi, n = 60) { const cresce = f(hi) > f(lo); for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if ((f(md) > alvo) === cresce) hi = md; else lo = md; } return [lo, hi]; }
// [r2] os casos de DURAÇÃO (braço em T, mão no meio) põem a pose ruim desde o 1º quadro da janela de teste e a janela tem EXATAMENTE os N quadros da pose (testes.sh):
//   assim a pose ruim não ENTRA nem SAI dentro da janela — o teletransporte da mão era, ele mesmo, uma "POSE salta DENTRO do plano" (Q10) e fazia a contraprova acusar
//   por outro motivo. O número de quadros testado (4/3 e 7/6) é o mesmo de antes
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  // ——— as regras herdadas (096/121/170), nos planos de 175 ———
  if (T === 'cortado' && em('07')) { cards.maria.m.position.addScaledVector(camR(), -0.9); cards.maria.m.updateMatrixWorld(); }
  if (T === 'citado' && em('07')) _foco = ['gabriel'];   // (Maria é citada em 18,21–18,64: "Maria, não temas")
  if (T === 'antebracoX' && em('06') && _pose.maria) Object.assign(_pose.maria.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('06') && _pose.maria) Object.assign(_pose.maria.arms, ikRamo(1, 420, 640, 1));
  // o limite da MÃO NO QUADRIL é 1 quadro: 2 quadros seguidos PRECISAM acusar; 1 quadro (contraprova) não
  //   [r3] a pose ruim desde o 1º quadro de uma janela de EXATAMENTE 2 / 1 quadros (testes.sh), como os casos de duração do r2: o teletransporte da mão para o quadril no meio
  //   da janela fazia o cotovelo andar 65 px num quadro e a Q10 (cotovelo) acusava a contraprova por OUTRO motivo
  if ((T === 'quadril2' || T === 'quadril1') && em('06') && _pose.maria) { const f = _q(t, 14.5); if (f < (T === 'quadril2' ? 2 : 1)) Object.assign(_pose.maria.arms, ikRamo(1, 420, 640, 1)); }
  if (T === 'cotoveloVira' && em('07') && _pose.maria && t > 17.0) { const Pp = _pose.maria.arms, m = bracoPos(Pp, -1).mao, s0 = ramoDe(Pp, -1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(-1, m[0], m[1], -s0)); }
  if (T === 'fala' && em('12')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('13')) { hemi.intensity *= 1 + 4 * ease(t, 44.0, 44.3); key.intensity *= 1 + 4 * ease(t, 44.0, 44.3); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.3; key.intensity *= 0.3; for (const c of Object.values(cards)) if (c.m.visible) c.m.material.color.multiplyScalar(0.35); }
  if (T === 'cabecaFora' && em('15')) camAt([GA[0], 1.1, GA[1] + 1.7], [GA[0], 0.35, GA[1]], 40, false);
  if (T === 'maoCabeca' && em('02') && _pose.jose) { const P = cards.maria.m.position; cards.jose.m.position.set(P.x + 0.6, 0, P.z); cards.jose.m.updateMatrixWorld(); const [u, v] = uvVis('jose', rostoCartao('maria')); Object.assign(_pose.jose.arms, ikRamo(-1, u, v, 1)); }
  if (T === 'bracoT' && em('06') && _pose.maria) Object.assign(_pose.maria.arms, ikFora(1, 500, 575));
  if ((T === 'bracoT4' || T === 'bracoT3') && em('06') && _pose.maria) { const f = _q(t, 14.5); if (f >= 0 && f < (T === 'bracoT4' ? 4 : 3)) Object.assign(_pose.maria.arms, ikFora(1, 500, 575)); }
  if (T === 'ceuFaixa' && em('02')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  if (T === 'altZero' && em('05')) _alt = 0;
  // jump cut, pose e expressão no corte
  if (T === 'jumpCut' && em('17') && t < 55.6) cc(55.45, 52.36, 55.46, [MA[0], 1.3, MA[1]], 2, 0, 2.7, 2.62, 12, 12, 38);   // (a câmera do fim do 16 no começo do 17)
  if (T === 'maoCai' && em('17') && _pose.maria && t < 55.7) Object.assign(_pose.maria.arms, _armsDe(SOLTO_O));   // (a mão no peito no fim do 16; no 17 ela começaria solta)
  if (T === 'poseSalta' && em('05') && _pose.gabriel && t < 9.6) Object.assign(_pose.gabriel.arms, ikRamo(1, 520, 640, 1));
  if (T === 'exprCorte' && em('07') && _pose.maria && t < 17.0) _pose.maria.e = 'sad';
  if (T === 'surge' && em('05') && t < 9.9) cards.gabriel.m.visible = false;
  if (T === 'translucido' && em('07')) cards.maria.m.material.opacity = 0.5;
  if (T === 'sumiu' && em('07')) cards.gabriel.m.visible = false;
  if (T === 'camFora' && em('05')) { cam.position.x = KX - 4.6; cam.updateMatrixWorld(); }
  if (T === 'olharNao' && em('12') && _pose.maria) { _pose.maria.look = 0.1; _pose.maria.cabeca = 0; }
  // (regra 197) a mão no meio com o cotovelo para FORA: 7 quadros (o 1º além do limite de 6) PRECISAM acusar; 6 quadros (contraprova) não
  if ((T === 'maoMeio7' || T === 'maoMeio6') && em('06') && _pose.maria) { const f = _q(t, 14.5); if (f >= 0 && f < (T === 'maoMeio7' ? 7 : 6)) Object.assign(_pose.maria.arms, ikFora(1, 372, 530)); }
  // (regra 194) a COR DO ROSTO muda dentro do plano / no corte (o fator 0,70 fica logo acima do limite de 15%, como em 121/170)
  if (T === 'tinge' && em('06') && t > 14.0) cards.maria.m.material.color.multiplyScalar(0.70);
  if (T === 'tingeCorte' && em('07') && cards.maria.m.visible) cards.maria.m.material.color.multiplyScalar(0.70);
  // (regra 128 / L2) COLUNA 3D num close
  if (T === 'colunaClose' && em('08')) colunaMaria(1);
  // (regras 61/80) a LUZ DO PERDÃO (a coluna de Deus sobre Maria, 13) levada para a ESQUERDA (o lado de fora, longe do anjo: só a regra do eixo entra) até o eixo ficar a
  //   1,01 meia-largura do cartão dela (acusa) / 0,99 (contraprova)
  const mL = T.match(/^luz(1\d\d|09\d)$/); if (mL && em('13') && CIL_A.G.visible && CIL_A.o > 0.05) { const alvo = +mL[1] / 100, m = cards.maria.m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), y = m.position.y + 0.9, x0 = CIL_A.G.position.clone(), R = camR();
    const cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * ax, y, m.position.z + 0.45 * m.scale.x * az)[0] - cx);
    const f = d => { CIL_A.G.position.copy(x0).addScaledVector(R, d); CIL_A.G.updateMatrixWorld(); return Math.abs(proj(CIL_A.G.position.x, y, CIL_A.G.position.z)[0] - cx) / hw; };
    const [lo, hi] = _busca(f, alvo, 0, -1.5); f(alvo > 1 ? hi : lo); }
  // ——— [175] as regras PRÓPRIAS (Q1–Q8): cada uma no limite exato e com a contraprova ———
  // (Q1) o anjo do 10 levado de lado (camR) até a ponta de asa mais à direita ficar em x = 1,002 (acusa) / 0,998 (contraprova)
  const m1 = T.match(/^q1_(\d{4})$/); if (m1 && em('10') && cards.gabriel.m.visible) { const alvo = +m1[1] / 1000, m = cards.gabriel.m, x0 = m.position.clone(), R = camR();
    const f = d => { m.position.copy(x0).addScaledVector(R, d); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(true); return Math.max(...pontasAsas('gabriel').map(P => proj(P.x, P.y, P.z)[0])); };   // [r1] o giro do cartão para a câmera (feito no fim do render) entra na busca: no r1 o anjo do 10 de perto girava 0,9% depois dela
    const [lo, hi] = _busca(f, alvo, 0, 1.5); f(alvo > 1 ? hi : lo); }
  // (Q2) o anjo do 10 desenhado COM as orelhas (acusa) / sem (contraprova: o estado normal)
  if (T === 'q2_com' && em('10') && _pose.gabriel) _pose.gabriel.semOrelhas = false;
  if (T === 'q2_sem' && em('10') && _pose.gabriel) _pose.gabriel.semOrelhas = true;
  // (Q3) no 08, no 1º quadro da janela ("graça" 20,64 + 0,30 s) a luz de Deus com opacidade 0,049 (acusa: apagada) / 0,051 (contraprova); a luz desenhada é a mesma (o
  //   teste mexe no registro que a AUDIT lê, como o p2 da 170)
  const m3 = T.match(/^q3_(\d{3})$/); if (m3 && em('08') && t >= 20.94 && t < 20.94 + 1 / 30) _luz175 = { k: 'maria', o: +m3[1] / 1000 };
  // (Q9) os brilhos do contraluz do 08 (luz cheia, 21,3 s em diante) com a opacidade multiplicada por N/1000: o N do limite (a diferença medida = 40) foi achado com
  //   tools/sonda9 (ver testes.sh): o 1º passo abaixo acusa e o 1º acima passa
  const m9 = T.match(/^q9_(\d{4})$/); if (m9 && em('08') && t > 21.3) for (const m of POOLS.p) if (m.visible) m.material.opacity *= +m9[1] / 1000;
  // (Q4) um brilho 'q' posto no cartão do anjo do 10 com o meio em (300, 430) e 1 px mais alto (v 429: acusa) / 1 px mais baixo (v 431: contraprova)
  const m4 = T.match(/^q4_(\d{3})$/); if (m4 && em('10') && cards.gabriel.m.visible) { const v = +m4[1], P = atras(poseCartao('gabriel', 300, v), 0.05), g = glowT('q', P.x, P.y, P.z, 0.12, 0.6);
    if (g) { const y0 = g.position.y, f = d => { g.position.y = y0 + d; return -uvVis('gabriel', g.position)[1]; }; const [lo, hi] = _busca(f, -v, -0.3, 0.3); f(v <= Q4_V ? hi : lo); g.updateMatrixWorld(); } }
  // (Q5) Maria do 06 com a expressão 'semi' (proibida: acusa) / 'perplexo' (contraprova)
  if (T === 'q5_semi' && em('06') && _pose.maria) _pose.maria.e = 'semi';
  if (T === 'q5_perplexo' && em('06') && _pose.maria) _pose.maria.e = 'perplexo';
  // (Q6) a visão do 09 SEM a moldura (acusa) / com ela (contraprova)
  if (T === 'q6_sem' && em('09')) MOLDURA.visible = false;
  if (T === 'q6_com' && em('09')) MOLDURA.visible = true;
  // (Q7) a ponta do fio de luz do 11, na palavra "dar", deslocada de lado até 2,6% da largura do bebê (acusa) / 2,4% (contraprova)
  const m7 = T.match(/^q7_(\d\d)$/); if (m7 && em('11') && _fio175 && _fio175.ponta && t >= Q7_T && t < Q7_T + 0.3) { const alvo = +m7[1] / 1000, pt = _fio175.ponta, x0 = pt.position.clone(), R = camR(), B = bebeW(), b = proj(B.x, B.y, B.z);
    const f = d => { pt.position.copy(x0).addScaledVector(R, d); const a = proj(pt.position.x, pt.position.y, pt.position.z); return Math.hypot((a[0] - b[0]) / 2, (a[1] - b[1]) / 2 * H / W); };
    const [lo, hi] = _busca(f, alvo, 0, 0.5); f(alvo > Q7_LIM ? hi : lo); }
  // (Q10) nada salta num quadro dentro do plano: no 15 (o anjo parado, braços soltos, 50,5–50,85), no 4º quadro da janela, a mão direita dele sobe 75,1 px (acusa) /
  //   74,9 px (contraprova) [r3: era 80,1 / 79,9] e a cabeça inclina 3,01° (acusa) / 2,99° (contraprova); no 16 (olhos abertos, 52,4–52,7) as pálpebras descem 0,51 (acusa) / 0,49 num quadro;
  //   e os TRÊS defeitos reais do r1: os braços do anjo no 10 (a fórmula antiga), a cabeça de Isabel no 14 e o 'reverente' do 16 ligado num quadro
  const m10 = T.match(/^q10([mco])_(\d+)$/); if (m10 && _q(t, m10[1] === 'o' ? 52.4 : 50.5) === 3) { const x = +m10[2];
    if (m10[1] === 'm' && em('15') && _pose.gabriel) { const Pp = _pose.gabriel.arms, m = bracoPos(Pp, 1).mao; Object.assign(Pp, ikRamo(1, m[0], m[1] - x / 10, ramoDe(Pp, 1))); }
    if (m10[1] === 'c' && em('15') && _pose.gabriel) _pose.gabriel.cabeca = (_pose.gabriel.cabeca || 0) + x / 100;
    if (m10[1] === 'o' && em('16') && _pose.maria) _pose.maria.palp = x / 100; }
  // [r3] (Q10, cotovelo) no mesmo 4º quadro da janela do 15, o braço direito do anjo vai do SOLTO para a pose que a IK dá à mesma mão por OUTRO ramo do cotovelo (a troca do 12 em 37,533 s): o peso
  //   da mistura é achado por bisseção até o cotovelo andar (cotovelo − mão) = 15,1 px (acusa) / 14,9 px (contraprova); e o DEFEITO REAL da r2 (q10cot12): a fórmula antiga do 12
  //   (reta(SOLTO_O, PERG2, kq) logo depois do juntasK) em 37,40–37,75 PRECISA acusar
  //   [r3 · 2º construtor] o caso do 1º construtor usava o anjo do 15, cujo braço solto NÃO é o SOLTO_O: a mistura chegava só a 2,3 px e o q10k_151 NÃO FALHAVA. Agora é a MARIA
  //   do 06 parada no SOLTO_O (13,4–13,75, antes da mão ao peito), no 4º quadro da janela, indo para a pose do defeito real (reta(SOLTO_O, PERG2, 0,03): a mesma mão pelo outro ramo)
  const mk = T.match(/^q10k_(\d+)$/); if (mk && em('06') && _q(t, 13.4) === 3 && _pose.maria) { const alvo = +mk[1] / 10, Pp = _pose.maria.arms, a0 = { armR: Pp.armR, bendR: Pp.bendR }, Bf = reta(SOLTO_O, PERG2, 0.03), b0 = bracoPos(Pp, 1);
    const f = l => { Pp.armR = lerp(a0.armR, Bf.armR, l); Pp.bendR = lerp(a0.bendR, Bf.bendR, l); const b = bracoPos(Pp, 1); return Math.hypot(b.cot[0] - b0.cot[0], b.cot[1] - b0.cot[1]) - Math.hypot(b.mao[0] - b0.mao[0], b.mao[1] - b0.mao[1]); };
    const [lo, hi] = _busca(f, alvo, 0, 1); f(alvo > Q10_COT ? hi : lo); }
  if (T === 'q10cot12' && em('12') && _pose.maria) { const kq = ease(t, 37.5, 37.85) * (1 - ease(t, 41.0, 41.5)); Object.assign(_pose.maria.arms, _armsDe(kq > 0 ? reta(SOLTO_O, PERG2, kq) : juntasK(1 - ease(t, 36.9, 37.45)))); }
  if (T === 'q10bug' && em('10') && _pose.gabriel) { const kg = ease(t, 29.05, 29.45) * (1 - ease(t, 30.5, 30.9)), ka = ease(t, 30.55, 30.95) * (1 - ease(t, 31.5, 31.95)); Object.assign(_pose.gabriel.arms, _armsDe(ka > 0 ? reta(SOLTO_O, ALTO_G, ka) : reta(SOLTO_O, GRANDE_G, kg))); }
  if (T === 'q10isabel' && em('14') && _pose.isabel) _pose.isabel.cabeca = t > 48.95 && t < 49.75 ? -6 : 0;
  if (T === 'q10rev' && em('16') && _pose.maria) { _pose.maria.e = t > 52.8 && t < 53.9 ? 'reverente' : 'alegre'; _pose.maria.palp = 0; }
  // [r3] (Q12) a EXPRESSÃO não troca num quadro: no 08 (Maria 'alegre' parada, 20,0–20,35), no 4º quadro da janela, a troca animada alegre → perplexo pula para k = 0,51
  //   (acusa: anda 0,51 num quadro) / 0,49 (contraprova) e volta no quadro seguinte (o mesmo passo); um quadro de boca de fala ('falaAlegre') com ela calada acusa (q12s_sem)
  //   / o mesmo quadro com ela falando (em _falam e dentro da janela de fala) passa (q12s_com); e os defeitos REAIS do r2b (04 7,300; 07 19,200; 12 37,200; 13b 43,200) e a ponte
  //   de quadros de fala do 1º construtor da r3 (07: perplexo → falaPerplexo → falaAlegre → alegre, 1 quadro cada) PRECISAM acusar
  const m12 = T.match(/^q12k_(\d+)$/); if (m12 && em('08') && _pose.maria && _q(t, 20.0) === 3) { const k = +m12[1] / 100; _pose.maria.rosto = { a: 'alegre', b: 'perplexo', k }; _pose.maria.e = k < 0.5 ? 'alegre' : 'perplexo'; }
  if ((T === 'q12s_sem' || T === 'q12s_com') && em('08') && _pose.maria) { if (_q(t, 20.0) === 3) _pose.maria.e = 'falaAlegre'; if (T === 'q12s_com') { _falam.push('maria'); _falaAtiva175.add('falaAlegre'); } }
  if (T === 'q12r2b04' && em('04') && _pose.maria) { _pose.maria.e = t < 7.3 ? 'alegre' : 'perplexo'; _pose.maria.rosto = null; }
  if (T === 'q12r2b07' && em('07') && _pose.maria) { _pose.maria.e = t < 19.2 ? 'perplexo' : 'alegre'; _pose.maria.rosto = null; }
  if (T === 'q12r2b12' && em('12') && _pose.maria && t < 39.2) { _pose.maria.e = t < 37.18 ? 'alegre' : 'perplexo'; _pose.maria.rosto = null; }
  if (T === 'q12r2b13' && em('13b') && _pose.maria) { _pose.maria.e = t < 43.2 ? 'perplexo' : 'alegre'; _pose.maria.rosto = null; }
  if (T === 'q12ponte' && em('07') && _pose.maria) { const n = Math.round(t * 30); _pose.maria.e = n < 574 ? 'perplexo' : n === 574 ? 'falaPerplexo' : n === 575 ? 'falaAlegre' : 'alegre'; _pose.maria.rosto = null; }
  // (Q11 · regra 87) [r2b] no 13b com a coluna acesa (44,5–44,85), a câmera GIRA no próprio eixo vertical (para a esquerda) até a quina mais à direita do VIDRO da janela
  //   ficar em x = −0,998 (1 px DENTRO do quadro: acusa) / −1,002 (1 px fora: contraprova); e os TRÊS enquadramentos reais do r2 com a janela no quadro e a luz acesa
  //   (13b: a câmera −8 → −6°, 4,3 → 4,15 m; 04: 0°; 18: 10°) PRECISAM acusar
  const m11 = T.match(/^q11_(\d{4})$/); if (m11 && em('13b') && CIL_A.G.visible && CIL_A.o > 0.05) { const alvo = -m11[1] / 1000, q0 = cam.quaternion.clone(), Y = V3(0, 1, 0);
    const f = d => { cam.quaternion.copy(q0); cam.rotateOnWorldAxis(Y, d); cam.updateMatrixWorld(true); return Math.max(...janelaTela175().map(p => p[0])); };
    const [lo, hi] = _busca(f, alvo, 0, 0.3); f(alvo > -1 ? hi : lo); }
  if (T === 'q11r2' && em('13b')) cc(t, 42.95, 46.52, [MA[0], 0.95, MA[1]], -8, -6, 4.3, 4.15, 10, 10, 38);
  if (T === 'q11r2_04' && em('04')) ccFit(t, 6.98, 9.45, [(MA[0] + GA0[0]) / 2, 1.0, (MA[1] + GA0[1]) / 2], 0, 0, 14, 20, [MA, GA0], 0.94, 1.0, 1.0, { hw: 0.55 });
  if (T === 'q11r2_18' && em('18')) { const al = [(GA[0] + GA1[0]) / 2, 1.0, GA[1]]; camAt(pos(al, 10, 4.5, 0.25), al, 38); }
  // (Q8) a poça de luz do 13 levada de lado até o pé de Maria ficar a 1,01 raio da elipse (acusa) / 0,99 (contraprova)
  const m8 = T.match(/^q8_(\d{3})$/); if (m8 && em('13') && CIL_A.G.visible && CIL_A.o > 0.05) { const alvo = +m8[1] / 100, P = POCA_A, m = cards.maria.m.position, x0 = P.position.clone(), R = camR();
    const f = d => { P.position.copy(x0).addScaledVector(R, d); return Math.hypot((m.x - P.position.x) / (0.75 * P.scale.x), (m.z - P.position.z) / (0.75 * P.scale.y)); };
    const [lo, hi] = _busca(f, alvo, 0, 1.5); f(alvo > 1 ? hi : lo); }
}
