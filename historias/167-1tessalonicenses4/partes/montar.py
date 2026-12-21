# monta historias/167-1tessalonicenses4/main.js a partir do main.js APROVADO da 110 (partes/base110.js, a mesma cópia fiel que a 113 e a 164 aprovadas usam) + as partes [164]/[167]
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
rep("const W = 1080, H = 1920, DUR = 65.76;   // áudio (64,96) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 64.0;   // áudio (63,20) + respiro de 0,8 s do render.sh")
# 2. o ELENCO: o da 110 inteiro (a auditoria herdada conhece os cartões) + PAULO (o de 103/113); o AVÔ (velho) com o manto AZUL (o mesmo manto dobrado no banco do 02)
rep("const ELENCO = {\n  jesus:", "const ELENCO = {\n  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },   // [113] o de 103\n  jesus:")
rep("velho: { pele: '#d9a87e', manto: '#8a7a5a',", "velho: { pele: '#d9a87e', manto: '#3a5aa0',")   # [167] o avô: o manto AZUL (contraste com o banco de madeira)
rep("const HD = { jesus: 2.4,", "const HD = { paulo: 2.4, jesus: 2.4,")
# 2b. [167 · revisão r1] o CATRE de 110 vira a PADIOLA de 135 (o avô deitado no 16, que acorda e senta)
bloco("const CAMA_OFF = canvas(1600, 2000), CAMA_PX = 0.0008;", "// ——— a CASA DO CENTURIÃO em Cafarnaum", P('p_padiola.js') + "\n")
rep("if (CAMA2D.m.visible && _cama) out.cama = { k: 'filha', e: _cama.p.e };", "if (CAMA2D.m.visible && _cama && !_cama.vazio) out.cama = { k: 'velho', e: _cama.p.e };   // [167] a padiola é o AVÔ")
# 3. quem a frase cita
bloco("const CITA = [", "];\n", "\n".join(["const CITA = [",
  "  [0.08, 0.28, ['paulo']],     // \"paulo\"",
  "  [8.88, 9.04, ['paulo']],     // \"ele chega\"",
  "  [16.52, 17.04, ['paulo']],   // \"e ele:\"",
  "  [17.92, 18.16, ['jesus']],   // \"jesus morreu\"",
  "  [21.48, 21.76, ['jesus']],   // \"com jesus\"",
  "  [25.64, 25.70, ['paulo']],   // \"ele ainda corta\"",
  "  [34.08, 34.16, ['paulo']],   // \"que ele descreve\"",
  "  [44.56, 44.72, ['paulo']],   // \"depois ele fala\"",
  "  [54.00, 54.08, ['paulo']],   // \"e ele fecha\"",
  "];", ""]), True)
# 4. as palavras-chave, as ações e os cortes
bloco("// [110 · W13] KEYS_I montada", "const inicioPlano", P('keys.js') + "\n" + "\n".join([
  "// instantes de AÇÃO (o olhar no banco, a cabeça que cai, a pena no tinteiro, o \"não\", a mão no ombro, o rosto que se ergue, a luz que chega, o passo que para, a palma, a coluna que encosta, as ondas, o acordar, a nuvem que sobe, a mão no peito, os toques)",
  "const KEYS = KEYS_I.map(x => x[0]), ACOES = [3.25, 5.0, 6.55, 9.42, 12.9, 14.0, 15.45, 19.1, 19.95, 24.75, 30.7, 32.5, 32.95, 36.85, 37.95, 38.25, 39.38, 40.10, 42.64, 43.10, 47.7, 48.7, 50.45, 54.67, 55.85, 57.05, 58.3, 60.7, 62.1];",
  "const CORTES = [0, 2.68, 5.58, 8.70, 13.42, 16.34, 17.90, 19.74, 22.78, 25.54, 28.44, 31.32, 33.50, 36.04, 38.30, 41.30, 44.26, 45.42, 47.46, 50.02, 51.92, 53.92, 56.44, 59.98];",
  ""]))
rep("const DIR = { segue: 1 };   // [regra 104] Jesus e quem vai atrás dele andam da ESQUERDA para a DIREITA", "const DIR = { segue: 1 };   // [167] Jesus e o avô (08) e o rapaz (12) andam da ESQUERDA para a DIREITA")
# 5. posições e efeitos [113]/[164]/[167], antes do render
rep("function render(t) {\n", P('p_pos.js') + "\nfunction render(t) {\n")
rep("  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n",
    "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n  ARCO.visible = false; _arco = null; _separa = null; _luzPlano = false; _gloria = null; _orantes = []; _lei = null; _ceuEstrelas = false; _pena = null; _escrevendo = false; PENA.visible = false; TABUAS.visible = false; PEDRA_T.visible = false; GLORIA_M.visible = false; MESA_LG.visible = true; if (TAPETE_M) TAPETE_M.visible = true; INCENS.visible = false; RAIOS.forEach(m => m.visible = false); ESTR113.forEach(m => m.visible = false); CHAMA3.scale.setScalar(1); LAMPA_H.visible = false; _deFora = null; _agua164 = null; _lampa164 = null; _olhaLuz = null; _luzGrupo = null; _palma164 = null; _ceuLugar = 'cafar';   // [113] + [164]\n  BANCO_A.visible = false; NUVEM_L.visible = false; ANEIS.forEach(m => m.visible = false); CIL_D.G.scale.set(1, 1, 1); CIL_D.set(0); _desce167 = null; _nuvem167 = null; _aneis167 = []; _acorda167 = null; _passa167 = null;   // [167]\n")
rep("perg: !!p.pergaminho });", "perg: !!p.pergaminho, perfil: p.perfil || 0, gira: p.gira || 0, estreita: p.estreita || 0 });")   # [164 r1] a cabeça de perfil na pose guardada
rep("    for (const sd of [-1, 1]) { const P = poseCartao(k, ...rotCab(po, sd * 105 + (po.nega || 0), dv - 130)), q = proj(P.x, P.y, P.z);",
    "    for (const sd of [-1, 1]) { const es = 1 - 0.42 * Math.min(1, po.estreita || 0), gi = Math.min(1, po.gira || 0); const P = po.perfil ? poseCartao(k, ...rotCab(po, es * (sd < 0 ? 0 : 60 * po.perfil) + (po.nega || 0), dv - 130 + (sd < 0 ? 10 : 0))) : poseCartao(k, ...rotCab(po, es * (sd < 0 ? -105 + 80 * gi : gi > 0 ? 40 + 80 * gi : 105) + (po.nega || 0), dv - (sd > 0 && gi > 0 ? 100 : 130))), q = proj(P.x, P.y, P.z);")
# 6. os planos
bloco("  // efeitos presos a cartões são POSTOS no fim de cada plano", "  // [110 · W11] a luz da cura e o fio", P('p_render.js') + "\n")
# 7. a luz divina só nos planos da luz
rep("    if (divina && (!ALIANCA.some(c => _cena.startsWith(c)) || _t < 54.5)) res.caixas.push('LUZ DIVINA fora da cura (só no plano 20)'); }",
    "    if (divina && !_luzPlano) res.caixas.push('LUZ DIVINA fora dos planos da luz (07, 08, 12, 14, 15, 16, 18, 19, 20, 21)'); }   // [167]")
# 8. a AUDIT [113]/[164]/[167] e os casos de teste
rep("  auditoria110(res, vis);", "  auditoria110(res, vis);\n  auditoria164(res, vis);\n  auditoria167(res, vis);")
bloco("function testeQuebra(T, t) {", "// câmera parada de um close", P('p_audit.js') + "\n" + P('p_audit167.js') + "\n" + P('p_teste.js') + "\n")
s = s.replace("if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 15.641) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }", "if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 13.761) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [167] \"entristece\" sem proteção")
open(D + '../main.js', 'w').write(s + ('' if s.endswith('\n') else '\n')); print(len(s.split('\n')))
