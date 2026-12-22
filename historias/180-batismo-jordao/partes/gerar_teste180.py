# python3 partes/gerar_teste180.py → partes/p_teste180.js: os casos HERDADOS de p_teste151.js (151, aprovada) REMAPEADOS para os planos da 180 + os casos próprios
#   (p_teste180_proprios.js). Remapeamento: o corpo inteiro sozinho (151: Jesus no 03, 3,84–6,67) → JOÃO sozinho no 01 (0–4,48), as janelas de tempo −3,0 s;
#   o corte com a MESMA pessoa dos dois lados (151: 20 → 21, Jesus, 60,22) → 09 → 10 (João, 40,72); a palma do não/oi e o sorriso (151: 07, Jesus) → 14 (Jesus, 56,71–60,92);
#   o glow duro (06) → 06 (a margem); o braço que aponta longe (151: 16, Jesus, DIREITO) → 10 (João, ESQUERDO: espelhado); a travessia (151: 02) → 12 (Jesus chega);
#   a coluna de luz (151: 17) → 18 (a voz); as mãos dadas (151: 19, anjo1 + Jesus) → 13 (João + Jesus, na água)
import os, re
D = os.path.dirname(os.path.abspath(__file__)) + '/'
s = open(D + 'p_teste151.js').read()
corte = s.index('// ═════════ [151] os casos das regras PRÓPRIAS')
fim = s.index('// um cartão posto só para um teste')
s = s[:corte] + open(D + 'p_teste180_proprios.js').read() + '\n' + s[fim:]
def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c >= 1, a[:90]
    if n == 0: s = s.replace(a, b)
    else:
        assert c == n, (c, a[:90]); s = s.replace(a, b)
rep("const Pn = _pose.jesus, SV = J_D;", "const Pn = _pose.joao, SV = JD;   // [180] o corpo inteiro sozinho: João no 01")
# o bloco do corpo inteiro: em('03') → em('01') e jesus → joao (só dentro de testeQuebra, antes dos testes de corte)
a = s.index("function testeQuebra(T, t) {"); b = s.index("  // ——— os testes de CORTE no 20 → 21")
blk = s[a:b].replace("em('03')", "em('01')").replace("cards.jesus", "cards.joao").replace("'jesus'", "'joao'").replace("t > 5.2", "t > 2.2").replace("ease(t, 5.0, 5.3)", "ease(t, 2.0, 2.3)")
blk = blk.replace("if (T === 'brilhoCorte' && em('05'))", "if (T === 'brilhoCorte' && em('04'))")
s = s[:a] + blk + s[b:]
# o corte 11 → 12 (João, 40,72): a câmera do INÍCIO do 12
a = s.index("  // ——— os testes de CORTE no 20 → 21"); b = s.index("  // de 104: W11, W12, W13, V11, W16")
blk = s[a:b]
blk = blk.replace("const AL21 = [J_P[0], 1.3, J_P[1]], CAM21_0 = () => pos(AL21, 22, 2.9, -0.35);", "const AL21 = [JJ[0] - 0.3, 0.45, JJ[1]], CAM21_0 = () => pos(AL21, -6, 4.2, 0.5);   // [180] a câmera do 1º quadro do 10")
blk = blk.replace("em('21')", "em('10')").replace("em('20')", "em('09')").replace("cards.jesus", "cards.joao").replace("J_P[0], 0.9, J_P[1]", "JJ[0], 0.3, JJ[1]")
blk = blk.replace("t < 60.67", "t < 41.17").replace("t > 59.97", "t > 40.47").replace("t < 60.52", "t < 41.02")
blk = blk.replace("camAt(CAM21_0(), AL21, 38, false)", "camAt(CAM21_0(), AL21, 38, false)")
s = s[:a] + blk + s[b:]
# W11/W12/W13… e os de 108/128/133 (corpo inteiro): em('03') → em('01'), jesus → joao, tempos −3 s
a = s.index("  // de 104: W11, W12, W13, V11, W16"); b = s.index("  // T1 MÃOS DADAS")
blk = s[a:b]
blk = blk.replace("em('03')", "em('01')").replace("'jesus'", "'joao'").replace("ELENCO.jesus", "ELENCO.joao").replace("t > 5.0", "t > 2.0").replace("t < 6.0", "t < 4.3")
blk = blk.replace("Math.round(t * 30) >= 151", "Math.round(t * 30) >= 61").replace("f >= 150 && f <= 153", "f >= 60 && f <= 63")
blk = blk.replace("if (em('20') && t > 59.97)", "if (em('09') && t > 40.47)").replace("if (em('21') && t < 60.52)", "if (em('10') && t < 41.02)")
s = s[:a] + blk + s[b:]
# T1 MÃOS DADAS: João (esquerda dele) e Jesus (direita dele) no 15, na água
a = s.index("  // T1 MÃOS DADAS"); b = s.index("  testeQuebra2(T, t, em);")
s = s[:a] + """  // T1 MÃOS DADAS (15, na água): a mão ESQUERDA de João e a DIREITA de Jesus no mesmo ponto entre os dois
  const Pa = _pose.joao, Pq = _pose.jesus;
  if (T === 'maosDadas' && em('13') && Pa && Pq && t > 55.9) { const M = cards.joao.m.position.clone().lerp(cards.jesus.m.position, 0.5); M.y = cards.jesus.m.position.y + (1000 - 560) * 0.002 * cards.jesus.m.scale.x;
    const [u1, v1] = noDesenho('joao', M, 0, 0), [u2, v2] = noDesenho('jesus', M, 0, 0); Object.assign(Pa.arms, ikBaixo(-1, u1, v1)); Object.assign(Pq.arms, ikBaixo(1, u2, v2));
    for (const k of ['joao', 'jesus']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
""" + s[b:]
s = s.replace("  testeQuebra151(T, t, em);", "  testeQuebra180(T, t, em);")
s = s.replace("const JC_LADO151 = -0.15;", "const JC_LADO151 = -0.22;   // [180] a câmera do 12 a 4,2 m (151: 2,9 m)")
# testeQuebra2 (glow no chão ao lado do corpo inteiro): 03 → 01, jesus → joao
a = s.index("function testeQuebra2(T, t, em) {"); b = s.index("// ═════════ [137] N2")
s = s[:a] + s[a:b].replace("em('03')", "em('01')").replace("cards.jesus", "cards.joao").replace("'jesus'", "'joao'") + s[b:]
# 137: a palma do não (151: 07 Jesus, quadros 450..456 = 15,00–15,20) → 16 (Jesus, quadros 1740..1746 = 58,00–58,20); o glow duro 06 → 06
a = s.index("function testeQuebra137(T, t, em) {"); b = s.index("// ═════════ [145]")
blk = s[a:b].replace("em('07') && Pj && t > 14.95", "em('14') && Pj && t > 57.95").replace("em('07') && Pj)", "em('14') && Pj)")
blk = blk.replace("f >= 450 && f <= 456", "f >= 1740 && f <= 1746").replace("f >= 450 && f <= 455", "f >= 1740 && f <= 1745")
s = s[:a] + blk + s[b:]
# 145: AL (12, João, braço ESQUERDO), CO2 (14, Jesus), E9 (16), FX (20), OI (16)
a = s.index("function testeQuebra145(T, t, em) {"); b = s.index("function testeQuebra180(T, t, em) {")
blk = s[a:b]
blk = blk.replace("""  const angAL = A => { const b = bracoPos(A, 1); return Math.abs(Math.atan2(b.sh[1] - b.mao[1], Math.abs(b.mao[0] - b.sh[0]))) * 180 / Math.PI; };
  const emAL = em('16') && _apontaLonge && Pj;
  if (T === 'apontaAlto' && emAL) Object.assign(Pj.arms, ikBaixo(1, 520, 330));
  if (T === 'apontaLimite' && emAL) { const u = OMBRO[1] + 150, f = v => -angAL({ ...Pj.arms, ...ikBaixo(1, u, v) }); const [, hi] = bis(f, -30.5, 250, 470); Object.assign(Pj.arms, ikBaixo(1, u, hi)); }
  if (T === 'apontaCotovelo' && emAL) Object.assign(Pj.arms, ikRamo(1, 480, 470, 1));
  if (T === 'apontaDedo' && emAL) Pj.concha = null;""",
"""  // [180] o AL no 12: JOÃO aponta com o braço ESQUERDO (sd −1): os casos de 151 espelhados (u → 600 − u)
  const Pjo = _pose.joao;
  const angAL = A => { const b = bracoPos(A, -1); return Math.abs(Math.atan2(b.sh[1] - b.mao[1], Math.abs(b.mao[0] - b.sh[0]))) * 180 / Math.PI; };
  const emAL = em('10') && _apontaLonge && Pjo;
  if (T === 'apontaAlto' && emAL) Object.assign(Pjo.arms, ikBaixo(-1, 80, 330));
  if (T === 'apontaLimite' && emAL) { const u = OMBRO[-1] - 150, f = v => -angAL({ ...Pjo.arms, ...ikBaixo(-1, u, v) }); const [, hi] = bis(f, -30.5, 250, 470); Object.assign(Pjo.arms, ikBaixo(-1, u, hi)); }
  if (T === 'apontaCotovelo' && emAL) Object.assign(Pjo.arms, ikRamo(-1, 120, 470, APONTA_RAMO180));
  if (T === 'apontaDedo' && emAL) Pjo.concha = null;""")
blk = blk.replace("""  if ((T === 'apontaBorda' || T === 'apontaBordaLimite') && emAL) { const P0 = cam.position.clone(), R = Rt(), mv = s => { cam.position.copy(P0).addScaledVector(R, -s); cam.updateMatrixWorld(true); return 1 - SPx(maoW('jesus', 1))[0] / W; };""",
"""  if ((T === 'apontaBorda' || T === 'apontaBordaLimite') && emAL) { const P0 = cam.position.clone(), R = Rt(), mv = s => { cam.position.copy(P0).addScaledVector(R, s); cam.updateMatrixWorld(true); return SPx(maoW('joao', -1))[0] / W; };""")
blk = blk.replace("em('02') && _anda145 && _anda145.fim", "em('12') && _anda145 && _anda145.fim")
blk = blk.replace("if (T === 'jesusSorri' && em('07') && Pj)", "if (T === 'jesusSorri' && em('14') && Pj)")
blk = blk.replace("const emCA = em('17') && _feixe && t >= LUZ17_T + 1.0;", "const emCA = em('18') && _feixe && t >= 68.08;   // [180] a coluna inteira no 18 (a voz)")
blk = blk.replace("if (T === 'semPoca' && emCA && t >= LUZ17_T + 1.5)", "if (T === 'semPoca' && emCA && t >= 68.5)")
blk = blk.replace("const emNao = em('07') && Pj && t > 15.05 && t < 15.25;", "const emNao = em('14') && Pj && t > 58.05 && t < 58.25;")
s = s[:a] + blk + s[b:]
s = s.replace('// ——— os testes de CORTE no 20 → 21 (Jesus dos dois lados, 60,22 s): a câmera do INÍCIO do 21 (closeA de J_P, yaw 22, d 2,9, y 1,3, fov 38, dy −0,35) ———', '// ——— [180] os testes de CORTE no 09 → 10 (João dos dois lados, 40,72 s): a câmera do INÍCIO do 10 ———')
s = s.replace('// ——— FX (17): a coluna de luz sobre Jesus, depois de acender (LUZ17_T + 1,0) ———', '// ——— FX (18): a coluna de luz sobre Jesus, inteira ———')
for x in ['J_D', 'J_P', 'LUZ17_T + 1', "em('03')", "em('07')", "em('17')", "em('16')", "em('21')", "em('20')", 'testeQuebra151']:
    assert x not in s, x

# [v185 rev 1] picoCabecaLimite: a bissecção pela FORÇA da peça junto da cabeça (com a coluna nova, baixar as peças de cima não leva ao limite)
assert "      if (T === 'picoCabeca') baixa(0.7); else { const f = d => { baixa(d); const pc = feixePico145(); return pc ? +(pc.cab - pc.col).toFixed(1) : -99; }; const [, hi] = bis(f, 0.1, 0, 0.7, 20); f(hi); } } }" in s
s = s.replace("      if (T === 'picoCabeca') baixa(0.7); else { const f = d => { baixa(d); const pc = feixePico145(); return pc ? +(pc.cab - pc.col).toFixed(1) : -99; }; const [, hi] = bis(f, 0.1, 0, 0.7, 20); f(hi); } } }", "      if (T === 'picoCabeca') baixa(0.7); else { const f = o => { m.material.opacity = o; const pc = feixePico145(); return pc ? +(pc.cab - pc.col).toFixed(1) : -99; }; const [, hi] = bis(f, 0.1, 0, 0.5, 24); f(hi); } } }   // [v185 rev 1] o LIMITE pela força da peça junto da cabeça (com a coluna da 180 a d de baixar as peças de cima não chega ao limite: a base sozinha já é mais fraca que a peça)")
s = '// [180] gerado por partes/gerar_teste180.py a partir de p_teste151.js (151, aprovada) + p_teste180_proprios.js — NÃO editar à mão\n' + s
open(D + 'p_teste180.js', 'w').write(s)
print('ok', len(s))
