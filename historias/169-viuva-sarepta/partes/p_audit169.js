// ═════════ [169] regras próprias desta história (1 Rs 17: Elias e a viúva de Sarepta) ═════════
//   S1 o objeto carregado fica ENTRE AS MÃOS (≤ 3% da largura)   S2 objeto-chave à vista INTEIRO a ≥ 5% de TODAS as bordas (a A9 de 153)
//   S3 objeto POUSADO não flutua (a base a ≤ 2 cm do apoio)   S4 o POTE: um punhado (≤ 0,2) antes do pão; CHEIO (≥ 0,9) depois dos dias
//   S5 o AZEITE desce na VERTICAL (≥ 70% na tela), o bico a ≥ 1 largura de cabeça do rosto (0,6 m × escala) e o fio CHEGA à tigela (≤ 2 cm)
//   S6 o CÉU da troca de dia nunca cinza (max−min ≥ 25 com luminância < 230, em 5 alturas do gradiente)   S7 TELEPORTE no corte (a TP de 159)
//   S8 quem dá o passo ANDA (≥ 0,4 m/s: a A6 de 153)   S9 PELES variadas no grupo (a A7 de 153)
const _ant169 = {};
const OBJ_BORDA = 0.05, MAO_OBJ = 0.03, POUSA_TOL = 0.02, POTE_POUCO = 0.2, POTE_CHEIO = 0.9, FIO_VERT = 0.7, BICO_ROSTO = 0.6, FIO_CHEGA = 0.02, CEU_MM = 25, ANDA_MIN = 0.4, PELE_DIF = 12, TP_ANG = 15, TP_ALT = 0.15, TP_POS = 0.10;
const lumaHex = h => { const c = new THREE.Color(h); return 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); };
const _bxO = new THREE.Box3(), _bxP = new THREE.Vector3();
// a MARGEM de um objeto até a borda do quadro (a caixa das peças VISÍVEIS projetada, os 8 cantos de cada uma), em fração da largura/altura; null = inteiro fora ou atrás
function margemObj(G) { if (!visivel(G)) return null; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0; G.updateMatrixWorld(true);
  const ms = []; G.traverse(m => { if (m.geometry && m.visible) ms.push(m); });
  for (const m of ms) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); _bxO.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);
    for (let i = 0; i < 8; i++) { _bxP.set(i & 1 ? _bxO.max.x : _bxO.min.x, i & 2 ? _bxO.max.y : _bxO.min.y, i & 4 ? _bxO.max.z : _bxO.min.z); const q = proj(_bxP.x, _bxP.y, _bxP.z); if (q[2] >= 1) return null;
      const x = (q[0] + 1) / 2, y = (1 - q[1]) / 2; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); n++; } }
  if (!n || x1 < 0 || x0 > 1 || y1 < 0 || y0 > 1) return null; return Math.min(x0, 1 - x1, y0, 1 - y1); }
const OBJS169 = () => [['POTE', POTE], ['BOTIJA', BOTIJA], ['TIGELA', TIGELA_V], ['LENHA', LENHA], ['PÃO', PAO3], ['CESTO', CESTO_E.m]];
const baseObj = G => { G.updateMatrixWorld(true); return new THREE.Box3().setFromObject(G, true).min.y; };
// (S6) a cor do céu em f (0 = horizonte, 1 = topo): a mistura dos uniformes, como no shader
const ceuEm = f => skyMat.uniforms.hor.value.clone().lerp(skyMat.uniforms.top.value, f);
let _tp169 = null;
const tpFoto169 = () => { const d = cam.getWorldDirection(V3(0, 0, 0)), ks = {};
  for (const k of _foco) { if (!cards[k] || !cards[k].m.visible) continue; const P = cards[k].m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z);
    ks[k] = { alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1] }; }
  return { t: _t, cena: _cena, cy: Math.atan2(d.x, -d.z) * 180 / Math.PI, ks }; };
function auditoria169(res, vis) {
  const f = Math.round(_t * 30), A = _ant169[f - 1], cur = _ant169[f] = { cena: _cena, x: {} }, mesmo = A && A.cena === _cena;
  // (S1) o objeto nas mãos: o meio das duas mãos DESENHADAS a ≤ 3% da largura do meio do objeto
  if (_segObj && cards[_segObj.k].m.visible && _pose[_segObj.k]) { const a = mTela(_segObj.k, -1), b = mTela(_segObj.k, 1), p = SPx(_segObj.C), d = Math.hypot((a[0] + b[0]) / 2 - p[0], (a[1] + b[1]) / 2 - p[1]) / W;
    if (d > MAO_OBJ) res.caixas.push(`OBJETO SOLTO: o objeto a ${(d * 100).toFixed(1)}% do meio das mãos de ${_segObj.k} (> ${MAO_OBJ * 100}%: flutua sem mão)`); }
  // (S2) todo objeto da história à vista fica inteiro e a ≥ 5% das bordas
  for (const [nome, G] of OBJS169()) { const mg = margemObj(G); if (mg !== null && mg < OBJ_BORDA) res.caixas.push(`OBJETO ${nome} a ${(mg * 100).toFixed(1)}% da borda (< ${OBJ_BORDA * 100}%: inteiro e longe da borda, regras 8/65/68)`); }
  // (S3) o objeto pousado encosta no apoio
  for (const P of _pousa) { if (!visivel(P.G)) continue; const y = baseObj(P.G); if (Math.abs(y - P.y) > POUSA_TOL) res.caixas.push(`OBJETO NO AR: ${P.nome} com a base a ${((y - P.y) * 100).toFixed(1)} cm do apoio (> ${POUSA_TOL * 100} cm)`); }
  // (S4) o nível do pote conta a história
  if (visivel(POTE)) { const n = POTE.userData.nivel ?? 0; if (_t < 56.46 && n > POTE_POUCO) res.caixas.push(`POTE CHEIO antes do milagre (nível ${n.toFixed(2)} > ${POTE_POUCO})`); if (_t >= 61.85 && n < POTE_CHEIO) res.caixas.push(`POTE VAZIO depois dos dias (nível ${n.toFixed(2)} < ${POTE_CHEIO})`); }
  // (S5) o fio de azeite
  if (_fio && FIO.visible) { const a = SPx(_fio.bico), b = SPx(_fio.fim), L = Math.hypot(b[0] - a[0], b[1] - a[1]), v = L > 0 ? Math.abs(b[1] - a[1]) / L : 1;
    if (v < FIO_VERT) res.caixas.push(`AZEITE NA HORIZONTAL: ${(v * 100).toFixed(0)}% vertical (< ${FIO_VERT * 100}%)`);
    const s = cards[_fio.k].m.scale.x, dR = _fio.bico.distanceTo(rostoCartao(_fio.k)); if (dR < BICO_ROSTO * s) res.caixas.push(`BICO perto do ROSTO de ${_fio.k}: ${dR.toFixed(2)} m (< ${(BICO_ROSTO * s).toFixed(2)}: lê como beber, regra 73)`);
    if (_fio.chega && _fio.fim.distanceTo(_fio.alvo) > FIO_CHEGA) res.caixas.push(`AZEITE NÃO CHEGA à tigela: ${(_fio.fim.distanceTo(_fio.alvo) * 100).toFixed(1)} cm (> ${FIO_CHEGA * 100} cm)`); }
  // (S6) o céu da troca de dia
  if (_diaCeu) for (const fr of [0, 0.25, 0.5, 0.75, 1]) { const c = ceuEm(fr), r = c.r * 255, g = c.g * 255, b = c.b * 255, mm = Math.max(r, g, b) - Math.min(r, g, b), l = 0.299 * r + 0.587 * g + 0.114 * b;
    if (mm < CEU_MM && l < 230) { res.caixas.push(`CÉU CINZA na troca de dia (altura ${fr}: max−min ${mm.toFixed(1)} < ${CEU_MM}, lum ${l.toFixed(0)})`); break; } }
  // (S7) teleporte no corte (a AUDIT roda 2× no mesmo t)
  { const P = _tp169; if (P && Math.abs(_t - P.t) <= 0.001 && P.cena === _cena) { if (P.err) res.caixas.push(...P.err); }
    else { const B = tpFoto169(), err = [];
      if (P && P.cena !== _cena && _t - P.t > 0 && _t - P.t < 0.05) { const dAng = Math.abs(((B.cy - P.cy + 540) % 360) - 180);
        for (const k of Object.keys(B.ks)) { const a = P.ks[k], b = B.ks[k]; if (!a) continue; const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, a.alt, b.alt), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
          if (dAng < TP_ANG && dAlt < TP_ALT && dPos > TP_POS) err.push(`TELEPORTE de ${k} no corte ${P.cena} → ${B.cena} (mesmo ângulo Δ ${dAng.toFixed(1)}° < ${TP_ANG}°, mesmo tamanho Δ ${(dAlt * 100).toFixed(1)}% < 15%, muda ${(dPos * 100).toFixed(2)}% > 10% de lugar)`); } }
      B.err = err; res.caixas.push(...err); _tp169 = B; } }
  // (S8) quem está com o passo (amplitude ≥ 0,5) anda ≥ 0,4 m/s
  for (const [k, amp] of Object.entries(_caminho || {})) { if (!cards[k].m.visible) continue; const P = cards[k].m.position; cur.x[k] = [P.x, P.z, amp];
    if (mesmo && A.x[k] && amp >= 0.5 && A.x[k][2] >= 0.5) { const v = Math.hypot(P.x - A.x[k][0], P.z - A.x[k][1]) * 30; if (v < ANDA_MIN) res.caixas.push(`ANDA NO LUGAR: ${k} com o passo e ${v.toFixed(2)} m/s (< ${ANDA_MIN})`); } }
  // (S9) peles variadas no grupo
  if (_grupo) { const ks = _grupo.ks.filter(k => cards[k] && cards[k].m.visible), tons = [];
    for (const k of ks) { const l = lumaHex((_peles && _peles[k]) || ELENCO[k].pele); if (!tons.some(x => Math.abs(x - l) < PELE_DIF)) tons.push(l); }
    if (ks.length >= 2 && tons.length < Math.min(3, ks.length)) res.caixas.push(`PELES IGUAIS no grupo "${_grupo.nome}": ${tons.length} tom(ns) para ${ks.length} pessoas (≥ ${Math.min(3, ks.length)} separados por ≥ ${PELE_DIF})`); }
}
