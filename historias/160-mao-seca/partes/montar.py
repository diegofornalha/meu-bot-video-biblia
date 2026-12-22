# [160] monta historias/160-mao-seca/main.js: a MESMA montagem da 150-bom-ladrao APROVADA (partes copiadas de 150/partes, pasta de origem intacta) + as partes [160]
#   (p_head160, p_elenco160 e p_lugares160 (a SINAGOGA e o PÁTIO), p_pos160, p_reset160, p_render160 no lugar de p_render150, p_audit160, p_teste160 no lugar de p_teste150;
#   os tempos CONFERIDOS de 158_cura-homem-mao-seca). As partes de 150 (elenco, morro, jardim, posições, reset, p_audit150) ficam: a AUDIT de 150 (PL/VC/OL/TU/PZ/AC/MD/SF/ZB) vale aqui.
#   Abaixo, o texto da 150:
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
o+=P('p_head160.js'); o+=L(23,443)
o+=P('p_lugares.js'); o+=P('p_elenco139.js'); o+=P('p_lugares139.js'); o+=P('p_elenco148.js'); o+=P('p_lugares148.js'); o+=P('p_elenco150.js'); o+=P('p_lugares150.js'); o+=P('p_elenco160.js'); o+=P('p_lugares160.js')
o+=L(694,956)
o+=["// [160 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_160.json)",
"const CITA = [",
"  [0.10, 0.39, ['jesus']],                 // \"jesus\"",
"  [4.57, 4.98, ['seco']],                  // \"um homem\"",
"  [10.02, 10.37, ['far1', 'far2']],        // \"gente (observando)\"",
"  [12.52, 12.72, ['jesus']],               // \"ele (fazer algo)\"",
"  [15.70, 15.90, ['jesus']],               // \"ele (chama)\"",
"  [16.30, 16.59, ['seco']],                // \"o cara\"",
"  [19.75, 20.15, ['seco']],                // \"o homem (vai)\"",
"  [23.48, 23.69, ['jesus']],               // \"jesus (vira)\"",
"  [35.46, 35.59, ['jesus']],               // \"ele (olha)\"",
"  [40.96, 41.18, ['far1', 'far2']],        // \"deles\"",
"  [42.11, 42.29, ['jesus']],               // \"ele (fala)\"",
"  [42.81, 42.96, ['seco']],                // \"(pro) homem\"",
"  [44.64, 45.06, ['seco']],                // \"o homem (estende)\"",
"  [53.31, 53.93, ['far1', 'far2']],        // \"os fariseus\"",
"  [56.41, 56.85, ['her1']],                // \"os herodianos\"",
"  [58.36, 58.68, ['jesus']],               // \"jesus\"",
"];"]
o+=L(970,1598)
o+=P('keys.js')
o+=["// [160] instantes de AÇÃO (Jesus anda e pára, olha a sala; a mão seca sobe e baixa; os fariseus viram os olhos e seguem; Jesus percebe, vira e chama; o homem anda e pára;",
"//   Jesus vira para a galera, a palma, a palma para o homem; o povo baixa os olhos; Jesus olha em volta, indignado, triste; os fariseus viram o rosto; Jesus vira e abre a",
"//   palma; o homem estende, a luz desce, chega, a mão abre, a alegria; as duas mãos; os fariseus saem; o cochicho; o herodiano olha)",
"const KEYS = KEYS_I.map(x => x[0]), ACOES = [0.25, 2.67, 2.9, 5.5, 6.55, 9.9, 10.9, 12.0, 15.75, 16.15, 18.62, 20.59, 23.7, 25.5, 29.0, 33.85, 35.6, 36.74, 39.86, 40.6, 42.15, 43.3, 45.06, 45.7, 46.45, 46.73, 47.35, 48.2, 48.75, 53.5, 55.3, 56.35];",
"const CORTES = [0, 4.16, 5.35, 6.45, 8.16, 11.82, 16.23, 18.21, 19.62, 20.68, 22.0, 23.48, 25.48, 29.0, 31.44, 33.79, 35.46, 37.60, 40.53, 41.97, 44.62, 46.55, 49.47, 50.55, 52.1, 54.74, 57.92];   // [r3] + os inserts 02b (5,35–6,45) e 18b (46,55–49,47), o 19 (49,47–50,55) e a saída mais longa (21: 52,1–54,74)"]
o+=L(1604,1740)
o+=P('p_pos.js'); o+=P('p_pos128.js'); o+=P('p_pos133.js'); o+=P('p_pos137.js'); o+=P('p_pos139.js'); o+=P('p_pos148.js'); o+=P('p_pos150.js'); o+=P('p_pos160.js'); o+=P('p_ins160.js'); o+=L(1822,1851); o+=P('p_reset.js'); o+=P('p_reset137.js'); o+=P('p_reset139.js'); o+=P('p_reset148.js'); o+=P('p_reset150.js'); o+=P('p_reset160.js'); o+=L(1858,1869)
o+=P('p_render_ajudantes.js'); o+=P('p_render160.js'); o+=L(2215,2333); o+=['  auditoria099(res, vis); auditoria108(res, vis); auditoria118(res, vis); auditoria123(res, vis); auditoria128(res, vis); auditoria133(res, vis); auditoria137(res, vis); auditoria139(res, vis); auditoria148(res, vis); auditoria150(res, vis); auditoria160(res, vis);']; o+=L(2335,2410)
o+=P('p_audit.js'); o+=P('p_audit128.js'); o+=P('p_audit133.js'); o+=P('p_audit137.js'); o+=P('p_audit139.js'); o+=P('p_audit148.js'); o+=P('p_audit150.js'); o+=P('p_audit160.js'); o+=['']; o+=P('p_teste160.js'); o+=L(2571,len(src))
s='\n'.join(o)
def rep(a,b,n=1):
    global s
    assert a in s, a[:80]; s=s.replace(a,b,n)
# [148 rev 2] o feixe (peças 'p' alongadas ATRÁS de todo o _foco) vale no plano 17 (a coluna do Reino); o '06 ' era o plano do feixe de 128 (aqui o 06 é o pai, sem feixe)
rep("const FEIXE_CENAS = ['06 '];", "const FEIXE_CENAS = ['18 '];   // [160] a luz que desce até a mão (era o 14 da 150 — o paraíso —, o 17 da 148, o 06 de 128)")
rep("const W = 1080, H = 1920, DUR = 71.92;   // áudio (71,12) + respiro de 0,8 s do render.sh","const W = 1080, H = 1920, DUR = 59.84;   // [160] áudio (59,04) + respiro de 0,8 s do render.sh")
# [rev 1 · regra 187] P2: objeto ATRÁS da câmera (ou antes do plano near) não está em primeiro plano (a caixa projetada dele é lixo)
rep("const cb = caixaTela([o.m]); if (!cb) continue; const dO = prof(o.m.position);", "const cb = caixaTela([o.m]); if (!cb || cb.atras) continue; const dO = prof(o.m.position); if (dO < cam.near) continue;")
rep("semOrelhas: !!p.semOrelhas, decreto","semOrelhas: !!p.semOrelhas, solas: !!p.solas, decreto")
# [160 · 5ª retomada · regra 144] a COR DO ROSTO no perfil e na virada: as duas linhas abaixo são a cópia das de 164 (a 1ª com o texto-alvo da 104 de 160: aqui dv = po.aceno, sem o queixo/ergue de 164; mesma amostra do perfil e da virada)-1joao3-filhos/partes/montar.py (aprovada): a amostra das bochechas segue o rosto DESENHADO (a de frente cai no cabelo/pano da nuca quando a cabeça é de perfil); a regra (15%) é a mesma
rep("const deslCabeca = po =>", 'const rotCab = (po, x, y) => { const a = (po.cabeca || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [300 + c * x - s * y, 430 + s * x + c * y]; };\n' + "const deslCabeca = po =>")   # [160 · 5ª retomada] rotCab copiado de 164 (a amostra da cor do rosto o usa)
rep("perg: !!p.pergaminho });", "perg: !!p.pergaminho, perfil: p.perfil || 0, gira: p.gira || 0, estreita: p.estreita || 0 });")   # [164 r1] a cabeça de perfil na pose guardada (a AUDIT sabe quando o rosto é de perfil)
# [164 r1] a COR DO ROSTO (v96) amostra as duas bochechas da cabeça DE FRENTE (u 300 ± 105): na cabeça de PERFIL (p.perfil, o desenho de 072) uma delas cai no cabelo
#   da nuca. No perfil a amostra vai para a pele do rosto de perfil (o meio do rosto e a bochecha do lado do nariz, longe do olho, do cabelo e da barba); a regra continua igual
rep("    for (const sd of [-1, 1]) { const P = poseCartao(k, 300 + sd * 105 + (po.nega || 0), 300 + dv), q = proj(P.x, P.y, P.z);",
    "    for (const sd of [-1, 1]) { const es = 1 - 0.42 * Math.min(1, po.estreita || 0), gi = Math.min(1, po.gira || 0); const P = po.perfil ? poseCartao(k, ...rotCab(po, es * (sd < 0 ? 0 : 60 * po.perfil) + (po.nega || 0), dv - 130 + (sd < 0 ? 10 : 0))) : poseCartao(k, ...rotCab(po, es * (sd < 0 ? -105 + 80 * gi : gi > 0 ? 40 + 80 * gi : 105) + (po.nega || 0), dv - (sd > 0 && gi > 0 ? 100 : 130))), q = proj(P.x, P.y, P.z);")
# [150 rev 1] a ZOMBARIA que fala (falaFalso: os olhos do sorrisoFalso, toon2) entra na família 'trama', no olho desenhado do corte e nas listas que já proíbem o sorrisoFalso; o dedoE no _pose (ZB)
rep("sorrisoFalso: 'trama', disfarca: 'trama' })[e]", "sorrisoFalso: 'trama', falaFalso: 'trama', disfarca: 'trama' })[e]")
rep("const OLHO_REDIR = { falaSerio: 'serenoN',", "const OLHO_REDIR = { falaFalso: 'sorrisoFalso', falaSerio: 'serenoN',")
rep("'sorrisoFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];", "'sorrisoFalso', 'falaFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];")
rep("|ternura|sorrisoFalso)/;", "|ternura|sorrisoFalso|falaFalso)/;")
rep("solas: !!p.solas, decreto", "solas: !!p.solas, dedoE: !!p.dedoE, decreto")
rep("solas: !!p.solas, dedoE: !!p.dedoE, decreto", "solas: !!p.solas, dedoE: !!p.dedoE, maoSeca: +p.maoSeca || 0, conchaK: p.conchaK ?? 1, conchaKe: p.conchaKe ?? p.conchaK ?? 1, decreto")   # [160] a mão seca e a rampa da concha ficam no _pose (MS/AB/DU)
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
