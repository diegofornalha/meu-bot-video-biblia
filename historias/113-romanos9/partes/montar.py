# monta historias/113-romanos9/main.js a partir do main.js APROVADO da 110 (partes/base110.js, cópia fiel) + as partes [113]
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
rep("const W = 1080, H = 1920, DUR = 65.76;   // áudio (64,96) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 60.0;   // áudio (59,20) + respiro de 0,8 s do render.sh")
# 2. o ELENCO: o da 110 inteiro (a auditoria herdada conhece os cartões) + PAULO (o de 103)
rep("const ELENCO = {\n  jesus:", "const ELENCO = {\n  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },   // [113] o de 103\n  jesus:")
rep("const HD = { jesus: 2.4,", "const HD = { paulo: 2.4, jesus: 2.4,")
# 3. quem a frase cita
bloco("const CITA = [", "];\n", "\n".join(["const CITA = [",
  "  [0.08, 0.32, ['paulo']],     // \"Paulo\"",
  "  [3.12, 3.28, ['paulo']],     // \"ele segura a pose\"",
  "  [8.16, 8.24, ['paulo']],     // \"ele já chega\"",
  "  [17.52, 17.60, ['paulo']],   // \"ele solta\"",
  "  [31.44, 31.52, ['paulo']],   // \"ele fica lembrando\"",
  "  [40.59, 40.64, ['paulo']],   // \"ele vai listando\"",
  "  [47.88, 48.88, ['jesus']],   // \"o Cristo\"",
  "  [49.12, 49.28, ['paulo']],   // \"ele fecha\"",
  ""]), True)
rep("const CITA = [\n", "const CITA = [\n"); s = s.replace("  [49.12, 49.28, ['paulo']],   // \"ele fecha\"\n\n", "  [49.12, 49.28, ['paulo']],   // \"ele fecha\"\n];\n", 1)
# 4. as palavras-chave, as ações e os cortes
bloco("// [110 · W13] KEYS_I montada", "const inicioPlano", P('keys.js') + "\n" + "\n".join([
  "// instantes de AÇÃO (o rosto que cai, ele ergue o rosto, a luz, o passo para fora da luz, a adoção, a glória, o arco-íris, a oração, as estrelas, o balançar da cabeça, louvor, amém)",
  "const KEYS = KEYS_I.map(x => x[0]), ACOES = [3.5, 5.15, 8.5, 11.25, 15.0, 18.85, 20.5, 23.5, 25.2, 31.75, 35.0, 36.15, 36.6, 38.6, 39.3, 41.9, 45.25, 49.5, 50.0, 51.85, 55.2];",
  "const CORTES = [0, 2.26, 4.46, 6.04, 8.12, 12.82, 17.24, 22.40, 27.88, 31.40, 32.58, 34.02, 35.88, 37.70, 39.08, 40.40, 43.08, 45.94, 47.54, 48.92, 51.14, 56.00];",
  ""]))
rep("const DIR = { segue: 1 };   // [regra 104] Jesus e quem vai atrás dele andam da ESQUERDA para a DIREITA", "const DIR = { segue: 1 };   // (herdado; nesta história ninguém parte entre planos)")
# 5. posições e efeitos [113], antes do render
rep("function render(t) {\n", P('p_pos.js') + "\nfunction render(t) {\n")
rep("  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n",
    "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n  ARCO.visible = false; _arco = null; _separa = null; _luzPlano = false; _gloria = null; _orantes = []; _lei = null; _ceuEstrelas = false; _pena = null; _escrevendo = false; PENA.visible = false; TABUAS.visible = false; PEDRA_T.visible = false; GLORIA_M.visible = false; MESA_LG.visible = true; if (TAPETE_M) TAPETE_M.visible = true; INCENS.visible = false; RAIOS.forEach(m => m.visible = false); ESTR113.forEach(m => m.visible = false); CHAMA3.scale.setScalar(1);   // [113]\n")
# 6. os planos
bloco("  // efeitos presos a cartões são POSTOS no fim de cada plano", "  // [110 · W11] a luz da cura e o fio", P('p_render.js') + "\n")
# 7. a luz divina só nos planos da luz [113]
rep("    if (divina && (!ALIANCA.some(c => _cena.startsWith(c)) || _t < 54.5)) res.caixas.push('LUZ DIVINA fora da cura (só no plano 20)'); }",
    "    if (divina && !_luzPlano) res.caixas.push('LUZ DIVINA fora dos planos da luz (06, 07, 08, 13, 21)'); }   // [113]")
# 8. a AUDIT [113] e os casos de teste
rep("  auditoria110(res, vis);", "  auditoria110(res, vis);\n  auditoria113(res, vis);")
bloco("function testeQuebra(T, t) {", "// câmera parada de um close", P('p_audit.js') + "\n" + P('p_teste.js') + "\n")
s = s.replace("if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 15.641) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }", "if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 18.881) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [113] \"tristeza\" sem proteção")
open(D + '../main.js', 'w').write(s + ('' if s.endswith('\n') else '\n')); print(len(s.split('\n')))
