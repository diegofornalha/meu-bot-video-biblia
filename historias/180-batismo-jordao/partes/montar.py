# [180] monta historias/180-batismo-jordao/main.js: a MESMA montagem da 151-tentacao-deserto (APROVADA, v152; partes copiadas de 151-tentacao-deserto/partes, a pasta de
#   origem intacta) com as partes [180] por cima: p_head180, p_elenco180 (+ João, fariseus, saduceu), p_lugares180 (o Jordão), p_pos180, p_reset180, p_render180 (no lugar
#   de p_render151), p_audit180 (no lugar de p_audit151, com as medidas FX da coluna de luz) e p_teste180 (no lugar de p_teste151). Abaixo, o texto da 151:
# [151] monta historias/151-tentacao-deserto/main.js: a MESMA montagem da 145-natanael (APROVADA, v146; partes copiadas de 145-natanael/partes, a pasta de origem
#   intacta) com as partes [151] por cima: p_head151, p_lugares151 (deserto, templo, reinos no vale do penhasco), p_pos151, p_reset151, p_render151 (no lugar de
#   p_render145), p_audit151 e p_teste151 (no lugar de p_teste145); os tempos CONFERIDOS de 148_tentacao-jesus-deserto (partes/tempos_151.json). Abaixo, o texto da 145:
# [145] monta historias/145-natanael/main.js: a MESMA montagem da 139-mateus18-servo (APROVADA; partes copiadas de 139-mateus18-servo/partes, a pasta de origem intacta)
#   com as partes [145] no lugar das [139]: p_head145, p_elenco145 (o elenco da 139 + Natanael e Filipe), p_lugares145 (a FIGUEIRA na estrada; o salão do palácio de 139
#   saiu), p_pos145, p_reset145, p_render145, p_audit145, p_teste145 e os tempos CONFERIDOS de 142_conversao-natanael (partes/tempos_145.json). Abaixo, o texto da 139:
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
o+=P('p_head180.js'); o+=L(23,443)
o+=P('p_lugares.js'); o+=P('p_elenco180.js'); o+=P('p_lugares145.js'); o+=P('p_lugares151.js'); o+=P('p_lugares180.js')
o+=L(694,956)
o+=["// [180 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos do _timestamps.json (partes/tempos_180.json). As palavras de GRUPO (\"a galera\", \"todo mundo\")",
"//   entram pelo _grupo de cada plano (04, 21: n inteiros), não aqui",
"const CITA = [",
"  [0.08, 0.88, ['joao']],        // \"joão batista\"",
"  [8.08, 8.24, ['joao']],        // \"ele (começa a pregar)\"",
"  [21.68, 22.24, ['fa1', 'fa2']],   // \"fariseus\"",
"  [22.40, 22.96, ['sa1']],       // \"saduceus\"",
"  [24.32, 24.56, ['joao']],      // \"joão (já corta)\"",
"  [27.72, 28.08, ['fa1', 'fa2', 'sa1']],   // \"vocês\"",
"  [35.20, 35.28, ['joao']],      // \"ele (avisa)\"",
"  [39.12, 39.20, ['joao']],      // \"ele (só batiza)\"",
"  [48.40, 48.88, ['jesus']],     // \"jesus (chega)\"",
"  [51.60, 51.84, ['joao']],      // \"joão (fica resistindo)\"",
"  [54.72, 55.28, ['jesus']],     // \"(por) você\"",
"  [55.36, 55.60, ['jesus']],     // \"você (vem a mim)\"",
"  [56.80, 57.60, ['jesus']],     // \"jesus:\"",
"  [61.04, 61.28, ['joao']],      // \"joão (cede)\"",
"  [62.52, 62.80, ['jesus']],     // \"jesus (sai da água)\"",
"  [67.60, 68.00, ['jesus']],     // \"(sobre) ele\"",
"  [70.96, 72.08, ['jesus']],     // \"meu filho amado\"",
"];"]
o+=L(970,1598)
o+=P('keys.js')
o+=["// [180] instantes de AÇÃO (a palma de João, o olhar dos que comentam, o rosto que se ergue, a galera que chega, a mão no peito, o mergulho, os fariseus que chegam e recuam,",
"//   a palma para os figos, o não, a concha e a água, o braço que aponta, a cabeça que se curva, o brilho, a peneira, Jesus que chega, o olhar de João, a mão no peito e a palma,",
"//   a palma de Jesus, o sim de João, a mão no ombro, o mergulho de Jesus, as nuvens que abrem, a luz, a pomba que pousa no ar, os rostos que se erguem)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [5.2, 6.4, 6.9, 9.7, 11.1, 13.0, 16.25, 18.0, 19.2, 20.2, 20.75, 21.3, 22.85, 24.75, 26.5, 28.4, 31.5, 33.0, 39.2, 39.6, 41.0, 42.3, 44.5, 46.5, 48.9, 51.2, 52.5, 53.2, 54.7, 57.7, 61.4, 61.7, 62.1, 62.7, 64.7, 65.4, 67.0, 67.75, 68.5, 71.3];",
"const CORTES = [0, 4.48, 8.08, 12.60, 17.72, 21.18, 24.20, 26.32, 30.04, 35.20, 36.98, 38.91, 40.72, 43.16, 48.16, 51.48, 56.71, 60.92, 63.72, 66.16, 68.08, 73.70, 77.52];"]
o+=L(1604,1740)
o+=P('p_pos.js'); o+=P('p_pos128.js'); o+=P('p_pos133.js'); o+=P('p_pos137.js'); o+=P('p_pos145.js'); o+=P('p_pos151.js'); o+=P('p_pos180.js'); o+=L(1822,1851); o+=P('p_reset.js'); o+=P('p_reset137.js'); o+=P('p_reset145.js'); o+=P('p_reset151.js'); o+=P('p_reset180.js'); o+=L(1858,1869)
o+=P('p_render_ajudantes.js'); o+=P('p_render180.js'); o+=L(2215,2333); o+=['  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria137(res, vis); auditoria145(res, vis); auditoria180(res, vis);']; o+=L(2335,2410)
o+=P('p_audit.js'); o+=P('p_audit128.js'); o+=P('p_audit133.js'); o+=P('p_audit137.js'); o+=P('p_audit145.js'); o+=P('p_audit180.js'); o+=['']; o+=P('p_teste180.js'); o+=L(2571,len(src))
s='\n'.join(o)
def rep(a,b,n=1):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,n)
rep("const W = 1080, H = 1920, DUR = 71.92;   // áudio (71,12) + respiro de 0,8 s do render.sh","const W = 1080, H = 1920, DUR = 80.72;   // [180] áudio (79,92) + respiro de 0,8 s do render.sh")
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
rep("const topoCartao = k => poseCartao(k, 300, 150);", "const TOPO_V139 = { rei: 47, colega: 59, guarda: 66 };   // [139] o topo DESENHADO da coroa (v 52 − traço), do turbante (64) e do penacho do capacete (86 − 16): as checagens de aresta/borda medem no desenho\nconst topoCartao = k => poseCartao(k, 300, TOPO_V139[k] ?? 150);")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [118, de 110/115] só para depurar com ?teste=… (o render normal não tem)"
# [145] a FIGUEIRA entra na T2 (copa atrás da cabeça, regra 174) como as outras árvores; o FEIXE que desce é permitido SÓ no plano 15 (o céu aberto sobre Jesus)
rep("if (!['oliveira', 'palmeira', 'arbusto'].includes(c.tipo)) continue;", "if (!['oliveira', 'palmeira', 'arbusto', 'figueira'].includes(c.tipo)) continue;")
rep("const FEIXE_CENAS = ['06 '];", "const FEIXE_CENAS = ['16 ', '17 ', '18 '];   // [180] o céu aberto sobre Jesus: 16 (o céu se abre), 17 (a pomba), 18 (a voz)")
# [145 · regra 140] o gradiente radial de TODO brilho (pools q/b/p/e) termina a 62 px do centro, não em 64: com 64 o pixel da borda (a 63,5 px) ficava com alfa 2 e o
#   quad de luz tinha uma borda dura (a checagem LUZ COM BORDA da 145 exige alfa 0 em toda a borda). Muda só os últimos 2 px do degradê, quase invisível
rep("gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);", "gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);")
# [145 · rev 1 da v146, regras 140/28] a luz do PAI (pool 'p', na 145 só o feixe do plano 15 a usa) com o degradê SUAVE: um SMOOTHSTEP nos 70% de fora do raio
#   (alfa = S((1 − r/62)/0,7)), que parte da borda com inclinação ZERO e chega ao miolo também sem quina (o degradê LINEAR de brilhoCv começava de uma vez na borda: as
#   bordas das peças somadas faziam o VINCO vertical que o revisor achou em x ≈ 505/590; medido pela checagem FEIXE COM VINCO da p_audit145). A largura do feixe VOLTA a
#   1,5 (a da base: os reps de largura/peças da rodada 0 saíram) e o feixe da 145 é o feixe145 (p_pos145.js)
rep("const mkPool = (n, cor) => { const cv = brilhoCv(...cor);", "const mkPool = (n, cor, suave) => { const cv = (suave ? brilhoSuaveCv : brilhoCv)(...cor);")
rep("const POOLS = { q: mkPool(70, [255, 214, 140]), b: mkPool(70, [236, 244, 255]), p: mkPool(14, [255, 236, 170]), e: mkPool(14, [214, 232, 255]) };",
    "const brilhoSuaveCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 62); for (let i = 0; i <= 32; i++) { const x = i / 32, u = Math.min(1, (1 - x) / 0.5), a = u * u * (3 - 2 * u); gr.addColorStop(x, `rgba(${r},${g2},${b},${a.toFixed(4)})`); } g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };   // [145] o degradê suave da luz do Pai (montar.py)\n"
    "const POOLS = { q: mkPool(70, [255, 214, 140]), b: mkPool(70, [236, 244, 255]), p: mkPool(14, [255, 236, 170], true), e: mkPool(14, [214, 232, 255]) };")
#   o mesmo na POÇA (mkPoca, 256 px): o degradê termina a 126 px, não em 128 (o pixel da borda ficava com alfa 2)
rep("gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,226,120,1)');", "gr = g.createRadialGradient(128, 128, 10, 128, 128, 126); gr.addColorStop(0, 'rgba(255,226,120,1)');")
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
