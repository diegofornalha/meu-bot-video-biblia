# [175] monta historias/175-anunciacao/main.js a partir do main.js APROVADO da 170 (partes/base170.js, cópia fiel; a pasta 170 não é tocada) + as partes [175]:
#   p_head.js (cabeçalho), keys.js (palavras-chave, gerado por gerar_keys.py do _timestamps.json da narração 176), p_pos175.js (posições, o anjo, luzes, poses),
#   p_render175.js (os 19 planos), p_audit175.js (a AUDIT própria Q1–Q8), p_teste175.js (os casos que PRECISAM falhar)
#   python3 partes/montar.py   (rodar de qualquer lugar)
import os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
src = open(D + 'base170.js').read().split('\n')
P = lambda n: open(D + n).read().rstrip('\n').split('\n')
def acha(pref, desde=0):
    for i in range(desde, len(src)):
        if src[i].startswith(pref): return i
    raise AssertionError(pref)
assert src[19] == '' and src[20].startswith('import * as THREE') and src[23].startswith('const W = 1080, H = 1920, DUR = 62.64;')
iC0 = acha('const CITA = ['); iC1 = acha('];', iC0)
iA = acha('  auditoria121(res, vis); auditoria122(res, vis); auditoria170(res, vis);')
iK0 = acha('// palavras-chave'); iK1 = acha('const BASE_DE = {};', iK0)
iR = acha('function render(t) {')
iP0 = acha('  // ═════════ [170] os PLANOS'); iP1 = acha('  if (MOLDURA.visible) moldura(true);', iP0)
iT0 = acha('// casos que PRECISAM falhar'); iT1 = acha('window.DUR = DUR;', iT0)
assert iC0 < iA < iK0 < iK1 < iR < iP0 < iP1 < iT0 < iT1
o = []
o += P('p_head.js') + [''] + src[20:23]
o += ["const W = 1080, H = 1920, DUR = 64.96;   // áudio (64,16) + respiro de 0,8 s do render.sh"]
o += src[24:iC0]
o += ["const CITA = [   // [175] (início e fim de cada palavra, do _timestamps.json)",
      "  [0.08, 0.32, ['maria']],     // \"Maria tá lá\"",
      "  [3.52, 4.24, ['jose']],      // \"com José\"",
      "  [4.92, 5.20, ['maria']],     // \"a vida dela\"",
      "  [7.68, 8.32, ['gabriel']],   // \"o anjo Gabriel\"",
      "  [8.88, 8.96, ['maria']],     // \"onde ela tá\"",
      "  [13.44, 13.60, ['maria']],   // \"e ela fica\"",
      "  [17.04, 17.12, ['gabriel']], // \"e ele já emenda\"",
      "  [18.21, 18.64, ['maria']],   // \"Maria, não temas\"",
      "  [27.04, 27.36, ['gabriel']], // \"Gabriel ainda solta\"",
      "  [36.56, 36.80, ['maria']],   // \"Maria olha\"",
      "  [41.76, 42.32, ['gabriel']], // \"e ele:\"",
      "  [43.84, 44.00, ['maria']],   // \"vem sobre ti\"",
      "  [45.60, 45.72, ['maria']],   // \"te cobre\"",
      "  [47.28, 47.72, ['isabel']],  // \"Isabel\"",
      "  [47.76, 48.40, ['isabel']],  // \"tua prima\"",
      "  [52.40, 52.64, ['maria']],   // \"Maria respira\"",
      "  [58.16, 58.30, ['maria']],   // \"em mim\"",
      "  [60.72, 61.04, ['gabriel']], // \"o anjo sai\"",
      "];"]
o += src[iC1 + 1:iA]
o += ['  auditoria121(res, vis); auditoria122(res, vis); auditoria170(res, vis); auditoria175(res, vis);   // [175]']
o += src[iA + 1:iK0]
o += P('keys.js')
o += ["// instantes de AÇÃO (a luz e o anjo que cresce, o anjo que vem, as palmas dele, a mão no peito, a cabeça que inclina, a mão que desce, a luz atrás dela, as mãos",
      "//   postas, a luz de Jesus, os braços abertos, o braço para o alto, o fio que chega ao bebê, a luz que se alarga, o olhar, as palmas da pergunta, a coluna que desce",
      "//   e se alarga, as mãos na barriga, as palmas erguidas, o respirar, a mão no peito, as mãos postas, a luz do \"cumpra-se\", o anjo que vai e que some)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [7.0, 7.6, 8.4, 9.2, 9.52, 13.95, 14.3, 15.0, 15.5, 17.36, 19.1, 19.5, 20.64, 21.0, 21.1, 21.55, 26.0, 29.1, 29.45, 30.55, 30.95,",
      "  32.56, 33.1, 34.72, 36.88, 37.25, 37.85, 41.7, 43.36, 43.6, 44.1, 44.55, 45.72, 46.1, 47.95, 48.4, 48.95, 50.95, 51.36, 52.75, 53.95, 54.3, 54.56, 55.95, 56.36, 57.6,",
      "  58.2, 60.3, 61.08, 61.5, 61.7, 62.3];",
      "const CORTES = [0, 1.52, 4.28, 6.98, 9.45, 13.32, 16.90, 19.86, 22.33, 26.98, 32.02, 36.50, 41.60, 42.95, 46.52, 50.18, 52.36, 55.46, 60.05, 61.64];",
      "// [121] o plano NOVO → o plano aprovado de 096 de onde vêm a câmera (CAMOV) [175: não usado — as câmeras são próprias]",
      "const BASE_DE = {};"]
o += src[iK1 + 1:iR]
o += P('p_pos175.js')
o += src[iR:iP0]
o += P('p_render175.js')
o += src[iP1:iT0]
o += P('p_audit175.js')
o += P('p_teste175.js')
o += ['', '']
o += src[iT1:]
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
# o elenco novo (o de 121/170 fica, invisível: o código herdado ainda o nomeia). MARIA é a de 121 (manto azul, véu claro), já aprovada.
rep("  v2: { pele: '#c48e66', manto: '#b8783a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8e0d0', cilios: true },\n};",
    "  v2: { pele: '#c48e66', manto: '#b8783a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8e0d0', cilios: true },\n"
    "  // [175] JOSÉ (cabelo curto, barba, manto castanho, sem turbante), o anjo GABRIEL (a figura de luz aprovada de 089/092/145: branco, contorno dourado, sem halo),\n"
    "  //   ISABEL (idosa: rugas de 044 na testa e nos cantos dos olhos, véu claro, manto lilás-escuro)\n"
    "  jose: { pele: '#c99a72', manto: '#8a6440', barra: '#e6d3b0', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },\n"
    "  gabriel: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },\n"
    "  isabel: { pele: '#e0b490', manto: '#7a5a86', barra: '#d8ccb8', faixa: '#e8dcc0', cabelo: '#e4e0d8', estilo: 'longo', capuz: '#efe6d4', cilios: true, rugas: true },\n};")
rep("mulher: 2.4, marido: 2.4, pobre: 2.4, viuva: 2.4, v1: 1.6, v2: 1.6 };   // [170]", "mulher: 2.4, marido: 2.4, pobre: 2.4, viuva: 2.4, v1: 1.6, v2: 1.6, jose: 2.4, gabriel: 1.4, isabel: 2.4 };   // [175]")
rep("mulher: 2, marido: 11, pobre: 13, viuva: 17, v1: 19, v2: 23 };   // [170]", "mulher: 2, marido: 11, pobre: 13, viuva: 17, v1: 19, v2: 23, jose: 29, gabriel: 89, isabel: 31 };   // [175]")
rep("const GRUPO_PAL = [[7.12, 7.68, 'todo mundo'], [45.55, 46.00, 'muitas'], [60.04, 60.96, 'público inteiro']];   // [170]",
    "const GRUPO_PAL = [];   // [175] (nenhuma palavra de grupo na narração 176)")
rep("const DIR = {};   // (ninguém parte nesta história)", "const DIR = {};   // [175] o anjo SAI no 18 (DIR.gabriel, em p_pos175.js)")
# a P2 e a P4 da 170 falam de palavras e adereços da 170 (\"pega lã\", \"segura a roca\", \"rubi\"), que não existem nesta narração
rep("const VERBOS170 = [[25.84, 'lã e linho'], [30.76, 'roca'], [31.95, 'fuso'], [50.88, 'roca']];",
    "const VERBOS170 = [];   // [175] (os verbos da 170 — pega lã, segura a roca, pega o fuso — não existem na narração 176; os verbos de 175 estão nos planos e na Q7)")
rep("  if (_t >= 14.12 && _t < 14.76) { if (!visivel(RUBIS))", "  if (_cena.startsWith('05 rubi') && _t >= 14.12 && _t < 14.76) { if (!visivel(RUBIS))   /* [175] só no plano dos rubis da 170 (não existe aqui) */")
# _pose guarda o semOrelhas (Q2)
rep("luz: !!ELENCO[k].luz,", "luz: !!ELENCO[k].luz, semOrelhas: !!p.semOrelhas, palp: p.palp || 0, rosto: p.rosto ? { ...p.rosto } : null,")   # [r3] rosto: a troca de expressão animada (Q12)   # [r2] palp: as pálpebras (Q10 e os olhos fechados da AUDIT)
# [r2] olhos fechados pelas pálpebras (palp ≥ 0,5) contam como fechados para a AUDIT herdada; falaPerplexo é da família 'duvida' (como em 133)
rep("    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),", "    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e) || ((_pose[k] || {}).palp || 0) >= 0.5).map(([k]) => k),   // [175 r2] + as pálpebras")
rep("  perplexo: 'duvida', confuso: 'duvida',", "  perplexo: 'duvida', falaPerplexo: 'duvida', confuso: 'duvida',")
# o reset do render: o estado novo
rep("_apoio170 = []; _obj170 = null;   // [170]", "_apoio170 = []; _obj170 = null; _falaAtiva175 = new Set(); _fio175 = null; _entra175 = null; _luz175 = null; _luzAnjo175 = 0; CIL_A.G.scale.set(1, 1, 1);   // [170] [175]")
# [r1] a Q9 (regra 42): a luz medida ao lado dos ombros SEM e COM os brilhos, nas duas leituras que o AUDIT já faz
rep("  _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco),", "  _semBrilho = true; render(t); const _q9s = q9Ativa() ? luzLados175(_luz175.k) : null; const r0 = auditoria(), base = lumRosto(r0.foco),")
rep("  checaCor(cores, r, t);", "  checaCor(cores, r, t); checaSalto175(r, t);   // [175 r2 Q10]\n  if (_q9s !== null && q9Ativa()) { const c = luzLados175(_luz175.k); if (c !== null && c - _q9s < Q9_LIM) r.caixas.push(`CONTRALUZ fraco em ${_luz175.k}: +${(c - _q9s).toFixed(1)} de luminância ao lado dos ombros (< ${Q9_LIM}: regra 42) [175 Q9]`); r.q9 = c === null ? null : c - _q9s; r.q9s = _q9s; r.q9px = _q9px; }   // [175 Q9]")
# [r3] Q12: fala() registra a expressão de fala cuja janela está ativa neste quadro
rep("const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return", "const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); if (t >= a && t < b) _falaAtiva175.add(A); return")
open(D + '../main.js', 'w').write(s + ('\n' if not s.endswith('\n') else ''))
print('main.js:', s.count('\n') + 1, 'linhas')
