// ═════════ [172] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   IC a CONTAGEM NA PALAVRA (regras 134/179): em cada palavra que diz o número (CONTA172: "dá cinco", "dois", "um", "mais cinco", "mais dois", "tu me deu cinco", "mais
//      cinco", "tu me deu dois", "mais dois", "dez", e "o de cinco" / "o de um"), o grupo tem EXATAMENTE n moedas, cada uma com ≥ IC_ALT (3%) da altura do quadro,
//      SEM sobreposição (a distância entre os centros ≥ o diâmetro) e toda dentro do quadro a ≥ IC_BORDA (5%) das bordas. Vale no insert (o desenho) e no 3D (o disco
//      projetado na tela: o close do de um)
//   IC (v174) e nenhuma moeda contada fica COBERTA por mão, dedo ou manga desenhada POR CIMA dela (as mãos sem concha: desenhadas depois das moedas pousadas): a
//      folga entre o disco da moeda e o desenho da mão (manga em trapézio, palma, 4 dedos, polegar e o traço de tinta) ≥ 0 — a AUDIT mede o desenho (regra 188)
//   IM a mão que LEVA encosta nas moedas (regra 177): no insert, cada moeda levada fica a ≤ IM_MAX (54 px = 1,5 raio) do ponto de pega da mão, em TODO quadro até o pouso
//   IS nada SALTA no insert (regras 2/47): de um quadro para o seguinte do mesmo insert, cada mão e cada moeda anda ≤ IS_MAX (5% da largura)
//   IB a BORDA do insert (regras 65/156): a palma de cada mão a ≥ 5% das bordas (a manga sai pela borda de propósito) e cada moeda inteira a ≥ 5%
//   P7 o servo "mau e preguiçoso" (a1) NUNCA marcado por pele mais escura: a luminância da pele dele (sRGB, a do ELENCO) ≥ a média dos outros dois servos
//   SN o SENHOR é um homem comum (não é Deus na tela): nenhum brilho/luz preso a ele, nenhuma coluna de luz acesa no vídeo; e o rosto dele nunca é de RAIVA (a
//      repreensão é séria e calma) nem alegre na repreensão (21–23)
//   TV o "tirar" (regras 32/135/153; v174 r2: no INSERT 24): no último quadro antes da PASSAGEM da moeda, a folga entre a moeda (na palma do de um) e o desenho da mão do
//      senhor ≤ TV_MAX (3% da largura): tira NA mão, sem puxar
//   OF "tá aqui o que é teu" (regra 58): com a oferta armada, a palma do de um aberta para cima, ≥ OF_FORA (120 unidades) além da linha do ombro, do lado do senhor, com a
//      moeda NA palma (≤ 2 diâmetros, a MO de 144)
//   HR o LUGAR e a HORA de cada plano (regras 15/111/160): os do texto (LUGAR172) e o céu desenhado é o dessa hora (ninguém troca a luz depois: Δ ≤ 0,01 por canal)
//   MT o que os servos põem na MESA fica lá (regras 169/181): nos planos do salão depois do pouso, as pilhas visíveis somam o que já foi posto (5 + 5, 2 + 2)
//   MO/MB a moeda pousa na mão de quem a segura (≤ 2 diâmetros) e é medida no desenho na borda (inteira fora ou a ≥ 5% de todas as bordas) — as de 144 para os discos 172
//   TL (de 157 · aviso de 21/12) TROCA DE LUGAR no corte com a câmera igual: Δ ângulo < 15° E Δ tamanho < 1/3 → o x na tela de quem está dos dois lados anda < 15%
//   [v174 r2] IC nos tempos OFICIAIS e a janela começa IC_ANTES (0,1 s) ANTES da palavra: a vogal de "dois" começa em 13,62 com a palavra em 13,72 (energia do áudio,
//      parecer r1): a mão já tem de ter saído de cima das moedas quando a voz começa
//   MA (v174 r2 · regras 25/27/188) a moeda numa mão (3D) nunca fica ATRÁS do DESENHO de um cartão: em 25 pontos do disco, o raio da câmera cruza o plano de cada cartão
//      visível; onde cai num pixel desenhado (alfa do canvas > 5), a distância até o cartão − a distância até a moeda é a folga (m); folga < 0 = ERRO (era a fatia de 49 × 20 px
//      em "tirar": a moeda atrás da mão do senhor). 
//   VB (v174 r2 · regras 8/27) o verbo "tirar" (66,08–66,40) no insert 24: a moeda tirada com ≥ IC_ALT (3%) da altura de t0 − IC_ANTES até t1, e INTEIRA (nenhuma mão
//      desenhada por cima: folgaMaoI172 ≥ 0, a mesma medida da IC) de t0 − IC_ANTES até o início da palavra (+ 1 quadro)
//   VN (v174 r3 · regra 182) o NOME do objeto do verbo ("talento", 66,56–66,88) no insert 24: a moeda com ≥ IC_ALT (3%) da altura e INTEIRA (nenhuma mão desenhada por cima:
//      folgaMaoI172 ≥ 0, a mesma medida da IC e do VB), de t0 − IC_ANTES até o fim da palavra + 2 quadros (o 1º quadro depois dela entra; parecer r2: "66,88 + 1 quadro")
//   VT (v174 r3 · regras 8/32/182) o TRANSPORTE do fim de "tirar" (66,40) até o POUSO na concha de quem recebe (68,133), passando por "talento", "desse" e "dar": em TODO
//      quadro a parte À VISTA do OURO da moeda (o disco de raio r − 3,5, sem o próprio traço de tinta; pontos numa grade de VT_GRADE px; coberto = dentro do desenho de uma
//      mão que não é concha, folgaMaoI172 do ponto < 0, a mesma medida conservadora) tem ≥ VT_FRAC (50%) da área do disco e ≥ IC_ALT (3%) da altura do quadro (do ponto à
//      vista mais alto ao mais baixo + 1 passo da grade). A fatia da r2 (59 × 24 px, 23% do disco, 1,25% da altura) acusa nas duas medidas
const VT_FRAC = 0.5, VT_GRADE = 0.25;   // [v174 r3] VT: metade do disco à vista (parecer r2: "pelo menos metade do disco"); a grade da medida em px
const IC_ANTES = 0.10, MOEDA_BORDA172 = 0.05, IC_ALT = 0.03, IC_BORDA = 0.05, IM_MAX = 54, IS_MAX = 0.05, TV_MAX = 0.03, OF_FORA = 120, HORA_TOL172 = 0.01, MOEDA_DIAM172 = 2;
// [v174] a folga (px) entre uma moeda contada (c: x, y, d) e o DESENHO da mão m do insert (o mesmo de maoI172): < 0 = a mão cobre a moeda. Elipses medidas pelo raio
//   normalizado × o semieixo MENOR (subestima a distância por fora: o lado seguro); o traço de tinta (7 px) soma 3,5 px a cada forma
function folgaMaoI172(m, c) { const r = c.d / 2, up = m.de === 'baixo' ? -1 : 1, yb = m.de === 'baixo' ? IH172 + 40 : -40, tinta = 3.5;
  const P = [[m.sx - 64, yb], [m.sx + 64, yb], [m.x + 50, m.y - up * 40], [m.x - 50, m.y - up * 40]];
  const seg = (a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], k = Math.max(0, Math.min(1, ((c.x - a[0]) * vx + (c.y - a[1]) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(c.x - a[0] - k * vx, c.y - a[1] - k * vy); };
  let dP = Infinity, s0 = 0, dentro = true; for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4]; dP = Math.min(dP, seg(a, b)); const cr = Math.sign((b[0] - a[0]) * (c.y - a[1]) - (b[1] - a[1]) * (c.x - a[0]));
    if (cr !== 0) { if (s0 === 0) s0 = cr; else if (cr !== s0) dentro = false; } }
  const el = (x, y, a, b) => (Math.hypot((c.x - x) / a, (c.y - y) / b) - 1) * Math.min(a, b);
  const ry = m.tipo === 'concha' ? 17 : 25, dy = m.tipo === 'concha' ? 44 : 50;
  let d = Math.min(dentro ? -dP : dP, el(m.x, m.y, 56, 50), Math.hypot(c.x - (m.x + m.lado * 56), c.y - (m.y + up * 4)) - 26);
  for (let f = 0; f < 4; f++) d = Math.min(d, el(m.x - 39 + f * 26, m.y + up * dy, 13, ry));
  return d - tinta - r; }
// [v174 r3] a parte À VISTA do OURO de uma moeda do insert (VT): frac = pontos à vista / pontos do disco; alt = (y mais baixo − y mais alto à vista + grade) / altura do quadro
function vistaMoedaI172(E, c) { const R = (c.r ?? RI172) - 3.5, st = VT_GRADE, nR = Math.floor(R / st), M = E.maos.filter(m => m.tipo !== 'concha'); let n = 0, v = 0, y0 = Infinity, y1 = -Infinity;
  for (let j = -nR; j <= nR; j++) for (let i = -nR; i <= nR; i++) { const dx = i * st, dy = j * st; if (dx * dx + dy * dy > R * R) continue; n++;
    const p = { x: c.x + dx, y: c.y + dy, d: 0 }; if (M.some(m => folgaMaoI172(m, p) < 0)) continue; v++; if (p.y < y0) y0 = p.y; if (p.y > y1) y1 = p.y; }
  return { frac: n ? v / n : 0, alt: v ? (y1 - y0 + st) / IH172 : 0 }; }
// as palavras que dizem o número ([v174 r2] tempos OFICIAIS de 170_mateus-25-14-30_timestamps.json; a janela vai de t0 − IC_ANTES até t1 + 1 quadro, e t1 para no corte
//   quando a palavra passa dele): [t0, t1, insert (ou '3d:k'), grupos, n]
const CONTA172 = [
  [12.56, 13.04, 'distribui', ['cinco'], 5], [13.72, 14.11, 'distribui', ['dois'], 2], [15.12, 15.42, 'distribui', ['um'], 1],
  [18.16, 18.48, 'punhado5', ['cinco'], 5],
  [21.36, 21.86, 'cinco+', ['cincoB'], 5], [21.36, 21.86, 'cinco+', ['cincoA'], 5],
  [22.32, 22.56, '3d:e1', null, 2],
  [24.16, 24.72, 'dois+', ['doisB'], 2], [24.16, 24.72, 'dois+', ['doisA'], 2],
  [25.28, 25.44, '3d:a1', null, 1],
  [36.04, 36.48, 'contas5', ['s5A'], 5], [37.28, 37.44, 'contas5', ['s5B'], 5],
  [45.44, 45.92, 'contas2', ['s2A'], 2], [46.56, 47.06, 'contas2', ['s2B'], 2],
  [68.52, 68.93, 'dez', ['s5A', 's5B'], 10]];
const VERBO172 = [[66.08, 66.40, 'tirar', 'dez', 'tirado']];
const NOME172 = [[66.56, 66.88, 'talento', 'dez', 'tirado']];   // [v174 r3] VN (tempos OFICIAIS)
const VT172 = [[66.40, 2044 / 30, "tirar … dar", 'dez', 'tirado']];   // [v174 r3] VT: do fim de "tirar" até o pouso na concha do de cinco (o quadro 2044)
// o lugar e a hora de cada plano, pelo texto
const LUGAR172 = { '01': 'salao', '02': 'salao', '04': 'salao', '05': 'praca:manha', '06': 'praca:manha', '06b': 'praca:manha', '07': 'praca:manha', '08': 'praca:manha', '08b': 'praca:manha', '09': 'praca:manha',
  '10': 'vinha:dia', '11': 'vinha:dia', '12': 'praca:tarde', '13': 'salao', '14': 'salao', '15': 'salao', '16': 'salao', '17': 'salao', '18': 'salao', '19': 'salao', '20': 'salao',
  '21': 'salao', '22': 'salao', '23': 'salao', '24': 'salao', '25': 'salao', '26': 'vinha:fim' };
const lumHex172 = h => { const x = parseInt(h.replace('#', ''), 16); return 0.299 * (x >> 16 & 255) + 0.587 * (x >> 8 & 255) + 0.114 * (x & 255); };
const diamMoeda172 = A => { const a = SPx(ptAdereco(A, 60, 60 - MOEDA_R)), b = SPx(ptAdereco(A, 60, 60 + MOEDA_R)); return Math.hypot(a[0] - b[0], a[1] - b[1]); };
let _insAnt172 = null;
// (MA) a folga (m) da moeda A contra o DESENHO dos cartões visíveis, e a fração do disco à vista (25 pontos: o centro, 8 a meio raio e 16 a 0,95 do raio)
const MA_PONTOS172 = [[0, 0], ...Array.from({ length: 8 }, (_, i) => [0.5, i * Math.PI / 4]), ...Array.from({ length: 16 }, (_, i) => [0.95, i * Math.PI / 8])];
function folgaMoedaCartao172(A) { const R0 = V3(1, 0, 0).applyQuaternion(cam.quaternion), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), C = ptAdereco(A, 60, 60), r = MOEDA172_D / 2 * A.m.scale.x;
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible); let folga = Infinity, quem = null, cob = 0;
  for (const [rr, an] of MA_PONTOS172) { const Pp = C.clone().addScaledVector(R0, rr * r * Math.cos(an)).addScaledVector(U0, rr * r * Math.sin(an)), dP = cam.position.distanceTo(Pp), dir = Pp.clone().sub(cam.position).normalize(); let coberto = false;
    for (const [k, c] of vis) { const m = c.m, ya = m.rotation.y, n = V3(Math.sin(ya), 0, Math.cos(ya)), den = dir.dot(n); if (Math.abs(den) < 1e-9) continue;
      const sH = m.position.clone().sub(cam.position).dot(n) / den; if (sH <= 0) continue; const X = cam.position.clone().addScaledVector(dir, sH), sc = m.scale.x;
      const lx = (X.x - m.position.x) * Math.cos(ya) - (X.z - m.position.z) * Math.sin(ya), ly = X.y - m.position.y, u = 300 + lx / (0.002 * sc), v = 1000 - ly / (0.002 * sc);
      const cx = Math.floor((u + 100) * c.q), cy = Math.floor(v * c.q); if (cx < 0 || cy < 0 || cx >= 800 * c.q || cy >= 1000 * c.q) continue;
      if (c.g.getImageData(cx, cy, 1, 1).data[3] <= 5) continue;   // (o pixel do cartão ali é transparente: não cobre)
      const f = sH - dP; if (f < folga) { folga = f; quem = k; } if (f < 0) coberto = true; }
    if (coberto) cob++; }
  return { folga, quem, frac: 1 - cob / MA_PONTOS172.length }; }
// (TL) — chamada no jumpCut (montar.py), com os dois retratos do corte (snapJC: x em NDC, alt = fração da altura, cy = ângulo)
const TL_MAX = 0.15, TL_ANG = 15, TL_ESC = 1 / 3;
let _snapA172 = null;
const tlDx172 = (a, b) => Math.abs(b.x - a.x) / 2;
function trocaLugar172(A, B) { const err = []; _snapA172 = A; if (A.cy === undefined || B.cy === undefined) return err;
  const dAng = Math.abs(((B.cy - A.cy + 540) % 360) - 180); if (dAng >= TL_ANG) return err;
  for (const k of new Set([...A.foco, ...B.foco])) { const a = A.ks[k], b = B.ks[k]; if (!a || !b) continue;
    const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)); if (dAlt >= TL_ESC) continue;
    const dx = tlDx172(a, b);
    if (dx >= TL_MAX) err.push(`TROCA DE LUGAR: ${k} pula ${(dx * 100).toFixed(2)}% da largura no corte ${A.cena} → ${B.cena} com a câmera igual (ângulo Δ ${dAng.toFixed(2)}° < ${TL_ANG}°, tamanho Δ ${(dAlt * 100).toFixed(2)}% < 33,33%; o limite é < ${TL_MAX * 100}%)`); }
  return err; }
function auditoria172(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible, conchaDe = (po, sd) => po && (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd'));
  const nPl = (_cena.match(/^(\d+b?)/) || [])[1];
  // ——— os INSERTS ———
  if (_insert && _ins172) { const E = _ins172.E, Wr = r => r ?? RI172;
    // (IB) a borda: as palmas e as moedas a ≥ 5% das bordas
    const bx = IW172 * 0.05, by = IH172 * 0.05;
    E.maos.forEach((m, i) => { if (m.x - 56 < bx || m.x + 56 > IW172 - bx || m.y - 50 < by || m.y + 50 > IH172 - by) res.caixas.push(`INSERT: a mão ${i} (${m.k}) a menos de 5% da borda (palma em ${m.x.toFixed(2)}, ${m.y.toFixed(2)})`); });
    E.moedas.forEach((c, i) => { const r = Wr(c.r); if (c.x - r < bx || c.x + r > IW172 - bx || c.y - r < by || c.y + r > IH172 - by) res.caixas.push(`INSERT: a moeda ${i} (${c.g}) a menos de 5% da borda (centro ${c.x.toFixed(1)}, ${c.y.toFixed(1)}, raio ${r})`); });
    // (IM) a mão que leva encosta nas moedas
    for (const c of E.moedas) if (c.leva) { const m = E.maos[c.mao], P = [m.x, m.y + (m.de === 'cima' ? 60 : -60)], d = Math.hypot(c.x - P[0], c.y - P[1]); res.insMao = Math.max(res.insMao || 0, +d.toFixed(2));
      if (d > IM_MAX) res.caixas.push(`INSERT: moeda levada SOLTA da mão de ${m.k} (${d.toFixed(2)} px do ponto de pega > ${IM_MAX})`); }
    // (IS) nada salta (o estado puro do quadro anterior do MESMO insert; a AUDIT chama a auditoria DUAS vezes por quadro: o erro fica guardado com o quadro)
    const A = _insAnt172;
    if (A && A.id === _ins172.id && Math.abs(_ins172.t - A.t) <= 0.001) res.caixas.push(...A.err);
    else { const err = [];
      if (A && A.id === _ins172.id && _ins172.t - A.t > 0.001 && _ins172.t - A.t < 0.05) {
        E.maos.forEach((m, i) => { const o = A.E.maos[i]; if (!o) return; const d = Math.hypot(m.x - o.x, m.y - o.y) / IW172; res.insSalto = Math.max(res.insSalto || 0, +d.toFixed(4)); if (d > IS_MAX) err.push(`INSERT: a mão ${i} (${m.k}) SALTA ${(d * 100).toFixed(2)}% da largura num quadro (> 5%)`); });
        const gs = new Set(E.moedas.map(c => c.g)); for (const g of gs) { const a = A.E.moedas.filter(c => c.g === g), b = E.moedas.filter(c => c.g === g); if (a.length !== b.length) continue;
          b.forEach((c, i) => { const d = Math.hypot(c.x - a[i].x, c.y - a[i].y) / IW172; res.insSalto = Math.max(res.insSalto || 0, +d.toFixed(4)); if (d > IS_MAX) err.push(`INSERT: a moeda ${i} do grupo ${g} SALTA ${(d * 100).toFixed(2)}% da largura num quadro (> 5%)`); }); } }
      res.caixas.push(...err); _insAnt172 = { id: _ins172.id, t: _ins172.t, E: JSON.parse(JSON.stringify(E)), err }; } }
  // (IC) a contagem na palavra
  for (const [a, b, id, gs, n] of CONTA172) { if (_t < a - IC_ANTES - 1 / 60 || _t > b + 1 / 60) continue;
    let cs = null;
    if (id.startsWith('3d:')) { const k = id.slice(3); if (!visK(k)) { res.caixas.push(`CONTAGEM em ${a.toFixed(2)}: ${k} fora do quadro`); continue; }
      cs = _moedas172.filter(o => o.k === k && visivel(o.A.m)).map(o => { const c = SPx(ptAdereco(o.A, 60, 60)); return { x: c[0], y: c[1], d: diamMoeda172(o.A), W, H }; }); }
    else { if (!_insert || !_ins172 || _ins172.id !== id) { res.caixas.push(`CONTAGEM em ${a.toFixed(2)}: o insert '${id}' não está na tela`); continue; }
      cs = _ins172.E.moedas.filter(c => gs.includes(c.g) && !c.leva).map(c => ({ x: c.x, y: c.y, d: 2 * (c.r ?? RI172), W: IW172, H: IH172 })); }
    if (cs.length !== n) res.caixas.push(`CONTAGEM em ${a.toFixed(2)} (${id} ${gs || ''}): ${cs.length} moedas à vista (a palavra diz ${n})`);
    for (const c of cs) { const alt = c.d / c.H; res.contaAlt = Math.min(res.contaAlt ?? 9, +alt.toFixed(5));
      if (alt < IC_ALT) res.caixas.push(`CONTAGEM em ${a.toFixed(2)} (${id}): moeda com ${(alt * 100).toFixed(3)}% da altura (< 3%)`);
      if (c.x - c.d / 2 < IC_BORDA * c.W || c.x + c.d / 2 > (1 - IC_BORDA) * c.W || c.y - c.d / 2 < IC_BORDA * c.H || c.y + c.d / 2 > (1 - IC_BORDA) * c.H) res.caixas.push(`CONTAGEM em ${a.toFixed(2)} (${id}): moeda a menos de 5% da borda`); }
    for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) { const d = Math.hypot(cs[i].x - cs[j].x, cs[i].y - cs[j].y), dm = (cs[i].d + cs[j].d) / 2; res.contaVao = Math.min(res.contaVao ?? 9e9, +(d - dm).toFixed(3));
      if (d < dm) res.caixas.push(`CONTAGEM em ${a.toFixed(2)} (${id}): moedas SOBREPOSTAS (${d.toFixed(2)} px entre os centros < ${dm.toFixed(2)} do diâmetro)`); }
    // [v174] nenhuma moeda contada COBERTA por uma mão desenhada por cima (no insert)
    if (!id.startsWith('3d:')) for (const c of cs) for (const m of _ins172.E.maos) { if (m.tipo === 'concha') continue; const f = folgaMaoI172(m, c); res.contaCobre = Math.min(res.contaCobre ?? 9e9, +f.toFixed(3));
      if (f < 0) res.caixas.push(`CONTAGEM em ${a.toFixed(2)} (${id}): moeda contada COBERTA pela mão de ${m.k} (folga ${f.toFixed(2)} px < 0)`); } }
  // (P7) a pele do servo mau
  { const L = k => lumHex172(ELENCO[k].pele), dif = L('a1') - (L('a2') + L('e1')) / 2; res.peleMau = +dif.toFixed(3);
    if (dif < 0) res.caixas.push(`PELE do servo mau (a1) mais escura que a média dos outros dois servos (${dif.toFixed(3)} < 0: nenhum "mau" marcado pela pele)`); }
  // (SN) o senhor é homem comum: sem luz; rosto nunca de raiva; sério (não alegre) na repreensão
  if (visK('dono')) { const po = _pose.dono || {}, e = po.e || '';
    if (GLOWS.some(g => g.visible && g.userData.dono === 'dono' && g.material.opacity > 0.02)) res.caixas.push('SENHOR com BRILHO/LUZ preso a ele (é um homem comum, não é Deus na tela)');
    if (FAMILIA(e) === 'raiva' || /^(angry|bravo|grita|firme|falaFirme|corajoso|falaCorajoso|focus|falaFocus)$/.test(e)) res.caixas.push(`SENHOR com rosto de RAIVA ('${e}': a repreensão é séria e calma)`);
    if (['21', '22', '23'].includes(nPl) && (FAMILIA(e) === 'alegre' || /^(alegre|falaAlegre|serenoSorri|happy)$/.test(e))) res.caixas.push(`SENHOR ALEGRE na repreensão ('${e}')`); }
  if (CILS.some(C => C.o > 0.01)) res.caixas.push('COLUNA DE LUZ acesa (nesta história ninguém é luz)');
  // (TV) tira NA mão (v174 r2: no insert 24, o último quadro antes da passagem)
  if (_insert && _ins172 && _ins172.E.tira && _ins172.t < _ins172.E.tira.tP - 1e-6 && _ins172.t >= _ins172.E.tira.tP - 1 / 30 - 1e-6) { const E = _ins172.E, c = E.moedas.find(x => x.g === 'tirado'), m = E.maos.find(x => x.k === 'dono' && x.tipo !== 'concha');
    if (c && m) { const f = folgaMaoI172(m, { x: c.x, y: c.y, d: 2 * (c.r ?? RI172) }); res.tira = +f.toFixed(3); if (f > TV_MAX * IW172) res.caixas.push(`TIRAR LONGE DA MÃO: a mão de dono a ${f.toFixed(2)} px da moeda (> ${(TV_MAX * IW172).toFixed(1)} px = 3% da largura: tira NA mão)`); } }
  // (OF) a oferta: a palma aberta, estendida para o lado do senhor, com a moeda
  if (_da172 && visK(_da172.k)) { const { k, sd, para } = _da172, po = _pose[k], bp = bracoPos(po.arms, sd), fora = sd * (bp.mao[0] - OMBRO[sd]); res.oferta = +fora.toFixed(2);
    if (!conchaDe(po, sd)) res.caixas.push(`OFERTA: ${k} sem a palma aberta ("tá aqui o que é teu" é a palma para cima)`);
    if (fora < OF_FORA) res.caixas.push(`OFERTA: a palma de ${k} só ${fora.toFixed(1)} unidades para fora do ombro (< ${OF_FORA}: não ESTENDE a moeda)`);
    if (visK(para)) { const Hm = SPx(maoW(k, sd)), F = SPx(rostoCartao(k)), Pa = SPx(rostoCartao(para)); if (Math.sign(Hm[0] - F[0]) !== Math.sign(Pa[0] - F[0])) res.caixas.push(`OFERTA: ${k} estende a palma para o lado oposto de ${para}`); }
    const m = _moedas172.find(o => o.k === k && o.sd === sd && visivel(o.A.m)); if (!m) res.caixas.push(`OFERTA: ${k} com a palma VAZIA (a moeda não está na mão)`); }
  // (HR) o lugar e a hora
  if (nPl) { const esp = LUGAR172[nPl];
    if (!_hora172) res.caixas.push(`HORA: o plano ${_cena} sem lugar/hora declarados`);
    else { const tem = _hora172.lugar === 'salao' ? 'salao' : `${_hora172.lugar}:${_hora172.h}`; if (esp && tem !== esp) res.caixas.push(`HORA errada no plano ${_cena}: '${tem}' (o texto pede '${esp}')`);
      const U = skyMat.uniforms, dc = Math.max(...['r', 'g', 'b'].flatMap(c => [Math.abs(U.top.value[c] - _hora172.top[c]), Math.abs(U.hor.value[c] - _hora172.hor[c])])); res.horaCeu = +dc.toFixed(4);
      if (dc > HORA_TOL172) res.caixas.push(`HORA: o céu do plano ${_cena} trocado depois da hora '${tem}' (Δ ${dc.toFixed(4)} > ${HORA_TOL172})`); } }
  // (MT) o que foi posto na mesa fica (só nos planos do salão com a mesa no quadro)
  if (_hora172 && _hora172.lugar === 'salao' && !_insert) { const mq = caixaTela(MESA_RG.children[0] ? [MESA_RG.children[0]] : []); if (mq && mq.x1 > -1 && mq.x0 < 1 && mq.y1 > -1 && mq.y0 < 1 && !mq.atras) {
      const esp = MESA_PILHAS172.reduce((s, [, , n, g]) => s + (_t >= MESA_TEMPO172[g] ? n : 0), 0) + (_t < PEGA03[1] ? 8 : 0), tem = MOEDAS_MESA172.filter(A => visivel(A.m)).length;
      if (tem !== esp) res.caixas.push(`MESA: ${tem} moedas na mesa (o que foi posto até aqui soma ${esp}: nada some nem aparece sem mão, regras 169/181)`); } }
  // (MB) a moeda medida no desenho: inteira fora ou a ≥ 5% das bordas
  [...MOEDAS172, ...MOEDAS_MESA172].forEach((A, i) => { const m = objBorda128(A.m); if (m !== null && m < MOEDA_BORDA172) res.caixas.push(`OBJETO a moeda172 ${i} a ${(m * 100).toFixed(2)}% da borda, medido no desenho (< 5%: regras 65/156)`); });
  // (MO) a moeda pousa na mão de quem a segura
  for (const { A, k, sd } of _moedas172) { if (!visivel(A.m) || !visK(k)) continue; const a = SPx(ptAdereco(A, 60, 60)), h = SPx(maoW(k, sd)), dm = diamMoeda172(A) || 1, r = Math.hypot(a[0] - h[0], a[1] - h[1]) / dm;
    res.moedaMao = Math.max(res.moedaMao || 0, +r.toFixed(3));
    if (r > MOEDA_DIAM172) res.caixas.push(`MOEDA SOLTA: a moeda de ${k} a ${r.toFixed(3)} diâmetros da mão (> ${MOEDA_DIAM172})`); }
  // (MA) [v174 r2] a moeda numa mão nunca atrás do DESENHO de um cartão
  for (const { A, k } of _moedas172) { if (!visivel(A.m)) continue; const f = folgaMoedaCartao172(A); if (f.folga < Infinity) res.moedaAtras = Math.min(res.moedaAtras ?? 9, +f.folga.toFixed(4));
    if (f.folga < 0) res.caixas.push(`MOEDA ATRÁS do desenho de ${f.quem} (a de ${k}: folga ${f.folga.toFixed(4)} m < 0, ${((1 - f.frac) * 100).toFixed(0)}% do disco coberto)`); }
  // (VB) [v174 r2] a moeda do verbo (no insert): ≥ 3% da altura na palavra e INTEIRA no início dela
  for (const [a, b, nome, id, g] of VERBO172) { if (_t < a - IC_ANTES - 1 / 60 || _t > b + 1 / 60) continue;
    if (!_insert || !_ins172 || _ins172.id !== id) { res.caixas.push(`VERBO '${nome}' em ${a.toFixed(2)}: o insert '${id}' não está na tela`); continue; }
    const c = _ins172.E.moedas.find(x => x.g === g); if (!c) { res.caixas.push(`VERBO '${nome}' em ${a.toFixed(2)}: a moeda não está à vista`); continue; }
    const d = 2 * (c.r ?? RI172) / IH172; res.verboAlt = Math.min(res.verboAlt ?? 9, +d.toFixed(5)); if (d < IC_ALT) res.caixas.push(`VERBO '${nome}' em ${a.toFixed(2)}: a moeda com ${(d * 100).toFixed(3)}% da altura (< 3%)`);
    if (_t <= a + 1 / 60) { if (c.leva) res.caixas.push(`VERBO '${nome}' em ${a.toFixed(2)}: a moeda já nos dedos (coberta) no início da palavra`);
      else for (const m of _ins172.E.maos) { if (m.tipo === 'concha') continue; const f = folgaMaoI172(m, { x: c.x, y: c.y, d: 2 * (c.r ?? RI172) }); res.verboCobre = Math.min(res.verboCobre ?? 9e9, +f.toFixed(3));
        if (f < 0) res.caixas.push(`VERBO '${nome}' em ${a.toFixed(2)}: a moeda COBERTA pela mão de ${m.k} (folga ${f.toFixed(2)} px < 0)`); } } }
  // (VN) [v174 r3 · regra 182] o NOME do objeto ("talento"): a moeda ≥ 3% da altura e INTEIRA (nenhuma mão desenhada por cima), de t0 − IC_ANTES até t1 + 2 quadros
  for (const [a, b, nome, id, g] of NOME172) { if (_t < a - IC_ANTES - 1 / 60 || _t > b + 2 / 30 + 1e-6) continue;
    if (!_insert || !_ins172 || _ins172.id !== id) { res.caixas.push(`NOME '${nome}' em ${a.toFixed(2)}: o insert '${id}' não está na tela`); continue; }
    const c = _ins172.E.moedas.find(x => x.g === g); if (!c) { res.caixas.push(`NOME '${nome}' em ${a.toFixed(2)}: a moeda não está à vista`); continue; }
    const d = 2 * (c.r ?? RI172) / IH172; res.nomeAlt = Math.min(res.nomeAlt ?? 9, +d.toFixed(5)); if (d < IC_ALT) res.caixas.push(`NOME '${nome}' em ${a.toFixed(2)}: a moeda com ${(d * 100).toFixed(3)}% da altura (< 3%)`);
    for (const m of _ins172.E.maos) { if (m.tipo === 'concha') continue; const f = folgaMaoI172(m, { x: c.x, y: c.y, d: 2 * (c.r ?? RI172) }); res.nomeCobre = Math.min(res.nomeCobre ?? 9e9, +f.toFixed(3));
      if (f < 0) res.caixas.push(`NOME '${nome}' em ${a.toFixed(2)}: a moeda COBERTA pela mão de ${m.k} (folga ${f.toFixed(2)} px < 0)`); } }
  // (VT) [v174 r3 · regras 8/32/182] o TRANSPORTE até a concha de quem recebe: em todo quadro, o ouro à vista ≥ 50% do disco e ≥ 3% da altura
  for (const [a, b, nome, id, g] of VT172) { if (_t < a - 1 / 60 || _t > b + 1 / 60) continue;
    if (!_insert || !_ins172 || _ins172.id !== id) { res.caixas.push(`TRANSPORTE '${nome}' em ${_t.toFixed(2)}: o insert '${id}' não está na tela`); continue; }
    const c = _ins172.E.moedas.find(x => x.g === g); if (!c) { res.caixas.push(`TRANSPORTE '${nome}' em ${_t.toFixed(2)}: a moeda não está à vista`); continue; }
    const v = vistaMoedaI172(_ins172.E, c); res.vtFrac = Math.min(res.vtFrac ?? 9, +v.frac.toFixed(5)); res.vtAlt = Math.min(res.vtAlt ?? 9, +v.alt.toFixed(5));
    if (v.frac < VT_FRAC) res.caixas.push(`TRANSPORTE '${nome}' em ${_t.toFixed(2)}: só ${(v.frac * 100).toFixed(2)}% do disco à vista (< 50%: a moeda vira fatia)`);
    if (v.alt < IC_ALT) res.caixas.push(`TRANSPORTE '${nome}' em ${_t.toFixed(2)}: a parte à vista com ${(v.alt * 100).toFixed(3)}% da altura (< 3%)`); }
}
