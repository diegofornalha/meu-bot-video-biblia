# [156] monta historias/156-1tessalonicenses1/main.js: a MESMA montagem da 154-paulo-timoteo APROVADA (v155; partes copiadas de 154/partes, a pasta de origem intacta) + as partes [156]
#   (p_head156, p_elenco156 = o elenco de 154, p_pos156 no lugar da p_pos154 (sem a cela: os ídolos, a pedra, o rolo, o feixe para dois), p_render156 no lugar do p_render154,
#   p_audit156 no lugar da p_audit154 (as regras de 154 que valem aqui foram refeitas para os planos da 156: P1, T1, L1, L1b, H1; + I1, I2, R1), casos em p_teste156.js no lugar
#   do p_teste154; os tempos CONFERIDOS de 155_primeira-carta-de-sao-paulo-aos-tessalonicenses-1-5c-10 em partes/tempos_156.json).   python3 partes/montar.py
# (o resto é a montagem de 154:)
# [154] monta historias/154-paulo-timoteo/main.js: a MESMA montagem da 147-filipenses2-humildade APROVADA (partes copiadas de 147/partes, a pasta de origem intacta) + as partes [154]
#   (p_head154, p_elenco154 = o elenco de 143 + ONESÍFORO, p_pos154 somada às de 147, p_render154 no lugar do p_render147, p_audit154 somada à p_audit147, casos em p_teste154.js
#   no lugar do p_teste147, os tempos CONFERIDOS de 151_paulo-e-timoteo).   python3 partes/montar.py
# (o resto é a montagem de 147:)
# [147] monta historias/147-filipenses2-humildade/main.js: a MESMA montagem da 143-filipenses1-viver APROVADA (partes copiadas de 143/partes, a pasta de origem intacta) + as partes [147]
#   (p_head147, p_pos147 somada à p_pos143, p_render147 no lugar do p_render143, p_audit147 somada à p_audit143, casos em p_teste147.js no lugar do p_teste143,
#   os tempos CONFERIDOS de 144_carta-de-sao-paulo-aos-filipenses-2-1-11). O elenco é o de 143 (p_elenco143, sem mudança).   python3 partes/montar.py
# (o resto é a montagem de 143:)
# [143] monta historias/143-filipenses1-viver/main.js: a montagem da 138-romanos14-senhor APROVADA (partes copiadas de lá; a pasta de origem intacta) + as partes [143]
#   (p_head143, p_elenco143, p_pos143 no lugar do p_pos138, p_render143 no lugar do p_render138, p_audit143 somada à p_audit138, casos em p_teste143.js no lugar do p_teste138,
#   os tempos CONFERIDOS de 140_carta-de-sao-paulo-aos-filipenses-1-20c-24-27a)
#   python3 partes/montar.py   (rodar de qualquer lugar)
# (o resto é a montagem de 138:)
# [138] monta historias/138-romanos14-senhor/main.js: a montagem da 133-romanos13-amor APROVADA (partes copiadas de lá; a pasta de origem intacta) + as partes [138]
#   (p_head138, p_elenco138, p_pos138, p_render138 no lugar do p_render133, p_audit138, casos em p_teste138.js, os tempos CONFERIDOS de 135_carta-de-sao-paulo-aos-romanos-14-7-9)
# (o resto é a montagem de 133:)
# [133] monta historias/133-romanos13-amor/main.js: a montagem da 128-romanos12 APROVADA (partes copiadas; a pasta de origem intacta) + as partes [133]
#   (p_head133, p_pos133, p_render133, p_audit133, casos novos em p_teste.js, os tempos CONFERIDOS de 130_carta-de-sao-paulo-aos-romanos-13-8-10) sobre o main.js da 104 (partes/base104.js)
#   + de 129 (aprovada): o OLHO DESENHADO no corte (olhoCorte, no jumpCut)
#   python3 partes/montar.py   (rodar de qualquer lugar)
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'
src=open(D+'base104.js').read().split('\n')
L=lambda a,b: src[a-1:b]
P=lambda n: open(D+n).read().rstrip('\n').split('\n')
chk=[(23,''),(443,'PEDRA14.visible = false;'),(444,'// ═════════ [104] LUGARES'),(671,'// ——— [104] ELENCO'),(694,''),(957,'const CITA'),(969,'];'),(1599,'// palavras-chave'),(1601,'// instantes de AÇÃO'),(1604,'const inicioPlano'),(1741,'// ═════════ [104] posições'),(1822,''),(1823,'function render'),(1852,'  // [104] os adereços'),(1858,'  let L;'),(1870,'  const FALA_L'),(2214,'  }'),(2215,'  if (MOLDURA.visible)'),(2334,'  auditoria099(res, vis); auditoria104'),(2358,'// ═════════ [099] AUDIT'),(2411,'// ═════════ [104] AUDIT'),(2493,'// casos que'),(2570,'}'),(2571,'// câmera parada')]
for n,s in chk: assert src[n-1].startswith(s), (n, src[n-1][:60])
o=[]
o+=P('p_head156.js'); o+=L(23,443)
o+=P('p_lugares.js'); o+=P('p_elenco156.js')
o+=L(694,956)
o+=["// [156 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_156.json); 'deus' (S06/S21/S26) fica só como LUZ (nunca figura);",
"//   'pros tessalonicenses' (S01, os destinatários da carta, longe) não é citado em cena, como o 'pra timóteo' de 154",
"const CITA = [",
"  [0.02, 0.33, ['paulo']],     // \"paulo\"",
"  [5.49, 5.67, ['paulo']],     // \"ele chega\"",
"  [7.09, 7.48, ['fiel', 'moco', 'lidia']],   // \"a galera\"",
"  [10.40, 10.73, ['paulo']],   // \"ele fala\"",
"  [24.00, 24.32, ['povo2']],   // \"eles recebem\"",
"  [30.75, 31.14, ['paulo']],   // \"paulo:\"",
"  [35.57, 35.88, ['paulo']],   // \"ele solta\"",
"  [36.56, 36.88, ['fiel']],    // \"eles viram referência\"",
"  [45.48, 45.83, ['paulo']],   // \"paulo fica\"",
"  [48.88, 49.20, ['onesi', 'sozinho']],   // \"o povo de outras regiões\"",
"  [56.82, 57.12, ['pobre', 'povo1']],     // \"eles largam\"",
"  [61.20, 61.45, ['paulo']],   // \"ele fecha\"",
"  [63.01, 63.33, ['fiel', 'moco', 'lidia']],   // \"eles tão esperando\"",
"  [65.03, 65.33, ['jesus']],   // \"o filho\"",
"  [65.93, 66.22, ['jesus']],   // \"jesus\"",
"  [68.83, 69.05, ['jesus']],   // \"ele quem livra\"",
"];"]
o+=L(970,1598)
o+=P('keys.js')
o+=["// [156] instantes de AÇÃO (a pena ao tinteiro, o rosto que se ergue, o sorriso, a parada, a preocupação, o olhar em volta, os \"não\", a palma, a luz, a mão no peito, o sorriso,",
"//   o aceno, a palma, o pão, o sorriso, o rolo, a preocupação, o sorriso, o aceno, o ombro, as palmas, o rosto erguido, o aceno, a palma, os acenos, o rolo, os acenos, o \"não\",",
"//   a palma, a parada, a fala, a parada, o ombro, a palma, o aceno, os ídolos, o pouso, o virar, a luz, as palmas, o sorriso, o rosto erguido, o sorriso, o rosto baixo, a luz, o rosto",
"//   erguido, o sorriso, o ombro, o sorriso, a travessia, o ombro, o aceno)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [3.4, 3.8, 4.45, 6.32, 8.55, 9.5, 11.56, 12.12, 13.55, 14.6, 16.1, 16.9, 17.85, 18.3, 20.3, 20.6, 21.6, 24.4, 24.7, 26.15, 28.7, 29.1, 29.5, 31.7, 32.3, 33.75, 34.75, 35.8, 38.45, 39.2, 40.35, 43.0, 43.35, 44.3, 47.4, 48.0, 50.62, 51.0, 53.05, 54.35, 55.7, 56.1, 57.3, 57.5, 58.75, 59.22, 59.75, 60.15, 63.75, 64.0, 66.2, 67.2, 67.75, 69.5, 69.6, 72.6, 77.2, 79.2];",
"const CORTES = [0, 3.10, 5.10, 6.80, 10.20, 12.65, 15.70, 17.55, 19.75, 22.50, 25.70, 28.45, 30.60, 34.05, 36.50, 41.30, 45.40, 48.80, 51.80, 55.20, 56.80, 61.05, 62.40, 64.95, 66.40, 68.35, 70.85, 74.55, 77.95];"]
o+=L(1604,1740)
o+=P('p_pos.js'); o+=P('p_pos128.js'); o+=P('p_pos133.js'); o+=P('p_pos143.js'); o+=P('p_pos147.js'); o+=P('p_insert147.js'); o+=P('p_pos156.js'); o+=L(1822,1851); o+=P('p_reset.js'); o+=L(1858,1869)
o+=P('p_render_ajudantes.js'); o+=P('p_render156.js'); o+=L(2215,2333); o+=['  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria138(res, vis); auditoria143(res, vis); auditoria147(res, vis); auditoria156(res, vis);']; o+=L(2335,2410)
o+=P('p_audit.js'); o+=P('p_audit128.js'); o+=P('p_audit133.js'); o+=P('p_audit138.js'); o+=P('p_audit143.js'); o+=P('p_audit147.js'); o+=P('p_audit156.js'); o+=['']; o+=P('p_teste156.js'); o+=L(2571,len(src))
s='\n'.join(o)
def rep(a,b,n=1):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,n)
rep("const W = 1080, H = 1920, DUR = 71.92;   // áudio (71,12) + respiro de 0,8 s do render.sh","const W = 1080, H = 1920, DUR = 81.23;   // [156] áudio (80,43) + respiro de 0,8 s do render.sh")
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
rep("const PORTA_J = [AX + 2.1, -0.88];", "const PORTA_J = [AX + 5.2, -0.88];   // [118 rev 1 → 143] mais à direita (regra 109; e o vão escuro da porta fica FORA dos quadros de Filipos: lição \"vão escuro sem contexto\")")
# [118] a poça "depois de chegar" no tempo de CADA feixe (era 36,2 fixo, o tempo do plano 18 da 108)
rep("if (F.kd >= 0.999 && !POCA_H.visible && _t > 36.2)", "if (F.kd >= 0.999 && !POCA_H.visible && _t > (F.tPoca ?? 36.2))")
_ret = "  return err; }\n\n// ═════════ [099] AUDIT"
rep(_ret, "  err.push(...olhoCorte(A, Bs));   // [129 revisão 2 → 133] o olho DESENHADO (pálpebra e sobrancelha) é o mesmo dos dois lados do corte\n" + _ret)
rep("    if ((po.aj || 0) > 0.01) res.caixas.push(`${k} AJOELHADO fora de hora (na 118 ninguém ajoelha)`);", "    if ((po.aj || 0) >= 0.01) res.caixas.push(`${k} AJOELHADO fora de hora (na 147 nenhum CARTÃO ajoelha: os de joelhos — Jesus no lava-pés e Lídia e a vizinha em \"todo joelho\" — são os INSERTS desenhados de perfil, regras 127/196)`);   // [147 · r1] SEM exceção (o limite agora é ≥ 0,01: o caso no limite exato falha)")
rep("perplexo: 'duvida', confuso: 'duvida',", "perplexo: 'duvida', falaPerplexo: 'duvida', confuso: 'duvida',")   # [133 rev 1] a fala perplexa do ancião é DÚVIDA (D1)
rep("sozinho: 19, crianca: 23, jesus: 29 };", "sozinho: 19, crianca: 23, jesus: 29, lidia: 31, crianca2: 37, onesi: 41 };   // [143] + Lídia e a 2ª criança; [154] + Onesíforo")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [118, de 110/115] só para depurar com ?teste=… (o render normal não tem)"
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
