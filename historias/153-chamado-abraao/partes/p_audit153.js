// ═════════ [153] regras próprias desta história (Gn 12,1-9: o chamado de Abrão) ═════════
//   A1 a luz de Deus ENTRA PELA BORDA (nunca disco, nunca na frente do rosto)   A2 Abrão REAGE à luz   A3 a luz SE VÊ (ganho ≥ 40)
//   A4 o ALTAR só cresce e a pedra anda NAS MÃOS   A5 a TENDA só sobe e a mão fica na ponta da corda   A6 quem dá o passo ANDA de verdade (nada de andar no lugar)
//   A7 PELES variadas nos planos de grupo   A8 a luz do chão CHEGA aos pés na palavra ("descendência")
const _ant153 = {};   // o estado do quadro anterior (por quadro: a AUDIT roda o mesmo t mais de uma vez)
const OBJ_BORDA = 0.05, LUZ_GANHO = 40, MAO_PEDRA = 0.03, MAO_CORDA = 0.03, ANDA_MIN = 0.4, PELE_DIF = 12, LUZ_PES = 0.3, REAGE_LOOK = 0.4;
const profCam = P => P.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
const lumaHex = h => { const c = new THREE.Color(h); return 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); };
// [153 rev 1 · regras 8/65/122] a MARGEM de um objeto-chave (os altares, a pilha) até a borda do quadro: a caixa das peças VISÍVEIS projetada na tela (os 8 cantos de cada uma),
//   em fração da largura (lados) e da altura (baixo/cima); null se o objeto inteiro está fora do quadro (isso é outra regra) ou atrás da câmera
const _bxO = new THREE.Box3(), _bxP = new THREE.Vector3();
function margemObj(G) { if (!G.visible) return null; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0; G.updateMatrixWorld(true);
  for (const m of G.children) { if (!m.visible || !m.geometry) continue; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); _bxO.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);
    for (let i = 0; i < 8; i++) { _bxP.set(i & 1 ? _bxO.max.x : _bxO.min.x, i & 2 ? _bxO.max.y : _bxO.min.y, i & 4 ? _bxO.max.z : _bxO.min.z); const q = proj(_bxP.x, _bxP.y, _bxP.z); if (q[2] >= 1) return null;
      const x = (q[0] + 1) / 2, y = (1 - q[1]) / 2; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); n++; } }
  if (!n || x1 < 0 || x0 > 1 || y1 < 0 || y0 > 1) return null; return Math.min(x0, 1 - x1, y0, 1 - y1); }
const OBJS_CHAVE = () => [['ALTAR1', ALTAR1.G], ['ALTAR2', ALTAR2.G], ['PILHA1', PILHA1.G], ['PILHA2', PILHA2.G]];
function auditoria153(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30), A = _ant153[f - 1], cur = _ant153[f] = { cena: _cena, x: {}, tenda: null, altar: null };
  const mesmo = A && A.cena === _cena;
  // (A9 · revisão 1, regras 8/65/122) os ALTARES e a PILHA à vista ficam INTEIROS e a ≥ 5% de todas as bordas do quadro, em todo quadro do plano
  for (const [nome, G] of OBJS_CHAVE()) { const mg = margemObj(G); if (mg !== null && mg < OBJ_BORDA) res.caixas.push(`OBJETO-CHAVE ${nome} a ${(mg * 100).toFixed(1)}% da borda (< ${OBJ_BORDA * 100}%: inteiro e longe da borda, regras 8/65/122)`); }
  // (A1 · pedido "Deus só como luz, pela borda") cada peça da luz é ALONGADA (comprimento ≥ LUZ_ALONG × largura: nunca disco), a ponta de origem fica FORA do quadro
  //   e, quando a luz vem para alguém, as peças ficam ATRÁS do cartão dele (nunca na frente do rosto)
  if (_luzDeus && _luzDeus.o > 0.05) { const L = _luzDeus, q = proj(L.S.x, L.S.y, L.S.z);
    for (const m of L.pcs) if (m.visible && m.scale.y / m.scale.x < LUZ_ALONG - 1e-6) { res.caixas.push(`LUZ DE DEUS REDONDA: peça com comprimento ${(m.scale.y / m.scale.x).toFixed(2)} × a largura (< ${LUZ_ALONG}: lê como disco/sol)`); break; }
    if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) res.caixas.push(`LUZ DE DEUS nasce DENTRO do quadro (${q[0].toFixed(2)}, ${q[1].toFixed(2)}): ela entra pela BORDA`);
    if (L.k && cards[L.k].m.visible) { const dk = profCam(cards[L.k].m.position);
      for (const m of L.pcs) if (m.visible && profCam(m.position) < dk + 0.1) { res.caixas.push(`LUZ DE DEUS NA FRENTE de ${L.k} (a ${(profCam(m.position) - dk).toFixed(2)} m do cartão: fica atrás, ≥ 0,1 m)`); break; } } }
  // (A2 · pedido "Abrão reage à luz") depois de 'desde' (e até 'ate') a cabeça e os olhos de quem ouve viram para o lado de onde a luz entra (look·lado ≥ 0,4)
  if (_reage && _t >= _reage.desde && _t < (_reage.ate || 1e9) && cards[_reage.k].m.visible) { const po = _pose[_reage.k] || {}, lk = (po.look || 0) * _reage.lado;
    if (lk < REAGE_LOOK) res.caixas.push(`NÃO REAGE à luz: ${_reage.k} olha ${lk.toFixed(2)} para o lado dela (< ${REAGE_LOOK})`); }
  // (A3 · regras 42/50) a luz de Deus, inteira (o ≥ 0,99), SE VÊ: ganho ≥ 40 de luminância num bloco (o deltaPool de 127/135)
  if (_luzDeus && _luzDeus.o >= 0.99) { const g = deltaPool('d'); res.luzDeus = g; if (g < LUZ_GANHO) res.caixas.push(`LUZ DE DEUS quase invisível (ganho ${g.toFixed(0)} < ${LUZ_GANHO})`); }
  // (A4 · pedido "ergue um altar") no mesmo plano o altar nunca PERDE pedra; a pedra que anda fica ENTRE AS MÃOS de quem a leva (o meio das duas mãos desenhadas a ≤ 3% da largura)
  if (_altar) { cur.altar = _altar.n; if (mesmo && A.altar !== null && _altar.n < A.altar) res.caixas.push(`ALTAR DIMINUI: ${A.altar} → ${_altar.n} pedras no mesmo plano`); }
  if (_pedra && cards[_pedra.k].m.visible && _pose[_pedra.k]) { const a = mTela(_pedra.k, _pedra.sd || -1), b = mTela(_pedra.k, _pedra.sd || 1), p = SPx(_pedra.P), d = Math.hypot((a[0] + b[0]) / 2 - p[0], (a[1] + b[1]) / 2 - p[1]) / W;   /* (sd: UMA mão na pedra, a do 20) */
    if (d > MAO_PEDRA) res.caixas.push(`PEDRA SOLTA: a pedra a ${(d * 100).toFixed(1)}% do meio das mãos de ${_pedra.k} (> ${MAO_PEDRA * 100}%)`); }
  // (A5 · pedido "arma a tenda") no mesmo plano a tenda nunca BAIXA; a mão de quem puxa fica na PONTA da corda (≤ 3% da largura)
  if (_tenda) { cur.tenda = TENDA.scale.y; if (mesmo && A.tenda !== null && TENDA.scale.y < A.tenda - 1e-6) res.caixas.push(`TENDA BAIXA: ${A.tenda.toFixed(2)} → ${TENDA.scale.y.toFixed(2)} no mesmo plano`);
    if (_tenda.mao && cards[_tenda.dono].m.visible && _pose[_tenda.dono]) { const a = mTela(_tenda.dono, _tenda.sd), p = SPx(_tenda.mao), d = Math.hypot(a[0] - p[0], a[1] - p[1]) / W;
      if (d > MAO_CORDA) res.caixas.push(`CORDA SOLTA: a mão de ${_tenda.dono} a ${(d * 100).toFixed(1)}% da ponta da corda (> ${MAO_CORDA * 100}%)`); } }
  // (A6 · regra 2 "nada de andar no lugar") quem está com o passo (amplitude ≥ 0,5) se desloca ≥ 0,4 m/s no chão
  for (const [k, amp] of Object.entries(_caminho || {})) { if (!cards[k].m.visible) continue; const P = cards[k].m.position; cur.x[k] = [P.x, P.z, amp];
    if (mesmo && A.x[k] && amp >= 0.5 && A.x[k][2] >= 0.5) { const v = Math.hypot(P.x - A.x[k][0], P.z - A.x[k][1]) * 30; if (v < ANDA_MIN) res.caixas.push(`ANDA NO LUGAR: ${k} com o passo e ${v.toFixed(2)} m/s (< ${ANDA_MIN})`); } }
  // (A7 · pedido "variar as peles") num plano de GRUPO os tons de pele à vista são diferentes: ≥ min(3, quantos) tons separados por ≥ 12 de luminância
  if (_grupo) { const ks = _grupo.ks.filter(k => cards[k] && cards[k].m.visible), tons = [];
    for (const k of ks) { const l = lumaHex((_peles && _peles[k]) || ELENCO[k].pele); if (!tons.some(x => Math.abs(x - l) < PELE_DIF)) tons.push(l); }
    if (ks.length >= 2 && tons.length < Math.min(3, ks.length)) res.caixas.push(`PELES IGUAIS no grupo "${_grupo.nome}": ${tons.length} tom(ns) para ${ks.length} pessoas (≥ ${Math.min(3, ks.length)} separados por ≥ ${PELE_DIF})`); }
  // (A8 · pedido "essa terra eu dou") a luz que corre pelo chão CHEGA aos pés de quem recebe até 'ate' ("descendência"): a frente dela a ≤ 0,3 m dos pés
  if (_luzChao && _luzChao.k && _t >= _luzChao.ate && cards[_luzChao.k].m.visible) { const P = cards[_luzChao.k].m.position, d = Math.hypot(_luzChao.P.x - P.x, _luzChao.P.z - P.z);
    if (d > LUZ_PES) res.caixas.push(`LUZ NÃO CHEGA aos pés de ${_luzChao.k} (${d.toFixed(2)} m > ${LUZ_PES})`); }
}
