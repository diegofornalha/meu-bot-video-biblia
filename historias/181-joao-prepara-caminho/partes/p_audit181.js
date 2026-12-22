// ═════════ [181] AUDIT própria (cada regra com um caso em testeQuebra181 que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   AG (regra 18) quem está NA ÁGUA (_agua181): o ponto mais baixo dos olhos DESENHADOS (v AG_OLHO_V do cartão, pelo poseCartao: lean e escala) fica ACIMA da superfície (y > AGUA_Y)
//   MN (regras 18/154) no batismo (09), durante o mergulho (MERGULHO09[0] … [2]), a mão DIREITA desenhada de João fica a ≤ MN_MAX da largura das COSTAS desenhadas do homem
//      (u 172, v 520 do cartão dele: a borda do tronco na altura da omoplata, do lado de João; pelo poseCartao, com o lean e o mergulho)
//   EN (13, "entrando na água") no fim do ENTRA13 o homem está NA ÁGUA (z < BEIRA_Z) com a água acima do JOELHO desenhado (v EN_JOELHO_V: y do cartão ≤ −(1000 − 800) × 0,002)
//   LZ (24, regras 42/91/170) a COLUNA de luz do Espírito, medida NO PIXEL depois de descer (kl ≥ 0,999): o quadro com e sem a coluna e a poça, num ponto do EIXO dela
//      LZ_ACIMA m acima do topo da cabeça de quem recebe, soma ≥ LZ_MIN de luminância
//   CM (04, regra 29) o CAMINHO se endireita: o ponto do eixo em z = CM_Z anda ≥ CM_MOVE da largura na tela de k = 0 a k = 1; no fim (k = 1) nenhuma pedra fica na estrada reta
//      (o centro a ≥ meia largura + raio do eixo)
//   IN (regras 8/182) o objeto citado pelo nome fica INTEIRO no quadro na palavra (o camelo, os gafanhotos, o favo, as sandálias) e o FAVO fica NA MÃO (≤ FV_MAO da largura, regra 93)
const AG_OLHO_V = 292, MN_MAX = 0.03, EN_JOELHO_V = 800, LZ_MIN = 40, LZ_ACIMA = 0.6, CM_Z = -6, CM_MOVE = 0.15, FV_MAO = 0.025;
const IN_PALAVRAS = [['15', 34.72, 35.40, () => [CAMELO], 'o CAMELO'], ['16', 37.08, 37.88, () => GAFANHOTOS, 'os GAFANHOTOS'], ['17', 38.00, 38.32, () => [FAVO], 'o FAVO'], ['21', 45.96, 46.40, () => SANDALIAS, 'as SANDÁLIAS']];
const _cm181 = {};
// o x na tela (fração da largura) do eixo DESENHADO do caminho em z = CM_Z: lido dos vértices da malha (regra 188: mede o desenho, não o k declarado)
function cm181X() { const p = CAMINHO.geometry.attributes.position, j = Math.round((CM_Z - (CAM_Z0 - CAM_L)) / (CAM_L / CAM_N)), x = (p.getX(2 * j) + p.getX(2 * j + 1)) / 2, z = -p.getY(2 * j); return proj(x, 0.035, z)[0] / 2; }
function lz181Contraste(k) { const C = CIL_H.G.position, T = topoCartao(k), q = proj(C.x, T.y + LZ_ACIMA, C.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.95 || Math.abs(q[1]) > 0.95) return null;
  const gl = R.getContext(), n = 10, x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2, bb = new Uint8Array(4 * n * n);
  const lum = () => { gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let v = 0; for (let i = 0; i < bb.length; i += 4) v += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return v / (n * n); };
  const ms = [CIL_H.G, POCA_H].filter(m => m.visible); ms.forEach(m => m.visible = false); R.render(scene, cam); const a = lum(); ms.forEach(m => m.visible = true); R.render(scene, cam); return lum() - a; }
const _dTela181 = (A, B) => { const a = proj(A.x, A.y, A.z), b = proj(B.x, B.y, B.z); return Math.hypot((b[0] - a[0]) / 2, (b[1] - a[1]) / 2 * H / W); };   // em frações da LARGURA
function auditoria181(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (AG · regra 18) os olhos de quem está na água acima dela
  if (_agua181) for (const k of _agua181) { if (!visK(k)) continue; const O = poseCartao(k, 300, AG_OLHO_V), d = O.y - AGUA_Y; (res.olhosAgua ||= {})[k] = +d.toFixed(4);
    if (!(d > 0)) res.caixas.push(`OLHOS de ${k} na água (${(d * 100).toFixed(2)} cm da superfície: regra 18, sempre acima)`); }
  // (MN · regras 18/154) a mão de João no ombro de quem é batizado, durante o mergulho
  if (_cena.startsWith('09') && _t >= MERGULHO09[0] && _t <= MERGULHO09[2] && visK('joao') && visK('fiel') && _pose.joao) {
    const M = poseCartao('joao', ...bracoPos(_pose.joao.arms, 1).mao), S = poseCartao('fiel', ...COSTAS09), d = _dTela181(M, S); res.maoCostas181 = +d.toFixed(4);
    if (d > MN_MAX) res.caixas.push(`BATISMO: a mão de João a ${(d * 100).toFixed(2)}% das costas de quem mergulha (> ${MN_MAX * 100}%: regras 18/154)`); }
  // (EN) no fim de "entrando na água" o homem está na água acima do joelho
  if (_entra181 && _entra181.fim && visK(_entra181.k)) { const lim = -(1000 - EN_JOELHO_V) * 0.002, y = cards[_entra181.k].m.position.y, z = cards[_entra181.k].m.position.z; res.entra = [+y.toFixed(4), +z.toFixed(3)];
    if (!(z < BEIRA_Z) || !(y <= lim)) res.caixas.push(`ENTRANDO NA ÁGUA: ${_entra181.k} no fim do plano com o cartão em y ${y.toFixed(4)} (> ${lim.toFixed(2)}: a água abaixo do joelho) ou fora da água (z ${z.toFixed(2)})`); }
  // (LZ · regras 42/170) a coluna do Espírito se lê no pixel
  if (_luz181 && _luz181.kl >= 0.999 && visK(_luz181.k) && !_semBrilho) { const c = lz181Contraste(_luz181.k); res.luz181 = c == null ? null : +c.toFixed(1);
    if (c == null) res.caixas.push('LUZ DO ESPÍRITO: o ponto do eixo da coluna fora do quadro (não se mede)');
    else if (c < LZ_MIN) res.caixas.push(`LUZ DO ESPÍRITO fraca: só +${c.toFixed(1)} de luminância no eixo da coluna (< ${LZ_MIN}: regra 42)`); }
  // (CM · regra 29) o caminho que se endireita anda na tela; no fim, as pedras fora da estrada
  if (_caminho181) { const k = _caminho181.k, x = cm181X();
    if (k <= 1e-6) _cm181[_cena] = x;
    if (k >= 0.999) { if (_cm181[_cena] !== undefined) { const g = Math.abs(x - _cm181[_cena]); res.caminho = +g.toFixed(4); if (g < CM_MOVE) res.caixas.push(`CAMINHO que se endireita anda só ${(g * 100).toFixed(2)}% da largura na tela (< ${CM_MOVE * 100}%: regra 29)`); }
      else res.caixas.push('CAMINHO: o começo torto (k = 0) não foi visto neste plano');
      for (const [G, z, sd, r] of PEDRAS_C) { const f = Math.abs(G.position.x - DSX) - (CAM_W / 2 + r); if (G.visible && f < 0) res.caixas.push(`PEDRA no meio da estrada reta (z ${z}: ${(f * 100).toFixed(2)} cm para dentro da borda)`); } } }
  // (IN · regras 8/182) inteiro na palavra; o favo na mão
  for (const [c, a, b, objs, nome] of IN_PALAVRAS) { if (!_cena.startsWith(c) || _t < a || _t >= b) continue; const cx = caixaTela(objs());
    if (!cx || cx.atras || cx.x0 < -1 || cx.x1 > 1 || cx.y0 < -1 || cx.y1 > 1) res.caixas.push(`${nome} cortado ou fora do quadro na palavra (${a.toFixed(2)}–${b.toFixed(2)})${cx ? ` x ${cx.x0.toFixed(4)}..${cx.x1.toFixed(4)} y ${cx.y0.toFixed(4)}..${cx.y1.toFixed(4)}` : ''}`); }
  if (_cena.startsWith('17') && _favo181 && FAVO.visible && visK('joao') && _pose.joao) { const M = poseCartao('joao', ...bracoPos(_pose.joao.arms, 1).mao), b = new THREE.Box3().setFromObject(FAVO, true), Q = b.clampPoint(M, V3(0, 0, 0)), d = _dTela181(M, Q); res.favoMao = +d.toFixed(4);
    if (d > FV_MAO) res.caixas.push(`FAVO solto: a mão de João a ${(d * 100).toFixed(2)}% dele (> ${FV_MAO * 100}%: regra 93)`); }
}
