# [131] monta historias/131-mulher-adultera/main.js: a ESTRUTURA da 124-mateus16-chaves / 119-cananeia-mt15 (aprovadas: partes copiadas, pastas de origem intactas) sobre o
#   main.js aprovado da 107 (partes/base107.js, cópia fiel) + o pátio do templo de 117 + as partes [131] (elenco, as PEDRAS, os TRAÇOS no chão, os planos nos tempos
#   CONFERIDOS de 128_jesus-mulher-adultera, AUDIT e casos de teste próprios) + as regras de 128 (K3, M1 mão no peito, N1, C2, T2, olhos no corte)
#   python3 partes/montar.py   (rodar de qualquer lugar)
import os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
src = open(D + 'base107.js').read().split('\n')
L = lambda a, b: src[a - 1:b]
P = lambda n: open(D + n).read().rstrip('\n').split('\n')
chk = [(15, ''), (16, 'import * as THREE'), (584, '// ——— [107] ELENCO'), (612, 'const HD = '), (622, 'const arestaY0'), (887, 'const CITA = ['), (892, '];'),
       (1522, '// [107 · regras 15/99/111] TABELA'), (1526, '});'), (1527, '// [107 · W13] KEYS_I'), (1529, 'const FALA_W'), (1531, 'const KEYS = '), (1532, 'const CORTES'),
       (1533, 'const inicioPlano'), (1535, 'const DIR = '), (1683, '// ═════════ [107] posições'), (1786, 'const bocaCaminho2'), (1827, 'function render(t) {'),
       (1858, '  FONTE.visible = true;'), (1873, '  // efeitos presos'), (2131, '  }'), (2132, '  if (MOLDURA.visible) moldura(true);'),
       (2251, '  auditoria107(res, vis);'), (2402, '}'), (2403, 'const H_W'), (2404, "if (TESTE === 'keysBuraco')"), (2492, '}'), (2493, '// câmera parada de um close')]
for n, s in chk: assert src[n - 1].startswith(s), (n, src[n - 1][:70])
o = []
o += P('p_head.js'); o += L(15, 583)
o += P('p_elenco.js')
o += L(613, 622)
o += P('p_lugares.js')
o += L(623, 886)
o += ["const CITA = [",
      "  [0.04, 0.34, ['jesus']],               // \"jesus\" (tá de boa no templo)",
      "  [4.00, 4.27, ['am1', 'homem']],        // \"o povo\"",
      "  [6.61, 7.06, ['fa1']],                 // \"fariseus\"",
      "  [7.98, 8.31, ['mulher']],              // \"uma mulher\"",
      "  [19.14, 19.44, ['jesus']],             // \"jesus\" (não compra a treta)",
      "  [38.32, 38.91, ['jesus']],             // \"jesus\" (e ela)",
      "  [38.91, 39.39, ['mulher']],            // \"e ela\"",
      "  [40.84, 41.08, ['jesus']],             // \"ele\" (olha)",
      "  [44.63, 44.93, ['mulher']],            // \"e ela\"",
      "  [46.62, 46.90, ['jesus']],             // \"aí ele\"",
      "];"]
o += L(893, 1521)
o += ["// [131 · regras 15/99/111] TABELA DE LUMINÂNCIA: a MANHÃ no pátio do templo (o céu azul limpo de 117, a luz quente e baixa): normal, close, alto e o fim (mais quente)",
      "Object.assign(AMB, {",
      "  manha: { top: '#4f8fd6', hor: '#b8d4ee', hs: '#fff0dc', hg: '#7a6a50', hi: 1.25, kc: '#ffe6c0', ki: 1.0, luz: '#fff4e4', fog: '#eadcc4', nuv: '#ffffff' },",
      "  manhaC: { top: '#4f8fd6', hor: '#b8d4ee', hs: '#fff0dc', hg: '#7a6a50', hi: 1.45, kc: '#ffe6c0', ki: 1.15, luz: '#fff4e4', fog: '#eadcc4', nuv: '#ffffff' },",
      "  manhaA: { top: '#4f8fd6', hor: '#b8d4ee', hs: '#fff0dc', hg: '#7a6a50', hi: 1.3, kc: '#ffe6c0', ki: 1.05, luz: '#fff4e4', fog: '#eadcc4', nuv: '#ffffff' },",
      "  manhaF: { top: '#5a96d8', hor: '#c8dcee', hs: '#fff0d4', hg: '#7a6a50', hi: 1.35, kc: '#ffd9a6', ki: 1.1, luz: '#fff0dc', fog: '#f0dcc0', nuv: '#fff8ec' },",
      "});"]
o += P('keys.js')
o += ["// [131] instantes de AÇÃO (o homem para, o dedo aponta, o passo para o meio, as palmas, o sorriso torto, o olhar ao chão, a mão no chão, os olhos da mulher,",
      "//   as palmas do \"insistem\", de pé, a palma do \"quem\", os olhos na pedra, abaixa de novo, o climão, as pedras caem, as saídas, ergue o rosto, de pé, as palmas, o alívio)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [5.15, 7.6, 8.9, 10.75, 15.75, 17.2, 20.0, 21.25, 23.9, 25.3, 26.0, 26.8, 27.3, 28.4, 30.55, 31.48, 34.8, 35.25, 35.5, 36.0, 37.6, 37.85, 38.1, 41.35, 41.95, 43.85, 44.35, 45.2, 47.95, 48.85, 50.5, 51.85];",
      "const CORTES = [0, 2.30, 3.85, 5.65, 8.38, 10.25, 12.75, 14.42, 15.50, 16.35, 18.85, 23.12, 24.78, 26.45, 27.95, 29.45, 30.82, 33.55, 35.00, 37.45, 38.30, 40.60, 42.25, 44.45, 46.50, 49.35, 51.25];"]
o += L(1533, 1534)
o += ["const DIR = { entra: -1, sai: 1 };   // [regra 104] eles ENTRAM da direita para a esquerda e SAEM para a direita (o mesmo lado de onde vieram)"]
o += L(1536, 1786)
o += P('p_pos.js')
o += L(1787, 1858)
o += ["  FONTE.visible = false; BANCAS.visible = false; CAO.G.visible = false; MESA_G.visible = false; _cao = null; MIGALHAS.forEach(m => { m.userData.o = null; m.userData.mesa = false; }); _migReg = [];",
      "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;",
      "  _pedra = []; PEDRAS.forEach(m => m.visible = false); RISCO.visible = false; _escreve = null; _maoChao = null; _levantaJ = null; _anda131 = null; _climao = null; _perdoa = null;"]
o += L(1859, 1872)
o += P('p_render.js')
o += L(2132, 2250); o += ['  auditoria107(res, vis);', '  auditoria110(res, vis);', '  auditoria131(res, vis);']; o += L(2252, 2402)
o += P('p_audit.js')
o += L(2403, 2403)
o += ["if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 21.38) < 0.02); if (i >= 0) KEYS_I.splice(i, 1); }   // um buraco como o reprovado no v102 (uma palavra-chave sem proteção: \"escrevendo\")", '']
o += P('p_teste.js'); o += L(2493, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep("ora: !!p.ora, calice:", "ora: !!p.ora, solas: p.solas || false, calice:")
rep("oliveira(HX + 9.5, -4.5, 1.1);", "oliveira(HX + 14.0, -6.0, 1.1);")
rep("if (CAMA2D.m.visible && _cama) out.cama = { k: 'servo', e: _cama.p.e };", "if (CAMA2D.m.visible && _cama) out.cama = { k: 'filha', e: _cama.p.e };   // [110] o catre é a FILHA")
rep("const ea = A.cama ? A.cama.e : A.ks.servo && A.ks.servo.e, eb = Bs.cama ? Bs.cama.e : Bs.ks.servo && Bs.ks.servo.e;", "const ea = A.cama ? A.cama.e : A.ks.filha && A.ks.filha.e, eb = Bs.cama ? Bs.cama.e : Bs.ks.filha && Bs.ks.filha.e;")
rep("err.push(`EXPRESSÃO do servo salta no corte", "err.push(`EXPRESSÃO da filha salta no corte")
rep("function snapJC() { const out = { cena: _cena, foco: [..._foco], ks: {} };", "function snapJC() { const dc = cam.getWorldDirection(new THREE.Vector3()), out = { cena: _cena, foco: [..._foco], ks: {}, cy: Math.atan2(dc.x, -dc.z) * 180 / Math.PI };   // [revisão v111 · regra 78] o ÂNGULO da câmera (graus) entra no corte")
rep("    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);",
    "    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);\n    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, Δ ${Math.abs(((Bs.cy - A.cy + 540) % 360) - 180).toFixed(0)}° < 15°, tamanho ${(dAlt * 100).toFixed(0)}% e deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`);   // [revisão v111] o 08 → 09 reprovado: 10–12% de deslocamento com a mesma câmera")
rep("  add(scene, new THREE.Mesh(box(1.6, 0.07, 0.32), toon('#7a5434')), TX - 1.6, 2.1, -2.8, 0.02);   // a prateleira com dois jarros\n", "")
rep("  for (let i = 0; i < 2; i++) add(scene, new THREE.Mesh(cil(0.1, 0.13, 0.34 + 0.06 * i, 10), toon(['#c06a3a', '#b8885a'][i])), TX - 2.0 + i * 0.6, 2.3, -2.78, 0.015);\n", "")
rep("  add(scene, new THREE.Mesh(cil(0.05, 0.07, 1.0, 10), toon('#7a5434')), LAMP_T.x, 0.5, LAMP_T.z, 0.012);   // o suporte\n", "{ const LG = new THREE.Group(); LG.visible = false; scene.add(LG);   // [revisão v111 · regra 68] a prateleira e a lamparina de 105 saem do quarto (cortadas na borda dos planos 02/03/20/21)\n  add(LG, new THREE.Mesh(cil(0.05, 0.07, 1.0, 10), toon('#7a5434')), LAMP_T.x, 0.5, LAMP_T.z, 0.012);   // o suporte\n")
rep("  add(scene, new THREE.Mesh(elipG(0.13, 0.05, 0.08), toon('#b8743a')), LAMP_T.x, 1.02, LAMP_T.z, 0.012);\n", "  add(LG, new THREE.Mesh(elipG(0.13, 0.05, 0.08), toon('#b8743a')), LAMP_T.x, 1.02, LAMP_T.z, 0.012);\n")
rep("  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a' })), LAMP_T.x + 0.1, 1.11, LAMP_T.z, 0); }", "  add(LG, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a' })), LAMP_T.x + 0.1, 1.11, LAMP_T.z, 0); } }")
rep("  const [x, z, w, h, d, c] = CASA_C; casa(x, z, w, h, d, c);", "  { const [x, z, w, h, d, c] = CASA_C; add(scene, new THREE.Mesh(box(w, h, d), toon(c)), x, h / 2, z, 0.04); add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03); }   // [revisão v111 · regra 68] a casa da cananeia SEM as janelas pintadas (a fatia de janela na borda do 22)")
rep("const W = 1080, H = 1920, DUR = 61.04;   // áudio (60,24) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 56.63;   // [131] áudio (55,83) + respiro de 0,8 s do render.sh")
rep("const ALIANCA = ['21', '22'];", "const ALIANCA = [];   // [131] Deus não aparece nesta história: nenhuma luz divina em plano nenhum")
rep("|| _t < 50.3)) res.caixas.push('LUZ DIVINA fora da aliança (só em \"aliança eterna\" e \"misericórdias\")'); }", "|| true)) res.caixas.push('LUZ DIVINA nesta história (Deus não aparece: nenhuma)'); }")
rep("if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO de frente (regra 196: lê em pé)`); }",
    "if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO de frente (regra 196: lê em pé)`); }   // [110] o ajoelhar de perfil é conferido no V1 (auditoria110)")
rep("const mold = new THREE.MeshBasicMaterial({ color: '#b4a6ea', fog: false });", "const mold = new THREE.MeshBasicMaterial({ color: '#e8b850', fog: false });   // [110] DOURADA (a imagem dos cachorrinhos)")
rep("drawRobed(o, { ...p, semSombra: true }, ELENCO.servo)", "drawRobed(o, { ...p, semSombra: true }, ELENCO.filha)")
rep("!!est.p.manchas]);", "!!est.p.manchas, +(est.p.suorTesta || 0).toFixed(2)]);")
rep("morros(HX, -80, 6, 170); cidade(HX + 4, -30, 1.0, 40, true);",
    "morros(HX, -80, 6, 170); cidade(TORRES_HON ? HX + 4 : HX - 12, -30, 1.0, MURO_L, TORRES_HON, TORRES_HON);   // [revisão v111] o portão em HX − 12 (longe da rua), a muralha mais longa")
rep("const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;",
    "const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 476, 300), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;   /* [revisão v111 3] o contorno vai até a ponta da ORELHA (u 476), não só o rosto */")
rep("const PORTA_C = V3(HX - 2.3, 0, -1.48);", "const PORTA_C = V3(HX - 2.3, 0, -1.48);\nconst TORRES_HON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';\nconst MURO_L = new URLSearchParams(location.search).get('teste') === 'muroPonta' ? 64 : 130;   // [revisão v111 3 · regra 109] a muralha LONGA (as pontas fora de todo quadro); o caso muroPonta devolve a de 64 m (a ponta atrás da cabeça do d4 no 09)\n//   // [110 · regra 109] a muralha de Tiro SEM as torres (as quinas atravessavam as cabeças); só o caso de teste as devolve")
rep("const arestaY0 = (c, sz) => ", "const arestaY0 = (c, sz) => c.y0 !== undefined ? c.y0 : ")   # [131, de 117] as arestas do santuário e das colunas começam no topo do pódio
_ex = "    if (FAMILIA(a.e) !== FAMILIA(b.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regra 81)`);"
rep(_ex, _ex + "\n    else if (FECHA.includes(a.e) !== FECHA.includes(b.e)) err.push(`OLHOS de ${k} ${FECHA.includes(a.e) ? 'fechados → abertos' : 'abertos → fechados'} no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regras 81/188, a mesma família não basta: o olho DESENHADO muda)`);   // [131, de 128 rev 2]")
rep("anda: p.walk !== undefined && !p.sacode,", "anda: p.walk !== undefined && !p.sacode, walk: p.walk,")
# [131 · revisão 1 do v132] JC2: o jump cut medido no PERSONAGEM (o rosto desenhado na tela), com qualquer ângulo de câmera: o 09 → 10 reprovado (o mesmo cartão, no
#   mesmo x, só o chão girando) passava na JC herdada porque o ponto (300, 560) descia > 10% e a câmera girava > 15°
rep("    out.ks[k] = { e: po ? po.e : null, alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1], maos:",
    "    const Fr = rostoCartao(k), qr = proj(Fr.x, Fr.y, Fr.z);\n    out.ks[k] = { fx: qr[0], fy: qr[1], e: po ? po.e : null, alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1], maos:")
_jc = "    if (a.maos && b.maos) for (const i of [0, 1]) { const ma = a.maos[i], mb = b.maos[i], nome = i ? 'direita' : 'esquerda';"
rep(_jc, "    if (a.fx !== undefined && b.fx !== undefined && !err.some(e => e.startsWith(`JUMP CUT de ${k} `)) && dAlt < JC2_ALT && Math.abs(b.fx - a.fx) / 2 < JC2_X && Math.abs(b.fy - a.fy) / 2 < JC2_Y)\n      err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (JC2, o rosto: tamanho ${(dAlt * 100).toFixed(0)}% < ${JC2_ALT * 100}%, x ${(Math.abs(b.fx - a.fx) * 50).toFixed(0)}% < ${JC2_X * 100}%, y ${(Math.abs(b.fy - a.fy) * 50).toFixed(0)}% < ${JC2_Y * 100}% da tela, com qualquer ângulo de câmera)`);\n" + _jc)
   # [131, de 128] a FASE do passo desenhada fica no _pose
# [v132 rev 4] a regra S1 (altura 'equivalente de pé' de quem está sentado) SAIU: era afrouxamento (regra 64). A AUDIT mede a altura REAL na tela, (yTopo − yPe)/2,
#   para todos, sentados ou não
s += "\nif (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))
