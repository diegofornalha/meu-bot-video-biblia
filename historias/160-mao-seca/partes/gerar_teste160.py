# [160] python3 partes/gerar_teste160.py → partes/p_teste160.js: os casos herdados de p_teste150.js REMAPEADOS para os planos da 160 (cada troca conferida: o texto de
#   origem tem de existir), mais os casos próprios (testeQuebra160, no fim). O homem da mão seca SOZINHO e parado: o 02 (depois de 6,3 s); o corte com a MESMA pessoa dos dois
#   lados: 09 → 10 (Jesus, 25,48 s); a mão no peito SEM a checagem ligada: o 18 antes de 45,06 (a mão caída); os dois lado a lado: o 11 (Jesus à esquerda, o homem à direita)
import os, re
D = os.path.dirname(os.path.abspath(__file__)) + '/'
L = open(D + 'p_teste150.js').read().split('\n')
cab, resto = L[:206], L[289:]   # testeQuebra … testeQuebra148 (linhas 1–206) e o fim (P_teste, BARBA_V)
s = '\n'.join(cab)
def R(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a[:90], c); s = s.replace(a, b)
# o corpo, o corte e os tempos
R("const Ps = _pose.bom, Pr = _pose.jesus;   // [150] o corpo: o BOM SOZINHO no 02 (2,95–5,40; parado depois de 4,2); o corte com a MESMA pessoa: 12 → 13 (Jesus, 32,05)",
  "const Ps = _pose.seco, Pr = _pose.jesus;   // [160] o corpo: o HOMEM SOZINHO no 02 (4,16–8,16; parado depois de 6,3); o corte com a MESMA pessoa: 09 → 10 (Jesus, 25,48)")
R("cards.bom.m.position.x -= 1.6; cards.bom.m.updateMatrixWorld();", "cards.seco.m.position.x -= 1.6; cards.seco.m.updateMatrixWorld();")
R("ease(t, 4.4, 4.7)", "ease(t, 6.6, 6.9)", 4)
R("if (T === 'brilhoCorte' && em('04'))", "if (T === 'brilhoCorte' && em('03'))")
R("camAt([BOM[0], 0.6, BOM[1] + 2.2], [BOM[0], 0.45, BOM[1] - 1], 40, false);", "camAt([QS0[0], 0.6, QS0[1] + 2.2], [QS0[0], 0.45, QS0[1] - 1], 40, false);")
s = s.replace("cards.bom", "cards.seco").replace("ELENCO.bom", "ELENCO.seco").replace("'bom'", "'seco'")
R("if (T === 'tinge' && em('02') && t > 4.4)", "if (T === 'tinge' && em('02') && t > 6.6)")
R("const AL9 = [(BOM[0] + JES[0]) / 2, 1.1, (BOM[1] + JES[1]) / 2], CAM9_0 = () => pos(AL9, -4, 6.5, -0.75);", "const AL9 = [J160[0], 1.15, J160[1]], CAM9_0 = () => pos(AL9, 20, 4.6, 0.1);   // [160] a câmera do INÍCIO do 10 (Jesus de perto), Jesus dos dois lados do corte 09 → 10 (25,48 s)")
R("const F = V3(JES[0], 0.9, JES[1])", "const F = V3(J160[0], 0.9, J160[1])")
s = s.replace("em('12')", "em('09')").replace("em('13')", "em('10')")
for a, b in [("t < 32.45", "t < 25.88"), ("t > 31.65", "t > 25.08"), ("t < 32.35", "t < 25.78")]: s = s.replace(a, b)
R("if (T === 'maoBarba' && em('02') && Ps && t > 4.4)", "if (T === 'maoBarba' && em('02') && Ps && t > 6.6)")
R("if (T === 'jumpCutAngulo' && em('09')) orbita(0, 1, -0.30);", "if (T === 'jumpCutAngulo' && em('09')) orbita(0, 1, -0.21);   // [160] (o 10 começa mais perto, d 4,6: 0,21 m de lado dá o deslocamento entre 10% e 15%)")
R("if (T === 'jumpCutAnguloLimite' && em('09')) orbita(14.9, 1, -0.30);", "if (T === 'jumpCutAnguloLimite' && em('09')) orbita(14.9, 1, -0.21);")
R("if (T === 'darOmbros' && em('02') && Ps && t < 5.2) Ps.concha = 'e';", "if (T === 'darOmbros' && em('18') && Ps && t < 45.0) Ps.concha = 'e';   // [160] no 18 antes do gesto (a mão CAÍDA: no 02 a mão está no peito)")
# a mão no peito SEM a checagem ligada: o 18 antes do gesto (no 02 a checagem da mão seca no peito está ligada)
R("if (T === 'maoPeito' && em('02') && Ps)", "if (T === 'maoPeito' && em('18') && Ps && t < 45.0)")
R("if (T === 'maoPeitoLimite' && em('02') && Ps)", "if (T === 'maoPeitoLimite' && em('18') && Ps && t < 45.0)")
R("Math.round(t * 30) >= 132)", "Math.round(t * 30) >= 199)")
for a, b in [("t < 5.2", "t < 7.4")]: s = s.replace(a, b)
R("if (f >= 132 && f <= 135) punW();", "if (f >= 199 && f <= 202) punW();")
R("const Ph = _pose.bom, Pv = _pose.jesus;   // [150] o bom (à esquerda) e Jesus (à direita) no 10", "const Ph = _pose.jesus, Pv = _pose.seco;   // [160] Jesus (à esquerda) e o homem (à direita) no 11")
R("if (T === 'maosDadas' && em('10') && Ph && Pv && t > 25.0) { const M = cards.seco.m.position.clone().lerp(cards.jesus.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.seco.m.scale.x;",
  "if (T === 'maosDadas' && em('11') && Ph && Pv && t > 29.6) { const M = cards.jesus.m.position.clone().lerp(cards.seco.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.jesus.m.scale.x;")
R("const [u1, v1] = noDesenho('seco', M, 0, 0), [u2, v2] = noDesenho('jesus', M, 0, 0);", "const [u1, v1] = noDesenho('jesus', M, 0, 0), [u2, v2] = noDesenho('seco', M, 0, 0);")
R("for (const k of ['seco', 'jesus']) _maos[k]", "for (const k of ['jesus', 'seco']) _maos[k]")
R("  testeQuebra150(T, t, em);", "  testeQuebra150(T, t, em);\n  testeQuebra160(T, t, em);")
# 137: a palma no cinto (o homem no 02, depois de 6,6), o glow duro no 20 (a parede atrás do povo), a raiva do homem no 07
R("if (T === 'naoCinto' && em('02') && Pf && t > 4.4)", "if (T === 'naoCinto' && em('02') && Pf && t > 6.6)")
R("if (f >= 132 && f <= 138) palmaJ", "if (f >= 199 && f <= 205) palmaJ")
R("if (f >= 132 && f <= 137) palmaJ", "if (f >= 199 && f <= 204) palmaJ")
R("&& em('19')) { const rc = new THREE.Raycaster();", "&& em('20')) { const rc = new THREE.Raycaster();")
# 139: Jesus sorri no 09 e fica com os olhos a meio no 10; a palma \"oi\" do homem no 02 (6,6–6,8)
R("const emNao = em('02') && Pf && t > 4.4 && t < 4.6;", "const emNao = em('02') && Pf && t > 6.6 && t < 6.8;")
s = s.replace("_pose.bom", "_pose.seco")
assert 'bom' not in re.sub(r'//.*', '', s).replace('bomba', ''), [l for l in s.split('\n') if 'bom' in re.sub(r'//.*', '', l)][:3]
s = s.replace("// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), REMAPEADOS (150)", "// ═════════ [137] os casos das regras de 137 que valem aqui (N2, G2, R1), REMAPEADOS (160: o homem no 02, o glow duro no 20, a raiva do homem no 07; antes, 150)")
novo150 = r'''// ═════════ [150] os casos das regras de 150 que valem aqui, REMAPEADOS (160): PL (a pele do que zomba, regra que continua na AUDIT), VC no \"vira pra galera\" (Jesus no 09,
//   para a ESQUERDA: dir −1), OL no \"olha em volta\" (Jesus no 14) e SF (sofrimento no rosto de Jesus, no 04). Retirados por falta de cena (as regras ficam na AUDIT): TU (o
//   \"você\" daqui é a VE de 160), ZB (zombaria), PZ (paraíso), AC (acolhido) e MD (muda)
function testeQuebra150(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  if ((T === 'peleMau' || T === 'peleMauLimite') && em('02')) { const c0 = window._peleM || (window._peleM = ELENCO.mau.pele), base = new THREE.Color(c0), med = (lumHex(ELENCO.bom.pele) + lumHex(ELENCO.jesus.pele)) / 2;
    const poe = s => { ELENCO.mau.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.mau.pele) - med; };
    if (T === 'peleMau') poe(0.45); else { const [lo] = bis(poe, -30.05, 0.2, 1); poe(lo); } }
  // VC \"vira pra galera\" (09, dir −1: os fariseus à esquerda): não vira (o olhar fica no homem, à direita); no LIMITE (look·dir 0,299); já começa virado e no LIMITE (0,001)
  if (em('09') && _vira150 && _pose.jesus) { const P = _pose.jesus, M = _vira150;
    if (T === 'viraNao' && t >= M.b) P.look = 0.1;
    if (T === 'viraLimite' && t >= M.b) P.look = -0.299;
    if (T === 'viraJa' && t <= M.a) P.look = -0.6;
    if (T === 'viraJaLimite' && t <= M.a) P.look = -0.001; }
  // OL \"olha em volta\" (14, dir +1): não olha; no LIMITE (0,299); já começa olhando, no LIMITE (0,001)
  if (em('14') && _olha150 && _pose.jesus) { const P = _pose.jesus, M = _olha150;
    if (T === 'olhaNao' && t >= M.b) P.look = -0.1;
    if (T === 'olhaLimite' && t >= M.b) P.look = 0.299;
    if (T === 'olhaJaLimite' && t <= M.a) P.look = 0.001; }
  // SF sofrimento: Jesus chorando no 04; no LIMITE: o mais brando da lista ('abatido')
  if (T === 'sofre' && em('04') && _pose.jesus) _pose.jesus.e = 'chora';
  if (T === 'sofreLimite' && em('04') && _pose.jesus) _pose.jesus.e = 'abatido';
}
'''
open(D + 'p_teste160.js', 'w').write(s + '\n' + novo150 + open(D + 'p_teste160_proprio.js').read() + '\n'.join(resto) + '\n')
print('ok', len(s.split('\n')))
