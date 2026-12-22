// ═════════ [160] AUDIT própria (cada regra com um caso em testeQuebra160 que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   FP os FARISEUS e o HERODIANO nunca marcados pela pele: cada um a ≥ −PELE_FAIXA (30) da média dos outros (Jesus, o homem, o povo) e a média do grupo deles a ≥ −GR_X (10)
//      da média dos outros (as unidades da P6/GR de 148, na luminância linear do motor, lumHex) — a regra é de UM lado: "mais escuro" é o que marca
//   VE o "você"/"vem" com a palma (regra 58): quem fala tem a palma em CONCHA do lado do alvo, o punho ≥ OI_FORA (30) além da linha do ombro (a medida de 139/150) e o alvo do
//      MESMO lado na tela — o lado decidido pela direção LATERAL da câmera (o vetor à direita dela), nunca projetando um ponto que pode estar atrás da câmera (regra 187)
//   MS a MÃO SECA se lê: até a cura (o começo de "a mão tá restaurada") a mão esquerda do homem está FECHADA e encolhida (maoSeca = 1, sem concha nem palma); depois da
//      cura ela nunca volta (maoSeca > 0 só por baixo da concha inteira, conchaKe ≥ 0,999, e só no plano da cura)
//   ES "estende" na tela: no fim do gesto o punho esquerdo está ≥ ES_FORA (200) para fora da linha do ombro (o braço quase esticado: o alcance é 240) e no começo ele está
//      caído (≤ ES_INI, 60, para fora do ombro): o gesto acontece NO plano
//   LM a LUZ de Deus TOCA a mão e vem de fora do quadro (regras 28/50/61, aviso de 21/12): enquanto a luz está parada (do fim da descida ao começo do apagar), a ponta de baixo
//      da coluna fica a ≤ LM_PX (3% da largura) da mão na tela, a coluna tem ≥ 3 peças ALONGADAS (altura ≥ 3 × largura) e o topo dela fica FORA do quadro, por cima (y > 1);
//      e a mão só começa a abrir DEPOIS que a luz chegou (kd ≥ 0,999 em todo quadro com conchaKe > 0)
//   AB a mão se ABRE inteira: no fim de "restaurada" a concha esquerda está completa (conchaKe ≥ 0,999) e o rosto dele é da família 'alegre'
//   SA "saem" na tela (regra 38): no fim do plano da saída cada fariseu andou ≥ 1/3 da largura NA TELA (a câmera parada) desde o lugar de onde saiu (a medida do
//      PARTIDA do audit.mjs, aqui dentro da AUDIT para ter o caso de teste)
//   DU "como a outra": depois do gesto final as DUAS mãos abertas em concha completa, em ESPELHO (|(uE − 300) + (uD − 300)| ≤ DU_SIM, 30) e na MESMA altura (|vE − vD| ≤ DU_ALT, 20)
const CITA_INS160 = [[5.50, 6.42], [46.73, 46.94]];   // [r3] as palavras da MÃO dele (antes na CITA dos cartões), agora nos inserts
const FP_KS = ['far1', 'far2', 'her1'], FP_OUT = ['jesus', 'seco', 'povo1', 'povo2'], ES_FORA = 200, ES_INI = 60, LM_PX = 0.03, DU_SIM = 30, DU_ALT = 20, LM_ALFA_V = 0.2656;   // [r2] LM_ALFA_V: no brilhoCv (gradiente radial de 4 a 64 px) o alfa vale 0,5 a 0,2656 da altura do quad abaixo do centro (a 0,25 a luz some na parede clara: medido no render)
// [r2 · regra 188] a ponta VISÍVEL da coluna: o ponto de alfa 0,5 da peça mais baixa à vista (medida no desenho, não no alvo declarado)
const pontaLuz160 = ms => { const v = ms.filter(m => m.visible && m.material.opacity > 0.02); if (!v.length) return null; const pts = v.map(m => { m.updateMatrixWorld(true); return m.localToWorld(V3(0, -LM_ALFA_V, 0)); }); return pts.reduce((a, b) => (b.y < a.y ? b : a)); };
function auditoria160(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (FP · "fariseus não marcados como maus por pele mais escura")
  { const L = k => lumHex(ELENCO[k].pele), med = FP_OUT.map(L).reduce((a, b) => a + b, 0) / FP_OUT.length, medG = FP_KS.map(L).reduce((a, b) => a + b, 0) / FP_KS.length;
    res.pele160 = Object.fromEntries([...FP_KS, ...FP_OUT].map(k => [k, +L(k).toFixed(2)]));
    for (const k of FP_KS) { const d = L(k) - med; if (d < -PELE_FAIXA) res.caixas.push(`PELE de ${k} mais escura que a faixa (${d.toFixed(2)} < −${PELE_FAIXA})`); }
    if (medG - med < -GR_X) res.caixas.push(`PELE: o grupo dos fariseus e do herodiano mais escuro que os outros (${(medG - med).toFixed(2)} < −${GR_X})`); }
  // (VE · a palma do "você"/"vem" para o alvo)
  if (_ver160 && _t >= _ver160.desde && visK(_ver160.k)) { const { k, alvo, sd, P } = _ver160, po = _pose[k] || {};
    const u = bracoPos(po.arms || SOLTO_O, sd).mao[0], fora = (u - OMBRO[sd]) * sd; res.ver160 = +fora.toFixed(2);
    if (!(po.concha === true || po.concha === (sd < 0 ? 'e' : 'd'))) res.caixas.push(`VOCÊ: ${k} sem a palma em concha para ${alvo}`);
    if (fora < OI_FORA) res.caixas.push(`VOCÊ: a palma de ${k} não sai para o lado (o punho ${fora.toFixed(2)} além do ombro < ${OI_FORA})`);
    const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), A = visK(alvo) ? cards[alvo].m.position : V3(P[0], 0, P[1]), lado = Math.sign(A.clone().sub(cards[k].m.position).dot(Rt));
    if (lado !== sd) res.caixas.push(`VOCÊ: a palma de ${k} vai para o lado OPOSTO de ${alvo}`); }
  // (MS · a mão seca fechada até a cura, e nunca de volta depois dela)
  if (visK('seco')) { const po = _pose.seco || {}, abertaE = po.concha === true || po.concha === 'e' || po.palmas === true || po.palmas === 'e';
    if (_t < QABRE18[0] && ((po.maoSeca || 0) < 1 || abertaE)) res.caixas.push(`MÃO SECA de seco não está fechada antes da cura (maoSeca ${(po.maoSeca || 0).toFixed(3)}${abertaE ? ', aberta' : ''})`);
    if (_t >= QABRE18[1] && (po.maoSeca || 0) > 0 && !(abertaE && (po.conchaKe ?? 1) >= 0.999 && _cena.startsWith('18'))) res.caixas.push(`MÃO SECA de seco volta depois da cura (maoSeca ${(po.maoSeca || 0).toFixed(3)})`); }
  // (ES · "estende": o braço chega quase esticado, e começa caído)
  if (_mao160 && _mao160.estende && visK(_mao160.k)) { const po = _pose[_mao160.k] || {}, fora = OMBRO[-1] - bracoPos(po.arms || SOLTO_O, -1).mao[0]; res.estende160 = +fora.toFixed(2);
    if (_t <= _mao160.estende[0] && fora > ES_INI) res.caixas.push(`ESTENDE: ${_mao160.k} já começa com a mão estendida (${fora.toFixed(2)} > ${ES_INI})`);
    if (_t >= _mao160.estende[1] && _t < _mao160.ate && fora < ES_FORA) res.caixas.push(`ESTENDE: a mão de ${_mao160.k} não chega estendida (o punho ${fora.toFixed(2)} além do ombro < ${ES_FORA})`); }
  // (LM · a luz toca a mão, vem de fora do quadro, e chega ANTES de a mão abrir)
  if (_mao160 && _mao160.luz && visK(_mao160.k)) { const k = _mao160.k, po = _pose[k] || {}, L = _luz160, [a, b] = _mao160.luz;
    if ((po.concha === true || po.concha === 'e') && (po.conchaKe ?? 1) > 0 && _t < _mao160.abre[1] && (!L || L.kd < 0.999)) res.caixas.push(`LUZ: a mão de ${k} abre antes da luz chegar (kd ${L ? L.kd.toFixed(3) : 'sem luz'} < 0.999)`);
    if (_t >= a && _t <= b) { const ms = L ? L.ms.filter(m => m.visible && m.material.opacity > 0.02) : [];
      if (ms.length < 3 || ms.some(m => m.scale.y < 3 * m.scale.x)) res.caixas.push(`LUZ: a coluna sobre a mão de ${k} incompleta ou redonda (${ms.length} peças)`);
      else { const H = maoW(k, -1), qh = SPx(H), qp = SPx(pontaLuz160(ms)), d = Math.hypot(qh[0] - qp[0], qh[1] - qp[1]) / W; res.luzMao160 = +d.toFixed(4);
        if (d > LM_PX) res.caixas.push(`LUZ: a ponta da coluna longe da mão de ${k} (${(d * 100).toFixed(2)}% da largura > ${LM_PX * 100}%)`);
        const topo = Math.max(...ms.map(m => { m.updateMatrixWorld(true); const P = m.localToWorld(V3(0, 0.5, 0)); return proj(P.x, P.y, P.z)[1]; })); res.luzTopo160 = +topo.toFixed(3);
        if (topo <= 1) res.caixas.push(`LUZ: a coluna nasce DENTRO do quadro (o topo em ${topo.toFixed(3)} ≤ 1)`); } } }
  // (AB · a mão se abre inteira e o rosto se alegra)
  if (_mao160 && _mao160.abre && visK(_mao160.k) && _t >= _mao160.abre[1] + 0.1) { const po = _pose[_mao160.k] || {};
    if (!(po.concha === true || po.concha === 'e') || (po.conchaKe ?? 0) < 0.999) res.caixas.push(`ABRE: a mão de ${_mao160.k} não se abre inteira (conchaKe ${(po.conchaKe ?? 0).toFixed(3)} < 0.999)`);
    if (FAMILIA(po.e || '') !== 'alegre') res.caixas.push(`ABRE: o rosto de ${_mao160.k} não se alegra ('${po.e}')`); }
  // (SA · a saída na tela)
  if (_sai160 && _t >= _sai160.fim - 0.05) for (const k of _sai160.ks) { if (!visK(k)) continue; const P0 = _sai160.de[k], P = cards[k].m.position, d = Math.abs(proj(P.x, 1, P.z)[0] - proj(P0[0], 1, P0[1])[0]) / 2;
    res.sai160 = Object.assign(res.sai160 || {}, { [k]: +d.toFixed(4) }); if (d < 1 / 3) res.caixas.push(`SAEM: ${k} anda só ${(d * 100).toFixed(2)}% da largura na tela (< 33.33%)`); }
  // (DU · as duas mãos sãs, em espelho e na mesma altura)
  if (_mao160 && _mao160.duas && visK(_mao160.k) && _t >= _mao160.duas) { const po = _pose[_mao160.k] || {}, [uE, vE] = bracoPos(po.arms, -1).mao, [uD, vD] = bracoPos(po.arms, 1).mao;
    if (po.concha !== true || (po.conchaK ?? 0) < 0.999 || (po.conchaKe ?? 0) < 0.999) res.caixas.push(`DUAS MÃOS: ${_mao160.k} sem as duas conchas inteiras`);
    const sim = Math.abs((uE - 300) + (uD - 300)), alt = Math.abs(vE - vD); res.duas160 = [+sim.toFixed(2), +alt.toFixed(2)];
    if (sim > DU_SIM) res.caixas.push(`DUAS MÃOS: as mãos de ${_mao160.k} fora do espelho (${sim.toFixed(2)} > ${DU_SIM})`);
    if (alt > DU_ALT) res.caixas.push(`DUAS MÃOS: as mãos de ${_mao160.k} em alturas diferentes (${alt.toFixed(2)} > ${DU_ALT})`); }
  // [r3] (IN/IS/LZ/AB/DU no INSERT das mãos, 02b e 18b: medido no PRÓPRIO desenho, as caixas de _ins160 — regra 188)
  //   IN cada mão com ≥ INS_MAO (15%) da altura e a ≥ INS_BORDA (5%) de cada borda (regras 8/27/29 e 156/174); IS antes da cura a da esquerda está SECA (curl e cor ≥ 0,999) e
  //   com ≤ INS_SECA_MAX (0,85) da altura da sã; LZ com a luz parada a ponta fica a ≤ LM_PX (3% da largura) do centro da palma e o topo FORA do quadro (y < 0), e a mão só abre
  //   depois que a luz chegou; AB no fim de "restaurada" a mão está aberta inteira; DU em "como a outra" as duas abertas, em espelho (DU_SIM_PX), na mesma altura (DU_ALT_PX) e do
  //   mesmo tamanho (DU_TAM)
  if (_insert && _ins160) { const I = _ins160, hh = b => (b.y1 - b.y0) / H, tag = k => (k === 'e' ? 'esquerda (a seca)' : 'direita (a sã)'); res.ins160 = {};
    for (const k of ['e', 'd']) { const b = I.maos[k]; if (!b) continue; const h = hh(b), m = Math.min(b.x0 / W, (W - b.x1) / W, b.y0 / H, (H - b.y1) / H); res.ins160[k] = [+h.toFixed(4), +m.toFixed(4)];
      if (h < INS_MAO) res.caixas.push(`INSERT: a mão ${tag(k)} com ${(h * 100).toFixed(3)}% da altura (< ${INS_MAO * 100}%)`);
      if (m < INS_BORDA) res.caixas.push(`INSERT: a mão ${tag(k)} a ${(m * 100).toFixed(3)}% da borda (< ${INS_BORDA * 100}%)`); }
    if (I.seca === 'e' && _t < QABRE18[0]) { const E = I.maos.e, D = I.maos.d, r = hh(E) / hh(D); res.ins160.razao = +r.toFixed(4);
      if (E.curl < 0.999 || E.seca < 0.999) res.caixas.push(`MÃO SECA no insert: a mão não está seca (curl ${E.curl.toFixed(3)}, cor ${E.seca.toFixed(3)} < 0.999)`);
      if (r > INS_SECA_MAX) res.caixas.push(`MÃO SECA no insert: a seca com ${r.toFixed(4)} da altura da sã (> ${INS_SECA_MAX})`); }
    if (_cena.startsWith('18')) { const E = I.maos.e, abre = 1 - E.curl, L = I.luz;
      if (L && L.kd >= 0.999) { const d = Math.hypot(L.ponta[0] - E.C[0], L.ponta[1] - E.C[1]) / W; res.ins160.luz = +d.toFixed(4);
        if (d > LM_PX) res.caixas.push(`LUZ no insert: a ponta da coluna longe da mão (${(d * 100).toFixed(2)}% da largura > ${LM_PX * 100}%)`);
        if (L.topo >= 0) res.caixas.push(`LUZ no insert: a coluna nasce DENTRO do quadro (o topo em ${L.topo} ≥ 0)`); }
      if (abre > 0.001 && _t < QAPAGA18[0] && (!L || L.kd < 0.999)) res.caixas.push(`LUZ no insert: a mão abre antes da luz chegar (kd ${L ? L.kd.toFixed(3) : 'sem luz'} < 0.999)`);
      if (_t >= QABRE18[1] + 0.1 && abre < 0.999) res.caixas.push(`ABRE no insert: a mão não se abre inteira (${abre.toFixed(4)} < 0.999)`);
      if (I.duas) { const D = I.maos.d, cx = b => (b.x0 + b.x1) / 2, cy = b => (b.y0 + b.y1) / 2, sim = Math.abs((cx(E) - W / 2) + (cx(D) - W / 2)), alt = Math.abs(cy(E) - cy(D)), tam = Math.abs(hh(E) / hh(D) - 1);
        res.ins160.duas = [+sim.toFixed(2), +alt.toFixed(2), +tam.toFixed(4)];
        if (E.curl > 0.001 || D.curl > 0.001) res.caixas.push(`DUAS MÃOS no insert: as duas não estão abertas (curl ${E.curl.toFixed(3)} / ${D.curl.toFixed(3)})`);
        if (sim > DU_SIM_PX) res.caixas.push(`DUAS MÃOS no insert: fora do espelho (${sim.toFixed(2)} px > ${DU_SIM_PX})`);
        if (alt > DU_ALT_PX) res.caixas.push(`DUAS MÃOS no insert: alturas diferentes (${alt.toFixed(2)} px > ${DU_ALT_PX})`);
        if (tam > DU_TAM) res.caixas.push(`DUAS MÃOS no insert: tamanhos diferentes (${tam.toFixed(4)} > ${DU_TAM})`); } } }
  // [r3] (TR · regras 10/38/113: \"e o homem vai, fica ali exposto\" no 07) a câmera FIXA e o homem ATRAVESSA de lado: no fim do plano o centro dele andou ≥ 1/3 da
  //   largura NA TELA desde o começo do trajeto (_trav07.de); e quem já estava na sala (Jesus e os fariseus: _trav07.ks) está NO QUADRO, inteiro, o plano todo
  if (_trav07 && visK(_trav07.k)) { const P = cards[_trav07.k].m.position, P0 = _trav07.de, d = P0 ? Math.abs(proj(P.x, 1, P.z)[0] - proj(P0[0], 1, P0[1])[0]) / 2 : 0;   // [4ª retomada] (07b: de = null, sem travessia — só quem tem de estar inteiro)
    if (P0 && _t >= _trav07.fim) { res.trav07 = +d.toFixed(4); if (d < 1 / 3) res.caixas.push(`TRAVESSIA: ${_trav07.k} atravessa só ${(d * 100).toFixed(2)}% da largura na tela (< 33.33%)`); }
    for (const k of _trav07.ks) { let fora = !visK(k); if (!fora) for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora = true; }
      if (fora) res.caixas.push(`TRAVESSIA: ${k} não está inteiro na sala do 07 (a sala vazia apaga o \"no meio\", regra 113)`); } }
  // [r3] (PO/PF · regra 38: \"os fariseus saem\" no 21) PO a PORTA à vista o plano todo: o montante do fundo (o que fica no quadro), do chão ao alto, inteiro dentro do quadro;
  //   PF cada fariseu anda DE PERFIL: desde que começa a andar (_sai21.anda) a cabeça desenhada é a de perfil (pf ≠ 0) — nunca de frente deslizando
  if (_sai21) { const [x, z] = _sai21.porta, ps = [0, SG_PH].map(y => proj(x, y, z)), m = Math.min(...ps.map(q => Math.min(1 - Math.abs(q[0]), 1 - Math.abs(q[1])))); res.porta21 = +m.toFixed(4);
    if (ps.some(q => q[2] >= 1) || m < 0) res.caixas.push(`PORTA: o montante da porta fora do quadro (${m.toFixed(4)} < 0)`);
    for (const k of _sai21.ks) if (visK(k) && _t >= _sai21.anda[k] && !(_sai21.pf || {})[k]) res.caixas.push(`SAEM de frente: ${k} anda sem o perfil (a cabeça de frente)`); }
  // [r3] (CI · regra 6 nos INSERTS) \"(com uma) mão ressequida\" e \"a mão\" (as palavras que citam a MÃO dele) caem nos inserts 2D: ali o citado é a mão, e ela tem de estar no
  //   desenho do insert, dele (_ins160.dono), as DUAS mãos inteiras no quadro com ≥ INS_MAO da altura (a CITA dos cartões não vale para o insert sem cartão — a de 147/119)
  for (const [a, b] of CITA_INS160) if (_t >= a && _t < b) { const I = _ins160, ok = _insert && I && I.dono === 'seco' && ['e', 'd'].every(k => I.maos[k] && (I.maos[k].y1 - I.maos[k].y0) / H >= INS_MAO && I.maos[k].x0 >= 0 && I.maos[k].x1 <= W);
    if (!ok) res.caixas.push(`CITADO seco: a mão dele não está no insert em ${a}–${b}`); }
  if (_insert && !_ins160) res.caixas.push('INSERT sem o desenho medido (_ins160)');
  // [r3] (AL · no 19 o rosto do homem curado se alegra — depois da sobrancelha neutra, regra 72)
  if (_alegra160 && _t >= _alegra160.desde && visK(_alegra160.k)) { const e = (_pose[_alegra160.k] || {}).e || ''; if (FAMILIA(e) !== 'alegre') res.caixas.push(`ALEGRA: o rosto de ${_alegra160.k} não se alegra ('${e}')`); }
}
