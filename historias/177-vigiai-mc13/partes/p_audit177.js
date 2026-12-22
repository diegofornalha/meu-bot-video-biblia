// ═════════ [177] as regras próprias desta história (cada uma com um caso que PRECISA falhar e um no LIMITE EXATO que não pode acusar: partes/testes.sh) ═════════
// (K17) as palavras da HORA e o intervalo de cada uma (do JSON da narração 178): a hora à vista (o céu da rua no 11, o vão da porta no 12) tem peso ≥ 0,90 de "início" a "fim"
const HORA_PAL177 = [['tarde', 30.24, 30.80], ['meia', 30.96, 31.76], ['galo', 32.40, 32.80], ['manha', 33.20, 33.76]];
// o VÃO da porta da casa (a abertura entre os batentes, do chão à verga) nos dois planos que o limitam: a frente do batente (z −2,85) e o fundo da parede (z −3,11)
const VAO_Z177 = [PQ171.z + 0.05, PQ171.z - 0.21];
// onde o raio câmera → P cruza o plano z: [x, y]
const cruzaZ177 = (P, z) => { const C = cam.position, k = (z - C.z) / (P.z - C.z); return [C.x + (P.x - C.x) * k, C.y + (P.y - C.y) * k]; };
// a menor folga (fração da LARGURA do vão para os lados, da ALTURA do vão para cima/baixo) de uma lista de pontos do mundo vistos PELO vão (< 0 = escondido pela parede)
function folgaVao177(pts) { let m = Infinity; const x0 = PQ171.x - PQ171.w / 2, x1 = PQ171.x + PQ171.w / 2;
  for (const P of pts) for (const z of VAO_Z177) { const [x, y] = cruzaZ177(P, z); m = Math.min(m, (x - x0) / PQ171.w, (x1 - x) / PQ171.w, y / PQ171.h, (PQ171.h - y) / PQ171.h); } return m; }
// os 4 cantos da caixa do GALO na pintura (o desenho de desenhaGalo: x de −40 a +31, y de −65 a 0, vezes s, em cm do pano) levados ao pano de fora pela matriz do
//   próprio pano (NOITE_Q: 3,4 × 4,2 m; a posição e a ESCALA do pano entram na conta)
function cantosGalo177() { const { x, y, s } = GALO_P, out = []; NOITE_Q.updateMatrixWorld(true);
  for (const cx of [x - 40 * s, x + 31 * s]) for (const cy of [y - 65 * s, y]) out.push(NOITE_Q.localToWorld(V3(cx / 100 - 1.7, 2.1 - cy / 100, 0)));
  return out; }
// [177 r2] (K17c) o tamanho e a proporção do galo NA TELA: altura da caixa em fração da altura do quadro e o "esticão" = (largura/altura na tela) ÷ (largura/altura do desenho)
function galoTela177() { const q = cantosGalo177().map(P => proj(P.x, P.y, P.z)), xs = q.map(v => (v[0] + 1) / 2 * W), ys = q.map(v => (1 - v[1]) / 2 * H);
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys); return { alt: h / H, estica: (w / h) / GALO_ASP }; }
// (K18) os pontos de quem DORME no catre (o rosto, o peito e o quadril do desenho) e os de quem CHEGA (as duas mãos e o pé do cajado), na TELA
const pontosDorme177 = () => _cama ? [[300, 292], [300, 560], [300, 800]].map(([u, v]) => ptAdereco(CAMA2D, ...camaPx(u, v, _cama.th))) : [];
function pontosChega177(k) { const po = _pose[k]; if (!po || !po.arms) return []; const out = [-1, 1].map(sd => poseCartao(k, ...bracoPos(po.arms, sd).mao));
  if (po.cajado) out.push(poseCartao(k, bracoPos(po.arms, -1).mao[0], 965)); return out; }
function distChega177() { if (!_chega177 || !cards[_chega177.k].m.visible || !CAMA2D.m.visible) return null; const A = pontosChega177(_chega177.k), Bp = pontosDorme177(); let m = Infinity;
  for (const P of A) for (const Q of Bp) { const a = proj(P.x, P.y, P.z), b = proj(Q.x, Q.y, Q.z); m = Math.min(m, Math.hypot((a[0] - b[0]) * W / 2, (a[1] - b[1]) * H / 2) / W); } return m; }
// (K19) a distância entre as duas mãos DESENHADAS (no cartão, px) e a altura delas
const maosJuntas177 = k => { const po = _pose[k]; if (!po || !po.arms) return null; const a = bracoPos(po.arms, -1).mao, b = bracoPos(po.arms, 1).mao; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]), v0: Math.min(a[1], b[1]), v1: Math.max(a[1], b[1]) }; };
// ——— [177 r2] (K20) o plano 09: a PALMA do dono vai ao 2º servo e CADA servo PEGA uma coisa DIFERENTE; (K21) o PESSOAL (d1, d4, d5) no mesmo lugar do mundo no 01, no 05 e no 18 ———
const pw177 = P => { const q = proj(P.x, P.y, P.z); return [q[0], q[1]]; };   // ponto do mundo → [x, y] da tela (−1…1)
const fracW177 = (a, b) => Math.hypot((a[0] - b[0]) * W / 2, (a[1] - b[1]) * H / 2) / W;   // distância na tela, em fração da LARGURA
// a palma de merc: quanto ela andou, na tela, desde o lugar da 1ª palma (VOCE177: o servo de \"distribui\") — d em fração da largura, dx para a DIREITA (o 2º servo, d3, está à direita)
function palmaDesl177() { const po = _pose.merc; if (!po || !po.arms || !cards.merc.m.visible) return null; const [u, v] = bracoPos(po.arms, 1).mao, [u0, v0] = bracoPos(VOCE177, 1).mao;
  const a = pw177(poseCartao('merc', u0, v0)), b = pw177(poseCartao('merc', u, v)); return { d: fracW177(a, b), dx: (b[0] - a[0]) * W / 2 / W }; }
// quanto a peça já andou do ponto de repouso (fração da largura) e a distância da pega à mão desenhada
const percorrido177 = i => fracW177(pw177(ptAdereco(i.A, ...i.gr)), pw177(i.rest));
const naMao177 = i => fracW177(pw177(ptAdereco(i.A, ...i.gr)), pw177(maoW(i.k, i.sd)));
function auditoria177(res, vis) {
  // (K17 · pedido "o verbo na tela" + regra 131 da passagem de tempo) A HORA TROCA NA PALAVRA: de início a fim de "tarde", "meia-noite", "galo" e "manhã" a hora dita está
  //   à vista com peso ≥ 0,90 (o céu da tarde na rua; no vão da porta, a pintura da meia-noite, da madrugada do galo ou da manhã); e no 12 o VÃO inteiro fica no quadro
  for (const [h, a, b] of HORA_PAL177) if (_t >= a - 1e-9 && _t <= b + 1e-9) { const w = (_hora177 && _hora177.pesos[h]) || 0;
    if (w < 0.9 - 1e-9) res.caixas.push(`HORA "${h}" (${a}–${b} s) com peso ${w.toFixed(4)} à vista (< 0,90: a hora não troca NA palavra, K17)`); }
  if (_galo177 && NOITE_Q.visible) { const x0 = PQ171.x - PQ171.w / 2, x1 = PQ171.x + PQ171.w / 2, z = PQ171.z + 0.05;
    for (const [x, y] of [[x0, 0], [x1, 0], [x0, PQ171.h], [x1, PQ171.h]]) { const q = proj(x, y, z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) { res.caixas.push('HORA: o VÃO da porta sai do quadro (a hora não se vê inteira, K17)'); break; } } }
  // (K17b · regras 8/27/182) O GALO INTEIRO NA PALAVRA: de início a fim de "galo", a silhueta do galo (a caixa dela) fica INTEIRA à vista pelo vão, com folga ≥ 2% da largura
  //   e da altura do vão para cada batente, a verga e a soleira (nada de galo cortado pela parede), e dentro do quadro
  if (_galo177 && _t >= 32.40 - 1e-9 && _t <= 32.80 + 1e-9) { const C = cantosGalo177(), m = folgaVao177(C);
    if (m < 0.02 - 1e-9) res.caixas.push(`GALO a ${(m * 100).toFixed(2)}% do vão da porta (< 2%: cortado pela parede ou rente ao batente, K17b)`);
    if (C.some(P => { const q = proj(P.x, P.y, P.z); return q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1; })) res.caixas.push('GALO fora do quadro (K17b)'); }
  // (K17c · [177 r2] regras 8/27/107/182) O GALO DE VERDADE NA PALAVRA: de início a fim de "galo", a silhueta tem ≥ 10% da ALTURA do quadro e a proporção do desenho
  //   (o esticão largura/altura fica entre 1/1,05 e 1,05: na r1 o pano esticava a pintura 1,62× e o galo virava um oval achatado com riscos)
  if (_galo177 && _t >= 32.40 - 1e-9 && _t <= 32.80 + 1e-9) { const g = galoTela177();
    if (g.alt < 0.10 - 1e-9) res.caixas.push(`GALO pequeno: ${(g.alt * 100).toFixed(2)}% da altura do quadro (< 10%, K17c)`);
    if (g.estica > 1.05 + 1e-9 || g.estica < 1 / 1.05 - 1e-9) res.caixas.push(`GALO esticado: proporção ${g.estica.toFixed(4)}× a do desenho (fora de 1/1,05–1,05, K17c)`); }
  // (K18 · conteúdo "sem violência", regras 31/135/185) QUEM CHEGA NÃO ENCOSTA EM QUEM DORME: as mãos do dono (e o pé do cajado) ficam, na TELA, a ≥ 8% da largura
  //   do rosto, do peito e do quadril desenhados de quem dorme no catre (o dono só OLHA; a cara de raiva já é proibida pela regra 39 herdada)
  { const d = distChega177(); if (d !== null && d < 0.08 - 1e-9) res.caixas.push(`QUEM CHEGA (${_chega177.k}) a ${(d * 100).toFixed(2)}% da largura de quem dorme (< 8%: parece encostar ou acordar à força, K18)`); }
  // (K19 · verbo "orem", regras 3/85/197) ORAR = AS MÃOS JUNTAS NA PALAVRA: do fim de "orem" (_ora177.ate) em diante, as duas mãos DESENHADAS de cada um que ora ficam a
  //   ≤ 24 px uma da outra (no cartão; juntas na frente do corpo) e entre o peito e a cintura (v 480–700: nunca no rosto)
  if (_ora177 && _t >= _ora177.ate - 1e-9) for (const k of _ora177.ks) { if (!cards[k].m.visible) continue; const j = maosJuntas177(k); if (!j) continue;
    if (j.d > 24 + 1e-9) { res.caixas.push(`ORAR: as mãos de ${k} a ${j.d.toFixed(2)} px uma da outra (> 24: não estão juntas em "orem", K19)`); break; }
    if (j.v0 < 480 - 1e-9 || j.v1 > 700 + 1e-9) { res.caixas.push(`ORAR: as mãos de ${k} fora da frente do peito (v ${j.v0.toFixed(0)}–${j.v1.toFixed(0)}, K19)`); break; } }
  // (K20a · regra 58 + pedido \"cada um com seu trabalho\") A PALMA VAI AO 2º SERVO: de 22,80 (depois de \"cada um\", 22,40) até 23,80 a palma de merc está a ≥ 8% da largura do lugar da 1ª palma (\"distribui\"), para a direita
  if (_cena === '09 distribui' && _t >= 22.80 - 1e-9 && _t <= 23.80 + 1e-9) { const p = palmaDesl177();
    if (p && (p.d < 0.08 - 1e-9 || p.dx <= 0)) res.caixas.push(`PALMA do dono em \"cada um\" a ${(p.d * 100).toFixed(2)}% da largura da 1ª palma (< 8%, ou não foi para o 2º servo à direita, K20a)`); }
  // (K20b–e · regras 32/135 + \"cada um com seu trabalho\") CADA SERVO PEGA UMA COISA DIFERENTE, e ela VIAJA até a mão DENTRO da palavra \"trabalho\" (23,24–23,60):
  //   b) depois da palavra (≥ 23,80) a pega da peça está a ≤ 2% da largura da mão do servo (segura); c) ela percorreu ≥ 8% da largura desde o repouso (\"dar\" precisa de distância);
  //   d) até o começo da palavra (≤ 23,24) ela ainda NÃO percorreu 8% (a peça chega NA palavra, não antes); e) as duas peças são desenhos diferentes
  if (_cena === '09 distribui' && _tar177) { const its = _tar177.itens;
    for (const i of its) { if (!i.A.m.visible) res.caixas.push(`TAREFA: ${i.nome} invisível (K20)`); const perc = percorrido177(i);
      if (_t >= 23.80 - 1e-9) { const dm = naMao177(i);
        if (dm > 0.02 + 1e-9) res.caixas.push(`TAREFA: a mão de ${i.k} a ${(dm * 100).toFixed(2)}% da largura da pega de ${i.nome} (> 2%: não segura, K20b)`);
        if (perc < 0.08 - 1e-9) res.caixas.push(`TAREFA: ${i.nome} percorreu só ${(perc * 100).toFixed(2)}% da largura até a mão (< 8%: não é pegar/dar, K20c)`); }
      if (_t <= 23.24 + 1e-9 && perc >= 0.08 - 1e-9) res.caixas.push(`TAREFA: ${i.nome} já percorreu ${(perc * 100).toFixed(2)}% da largura antes de \"trabalho\" (23,24: a peça chega NA palavra, K20d)`); }
    if (_t >= 23.80 - 1e-9) { if (its.length < TAR177.length) res.caixas.push(`TAREFA: só ${its.length} de ${TAR177.length} servos pegam algo (K20)`);
      if (new Set(its.map(i => i.A.t.uuid)).size < its.length) res.caixas.push('TAREFA: os servos pegam a MESMA coisa (K20e: cada um com o seu trabalho)'); } }
  // (K21 · regras 52/192 + pedido) O PESSOAL (d1, d4, d5) NO MESMO LUGAR NO MUNDO no 01, no 05 e no 18 (e Jesus no 01 e no 18): presentes e a ≤ 1 cm do lugar (PESSOAL / JQ): ninguém aparece, some ou troca de lugar entre os planos
  if (_cena === '01 falando' || _cena === '05 orem' || _cena === '18 voces') { const ks = _cena === '05 orem' ? ['d1', 'd4', 'd5'] : ['jesus', 'd1', 'd4', 'd5'];
    for (const k of ks) { const c = cards[k].m; if (!c.visible) { res.caixas.push(`PESSOAL: ${k} ausente no plano ${_cena} (o pessoal está inteiro no 01, no 05 e no 18, K21)`); continue; }
      const P = k === 'jesus' ? JQ : PESSOAL[k], d = Math.hypot(c.position.x - P[0], c.position.z - P[1]);
      if (d > 0.01 + 1e-9) res.caixas.push(`PESSOAL: ${k} a ${(d * 100).toFixed(2)} cm do seu lugar no mundo no plano ${_cena} (> 1 cm: trocou de lugar, K21)`); } }
}
