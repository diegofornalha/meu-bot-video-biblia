# [170] monta historias/170-proverbios31/main.js a partir do main.js APROVADO da 121 (partes/base121.js, cópia fiel; a pasta 121 não é tocada) + as partes [170]:
#   p_head.js (cabeçalho), keys.js (palavras-chave, gerado por gerar_keys.py do _timestamps.json da narração 168), p_pos.js (posições, adereços, poses),
#   p_render.js (os 25 planos), p_audit.js (a AUDIT própria), p_teste.js (os casos que PRECISAM falhar)
#   python3 partes/montar.py   (rodar de qualquer lugar)
import os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
src = open(D + 'base121.js').read().split('\n')
L = lambda a, b: src[a - 1:b]
P = lambda n: open(D + n).read().rstrip('\n').split('\n')
chk = [(20, 'import * as THREE'), (23, 'const W = 1080'), (633, 'const CITA = ['), (651, '];'), (1149, '  auditoria121(res, vis); auditoria122(res, vis);'), (1269, '// palavras-chave'),
       (1271, 'const KEYS_I = '), (1272, '// instantes de AÇÃO'), (1274, 'const KEYS = '), (1275, 'const CORTES'), (1581, 'function render(t) {'), (1622, '  // ═════════ [121] os PLANOS'),
       (1896, '  if (MOLDURA.visible) moldura(true);'), (2105, '// casos que PRECISAM falhar'), (2107, 'const _q = '), (2108, 'function testeQuebra(T, t) {'), (2189, '}'), (2192, 'window.DUR = DUR;')]
for n, s in chk: assert src[n - 1].startswith(s), (n, src[n - 1][:70])
o = []
o += P('p_head.js'); o += [''] + L(20, 22)
o += ["const W = 1080, H = 1920, DUR = 62.64;   // áudio (61,84) + respiro de 0,8 s do render.sh"]
o += L(24, 632)
W = {'mulher': 'mulher', 'marido': 'marido', 'pobre': 'pobre', 'viuva': 'viuva', 'v1': 'v1', 'v2': 'v2'}
o += ["const CITA = [   // [170] (início e fim de cada palavra, do _timestamps.json)",
      "  [0.40, 0.64, ['mulher']],     // \"uma mulher aí\"",
      "  [1.48, 2.00, ['mulher']],     // \"na dela\"",
      "  [5.56, 6.84, ['mulher']],     // \"'mulher virtuosa'\"",
      "  [13.12, 13.52, ['mulher']],   // \"o valor dela\"",
      "  [16.24, 16.56, ['marido']],   // \"o marido\"",
      "  [17.52, 17.68, ['mulher']],   // \"com ela\"",
      "  [22.40, 22.48, ['mulher']],   // \"ela só faz bem\"",
      "  [23.56, 23.92, ['marido']],   // \"pra ele\"",
      "  [25.10, 25.20, ['mulher']],   // \"ela vai lá\"",
      "  [35.84, 35.92, ['mulher']],   // \"que ela não fecha\"",
      "  [38.60, 39.28, ['pobre']],    // \"ao aflito\"",
      "  [40.60, 41.52, ['viuva']],    // \"ao necessitado\"",
      "  [46.96, 47.36, ['mulher']],   // \"mas você\"",
      "  [58.24, 58.32, ['mulher']],   // \"o que ela faz\"",
      "];"]
o += L(652, 1148); o += ['  auditoria121(res, vis); auditoria122(res, vis); auditoria170(res, vis);   // [170]']; o += L(1150, 1268)
o += P('keys.js')
o += ["// instantes de AÇÃO (a vizinha vira, a palma e a concha da pergunta, o brilho dos rubis, o marido vira e estende a palma, a panela pousa, o pão vai e chega,",
      "//   ela anda e pega o fardo, estica a lã, segura a roca, pega o fuso, a palma com o pão, o pão chega, o cesto vai e chega, chama, a mão no peito, as palmas",
      "//   das vizinhas, o balanço da cabeça, a flor que murcha e as pétalas que caem, a oração, as palmas do louvor, o cesto que sobe, as palmas do fim)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [4.5, 7.15, 8.75, 11.35, 14.12, 16.7, 19.35, 20.75, 22.3, 22.8, 23.08, 25.2, 25.7, 26.2, 27.5, 29.65, 30.6, 32.05, 32.4, 33.85, 36.15, 38.3, 38.6,",
      "  39.5, 40.1, 40.6, 42.35, 42.7, 43.25, 45.45, 46.8, 47.35, 49.0, 49.6, 50.0, 53.0, 53.84, 54.8, 55.8, 56.3, 58.15, 58.6, 60.85];",
      "const CORTES = [0, 3.30, 6.86, 8.40, 12.50, 15.95, 18.85, 20.10, 22.08, 24.80, 26.98, 30.35, 31.90, 34.58, 37.70, 39.30, 41.48, 44.30, 46.62, 48.80, 51.95, 54.55, 56.05, 57.95, 59.95];",
      "// [121] o plano NOVO → o plano aprovado de 096 de onde vêm a câmera (CAMOV) [170: não usado — as câmeras são próprias, cc() em p_pos.js]",
      "const BASE_DE = {};"]
o += L(1279, 1580)
o += P('p_pos.js')
o += L(1581, 1621)
o += P('p_render.js')
o += L(1896, 2104)
o += P('p_audit.js')
o += P('p_teste.js')
o += L(2190, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
# o banco de pedra de 081 vira o BANCO DA PORTA da mulher (à vista: o cesto de pães pousa nele); 0,70 m: as mãos chegam às pegas do cesto (regra 16)
rep("const BANCO = [0, -900], BANCO_H = 0.55;", "const BANCO = [-197.0, -0.72], BANCO_H = 0.65;   // [170] o banco de pedra NA SALA da mulher (x = KX + 3,0, diante da mesa): o cesto de pães pousa nele (16, 23, 24)")
rep("BANCO_H / 2, BANCO[1], 0.03); b.visible = false;", "BANCO_H / 2, BANCO[1], 0.03); b.visible = false; globalThis.BANCO_M = b; /* [170] só nos planos que o mostram */")
# o banquinho da casa: 0,55 m (as mãos chegam ao fuso de pé no copinho e às pétalas que caem)
rep("const BANQ = { x: KX + 1.9, z: -0.85, w: 0.6, d: 0.2, h: 0.39 };", "const BANQ = { x: KX + 1.9, z: -0.85, w: 0.8, d: 0.2, h: 0.39 };   // [170 r2] 0,39 m (a altura da 121) e 0,8 m de largura: o fuso no copinho, na ponta direita, fica onde a mão chega com o braço quase reto (sem o \"Z\")")
# [170] a mulher 10 cm mais para trás do banquinho (agora 0,55 m de altura: a borda não pode entrar no cartão)
rep("const MK = [KX + 1.9, -1.0];", "const MK = [KX + 1.9, -1.1];   // [170] (era −1,0)")
# o elenco novo (o de 121 fica, invisível: o código herdado ainda o nomeia)
rep("  a3: { pele: '#e2b48c', manto: '#d8b048', faixa: '#5a3a22', cabelo: '#6a3a1a', estilo: 'curto' },\n};",
    "  a3: { pele: '#e2b48c', manto: '#d8b048', faixa: '#5a3a22', cabelo: '#6a3a1a', estilo: 'curto' },\n"
    "  // [170] a MULHER (o visual aprovado de Marta: manto vinho, véu creme), o MARIDO (cabelo curto, barba, manto azul, sem turbante), o AFLITO (idoso, manto gasto),\n"
    "  //   a VIÚVA (véu escuro) e duas vizinhas\n"
    "  mulher: { pele: '#d9a87e', manto: '#8a2f45', barra: '#e8c070', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'longo', capuz: '#efe2c4', cilios: true },\n"
    "  marido: { pele: '#c99a72', manto: '#3f6a9a', barra: '#e6d3b0', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },\n"
    "  pobre: { pele: '#d0a27a', manto: '#6e6656', barra: '#6a5a40', faixa: '#5a4a30', cabelo: '#d8d4cc', estilo: 'curto', barba: '#d8d4cc' },\n"
    "  viuva: { pele: '#e0b490', manto: '#4f4a6e', barra: '#d8ccb8', faixa: '#e8dcc0', cabelo: '#5a4a40', estilo: 'longo', capuz: '#4a4458', cilios: true },\n"
    "  v1: { pele: '#d9a87e', manto: '#2f7a6a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'longo', capuz: '#f0d890', cilios: true },\n"
    "  v2: { pele: '#c48e66', manto: '#b8783a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8e0d0', cilios: true },\n};")
rep("const HD = { jesus: 2.4, marta: 2.4, maria: 2.4, d1: 1.6, d2: 1.6, d3: 1.6, a1: 1.6, a2: 1.6, a3: 1.6 };",
    "const HD = { jesus: 2.4, marta: 2.4, maria: 2.4, d1: 1.6, d2: 1.6, d3: 1.6, a1: 2.4, a2: 1.6, a3: 1.6, mulher: 2.4, marido: 2.4, pobre: 2.4, viuva: 2.4, v1: 1.6, v2: 1.6 };   // [170]")
rep("const SEED = { jesus: 1, marta: 2, maria: 3, d1: 5, d2: 7, d3: 9, a1: 53, a2: 59, a3: 61 };",
    "const SEED = { jesus: 1, marta: 2, maria: 3, d1: 5, d2: 7, d3: 9, a1: 53, a2: 59, a3: 61, mulher: 2, marido: 11, pobre: 13, viuva: 17, v1: 19, v2: 23 };   // [170]")
# [170] a V1 do v122 ("cara própria contra o v97") não se aplica: nenhum plano desta história refaz um plano de 096
rep("const CAM122_P = new Set(['08', '10', '12', '14', '16', '20', '23', '24', '25']);", "const CAM122_P = new Set([]);   // [170] (V1 do v122 desligada: os planos são novos, não há v97 para comparar)")
rep("const GRUPO_PAL = [[4.93, 5.53, 'discípulos']];   // [121]", "const GRUPO_PAL = [[7.12, 7.68, 'todo mundo'], [45.55, 46.00, 'muitas'], [60.04, 60.96, 'público inteiro']];   // [170]")
# o reset do render: os adereços novos
rep("  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, PAOZ, PANELA, PRATOS]) A.m.visible = false;",
    "  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, PAOZ, PANELA, PRATOS, ROCA, FUSO, LALINHO, MECHA]) A.m.visible = false; FIO.visible = false; COPO.visible = false; BANCO_M.visible = false; RUBIS.visible = false; VASO.visible = false; _apoio170 = []; _obj170 = null;   // [170]")
open(D + '../main.js', 'w').write(s + ('\n' if not s.endswith('\n') else ''))
print('main.js:', s.count('\n') + 1, 'linhas')
