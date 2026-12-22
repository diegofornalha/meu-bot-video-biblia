# [169] gera partes/p_teste169.js a partir de p_teste153.js (os casos herdados de 135/153, já levados para planos de uma pessoa de perto e de duas pessoas)
#   + os casos próprios [169] (p_teste169_proprios.js: S1–S9, cada um com o caso que falha e o caso NO LIMITE).
#   Os planos de 153 → 169:  07 (Abrão de perto, 15,5–15,9) → 06 (Elias de perto, os MESMOS tempos);  13v (Abrão e Ló, 34,0–34,3) → 16 (Elias e a viúva, +10,5 s);
#   01 (Abrão de perto, 1,0–1,6) → 15 (Elias de perto, +40,0 s);  22 (o fim, 58,5–59,9) → 27 (a mãe e o filho, +14,5 s);  os cortes de 153 → os cortes de 169 (ESPECIAIS).
#   Os nomes: abrao → J (Elias onde ele está; a viúva no 01/02/27), lo → viuva, sarai → viuva.
#   Lido de ../../153-chamado-abraao/partes/p_teste153.js (só LEITURA).
import re, os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
src = open(D + '../../153-chamado-abraao/partes/p_teste153.js', encoding='utf-8', errors='surrogateescape').read().split('\n')
i0 = next(i for i, l in enumerate(src) if l.startswith('function testeQuebra'))
i1 = next(i for i, l in enumerate(src) if '[153] os casos próprios' in l)
MAP = {'21': ('27', 0.0, 0, 0), '07': ('06', 0.0, 0, 0), '13v': ('16', 10.5, 33.8, 36.0), '01': ('15', 0.0, 0, 0), '22': ('27', 14.5, 57.8, 60.0)}
DROP = {'luzCedo'}   # (o limite da JANELA da luz divina do 03 de 153: aqui não há luz divina nem janela; a regra continua viva no luzAntes, a luz fora de janela nenhuma)
SAR = "SAR"
ESPECIAIS = {
 'citado': "  if (T === 'citado' && em('01')) _foco = [];",
 'citadoEscondido': "  if (T === 'citadoEscondido' && em('05')) { const F = rostoCartao('viuva'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.7); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }   // [169] no 05 (\"ela\", 12,78–13,02): um figurante posto na frente do rosto da viúva",
 'cabecaFora': "  if (T === 'cabecaFora' && em('16')) camAt([E2[0], 0.55, E2[1] + 1.6], [E2[0], 0.35, E2[1] - 1], 40, false);",
 'moedaDupla': "  if (T === 'moedaDupla' && em('16')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW(J, 1), 0.06)); pessoa('merc', E2[0] + 1.6, E2[1] - 2.1, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }",
 'brilhoCorte': "  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }   // [169] o 06 escuro: o brilho salta no corte 05 → 06",
 'tingeCorte': "  if (T === 'tingeCorte' && em('06') && cards.elias.m.visible) cards.elias.m.material.color.set('#7a6a70');   // [169] o rosto de Elias muda de cor no corte 05 → 06",
 'serioSorri': "  if (T === 'serioSorri' && em('06') && Jp) { _serioJ = { k: 'elias', a: 14.15, b: 16.7 }; Jp.e = 'alegre'; }   // [169] (o estado forçado: o 06 sério)",
 'jumpCut': "  if (T === 'jumpCut' && em('17') && t < 46.4) { const al = [SAR - 0.72, 0.95, -3.7]; camAt(pos(al, 6, 7.15, 0.4), al, F_ABERTO, false); }   // [169] a câmera do FIM do 16 no começo do 17 (Elias nos dois)",
 'maoCai': "  if (T === 'maoCai' && em('16') && Pp && t > 45.7) Object.assign(Pp.arms, ikRamo(-1, 160, 470, -1));   // [169] a mão esquerda de Elias ERGUIDA no fim do 16 (no começo do 17 ela está caída)",
 'poseSalta': "  if (T === 'poseSalta' && em('17') && Pp && t < 46.4) { const m = bracoPos(Pp.arms, 1).mao; Object.assign(Pp.arms, ikRamo(1, m[0] - POSE_U, m[1] - POSE_U, ramoDe(Pp.arms, 1))); }   // [regra 81 no LIMITE] a mão direita de Elias anda no corte 16 → 17",
 'surge': "  if (T === 'surge' && em('17') && t < 46.4 && cards.elias.m.visible) cards.elias.m.visible = false;   // [169] Elias some no começo do 17 e SURGE no meio do plano",
 'olhar': "  if (T === 'olhar' && em('05') && _pose.elias) { _pose.elias.look = 0; _pose.elias.cabeca = 0; }   // [169] o \"vê\" (12,55–12,9: _olhar do 05) que não vira",
 'arestaPorta': "  if (T === 'arestaPorta' && em('04')) quinaAtras('elias', PORTA_X + 1.0, MURO_Z + 0.72 + 0.03);   // [169] a QUINA do vão da PORTA DA CIDADE (à vista no 04) atrás da cabeça de Elias",
 'olhoCorte': "  if (T === 'olhoCorte' && em('16') && Pp && t < 43.89) Pp.e = 'calmo';   // [169] Elias de pálpebra caída ('calmo', família \"neutro\"?) no começo do 16 — ver testes.sh",
 'olhoSobrancelha': "  if (T === 'olhoSobrancelha' && _pose.viuva && ((em('01') && t > 2.55) || (em('02') && t < 2.97))) _pose.viuva.e = em('01') ? 'sad' : 'tired';   // [169] 'sad' no fim do 01 e 'tired' no começo do 02 (a mesma família \"triste\": a regra 81 deixa passar, o olho desenhado não)",
 'partidaCurta': "  if (T === 'partidaCurta' && em('08')) { const x = VP[0] + 0.5 * clamp((t - 20.3) / 3.9); mv('viuva', x, VP[1]); _partida = { viuva: proj(x, 1.0, VP[1])[0] }; }   // [169] a partida encurtada para 0,5 m (a câmera FIXA do 08)",
 'contraMao': "  if (T === 'contraMao' && em('08') && t > 20.4) { const P = viuvaP(t).p; mv('viuva', P[0] - 1.6 * (t - 20.4), P[1]); }   // [169] a viúva anda para a ESQUERDA no 08 (o caminho é para a direita, _anda.dir +1)",
 'segueFrente': "  if (T === 'segueFrente' && em('16') && t > 44.4) { _segue = { lider: 'elias', ks: ['viuva'], desde: 44.3 }; const P = cards.elias.m.position; mv('viuva', P.x - 0.85, P.z); }   // [169] (o estado forçado: a viúva na FRENTE de Elias, no 16: sem _anda, o caminho é para a esquerda)",
 'grupoPouco': "  if (T === 'grupoPouco' && em('25')) cards.filho.m.visible = false;   // [169] (o grupo de 3 do 25 pede 3 à vista: ficam 2)",
 'costas': "  if ((T === 'costas' || T === 'costasLimite') && em('08')) { const v = T === 'costas' ? 1.10 : COSTAS_LIM, x0 = viuvaP(20.3).p[0], f = tt => { const al = [x0 + 0.5 + v * (viuvaP(tt).p[0] - x0), 1.0, -3.9]; camAt(pos(al, 0, 6.6, 0.6), al, F_ABERTO, false); }; f(t); _camSpec = { a: 19.6, b: 21.4, f }; }   // [169] W1: a câmera do 08 ANDA mais rápido que a viúva (de costas na tela); e no LIMITE",
 'ruaVazia': "  if (T === 'ruaVazia' && em('27')) { _fimLugar = { ks: ['viuva', 'filho'] }; cards.filho.m.visible = false; }   // [V16, o estado forçado no 27] o menino some do último plano",
 'jumpCut78': "  if (T === 'jumpCut78' && em('02') && t < 3.2) { const al = [H_R[0] + JC78_DX, 1.3, H_R[1]]; camAt(pos(al, -3, 3.15, 0.1), al, 34, true); }   // [169] a câmera do FIM do 01 deslocada de lado no começo do 02 (o ramo 10–15% da regra 78; spec = true: no 1º quadro do plano nuvensDoPlano() repõe a câmera de _camSpec)",
 'maoAlta': "  if (T === 'maoAlta' && em('16') && Pp) { const P = cards.elias.m.position; mv('viuva', P.x + 0.55, P.z); mb0(); const B = poseCartao('viuva', 195, 470); Object.assign(Pp.arms, maoNoB('elias', 1, B)); _maoBraco.P = B; }   // [169] a viúva junto de Elias e a mão no ombro/pescoço dela (v 470 < 500)",
 'luzDois': "  if (T === 'luzDois' && em('09')) { const P = cards.elias.m.position; mv('viuva', P.x + 0.3, P.z - 0.3); cards.viuva.m.visible = true; }   // [169] a viúva posta DENTRO da coluna de luz sobre Elias (L2: luz para UM)",
 'pedraCabeca': None,
}
def shift(l, off, a, b):
    return re.sub(r'(?<![\w.])(\d+\.\d+)(?![\w])', lambda mm: (f"{float(mm.group(1)) + off:.2f}".rstrip('0').rstrip('.')) if a <= float(mm.group(1)) <= b else mm.group(1), l)
out = ["// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/169-viuva-sarepta/partes/testes.sh) — GERADO por partes/gerar_teste169.py a partir de p_teste153.js:",
       "//   os casos herdados levados para os planos de 169 (06 = Elias de perto, 15,5–15,9; 16 = Elias e a viúva, 44,5–44,8; 15 = Elias de perto, 41,0–41,6; 27 = a mãe e o filho, 73,0–74,4;",
       "//   os cortes 01 → 02, 05 → 06, 16 → 17), alguns com o estado forçado (a regra continua viva sem fonte, cesto, joelho, luz ou moeda nesta história) e os casos próprios [169] (S1–S9).",
       "//   SEM: luzCedo (o limite da janela da luz divina do 03 de 153; aqui não há luz divina) e os casos próprios de 153 (A1–A8: luz, altar, tenda, pedra, corda)."]
src_b = src[i0:i1]
blocos = []
for l in src_b[1:]:
    if blocos and (l.startswith('   ') or l.strip() == ''): blocos[-1].append(l)
    else: blocos.append([l])
out.append(src_b[0])
for B in blocos:
    m = re.search(r"T === '([A-Za-z0-9]+)'", B[0]); nm = m.group(1) if m else None
    if nm in DROP: continue
    if nm in ESPECIAIS:
        if ESPECIAIS[nm] is None: pass
        else: out.append(ESPECIAIS[nm]); continue
    if nm is None and 'const Jp = _pose.abrao' in B[0]:
        out.append("  const J = _pose.elias ? 'elias' : 'viuva', Jp = _pose[J], Pp = _pose.elias, D3p = _pose.viuva;   // [169] J = Elias onde ele está (06, 15, 16), a viúva no 01/02/27; D3p (o Ló de 153) = a viúva")
        continue
    e = re.findall(r"em\('(\w+)'\)", B[0])
    L = []
    for l in B:
        if e and e[0] in MAP:
            nv, off, a, b = MAP[e[0]]
            l = l.replace(f"em('{e[0]}')", f"em('{nv}')")
            if off: l = shift(l, off, a, b)
            if e[0] == '01': l = l.replace("Math.round(t * 30) === 45", "Math.round(t * 30) === 1245")
            if e[0] == '01': l = l.replace("t > 1)", "t > 41)").replace("desde: 0.8 }", "desde: 40.8 }").replace("chuvaTraco(t, 'abrao', 1.19,", "chuvaTraco(t, 'abrao', 41.19,")   # (só os TEMPOS: 0,9, 1,0 e 1,6 dos argumentos não são tempo)
            if e[0] == '13v': l = re.sub(r'(?<![\w.])34(?![\w.])', '44.5', l)   # (os 34 inteiros de 135 são tempos: t > 34, migalhas(t, 34, …))
        l = l.replace("cards.abrao", "cards[J]").replace("_pose.abrao", "_pose[J]").replace("'abrao'", "J").replace("_maos.abrao", "_maos[J]")
        l = l.replace("cards.lo", "cards.viuva").replace("'lo'", "'viuva'").replace("_maos.lo", "_maos.viuva").replace("_pose.lo", "_pose.viuva")
        l = l.replace("CARAV", "['viuva', 'filho']").replace("'sarai'", "'viuva'").replace("cards.cn1", "cards.filho")
        L.append(l)
    if nm == 'pedraCabeca':   # a rocha de 135 (PEDRA_G) trazida para trás de Elias no 06
        L = [x.replace("PEDRA_G.position.z += Pa.z - 3.0 - cc.z;", "PEDRA_G.position.z += Pa.z - 3.0 - cc.z;") for x in L]
    if nm == 'luzFraca': L = [x.replace("em('15')", "em('09')") for x in L]   # (a LUZ DO PAI pede a poça no CHÃO à vista: o 09, Elias de corpo inteiro)
    out += L
out.append(open(D + 'p_teste169_proprios.js', encoding='utf-8').read().rstrip('\n'))
out.append('}')
out.append("const SALTA_U = 43, POSE_U = 60, COSTAS_LIM = 1.045, JC78_DX = 0.13, JC78_LIM = 0.162;   // (os passos dos casos no LIMITE, acertados medindo: ver testes.sh)")
txt = '\n'.join(out) + '\n'
assert "'abrao'" not in txt and 'cards.abrao' not in txt and "'lo'" not in txt, [l for l in txt.split('\n') if "'abrao'" in l or "'lo'" in l][:3]
open(D + 'p_teste169.js', 'w', encoding='utf-8', errors='surrogateescape').write(txt); print(len(out))
