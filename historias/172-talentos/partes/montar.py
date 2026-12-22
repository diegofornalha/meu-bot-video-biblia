# [172] monta historias/172-talentos/main.js: a MESMA montagem da 144-mateus20-vinha APROVADA (partes copiadas de 144/partes, a pasta de origem intacta) com as partes [172]
#   no lugar das [144] (p_head172, p_lugares139 (o SALÃO de 139) + p_lugares172 (as moedas do talento, o saquinho, o buraco), p_pos172, p_insert172 (os inserts 2D),
#   p_reset172, p_render172, p_audit172, p_teste172; os tempos OFICIAIS de 170_mateus-25-14-30_timestamps.json [v174 r2]). Abaixo, o texto da 144:
# [144] monta historias/144-mateus20-vinha/main.js: a MESMA montagem da 139-mateus18-servo APROVADA (partes copiadas de 139/partes, pasta de origem intacta) + as partes [144]
#   (p_head144, p_elenco144, p_lugares144 (a VINHA no campo), p_pos144, p_reset144, p_render144, p_audit144, p_teste144; os tempos CONFERIDOS de 141_mateus-20-1-16a). Abaixo, o texto da 139:
# [139] monta historias/139-mateus18-servo/main.js: a MESMA montagem da 137 (copiada de 137-eclesiastico28-perdao/partes, pasta de origem intacta) + as partes [139]
#   (p_head139, p_elenco139, p_lugares139 (o salão de 122), p_pos139, p_reset139, p_render139 no lugar de p_render137, p_audit139, p_teste139 no lugar de p_teste137,
#   os tempos CONFERIDOS de 136_mateus-18-21-35). Abaixo, o texto da 137:
# [137] monta historias/137-eclesiastico28-perdao/main.js: a montagem da 133-romanos13-amor APROVADA (partes copiadas de 133-romanos13-amor/partes; a pasta de origem intacta)
#   + as partes [137] (p_head137, p_elenco137, p_pos137, p_reset137, p_render137 no lugar de p_render133, p_audit137, p_teste137 no lugar de p_teste, os tempos CONFERIDOS de
#   134_livro-do-eclesiastico-27-33-28-9) sobre o main.js da 104 (partes/base104.js)
#   python3 partes/montar.py   (rodar de qualquer lugar)
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'
src=open(D+'base104.js').read().split('\n')
L=lambda a,b: src[a-1:b]
P=lambda n: open(D+n).read().rstrip('\n').split('\n')
chk=[(23,''),(443,'PEDRA14.visible = false;'),(444,'// ═════════ [104] LUGARES'),(671,'// ——— [104] ELENCO'),(694,''),(957,'const CITA'),(969,'];'),(1599,'// palavras-chave'),(1601,'// instantes de AÇÃO'),(1604,'const inicioPlano'),(1741,'// ═════════ [104] posições'),(1822,''),(1823,'function render'),(1852,'  // [104] os adereços'),(1858,'  let L;'),(1870,'  const FALA_L'),(2214,'  }'),(2215,'  if (MOLDURA.visible)'),(2334,'  auditoria099(res, vis); auditoria104'),(2358,'// ═════════ [099] AUDIT'),(2411,'// ═════════ [104] AUDIT'),(2493,'// casos que'),(2570,'}'),(2571,'// câmera parada')]
for n,s in chk: assert src[n-1].startswith(s), (n, src[n-1][:60])
o=[]
o+=P('p_head172.js'); o+=L(23,443)
o+=P('p_lugares.js'); o+=P('p_elenco144.js'); o+=P('p_lugares144.js'); o+=P('p_lugares139.js'); o+=P('p_lugares172.js')
o+=L(694,956)
o+=["// [172 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos OFICIAIS do áudio (170_mateus-25-14-30_timestamps.json, [v174 r2]); nos INSERTS (04, 08, 09, 11, 14, 16, 24) quem é",
"//   citado aparece pelas MÃOS (a manga da roupa dele): nenhum cartão no quadro",
"const CITA = [",
"  [0.28, 0.96, ['dono']],              // \"senhor rico\"",
"  [6.96, 7.93, ['a2', 'e1', 'a1']],    // \"os servos\"",
"  [8.16, 8.32, ['dono']],              // \"ele (chama)\"",
"  [8.56, 9.12, ['a2', 'e1', 'a1']],    // \"os três\"",
"  [22.04, 22.56, ['e1']],              // \"o de dois\" (o plano 08b, [v174 r2])",
"  [25.00, 25.44, ['a1']],              // \"o de um\"",
"  [30.20, 30.56, ['dono']],            // \"o senhor (volta)\"",
"  [38.44, 39.20, ['dono']],            // \"o senhor\"",
"  [40.28, 41.60, ['a2']],              // \"servo bom e fiel\"",
"  [47.36, 47.44, ['dono']],            // \"ele (repete)\"",
"  [49.36, 50.40, ['e1']],              // \"fiel no pouco\"",
"  [53.00, 53.44, ['a1']],              // \"o último\"",
"  [59.16, 59.60, ['dono']],            // \"o senhor\"",
"  [60.92, 62.80, ['a1']],              // \"servo mau e preguiçoso\"",
"  [65.68, 65.76, ['dono']],            // \"ele (manda)\"",
"];"]
o+=L(970,1598)
o+=P('keys.js')
o+=["// [172] instantes de AÇÃO (o olhar para a porta, a palma para os servos, o chamado, a mão na pilha, os pousos das moedas nos inserts, o passo, o punhado estendido, o",
"//   medo, a terra, a volta, a palma na mesa, o sorriso e as palmas abertas, a palma longe, a entrada do de um, a palma estendida, o \"basta\", a palma no banco, o tirar)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [2.6, 7.0, 8.29, 8.8, 9.42, 12.3, 13.3, 14.55, 15.6, 17.5, 18.6, 18.9, 19.7, 20.62, 20.7, 22.7, 23.47, 23.85, 26.0, 27.55, 27.85, 28.6, 30.95, 31.2, 32.95, 34.9, 35.65, 36.65, 39.3, 41.65, 43.64, 45.15, 46.25, 47.5, 50.75, 53.55, 57.95, 59.7, 64.25, 65.68, 66.0, 66.08, 67.07, 67.82, 68.13, 69.67, 71.9];",
"const CORTES = [0, 4.0, 11.85, 15.45, 17.7, 18.62, 19.45, 20.45, 21.9, 23.25, 24.75, 26.45, 28.85, 31.85, 34.05, 38.25, 43.0, 47.1, 52.2, 54.2, 56.75, 58.95, 60.75, 64.95, 65.85, 68.95, 72.0];"]
o+=L(1604,1740)
o+=P('p_pos.js'); o+=P('p_pos128.js'); o+=P('p_pos133.js'); o+=P('p_pos137.js'); o+=P('p_pos144.js'); o+=P('p_pos172.js'); o+=P('p_insert172.js'); o+=L(1822,1851); o+=P('p_reset.js'); o+=P('p_reset137.js'); o+=P('p_reset144.js'); o+=P('p_reset172.js'); o+=L(1858,1869)
o+=P('p_render_ajudantes.js'); o+=P('p_render172.js'); o+=L(2215,2333); o+=['  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria137(res, vis); auditoria172(res, vis);']; o+=L(2335,2410)
o+=P('p_audit.js'); o+=P('p_audit128.js'); o+=P('p_audit133.js'); o+=P('p_audit137.js'); o+=P('p_audit172.js'); o+=['']; o+=P('p_teste172.js'); o+=L(2571,len(src))
s='\n'.join(o)
def rep(a,b,n=1):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,n)
rep("const W = 1080, H = 1920, DUR = 71.92;   // áudio (71,12) + respiro de 0,8 s do render.sh","const W = 1080, H = 1920, DUR = 76.88;   // [172] áudio (76,08) + respiro de 0,8 s do render.sh")
# [rev 1 · regra 187] P2: objeto ATRÁS da câmera (ou antes do plano near) não está em primeiro plano (a caixa projetada dele é lixo)
rep("const cb = caixaTela([o.m]); if (!cb) continue; const dO = prof(o.m.position);", "const cb = caixaTela([o.m]); if (!cb || cb.atras) continue; const dO = prof(o.m.position); if (dO < cam.near) continue;")
rep("semOrelhas: !!p.semOrelhas, decreto","semOrelhas: !!p.semOrelhas, solas: !!p.solas, decreto")
rep("function snapJC() { const out = { cena: _cena, foco: [..._foco], ks: {} };", "function snapJC() { const dc = cam.getWorldDirection(new THREE.Vector3()), out = { cena: _cena, foco: [..._foco], ks: {}, cy: Math.atan2(dc.x, -dc.z) * 180 / Math.PI };   // [128, de 120/122 · regra 78] o ÂNGULO da câmera (graus) entra no corte")
_jc = "    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);"
rep(_jc, _jc + "\n    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, Δ ${Math.abs(((Bs.cy - A.cy + 540) % 360) - 180).toFixed(0)}° < 15°, tamanho ${(dAlt * 100).toFixed(0)}%, deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`);   // [128, de 120/122]")
_ex = "    if (FAMILIA(a.e) !== FAMILIA(b.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regra 81)`);"
rep(_ex, _ex + "\n    else if (FECHA.includes(a.e) !== FECHA.includes(b.e)) err.push(`OLHOS de ${k} ${FECHA.includes(a.e) ? 'fechados → abertos' : 'abertos → fechados'} no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regras 81/188, a mesma família não basta: o olho DESENHADO muda)`);   // [128 rev 2]")
rep("anda: p.walk !== undefined && !p.sacode,", "anda: p.walk !== undefined && !p.sacode, walk: p.walk,")   # [128] a FASE do passo desenhada fica no _pose (N1 lê a fase DESENHADA, não a recalculada)
# [106] BRAÇOS EM X: o X também pelos braços (ombro → cotovelo)
a="    if (cruza(bl.cot, bl.mao, br.cot, br.mao)) res.caixas.push(`${k}: ANTEBRAÇOS EM X`);\n"
rep(a, a+"    // [106 revisão 2 · regra 77] o X também se faz pelos BRAÇOS (ombro → cotovelo): os cotovelos no MEIO do peito e os antebraços voltando para FORA\n    else if (cruza(bl.sh, bl.cot, br.sh, br.cot) || (bl.cot[0] - bl.sh[0] >= 45 && bl.mao[0] < bl.cot[0] - 20 && br.sh[0] - br.cot[0] >= 45 && br.mao[0] > br.cot[0] + 20)) res.caixas.push(`${k}: BRAÇOS EM X (os cotovelos no meio do peito)`);\n")
# [rev 2] a poça só pousa DEPOIS que a coluna desce até o chão (C.chega === false só durante a descida do plano 18; fora dele C.chega fica undefined e a regra vale inteira)
rep("    if (C.poca && !C.poca.visible) res.caixas.push('COLUNA de luz sem a poça no chão'); }", "    if (C.poca && !C.poca.visible && C.chega !== false) res.caixas.push('COLUNA de luz sem a poça no chão'); }")
rep("if (!C.poca.visible || q[2] >= 1 ||", "if ((!C.poca.visible && C.chega !== false) || q[2] >= 1 ||")
# [rev 2 · regras 109/174] a porta escura do quarto de Paulo mais para a esquerda: a aresta dela longe da cabeça dele em todos os planos do quarto
rep("new THREE.MeshBasicMaterial({ color: '#3a2418' })), KX - 1.2, 1.1, -2.43, 0);", "new THREE.MeshBasicMaterial({ color: '#3a2418' })), KX - 2.7, 1.1, -2.43, 0);")
# [118] SÓ nos planos do feixe (FEIXE_CENAS: 15 e 18) — [108 rev 7] SÓ no plano 18 e SÓ peças ALONGADAS (altura/largura ≥ 1,6)
# [rev 6 · regras 13/28] o FEIXE que desce (peças 'p' alongadas marcadas userData.feixe, ATRÁS do cartão) é a "coluna de luz vinda de fora do quadro, atrás do personagem" da regra 28:
#   ele não entra na checagem de "luz sobre a cabeça" SÓ quando a peça está MAIS LONGE da câmera que o cartão de cada um do _foco (atrás do desenho: regra 13 cumprida); o disco (razão < 1,6) continua conferido para todas
rep("    if (!m.visible || m.material.opacity < 0.05) continue;\n    const [gx, gy, gz]", "    if (!m.visible || m.material.opacity < 0.05) continue;\n    const _fw = cam.getWorldDirection(new THREE.Vector3()), _pr = Pp => Pp.clone().sub(cam.position).dot(_fw), _fx = m.userData.feixe && FEIXE_CENAS.some(c => _cena.startsWith(c)) && m.scale.y / m.scale.x >= 1.6 && _foco.every(k => !cards[k].m.visible || _pr(m.position) > _pr(cards[k].m.position) + 0.01);\n    const [gx, gy, gz]")
rep("      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }", "      if (!_fx && ((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }")
# [118 · revisão 1 · regra 109] a porta escura da rua de Roma (PORTA_J) 1 m mais para a DIREITA: em 04/10/14/17/22 ela subia acima do turbante do moço com vão de só 2,2–2,8%
#   (a auditoria mede a cabeça sem a aba do turbante); afastada, ela sai do quadro ou fica longe da cabeça dele
rep("const PORTA_J = [AX + 2.1, -0.88];", "const PORTA_J = [AX + 3.1, -0.88];   // [118 rev 1] 1 m mais à direita (regra 109: longe do turbante do moço)")
# [118] a poça "depois de chegar" no tempo de CADA feixe (era 36,2 fixo, o tempo do plano 18 da 108)
rep("if (F.kd >= 0.999 && !POCA_H.visible && _t > 36.2)", "if (F.kd >= 0.999 && !POCA_H.visible && _t > (F.tPoca ?? 36.2))")
_ret = "  return err; }\n\n// ═════════ [099] AUDIT"
rep(_ret, "  err.push(...olhoCorte(A, Bs));   // [129 revisão 2 → 133] o olho DESENHADO (pálpebra e sobrancelha) é o mesmo dos dois lados do corte\n" + _ret)
rep("perplexo: 'duvida', confuso: 'duvida',", "perplexo: 'duvida', falaPerplexo: 'duvida', confuso: 'duvida',")   # [133 rev 1] a fala perplexa do ancião é DÚVIDA (D1)
rep("const topoCartao = k => poseCartao(k, 300, 150);", "const TOPO_V144 = { dono: 129, a1: 129, a2: 129, b1: 129, b2: 129, e1: 129, e2: 129, e3: 129, adm: 59, c1: 59, a3: 94, c2: 94 };   // [144 · regras 109/139] o topo DESENHADO: a cabeça (275 − 140 − traço 6), o turbante (64 − traço) e o véu (100 − traço): as checagens de aresta/borda/topo medem no desenho\nconst topoCartao = k => poseCartao(k, 300, TOPO_V144[k] ?? 150);")
rep("  err.push(...olhoCorte(A, Bs));   // [129 revisão 2 → 133]", "  err.push(...trocaLugar172(A, Bs));   // [172 · TL, de 157 rev 1] troca de lugar no corte com a câmera igual\n  err.push(...olhoCorte(A, Bs));   // [129 revisão 2 → 133]")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [118, de 110/115] só para depurar com ?teste=… (o render normal não tem)"
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
