# monta historias/176-isaias63-pai/main.js a partir do main.js APROVADO da 110 (partes/base110.js, a mesma cópia fiel que 113, 164 e 171 aprovadas usam) + as partes [164] + [171] + [176]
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
rep("const W = 1080, H = 1920, DUR = 65.76;   // áudio (64,96) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 66.40;   // áudio (65,60) + respiro de 0,8 s do render.sh")
# 2. o ELENCO: o da 110 inteiro (a auditoria herdada conhece os cartões) + PAULO (o de 103/113, fica fora de cena: as funções herdadas de 113/171 o citam)
#    + [176] ISAÍAS com BARBA escura (o profeta; a mão nunca perto dela: regra 199)
rep("const ELENCO = {\n  jesus:", "const ELENCO = {\n  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },   // [113] o de 103 (fora de cena)\n  jesus:")
rep("  isaias: { pele: '#d9a87e', manto: '#3a6a9a', barra: '#e6d3b0', faixa: '#8a5a2a', cabelo: '#3a2418', estilo: 'curto' },",
    "  isaias: { pele: '#d9a87e', manto: '#3a6a9a', barra: '#e6d3b0', faixa: '#8a5a2a', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },   // [176] o profeta, de barba")
# [v181 r2 · bloqueante 5] d5 bem DIFERENTE de Isaías (os dois tinham barba castanha e túnica azul: o estranho achava que era o mesmo homem): túnica VERDE-OLIVA,
#   barba e cabelo GRISALHOS (a mesma pele: nada de "mau" marcado pela pele); só Isaías fica de túnica azul com cinto marrom
rep("  d5: { pele: '#d0a07a', manto: '#2e4a86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },",
    "  d5: { pele: '#d0a07a', manto: '#5e7a34', faixa: '#e8d8b0', cabelo: '#76726e', estilo: 'curto', barba: '#6e6a66' },   // [v181 r2] túnica verde-oliva, barba grisalha (cinza escuro: o cinza claro sumia na pele)")
# [v181 r2] e o rapaz am1 sem o azul de Isaías (o corte 13→14 lia "um rosto virando outro"): túnica cor de ferrugem
rep("  am1: { pele: '#d0a07a', manto: '#3d6fa6',", "  am1: { pele: '#d0a07a', manto: '#a8583a',")
rep("const HD = { jesus: 2.4,", "const HD = { paulo: 2.4, jesus: 2.4,")
# 3. quem a frase cita
bloco("const CITA = [", "];\n", "\n".join(["const CITA = [",
  "  [0.08, 0.48, ['isaias']],                   // \"isaías\"",
  "  [8.00, 8.40, ['isaias']],                   // \"ele vira\"",
  "  [13.28, 13.68, ['velho']],                  // \"abraão\"",
  "  [16.08, 16.16, ['isaias']],                 // \"ele cutuca\"",
  "  [31.81, 31.84, ['isaias']],                 // \"ele puxa\"",
  "  [41.12, 41.20, ['isaias']],                 // \"ele entrega\"",
  "  [55.63, 55.68, ['isaias']],                 // \"ele admite\"",
  "  [33.55, 38.84, ['anc1', 'd3']],             // [v181 r2 · c6] o povo da lembrança que olha a luz (15 e 16)",
  "];", ""]), True)
# 4. as palavras-chave, as ações e os cortes
bloco("// [110 · W13] KEYS_I montada", "const inicioPlano", P('keys.js') + "\n" + "\n".join([
  "// instantes de AÇÃO (a palma para o povo, as cabeças que caem, o rosto erguido e baixado, a virada para o alto, as mãos que abrem, a luz que desce, o perplexo de Abraão,",
  "//   a palma para o céu, o passo para fora do caminho, o rosto que vira, a concha, os ombros, a virada do rapaz, os olhos que fecham, a coluna, o tremor, as pedras, as faíscas,",
  "//   o fogo, o recuo das nações, a entrega, a mão no peito, as manchas, o passo, a folha que solta, o aceno, a nuvem, a cabeça que baixa, as mãos que sobem, o contraluz)",
  "const KEYS = KEYS_I.map(x => x[0]), ACOES = [1.25, 4.6, 6.2, 7.25, 8.4, 9.55, 10.65, 13.8, 14.3, 16.4, 17.95, 19.42, 21.15, 23.5, 26.35, 27.35, 28.3, 29.3, 30.22, 31.25, 32.4, 34.15, 34.8, 35.4, 36.4, 37.0, 37.4, 39.2, 39.7, 41.45, 42.25, 44.2, 47.05, 48.9, 49.5, 51.0, 52.8, 55.95, 57.0, 59.0, 63.4, 64.35, 64.75, 65.2];",
  "const CORTES = [0, 2.14, 5.40, 7.80, 9.87, 13.00, 15.48, 17.13, 18.92, 20.52, 22.94, 24.68, 28.80, 31.70, 33.55, 36.06, 38.84, 40.51, 43.24, 45.50, 46.69, 50.14, 52.18, 54.40, 56.73, 58.68, 60.24, 63.94];",
  ""]))
rep("const DIR = { segue: 1 };   // [regra 104] Jesus e quem vai atrás dele andam da ESQUERDA para a DIREITA", "const DIR = { segue: 1 };   // [176] quem anda no caminho (08 e 22) vai da ESQUERDA para a DIREITA")
# 5. posições e efeitos [113]/[164]/[171]/[176], antes do render
rep("function render(t) {\n", P('p_pos.js') + "\n" + P('p_pos171.js') + "\n" + P('p_pos176.js') + "\nfunction render(t) {\n")
rep("  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n",
    "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n  ARCO.visible = false; _arco = null; _separa = null; _luzPlano = false; _gloria = null; _orantes = []; _lei = null; _ceuEstrelas = false; _pena = null; _escrevendo = false; PENA.visible = false; TABUAS.visible = false; PEDRA_T.visible = false; GLORIA_M.visible = false; MESA_LG.visible = true; if (TAPETE_M) TAPETE_M.visible = true; INCENS.visible = false; RAIOS.forEach(m => m.visible = false); ESTR113.forEach(m => m.visible = false); CHAMA3.scale.setScalar(1); LAMPA_H.visible = false; _deFora = null; _agua164 = null; _lampa164 = null; _olhaLuz = null; _luzGrupo = null; _palma164 = null; _ceuLugar = 'cafar';   // [113] + [164]\n  CASA171.visible = false; BANCA171.visible = false; _cortina = null; _toldo = null; _vigia = null; _gravida = null; _catre171 = null; CAMA_P.set(TX, 0, -0.6);   // [171]\n  _luzDesce = null; _pedras = null; _fogo176 = null; _mancha = null; _folha = null; _saiCaminho = null; _nuvemLuz = null; _lembra = false; MANCHA_M.visible = false; FOGO176.visible = false; NUV176.visible = false; FOLHA176.visible = false; MONTES176.position.x = 0; MONTES176.updateMatrixWorld(true); FOLHAS22.forEach(m => m.visible = false); MONTES176.children.forEach(m => m.material.emissiveIntensity = 0); POCA176.visible = false; NUVL176.visible = false; _ceuAbre = null;   // [176] [v181 r2]\n")
rep("perg: !!p.pergaminho });", "perg: !!p.pergaminho, perfil: p.perfil || 0, gira: p.gira || 0, estreita: p.estreita || 0, barriga: !!p.barriga });")   # [164 r1] + [171] a barriga e o lean na pose guardada (K11/K12)
rep("    for (const sd of [-1, 1]) { const P = poseCartao(k, ...rotCab(po, sd * 105 + (po.nega || 0), dv - 130)), q = proj(P.x, P.y, P.z);",
    "    for (const sd of [-1, 1]) { const es = 1 - 0.42 * Math.min(1, po.estreita || 0), gi = Math.max(-1, Math.min(1, po.gira || 0)), ga = Math.abs(gi), gs = gi < 0 ? -1 : 1, ss = sd * gs; const P = po.perfil ? poseCartao(k, ...rotCab(po, es * (sd < 0 ? 0 : 60 * po.perfil) + (po.nega || 0), dv - 130 + (sd < 0 ? 10 : 0))) : poseCartao(k, ...rotCab(po, es * gs * (ss < 0 ? -105 + 80 * ga : 105 + 15 * ga) + (po.nega || 0), dv - 130 + (ss > 0 ? 30 * ga : 0))), q = proj(P.x, P.y, P.z);   /* [v181 r3 · c10] contínua e espelhada (gira < 0) */")
# [171] o CATRE de 110 desenha quem a cena pede (est.quem; o padrão continua a filha de 110)
rep("drawRobed(o, { ...p, semSombra: true }, ELENCO.filha);", "drawRobed(o, { ...p, semSombra: true }, ELENCO[est.quem || 'filha']);")
rep("key = JSON.stringify([+est.th.toFixed(3), est.p.e,", "key = JSON.stringify([est.quem || 'filha', +est.th.toFixed(3), est.p.e,")
# 6. os planos
bloco("  // efeitos presos a cartões são POSTOS no fim de cada plano", "  // [110 · W11] a luz da cura e o fio", P('p_render.js') + "\n")
# 7. a luz divina só nos planos da luz [113]
rep("    if (divina && (!ALIANCA.some(c => _cena.startsWith(c)) || _t < 54.5)) res.caixas.push('LUZ DIVINA fora da cura (só no plano 20)'); }",
    "    if (divina && !_luzPlano) res.caixas.push('LUZ DIVINA fora dos planos da luz (05, 15, 16, 17, 26, 28)'); }   // [176]")
# 8. a AUDIT [113]/[164]/[171]/[176] e os casos de teste
rep("  auditoria110(res, vis);", "  auditoria110(res, vis);\n  auditoria164(res, vis);\n  auditoria171(res, vis);\n  auditoria176(res, vis);")
bloco("function testeQuebra(T, t) {", "// câmera parada de um close", P('p_audit.js') + "\n" + P('p_audit171.js') + "\n" + P('p_audit176.js') + "\n" + P('p_teste.js') + "\n")
s = s.replace("if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 15.641) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }", "if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 43.721) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [176] \"pecou\" sem proteção")
open(D + '../main.js', 'w').write(s + ('' if s.endswith('\n') else '\n')); print(len(s.split('\n')))
