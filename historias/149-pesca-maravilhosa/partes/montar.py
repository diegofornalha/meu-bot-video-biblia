# [149 · v150] monta historias/149-pesca-maravilhosa/main.js: a estrutura da 114 (aprovada no v115: o lago, o barco, as poses e a auditoria inteira) replanificada para a
#   narração 146_pesca-maravilhosa (Lucas 5,1–11) + as redes, os peixes e o 2º barco de 054 (a mesma história, aprovada)
# monta historias/111-jesus-anda-aguas/main.js a partir do main.js aprovado da 107 (partes/base107.js, cópia fiel) + as partes [111]
#   python3 partes/montar.py   (rodar de qualquer lugar). As trocas genéricas de 110 (solas, regra 78 no corte, ARESTA até a orelha) entram com rep().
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
      "  [0.08, 0.33, ['pedro']],     // \"simão tá só o pó\"",
      "  [7.92, 8.23, ['jesus']],     // \"jesus chega\"",
      "  [8.66, 9.14, ['a1', 'velho']],   // \"a multidão\"",
      "  [12.34, 12.70, ['pedro']],   // \"no do simão\"",
      "  [19.66, 20.00, ['pedro']],   // \"vira pro simão\"",
      "  [22.98, 23.24, ['pedro']],   // \"e simão fica tipo\"",
      "  [30.00, 30.28, ['pedro', 'd1']],   // \"eles lançam\"",
      "  [34.40, 34.52, ['pedro', 'd1']],   // \"eles fazem sinal\"",
      "  [40.42, 40.76, ['pedro']],   // \"simão vê\"",
      "  [42.76, 43.10, ['jesus', 'pedro']],   // \"aos pés de jesus\"",
      "  [48.92, 49.86, ['d3', 'd4']],   // \"tiago e joão\"",
      "  [51.30, 51.62, ['jesus']],   // \"aí jesus\"",
      "  [56.76, 56.88, ['d3', 'd4']],   // \"e eles encostam\" (no quadro: Tiago e João encostando o barco deles)",
      "  [59.90, 60.24, ['jesus']],   // \"atrás dele\"",
      "];"]
o += L(893, 1521)
o += ["// [149 · regras 15/99/111/160/172] TABELA DE LUMINÂNCIA: um lugar e uma hora só (a beira e a água funda do lago, de MANHÃ, céu azul → azul-claro, sem laranja:",
      "//   nada de faixa cinza no céu); o 'tardeL' aprovado da 114 serve a todos os planos (nenhum corte muda a luz: regra 15)",
      "Object.assign(AMB, {",
      "  tardeL: { top: '#3552a8', hor: '#a6b6e6', hs: '#ffe4cc', hg: '#5a5048', hi: 1.2, kc: '#ffd0a8', ki: 1.0, luz: '#f8eee6', fog: '#8a98c8', nuv: '#e0d8f0' },",
      "});"]
o += P('keys.js')
o += ["// [149] instantes de AÇÃO (pescar, mãos VAZIAS, LAVANDO, CHEGA, APERTA, OLHA, ENTRA, MANDA, AFASTA, ENSINANDO, VIRA, JOGA, mestre, NADA, EU VOU, LANÇAM, PEIXE,",
      "//   RASGAR, SINAL, CORRENDO, ENCHENDO, AFUNDANDO, VÊ, DESABA, se afasta, PEGA geral, tiago e joão, SEGURA, não tenha medo, PESCAR GENTE, ENCOSTAM, LARGAM, VÃO ATRÁS)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [1.32, 3.30, 5.2, 8.2, 9.2, 10.7, 11.8, 12.9, 13.5, 15.2, 19.4, 21.9, 24.3, 26.5, 29.1, 30.4, 32.0, 33.6, 34.7, 36.0, 37.3, 39.5, 40.8, 41.5, 44.6, 47.7, 49.0, 51.8, 53.5, 55.6, 57.1, 58.7, 59.6];",
      "const CORTES = [0, 2.68, 4.11, 7.80, 8.66, 10.45, 11.50, 13.30, 14.96, 16.40, 18.30, 20.70, 22.85, 27.25, 29.95, 31.70, 33.00, 34.30, 35.75, 36.95, 40.35, 41.40, 43.55, 46.95, 48.50, 50.80, 53.20, 55.35, 56.70, 58.55, 59.45, 61.75];"]
o += L(1533, 1534)
o += ["const DIR = { segue: 1 };   // [149 · regra 104] quem SEGUE Jesus (24) vai da esquerda para a direita"]
o += L(1536, 1786)
o += P('p_pos.js')
o += L(1787, 1858)
o += ["  FONTE.visible = false; BANCAS.visible = false; BARCO.visible = false; BARCO2.visible = false; ONDA_F.visible = false; ONDA_1.visible = false; ESPUMA_C.visible = false; ONDAS.forEach(G => G.visible = false); VENTOS.forEach(m => m.visible = false); RESP.forEach(m => m.visible = false); JATO_A.forEach(m => m.visible = false); ANEIS.forEach(m => m.visible = false); _ai = 0;",
      "  for (const k in NO_BARCO) delete NO_BARCO[k]; Object.assign(NO_BARCO, NO_B0); _bc = { x: XN, z: ZN, hv: 0, pt: 0, rl: 0 }; for (const k in NO_BARCO2) delete NO_BARCO2[k]; Object.assign(NO_BARCO2, NO_B2); _bc2 = { x: XN, z: ZN - 2.6, hv: 0, pt: 0, rl: 0 };",
      "  _sobreAgua = []; _cestoPao = null; _pegaPunho = null; _afunda = null; _segPunho = null; _ventoPara = null; _ajoelha = null; _medo = []; _fantasma = false; _ondaH = null; _pes = false; _passa = [];",
      "  DISCO.visible = false; SACO.visible = false; RASGO.visible = false; CORDA.visible = false; MONTE_A.visible = false; SALTA.forEach(f => f.visible = false); SPLASH.forEach(m => m.visible = false); _spi = 0;",
      "  for (const G of [BARCO, BARCO2]) G.userData.pilhas.forEach(P => { P.visible = false; P.scale.set(1, 1, 1); });",
      "  _lanca = null; _aponta2 = null; _afundaB = null; _enche = null; _aosPes = null; _larga = null; _aperta = null; _rasga = null;"]
o += L(1859, 1872)
o += P('p_render.js')
o += L(2132, 2250); o += ['  auditoria107(res, vis);', '  auditoria111(res, vis);', '  auditoria149(res, vis);']; o += L(2252, 2402)
o += P('p_audit.js')
o += L(2403, 2403)
o += ["if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 55.461) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [149] um buraco como o reprovado no v102 (\"pescar\", 55,46, sem proteção)", '']
o += P('p_teste.js'); o += L(2493, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep("ora: !!p.ora, calice:", "ora: !!p.ora, solas: p.solas || false, rede: p.rede || false, redeFundo: p.redeFundo, calice:")   # [149] a rede desenhada entra no _pose (AUDIT P1/P6/P7)
rep("function snapJC() { const out = { cena: _cena, foco: [..._foco], ks: {} };", "function snapJC() { const dc = cam.getWorldDirection(new THREE.Vector3()), out = { cena: _cena, foco: [..._foco], ks: {}, cy: Math.atan2(dc.x, -dc.z) * 180 / Math.PI };   // [de 110 · regra 78] o ÂNGULO da câmera (graus) entra no corte")
rep("    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);",
    "    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);\n    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, Δ ${Math.abs(((Bs.cy - A.cy + 540) % 360) - 180).toFixed(0)}° < 15°, tamanho ${(dAlt * 100).toFixed(0)}% e deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`);   // [de 110 · regra 78]")
rep("const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;",
    "const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 476, 300), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;   /* [de 110 · regra 109] o contorno vai até a ponta da ORELHA (u 476) */")
rep("const W = 1080, H = 1920, DUR = 61.04;   // áudio (60,24) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 66.15;   // [149] áudio 146_pesca-maravilhosa (65,35) + respiro de 0,8 s do render.sh")
rep("if (b.cot[1] < 470 && b.mao[1] > b.cot[1] + 15) q[k + sd] = 1;", "if (b.cot[1] < b.sh[1] + 41 && b.mao[1] > b.cot[1] + 15) q[k + sd] = 1;   /* [v115 rev 1 · regras 132/176] o cotovelo medido contra o OMBRO do desenho: o braço a ≥ 70° da vertical (cotovelo até 41 px abaixo do ombro) com o antebraço caído = T (o PEND do v115, cotovelo em v 474, escapava do limite fixo 470) */")
rep("const ALIANCA = ['21', '22'];", "const ALIANCA = [];   // [149] nenhuma luz divina nesta história (Deus não aparece: nem luz)")
rep("if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO de frente (regra 196: lê em pé)`); }",
    "if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO de frente (regra 196: lê em pé)`); }   // [111] o ajoelhar em 3/4 é conferido no V1 (auditoria111)")
rep("    for (const k of _foco) { if (!cards[k].m.visible || cam.position.distanceTo(cards[k].m.position) > dO - 0.05) continue; const [k0, k1] = ext(k), cob =",
    "    for (const k of _foco) { if (!cards[k].m.visible || cam.position.distanceTo(cards[k].m.position) > dO - 0.05) continue; { const Tk = topoCartao(k), Po = oc.m.position; if (proj(Po.x, Po.y, Po.z)[1] > proj(Tk.x, Tk.y, Tk.z)[1] + 0.02) continue; }   /* [149 r2 · regras 105/188] a regra mede o DESENHO: o figurante com a base do cartão (os pés) ACIMA do topo da cabeça de k na tela (+1% da altura de folga) não tem nenhum pixel atrás de k (a câmera alta põe o povo de longe acima das cabeças da frente); qualquer sobreposição na vertical continua contando (caso figMeio) */ const [k0, k1] = ext(k), cob =")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [111] só para depurar"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))
