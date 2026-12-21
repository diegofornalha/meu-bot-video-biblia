# [157] gera partes/p_teste157.js a partir de partes/p_teste150.js (a cópia da 150 APROVADA): os casos herdados REMAPEADOS para os planos da 157 e as regras próprias [157]
#   python3 partes/gerar_teste157.py
#   O corpo: o SADUCEU sad1 no 03 (3,00–5,90; os braços parados de 4,2 a 5,4, como o bom no 02 da 150) · o corte com a MESMA pessoa: 10 → 11 (Jesus, 27,50) · Jesus no
#   01 · o doutor de perto no 16 · a galera dentro da luz no 14 · os dois (Jesus e o doutor) no 07
import os, re
D = os.path.dirname(os.path.abspath(__file__)) + '/'
s = open(D + 'p_teste150.js').read()
def rp(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a[:70], c); s = s.replace(a, b)
# ——— casos com plano próprio (antes das trocas globais)
rp("if (T === 'maosDadas' && em('10') && Ph && Pv && t > 25.0) { const M = cards.bom.m.position.clone().lerp(cards.jesus.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.bom.m.scale.x;\n    const [u1, v1] = noDesenho('bom', M, 0, 0), [u2, v2] = noDesenho('jesus', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));\n    for (const k of ['bom', 'jesus']) _maos[k]",
   "if (T === 'maosDadas' && em('07') && Ph && Pv && t > 17.0) { const M = cards.jesus.m.position.clone().lerp(cards.doutor.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.jesus.m.scale.x;\n    const [u1, v1] = noDesenho('jesus', M, 0, 0), [u2, v2] = noDesenho('doutor', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));\n    for (const k of ['jesus', 'doutor']) _maos[k]")
rp("const Ph = _pose.bom, Pv = _pose.jesus;   // [150] o bom (à esquerda) e Jesus (à direita) no 10", "const Ph = _pose.jesus, Pv = _pose.doutor;   // [157] Jesus (à esquerda) e o doutor (à direita) no 07")
rp("if (T === 'brilhoLonge' && em('18')) { brilha('bom', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'bom')", "if (T === 'brilhoLonge' && em('16')) { brilha('doutor', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'doutor')")
rp("if (T === 'luzFrente' && em('18')) { const R0 = rostoCartao('bom')", "if (T === 'luzFrente' && em('16')) { const R0 = rostoCartao('doutor')")
rp("if (em('17') && (T === 'glowChao' || T === 'glowChaoLimite')) { const kl = 1; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('bom', 0.47 * kl); contraluzDe('bom', 0.39 * kl);",
   "if (em('15') && (T === 'glowChao' || T === 'glowChaoLimite')) { const kl = 1; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('doutor', 0.47 * kl); contraluzDe('doutor', 0.39 * kl);")
rp("const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.bom.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'bom'; }",
   "const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.doutor.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'doutor'; }")
rp("&& em('19')) { const rc", "&& em('15')) { const rc")
rp("if (T === 'raivaFilho' && em('07') && Pf) Pf.e = 'firme';", "if (T === 'raivaFilho' && em('07') && _pose.doutor) _pose.doutor.e = 'firme';   // [157] o doutor na pergunta (07)")
rp("if (T === 'jesusSorri' && em('12') && Pj) Pj.e = 'serenoSorri';", "if (T === 'jesusSorri' && em('08') && Pj) Pj.e = 'serenoSorri';")
rp("if (T === 'luzMenteFraca' && em('18') && _luzMente) _luzMente.ks.flatMap(_luzK).forEach(m => m.material.opacity *= 0.15);\n  if (T === 'luzMenteLimite' && em('18') && _luzMente) luzLim('bom');\n",
   "  // (L1 luzMente: retirado — nenhuma luz ATRÁS de alguém nesta história; a regra fica na AUDIT)\n")
# ——— o corte com a mesma pessoa: 12 → 13 (150, Jesus, 32,05) vira 10 → 11 (157, Jesus, 27,50)
i = s.index("  const AL9 = "); j = s.index("\n", i)
s = s[:i] + "  const AL9 = [JE157[0], 1.2, JE157[1]], CAM9_0 = () => pos(AL9, -5, 3.3, -0.05);   // [157] a câmera do INÍCIO do 11 (o close de Jesus), Jesus dos dois lados do corte 10 → 11 (27,50 s)" + s[j:]
rp("const F = V3(JES[0], 0.9, JES[1])", "const F = V3(JE157[0], 0.9, JE157[1])")
rp("orbita(0, 1, -0.30);", "orbita(0, 1, -0.15);   // [157] no close (d 3,3) 0,15 m de lado = 10–15% da tela")
rp("orbita(14.9, 1, -0.30);", "orbita(14.9, 1, -0.15);")
s = s.replace("em('13')", "em('11')").replace("em('12')", "em('10')")
for a, b in [("31.65", "27.1"), ("32.35", "27.8"), ("32.45", "27.9")]: s = s.replace(a, b)
s = s.replace("if (T === 'jesusCalmo' && em('11') && Pj)", "if (T === 'jesusCalmo' && em('13') && Pj)")   # (o \"calmo\" de Jesus no 13 fecha, não no corte)
# ——— o corpo sozinho: o bom no 02 (150) vira o saduceu sad1 no 03 (157); o brilhoCorte do 04 fica no 04 (o corte 03 → 04 em 5,90)
s = s.replace("em('02')", "em('03')")
# ——— o [150] próprio: SAI inteiro (as regras próprias de 150 que valem aqui são remapeadas em testeQuebra157)
i = s.index("// ═════════ [150] os casos das regras próprias"); j = s.index("// um cartão posto só para um teste")
s = s[:i] + s[j:]
rp("  testeQuebra150(T, t, em);\n", "  testeQuebra157(T, t, em);\n")
# o nome do corpo: bom → sad1 (tudo o que sobrou fala do corpo sozinho do 03)
s = re.sub(r"\bBOM\b", "SAD157.sad1", s)
s = s.replace("'bom'", "'sad1'").replace("cards.bom", "cards.sad1").replace("_pose.bom", "_pose.sad1").replace("ELENCO.bom", "ELENCO.sad1")
s = s.replace("const Ps = _pose.sad1, Pr = _pose.jesus;   // [150] o corpo: o BOM SOZINHO no 02 (2,95–5,40; parado depois de 4,2); o corte com a MESMA pessoa: 12 → 13 (Jesus, 32,05)",
              "const Ps = _pose.sad1, Pr = _pose.jesus;   // [157] o corpo: o SADUCEU sad1 no 03 (3,00–5,90; os braços parados); o corte com a MESMA pessoa: 10 → 11 (Jesus, 27,50)")
s += open(D + 'p_teste157_proprios.js').read()
open(D + 'p_teste157.js', 'w').write(s)
print(len(s.split('\n')), [l for l in s.split('\n') if 'bom' in l][:8])
