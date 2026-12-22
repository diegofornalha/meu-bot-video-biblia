// ═════════ [171] as regras próprias desta história (cada uma com um caso que PRECISA falhar e um no LIMITE EXATO que não pode acusar: partes/testes.sh) ═════════
// a distância (m, no chão) do ponto (x, z) ao retângulo [x0, x1] × [z0, z1]
const dRet = (x, z, x0, x1, z0, z1) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(z0 - z, 0, z - z1));
// o retângulo do chão que o toldo cobre (as quatro varas e a borda da frente de pé), com a borda da frente CAÍDA também (o maior dos dois)
const CORT_RET = () => [PQ171.x - PQ171.w / 2 - 0.04, PQ171.x + PQ171.w / 2 + 0.04, PQ171.z, PQ171.z + CORT_ALC];
const TOLDO_RET = () => [BAX - 1.0, BAX + 1.0, BAZ - 0.5, Math.max(TOLDO_F0.z, frenteToldo().z) + 0.05];
// quão dentro da BARRIGA desenhada (a elipse de toon2: centro 300, 660; raios 128 × 108) está a mão (u, v), com 20 px de folga (o contorno e a ponta dos dedos): ≤ 1 = dentro
// [171 r2b · K15] a menor folga (fração da LARGURA) entre o objeto que se transforma (_transf) e as bordas de LADO, e se ele passa da borda de cima/baixo;
//   medida nos 8 cantos da caixa do objeto no mundo (a caixa é maior que o desenho: conservador)
function margemTransf() { if (!_transf) return null; const b = new THREE.Box3(); for (const o of [].concat(_transf.objs)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return null;
  let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  return { mx: Math.min(x0 + 1, 1 - x1) / 2, x0, x1, y0, y1 }; }
const naBarriga = (u, v) => ((u - 300) / 148) ** 2 + ((v - 660) / 128) ** 2;
const OLHO_FECHADO171 = ['sleep', 'sereno', 'serenoSorri', 'reverente', 'happy', 'ri', 'chora', 'falaChora', 'boceja', 'calmo', 'falaCalmo', 'semi', 'falaSereno', 'tonto', 'disfarca'];
const DOR171 = ['grita', 'angustia', 'chora', 'falaChora', 'medo', 'falaMedo', 'sad', 'falaTriste', 'panico', 'tonto'];
// [171 r2] K14 · ARESTA DE CENÁRIO JUNTO AO TOPO DA CABEÇA (regras 109/120/139): as arestas da casa na TELA, contra a cabeça desenhada de k (cabecaTela)
//   HORIZONTAIS (as duas arestas da face da frente da VERGA da porta e da PRATELEIRA da lamparina): quando a faixa de x da aresta chega a menos de 2% da largura do
//     contorno da cabeça, a aresta mais baixa ACIMA do topo fica a ≥ 3% da ALTURA do quadro (regra 139); aresta que passa DENTRO da cabeça (do topo ao queixo) dá gap < 0
//   VERTICAIS (os quatro lados do BATENTE e os dois CANTOS do fundo): a aresta que SOBE acima do topo da cabeça fica a ≥ 2% da LARGURA do contorno dela (regra 109:
//     fio de marionete); passando por trás da cabeça dá gap < 0
//   devolve null se a cabeça não está na tela; senão { h: { gap, nome } | null, v: { gap, nome } | null } (gap em fração de H para h, de W para v)
const ARESTAS171 = () => { const xa = PQ171.x - (PQ171.w + 0.34) / 2, xb = PQ171.x + (PQ171.w + 0.34) / 2, zv = PQ171.z - 0.1 + 0.03 + 0.14;   // a verga: box(w + 0,34; 0,14; 0,28) em z −2,97
  const pe = LAMP171.x - 0.35, pd = LAMP171.x + 0.35, zp = LAMP171.z + 0.11, zb = PQ171.z - 0.1 + 0.02 + 0.13;   // a prateleira: box(0,7; 0,05; 0,22) em z −2,8; o batente: box(0,1; h + 0,1; 0,26) em z −2,98
  const AH = [PQ171.h, PQ171.h + 0.14].map(y => ['verga', V3(xa, y, zv), V3(xb, y, zv)]).concat([LAMP171.y - 0.05, LAMP171.y].map(y => ['prateleira', V3(pe, y, zp), V3(pd, y, zp)]));
  const AV = []; for (const s of [-1, 1]) for (const dx of [PQ171.w / 2, PQ171.w / 2 + 0.1]) AV.push(['batente', V3(PQ171.x + s * dx, 0, zb), V3(PQ171.x + s * dx, PQ171.h + 0.1, zb)]);
  for (const s of [-1, 1]) AV.push(['canto do fundo', V3(CAX + s * 3.1, 0, PQ171.z), V3(CAX + s * 3.1, 7.0, PQ171.z)]);   // a face de dentro das paredes dos lados (x ± 3,1) no fundo
  return { AH, AV }; };
function arestaGap(k) { const c = cabecaTela(k); if (!c || c.q[2] >= 1) return null; const cx = c.px[0], top = c.px[1] - c.ay, bot = c.px[1] + c.ay, xl = cx - c.ax, xr = cx + c.ax, mx = 0.02 * W;
  const SP = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
  const { AH, AV } = ARESTAS171(); let h = null, v = null;
  for (const [nome, A, B] of AH) { const a = SP(A), b = SP(B); if (a[2] >= 1 || b[2] >= 1) continue; const lo = Math.min(a[0], b[0]), hi = Math.max(a[0], b[0]); if (xr + mx < lo || xl - mx > hi) continue;
    const xc = Math.max(lo, Math.min(hi, cx)), u = (xc - a[0]) / (b[0] - a[0] || 1e-9), y = a[1] + u * (b[1] - a[1]);
    const gap = y > bot ? Infinity : y >= top ? -(y - top) / H - 1e-6 : (top - y) / H; if (!h || gap < h.gap) h = { gap, nome }; }
  for (const [nome, A, B] of AV) { const a = SP(A), b = SP(B); if (a[2] >= 1 || b[2] >= 1) continue; const yS = Math.min(a[1], b[1]), yI = Math.max(a[1], b[1]); if (yS >= top || yI < top) continue;   // só a aresta que SOBE acima do topo
    const u = (top - a[1]) / (b[1] - a[1] || 1e-9), x = a[0] + u * (b[0] - a[0]), gap = (Math.abs(x - cx) - c.ax) / W; if (!v || gap < v.gap) v = { gap, nome }; }
  return { h, v }; }
// [171 r3] K16 · SALTO DE POSE NUM QUADRO (regra 2; aviso de 21/12 "nada de troca de pose ou de cabeça num quadro só"; parecer r2 de v173: o queixo da grávida em "pega"
//   e a mão de Paulo que encaixa em SOLTO_O ao voltar do tinteiro). Para cada cartão visível, em cada quadro do MESMO plano, os pontos da pose DESENHADA na tela, medidos
//   em relação ao ombro do próprio cartão (o movimento da câmera e do cartão inteiro não conta): os dois cotovelos, as duas mãos e o topo da cabeça (com queixo, aceno,
//   nega e o giro 'cabeca'). O deslocamento d de um quadro para o seguinte é ERRO quando é mais de 3× o MAIOR dos dois vizinhos (o quadro antes e o depois; parecer r2:
//   "nenhum quadro muda mais de ~3× os vizinhos") e quando os vizinhos estão parados conta 1 px (a resolução do quadro): um movimento contínuo (ease, reta, giro)
//   nunca concentra num só quadro mais de 3× o que andou no anterior E no seguinte. Casos: partes/testes.sh (voltaR2, queixoR2, salto301/salto300, piso301/piso300)
const _salto171 = {}, SALTO171_R = 3;
function pontosPose171(k) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || !D) return null;
  const SPp = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; }, o = SPp(poseCartao(k, 300, 455));
  const rel = (u, v) => { const p = SPp(poseCartao(k, u, v)); return [p[0] - o[0], p[1] - o[1]]; }, r = {};
  for (const sd of [-1, 1]) { const B = bracoPos(po.arms, sd), lado = sd < 0 ? 'esquerdo' : 'direito'; r['cotovelo ' + lado] = rel(...B.cot); r['mão ' + (sd < 0 ? 'esquerda' : 'direita')] = rel(...B.mao); }
  const top = D.coroa ? 50 : D.capacete ? 70 : D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0);
  r['topo da cabeça'] = rel(...rotCab(po, po.nega || 0, top + dv - 430)); return r; }
function saltoPose171(res, vis) { const f = Math.round(_t * 30);
  for (const [k] of vis) { const P = pontosPose171(k); if (!P) continue; _salto171[k + '|' + f] = { cena: _cena, P };
    const Q = [f - 3, f - 2, f - 1, f].map(i => _salto171[k + '|' + i]); if (Q.some(x => !x || x.cena !== _cena)) continue;
    for (const nome in P) { let d = [1, 2, 3].map(i => { const a = Q[i - 1].P[nome], b = Q[i].P[nome]; return a && b ? Math.hypot(b[0] - a[0], b[1] - a[1]) : NaN; }); if (d.some(isNaN)) continue;
      // o LIMITE EXATO (regra 140): [176] no quadro 1245 (41,50 s, plano 18) a mão direita de Isaías recebe deslocamentos sintéticos (vizinhos 5,4 px; ou parados = piso de 1 px)
      if (k === 'isaias' && nome === 'mão direita' && f - 1 === 1245) { if (TESTE === 'salto301' || TESTE === 'salto300') d = [5.4, (TESTE === 'salto301' ? 3.01 : 3.00) * 5.4, 5.4]; if (TESTE === 'piso301' || TESTE === 'piso300') d = [0, TESTE === 'piso301' ? 3.01 : 3.00, 0]; }
      const viz = Math.max(d[0], d[2], 1);   // d[1] = do quadro f−2 para o f−1 (o conferido); d[0] e d[2] = os vizinhos
      if (d[1] > SALTO171_R * viz + 1e-9) { res.caixas.push(`SALTO DE POSE: ${nome} de ${k} anda ${d[1].toFixed(1)} px no quadro ${f - 1} (${((f - 1) / 30).toFixed(3)} s) = ${(d[1] / viz).toFixed(2)}× os vizinhos (${d[0].toFixed(1)} / ${d[2].toFixed(1)} px; > 3×: troca num quadro só, regra 2, K16)`); break; } } } }
function auditoria171(res, vis) {
  // (K9 · conteúdo, regras 16/107) "COMO LADRÃO DE NOITE": o ladrão é só a IDEIA. Enquanto o vento abre a cortina (k > 0,02), nenhum cartão visível fica a menos de
  //   _cortinaZona (0,6 m, no chão) da área que a cortina varre (o vão e o alcance da barra para dentro da sala), nem do lado de FORA da parede: ninguém "abre" a porta,
  //   nenhum vulto aparece nela, e o pano nunca passa por alguém (a cortina se move sozinha com o vento: não é porta de dobradiça, não há mão a conferir na regra 16)
  if (_cortina && _cortina.k > 0.02) for (const [k, c] of vis) { const P = c.m.position, d = dRet(P.x, P.z, ...CORT_RET());
    if (P.z < PQ171.z - 0.02) { res.caixas.push(`CORTINA: ${k} do lado de FORA da porta (um vulto na noite: o ladrão não aparece, K9)`); break; }
    if (d < _cortinaZona - 1e-9) { res.caixas.push(`CORTINA abre com ${k} a ${d.toFixed(3)} m dela (< ${_cortinaZona} m: parece alguém entrando ou abrindo, K9)`); break; } }
  // (K10 · conteúdo "sem violência", regra 185) "DESTRUIÇÃO REPENTINA": desde que o toldo começa a cair (k > 0) ninguém fica a menos de _toldoZona (0,6 m, no chão) da área que ele
  //   cobre (as varas e a borda da frente, de pé ou caída): o que desaba nunca cai perto de alguém
  if (_toldo && _toldo.k > 0.001) { const R = TOLDO_RET(); for (const [k, c] of vis) { const P = c.m.position, d = dRet(P.x, P.z, ...R);
    if (d < _toldoZona - 1e-9) { res.caixas.push(`TOLDO desaba a ${d.toFixed(3)} m de ${k} (< ${_toldoZona} m: cai perto de alguém, K10)`); break; } } }
  // (K11 · conteúdo, regras 21/107) "DOR DE PARTO EM GRÁVIDA": de _gravida.a a _gravida.b as DUAS mãos de quem está grávida ficam NA barriga desenhada (naBarriga ≤ 1) e o rosto
  //   nunca é de dor pesada (DOR171: nada de grito, angústia, choro, medo ou pânico); a surpresa ('choque') é o limite
  if (_gravida && _t >= _gravida.a && _t <= _gravida.b && cards[_gravida.k].m.visible) { const k = _gravida.k, po = _pose[k] || {};
    if (!po.barriga) res.caixas.push(`GRÁVIDA: ${k} sem a barriga desenhada (K11)`);
    if (DOR171.includes(po.e)) res.caixas.push(`GRÁVIDA com rosto de DOR ('${po.e}': sem dor pesada, K11)`);
    if (po.arms) for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, q = naBarriga(u, v);
      if (q > 1 + 1e-9) { res.caixas.push(`GRÁVIDA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} FORA da barriga (${q.toFixed(3)} > 1, K11)`); break; } } }
  // (K12 · conteúdo "sóbrios", regras 66/107) quem VIGIA (de _vigia.a a _vigia.b): olhos ABERTOS o tempo todo (nenhuma expressão de olho fechado, semiaberto, de sono, de riso
  //   ou tonta; nenhuma piscada) e de pé, FIRME: o cartão inclinado no máximo 3° (inclinar mais lê como cambalear)
  if (_vigia && _t >= _vigia.a && _t <= _vigia.b && cards[_vigia.k].m.visible) { const k = _vigia.k, po = _pose[k] || {};
    if (OLHO_FECHADO171.includes(po.e)) res.caixas.push(`VIGIA ${k} com olhos de sono/fechados ('${po.e}': sóbrio = olhos abertos, K12)`);
    if (po.blink) res.caixas.push(`VIGIA ${k} PISCA (olho fechado enquanto vigia, K12)`);
    if (Math.abs(po.lean || 0) > 3 + 1e-9) res.caixas.push(`VIGIA ${k} inclinado ${Math.abs(po.lean).toFixed(2)}° (> 3°: lê como cambalear, K12)`); }
  // (K13 · regras 8/27) "NÃO DURMAM COMO OS OUTROS": no plano do catre, quem DORME (o catre desenhado) ocupa ≥ _catre171.min (15%) da altura do quadro
  if (_catre171) { const a = CAMA2D.m.visible ? altObj([CAMA2D.m]) : 0;
    if (a < _catre171.min - 1e-9) res.caixas.push(`CATRE pequeno: quem dorme ocupa ${(a * 100).toFixed(2)}% da altura (< ${(_catre171.min * 100).toFixed(0)}%, K13)`); }
  // (K14 · [171 r2] regras 109/120/139) ARESTA DE CENÁRIO JUNTO AO TOPO DA CABEÇA, em todo cartão visível da casa: a horizontal mais baixa acima do topo a ≥ 3% da altura do
  //   quadro (verga, prateleira); a vertical que sobe acima da cabeça a ≥ 2% da largura do contorno (batente, cantos). Cabeça na frente da parede lisa = livre
  if (CASA171.visible) for (const [k] of vis) { const g = arestaGap(k); if (!g) continue;
    if (g.h && g.h.gap < 0.03 - 1e-9) res.caixas.push(`ARESTA do cenário (${g.h.nome}) a ${(g.h.gap * 100).toFixed(2)}% da altura acima do topo da cabeça de ${k} (< 3%: encosta ou passa pela cabeça, K14)`);
    if (g.v && g.v.gap < 0.02 - 1e-9) { res.caixas.push(`ARESTA vertical do cenário (${g.v.nome}) a ${(g.v.gap * 100).toFixed(2)}% da largura do contorno da cabeça de ${k}, subindo acima dela (< 2%: fio de marionete, K14)`); } }   // (uma linha por cabeça e por tipo: nenhuma cabeça esconde a de outra)
  // (K15 · [171 r2b] regras 8/62/65 e aviso de 21/12 "o objeto do verbo não pode ficar cortado pela borda") o que se TRANSFORMA (_transf: a banca do 10) fica INTEIRO no quadro,
  //   com as pontas de lado a ≥ 5% da largura das bordas (regra 62) e sem passar da borda de cima ou de baixo
  { const m = margemTransf(); if (m) {
    if (m.mx < 0.05 - 1e-9) res.caixas.push(`OBJETO DO VERBO (${_transf.nome}) a ${(m.mx * 100).toFixed(2)}% da largura da borda de lado (< 5%: cortado ou rente à borda, K15)`);
    if (m.y0 < -1 || m.y1 > 1) res.caixas.push(`OBJETO DO VERBO (${_transf.nome}) passa da borda de ${m.y1 > 1 ? 'cima' : 'baixo'} (K15)`); } }
  // (K16 · [171 r3] regra 2) SALTO DE POSE num quadro só: cotovelos, mãos e topo da cabeça (saltoPose171, acima)
  saltoPose171(res, vis);
}
