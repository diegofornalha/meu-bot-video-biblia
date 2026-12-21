# [121] monta historias/121-marta-maria-lc10/main.js (cópia da 096 APROVADA, planos nos tempos de 118_maria-e-marta-recebem-jesus.mp3) a partir do main.js aprovado
#   da 096 (partes/base096.js, cópia fiel; a pasta 096 não é tocada) + as partes [121]:
#   p_head.js (cabeçalho), keys.js (palavras-chave, gerado por gerar_keys.py de tempos_121.json, gerado por corrigir_tempos.py), p_render.js (os 25 planos),
#   p_audit.js (regras 81/109/194/197/199 das histórias mais novas), p_teste.js (os casos que PRECISAM falhar)
#   python3 partes/montar.py   (rodar de qualquer lugar)
import os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
src = open(D + 'base096.js').read().split('\n')
L = lambda a, b: src[a - 1:b]
P = lambda n: open(D + n).read().rstrip('\n').split('\n')
chk = [(21, 'import * as THREE'), (24, 'const W = 1080'), (623, 'const CITA = ['), (634, '];'), (1131, '  auditoria096(res, vis);'), (1251, '// palavras-chave'), (1252, '//   nem a'), (1253, 'const KEYS_I = '),
       (1254, '// instantes de AÇÃO'), (1255, 'const KEYS = '), (1256, 'const CORTES'), (1579, '  const SJ = '), (1581, '  if (t < 2.85) {'), (1886, '  }'), (1888, '  if (MOLDURA.visible) moldura(true);'),
       (2013, '// casos que PRECISAM falhar'), (2014, 'function testeQuebra(T, t) {'), (2073, '}'), (2076, 'window.DUR = DUR;')]
for n, s in chk: assert src[n - 1].startswith(s), (n, src[n - 1][:70])
o = []
o += P('p_head.js'); o += [''] + L(21, 23)
o += ["const W = 1080, H = 1920, DUR = 52.15;   // áudio (51,35) + respiro de 0,8 s do render.sh"]
o += L(25, 622)
o += ["const CITA = [",
      "  [0.03, 0.33, ['marta']],     // \"marta tá na vida dela\"",
      "  [3.39, 3.71, ['jesus']],     // \"jesus entra na aldeia\"",
      "  [5.59, 5.78, ['marta']],     // \"e ela já puxa\"",
      "  [8.26, 8.58, ['maria']],     // \"maria vê\"",
      "  [8.71, 9.05, ['jesus']],     // \"… jesus\"",
      "  [9.90, 10.17, ['jesus']],    // \"aos pés dele\"",
      "  [13.10, 13.18, ['jesus']],   // \"que ele fala\"",
      "  [15.76, 16.18, ['marta']],   // \"só que marta tá girando\"",
      "  [21.94, 22.26, ['maria']],   // \"olhando pra maria\"",
      "  [24.94, 25.04, ['marta']],   // \"ela chega\"",
      "  [25.46, 25.78, ['jesus']],   // \"… em jesus\"",
      "  [30.78, 30.86, ['maria']],   // \"fala pra ela\"",
      "  [31.78, 31.96, ['jesus']],   // \"e jesus olha\"",
      "  [34.21, 35.48, ['marta']],   // \"marta, marta\"",
      "  [41.04, 41.16, ['jesus']],   // \"aí ele fecha\"",
      "  [42.24, 42.62, ['maria']],   // \"maria escolheu\"",
      "  [47.82, 48.10, ['marta']],   // \"o que marta faz\"",
      "];"]
o += L(635, 1131); o += ['  auditoria121(res, vis);']; o += L(1132, 1250)
o += P('keys.js')
o += ["// instantes de AÇÃO (a palma de Marta na porta e na sala, Maria vira e ajoelha, a palma de Jesus, a mão no peito, a panela pousa, os pratos, o olhar firme, Marta chega,",
      "//   a palma e o peito de Marta, a palma sobe, Jesus vira, a palma para Maria, a mão no peito, o balanço da cabeça, o rosto que baixa)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [6.12, 7.4, 8.85, 10.25, 11.8, 14.45, 18.9, 19.82, 20.2, 21.8, 25.3, 27.55, 29.0, 31.2, 32.35, 39.9, 42.7, 44.25, 47.6];",
      "const CORTES = [0, 2.66, 5.55, 6.85, 7.86, 8.70, 11.10, 13.70, 15.45, 18.10, 19.55, 20.62, 21.84, 23.02, 24.78, 26.60, 30.35, 31.60, 34.05, 36.15, 37.98, 39.25, 42.05, 43.80, 45.75, 48.95];",
      "// [121] o plano NOVO → o plano aprovado de 096 de onde vêm a câmera (CAMOV) e as poses (02 e 20 têm câmera própria: CAM01 e CAM19)",
      "const BASE_DE = { '01': '02P', '03': '02P', '04': '03', '05': '04', '06': '05', '07': '06', '08': '07', '09': '08', '10': '09', '11': '10', '12': '11', '13': '15', '14': '12', '15': '13',",
      "  '16': '14', '17': '15', '18': '16', '19': '17', '20': '18', '22': '20', '23': '21', '24': '22', '25': '23', '26': '26' };"]
o += L(1257, 1580)
o += P('p_render.js')
o += L(1887, 2012)
o += P('p_audit.js')
o += P('p_teste.js')
o += L(2074, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep("const casaCam = (t, a, b, al, y0, y1, d0, d1, dy0, dy1, fov = 40, fov1 = fov) => { const o = CAMOV[_cena.slice(0, 2)];",
    "const casaCam = (t, a, b, al, y0, y1, d0, d1, dy0, dy1, fov = 40, fov1 = fov) => { const o = CAMOV[BASE_DE[_cena.slice(0, 2)]];   // [121] a câmera do plano de 096 que este plano refaz")
rep("const GRUPO_PAL = [[2.32, 2.72, 'galera'], [63.56, 63.84, 'a gente']];", "const GRUPO_PAL = [[4.93, 5.53, 'discípulos']];   // [121]")
rep("W01.v * clamp(tt, 0, 2.85)", "W01.v * clamp(tt - 2.66, 0, 2.89)")
rep("let W01 = { ang: 0, v: 0.6, off: { jesus: [0, 0], d1: [-0.25, -0.95], d2: [-0.25, 0.95] } };", "let W01 = { ang: 0, v: 0.6, off: { jesus: [0, 0], d1: [-0.7, -0.95], d2: [-1.15, 0.95] } };   // [121 · regra 35] Jesus À FRENTE e os dois em profundidades diferentes (nada de fileira de três de frente)")
# [121 · regras 78/81/192] o retrato do corte leva a EXPRESSÃO (família) e o ÂNGULO da câmera (de 104 e 119)
rep("function snapJC() { const out = { cena: _cena, foco: [..._foco], ks: {} };",
    "function snapJC() { const dc = cam.getWorldDirection(new THREE.Vector3()), out = { cena: _cena, foco: [..._foco], ks: {}, cy: Math.atan2(dc.x, -dc.z) * 180 / Math.PI };   // [121 · de 119] o ÂNGULO da câmera (graus) entra no corte")
rep("    out.ks[k] = { alt: (qt[1] - qp[1]) / 2,", "    out.ks[k] = { e: po ? po.e : null, alt: (qt[1] - qp[1]) / 2,")
rep("    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);",
    "    if (FAMILIA(a.e) !== FAMILIA(b.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regra 81)`);   // [121 · de 101/104] a cara no corte é a mesma; a mudança acontece DENTRO do plano\n"
    "    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);\n"
    "    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, Δ ${Math.abs(((Bs.cy - A.cy + 540) % 360) - 180).toFixed(0)}° < 15°, tamanho ${(dAlt * 100).toFixed(0)}% e deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`);   // [121 · de 119]")
# [121 · regra 194, de 104] a COR DO ROSTO de cada cartão (as bochechas, lidas no quadro SEM brilhos) não muda > 15% no plano nem no corte
rep("const rostosTodos = () =>", """// [121 · regra 194, de 104] COR DO ROSTO constante: a média RGB das duas BOCHECHAS de cada cartão (u 300 ± 105, v 300 do desenho), lida no quadro SEM os brilhos;
//   variando mais de 15% dentro do plano (contra o 1º quadro em que a pessoa aparece) ou no CORTE (contra o último quadro do plano anterior) = ERRO
const _cor = {};
function corRostos() { const gl = R.getContext(), out = {}, vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  for (const [k] of vis) { const po = _pose[k] || {}, dv = po.aceno || 0; let s = [0, 0, 0], n = 0, ok = true;
    for (const sd of [-1, 1]) { const P = poseCartao(k, 300 + sd * 105 + (po.nega || 0), 300 + dv), q = proj(P.x, P.y, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.98 || Math.abs(q[1]) > 0.98) { ok = false; break; }
      if (atrasDeCartao(P, vis.filter(([o]) => o !== k))) { ok = false; break; }
      const px = Math.round((q[0] + 1) / 2 * W), py = Math.round((q[1] + 1) / 2 * H), b = new Uint8Array(4 * 9); gl.readPixels(px - 1, py - 1, 3, 3, gl.RGBA, gl.UNSIGNED_BYTE, b);
      for (let i = 0; i < b.length; i += 4) { s[0] += b[i]; s[1] += b[i + 1]; s[2] += b[i + 2]; n++; } }
    if (ok && n) out[k] = s.map(v => v / n); }
  return out; }
function checaCor(cores, r, t) { const dif = (a, b) => Math.max(...[0, 1, 2].map(i => Math.abs(a[i] - b[i]) / Math.max(b[i], 40)));
  for (const [k, c] of Object.entries(cores)) { const A = _cor[k];
    if (A && t - A.t > 0.001 && t - A.t < 0.05) {
      if (A.cena === r.cena) { const d = dif(c, A.c0); if (d > 0.15) r.caixas.push(`COR DO ROSTO de ${k} muda ${(d * 100).toFixed(0)}% dentro do plano (> 15%: pele/roupa nunca mudam de cor)`); _cor[k] = { ...A, t, c }; continue; }
      const d = dif(c, A.c); if (d > 0.15) r.caixas.push(`COR DO ROSTO de ${k} muda ${(d * 100).toFixed(0)}% no corte ${A.cena} → ${r.cena} (> 15%)`); }
    else if (A && Math.abs(t - A.t) <= 0.001) continue;
    _cor[k] = { cena: r.cena, t, c, c0: c }; } }
const rostosTodos = () =>""")
rep("_semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco), baseT = lumRosto(rostosTodos()); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco), comT = lumRosto(rostosTodos());",
    "_semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco), baseT = lumRosto(rostosTodos()), cores = corRostos(); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco), comT = lumRosto(rostosTodos());\n  checaCor(cores, r, t);")
rep("  '30': { yaw: -10, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },\n});", "  '30': { yaw: -10, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },\n});\nObject.assign(CAMOV, { '02P': { yaw: 0, ang: 4, D: 8, fov: 36, dx: 0.08, dz: 0 } });   // [121 · regra 109] a porta de Marta vista DE FRENTE (de lado, a −20°, o batente caía sobre a cabeça dela)\nObject.assign(CAMOV, { '26': { yaw: -25, ang: 45, D: 5.5, fov: 40, dx: -0.15, dz: 0 } });   // [121] o trio de lado esquerdo (Maria diante de Jesus, Marta à direita): os três inteiros no quadro vertical\nconst MS25 = [MS[0] - 0.4, MS[1]];   // [121] Marta no 25–26")
# [121 · regra 109] a porta escura do fundo da sala SAI (o batente descia até a cabeça de Maria no 06) e a JANELA SOBE 0,5 m (a moldura cruzava a cabeça de Marta no 11):
#   a borda de baixo dela (2,04 m) fica acima de qualquer cabeça, e a câmera alta a põe ainda mais acima na tela
rep("  add(scene, new THREE.Mesh(box(1.2, 2.2, 0.05), new THREE.MeshBasicMaterial({ color: '#4a2e1c' })), KX - 3.1, 1.1, -2.43, 0);   // a porta (vão escuro, sem folha), longe do estrado",
    "  /* [121 · regra 109] (a porta escura do fundo da sala saiu: o batente descia até a cabeça de Maria no plano 06) */")
rep("  add(scene, new THREE.Mesh(box(0.95, 0.72, 0.04), new THREE.MeshBasicMaterial({ color: '#fff2c8' })), KX + 1.05, 1.95, -2.43, 0);",
    "  add(scene, new THREE.Mesh(box(0.95, 0.72, 0.04), new THREE.MeshBasicMaterial({ color: '#fff2c8' })), KX + 1.05, JAN_Y, -2.43, 0);   // [121] JAN_Y = 2,45 (era 1,95)")
rep("KX + 1.05 + dx, 1.95 + dy, -2.4, 0.012);", "KX + 1.05 + dx, JAN_Y + dy, -2.4, 0.012);")
rep("const KX = -200, AX = 800, GX = 400;", "const KX = -200, AX = 800, GX = 400, JAN_Y = 2.45;")
# [121 · regra 197] a palma de Jesus para Maria (TU_JB) com o COTOVELO JUNTO do corpo: a mão sai para FORA do ombro (u 165) e o antebraço aponta para fora
#   (em u 236 o cotovelo ficava para fora da linha do ombro com a mão no meio do caminho: "mão na cintura")
rep("const TU_JB = { ...SOLTO_O, ...ikBaixo(-1, 236, 548), concha: 'e' };", "const _TJ = (new URLSearchParams(location.search).get('teste') || '').match(/^tujb_(\\d+)_(\\d+)$/);   // (só para a busca da pose: ?teste=tujb_u_v)\nconst TU_JB = { ...COLO_J, ...ikBaixo(-1, _TJ ? +_TJ[1] : 110, _TJ ? +_TJ[2] : 620), concha: 'e' };   /* (a mão DIREITA fica no colo, como no COLO_J: só a esquerda se move) */   /* [121 · regra 197] a palma BAIXA e para FORA do corpo (u 110, v 620), o cotovelo junto do corpo e o antebraço apontando para fora (era u 236, v 548: o cotovelo ficava para fora com a mão no meio do caminho, \"mão na cintura\") */")
rep("const jgL = k => gJ(COLO_J, TU_JB, k);", "const jgL = k => { k = clamp(k); const a = bracoPos(_angPad(COLO_J), -1).mao, b = bracoPos(_angPad(TU_JB), -1).mao, o = { ...COLO_J, ...ikRamo(-1, lerp(a[0], b[0], sm(k)), lerp(a[1], b[1], sm(k)), ramoDe(_angPad(TU_JB), -1)) }; if (k > 0.05) o.concha = 'e'; return o; };   /* [121 · regras 4/82/197] a palma para Maria pousa BAIXA (v 620): a mão ESQUERDA vai em linha reta do colo até lá (o cotovelo do MESMO lado do começo ao fim, regra 48), a direita fica no colo */")
# [v122] a CARA PRÓPRIA do v122 (cenário da casa de Marta, enquadramentos novos) e as regras próprias: partes/p122.py (substituições sobre o texto montado)
exec(open(D + 'p122.py').read())
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))
