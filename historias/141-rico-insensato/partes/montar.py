# [141 rev 2] base104.js NÃO é mais cópia intacta: a isenção _naoOk (a palma de pé do "não" de 133) foi TIRADA nas 3 linhas dela (1334, 1562, 1845; o número de linhas é o mesmo);
#   p_render133.js (não entra na montagem) também ficou sem o _naoOk. As outras partes copiadas seguem sem mudança.
# [141] monta historias/141-rico-insensato/main.js: a MESMA montagem da 133-romanos13-amor APROVADA (partes copiadas sem mudança: base104.js, p_lugares, p_pos, p_pos128,
#   p_pos133, p_render_ajudantes, p_reset, p_audit, p_audit128, p_audit133 — a pasta de origem intacta) + as partes [141] (p_head141, p_elenco141, p_pos141, p_reset141,
#   p_render141 no lugar de p_render133, p_audit141, p_teste141 com os casos de 133 REMAPEADOS e os novos; os tempos CONFERIDOS de 138_o-rico-insensato)
#   python3 partes/montar.py   (rodar de qualquer lugar)
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'
src=open(D+'base104.js').read().split('\n')
L=lambda a,b: src[a-1:b]
P=lambda n: open(D+n).read().rstrip('\n').split('\n')
chk=[(23,''),(443,'PEDRA14.visible = false;'),(444,'// ═════════ [104] LUGARES'),(671,'// ——— [104] ELENCO'),(694,''),(957,'const CITA'),(969,'];'),(1599,'// palavras-chave'),(1601,'// instantes de AÇÃO'),(1604,'const inicioPlano'),(1741,'// ═════════ [104] posições'),(1822,''),(1823,'function render'),(1852,'  // [104] os adereços'),(1858,'  let L;'),(1870,'  const FALA_L'),(2214,'  }'),(2215,'  if (MOLDURA.visible)'),(2334,'  auditoria099(res, vis); auditoria104'),(2358,'// ═════════ [099] AUDIT'),(2411,'// ═════════ [104] AUDIT'),(2493,'// casos que'),(2570,'}'),(2571,'// câmera parada')]
for n,s in chk: assert src[n-1].startswith(s), (n, src[n-1][:60])
o=[]
o+=P('p_head141.js'); o+=L(23,443)
o+=P('p_lugares.js'); o+=P('p_elenco141.js')
o+=L(694,956)
o+=["// [141 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_141.json)",
"const CITA = [",
"  [0.04, 0.36, ['jesus']],              // \"jesus\"",
"  [5.05, 5.48, ['homem']],              // \"um cara\"",
"  [7.62, 7.83, ['homem']],              // \"ele chega\"",
"  [9.64, 10.17, ['irmao']],             // \"meu irmão\"",
"  [11.27, 11.64, ['jesus']],            // \"jesus fica\"",
"  [15.67, 15.95, ['jesus']],            // \"ele vira\"",
"  [23.38, 23.56, ['jesus']],            // \"ele puxa\"",
"  [24.47, 24.83, ['rico']],             // \"um rico\"",
"  [28.70, 29.01, ['rico']],             // \"ele:\" (rev 5: o tempo conferido no áudio)",
"  [32.36, 32.60, ['rico']],             // \"o cara\"",
"];"]
o+=L(970,1598)
o+=P('keys.js')
o+=["// [141] instantes de AÇÃO (a palma de Jesus, a palma do homem, Jesus se vira, o irmão desvia, a palma ao irmão, a palma de Jesus, o virar para o povo, a palma do 'não',",
"//   o aceno, a palma do povo, o perplexo, a palma da pilha, o rosto se abre, o rico abaixa e pega o feixe (rev 4), o perplexo, põe o feixe na pilha, o celeiro pequeno (a mão na parede, o tombo começa, cai sozinho, no chão, a palma: rev 4), o celeiro grande, o aceno, a palma do celeiro, as palmas da mesa, o aceno,",
"//   a luz começa, o sorriso some, a luz chega, a janela se apaga, a palma do fim)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [1.0, 5.7, 6.0, 7.1, 10.05, 12.55, 16.45, 18.45, 20.6, 23.75, 24.55, 24.98, 25.68, 26.85, 29.3, 29.75, 30.05, 30.25, 30.5, 31.5, 34.25, 35.35, 38.4, 39.25, 42.2, 42.45, 43.2, 50.0, 51.75];",
"const CORTES = [0, 4.40, 7.50, 11.10, 15.30, 18.10, 22.05, 24.35, 26.10, 28.40, 29.70, 30.75, 32.25, 37.00, 41.60, 43.65, 46.15, 48.55, 51.00, 52.25, 53.85];"]
o+=L(1604,1740)
o+=P('p_pos.js'); o+=P('p_pos128.js'); o+=P('p_pos133.js'); o+=P('p_pos141.js'); o+=L(1822,1851); o+=P('p_reset.js'); o+=P('p_reset141.js'); o+=L(1858,1869)
o+=P('p_render_ajudantes.js'); o+=P('p_render141.js'); o+=L(2215,2333); o+=['  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria141(res, vis);']; o+=L(2335,2410)
o+=P('p_audit.js'); o+=P('p_audit128.js'); o+=P('p_audit133.js'); o+=P('p_audit141.js'); o+=['']; o+=P('p_teste141.js'); o+=L(2571,len(src))
s='\n'.join(o)
def rep(a,b,n=1):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,n)
rep("const W = 1080, H = 1920, DUR = 71.92;   // áudio (71,12) + respiro de 0,8 s do render.sh","const W = 1080, H = 1920, DUR = 55.67;   // [141] áudio (54,87) + respiro de 0,8 s do render.sh")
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
# [141] a MULTIDÃO (Z14: o elenco dos planos abertos da praça é o mesmo) e a PARÁBOLA (o rico só dentro da moldura dourada, regra 59) LIGADAS nesta história
rep("const MULT = [];   // (não há multidão nesta história: a regra Z14 herdada fica desligada)", "const MULT = ['povo1', 'd2', 'd1', 'vizinha', 'povo2', 'homem', 'irmao'];   // [141] a multidão da praça (Z14 ligada: o mesmo elenco nos planos abertos 01/07/20)")
rep("const PARABOLA = [];   // (não há parábola nem moldura nesta história)", "const PARABOLA = ['rico'];   // [141] o rico da parábola só dentro da moldura dourada (regra 59)")
# [141] K5 também para as peças desta história (os sacos, os feixes e a mesa): inteiras no quadro ou fora dele
rep("const PECAS_K5 = () => [", "const PECAS_K5 = () => [...PECAS141(), ")
# [141 rev 1] o FEIXE de Deus (feixeSobre de 108/118/123/128) SÓ nos planos 14 e 15 (sobre o rico): a lista de planos em que a luz que desce sobre alguém é permitida
rep("const FEIXE_CENAS = ['06 '];   // [128] SÓ o plano 06 (\"sacrifício vivo\"): o feixe sobre o fiel de mãos abertas", "const FEIXE_CENAS = ['14 ', '15 '];   // [141] SÓ os planos 14 e 15: o feixe de Deus sobre o rico")
# [141 rev 1 · G1] o CORPO que gira: o cartão de k girado _giro141[k] (rad) a partir da posição de frente para a câmera (só no 05, declarado em _giroD141 e conferido)
rep("  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);", "  for (const [kk, c] of Object.entries(cards)) if (c.m.visible) { c.m.rotation.set(0, yawDe(c.m) + (_giro141[kk] || 0), 0); c.m.updateMatrixWorld(); }")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [118, de 110/115] só para depurar com ?teste=… (o render normal não tem)"
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
