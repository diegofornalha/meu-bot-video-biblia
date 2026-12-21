# monta historias/171-1tessalonicenses5/main.js a partir do main.js APROVADO da 110 (partes/base110.js, a mesma cópia fiel que a 113 e a 164 aprovadas usam) + as partes [164] + [171]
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
rep("const W = 1080, H = 1920, DUR = 65.76;   // áudio (64,96) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 54.16;   // áudio (53,36) + respiro de 0,8 s do render.sh")
# 2. o ELENCO: o da 110 inteiro (a auditoria herdada conhece os cartões) + PAULO (o de 103/113)
rep("const ELENCO = {\n  jesus:", "const ELENCO = {\n  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },   // [113] o de 103\n  jesus:")
rep("const HD = { jesus: 2.4,", "const HD = { paulo: 2.4, jesus: 2.4,")
# 3. quem a frase cita
bloco("const CITA = [", "];\n", "\n".join(["const CITA = [",
  "  [0.08, 0.32, ['paulo']],                    // \"paulo\"",
  "  [4.36, 4.48, ['paulo']],                    // \"ele puxa\"",
  "  [8.37, 8.56, ['paulo']],                    // \"ele já corta\"",
  "  [12.08, 12.32, ['d1', 'cana', 'isaias']],   // \"vocês já sabem\"",
  "  [16.84, 16.96, ['paulo']],                  // \"ele solta\"",
  "  [19.16, 19.36, ['d2', 'merc', 'd4']],       // \"o povo\"",
  "  [29.04, 29.12, ['paulo']],                  // \"ele vira\"",
  "  [30.88, 31.12, ['am1', 'cana', 'filha']],   // \"vocês não tão nas trevas\"",
  "  [35.24, 35.44, ['cana', 'd5', 'am2']],      // \"eles são\"",
  "  [39.48, 39.60, ['paulo']],                  // \"ele dá o recado\"",
  "];", ""]), True)
# 4. as palavras-chave, as ações e os cortes
bloco("// [110 · W13] KEYS_I montada", "const inicioPlano", P('keys.js') + "\n" + "\n".join([
  "// instantes de AÇÃO (a pena que para e vai ao tinteiro, o rosto erguido, as mãos que abrem, o aceno, a cortina que abre, a cabeça que vira, a palma, o toldo que desaba, as mãos na barriga, a coluna, o rosto para a luz, a porta, a mão no peito)",
  "const KEYS = KEYS_I.map(x => x[0]), ACOES = [3.4, 4.7, 4.92, 6.85, 7.5, 8.85, 9.1, 10.9, 12.6, 13.9, 15.1, 17.15, 19.75, 22.7, 23.4, 26.25, 26.9, 29.3, 29.45, 33.0, 35.8, 36.0, 37.55, 38.0, 39.85, 43.4, 44.4, 45.4, 47.6, 51.8];",
  "const CORTES = [0, 2.70, 4.06, 6.52, 8.32, 12.04, 13.16, 16.52, 18.90, 21.40, 25.00, 28.76, 30.66, 34.58, 37.30, 39.00, 42.00, 44.18, 46.58, 49.80];",
  ""]))
rep("const DIR = { segue: 1 };   // [regra 104] Jesus e quem vai atrás dele andam da ESQUERDA para a DIREITA", "const DIR = { segue: 1 };   // [171] quem passa na rua (02) anda da ESQUERDA para a DIREITA")
# 5. posições e efeitos [113]/[164]/[171], antes do render
rep("function render(t) {\n", P('p_pos.js') + "\n" + P('p_pos171.js') + "\nfunction render(t) {\n")
rep("  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n",
    "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n  ARCO.visible = false; _arco = null; _separa = null; _luzPlano = false; _gloria = null; _orantes = []; _lei = null; _ceuEstrelas = false; _pena = null; _escrevendo = false; PENA.visible = false; TABUAS.visible = false; PEDRA_T.visible = false; GLORIA_M.visible = false; MESA_LG.visible = true; if (TAPETE_M) TAPETE_M.visible = true; INCENS.visible = false; RAIOS.forEach(m => m.visible = false); ESTR113.forEach(m => m.visible = false); CHAMA3.scale.setScalar(1); LAMPA_H.visible = false; _deFora = null; _agua164 = null; _lampa164 = null; _olhaLuz = null; _luzGrupo = null; _palma164 = null; _ceuLugar = 'cafar';   // [113] + [164]\n  CASA171.visible = false; BANCA171.visible = false; _cortina = null; _toldo = null; _vigia = null; _gravida = null; _catre171 = null; CAMA_P.set(TX, 0, -0.6);   // [171]\n")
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
    "    if (divina && !_luzPlano) res.caixas.push('LUZ DIVINA fora dos planos da luz (14, 15)'); }   // [171]")
# 8. a AUDIT [113] e os casos de teste
rep("  auditoria110(res, vis);", "  auditoria110(res, vis);\n  auditoria164(res, vis);\n  auditoria171(res, vis);")
bloco("function testeQuebra(T, t) {", "// câmera parada de um close", P('p_audit.js') + "\n" + P('p_audit171.js') + "\n" + P('p_teste.js') + "\n")
s = s.replace("if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 15.641) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }", "if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 44.241) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [171] \"vigiem\" sem proteção")
open(D + '../main.js', 'w').write(s + ('' if s.endswith('\n') else '\n')); print(len(s.split('\n')))
