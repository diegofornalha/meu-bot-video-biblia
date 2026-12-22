# [161] monta historias/161-apocalipse7/main.js: a MESMA montagem da 150-bom-ladrao APROVADA (v151; partes copiadas de 150/partes, a pasta de origem intacta — a mesma base
#   da 159-daniel-banquete APROVADA, v156) + as partes [161] (p_head161, p_elenco161, p_lugares161 (Patmos, o céu, o trono, a ovelha de 043/070, os adereços desenhados),
#   p_pos161, p_reset161, p_render161 no lugar de p_render150, p_audit161 (com as regras gerais TU2/OB/TP da 159), p_teste161 no lugar de p_teste150; os tempos CONFERIDOS de
#   160_ap-7-2-4-9-14 em partes/tempos_161.json). As partes de 150 (elenco, morro, jardim, posições, reset, p_audit150) ficam: a AUDIT de 150 vale aqui. Abaixo, o texto da 150:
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
o+=P('p_head161.js'); o+=L(23,443)
o+=P('p_lugares.js'); o+=P('p_elenco139.js'); o+=P('p_lugares139.js'); o+=P('p_elenco148.js'); o+=P('p_lugares148.js'); o+=P('p_elenco150.js'); o+=P('p_lugares150.js'); o+=P('p_elenco161.js'); o+=P('p_lugares161.js')
o+=L(694,956)
o+=["// [161 · regra 6] quem a frase CITA (inteiro, o rosto livre) — [v164 r2] tempos do _timestamps.json OFICIAL conferido no áudio (partes/tempos_oficiais.py → tempos_161.json)",
"const CITA = [",
"  [0.16, 0.40, ['joaoap']],                  // \"joão\"",
"  [5.36, 5.44, ['joaoap']],                  // \"ele (vê)\"",
"  [5.68, 6.16, ['anjo1']],                   // \"um anjo\"",
"  [9.52, 9.92, ['anjo1']],                   // \"o anjo\"",
"  [11.52, 12.16, ['anjo2', 'anjo3', 'anjo4', 'anjo5']],   // \"quatro anjos\"",
"  [19.04, 19.52, ['sv1', 'sv2', 'sv3']],     // \"os servos\"",
"  [20.88, 21.20, ['joaoap']],                // \"joão (ouve)\"",
"  [27.68, 27.76, ['joaoap']],                // \"ele (olha)\"",
"  [28.96, 29.60, ['m3', 'm4']],              // \"multidão\" (a fileira da frente)",
"  [38.36, 38.56, ['m3', 'm4']],              // \"eles (gritam)\"",
"  [44.40, 45.00, ['anjo2', 'anjo3', 'anjo4', 'anjo5']],   // \"os anjos\" (os quatro em roda no alto)",
"  [45.04, 45.68, ['an1', 'an2', 'an3', 'an4']],   // \"os anciãos\"",
"  [45.92, 47.12, ['ser1', 'ser2', 'ser3', 'ser4']],   // \"os quatro seres viventes\"",
"  [57.12, 57.84, ['an4']],                   // \"um dos anciãos\"",
"  [58.24, 58.48, ['joaoap']],                // \"(vira pra) joão\"",
"  [62.32, 62.48, ['joaoap']],                // \"joão (fica só)\"",
"  [63.60, 64.31, ['an4']],                   // \"meu senhor\"",
"  [64.80, 64.88, ['an4']],                   // \"tu\"",
"  [65.96, 66.32, ['an4']],                   // \"o ancião\"",
"  [67.68, 67.92, ['m16', 'm17']],            // \"(os) que vêm\"",
"];"]
o+=L(970,1598)
o+=P('keys.js')
o+=["// [161] instantes de AÇÃO (a luz que cresce, a virada, a subida, o selo, a chegada, a palma, o não, o fio do selo, o toque, as luzes dos servos, o ouvido, o olhar, a multidão que",
"//   aparece, as palmas, o coro, o ajoelhar, o amém, o louvor, o levantar, a virada do ancião, o toque no ombro, a palma do povo, o \"tu\", a fila que vem, o mergulho, o branco) — o filtro de piscada vale também neles (regra 158)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [2.55, 3.7, 5.3, 5.8, 7.75, 9.4, 10.45, 13.75, 18.1, 18.65, 19.3, 19.75, 21.2, 27.75, 28.3, 35.0, 38.6, 47.4, 49.5, 49.8, 50.72, 54.35, 57.8, 58.55, 59.9, 64.4, 67.7, 69.55, 70.0, 70.65];   // [v164 r2] os instantes pelos tempos oficiais",
"const CORTES = [0, 3.64, 5.66, 7.50, 9.05, 11.40, 13.47, 17.56, 19.035, 20.55, 22.64, 26.47, 28.18, 29.64, 31.50, 33.73, 36.05, 38.10, 41.72, 43.62, 45.02, 47.15, 54.00, 56.58, 59.25, 62.05, 65.60, 67.64, 69.40, 71.56, 72.85];   // [v164 r2] os cortes entre palavras, pelos tempos oficiais"]
o+=L(1604,1740)
o+=P('p_pos.js'); o+=P('p_pos128.js'); o+=P('p_pos133.js'); o+=P('p_pos137.js'); o+=P('p_pos139.js'); o+=P('p_pos148.js'); o+=P('p_pos150.js'); o+=P('p_pos161.js'); o+=L(1822,1851); o+=P('p_reset.js'); o+=P('p_reset137.js'); o+=P('p_reset139.js'); o+=P('p_reset148.js'); o+=P('p_reset150.js'); o+=P('p_reset161.js'); o+=L(1858,1869)
o+=P('p_render_ajudantes.js'); o+=P('p_render161.js'); o+=L(2215,2333); o+=['  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria137(res, vis); auditoria139(res, vis); auditoria148(res, vis); auditoria150(res, vis); auditoria161(res, vis);']; o+=L(2335,2410)
o+=P('p_audit.js'); o+=P('p_audit128.js'); o+=P('p_audit133.js'); o+=P('p_audit137.js'); o+=P('p_audit139.js'); o+=P('p_audit148.js'); o+=P('p_audit150.js'); o+=P('p_audit161.js'); o+=['']; o+=P('p_teste161.js'); o+=L(2571,len(src))
s='\n'.join(o)
def rep(a,b,n=1):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,n)
# [148 rev 2] o feixe (peças 'p' alongadas ATRÁS de todo o _foco) vale no plano 17 (a coluna do Reino); o '06 ' era o plano do feixe de 128 (aqui o 06 é o pai, sem feixe)
rep("const FEIXE_CENAS = ['06 '];", "const FEIXE_CENAS = ['17 ', '19 ', '20 ', '21 ', '22 ', '23 ', '29 ', '30 ', '31 '];   // [161] a coluna de Deus sobre o trono (era o 14 da 150)")
rep("const W = 1080, H = 1920, DUR = 71.92;   // áudio (71,12) + respiro de 0,8 s do render.sh","const W = 1080, H = 1920, DUR = 77.92;   // [161] áudio (77,12) + respiro de 0,8 s do render.sh")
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

# [161 · A5] as figuras de LUZ desta história: os anjos 1–5 e os quatro seres viventes (LUZ161, declarada em p_pos161) — Deus e Cristo continuam só como luz (nenhum outro cartão de luz)
rep("if (po.luz && !['anjo1', 'anjo2'].includes(k)) res.caixas.push(`FIGURA DE LUZ ${k}: Deus e Cristo só como luz`);", "if (po.luz && !['anjo1', 'anjo2'].includes(k) && !LUZ161.includes(k)) res.caixas.push(`FIGURA DE LUZ ${k}: Deus e Cristo só como luz`);")
# [161 · AJ] o ajoelhar de 139 para VÁRIOS de uma vez (_ajoelha.ks: os anciãos que se jogam no 22); quem ajoelha fora da lista continua ERRO
rep("if ((po.aj || 0) > 0.01 && !(_ajoelha && _ajoelha.k === k))", "if ((po.aj || 0) > 0.01 && !(_ajoelha && (_ajoelha.k === k || (_ajoelha.ks || []).includes(k))))")
# [v164 r4 · bloqueante 1 · regras 57/74/127/188] a PROSTRAÇÃO DE PERFIL do 22 (toon2 perfilGeo/perfilUV): o cartão de perfil é medido NO DESENHO — o ponto da pose-base vira o
#   ponto do desenho de perfil (poseCartao), as mãos são as desenhadas, o recorte e o tamanho saem da caixa e do corpo desenhados, quem cobre o rosto é o pixel opaco do desenho,
#   a cor do rosto é lida nas bochechas DESENHADAS, o canvas confere a caixa inteira; o ajoelhado de PERFIL (com as solas) vale sem a câmera alta SÓ se a câmera está de lado (PF)
rep("import { drawRobed, INK, desenhaSaco } from './toon2.js';", "import { drawRobed, INK, desenhaSaco, perfilGeo, perfilUV } from './toon2.js';")
rep("solas: !!p.solas, dedoE: !!p.dedoE, decreto", "solas: !!p.solas, dedoE: !!p.dedoE, perfil: p.perfil ? perfilGeo(p) : null, decreto")
rep("  _maos[k] = [-1, 1].map(sd => {", "  _maos[k] = _pose[k].perfil ? _pose[k].perfil.maos.map(([u, v]) => doCartao(k, u, v)) : [-1, 1].map(sd => {")
rep("function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;", "function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;\n  if (po.perfil) { const [pu, pv] = perfilUV(po.perfil, u, v); return doCartao(k, pu, pv); }   // [v164 r4] o cartão de PERFIL: o ponto do desenho (regra 188)")
rep("    const xs = [-1, 1].flatMap(sd => [0.15, topo]", "    const xs = (_pose[k] || {}).perfil ? perfilXs(k) : [-1, 1].flatMap(sd => [0.15, topo]")
rep("res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2,", "res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (_pose[k] || {}).perfil ? perfilAlt(k) : (yTopo - yPe) / 2,")
rep("      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }", "      if (cards[o] && (_pose[o] || {}).perfil ? cobrePerfil(o, Fw) : (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt)) bloq = o; }")
rep("    if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return o; }", "    if ((_pose[o] || {}).perfil ? cobrePerfil(o, Pw) : (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt)) return o; }")
_cv = "  for (const [k] of vis) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180, desce = 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0);\n"
rep(_cv, _cv + "    if (po.perfil) { const b = po.perfil.box; if (b[0] < -100 || b[2] > 700 || b[1] < 0 || b[3] > 1000) res.caixas.push(`${k}: desenho de PERFIL fora do canvas do cartão (${b.map(x => x.toFixed(0)).join(', ')})`); continue; }   // [v164 r4] a caixa INTEIRA do desenho de perfil dentro do canvas\n")
rep("    if ((po.aj || 0) > 0.5 && angC < 35) res.caixas.push(", "    if ((po.aj || 0) > 0.5 && angC < 35 && !(po.perfil && po.solas && perfilDeLado(k))) res.caixas.push(")
rep("  for (const k of ANJOS) { if (!cards[k].m.visible) continue; if (ASAS[k].some(a => !visivel(a.m))) {", "  for (const k of ANJOS) { if (!cards[k].m.visible) continue; if (ASAS[k].some(a => !visivel(a.m)) && !(_pose[k] || {}).perfil) {   /* [v164 r4] de perfil as asas são DESENHADAS (recolhidas nas costas: toon2 drawPerfilLuz) */")
rep("    if (_foco.includes(k)) { const fora = pontasAsas(k).filter(", "    if (_foco.includes(k) && !(_pose[k] || {}).perfil) { const fora = pontasAsas(k).filter(")   # [v164 r4] (de perfil, as asas desenhadas ficam na caixa do desenho: o recorte pela borda confere)
rep("  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D) continue;\n    const top = D.turbante", "  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D) continue;\n    if (po.perfil) { const e = maoCabecaPerfil(k); if (e) res.caixas.push(e); continue; }   // [v164 r4] de perfil: as mãos DESENHADAS contra a cabeça e a barba DESENHADAS (regra 188)\n    const top = D.turbante")
rep("const P = poseCartao(k, 300 + sd * du + (po.nega || 0), v0 + dv), q = proj(P.x, P.y, P.z);", "const P = po.perfil ? doCartao(k, ...po.perfil[veu ? 'bochechasVeu' : 'bochechas'][sd < 0 ? 0 : 1]) : poseCartao(k, 300 + sd * du + (po.nega || 0), v0 + dv), q = proj(P.x, P.y, P.z);")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [118, de 110/115] só para depurar com ?teste=… (o render normal não tem)"
open(D+'../main.js','w').write(s+'\n'); print(len(s.split('\n')))
