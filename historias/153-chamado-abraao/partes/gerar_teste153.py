# [153] gera partes/p_teste153.js a partir de p_teste.js (os casos de 135, levados para os planos de 153) + os casos próprios [153] (p_teste153_proprios.js)
#   04 (Jesus de perto, 10,55–12,35) → 07 (Abrão de perto, +4,0 s); 14 (Pedro e d3, 41,25–43,2) → 13v (Abrão e Ló, −8,0 s); 09 (Jesus de perto, 24,2–28,85) → 01 (Abrão de perto, −24,0 s);
#   17 (o fim, 49,8–53,35) → 22 (o fim, +8,0 s). Os nomes: jesus/pedro → abrao, d3 → lo, viuva → abrao (o fim) — os casos especiais são reescritos abaixo (ESPECIAIS).
import re, os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
src = open(D + 'p_teste.js').read().split('\n')
MAP = {'04': ('07', 4.0, 10.0, 12.6), '14': ('13v', -8.0, 41.0, 43.5), '09': ('01', -24.0, 24.0, 26.0), '17': ('22', 8.0, 49.5, 53.5)}
DROP = set('''arestaTorre muroPonta ameiaRente arcoCabeca jesusBravo varaSolta varaSemCarregador padiolaSalta jovemOlhoCedo jovemFechado jovemSentaCedo jovemMedo encostaLonge
maosSoltas cameraCorre temorMedo temorRiso cabecaJovemLimite sentaPouco sentaPequeno esquifeBorda barraTronco encostaMeia encostaPouca jovemSalta mercFora molduraMistura moedaGrande
moedaParada moedaAlegre moedaSem molduraBorda'''.split())
ESPECIAIS = {
 'brilho': "  if (T === 'brilho' && em('22')) { const f = 1 - 0.8 * ease(t, 59.2, 59.5); hemi.intensity *= f; key.intensity *= f; skyMat.uniforms.top.value.multiplyScalar(f); skyMat.uniforms.hor.value.multiplyScalar(f); }   // [153] o 22 ESCURECE no meio do plano (o brilho cai > 30 em 0,5 s)",
 'fatia': "  if (T === 'fatia' && em('13v') && cards.lo.m.visible) { _foco = _foco.filter(k => k !== 'lo'); _grupo = null; const R = camR(), X0 = cards.lo.m.position.x, Z0 = cards.lo.m.position.z; bis(m => (mv('lo', X0 + m * R.x, Z0 + m * R.z), m), () => proj(cards.lo.m.position.x, 1.0, cards.lo.m.position.z)[0], 1.0, 0, 4); }   // [153] Ló (fora do _foco) com o MEIO do corpo na borda direita: meio dentro, meio fora",
 'maosDadas': "  if (T === 'maosDadas' && em('13v')) { const a = _maos.abrao, b = _maos.lo; if (a && b) { a[1] = a[1].clone(); a[1].y = 1.0; b[0] = V3(a[1].x + 0.03, 1.0, a[1].z); } }   // [153] (os nomes de 153) as duas mãos erguidas e juntas",
 'bordaV10': "  if (T === 'bordaV10' && em('13v') && cards.lo.m.visible) { _foco = [..._foco, 'lo']; const R = camR(), X0 = cards.lo.m.position.x, Z0 = cards.lo.m.position.z; bis(m => (mv('lo', X0 + m * R.x, Z0 + m * R.z), m), () => 1 - bordaD('lo'), 0.02, 0, 4); }   // [153] Ló NOMEADO (no _foco) com o contorno a 2% da borda direita",
 'borda04': "  if (T === 'borda04' && em('13v') && cards.lo.m.visible) { _foco = [..._foco, 'lo']; const R = camR(), X0 = cards.lo.m.position.x, Z0 = cards.lo.m.position.z; bis(m => (mv('lo', X0 + m * R.x, Z0 + m * R.z), m), () => 1 - bordaD('lo'), 0.049, 0, 4); }   // [regra 156 no LIMITE] Ló nomeado até o contorno desenhado ficar a 4,9% da borda (limite 5%)",
 'cabeloMao': "  if (T === 'cabeloMao' && em('07') && Jp) Object.assign(Jp.arms, ikBaixo(1, 352, 400));   // [153] a mão direita junto da BARBA de Abrão (regra 199)",
 'luzDois': "  if (T === 'luzDois' && em('01')) { const P = cards.abrao.m.position; mv('lo', P.x + 0.3, P.z - 0.3); cards.lo.m.visible = true; }   // [153] Ló posto DENTRO da coluna de luz sobre Abrão (L2: luz para UM)",
 'maoAlta': "  if (T === 'maoAlta' && em('13v') && Pp) { const P = cards.abrao.m.position; mv('lo', P.x + 0.55, P.z); mb0(); const B = poseCartao('lo', 195, 470); Object.assign(Pp.arms, maoNoB('abrao', 1, B)); _maoBraco.P = B; }   // [153] Ló junto de Abrão e a mão no ombro/pescoço dele (v 470 < 500)",
 'maoSalta135': "  if (T === 'maoSalta135' && em('01') && Jp && Math.round(t * 30) === 45) { const m = bracoPos(Jp.arms, -1).mao, r = ramoDe(Jp.arms, -1), q0 = SPx(poseCartao('abrao', ...m)); bis(dx => (Object.assign(Jp.arms, ikRamo(-1, m[0] - dx, m[1], r)), dx), () => Math.hypot(...SPx(poseCartao('abrao', ...bracoPos(Jp.arms, -1).mao)).map((v, i) => v - q0[i])) / W, 0.051, 0, 120); }   // [B1 no LIMITE] a mão esquerda salta 5,1% num quadro (limite 5%), por bisseção",
 'arestaPorta': "  if (T === 'arestaPorta' && em('04')) quinaAtras('abrao', CASA_H[0] + CASA_H[2] / 2, CASA_H[1] + CASA_H[4] / 2);   // [153] a QUINA da casa de Harã (à vista no 04) atrás da cabeça de Abrão",
 'brilhoCorte': "  if (T === 'brilhoCorte' && em('07')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }   // [153] o 07 escuro: o brilho salta no corte 06 → 07",
 'cabecaFora': "  if (T === 'cabecaFora' && em('13v')) camAt([AS[0], 0.55, AS[1] + 1.6], [AS[0], 0.35, AS[1] - 1], 40, false);",
 'grupoPouco': "  if (T === 'grupoPouco' && em('13')) cards.cn1.m.visible = false;   // [153] (o grupo de 3 do 13 pede 3 à vista: ficam 2)",
 'jumpCut': "  if (T === 'jumpCut' && em('14') && t < 36.9) { const al = [SIQ + A_X13V, 1.2, A_Z13V]; camAt(pos(al, A_YAW13V, A_D13V - 0.3, 1.1), al, F_ABERTO, false); }   // [153] a câmera do FIM do 13v no começo do 14 (Abrão nos dois)",
 'maoCai': "  if (T === 'maoCai' && em('13v') && Jp && t > 36.2) Object.assign(Jp.arms, ikRamo(-1, 160, 470, -1));   // [153] a mão esquerda de Abrão ERGUIDA no fim do 13v (no começo do 14 ela está caída)",
 'poseSalta': "  if (T === 'poseSalta' && em('14') && Jp && t < 36.9) { const m = bracoPos(Jp.arms, 1).mao; Object.assign(Jp.arms, ikRamo(1, m[0] - POSE_U, m[1] - POSE_U, ramoDe(Jp.arms, 1))); }   // [regra 81 no LIMITE] a mão direita de Abrão anda ~85 px no corte 13v → 14",
 'surge': "  if (T === 'surge' && em('14') && t < 36.9 && cards.abrao.m.visible) cards.abrao.m.visible = false;   // [153] Abrão some no começo do 14 e SURGE no meio do plano",
 'olhar': "  if (T === 'olhar' && em('04') && Jp) { Jp.look = 0; Jp.cabeca = 0; }   // [153] o olhar para a casa (\"casa\", 9,0–9,45: _olhar do 04) que não vira",
 'luzCedo': "  if (T === 'luzCedo' && em('03') && t < 6.55) contraluz('abrao', 0.5);   // [LIMITE] a luz 1 quadro ANTES de 6,55 (o começo da janela da luz do 03)",
 'contraMao': "  if (T === 'contraMao' && em('08') && t > 19.0) { const P = abraoH(t).p; mv('abrao', P[0] - 1.6 * (t - 19.0), P[1]); }   // [153] Abrão anda para a ESQUERDA no 08 (o caminho é para a direita, _anda.dir +1)",
 'costas': "  if ((T === 'costas' || T === 'costasLimite') && em('22')) { const v = T === 'costas' ? 1.10 : COSTAS_LIM, x0 = fim22(57.86).p[0], f = tt => { const al = [x0 + 0.12 + v * (fim22(tt).p[0] - x0), 1.2, -0.4]; camAt(pos(al, -8, A_D22, 0.4), al, F_PERTO, false); }; f(t); _camSpec = { a: 57.86, b: DUR, f }; }   // [153] W1: a câmera do 22 MAIS RÁPIDA que Abrão (de costas na tela); e no LIMITE",
 'olhoCorte': "  if (T === 'olhoCorte' && em('02') && Jp && t < 2.55) Jp.e = 'calmo';   // [153] Abrão de pálpebra caída ('calmo', família \"neutro\" como o serenoN do 01) no começo do 02",
 'olhoSobrancelha': "  if (T === 'olhoSobrancelha' && Jp && ((em('01') && t > 2.3) || (em('02') && t < 2.55))) Jp.e = em('01') ? 'sad' : 'tired';   // [153] 'sad' no fim do 01 e 'tired' no começo do 02 (a mesma família \"triste\": a regra 81 deixa passar, o olho desenhado não)",
 'partidaCurta': "  if (T === 'partidaCurta' && em('08')) { const x = AH[0] + 0.5 * clamp((t - 18.3) / 3.5); mv('abrao', x, AH[1]); _partida = { abrao: proj(x, 1.0, AH[1])[0] }; }   // [153] a partida encurtada para 0,5 m (a câmera FIXA do 08)",
 'segueFrente': "  if (T === 'segueFrente' && em('11') && t > 26.5) { _segue = { lider: 'abrao', ks: ['sarai'], desde: 26.4 }; const P = cards.abrao.m.position; mv('sarai', P.x + 0.85, P.z); }   // [153] (o estado forçado: Sarai na FRENTE de Abrão, no 11)",
 'jumpCut78': "  if (T === 'jumpCut78' && em('04') && t < 8.4) { const al = [AH[0] + JC78_DX, 1.35, AH[1]]; camAt(pos(al, 12, 4.05, 0.3), al, 34, false); }   // [153] a câmera do FIM do 03 deslocada de lado no começo do 04 (o ramo 10–15% da regra 78)",
 'ruaVazia': "  if (T === 'ruaVazia' && em('21')) { _fimLugar = { ks: CARAV }; cards.lo.m.visible = false; }   // [V16, o estado forçado no 21] Ló some do último plano do caminho",
 'ruaBorda': "  if (T === 'ruaBorda' && em('21')) { _fimLugar = { ks: CARAV }; const maxC = () => Math.max(...CARAV.filter(k => cards[k].m.visible).flatMap(k => [80, 520].flatMap(u => [150, 960].map(v => { const Q = poseCartao(k, u, v); return Math.abs(proj(Q.x, Q.y, Q.z)[0]); }))));\n    bis(camAnda(1, 0), maxC, 1.002, 0, 2); }   // [V16 no LIMITE] a câmera anda de lado até um canto ficar 0,2% fora da tela",
 'moedaDupla': "  if (T === 'moedaDupla' && em('13v')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('abrao', 1), 0.06)); pessoa('merc', AS[0] + 1.6, AS[1] - 2.1, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }",
}
out = ["// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/153-chamado-abraao/partes/testes.sh) — GERADO por partes/gerar_teste153.py a partir de p_teste.js (135):",
       "//   os casos herdados levados para os planos de 153 (07 = Abrão de perto, 15,5–15,9; 13v = Abrão e Ló, 34,0–34,3; 01 = Abrão de perto, 1,0–1,6; 22 = o fim, 58,5–59,9; os cortes",
       "//   01 → 02, 03 → 04, 06 → 07 e 13v → 14), alguns com o estado forçado (a regra continua viva sem fonte, cesto, joelho ou moeda nesta história) e os casos próprios [153] (A1–A8).",
       "//   SEM os casos de objetos que NÃO existem aqui: a padiola e o jovem (V1–V7, V10–V14, V17), a notícia que corre (V8) e o temor (V9) de 135, as torres, a muralha e o portão",
       "//   de 105/110 (arestaTorre, muroPonta, ameiaRente, arcoCabeca), o rosto de Jesus (jesusBravo) e o mercador/moldura de 129."]
for ln in src[:8]:
    pass
i0 = next(i for i, l in enumerate(src) if l.startswith('function testeQuebra'))
i1 = next(i for i, l in enumerate(src) if l == '}' and i > i0)
out.append(src[i0])
blocos = []
for l in src[i0 + 1:i1]:
    if blocos and (l.startswith('   ') or l.strip() == ''): blocos[-1].append(l)
    else: blocos.append([l])
def troca(l, e):
    nv, off, a, b = MAP[e]
    l = l.replace(f"em('{e}')", f"em('{nv}')")
    l = re.sub(r'(?<![\w.])(\d+\.\d+)(?![\w])', lambda mm: (f"{float(mm.group(1)) + off:.2f}".rstrip('0').rstrip('.')) if a <= float(mm.group(1)) <= b else mm.group(1), l)
    return l.replace("Math.round(t * 30) === 765", "Math.round(t * 30) === 45")
for B in blocos:
    m = re.search(r"T === '([A-Za-z0-9]+)'", B[0]); nm = m.group(1) if m else None
    if nm in DROP: continue
    if nm in ESPECIAIS:
        if ESPECIAIS[nm]: out.append(ESPECIAIS[nm])
        continue
    if nm == 'citadoEscondido': B = [l.replace("rostoCartao('viuva')", "rostoCartao('sarai')") for l in B]
    e = re.findall(r"em\('(\d\d)'\)", B[0])
    if e and e[0] in MAP: B = [troca(l, e[0]) for l in B]
    for l in B:
        l = l.replace("'jesus'", "'abrao'").replace("'pedro'", "'abrao'").replace("'d3'", "'lo'").replace("cards.jesus", "cards.abrao").replace("cards.pedro", "cards.abrao").replace("cards.d3", "cards.lo")
        l = l.replace("_pose.viuva", "_pose.abrao").replace("'viuva'", "'abrao'").replace("cards.viuva", "cards.abrao")
        l = l.replace("const Jp = _pose.jesus, Pp = _pose.pedro, D3p = _pose.d3;", "const Jp = _pose.abrao, Pp = _pose.abrao, D3p = _pose.lo;   // [153] Abrão faz o papel de Jesus e de Pedro; Ló o do d3")
        out.append(l)
out.append(open(D + 'p_teste153_proprios.js').read().rstrip('\n'))
out.append('}')
out.append("const SALTA_U = 43, POSE_U = 60, COSTAS_LIM = 1.025, JC78_DX = 0.17;   // (os passos dos casos no LIMITE, acertados medindo: ver testes.sh)")
POS = [("Math.abs(t - 15.62) < 0.05", "Math.abs(t - 15.67) < 0.05"),
  ("if (T === 'serioSorri' && em('07') && Jp) Jp.e = 'alegre';", "if (T === 'serioSorri' && em('07') && Jp) { _serioJ = { k: 'abrao', a: 14.87, b: 18.06 }; Jp.e = 'alegre'; }   // [153] (o estado forçado: o 07 sério)"),
  ("if (T === 'pedraCabeca' && em('07')) {   { PEDRA_G.visible = true;", "if (T === 'pedraCabeca' && em('07')) {   { PEDRA_G.visible = true; { const bb = new THREE.Box3().setFromObject(PEDRA_G), cc = bb.getCenter(V3(0, 0, 0)), Pa = cards.abrao.m.position; PEDRA_G.position.x += Pa.x - cc.x; PEDRA_G.position.z += Pa.z - 3.0 - cc.z; PEDRA_G.updateMatrixWorld(true); }   /* [153] a rocha de 135 trazida para trás de Abrão */"),
]
out = '\n'.join(out)
for a, b in POS:
    assert out.count(a) == 1, a; out = out.replace(a, b)
out = out.split('\n')
open(D + 'p_teste153.js', 'w').write('\n'.join(out) + '\n'); print(len(out))
