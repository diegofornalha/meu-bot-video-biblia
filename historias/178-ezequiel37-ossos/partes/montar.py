# [178] monta historias/178-ezequiel37-ossos/main.js: a MESMA montagem da 146-ezequiel18-caminho APROVADA (v147; a 146 não é tocada) com as partes [178]
#   (p_head178.js, p_pos178.js, p_render178.js, p_audit178.js, p_teste178.js) no lugar das [146] de cabeçalho, tempos, plano e testes; as peças de 146 (o caminho,
#   a luz do Senhor, as regras CB1/GB1/G1/C1) continuam.   python3 partes/montar.py
# (o resto é a montagem de 146:)
# [146] monta historias/146-ezequiel18-caminho/main.js: a MESMA montagem da 142-isaias55-buscai (cópia desta pasta partes/, a 142 não é tocada) ← 132 APROVADA
#   (partes/base107.js, cópia fiel, + as partes [110]/[115]/[122] sem mudança: p_lugares.js, p_lugares122.js, p_pos.js, p_pos122.js, p_audit.js, p_audit122.js) + as partes
#   [146] (p_head146.js, p_elenco146.js, p_tempos146.js, p_pos146.js, p_render146.js, p_audit146.js, p_teste146.js) no lugar das [142].   python3 partes/montar.py
# (o resto é a montagem de 142:)
# [142] monta historias/142-isaias55-buscai/main.js: a MESMA montagem da 132-ezequiel33-atalaia APROVADA
# (o resto é a montagem de 132:)
# monta historias/132-ezequiel33-atalaia/main.js: a MESMA montagem da 127-jeremias20-fogo APROVADA (partes/base107.js, cópia fiel, + as partes [110]/[115]/[122] sem
#   mudança: p_lugares.js, p_lugares122.js, p_pos.js, p_pos122.js, p_audit.js, p_audit122.js) + as partes [132] (p_head132.js, p_elenco132.js, p_tempos132.js,
#   p_pos132.js, p_render132.js, p_audit132.js, p_teste132.js). As pastas de origem não são tocadas.   python3 partes/montar.py   (rodar de qualquer lugar)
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
o += P('p_head178.js'); o += L(15, 583)
o += P('p_elenco146.js')
o += L(613, 622)
o += P('p_lugares.js'); o += P('p_lugares122.js')
o += L(623, 886)
o += ["// [178 · regras 6/52] quem a frase CITA (inteiro, o rosto livre) — tempos do _timestamps.json da narração (partes/palavras.json)",
      "const CITA = [",
      "  [0.07, 0.48, ['ezequiel']],   // \"ezequiel (tá na dele)\"",
      "  [3.84, 4.08, ['ezequiel']],   // \"(vem sobre) ele\"",
      "  [5.20, 5.36, ['ezequiel']],   // \"(leva) ele\"",
      "  [10.44, 10.48, ['ezequiel']],   // \"(faz) ele (andar)\"",
      "  [13.49, 14.40, ['ezequiel']],   // \"filho do homem\"",
      "  [16.52, 16.96, ['ezequiel']],   // \"ezequiel (só manda)\"",
      "  [31.84, 32.24, ['ezequiel']],   // \"ezequiel (fala exatamente isso)\"",
      "  [40.12, 40.24, ['ezequiel']],   // \"ele (olha)\"",
      "  [52.40, 52.88, ['ezequiel']],   // \"ezequiel (obedece)\"",
      "  [59.04, 60.64, ['cort1', 'pv2']],   // \"(um) exército enorme\" (a fileira da frente)",
      "  [64.40, 65.44, ['cort1', 'pv2']],   // \"a casa de israel\"",
      "  [69.56, 69.92, ['pv2', 'am2']],   // \"(trazer) vocês\"",
      "  [72.72, 73.44, ['pv2']],   // \"(em) vocês\"",
      "];"]
o += L(893, 1521)
o += ["// [142/146 · regras 15/99/111/160] TABELA DE LUMINÂNCIA: a PRAÇA de Jerusalém (de 107) e o CAMINHO fora da cidade (o mesmo dia, o mesmo céu, a mesma luz em todos os planos)",
      "Object.assign(AMB, {",
      "  rua: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "});"]
o += P('keys.js')
o += ["// instantes de AÇÃO (a luz desce, chega, o vento leva, a poeira, anda, para, vira, olha os ossos, as palmas, acena, as ondas, o sopro, o sorriso, a palma,",
      "//   o barulho, o tremor, os ossos pulam, olha, nervos, carne, pele, acena, os ventos, sopra, fala, entra, vivem, levantam, de pé, viram gente, abaixa o rosto,",
      "//   balança a cabeça, a pedra rola, a porta abre, saem, a luz atrás, ergue, o broto)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = ACOES178;",
      "const CORTES = CORTES178;"]
o += L(1533, 1534)
o += ["const DIR = { leva: 1, anda: 1, volta: 1 };   // [178 · regra 104] o vento LEVA Ezequiel para a DIREITA (03), ele ANDA para a direita no vale (06) e a casa de Israel VOLTA para a terra pela direita (29)"]
#   // [146 · regra 104] no caminho o JUSTO se AFASTA da luz para a DIREITA (07, 08) e o ÍMPIO VOLTA para a ESQUERDA, para a luz (13, 24)"]
o += L(1536, 1786)
o += P('p_pos.js'); o += P('p_pos122.js'); o += P('p_pos146.js'); o += P('p_pos178.js')
o += L(1787, 1858)
o += ["  FONTE.visible = false; BANCAS.visible = false; CAO.G.visible = false; MESA_G.visible = true; _cao = null; MIGALHAS.forEach(m => { m.userData.o = null; m.userData.mesa = false; }); _migReg = [];",
      "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;",
      "  _parabola = false; _carrega = null; _semBronca = null; _cochicha = null; _semGraca = null; _arrepende = null; _festa = null; _ovProt = null; _pegaOv = null; MESA_RG.visible = false;"]
o += L(1859, 1872)
o += P('p_render178.js')
o += L(2132, 2250); o += ['  auditoria107(res, vis);', '  auditoria110(res, vis);', '  auditoria115(res, vis);', '  auditoria122(res, vis);', '  auditoria146(res, vis);', '  auditoria178(res, vis);']; o += L(2252, 2402)
o += P('p_audit.js'); o += P('p_audit122.js'); o += P('p_audit146.js'); o += P('p_audit178.js')
o += L(2403, 2403)
o += ["if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 18.321) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [178] um buraco como o reprovado no v102 (uma palavra-chave sem proteção: \"deus,\", 18,32)", '']
o += P('p_teste178.js'); o += L(2493, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
# ——— as trocas de 110/115/122 (as mesmas da montagem aprovada da 122) ———
rep("ora: !!p.ora, calice:", "ora: !!p.ora, solas: p.solas || false, calice:")
rep("  if (_fora) for (const c6 of CASAS_A)", "  if (_fora || _cena) for (const c6 of CASAS_A)")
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
rep("  const [x, z, w, h, d, c] = CASA_C; casa(x, z, w, h, d, c);", "  { const [x, z, w, h, d, c] = CASA_C; const bc = barro.clone(); bc.needsUpdate = true; bc.repeat.set(4, 1.3); add(scene, new THREE.Mesh(box(w, h, d), toon(c, { map: bc })), x, h / 2, z, 0.04);   /* [127 · revisão 1] a textura de BARRO do motor na parede (o fundo dos closes 12–14 era bege liso) */ add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03); }   // [revisão v111 · regra 68] a casa da cananeia SEM as janelas pintadas (a fatia de janela na borda do 22)")
rep("      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }",
    "      if (!(m.userData.feixe && _feixe && _feixe.k === k && _feixe.ms.includes(m) && m.position.clone().sub(cards[k].m.position).dot(cam.getWorldDirection(new THREE.Vector3())) > 0.01) && ((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }   // [122] a exceção aprovada de 108: o feixe DELE (feixeDesce), atrás do cartão, é a luz que desce sobre ele")
rep("const W = 1080, H = 1920, DUR = 61.04;   // áudio (60,24) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 80.40;   // [178] áudio (79,60) + respiro de 0,8 s do render.sh")
rep("  if (_cena.startsWith('14')) { const id = _cena, S = _estacaVista[id]", "  if (_cena.startsWith('14') && ESTACA.visible) { const id = _cena, S = _estacaVista[id]")   # [127] a estaca de 122 nunca aparece: a regra dela (o plano 14 de 122) só vale com ela à vista
rep("const ALIANCA = ['21', '22'];", "const ALIANCA = Array.from({ length: 32 }, (_, i) => String(i + 1).padStart(2, '0'));   // [178: os 32 planos] [146] a LUZ do Senhor (a presença no chão) é do LUGAR: todos os planos da praça e do caminho (regra 61); só nunca antes de \"deus\" (0,02)")
rep("|| _t < 50.3)) res.caixas.push('LUZ DIVINA fora da aliança (só em \"aliança eterna\" e \"misericórdias\")'); }", "|| _t < 0.02)) res.caixas.push('LUZ DIVINA fora dos planos do Senhor (antes de \"deus\", 0,02)'); }")
rep("if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO de frente (regra 196: lê em pé)`); }",
    "if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO (regra 196: ninguém senta nem ajoelha nesta história)`); }   // [127] a 122 só aceitava o ajoelhar de perfil; aqui ninguém ajoelha")
rep("const mold = new THREE.MeshBasicMaterial({ color: '#b4a6ea', fog: false });", "const mold = new THREE.MeshBasicMaterial({ color: '#e8b850', fog: false });   // [110] DOURADA (nunca à vista nesta história)")
rep("drawRobed(o, { ...p, semSombra: true }, ELENCO.servo)", "drawRobed(o, { ...p, semSombra: true }, ELENCO.filha)")
rep("!!est.p.manchas]);", "!!est.p.manchas, +(est.p.suorTesta || 0).toFixed(2)]);")
rep("cidade(AX, -26, 1.0, 40, TORRES_ON, TORRES_ON);", "cidade(AX, -26, 1.0, 60, TORRES_ON, TORRES_ON); scene.children.filter(m => m.isMesh && Math.abs(m.position.x - AX) < 0.01 && Math.abs(m.position.z + 25.26) < 0.1).forEach(m => m.visible = false);   // [146 · lições 'aberturas escuras sem contexto' / revisão de 142 'portão colado à luz'] o VÃO ESCURO do portão da praça fica FECHADO (o muro inteiro: nenhuma abertura escura em quadro nenhum);   // [146 · regra 68] a muralha da praça LONGA (de ponta a ponta do chão): a praça desta história fica 13 m à direita do portão e a ponta do muro nunca entra no quadro")
rep("morros(HX, -80, 6, 170); cidade(HX + 4, -30, 1.0, 40, true);",
    "morros(HX, -80, 6, 170); cidade(TORRES_HON ? HX + 4 : HX - 12, -30, 1.0, MURO_L, TORRES_HON, TORRES_HON);   // [revisão v111] o portão em HX − 12 (longe da rua), a muralha mais longa")
rep("const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;",
    "const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 476, 300), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;   /* [revisão v111 3] o contorno vai até a ponta da ORELHA (u 476), não só o rosto */")
rep("const PORTA_C = V3(HX - 2.3, 0, -1.48);", "const PORTA_C = V3(HX - 2.3, 0, -1.48);\nconst TORRES_HON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';\nconst MURO_L = 130;   // [revisão v111 3 · regra 109] a muralha LONGA (as pontas fora de todo quadro)\n//   // [110 · regra 109] a muralha de Tiro SEM as torres (as quinas atravessavam as cabeças); só o caso de teste as devolve")
rep("_juntas[k] = br.mao[0] - bl.mao[0]; }", "_juntas[k] = br.mao[0] - bl.mao[0]; }   /* [115 · revisão 1 · 4] as duas mãos nas PATAS da ovelha nos ombros (po.patas) também não */")
rep("&& !po.obede && !po.carta) _juntas", "&& !po.obede && !po.carta && !(po.patas && bl.mao[1] <= 560 && br.mao[1] <= 560)) _juntas")
rep("if (ak && al > 0.35 * ak) res.caixas.push(`${_pega.nome} grande demais", "if (ak && !_pega.animal && al > 0.35 * ak) res.caixas.push(`${_pega.nome} grande demais")
# ——— [127] ———
# (aviso do coordenador · revisões de 115/125) a borda INTERNA da moldura MEDIDA no render: 0,0445 (o 0,0257 herdado deixava o limite de 5% em ~3,3%). Nesta história a
#   moldura nunca aparece (nenhuma lembrança ou parábola), mas o valor fica certo
rep("function MOLD_IN() { return MOLDURA.visible ? 0.0257 : 0; }", "function MOLD_IN() { return MOLDURA.visible ? 0.0445 : 0; }   // [127] a borda interna medida no render (de 115/125)")
# [127] a MÃO NA BOCA é o desenho APROVADO maoBoca (035): o braço DIREITO desenhado é fixo (ombro 386,455 → cotovelo 446,572 → mão 326,380, descendo junto com a
#   cabeça no queixo). A AUDIT mede esse DESENHO (regra 188): o bracoPos devolve a geometria desenhada quando o cartão está com a maoBoca (arms.mb), e o braço conta
#   como o da FRENTE (por cima do rosto). O dedo da mão ESQUERDA (dedoE) também entra na pose auditada
rep("arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };", "arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12, ...(p.maoBoca ? { mb: p.maoBoca === true ? 1 : p.maoBoca, mbq: p.queixo || 0 } : {}) } };")
rep("dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null,", "dedo: !!p.dedo, dedoE: !!p.dedoE, maoBoca: !!p.maoBoca, blink: !!p.blink, frente: p.bracoFrente || (p.maoBoca ? 'd' : null),")
rep("_maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 }, sd).mao;",
    "_maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3, ...(p.maoBoca ? { mb: p.maoBoca === true ? 1 : p.maoBoca, mbq: p.queixo || 0 } : {}) }, sd).mao;")
rep("function bracoPos(p, side, desc = 0) { const sx = OMBRO[side],", "function bracoPos(p, side, desc = 0) { if (side > 0 && p.mb) { const k = Math.min(1, p.mb), d = 58 * Math.min(1, p.mbq || 0), a1 = p.armR, a2 = a1 + p.bendR, E0 = [386 + Math.sin(a1) * 120, 455 + Math.cos(a1) * 120], H0 = [E0[0] + Math.sin(a2) * 120, E0[1] + Math.cos(a2) * 120], L = (A, B, s) => [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s], seg = (A, M, B) => k < 0.5 ? L(A, M, k / 0.5) : L(M, B, (k - 0.5) / 0.5), E = seg(E0, [428, 588], [446, 572 + d]), Hh = seg(H0, [352, 552], [326, 380 + d]); return { sh: [386, 455 + d * k + desc], cot: [E[0], E[1] + desc], mao: [Hh[0], Hh[1] + desc] }; }   // [127] a maoBoca DESENHADA (k = 1: o desenho da [035]; 0 < k < 1: a animação de toon2, do braço do ik pela frente do corpo até a boca)\n  const sx = OMBRO[side],")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))
