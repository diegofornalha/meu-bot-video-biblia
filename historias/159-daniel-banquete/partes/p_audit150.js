// ═════════ [150] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   PL o que zomba NÃO é marcado pela pele: o 'mau' fica a ≤ PELE_FAIXA (30) da média dos outros dois (a unidade da P6 de 148); com este elenco o bom é o mais escuro
//      (57,4) e o mau (106,4) está a +8,4 da média — "nunca o mais escuro" fica contido na faixa (para ser o mais escuro ele já sai dela por baixo), por isso não é outra regra
//   VC/OL o VERBO "vira a cara" / "olha pra jesus" na tela: no começo da ação as pupilas NÃO estão do lado do alvo (look·dir ≤ 0) e no fim estão (look·dir ≥ AR_LOOK, 0,3:
//      o "olhando para" de 148); no "vira a cara, indignado" o rosto do fim é da família 'duvida' (o perplexo: indignação SEM raiva, A5/R1)
//   TU o "você" com a palma (regra 58): quem fala tem a palma em concha estendida PARA O LADO DO ALVO na tela, o punho ≥ OI_FORA (30) além da linha do ombro (a medida de 139)
//   PZ o PARAÍSO só como luz: a coluna inteira (COL150: 12 peças), só peças alongadas do feixe (pool 'p': nada de disco, sol ou auréola — nenhuma outra peça de luz
//      acesa), contínua do chão (base ≤ LZ_BASE) até FORA do quadro (topo > 1), nenhuma luz no corpo de ninguém, os dois DENTRO da parte cheia da poça (≤ LZ_DENTRO) e
//      a poça somando ≥ POCA_CONTRASTE (40) no chão à frente de cada um (as medidas de 148)
//   AC "acolhido": no começo da ação o rosto é da família triste (a culpa) e no fim alegre, com a luz atrás dele acesa
//   MD "muda tudo": a luz atrás dele CRESCE no plano — a medida da luz (luzContraste128) no fim ≥ a do começo + MD_DEGRAU (8: o degrau que a L5 de 133 já chama de visível)
//   SF nenhum rosto de SOFRIMENTO nos três em todo o vídeo (choro, angústia, medo, grito, cansaço/abatimento): o pedido "sem sofrimento à vista"
//   ZB [rev 1] a ZOMBARIA se lê sem som: com _zomba150 ligado, quem zomba (desde o começo da zombaria, em TODO quadro: uma só vez já é ERRO) tem o rosto da família do
//      sorriso torto ('trama': sorrisoFalso, falaFalso) — nem a dúvida do perplexo, nem a raiva —; nunca a palma em concha ou aberta (o gesto de Jesus); e, depois do gesto
//      armado (firme): a cabeça inclinada para LONGE do alvo (cabeca·(−sd) > 0), o queixo erguido (ergue > 0), o DEDO do lado do alvo, com o punho ≥ OI_FORA (30) além do
//      ombro, para o lado do alvo na tela (a medida da TU / de 139)
const PL_KS = ['bom', 'jesus', 'mau'], MD_DEGRAU = 8, SF_E = /^(chora|falaChora|angustia|falaAngustia|medo|falaMedo|grita|tired|abatido)$/;
const _vc150 = {}, _md150 = {}, _ac150 = {};
const POS150 = () => _paraiso ? { bom: PBOM, jesus: PJES } : { bom: BOM, jesus: JES, mau: MAU };
function auditoria150(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (PL · "o ladrão que zomba não pode ser marcado por pele mais escura")
  { const L = Object.fromEntries(PL_KS.map(k => [k, lumHex(ELENCO[k].pele)])), med = (L.bom + L.jesus) / 2; res.pele150 = Object.fromEntries(Object.entries(L).map(([k, v]) => [k, +v.toFixed(2)]));
    if (Math.abs(L.mau - med) > PELE_FAIXA) res.caixas.push(`PELE de mau fora da faixa (${(L.mau - med).toFixed(2)}: > ${PELE_FAIXA})`); }
  // (VC/OL · o verbo na tela)
  for (const [nome, M] of [['VIRA A CARA', _vira150], ['OLHA', _olha150]]) { if (!M || !visK(M.k)) continue; const po = _pose[M.k] || {}, z = _vc150[_cena + nome] || (_vc150[_cena + nome] = { ini: null });
    if (_t <= M.a + 1e-6) z.ini = (po.look || 0) * M.dir;
    if (_t >= M.b) { const fim = (po.look || 0) * M.dir;
      if (z.ini !== null && z.ini > 0) res.caixas.push(`${nome}: ${M.k} já começa olhando para o lado do alvo (look·dir ${z.ini.toFixed(3)} > 0: a virada tem de acontecer no plano)`);
      if (fim < AR_LOOK) res.caixas.push(`${nome}: ${M.k} não vira para o alvo (look·dir ${fim.toFixed(3)} < ${AR_LOOK})`);
      if (M.rosto && FAMILIA(po.e || '') !== M.rosto) res.caixas.push(`${nome}: o rosto de ${M.k} não fica indignado ('${po.e}': família ${FAMILIA(po.e || '')}, precisa ${M.rosto})`); } }
  // (TU · "você" com a palma para o alvo)
  if (_tu150 && _t >= _tu150.desde && visK(_tu150.k)) { const { k, alvo, sd } = _tu150, po = _pose[k] || {}, P = POS150();
    const u = bracoPos(po.arms || SOLTO_O, sd).mao[0], fora = (u - OMBRO[sd]) * sd; res.tu150 = +fora.toFixed(2);
    if (!po.concha) res.caixas.push(`VOCÊ: ${k} sem a palma em concha para ${alvo}`);
    if (fora < OI_FORA) res.caixas.push(`VOCÊ: a palma de ${k} não sai para o lado (o punho ${fora.toFixed(2)} além do ombro < ${OI_FORA})`);
    if (P[k] && P[alvo]) { const xa = visK(alvo) ? SPx(cards[alvo].m.position)[0] : SPx(V3(P[alvo][0], 1, P[alvo][1]))[0], xk = SPx(cards[k].m.position)[0];
      if (Math.sign(xa - xk) !== sd) res.caixas.push(`VOCÊ: a palma de ${k} vai para o lado OPOSTO de ${alvo}`); } }
  // (PZ · o paraíso só como luz e jardim)
  if (_paraiso) { const luz = Object.values(POOLS).flat().filter(g => g.visible && g.material.opacity > 0.01);
    for (const g of luz) { const d = g.userData.dono || g.userData.luzDe || g.userData.ondaDe; if (d && !g.userData.paraiso) res.caixas.push(`PARAÍSO: luz no corpo de ${d} (só a coluna e a poça)`);
      if (!POOLS.p.includes(g)) res.caixas.push('PARAÍSO: uma peça de luz REDONDA acesa (disco, sol ou auréola: só as peças alongadas da coluna)'); }
    const col = luz.filter(g => g.userData.paraiso), N = COL150.faixas.length * COL150.n;
    if (col.length < N) res.caixas.push(`PARAÍSO: coluna incompleta (${col.length} de ${N} peças)`);
    if (col.length) { let base = 1e9, topo = -1e9; for (const g of col) { g.updateMatrixWorld(true); base = Math.min(base, g.localToWorld(V3(0, -0.5, 0)).y); const T = g.localToWorld(V3(0, 0.5, 0)); topo = Math.max(topo, proj(T.x, T.y, T.z)[1]); }
      res.colunaParaiso = [+base.toFixed(3), +topo.toFixed(3)];
      if (base > LZ_BASE) res.caixas.push(`PARAÍSO: a coluna não encosta no chão (base a ${base.toFixed(3)} m > ${LZ_BASE})`);
      if (topo <= 1) res.caixas.push(`PARAÍSO: a coluna nasce DENTRO do quadro (topo em ${topo.toFixed(3)} ≤ 1)`); }
    if (!POCA_H.visible || POCA_H.material.opacity < 0.05) res.caixas.push('PARAÍSO: a poça não está no chão');
    else for (const k of _paraiso.ks) { if (!visK(k)) continue; const e = pocaE(cards[k].m.position);
      if (e > LZ_DENTRO) { res.caixas.push(`PARAÍSO: ${k} fora da parte cheia da luz (${e.toFixed(3)} > ${LZ_DENTRO})`); continue; }
      if (!_semBrilho) { const v = pocaNaFrente(k); (res.poca150 = res.poca150 || {})[k] = v;
        if (v == null) res.caixas.push(`PARAÍSO: o chão à frente de ${k} fora do quadro (não se mede)`);
        else if (v < POCA_CONTRASTE) res.caixas.push(`PARAÍSO: a luz fraca à frente de ${k}: só +${v.toFixed(1)} (< ${POCA_CONTRASTE})`); } } }
  // (AC · "acolhido")
  if (_acolhe150 && visK(_acolhe150.k)) { const { k, a, b } = _acolhe150, po = _pose[k] || {}, z = _ac150[_cena] || (_ac150[_cena] = { ini: null });
    if (_t <= a + 1e-6) z.ini = FAMILIA(po.e || '');
    if (_t >= b) { if (z.ini !== null && z.ini !== 'triste') res.caixas.push(`ACOLHIDO: ${k} não começa com o rosto da culpa ('${z.ini}' no começo da ação)`);
      if (FAMILIA(po.e || '') !== 'alegre') res.caixas.push(`ACOLHIDO: o rosto de ${k} não se abre no fim ('${po.e}')`);
      if (!Object.values(POOLS).flat().some(g => g.visible && g.material.opacity > 0.01 && (g.userData.dono === k || g.userData.luzDe === k))) res.caixas.push(`ACOLHIDO: sem a luz atrás de ${k}`); } }
  // (MD · "muda tudo": a luz cresce)
  if (_muda150 && visK(_muda150.k) && !_semBrilho) { const { k, a, b } = _muda150, z = _md150[_cena] || (_md150[_cena] = { ini: null });
    if (_t <= a + 1e-6) z.ini = luzContraste128([k])[k];
    if (_t >= b && !z.fim) { z.fim = true; const v = luzContraste128([k])[k]; res.muda150 = [z.ini, v];
      if (z.ini == null || v == null) res.caixas.push(`MUDA: a luz atrás de ${k} não se mede (fora do quadro ou coberta)`);
      else if (v - z.ini < MD_DEGRAU) res.caixas.push(`MUDA: a luz atrás de ${k} cresce só ${(v - z.ini).toFixed(1)} (< ${MD_DEGRAU})`); } }
  // (ZB · [rev 1] a zombaria: o sorriso torto, a cabeça para trás, o dedo — nunca a palma de Jesus)
  if (_zomba150 && _t >= _zomba150.desde - 1e-6 && visK(_zomba150.k)) { const { k, alvo, sd, firme } = _zomba150, po = _pose[k] || {}, P = POS150();
    if (FAMILIA(po.e || '') !== 'trama') res.caixas.push(`ZOMBA: o rosto de ${k} fora da família do sorrisoFalso ('${po.e}': família ${FAMILIA(po.e || '')}, precisa trama)`);
    if (po.concha || po.palmas) res.caixas.push(`ZOMBA: ${k} com a palma ${po.concha ? 'em concha' : 'aberta'} (o gesto de Jesus: quem zomba aponta com o dedo)`);
    if (_t >= firme - 1e-6) { const cab = (po.cabeca || 0) * -sd, u = bracoPos(po.arms || SOLTO_O, sd).mao[0], fora = (u - OMBRO[sd]) * sd; res.zomba150 = [+cab.toFixed(2), +(po.ergue || 0).toFixed(3), +fora.toFixed(2)];
      if (!(cab > 0)) res.caixas.push(`ZOMBA: a cabeça de ${k} não vai para trás (cabeca·(−lado) ${cab.toFixed(2)} ≤ 0)`);
      if (!((po.ergue || 0) > 0)) res.caixas.push(`ZOMBA: o queixo de ${k} não está erguido (ergue ${(po.ergue || 0).toFixed(3)} ≤ 0)`);
      if (!(sd < 0 ? po.dedoE : po.dedo)) res.caixas.push(`ZOMBA: ${k} sem o DEDO apontando ${alvo}`);
      if (fora < OI_FORA) res.caixas.push(`ZOMBA: o dedo de ${k} não sai para o lado (o punho ${fora.toFixed(2)} além do ombro < ${OI_FORA})`);
      if (P[k] && P[alvo]) { const xa = visK(alvo) ? SPx(cards[alvo].m.position)[0] : SPx(V3(P[alvo][0], 1, P[alvo][1]))[0], xk = SPx(cards[k].m.position)[0];
        if (Math.sign(xa - xk) !== sd) res.caixas.push(`ZOMBA: o dedo de ${k} aponta para o lado OPOSTO de ${alvo}`); } } }
  // (SF · sem sofrimento à vista)
  for (const k of PL_KS) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || ''; if (SF_E.test(e)) res.caixas.push(`SOFRIMENTO no rosto de ${k} ('${e}': o pedido é sem sofrimento à vista)`); }
}
