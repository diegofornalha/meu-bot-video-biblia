# [152] monta historias/152-tobias-rafael/main.js: a MESMA montagem da 148-mateus21-dois-filhos APROVADA (partes copiadas de 148/partes, pasta de origem intacta) + as partes [152]
#   (p_head152, p_elenco152, p_lugares152 (o rio, o deserto, o cachorro, o peixe, o jarro e o braseiro), p_pos152, p_reset152, p_render152 no lugar de p_render148, p_audit152 no
#   lugar da auditoria148 (as regras do 2º filho/vinha não têm cena aqui), p_teste152 no lugar de p_teste148; os tempos CONFERIDOS de 149_jovem-tobias-anjo-rafael). Abaixo, o texto da 148:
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
o+=P('p_head152.js'); o+=L(23,443)
o+=P('p_lugares.js'); o+=P('p_elenco139.js'); o+=P('p_lugares139.js'); o+=P('p_elenco148.js'); o+=P('p_lugares148.js'); o+=P('p_elenco152.js'); o+=P('p_lugares152.js')
o+=L(694,956)
o+=["// [152 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_152.json)",
"const CITA = [",
"  [0.08, 0.56, ['tobias']],                // \"o tobias\"",
"  [2.08, 3.11, ['tobit']],                 // \"o pai dele, o tobit\"",
"  [9.15, 9.52, ['tobit']],                 // \"o tobit (chama)\"",
"  [9.85, 10.17, ['tobias']],               // \"o filho\"",
"  [14.22, 14.72, ['tobias']],              // \"o tobias\"",
"  [19.57, 19.90, ['rafael']],              // \"um jovem\"",
"  [25.67, 26.00, ['rafael']],              // \"o rafael\"",
"  [26.79, 26.89, ['rafael']],              // \"ele (vai junto)\"",
"  [32.34, 32.76, ['tobias']],              // \"(pegar) o tobias\"",
"  [33.04, 33.48, ['rafael']],              // \"o rafael\"",
"  [36.21, 36.34, ['rafael']],              // \"ele (orienta)\"",
"  [42.90, 43.22, ['rafael']],              // \"o rafael\"",
"  [44.87, 45.20, ['raguel']],              // \"do raguel\" (20b)",
"  [45.68, 45.82, ['sara']],                // \"a sara\" (20b)",
"  [46.88, 47.28, ['tobias']],              // \"o tobias\"",
"  [51.52, 51.96, ['rafael']],              // \"o rafael\"",
"  [56.54, 56.92, ['raguel']],              // \"o raguel\"",
"  [59.77, 60.24, ['tobias']],              // \"o tobias\"",
"  [62.27, 62.69, ['rafael']],              // \"o rafael\"",
"  [65.15, 66.19, ['tobias', 'sara']],      // \"tobias e sara\"",
"  [69.50, 69.85, ['rafael']],              // \"o rafael\"",
"  [71.78, 71.99, ['sara', 'tobias', 'rafael']], // \"eles\"",
"  [72.65, 72.98, ['tobias']],              // \"o tobias\"",
"  [74.24, 74.44, ['tobit']],               // \"do pai\"",
"  [74.57, 74.91, ['tobit']],               // \"o tobit\"",
"  [76.52, 77.02, ['rafael']],              // \"o rafael\"",
"  [78.01, 78.51, ['rafael']],              // \"(eu sou) rafael\" (o anjo em forma humana: o mesmo moço)",
"];"]
o+=L(970,1598)
o+=P('keys.js')
o+=["// [152] instantes de AÇÃO (o passarinho, a pupila cinza, a mão que chama, o passo, a palma que aponta, o perplexo, a palma da pergunta, Rafael entra, o peito, o apontar, a luz,",
"//   a caminhada, o pulo do peixe, o recuo, a palma, o agarrar, o puxar, o frasco, o virar, a trava, o medo, a palma serena, a fumaça, a chegada, o reconhecer, os braços, o hesitar, o aceno,",
"//   a trouxinha, a fuga, o jarro, a tampa, as mãos postas, a festa, a corrida, a volta, o frasco nos olhos, a pupila que escurece, a luz, a troca, a coluna, o sumir, a mão no peito)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [4.6, 5.9, 6.2, 9.5, 9.6, 10.75, 14.75, 16.1, 17.3, 18.55, 18.95, 21.15, 23.25, 24.7, 26.75, 31.0, 31.75, 31.95, 33.3, 34.2, 34.7, 37.0, 43.0, 44.0, 46.65, 47.2, 47.75, 52.2, 53.95, 54.35, 55.75, 56.95, 57.6, 58.28, 58.97, 60.0, 60.55, 61.3, 62.9, 63.2, 64.7, 68.45, 69.5, 71.72, 72.95, 74.85, 75.5, 76.3, 77.05, 79.2, 80.45, 83.0];",
"const CORTES = [0, 1.65, 4.45, 7.15, 8.95, 10.20, 13.90, 15.80, 18.40, 20.62, 24.35, 26.70, 29.75, 30.62, 32.90, 34.15, 35.95, 37.00, 41.80, 43.72, 44.85, 46.62, 47.60, 51.28, 53.85, 55.70, 56.85, 58.20, 59.65, 61.20, 62.20, 64.40, 68.30, 69.40, 71.70, 72.55, 74.50, 76.20, 77.75, 80.25, 81.55];"]
o+=L(1604,1740)
o+=P('p_pos.js'); o+=P('p_pos128.js'); o+=P('p_pos133.js'); o+=P('p_pos137.js'); o+=P('p_pos139.js'); o+=P('p_pos148.js'); o+=P('p_pos152.js'); o+=L(1822,1851); o+=P('p_reset.js'); o+=P('p_reset137.js'); o+=P('p_reset139.js'); o+=P('p_reset148.js'); o+=P('p_reset152.js'); o+=L(1858,1869)
o+=P('p_render_ajudantes.js'); o+=P('p_render152.js'); o+=L(2215,2333); o+=['  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria137(res, vis); auditoria139(res, vis); auditoria152(res, vis);']; o+=L(2335,2410)
o+=P('p_audit.js'); o+=P('p_audit128.js'); o+=P('p_audit133.js'); o+=P('p_audit137.js'); o+=P('p_audit139.js'); o+=P('p_audit148.js'); o+=P('p_audit152.js'); o+=['']; o+=P('p_teste152.js'); o+=L(2571,len(src))
s='\n'.join(o)
def rep(a,b,n=1):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,n)
# [148 rev 2] o feixe (peças 'p' alongadas ATRÁS de todo o _foco) vale no plano 17 (a coluna do Reino); o '06 ' era o plano do feixe de 128 (aqui o 06 é o pai, sem feixe)
rep("const FEIXE_CENAS = ['06 '];", "const FEIXE_CENAS = [];   // [152] nenhum plano com o feixe de peças alongadas (a coluna do 38 é o CIL_H de colunaSobre)")
rep("const W = 1080, H = 1920, DUR = 71.92;   // áudio (71,12) + respiro de 0,8 s do render.sh","const W = 1080, H = 1920, DUR = 87.14;   // [152] áudio (86,34) + respiro de 0,8 s do render.sh")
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
rep("const topoCartao = k => poseCartao(k, 300, 150);", "const TOPO_V139 = { rei: 47, colega: 59, guarda: 66, sac: 59 };   // [139] o topo DESENHADO da coroa (v 52 − traço), do turbante (64) e do penacho do capacete (86 − 16): as checagens de aresta/borda medem no desenho\nconst topoCartao = k => poseCartao(k, 300, TOPO_V139[k] ?? 150);")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [118, de 110/115] só para depurar com ?teste=… (o render normal não tem)"
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
