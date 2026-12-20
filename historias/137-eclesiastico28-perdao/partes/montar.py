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
o+=P('p_head137.js'); o+=L(23,443)
o+=P('p_lugares.js'); o+=P('p_elenco137.js')
o+=L(694,956)
o+=["// [137 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_137.json)",
"const CITA = [",
"  [0.06, 0.36, ['sabio']],      // \"o sábio\"",
"  [4.86, 5.10, ['sabio']],      // \"ele olha\"",
"  [12.38, 12.62, ['sabio']],    // \"ele cutuca\"",
"  [31.62, 31.83, ['sabio']],    // \"ele vira\"",
"  [39.11, 39.84, ['falador']],  // \"caluniador\"",
"  [41.35, 41.74, ['homem', 'vizinho']],   // \"amigos\"",
"  [56.66, 57.23, ['vizinho']],  // \"teu próximo\"",
"];"]
o+=L(970,1598)
o+=P('keys.js')
o+=["// [137] instantes de AÇÃO (a mão no vaso, o rosto vem, a palma, o rosto cai, a palma, o aceno, as mãos postas, o rosto ergue, o olhar desvia, o aceno do silêncio, o rosto",
"//   ergue no pôr do sol, a palma, o dedo, as batidinhas, a mão abaixa, o sábio vira, as palmas abertas, os dois se calam, a palma do 'não', o cochicho e o rosto que cai, os amigos",
"//   se afastam, a luz da porta apaga, o rosto baixa, a mão na tranca, a tranca chega, os acenos, a mão no ombro, o sorriso, as mãos postas e a luz)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [1.0, 1.6, 5.1, 6.06, 11.4, 12.6, 13.62, 15.2, 16.6, 17.37, 21.1, 23.5, 26.9, 29.5, 29.75, 30.2, 30.6, 31.0, 32.0, 32.8, 34.3, 35.1, 37.4, 39.0, 39.9, 40.9, 41.95, 42.4, 44.5, 47.2, 48.9, 49.8, 52.85, 55.8, 56.75, 57.75, 58.2];",
"const CORTES = [0, 4.6, 6.45, 9.2, 12.2, 14.15, 18.65, 22.0, 26.4, 29.1, 31.5, 33.5, 36.4, 38.45, 40.78, 41.85, 43.05, 46.0, 49.6, 53.4, 55.4, 57.45];"]
o+=L(1604,1740)
o+=P('p_pos.js'); o+=P('p_pos128.js'); o+=P('p_pos133.js'); o+=P('p_pos137.js'); o+=L(1822,1851); o+=P('p_reset.js'); o+=P('p_reset137.js'); o+=L(1858,1869)
o+=P('p_render_ajudantes.js'); o+=P('p_render137.js'); o+=L(2215,2333); o+=['  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria137(res, vis);']; o+=L(2335,2410)
o+=P('p_audit.js'); o+=P('p_audit128.js'); o+=P('p_audit133.js'); o+=P('p_audit137.js'); o+=['']; o+=P('p_teste137.js'); o+=L(2571,len(src))
s='\n'.join(o)
def rep(a,b,n=1):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,n)
rep("const W = 1080, H = 1920, DUR = 71.92;   // áudio (71,12) + respiro de 0,8 s do render.sh","const W = 1080, H = 1920, DUR = 60.88;   // [137] áudio (60,08) + respiro de 0,8 s do render.sh")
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
s += "\nif (TESTE) window.__ev = s => eval(s);   // [118, de 110/115] só para depurar com ?teste=… (o render normal não tem)"
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
