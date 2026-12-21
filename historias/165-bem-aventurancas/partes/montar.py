# [165] monta historias/165-bem-aventurancas/main.js: a MESMA montagem da 159-daniel-banquete APROVADA (v156; partes copiadas de 159/partes, pasta de origem intacta) + as partes [165]
#   (p_head165, p_elenco165, p_lugares165 (o MONTE e a balança), p_pos165, p_reset165, p_render165 no lugar de p_render159, p_audit165, p_teste165 no lugar de p_teste159; os tempos
#   CONFERIDOS de 162_mt-5-1-12a). As partes de 159 (elenco, planície, tesouro, posições, reset, p_audit159 com OB/TP) ficam: a AUDIT de 159 vale aqui. Abaixo, o texto da 159:
# [159] monta historias/159-daniel-banquete/main.js: a MESMA montagem da 150-bom-ladrao APROVADA (v151; partes copiadas de 150/partes, pasta de origem intacta) + as partes [159]
#   (p_head159, p_elenco159, p_lugares159, p_pos159, p_reset159, p_render159 no lugar de p_render150, p_audit159, p_teste159 no lugar de p_teste150; os tempos CONFERIDOS de 152_daniel-banquete-rei).
#   As partes de 150 (elenco, morro, jardim, posições, reset, p_audit150) ficam: a AUDIT de 150 (PL/VC/OL/TU/PZ/AC/MD/SF/ZB) vale aqui. Abaixo, o texto da 150:
# [150] monta historias/150-bom-ladrao/main.js: a MESMA montagem da 148-mateus21-dois-filhos APROVADA (partes copiadas de 148/partes, pasta de origem intacta) + as partes [150]
#   (p_head150, p_elenco150, p_lugares150 (o MORRO e o JARDIM), p_pos150, p_reset150, p_render150 no lugar de p_render148, p_audit150, p_teste150 no lugar de p_teste148;
#   os tempos CONFERIDOS de 147_bom-ladrao-na-cruz). As partes de 148 (elenco, vinha, posições, reset, p_audit148) ficam: a AUDIT de 148 (CZ/P6/GR/LZ…) vale aqui.
#   Abaixo, o texto da 148:
# [148] monta historias/148-mateus21-dois-filhos/main.js: a MESMA montagem da 139-mateus18-servo APROVADA (partes copiadas de 139/partes, pasta de origem intacta) + as partes [148]
#   (p_head148, p_elenco148, p_lugares148 (o cenário da VINHA copiado de 144: só o desenho), p_pos148, p_reset148, p_render148 no lugar de p_render139, p_audit148, p_teste148 no
#   lugar de p_teste139; os tempos CONFERIDOS de 145_mateus-21-28-32). As partes de 139 (p_lugares139, p_pos139, p_reset139, p_audit139) ficam: a AUDIT de 139 (NG/OI/E9/J9) vale aqui.
#   Abaixo, o texto da 139:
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
o+=P('p_head165.js'); o+=L(23,443)
o+=P('p_lugares.js'); o+=P('p_elenco139.js'); o+=P('p_lugares139.js'); o+=P('p_elenco148.js'); o+=P('p_lugares148.js'); o+=P('p_elenco150.js'); o+=P('p_lugares150.js'); o+=P('p_elenco159.js'); o+=P('p_lugares159.js'); o+=P('p_elenco165.js'); o+=P('p_lugares165.js')
o+=L(694,956)
o+=["// [165 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_165.json)",
"const CITA = [",
"  [0.08, 0.48, ['jesus']],                 // \"jesus\"",
"  [6.72, 7.04, ['jesus']],                 // \"ele vê\"",
"  [10.60, 11.04, ['pedro', 'joao']],       // \"os discípulos\"",
"  [13.52, 13.60, ['jesus']],               // \"ele começa\"",
"  [16.96, 17.60, ['povo1']],               // \"quem é pobre\"",
"  [18.84, 19.57, ['vizinha']],             // \"quem chora\"",
"  [19.76, 20.92, ['vizinho']],             // \"quem é manso\"",
"  [20.96, 21.68, ['homem']],               // \"quem tem fome\"",
"  [23.92, 24.76, ['vizinha']],             // \"(vai ser) consolado\"",
"  [25.08, 25.72, ['vizinho']],             // \"(vai) herdar\"",
"  [26.12, 26.80, ['homem']],               // \"(vai ser) saciado\"",
"  [27.36, 27.68, ['jesus']],               // \"ele olha\"",
"  [29.33, 30.32, ['fiel']],                  // \"misericordioso\"",
"  [32.00, 32.96, ['moco']],                // \"puro de coração\"",
"  [34.32, 35.20, ['f2']],                  // \"quem faz paz\"",
"  [39.36, 39.44, ['jesus']],               // \"ele (não passa)\"",
"  [43.36, 43.76, ['joao']],                // \"vocês\"",
"  [46.32, 46.64, ['joao']],                // \"vocês\"",
"  [50.64, 50.82, ['jesus']],               // \"ele:\"",
"  [59.96, 60.80, ['jesus']],               // \"ele tá falando\"",
"  [62.48, 62.96, ['moco']],                // \"(de) coração\" (a mão no peito dele)",
"];"]
o+=L(970,1598)
o+=P('keys.js')
o+=["// [165] instantes de AÇÃO (viradas, palmas, passos, pousos, a coluna que desce, a luz que cresce, a balança que se acerta) — o filtro de piscada vale também neles (regra 158)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [3.05, 6.55, 7.1, 7.5, 8.85, 8.96, 9.42, 10.62, 12.2, 13.55, 15.25, 15.9, 17.2, 17.65, 19.95, 20.4, 21.5, 23.32, 24.0, 24.4, 24.9, 25.3, 26.0, 26.6, 26.7, 27.55, 28.25, 29.3, 29.95, 30.4, 31.3, 32.3, 32.75, 33.0, 33.6, 33.95, 34.5, 35.1, 35.6, 36.0, 36.8, 39.48, 41.9, 42.35, 42.95, 44.65, 44.95, 46.9, 47.5, 47.75, 50.75, 52.35, 53.3, 53.9, 54.25, 57.4, 58.45, 60.88, 62.3, 62.75];",
"const CORTES = [0, 2.92, 6.30, 7.40, 8.94, 10.30, 12.62, 15.10, 16.30, 18.70, 19.70, 20.94, 23.30, 24.78, 25.74, 27.30, 29.20, 30.45, 31.80, 34.25, 37.20, 41.40, 42.88, 44.86, 46.20, 48.60, 50.55, 51.90, 53.04, 55.30, 59.90, 62.20];"]
o+=L(1604,1740)
o+=P('p_pos.js'); o+=P('p_pos128.js'); o+=P('p_pos133.js'); o+=P('p_pos137.js'); o+=P('p_pos139.js'); o+=P('p_pos148.js'); o+=P('p_pos150.js'); o+=P('p_pos159.js'); o+=P('p_pos165.js'); o+=L(1822,1851); o+=P('p_reset.js'); o+=P('p_reset137.js'); o+=P('p_reset139.js'); o+=P('p_reset148.js'); o+=P('p_reset150.js'); o+=P('p_reset159.js'); o+=P('p_reset165.js'); o+=L(1858,1869)
o+=P('p_render_ajudantes.js'); o+=P('p_render165.js'); o+=L(2215,2333); o+=['  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria137(res, vis); auditoria139(res, vis); auditoria148(res, vis); auditoria150(res, vis); auditoria159(res, vis); auditoria165(res, vis);']; o+=L(2335,2410)
o+=P('p_audit.js'); o+=P('p_audit128.js'); o+=P('p_audit133.js'); o+=P('p_audit137.js'); o+=P('p_audit139.js'); o+=P('p_audit148.js'); o+=P('p_audit150.js'); o+=P('p_audit159.js'); o+=P('p_audit165.js'); o+=['']; o+=P('p_teste165.js'); o+=L(2571,len(src))
s='\n'.join(o)
def rep(a,b,n=1):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,n)
# [148 rev 2] o feixe (peças 'p' alongadas ATRÁS de todo o _foco) vale no plano 17 (a coluna do Reino); o '06 ' era o plano do feixe de 128 (aqui o 06 é o pai, sem feixe)
rep("const FEIXE_CENAS = ['06 '];", "const FEIXE_CENAS = ['18 ', '28 '];   // [165] a coluna de Deus atrás do moço (18) e dos discípulos (28)")
rep("const W = 1080, H = 1920, DUR = 71.92;   // áudio (71,12) + respiro de 0,8 s do render.sh","const W = 1080, H = 1920, DUR = 64.48;   // [165] áudio (63,68) + respiro de 0,8 s do render.sh")
# [rev 1 · regra 187] P2: objeto ATRÁS da câmera (ou antes do plano near) não está em primeiro plano (a caixa projetada dele é lixo)
rep("const cb = caixaTela([o.m]); if (!cb) continue; const dO = prof(o.m.position);", "const cb = caixaTela([o.m]); if (!cb || cb.atras) continue; const dO = prof(o.m.position); if (dO < cam.near) continue;")
rep("semOrelhas: !!p.semOrelhas, decreto","semOrelhas: !!p.semOrelhas, solas: !!p.solas, decreto")
# [150 rev 1] a ZOMBARIA que fala (falaFalso: os olhos do sorrisoFalso, toon2) entra na família 'trama', no olho desenhado do corte e nas listas que já proíbem o sorrisoFalso; o dedoE no _pose (ZB)
rep("sorrisoFalso: 'trama', disfarca: 'trama' })[e]", "sorrisoFalso: 'trama', falaFalso: 'trama', disfarca: 'trama' })[e]")
rep("const OLHO_REDIR = { falaSerio: 'serenoN',", "const OLHO_REDIR = { falaFalso: 'sorrisoFalso', falaSerio: 'serenoN',")
rep("'sorrisoFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];", "'sorrisoFalso', 'falaFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];")
rep("|ternura|sorrisoFalso)/;", "|ternura|sorrisoFalso|falaFalso)/;")
rep("solas: !!p.solas, decreto", "solas: !!p.solas, dedoE: !!p.dedoE, decreto")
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
rep("const topoCartao = k => poseCartao(k, 300, 150);", "const TOPO_V139 = { rei: 47, colega: 59, guarda: 66, sac: 59 };   // [139] o topo DESENHADO da coroa (v 52 − traço), do turbante (64) e do penacho do capacete (86 − 16): as checagens de aresta/borda medem no desenho\nconst topoCartao = k => poseCartao(k, 300, TOPO_V139[k] ?? 150);")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [118, de 110/115] só para depurar com ?teste=… (o render normal não tem)"
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
