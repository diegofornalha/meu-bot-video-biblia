// ═════════ [144] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   AP o APERTO de mão: as duas mãos juntas (≤ 3% da largura) e à altura do PEITO (v 490..620 no cartão: nunca erguidas, nunca na cintura) · MD o "vai pra vinha" do dono:
//   a palma aberta, o cotovelo abaixo do ombro, a mão ≥ 120 unidades PARA FORA do ombro e acima de v 560 (o gesto se lê; nunca a mão no quadril) · PG PAGA NA MÃO: no
//   último quadro antes da troca de dono da moeda, a mão de quem paga a ≤ 3% da mão de quem recebe · QX a QUEIXA lê queixa: a palma aberta à altura do peito (v 490..600)
//   e o rosto da família DÚVIDA (sobrancelhas erguidas: nunca raiva, nunca riso) · E9 o DONO nunca sorri nem fecha os olhos (a generosidade calma e firme, nunca presunçosa)
//   · P6 as PELES misturadas em cada turma (≥ 40 de luminância entre os dois da dupla) e quem reclama (a1) nunca mais escuro que a média dos trabalhadores · HR a HORA de
//   cada plano é a do texto (madrugada, nove, meio-dia, três, cinco, noite) e o céu desenhado é o dessa hora (ninguém troca a luz depois: Δ ≤ 0,01 por canal)
//   · MO a MOEDA pousa na mão de quem a segura (centro do disco a ≤ 2 diâmetros do punho, na tela) · MB a MOEDA medida NO DESENHO (o K3 de 128, que só conhece a pena, o
//   pergaminho e o pão): inteira fora do quadro ou a ≥ 5% de todas as bordas
//   [144 rev 2 · bloqueantes 3/4] PG vale para CADA entrega do quadro (o 19 paga a1 e a2 ao mesmo tempo, com as duas mãos) · FL a FILA do 16: cada um da fila INTEIRO no
//   quadro, na ordem (cada um mais longe do lugar de pagar que o anterior) e a 0,9–1,3 m do anterior (fila de verdade, nem amontoado nem espalhado) · QX a queixa ESTENDE a
//   palma (a mão ≥ 120 unidades para fora do ombro, do lado de quem ouve a queixa) e o rosto é AFLITO (angustia/falaAngustia: as sobrancelhas de dentro erguidas, a boca
//   falaN — o 'perplexo' lia pergunta, não queixa) · AL a palma que APONTA (regra 173): na tela, o antebraço/braço (ombro → mão) a ≤ 30° da linha ombro → cada alvo e a
//   ≤ 30° da horizontal, a palma aberta e os alvos no quadro
const QUEIXA_FORA = 120, QUEIXA_ROSTO = ['angustia', 'falaAngustia'], APONTA_DESVIO = 30, APONTA_HORIZ = 30, FILA_MAX = 1.3, FILA_MIN = 0.9;
const MOEDA_BORDA = 0.05, APERTO_MAX = 0.03, APERTO_V = [490, 620], MANDA_FORA = 120, MANDA_V = 560, PAGA_MAX = 0.03, QUEIXA_V = [490, 600], PELE_MIX = 40, HORA_TOL = 0.01, MOEDA_DIAM = 2;
const E_PROIBE144 = /^(semi|serenoSorri|sorri|ri$|risada|happy|alegre|falaAlegre|ternura|sorrisoFalso)/;
// a luminância sRGB (0..255) do hex como está escrito no ELENCO (sem a conversão linear do THREE.Color)
const lumHex144 = h => { const x = parseInt(h.replace('#', ''), 16); return 0.299 * (x >> 16 & 255) + 0.587 * (x >> 8 & 255) + 0.114 * (x & 255); };
const dTela144 = (A, Bp) => { const a = SPx(A), b = SPx(Bp); return Math.hypot(a[0] - b[0], a[1] - b[1]) / W; };
// a hora de cada plano, pelo texto (os planos de 01 a 26)
const HORA_PLANO = n => n <= 4 ? 'madrugada' : n <= 8 ? 'nove' : n === 9 ? 'meio' : n === 10 ? 'tres' : n <= 14 ? 'cinco' : 'noite';
const TURMAS144 = [['a1', 'a2'], ['b1', 'b2'], ['c1', 'c2'], ['e1', 'e2']];
// o diâmetro do disco na tela (px): a borda de cima e a de baixo do desenho da moeda
const diamMoeda144 = A => { const a = SPx(ptAdereco(A, 60, 60 - MOEDA_R)), b = SPx(ptAdereco(A, 60, 60 + MOEDA_R)); return Math.hypot(a[0] - b[0], a[1] - b[1]); };
function auditoria144(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  const conchaDe = (po, sd) => po.concha === true || po.concha === (sd < 0 ? 'e' : 'd');
  // (AP) o aperto: as duas mãos juntas, à altura do peito
  if (_aperto && visK(_aperto.a) && visK(_aperto.b)) { const { a, sa, b, sb } = _aperto, d = dTela144(maoW(a, sa), maoW(b, sb)); res.aperto = +d.toFixed(4);
    if (d > APERTO_MAX) res.caixas.push(`APERTO SEM CONTATO: a mão de ${a} a ${(d * 100).toFixed(2)}% da mão de ${b} (> 3%)`);
    for (const [k, sd] of [[a, sa], [b, sb]]) { const v = bracoPos(_pose[k].arms, sd).mao[1];
      if (v < APERTO_V[0] || v > APERTO_V[1]) res.caixas.push(`APERTO fora do peito: a mão de ${k} em v ${v.toFixed(1)} (fora de ${APERTO_V[0]}..${APERTO_V[1]})`); } }
  // (MD) o "vai pra vinha": palma aberta, cotovelo abaixo do ombro, a mão para fora e acima do quadril
  if (_manda144 && visK(_manda144.k)) { const { k, sd } = _manda144, po = _pose[k], bp = bracoPos(po.arms, sd), fora = sd * (bp.mao[0] - OMBRO[sd]); res.manda = +fora.toFixed(2);
    if (!conchaDe(po, sd)) res.caixas.push(`MANDA: ${k} sem a palma aberta (o gesto de mandar é a palma, nunca o dedo)`);
    if (bp.cot[1] < bp.sh[1]) res.caixas.push(`MANDA: o cotovelo de ${k} acima do ombro (o gesto vira ordem brava)`);
    if (fora < MANDA_FORA) res.caixas.push(`MANDA: a mão de ${k} só ${fora.toFixed(1)} unidades para fora do ombro (< ${MANDA_FORA}: não aponta para longe)`);
    if (bp.mao[1] > MANDA_V) res.caixas.push(`MANDA: a mão de ${k} baixa (v ${bp.mao[1].toFixed(1)} > ${MANDA_V}: lê mão no quadril)`); }
  // (PG) paga NA MÃO: o último quadro antes da troca de dono da moeda
  for (const pg of [].concat(_paga144 || [])) if (_t < pg.tP && _t >= pg.tP - 1 / 30 - 1e-6 && visK(pg.de) && visK(pg.para)) { const { de, para } = pg, d = dTela144(maoW(de, pg.sa ?? 1), maoW(para, pg.sb ?? -1)); res.paga = Math.max(res.paga || 0, +d.toFixed(4));
    if (d > PAGA_MAX) res.caixas.push(`PAGA LONGE DA MÃO: a mão de ${de} a ${(d * 100).toFixed(2)}% da mão de ${para} na entrega (> 3%: paga NA mão)`); }
  // (FL) a fila: inteira, na ordem, cada um a 0,9–1,3 m do anterior
  if (_fila144) { const ks = _fila144.ks, P0 = V3(PAGA[0], 0, PAGA[1]); let dAnt = -1;
    ks.forEach((k, i) => { if (!visK(k)) { res.caixas.push(`FILA: ${k} fora da cena`); return; }
      let fora = false; for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora = true; }
      if (fora) res.caixas.push(`FILA: ${k} não está inteiro no quadro (a fila se vê inteira)`);
      const p = cards[k].m.position, dP = Math.hypot(p.x - P0.x, p.z - P0.z); if (i > 0 && dP <= dAnt) res.caixas.push(`FILA fora de ordem: ${k} não está atrás de ${ks[i - 1]}`); dAnt = dP;
      if (i > 0) { const q = cards[ks[i - 1]].m.position, g = Math.hypot(p.x - q.x, p.z - q.z); res.filaPasso = Math.max(res.filaPasso || 0, +g.toFixed(3));
        if (g > FILA_MAX || g < FILA_MIN) res.caixas.push(`FILA: ${k} a ${g.toFixed(3)} m de ${ks[i - 1]} (fora de ${FILA_MIN}..${FILA_MAX} m)`); } }); }
  // (AL) a palma que aponta os alvos: a linha do ombro, a horizontal, a palma aberta
  if (_aponta144 && visK(_aponta144.k)) { const { k, sd, alvos } = _aponta144, po = _pose[k], bp = bracoPos(po.arms, sd), S = SPx(poseCartao(k, bp.sh[0], bp.sh[1])), Hh = SPx(poseCartao(k, bp.mao[0], bp.mao[1]));
    const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, aM = ang(S, Hh), dif = (x, y) => Math.abs(((x - y + 540) % 360) - 180);
    if (!conchaDe(po, sd)) res.caixas.push(`APONTA: ${k} sem a palma aberta`);
    const hz = Math.min(dif(aM, 0), dif(aM, 180)); res.apontaHoriz = +hz.toFixed(2); if (hz > APONTA_HORIZ) res.caixas.push(`APONTA: a palma de ${k} a ${hz.toFixed(2)}° da horizontal (> ${APONTA_HORIZ}°: regra 173)`);
    for (const a of alvos) { if (!visK(a)) { res.caixas.push(`APONTA: o alvo ${a} fora da cena`); continue; } const F = SPx(rostoCartao(a)), d = dif(aM, ang(S, F)); res.apontaDesvio = Math.max(res.apontaDesvio || 0, +d.toFixed(2));
      if (F[0] < 0 || F[0] > W || F[1] < 0 || F[1] > H) res.caixas.push(`APONTA: o rosto de ${a} fora do quadro`);
      if (d > APONTA_DESVIO) res.caixas.push(`APONTA: a mão de ${k} a ${d.toFixed(2)}° da linha ombro → ${a} (> ${APONTA_DESVIO}°: regra 173)`); } }
  // (QX) a queixa: a palma aberta no peito e o rosto de dúvida (nunca raiva, nunca riso)
  if (_queixa && visK(_queixa.k) && _t >= _queixa.a && _t <= _queixa.b) { const { k, sd } = _queixa, po = _pose[k], v = bracoPos(po.arms, sd).mao[1]; res.queixa = +v.toFixed(2);
    if (!conchaDe(po, sd)) res.caixas.push(`QUEIXA: ${k} sem a palma aberta (o punho fechado lê ameaça)`);
    if (v < QUEIXA_V[0] || v > QUEIXA_V[1]) res.caixas.push(`QUEIXA: a palma de ${k} fora do peito (v ${v.toFixed(1)} fora de ${QUEIXA_V[0]}..${QUEIXA_V[1]})`);
    if (!QUEIXA_ROSTO.includes(po.e)) res.caixas.push(`QUEIXA: o rosto de ${k} lê ${FAMILIA(po.e)} ('${po.e}': a queixa é AFLITA, as sobrancelhas de dentro erguidas e a boca falaN)`);
    const fo = sd * (bracoPos(po.arms, sd).mao[0] - OMBRO[sd]); res.queixaFora = +fo.toFixed(2); if (fo < QUEIXA_FORA) res.caixas.push(`QUEIXA: a palma de ${k} só ${fo.toFixed(1)} unidades para fora do ombro (< ${QUEIXA_FORA}: não ESTENDE a moeda)`);
    if (_queixa.para && visK(_queixa.para)) { const Hm = SPx(maoW(k, sd)), F = SPx(rostoCartao(k)), A = SPx(rostoCartao(_queixa.para)); if (Math.sign(Hm[0] - F[0]) !== Math.sign(A[0] - F[0])) res.caixas.push(`QUEIXA: ${k} estende a palma para o lado oposto de ${_queixa.para}`); } }
  // (E9) o dono: sereno de olhos abertos, nunca o sorriso
  if (visK('dono')) { const e = (_pose.dono || {}).e || ''; if (FECHA.includes(e) || E_PROIBE144.test(e) || FAMILIA(e) === 'alegre') res.caixas.push(`EXPRESSÃO do dono proibida ('${e}': calmo e firme, olhos abertos, sem sorriso)`); }
  // (P6) as peles: misturadas em cada dupla; quem reclama nunca o mais escuro
  { const todos = TURMAS144.flat().map(k => lumHex144(ELENCO[k].pele)), med = todos.reduce((a, b) => a + b, 0) / todos.length;
    for (const [x, y] of TURMAS144) { const d = Math.abs(lumHex144(ELENCO[x].pele) - lumHex144(ELENCO[y].pele)); if (d < PELE_MIX) res.caixas.push(`PELE: a dupla ${x}/${y} com a pele parecida (Δ ${d.toFixed(2)} < ${PELE_MIX}: as turmas misturam os tons)`); }
    const dq = lumHex144(ELENCO.a1.pele) - med; res.peleQueixa = +dq.toFixed(2); if (dq < 0) res.caixas.push(`PELE de a1 (quem reclama) mais escura que a média dos trabalhadores (${dq.toFixed(2)}: nunca o tom marca quem reclama)`); }
  // (HR) a hora do plano e o céu desenhado
  { const n = parseInt(_cena, 10), h = HORA_PLANO(n);
    if (!_hora144) res.caixas.push(`HORA: o plano ${_cena} sem hora declarada`);
    else { if (_hora144.h !== h) res.caixas.push(`HORA errada no plano ${_cena}: '${_hora144.h}' (o texto pede '${h}')`);
      const U = skyMat.uniforms, dc = Math.max(...['r', 'g', 'b'].flatMap(c => [Math.abs(U.top.value[c] - _hora144.top[c]), Math.abs(U.hor.value[c] - _hora144.hor[c])])); res.horaCeu = +dc.toFixed(4);
      if (dc > HORA_TOL) res.caixas.push(`HORA: o céu do plano ${_cena} trocado depois da hora '${_hora144.h}' (Δ ${dc.toFixed(4)} > ${HORA_TOL})`); } }
  // (MB) a moeda medida no desenho: inteira fora ou a ≥ 5% das bordas
  MOEDAS144.forEach((A, i) => { const m = objBorda128(A.m); if (m !== null && m < MOEDA_BORDA) res.caixas.push(`OBJETO a moeda ${i} a ${(m * 100).toFixed(2)}% da borda, medido no desenho (< 5%: regras 65/156)`); });
  // (GM) [rev 5 · bloqueante da r4: no 26b a chamada da moeda de e1 ficou dentro de um comentário e e1 apareceu de mão vazia] o GRUPO 'todo mundo': CADA membro
  //   com a SUA moeda VISÍVEL na PALMA — a moeda mostrada (não escondida), com o centro do disco dentro do quadro, a ≤ 2 diâmetros do punho (o mesmo MO) e a palma aberta
  if (_grupo && _grupo.nome === 'todo mundo') for (const k of _grupo.ks) { if (!visK(k)) { res.caixas.push(`GRUPO SEM MOEDA: ${k} fora da cena`); continue; }
    const ms = _moedas144.filter(o => o.k === k && visivel(o.A.m));
    if (!ms.length) { res.caixas.push(`GRUPO SEM MOEDA: ${k} com a mão vazia no 'todo mundo' (cada um com a mesma moeda na palma)`); continue; }
    let r = Infinity, o = null; for (const x of ms) { const a = SPx(ptAdereco(x.A, 60, 60)), h = SPx(maoW(k, x.sd)), q = Math.hypot(a[0] - h[0], a[1] - h[1]) / (diamMoeda144(x.A) || 1); if (q < r) { r = q; o = { x, a }; } }
    res.grupoMoeda = Math.max(res.grupoMoeda || 0, +r.toFixed(3));
    if (r > MOEDA_DIAM) res.caixas.push(`GRUPO SEM MOEDA: a moeda mais perto de ${k} a ${r.toFixed(3)} diâmetros da palma (> ${MOEDA_DIAM})`);
    if (o.a[0] < 0 || o.a[0] > W || o.a[1] < 0 || o.a[1] > H) res.caixas.push(`GRUPO SEM MOEDA: a moeda de ${k} fora do quadro`);
    if (!conchaDe(_pose[k], o.x.sd)) res.caixas.push(`GRUPO SEM MOEDA: ${k} com a palma fechada (a moeda se mostra na palma aberta)`); }
  // (MO) a moeda pousa na mão de quem a segura
  for (const { A, k, sd } of _moedas144) { if (!visivel(A.m) || !visK(k)) continue; const a = SPx(ptAdereco(A, 60, 60)), h = SPx(maoW(k, sd)), dm = diamMoeda144(A) || 1, r = Math.hypot(a[0] - h[0], a[1] - h[1]) / dm;
    res.moedaMao = Math.max(res.moedaMao || 0, +r.toFixed(3));
    if (r > MOEDA_DIAM) res.caixas.push(`MOEDA SOLTA: a moeda de ${k} a ${r.toFixed(3)} diâmetros da mão (> ${MOEDA_DIAM})`); }
}
