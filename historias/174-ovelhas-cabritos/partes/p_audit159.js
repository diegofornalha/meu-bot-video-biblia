// ═════════ [159] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   PJ PELE dos dois povos e de quem "fica pior": a média dos que comem da mesa do rei e dos magos (os que perdem na comparação) não fica mais de GR_X (10) abaixo da
//      média dos quatro, e a média dos babilônios não difere da dos judeus mais de GR_X (a unidade da GR de 148: nenhum grupo marcado pela pele)
//   CT o CERCO sem violência e na tela: no fim das tendas (_cerco159.b) todas de pé (escala y ≥ 0,999 da de pé, TENDA_ESC) e ≥ CT_LADO (2) tendas visíveis de CADA lado do portão da cidade
//      na tela (o anel abraça a cidade); nenhum cartão além do rei no quadro (nenhum soldado: o cerco é só de tendas)
//   VN o VINHO sem embriaguez: em todo plano, nenhum rosto da família da bebedeira (tonto, sono, bocejo e [r1] o cansado 'tired': pálpebra caída lê ressaca); com a bandeja nas mãos, o centro dela fica ABAIXO da linha dos
//      ombros de quem segura (v > VN_V, 455: a taça nunca sobe à boca)
//   TR os NOMES novos: com _troca159, quem recebe o nome está no quadro, a palma de Aspenaz vai para o lado DELE na tela e ele OLHA para Aspenaz (look·dir ≥ AR_LOOK, 0,3)
//   CP "compara": do meio da ação até CP_MEIO (0,3 s) depois o olhar do encarregado está nos quatro (look ≤ −AR_LOOK) e do fim em diante nos outros (look ≥ AR_LOOK)
//   RB "aparência melhor e mais robustos" SEM EXAGERO: quem melhora sorri (família alegre) com o rosto erguido (ergue > 0), NINGUÉM muda de tamanho (escala do cartão
//      a ≤ RB_ESC, 5%, de 1) e os outros não sorriem (a comparação) nem sofrem demais (choro, angústia, grito, medo, choque)
//   TU2 o "você" (_tu150) com o lado medido nos CARTÕES: a TU herdada só mede o lado com as posições da 150 (bom/jesus/mau); aqui, com o alvo no quadro, a palma
//      vai para o lado DELE na tela
//   OB [r1] o OBJETO DO VERBO (_obj) inteiro no quadro em TODO plano (a A11 herdada só olhava no insert): a caixa dele a ≥ 5% das bordas (|x|, |y| ≤ 0,9)
//   TP [r1] TELEPORTE no corte: o mesmo nomeado (no _foco dos dois lados) com a câmera no MESMO ângulo (Δ < 15°) e do MESMO tamanho (Δ < 15%) que muda de lugar
//      na tela mais de 10% = ERRO (regras 78/130/192: a fila "pula" de vaga com a mesma câmera)
//   TS o TESOURO sem ídolo: no plano do tesouro o ÚNICO cartão no quadro é o rei (nenhuma figura, estátua ou "deus" com rosto)
const PJ_GANHA = ['daniel', 'hananias', 'misael', 'azarias'], PJ_PERDE = ['jovem1', 'jovem2', 'mago1', 'mago2'], PJ_BAB = ['rei', 'aspenaz', 'guarda', 'mago1', 'mago2'];
const CT_LADO = 2, VN_V = 455, VN_E = /^(tonto|sleep|boceja|tired)$/, RB_ESC = 0.05, RB_EXTREMO = /^(chora|falaChora|angustia|falaAngustia|grita|medo|falaMedo|choque|falaChoque)$/;
const CP_MEIO = 0.3, OB_BORDA = 0.9, TP_ANG = 15, TP_ALT = 0.15, TP_POS = 0.10;
let _tp159 = null;
const tpFoto159 = () => { const d = cam.getWorldDirection(V3(0, 0, 0)), ks = {};
  for (const k of _foco) { if (!cards[k] || !cards[k].m.visible) continue; const P = cards[k].m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z);
    ks[k] = { alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1] }; }
  return { t: _t, cena: _cena, cy: Math.atan2(d.x, d.z) * 180 / Math.PI, ks }; };   // o olhar fica nos quatro por 0,3 s a partir do meio da ação
function auditoria159(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible, medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length;
  // (PJ)
  { const dP = medL(PJ_PERDE) - medL(PJ_GANHA), dB = medL(PJ_BAB) - medL(PJ_GANHA); res.pele159 = [+dP.toFixed(2), +dB.toFixed(2)];
    if (dP < -GR_X) res.caixas.push(`PELE: quem fica pior (outros e magos) ${dP.toFixed(2)} abaixo dos quatro (< −${GR_X})`);
    if (Math.abs(dB) > GR_X) res.caixas.push(`PELE: babilônios e judeus a ${dB.toFixed(2)} um do outro (> ${GR_X})`); }
  // (CT)
  if (_cerco159) { for (const [k] of vis) if (k !== 'rei') res.caixas.push(`CERCO: o cartão de ${k} no quadro do cerco (só o rei e as tendas: nenhum soldado)`);
    if (_t >= _cerco159.b - 1e-6) { const xc = SPx(V3(JX, 1, JZ))[0]; let e = 0, d = 0;
      for (const G of TENDAS) { if (!G.visible) continue; if (G.scale.y < 0.999 * TENDA_ESC) { res.caixas.push('CERCO: tenda ainda não está de pé no fim'); break; }
        const q = SPx(V3(G.position.x, 1.4, G.position.z)); if (q[2] > 1 || q[0] < 0 || q[0] > W || q[1] < 0 || q[1] > H) continue; if (q[0] < xc) e++; else d++; }
      res.cerco159 = [e, d]; if (e < CT_LADO || d < CT_LADO) res.caixas.push(`CERCO: tendas de um lado só (${e} à esquerda, ${d} à direita do portão: precisa ${CT_LADO} de cada)`); } }
  // (VN)
  for (const [k] of vis) { const e = (_pose[k] || {}).e || ''; if (VN_E.test(e)) res.caixas.push(`VINHO: rosto de embriaguez em ${k} ('${e}')`); }
  for (const s of _segura) if (s.nome === 'bandeja' && visK(s.dono) && BANDEJA159.m.visible) { const v = paraCartao(s.dono, BANDEJA159.m.position)[1]; res.bandeja159 = +v.toFixed(1);
    if (v <= VN_V) { res.caixas.push(`VINHO: a bandeja com a taça sobe à linha dos ombros de ${s.dono} (v ${v.toFixed(1)} ≤ ${VN_V})`); break; } }
  // (TR)
  if (_troca159 && _t >= _troca159.desde - 1e-6) { const { k, alvo, sd } = _troca159;
    if (!visK(alvo)) res.caixas.push(`NOME: ${alvo} fora do quadro na troca do nome`);
    else { const xa = SPx(cards[alvo].m.position)[0], xk = SPx(cards[k].m.position)[0], la = (_pose[alvo] || {}).look || 0, dir = Math.sign(xk - xa);
      if (Math.sign(xa - xk) !== sd) res.caixas.push(`NOME: a palma de ${k} vai para o lado OPOSTO de ${alvo}`);
      if (la * dir < AR_LOOK) res.caixas.push(`NOME: ${alvo} não olha para ${k} (look·dir ${(la * dir).toFixed(3)} < ${AR_LOOK})`); } }
  // (CP)
  if (_compara159 && visK(_compara159.k)) { const { k, m, b } = _compara159, l = (_pose[k] || {}).look || 0;   // (por QUADRO, sem estado: o meio é a janela [m, m + CP_MEIO])
    if (_t >= m - 1e-6 && _t <= m + CP_MEIO && l > -AR_LOOK) res.caixas.push(`COMPARA: ${k} não olha para os quatro no meio (look ${l.toFixed(3)} > −${AR_LOOK})`);
    if (_t >= b - 1e-6 && l < AR_LOOK) res.caixas.push(`COMPARA: ${k} não olha para os outros no fim (look ${l.toFixed(3)} < ${AR_LOOK})`); }
  // (RB)
  if (_robusto159 && _t >= _robusto159.desde - 1e-6) { for (const k of _robusto159.ks) { if (!visK(k)) continue; const po = _pose[k] || {};
      if (FAMILIA(po.e || '') !== 'alegre') res.caixas.push(`ROBUSTO: ${k} sem o sorriso ('${po.e}')`);
      if (!((po.ergue || 0) > 0)) res.caixas.push(`ROBUSTO: ${k} sem o rosto erguido (ergue ${(po.ergue || 0).toFixed(3)} ≤ 0)`); }
    for (const k of [..._robusto159.ks, ...(_robusto159.outros || [])]) if (visK(k) && Math.abs(cards[k].m.scale.x - 1) > RB_ESC) res.caixas.push(`ROBUSTO com EXAGERO: o cartão de ${k} com escala ${cards[k].m.scale.x.toFixed(4)} (> ${RB_ESC} de 1)`);
    for (const k of _robusto159.outros || []) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || '';
      if (FAMILIA(e) === 'alegre') res.caixas.push(`ROBUSTO: ${k} (o que fica pior) sorrindo ('${e}': some a comparação)`);
      if (RB_EXTREMO.test(e)) res.caixas.push(`ROBUSTO com EXAGERO: ${k} com rosto de sofrimento ('${e}')`); } }
  // (TU2)
  if (_tu150 && _t >= _tu150.desde && visK(_tu150.k) && visK(_tu150.alvo)) { const { k, alvo, sd } = _tu150, xa = SPx(cards[alvo].m.position)[0], xk = SPx(cards[k].m.position)[0];
    if (Math.sign(xa - xk) !== sd) res.caixas.push(`VOCÊ: a palma de ${k} vai para o lado OPOSTO de ${alvo} (medido nos cartões)`); }
  // (OB)
  if (_obj) { const c = caixaTela(_obj[1]); if (c && !c.atras && (c.x0 < -OB_BORDA || c.x1 > OB_BORDA || c.y0 < -OB_BORDA || c.y1 > OB_BORDA)) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} a menos de 5% da borda (x ${c.x0.toFixed(4)}…${c.x1.toFixed(4)}, y ${c.y0.toFixed(3)}…${c.y1.toFixed(3)}: regras 8/65)`); }
  // (TP) (a AUDIT roda 2× no mesmo t: o segundo repete os erros do primeiro)
  { const A = _tp159; if (A && Math.abs(_t - A.t) <= 0.001 && A.cena === _cena) { if (A.err) res.caixas.push(...A.err); }
    else { const B = tpFoto159(), err = [];
      if (A && A.cena !== _cena && _t - A.t > 0 && _t - A.t < 0.05) { const dAng = Math.abs(((B.cy - A.cy + 540) % 360) - 180);
        for (const k of Object.keys(B.ks)) { const a = A.ks[k], b = B.ks[k]; if (!a) continue; const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, a.alt, b.alt), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
          if (dAng < TP_ANG && dAlt < TP_ALT && dPos > TP_POS) err.push(`TELEPORTE de ${k} no corte ${A.cena} → ${B.cena} (mesmo ângulo Δ ${dAng.toFixed(1)}° < ${TP_ANG}°, mesmo tamanho Δ ${(dAlt * 100).toFixed(1)}% < 15%, muda ${(dPos * 100).toFixed(2)}% > 10% de lugar: regras 78/130/192)`); } }
      B.err = err; res.caixas.push(...err); _tp159 = B; } }
  // (TS)
  // [165] o plano do tesouro de 159 é o '05' DIANTE do tesouro (x = TX): o '05' de outra história em outro lugar não é o tesouro (a regra continua inteira no tesouro)
  if (_cena.startsWith('05 ') && Math.abs(cam.position.x - TX) < 40) for (const [k] of vis) if (k !== 'rei') res.caixas.push(`TESOURO: a figura de ${k} no tesouro (nenhum ídolo ou "deus" com rosto)`);
}
