# monta historias/164-1joao3-filhos/main.js a partir do main.js APROVADO da 110 (partes/base110.js, a mesma cópia fiel que a 113 aprovada usa) + as partes [164] (vindas da 113)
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
# 1. o cabeçalho (as 11 primeiras linhas da 110)
i = s.index('\nimport * as THREE'); s = P('p_head.js') + '\n' + s[i:]
rep("const W = 1080, H = 1920, DUR = 65.76;   // áudio (64,96) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 49.2;   // áudio (48,40) + respiro de 0,8 s do render.sh")
# 2. o ELENCO: o da 110 inteiro (a auditoria herdada conhece os cartões) + PAULO (o de 103)
rep("const ELENCO = {\n  jesus:", "const ELENCO = {\n  joao: { pele: '#d9a87e', manto: '#2e6a78', barra: '#e8c050', faixa: '#e8dcc0', cabelo: '#e4e0d8', estilo: 'curto', barba: '#ece8e0', rugas: true },   // [164] JOÃO, o ancião (cabelo e barba brancos, manto azul-petróleo)\n  jesus:")
rep("const HD = { jesus: 2.4,", "const HD = { paulo: 2.4, jesus: 2.4,")
# 3. quem a frase cita
bloco("const CITA = [", "];\n", "\n".join(["const CITA = [",
  "  [0.08, 0.32, ['joao']],      // \"joão\"",
  "  [7.28, 7.44, ['joao']],      // \"ele chega\"",
  "  [14.08, 14.24, ['joao']],    // \"ele já corta\"",
  "  [17.64, 17.80, ['servo']],   // \"alguém fica tipo\"",
  "  [20.08, 20.64, ['joao']],    // \"e ele:\"",
  "  [21.92, 22.16, ['jesus']],   // \"não reconheceu ELE primeiro\" (o Cristo)",
  "  [24.88, 25.28, ['joao']],    // \"segundo ele\"",
  "  [31.24, 31.36, ['joao']],    // \"ele solta\"",
  "  [39.04, 39.36, ['joao']],    // \"(ele) fecha\"",
  "];", ""]), True)
# 4. as palavras-chave, as ações e os cortes
bloco("// [110 · W13] KEYS_I montada", "const inicioPlano", P('keys.js') + "\n" + "\n".join([
  "// instantes de AÇÃO (a mão no ombro, o rapaz ergue o rosto, o mundo vira a cabeça e balança, a pena no tinteiro, a luz que entra, a coluna, o aceno, o gesto de você, as mãos abertas, a lamparina erguida, a água na concha, o rosto erguido)",
  "const KEYS = KEYS_I.map(x => x[0]), ACOES = [2.95, 3.5, 5.4, 5.9, 7.6, 7.82, 8.8, 9.4, 10.7, 11.0, 11.45, 13.05, 13.45, 14.6, 15.55, 16.25, 16.95, 18.75, 20.95, 21.3, 22.3, 23.7, 25.7, 29.1, 32.2, 34.1, 35.3, 35.4, 37.05, 39.47, 39.6, 40.3, 42.1, 42.4, 43.6, 43.75, 45.5, 46.7];",
  "const CORTES = [0, 2.28, 4.52, 7.26, 8.60, 10.36, 12.68, 15.16, 17.56, 19.64, 20.69, 23.10, 25.30, 27.64, 31.18, 33.07, 34.52, 36.37, 38.70, 41.72, 43.36, 46.22];",
  ""]))
rep("const DIR = { segue: 1 };   // [regra 104] Jesus e quem vai atrás dele andam da ESQUERDA para a DIREITA", "const DIR = { segue: 1 };   // (herdado; nesta história ninguém parte entre planos)")
# 5. posições e efeitos [113], antes do render
rep("function render(t) {\n", P('p_pos.js') + "\nfunction render(t) {\n")
rep("  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n",
    "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n  ARCO.visible = false; _arco = null; _separa = null; _luzPlano = false; _gloria = null; _orantes = []; _lei = null; _ceuEstrelas = false; _pena = null; _escrevendo = false; PENA.visible = false; TABUAS.visible = false; PEDRA_T.visible = false; GLORIA_M.visible = false; MESA_LG.visible = true; if (TAPETE_M) TAPETE_M.visible = true; INCENS.visible = false; RAIOS.forEach(m => m.visible = false); ESTR113.forEach(m => m.visible = false); CHAMA3.scale.setScalar(1); LAMPA_H.visible = false; _deFora = null; _agua164 = null; _lampa164 = null; _olhaLuz = null; _luzGrupo = null; _palma164 = null; _ceuLugar = 'cafar';   // [113] + [164]\n")
rep("perg: !!p.pergaminho });", "perg: !!p.pergaminho, perfil: p.perfil || 0, gira: p.gira || 0, estreita: p.estreita || 0 });")   # [164 r1] a cabeça de perfil na pose guardada (a AUDIT sabe quando o rosto é de perfil)
# [164 r1] a COR DO ROSTO (v96) amostra as duas bochechas da cabeça DE FRENTE (u 300 ± 105): na cabeça de PERFIL (p.perfil, o desenho de 072) uma delas cai no cabelo
#   da nuca. No perfil a amostra vai para a pele do rosto de perfil (o meio do rosto e a bochecha do lado do nariz, longe do olho, do cabelo e da barba); a regra continua igual
rep("    for (const sd of [-1, 1]) { const P = poseCartao(k, ...rotCab(po, sd * 105 + (po.nega || 0), dv - 130)), q = proj(P.x, P.y, P.z);",
    "    for (const sd of [-1, 1]) { const es = 1 - 0.42 * Math.min(1, po.estreita || 0), gi = Math.min(1, po.gira || 0); const P = po.perfil ? poseCartao(k, ...rotCab(po, es * (sd < 0 ? 0 : 60 * po.perfil) + (po.nega || 0), dv - 130 + (sd < 0 ? 10 : 0))) : poseCartao(k, ...rotCab(po, es * (sd < 0 ? -105 + 80 * gi : gi > 0 ? 40 + 80 * gi : 105) + (po.nega || 0), dv - (sd > 0 && gi > 0 ? 100 : 130))), q = proj(P.x, P.y, P.z);")
# [164 r2] na VIRADA (p.gira: os traços do rosto andam +80 no desenho; p.estreita: a cabeça estreita até 58% em volta de u 300) a amostra segue o desenho: a bochecha
#   do lado de onde o rosto sai anda com os traços (−105 + 80·gira), a do outro lado vai para a pele LOGO ABAIXO do olho daquele lado (u 40 + 80·gira, 30 abaixo da linha das bochechas: na
#   linha das bochechas o olho que anda para a direita passa por cima do ponto antigo), e as duas encolhem com a cabeça
# 6. os planos
bloco("  // efeitos presos a cartões são POSTOS no fim de cada plano", "  // [110 · W11] a luz da cura e o fio", P('p_render.js') + "\n")
# 7. a luz divina só nos planos da luz [113]
rep("    if (divina && (!ALIANCA.some(c => _cena.startsWith(c)) || _t < 54.5)) res.caixas.push('LUZ DIVINA fora da cura (só no plano 20)'); }",
    "    if (divina && !_luzPlano) res.caixas.push('LUZ DIVINA fora dos planos da luz (05, 06, 13, 16, 17, 18, 21)'); }   // [164]")
# 8. a AUDIT [113] e os casos de teste
rep("  auditoria110(res, vis);", "  auditoria110(res, vis);\n  auditoria164(res, vis);")
bloco("function testeQuebra(T, t) {", "// câmera parada de um close", P('p_audit.js') + "\n" + P('p_teste.js') + "\n")
s = s.replace("if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 15.641) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }", "if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 11.441) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [164] \"filho\" sem proteção")
open(D + '../main.js', 'w').write(s + ('' if s.endswith('\n') else '\n')); print(len(s.split('\n')))
