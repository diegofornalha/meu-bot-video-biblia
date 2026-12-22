# monta historias/177-vigiai-mc13/main.js a partir do main.js APROVADO da 110 (partes/base110.js, a mesma cópia fiel que a 113, a 164 e a 171 aprovadas usam) + as partes [164] + [171] + [177]
#   python3 partes/montar.py   (rodar de qualquer lugar)
import os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
s = open(D + 'base110.js').read()
P = lambda n: open(D + n).read().rstrip('\n')
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
def bloco(ini, fim, novo, incl_fim=False):   # troca de 'ini' (início de linha) até ANTES de 'fim' (ou incluindo a linha de 'fim')
    global s
    assert s.count(ini) == 1, ('ini', s.count(ini), ini[:80]); i = s.index(ini); j = s.index(fim, i)
    if incl_fim: j = s.index('\n', j) + 1
    s = s[:i] + novo + s[j:]
# 1. o cabeçalho
i = s.index('\nimport * as THREE'); s = P('p_head.js') + '\n' + s[i:]
rep("const W = 1080, H = 1920, DUR = 65.76;   // áudio (64,96) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 47.92;   // áudio (47,12) + respiro de 0,8 s do render.sh")
# 2. o ELENCO: o da 110 inteiro (a auditoria herdada conhece os cartões) + PAULO (o de 103/113)
rep("const ELENCO = {\n  jesus:", "const ELENCO = {\n  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },   // [113] o de 103\n  jesus:")
rep("const HD = { jesus: 2.4,", "const HD = { paulo: 2.4, jesus: 2.4,")
# 3. quem a frase cita
bloco("const CITA = [", "];\n", "\n".join(["const CITA = [",
  "  [0.08, 0.40, ['jesus']],                         // \"jesus\"",
  "  [1.32, 2.04, ['d1', 'd4', 'd5']],                // \"o pessoal\"",
  "  [3.79, 3.84, ['jesus']],                         // \"ele já puxa\"",
  "  [6.35, 6.40, ['jesus']],                         // \"ele solta\"",
  "  [9.32, 9.60, ['d1', 'd4', 'd5']],                // \"vocês não sabem\"",
  "  [16.16, 16.32, ['jesus']],                       // \"ele compara\"",
  "  [17.12, 17.36, ['merc']],                        // \"um homem\"",
  "  [21.60, 22.32, ['servo', 'd3']],                 // \"pros servos\"",
  "  [24.56, 24.64, ['merc']],                        // \"ele ainda vira\"",
  "  [25.28, 25.84, ['am1']],                         // \"pro porteiro\"",
  "  [28.52, 29.28, ['merc']],                        // \"o dono da casa\"",
  "  [35.72, 35.92, ['jesus']],                       // \"jesus fala\"",
  "  [37.40, 37.52, ['merc']],                        // \"pra ele não chegar\"",
  "  [41.36, 41.52, ['jesus']],                       // \"ele fecha\"",
  "  [43.60, 44.40, ['d1', 'd4', 'd5']],                    // \"pra vocês\"",
  "  [44.88, 46.16, ['a1', 'am2', 'a3']],               // \"pra todo mundo\"",
  "];", ""]), True)
# 4. as palavras-chave, as ações e os cortes
bloco("// [110 · W13] KEYS_I montada", "const inicioPlano", P('keys.js') + "\n" + "\n".join([
  "// instantes de AÇÃO (a palma que abre, a cabeça que vira, o rosto erguido, as mãos que se juntam, os passos, o aceno, a hora que troca na porta, a chegada)",
  "const KEYS = KEYS_I.map(x => x[0]), ACOES = [0.9, 4.2, 7.3, 7.9, 8.7, 8.86, 12.3, 15.1, 16.4, 17.52, 20.65, 20.95, 22.5, 22.9, 25.25, 26.05, 27.45, 28.1, 29.36, 30.96, 32.1, 32.4, 33.0, 33.2, 34.05, 34.55, 36.1, 37.84, 38.6, 39.1, 41.6, 41.7, 43.65, 45.1, 46.45];",
  "const CORTES = [0, 2.12, 3.48, 7.04, 8.42, 11.86, 15.98, 17.08, 19.50, 24.52, 28.36, 30.82, 33.78, 35.52, 37.22, 38.92, 40.62, 43.06, 44.44, 46.20];",
  ""]))
rep("const DIR = { segue: 1 };   // [regra 104] Jesus e quem vai atrás dele andam da ESQUERDA para a DIREITA", "const DIR = { segue: 1, sai: 1, volta: -1 };   // [177] quem passa (02) e o dono que SAI (08) andam da ESQUERDA para a DIREITA; o dono que VOLTA (11) e CHEGA (15), da DIREITA para a ESQUERDA")
# 5. posições e efeitos [113]/[164]/[171], antes do render
rep("function render(t) {\n", P('p_pos.js') + "\n" + P('p_pos171.js') + "\n" + P('p_pos177.js') + "\nfunction render(t) {\n")
rep("const LAMP171 = V3(CAX + 0.95, 2.4, -2.8);", "const LAMP171 = V3(CAX + 0.65, 2.4, -2.8);   // [177 r2] a lamparina entre as cabeças (09: entre o dono e o servo; 10: entre o porteiro e o dono), nunca no eixo de uma cabeça")
rep("  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n",
    "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n  ARCO.visible = false; _arco = null; _separa = null; _luzPlano = false; _gloria = null; _orantes = []; _lei = null; _ceuEstrelas = false; _pena = null; _escrevendo = false; PENA.visible = false; TABUAS.visible = false; PEDRA_T.visible = false; GLORIA_M.visible = false; MESA_LG.visible = true; if (TAPETE_M) TAPETE_M.visible = true; INCENS.visible = false; RAIOS.forEach(m => m.visible = false); ESTR113.forEach(m => m.visible = false); CHAMA3.scale.setScalar(1); LAMPA_H.visible = false; _deFora = null; _agua164 = null; _lampa164 = null; _olhaLuz = null; _luzGrupo = null; _palma164 = null; _ceuLugar = 'cafar';   // [113] + [164]\n  CASA171.visible = false; BANCA171.visible = false; _cortina = null; _toldo = null; _vigia = null; _gravida = null; _catre171 = null; CAMA_P.set(TX, 0, -0.6);   // [171]\n  NOITE_Q.material.map = HORA_TX.meia; HORA_Q2.visible = false; _hora177 = null; _ora177 = null; _chega177 = null; _galo177 = false; VASS.m.visible = false; CANT.m.visible = false; MESINHA177.visible = false; _tar177 = null;   // [177]\n")
rep("perg: !!p.pergaminho });", "perg: !!p.pergaminho, perfil: p.perfil || 0, gira: p.gira || 0, estreita: p.estreita || 0, barriga: !!p.barriga });")   # [164 r1] + [171] a barriga e o lean na pose guardada (K11/K12)
rep("    for (const sd of [-1, 1]) { const P = poseCartao(k, ...rotCab(po, sd * 105 + (po.nega || 0), dv - 130)), q = proj(P.x, P.y, P.z);",
    "    for (const sd of [-1, 1]) { const es = 1 - 0.42 * Math.min(1, po.estreita || 0), gi = Math.min(1, po.gira || 0); const P = po.perfil ? poseCartao(k, ...rotCab(po, es * (sd < 0 ? 0 : 60 * po.perfil) + (po.nega || 0), dv - 130 + (sd < 0 ? 10 : 0))) : poseCartao(k, ...rotCab(po, es * (sd < 0 ? -105 + 80 * gi : gi > 0 ? 40 + 80 * gi : 105) + (po.nega || 0), dv - (sd > 0 && gi > 0 ? 100 : 130))), q = proj(P.x, P.y, P.z);")
# [171] o CATRE de 110 desenha quem a cena pede (est.quem; o padrão continua a filha de 110)
rep("drawRobed(o, { ...p, semSombra: true }, ELENCO.filha);", "drawRobed(o, { ...p, semSombra: true }, ELENCO[est.quem || 'filha']);")
rep("key = JSON.stringify([+est.th.toFixed(3), est.p.e,", "key = JSON.stringify([est.quem || 'filha', +est.th.toFixed(3), est.p.e,")
# 6. os planos
bloco("  // efeitos presos a cartões são POSTOS no fim de cada plano", "  // [110 · W11] a luz da cura e o fio", P('p_render.js') + "\n")
# 7. a luz divina só nos planos da luz [113]
rep("    if (divina && (!ALIANCA.some(c => _cena.startsWith(c)) || _t < 54.5)) res.caixas.push('LUZ DIVINA fora da cura (só no plano 20)'); }",
    "    if (divina && !_luzPlano) res.caixas.push('LUZ DIVINA fora dos planos da luz (nenhum nesta história)'); }   // [177]")
# 8. a AUDIT [113] e os casos de teste
rep("  auditoria110(res, vis);", "  auditoria110(res, vis);\n  auditoria164(res, vis);\n  auditoria171(res, vis);\n  auditoria177(res, vis);")
bloco("function testeQuebra(T, t) {", "// câmera parada de um close", P('p_audit.js') + "\n" + P('p_audit171.js') + "\n" + P('p_audit177.js') + "\n" + P('p_teste.js') + "\n")
s = s.replace("if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 15.641) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }", "if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 46.241) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [177] \"vigiem\" (a última) sem proteção")
open(D + '../main.js', 'w').write(s + ('' if s.endswith('\n') else '\n')); print(len(s.split('\n')))
