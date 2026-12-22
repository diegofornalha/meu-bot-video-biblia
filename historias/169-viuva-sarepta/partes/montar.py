# [169] monta historias/169-viuva-sarepta/main.js (a estrutura APROVADA de 153-chamado-abraao, v154: as mesmas partes herdadas + as partes [169]: elenco, lugares, posições, os 27 planos, a AUDIT S1–S9 e os casos)
# [153] (de onde veio) monta historias/153-chamado-abraao/main.js (a estrutura APROVADA de 135-viuva-naim, v136, + as partes [153]: elenco, lugares, posições, os 23 planos, a AUDIT A1–A8 e os casos)
# [135] (de onde veio) monta historias/135-viuva-naim/main.js: a MESMA estrutura da 129-mateus16-cruz (APROVADA: as partes copiadas, a pasta de origem intacta) sobre o main.js
#   aprovado da 107 (partes/base107.js, cópia fiel) + as partes [135] (a PADIOLA = o catre 2D de 105 em p_padiola.js, as posições, os 17 planos nos tempos CONFERIDOS
#   de 132_filho-viuva-naim, a AUDIT e os casos de teste próprios) + as regras de 127-jeremias20-fogo (MÃO SALTA, BRAÇOS EM W, PUNHOS EM W: p_audit127.js copiado).
#   python3 partes/montar.py   (rodar de qualquer lugar)
import os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
src = open(D + 'base107.js').read().split('\n')
L = lambda a, b: src[a - 1:b]
P = lambda n: open(D + n).read().rstrip('\n').split('\n')
chk = [(15, ''), (457, '  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03'), (458, '// ═════════ [084 · regras 1/2/53/57/178] o CATRE'), (502, '// ——— a CASA DO CENTURIÃO'), (16, 'import * as THREE'), (584, '// ——— [107] ELENCO'), (612, 'const HD = '), (622, 'const arestaY0'), (887, 'const CITA = ['), (892, '];'),
       (1522, '// [107 · regras 15/99/111] TABELA'), (1526, '});'), (1527, '// [107 · W13] KEYS_I'), (1529, 'const FALA_W'), (1531, 'const KEYS = '), (1532, 'const CORTES'),
       (1533, 'const inicioPlano'), (1535, 'const DIR = '), (1683, '// ═════════ [107] posições'), (1786, 'const bocaCaminho2'), (1827, 'function render(t) {'),
       (1858, '  FONTE.visible = true;'), (1873, '  // efeitos presos'), (2131, '  }'), (2132, '  if (MOLDURA.visible) moldura(true);'),
       (2251, '  auditoria107(res, vis);'), (2402, '}'), (2403, 'const H_W'), (2404, "if (TESTE === 'keysBuraco')"), (2492, '}'), (2493, '// câmera parada de um close')]
for n, s in chk: assert src[n - 1].startswith(s), (n, src[n - 1][:70])
o = []
o += P('p_head169.js'); o += L(15, 457); o += P('p_padiola.js'); o += L(502, 583)
o += P('p_elenco.js'); o += P('p_elenco169.js')
o += L(613, 622)
o += P('p_lugares.js'); o += P('p_lugares169.js')
o += L(623, 886)
o += ["// [169 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_169.json)",
      "const CITA = [",
      "  [0.29, 0.53, ['viuva']],                 // \"viúva\"",
      "  [5.29, 6.13, ['viuva', 'filho']],        // \"ela e o filho\"",
      "  [10.37, 10.76, ['elias']],               // \"elias\"",
      "  [12.78, 13.02, ['viuva']],               // \"(vê) ela\"",
      "  [37.99, 38.43, ['filho']],               // \"(meu) filho\"",
      "  [41.15, 41.66, ['elias']],               // \"e ele\" (o corte 14 → 15 em 40,6: ele já está no 15)",
      "  [57.68, 57.96, ['viuva']],               // \"ela (acredita)\"",
      "  [66.72, 67.36, ['elias', 'viuva', 'filho']],   // \"os três\"",
      "];"]
o += L(893, 1521)
o += ["// [110 · regras 15/99/111] TABELA DE LUMINÂNCIA: a rua de Tiro (de 105: cafar), o quarto da filha (de 105) e o dourado da imagem dos cachorrinhos (lembraQ)",
      "Object.assign(AMB, {",
      "  cafar: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  cafarC: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.45, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  cafarW: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.08, kc: '#fff0d4', ki: 0.86, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  quarto: { top: '#1a2050', hor: '#3a4878', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.5, kc: '#ffc890', ki: 1.7, luz: '#fff4e8', fog: '#3a2a20', nuv: '#5a4a60' },",
      "  cafarP: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.9, kc: '#fff0d4', ki: 1.5, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  quartoA: { top: '#1a2050', hor: '#3a4878', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.15, kc: '#ffc890', ki: 1.45, luz: '#fff4e8', fog: '#3a2a20', nuv: '#5a4a60' },",
      "  lembraQ: { top: '#c0904c', hor: '#f0d8a0', hs: '#ffe8c0', hg: '#8a6a40', hi: 2.4, kc: '#ffd890', ki: 1.6, luz: '#fff0d8', fog: '#e8d0a0', nuv: '#fff4e0' },",
      "  ceuClaro: { top: '#eef6ff', hor: '#f6fafd', hs: '#fff4e8', hg: '#8a7a58', hi: 2.2, kc: '#fff0d8', ki: 1.9, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },   // [169 rev 2] (S6/regras 15/23) a passagem do dia SÓ por tons claros: azul → azul-claro → creme → dourado; a volta por creme/azul-claro da manhã (sem lilás/magenta)",
      "  ceuCreme: { top: '#fff9ec', hor: '#fffaf0', hs: '#fff2e4', hg: '#8a7856', hi: 2.2, kc: '#ffeed4', ki: 1.9, luz: '#fff6ea', fog: '#f2dcbc', nuv: '#fffaf2' },",
      "  ceuDourado: { top: '#f8d896', hor: '#ffecc4', hs: '#fff0de', hg: '#8a7654', hi: 2.15, kc: '#ffead0', ki: 1.85, luz: '#fff4e6', fog: '#f2dab4', nuv: '#fff4e4' },   // (a tarde dourada CLARA: nada de laranja de pôr do sol)",
      "  manhaCreme: { top: '#fffbf2', hor: '#fffcf6', hs: '#fff4e8', hg: '#8a7a58', hi: 2.2, kc: '#fff0d8', ki: 1.9, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },",
      "  manhaClaro: { top: '#f0f8ff', hor: '#f8fbfd', hs: '#fff4e6', hg: '#8a7a58', hi: 2.2, kc: '#fff0d8', ki: 1.9, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },",
      "});"]
o += P('keys.js')
o += ["// [169] instantes de AÇÃO (Elias vira para ela, ela pega o feixe, a palma do pedido, a partida, a virada, o feixe pousado, a palma do 'não', o pote erguido e inclinado,",
      "//   o olhar para a botija, o pote devolvido, o olhar para o filho, as palmas de Elias, a mão no peito, o rosto para o céu, o sim, o pão na chapa, a botija inclinada, o fio que chega, a mordida)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [12.7, 12.95, 13.35, 17.0, 19.75, 21.7, 26.45, 28.3, 30.2, 31.25, 32.1, 33.1, 34.95, 37.6, 41.5, 44.7, 47.9, 55.2, 57.95, 59.15, 62.2, 63.0, 64.9, 65.38, 66.12, 67.3, 67.46];",
      "const CORTES = [0, 2.77, 5.07, 9.5, 12.5, 14.15, 16.7, 19.6, 21.4, 25.65, 29.3, 30.93, 34.3, 38.75, 40.6, 43.69, 45.92, 48.65, 50.7, 54.77, 56.46, 59.95, 61.95, 64.04, 66.65, 69.63, 72.07];"]
o += L(1533, 1534)
o += ["const DIR = { segue: 1 };   // [169] Elias chega da esquerda e a viúva parte para a DIREITA (para casa): a partida (D) e a W2 de 129 (_anda.dir)"]
o += L(1536, 1786)
o += P('p_pos.js'); o += P('p_pos169.js')
o += L(1787, 1858)
o += ["  FONTE.visible = false; BANCAS.visible = false; CAO.G.visible = false; MESA_G.visible = false; PEDRA_G.visible = false; _cao = null; MIGALHAS.forEach(m => { m.userData.o = null; m.userData.mesa = false; }); _migReg = [];",
      "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;",
      "  _naoConta = null; _luzPai = null; _serioJ = null; _metafora = false; _moedas = null; _anda = null; _maoBraco = null; _recua = null; _segue = null;",
      "  _luzDeus = null; _luzChao = null; _altar = null; _tenda = null; _caminho = null; _peles = null; _reage = null; _pedra = null; _segObj = null; _pousa = []; _pote = null; _fio = null; _diaCeu = null;",
      "  _padiola = null; _encosta = null; _luzJovem = null; _maosDadas = null; _senta = null; _corre = null; _temor = null; _padInteira = false; _fimLugar = null;"]
o += L(1859, 1872)
o += P('p_render169.js')
o += L(2132, 2250); o += ['  auditoria107(res, vis);', '  auditoria110(res, vis);', '  auditoria129(res, vis);', '  auditoria135(res, vis);', '  auditoria169(res, vis);']; o += L(2252, 2402)
o += P('p_audit.js'); o += P('p_audit135.js'); o += P('p_audit169.js')
o += L(2403, 2403)
o += ["if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 58.861) < 0.02); if (i >= 0) KEYS_I.splice(i, 1); }   // um buraco como o reprovado no v102 (uma palavra-chave sem proteção: \"faz\")", '']
o += P('p_teste169.js'); o += L(2493, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep("ora: !!p.ora, calice:", "ora: !!p.ora, solas: p.solas || false, calice:")
rep("oliveira(HX + 9.5, -4.5, 1.1);", "oliveira(HX + 20.5, -6.0, 1.1); /* [135] a oliveira longe de onde ficam os discípulos (12: a copa atrás das cabeças) */")
rep("const CASA_C = [HX - 0.6, -3.6, 9.0, 2.9, 4.2, '#ead6b0'];", "const CASA_C = [HX - 8.6, -3.6, 9.0, 2.9, 4.2, '#ead6b0'];   // [135] a casa de 105 8 m para a esquerda: a quina da frente passava atrás da cabeça da mãe no 02 (regra 109)")
rep("if (CAMA2D.m.visible && _cama) out.cama = { k: 'servo', e: _cama.p.e };", "if (CAMA2D.m.visible && _cama && !_cama.vazio) out.cama = { k: 'jovem', e: _cama.p.e };   // [135] a padiola é o JOVEM (vazia, não tem rosto)")
rep("const ea = A.cama ? A.cama.e : A.ks.servo && A.ks.servo.e, eb = Bs.cama ? Bs.cama.e : Bs.ks.servo && Bs.ks.servo.e;", "const ea = A.cama ? A.cama.e : A.ks.jovem && A.ks.jovem.e, eb = Bs.cama ? Bs.cama.e : Bs.ks.jovem && Bs.ks.jovem.e;")
rep("err.push(`EXPRESSÃO do servo salta no corte", "err.push(`EXPRESSÃO do jovem salta no corte")
rep("function snapJC() { const out = { cena: _cena, foco: [..._foco], ks: {} };", "function snapJC() { const dc = cam.getWorldDirection(new THREE.Vector3()), out = { cena: _cena, foco: [..._foco], ks: {}, cy: Math.atan2(dc.x, -dc.z) * 180 / Math.PI };   // [revisão v111 · regra 78] o ÂNGULO da câmera (graus) entra no corte")
rep("    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);",
    "    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);\n    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, Δ ${Math.abs(((Bs.cy - A.cy + 540) % 360) - 180).toFixed(0)}° < 15°, tamanho ${(dAlt * 100).toFixed(0)}% e deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`);   // [revisão v111] o 08 → 09 reprovado: 10–12% de deslocamento com a mesma câmera")
rep("  add(scene, new THREE.Mesh(box(1.6, 0.07, 0.32), toon('#7a5434')), TX - 1.6, 2.1, -2.8, 0.02);   // a prateleira com dois jarros\n", "")
rep("  for (let i = 0; i < 2; i++) add(scene, new THREE.Mesh(cil(0.1, 0.13, 0.34 + 0.06 * i, 10), toon(['#c06a3a', '#b8885a'][i])), TX - 2.0 + i * 0.6, 2.3, -2.78, 0.015);\n", "")
rep("  add(scene, new THREE.Mesh(cil(0.05, 0.07, 1.0, 10), toon('#7a5434')), LAMP_T.x, 0.5, LAMP_T.z, 0.012);   // o suporte\n", "{ const LG = new THREE.Group(); LG.visible = false; scene.add(LG);   // [revisão v111 · regra 68] a prateleira e a lamparina de 105 saem do quarto (cortadas na borda dos planos 02/03/20/21)\n  add(LG, new THREE.Mesh(cil(0.05, 0.07, 1.0, 10), toon('#7a5434')), LAMP_T.x, 0.5, LAMP_T.z, 0.012);   // o suporte\n")
rep("  add(scene, new THREE.Mesh(elipG(0.13, 0.05, 0.08), toon('#b8743a')), LAMP_T.x, 1.02, LAMP_T.z, 0.012);\n", "  add(LG, new THREE.Mesh(elipG(0.13, 0.05, 0.08), toon('#b8743a')), LAMP_T.x, 1.02, LAMP_T.z, 0.012);\n")
rep("  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a' })), LAMP_T.x + 0.1, 1.11, LAMP_T.z, 0); }", "  add(LG, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a' })), LAMP_T.x + 0.1, 1.11, LAMP_T.z, 0); } }")
rep("  const [x, z, w, h, d, c] = CASA_C; casa(x, z, w, h, d, c);", "  { const [x, z, w, h, d, c] = CASA_C; add(scene, new THREE.Mesh(box(w, h, d), toon(c)), x, h / 2, z, 0.04); add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03); }   // [revisão v111 · regra 68] a casa da cananeia SEM as janelas pintadas (a fatia de janela na borda do 22)")
rep("const W = 1080, H = 1920, DUR = 61.04;   // áudio (60,24) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 74.96;   // [169] áudio (74,16) + respiro de 0,8 s do render.sh")
rep("const ALIANCA = ['21', '22'];", "const ALIANCA = {};   // [169] a narração não cita Deus: NENHUM plano com luz divina (qualquer luz divina = ERRO)")
rep("|| _t < 50.3)) res.caixas.push('LUZ DIVINA fora da aliança (só em \"aliança eterna\" e \"misericórdias\")'); }", "|| _t < ALIANCA[_cena.split(' ')[0]])) res.caixas.push('LUZ DIVINA fora das falas de Deus (só nos planos ' + Object.keys(ALIANCA).join('/') + ', depois do começo de cada um)'); }")
rep("if (divina && (!ALIANCA.some(c => _cena.startsWith(c))", "if (divina && (!(_cena.split(' ')[0] in ALIANCA)")
rep("|| _tracos.some(m => m.visible);   /*", "|| _tracos.some(m => m.visible) || (POOLS.d || []).some(m => m.visible && m.material.opacity > 0.02);   /* [153] o pool 'd' (a luz pela borda) também */ /*")
rep("if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO de frente (regra 196: lê em pé)`); }",
    "if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO de frente (regra 196: lê em pé)`); }   // [110] o ajoelhar de perfil é conferido no V1 (auditoria110)")
rep("const mold = new THREE.MeshBasicMaterial({ color: '#b4a6ea', fog: false });", "const mold = new THREE.MeshBasicMaterial({ color: '#e8b850', fog: false });   // [110] DOURADA (a imagem dos cachorrinhos)")
rep("morros(HX, -80, 6, 170); cidade(HX + 4, -30, 1.0, 40, true);",
    "morros(HX, -80, 6, 170); cidade(TORRES_HON ? HX + 4 : HX - 12, -30, 1.0, MURO_L, TORRES_HON, TORRES_HON);   // [revisão v111] o portão em HX − 12 (longe da rua), a muralha mais longa")
rep("const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;",
    "const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 476, 300), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;   /* [revisão v111 3] o contorno vai até a ponta da ORELHA (u 476), não só o rosto */")
rep("const PORTA_C = V3(HX - 2.3, 0, -1.48);", "const PORTA_C = V3(HX - 10.3, 0, -1.48);   // [135] a porta vai junto com a casa\nconst TORRES_HON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';\nconst MURO_L = new URLSearchParams(location.search).get('teste') === 'muroPonta' ? 64 : 130;   // [revisão v111 3 · regra 109] a muralha LONGA (as pontas fora de todo quadro); o caso muroPonta devolve a de 64 m (a ponta atrás da cabeça do d4 no 09)\n//   // [110 · regra 109] a muralha de Tiro SEM as torres (as quinas atravessavam as cabeças); só o caso de teste as devolve")
_ex = "    if (FAMILIA(a.e) !== FAMILIA(b.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regra 81)`);"
rep(_ex, _ex + "\n    else if (FECHA.includes(a.e) !== FECHA.includes(b.e)) err.push(`OLHOS de ${k} ${FECHA.includes(a.e) ? 'fechados → abertos' : 'abertos → fechados'} no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regras 81/188, a mesma família não basta: o olho DESENHADO muda)`);   // [128 rev 2 → 129]")
rep("  return err; }\n\n// ═════════ [107] AUDIT própria", "  err.push(...olhoCorte(A, Bs));   // [129 revisão 2] o olho DESENHADO (pálpebra e sobrancelha) é o mesmo dos dois lados do corte\n  return err; }\n\n// ═════════ [107] AUDIT própria")
rep("  if (!cv && _t >= 13.36 && _t < 13.97) res.caixas.push('ESQUIFE fora do quadro em \"carregando o esquife\" (regra 62)');", "  if (!cv && ESQ_JAN && _t >= ESQ_JAN[0] && _t < ESQ_JAN[1]) res.caixas.push('ESQUIFE fora do quadro em \"carregando o esquife\" (regra 62)');")
rep("  if (cv && (_padInteira || (_t >= 13.36 && _t < 13.97)))", "  if (cv && (_padInteira || (ESQ_JAN && _t >= ESQ_JAN[0] && _t < ESQ_JAN[1])))")
rep("const _padAnt135 = {};", "const _padAnt135 = {}, ESQ_JAN = null;   // [153] a janela de \"carregando o esquife\" (13,36–13,97) era da narração de 135: aqui não há esquife")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))
