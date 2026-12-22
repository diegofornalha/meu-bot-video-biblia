# monta historias/168-dez-virgens/main.js a partir do main.js APROVADO da 110 (partes/base110.js, a mesma cópia fiel que a 113 e a 164 aprovadas usam)
#   + as partes [164] (p_pos.js, p_audit.js, p_teste.js: a 164 aprovada, a mais recente) + as partes [168]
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
rep("const W = 1080, H = 1920, DUR = 65.76;   // áudio (64,96) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 65.68;   // áudio (64,88) + respiro de 0,8 s do render.sh")
# 2. o ELENCO: o da 110 inteiro (a auditoria herdada conhece os cartões) + JOÃO (a 164 usa nas partes herdadas) + as DEZ MOÇAS e o NOIVO [168]
#    as moças: as MESMAS cinco peles nas duas metades (#e2b48c, #d9a87e, #c99a72, #b98a62, #8a5a3e: regra V1), véu claro, túnica comprida; nada sensual
MOCAS = [
  ("p1", "#c99a72", "#2f6aa0", "#efe2c4", "#d89a30"), ("p2", "#e2b48c", "#6a8a3a", "#f2e6c8", "#a8443a"), ("p3", "#8a5a3e", "#d8a830", "#f4ecd8", "#7a3a2a"),
  ("p4", "#d9a87e", "#7a3a6a", "#efd8a8", "#3a6a8a"), ("p5", "#b98a62", "#2e7a7a", "#f0dcb0", "#c8a040"),
  ("i1", "#d9a87e", "#c84a78", "#f2e2b8", "#d8a030"), ("i2", "#8a5a3e", "#5a5aa8", "#efe2c4", "#c87a30"), ("i3", "#e2b48c", "#9a7ac0", "#f4e8cc", "#5a3a8a"),
  ("i4", "#c99a72", "#3a9a5a", "#f2ead8", "#c85a3a"), ("i5", "#b98a62", "#b04040", "#efd8a8", "#d8b040")]
# [168] a FAIXA (cinto) de cada moça bem longe da cor do véu (a regra 199 lê os pixels da cor do véu: um cinto creme junto da mão contava como véu)
el = "  joao: { pele: '#d9a87e', manto: '#2e6a78', barra: '#e8c050', faixa: '#e8dcc0', cabelo: '#e4e0d8', estilo: 'curto', barba: '#ece8e0', rugas: true },   // [164]\n"
for k, pele, manto, veu, faixa in MOCAS:
    el += f"  {k}: {{ pele: '{pele}', manto: '{manto}', faixa: '{faixa}', cabelo: '#2a1d16', estilo: 'longo', capuz: '{veu}', cilios: true }},   // [168] moça da aldeia\n"
el += "  noivo: { pele: '#c99a72', manto: '#9a2a3a', barra: '#e8c050', faixa: '#e8c050', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },   // [168] o NOIVO: homem comum, manto vermelho de festa\n"
rep("const ELENCO = {\n  jesus:", "const ELENCO = {\n" + el + "  jesus:")
rep("const HD = { jesus: 2.4,", "const HD = { p1: 2.0, i1: 2.0, i2: 1.6, p2: 1.6, noivo: 2.4, jesus: 2.4,")
# 3. quem a frase cita
bloco("const CITA = [", "];\n", "\n".join(["const CITA = [",
  "  [0.40, 0.64, ['noivo']],      // \"tem um NOIVO\"",
  "  [15.40, 15.72, ['noivo']],    // \"como o NOIVO demora\"",
  "  [23.16, 23.70, ['noivo']],    // \"eis o NOIVO!\"",
  "  [42.16, 42.56, ['noivo']],    // \"o NOIVO chega\"",
  "  [45.20, 45.40, ['noivo']],    // \"entra com ELE\"",
  "  [52.04, 52.24, ['noivo']],    // \"e ELE solta seco\"",
  "];", ""]), True)
# 4. as palavras-chave, as ações e os cortes
CORTES = [0, 1.52, 4.16, 6.78, 8.40, 10.54, 11.68, 12.70, 15.08, 16.40, 18.66, 20.36, 22.62, 25.24, 27.40, 28.93, 31.23, 33.80, 35.40, 37.75, 39.20, 41.95, 43.10, 46.20, 47.65, 49.85, 51.87, 55.92, 58.05, 60.90]
ACOES = [1.0, 3.3, 5.0, 7.7, 9.5, 11.0, 12.1, 13.3, 15.6, 17.6, 18.9, 21.5, 23.3, 25.95, 27.6, 28.2, 29.6, 30.4, 32.6, 34.6, 35.5, 37.9, 39.6, 42.3, 44.6, 46.4, 46.75, 49.2, 50.5, 53.0, 54.5, 56.5, 59.0, 61.8]
bloco("// [110 · W13] KEYS_I montada", "const inicioPlano", P('keys.js') + "\n" + "\n".join([
  "// instantes de AÇÃO (o noivo ajeita a faixa, as lâmpadas, o potinho que sobe, as que saem, o cochilo, o grito, o despertar, o ajeitar, a chama que se apaga, o pedido, o não, o apontar, a corrida, a chegada, a entrada, a porta, a batida, o não conheço, o silêncio, a porta fechada)",
  "const KEYS = KEYS_I.map(x => x[0]), ACOES = " + repr(ACOES) + ";",
  "const CORTES = " + repr(CORTES) + ";",
  ""]))
rep("const DIR = { segue: 1 };   // [regra 104] Jesus e quem vai atrás dele andam da ESQUERDA para a DIREITA", "const DIR = { segue: 1, chega: 1, compra: -1, volta: 1, noivoVem: -1 };   // [168 · regra 104] as que chegam e as que voltam andam para a DIREITA (para a casa da festa); as que vão comprar e o noivo (que vem de longe, da direita), para a ESQUERDA")
# 5. posições e efeitos [164] + [168], antes do render
rep("function render(t) {\n", P('p_pos.js') + "\n" + P('p_pos168.js') + "\nfunction render(t) {\n")
rep("  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n",
    "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;\n  ARCO.visible = false; _arco = null; _separa = null; _luzPlano = false; _gloria = null; _orantes = []; _lei = null; _ceuEstrelas = false; _pena = null; _escrevendo = false; PENA.visible = false; TABUAS.visible = false; PEDRA_T.visible = false; GLORIA_M.visible = false; MESA_LG.visible = true; if (TAPETE_M) TAPETE_M.visible = true; INCENS.visible = false; RAIOS.forEach(m => m.visible = false); ESTR113.forEach(m => m.visible = false); CHAMA3.scale.setScalar(1); LAMPA_H.visible = false; _deFora = null; _agua164 = null; _lampa164 = null; _olhaLuz = null; _luzGrupo = null; _palma164 = null; _ceuLugar = 'cafar';   // [113] + [164]\n"
    "  LAMPAS.forEach(G => G.visible = false); POTES.forEach(G => G.visible = false); _lampas168 = []; _potes168 = []; _apaga168 = []; _porta168 = null; _noite168 = false; _dentro168 = false; _conta168 = null; _sono168 = []; _pede168 = null; _iLam = 0; _iPot = 0; DENTRO_G.visible = false; CASA_N.visible = false; portaF(0);   // [168]\n")
rep("perg: !!p.pergaminho });", "perg: !!p.pergaminho, perfil: p.perfil || 0, gira: p.gira || 0, estreita: p.estreita || 0 });")   # [164 r1] a cabeça de perfil na pose guardada
rep("    for (const sd of [-1, 1]) { const P = poseCartao(k, ...rotCab(po, sd * 105 + (po.nega || 0), dv - 130)), q = proj(P.x, P.y, P.z);",
    "    for (const sd of [-1, 1]) { const es = 1 - 0.42 * Math.min(1, po.estreita || 0), gi = Math.min(1, po.gira || 0); const P = po.perfil ? poseCartao(k, ...rotCab(po, es * (sd < 0 ? 0 : 60 * po.perfil) + (po.nega || 0), dv - 130 + (sd < 0 ? 10 : 0))) : poseCartao(k, ...rotCab(po, es * (sd < 0 ? -105 + 80 * gi : gi > 0 ? 40 + 80 * gi : 105) + (po.nega || 0), dv - (sd > 0 && gi > 0 ? 100 : 130))), q = proj(P.x, P.y, P.z);")
# 6. os planos [168]
bloco("  // efeitos presos a cartões são POSTOS no fim de cada plano", "  // [110 · W11] a luz da cura e o fio", P('p_render168.js') + "\n")
# 7. a luz divina: nesta história NÃO há luz de Deus (nenhum plano da luz)
rep("    if (divina && (!ALIANCA.some(c => _cena.startsWith(c)) || _t < 54.5)) res.caixas.push('LUZ DIVINA fora da cura (só no plano 20)'); }",
    "    if (divina && !_luzPlano) res.caixas.push('LUZ DIVINA acesa (nesta história não há luz de Deus em plano nenhum)'); }   // [168]")
# 8. a AUDIT [164] + [168] e os casos de teste
rep("  auditoria110(res, vis);", "  auditoria110(res, vis);\n  auditoria164(res, vis);\n  auditoria168(res, vis);")
bloco("function testeQuebra(T, t) {", "// câmera parada de um close", P('p_audit.js') + "\n" + P('p_audit168.js') + "\n" + P('p_teste.js') + "\n")
# 9. [168 r2] a amostra de COR do rosto (checaCor) pula o rosto ATRÁS DA PAREDE da casa (como pula o que está atrás de outro cartão: parede não é tingimento);
#    quem está no _foco nunca pode estar atrás dela (PA, em p_audit168.js). E a tabela de DESTAQUE (V1d) montada uma vez, antes do 1º quadro auditado
rep("      if (atrasDeCartao(P, vis.filter(([o]) => o !== k))) { ok = false; break; }\n",
    "      if (atrasDeCartao(P, vis.filter(([o]) => o !== k)) || atrasDaParede168(P)) { ok = false; break; }   // [168 r2] parede não é tingimento\n")
rep("window._cards = cards; window._ev = s => eval(s);   // (depuração)\n",
    "window._cards = cards; window._ev = s => eval(s);   // (depuração)\n{ const A0 = window.AUDIT; window.AUDIT = t => { if (!_dest168) _dest168 = destaque168(); return A0(t); }; }   // [168 r2 · V1d] a tabela de destaque do vídeo inteiro\n")
open(D + '../main.js', 'w').write(s + ('' if s.endswith('\n') else '\n')); print(len(s.split('\n')))
