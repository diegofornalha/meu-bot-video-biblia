// ═════════ [174] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO, que também precisa falhar: regra 140) ═════════
//   S196 [rev 1] SENTADO DE FRENTE LÊ EM PÉ (regra 196, sem exceção por nome): a A1 herdada acusa TODO cartão sentado (sd > 0,01) cujo quadro não cumpre o texto da
//      regra — sentado196(k): um ASSENTO à vista sob ele (o trono, só de quem está nele: _trono174.k), a câmera a ≥ S196_ELEV (35°, regras 1/57) ACIMA do ombro
//      DESENHADO (poseCartao(k, 300, 455), já com a descida do sentar) e a ≥ S196_GIRO (45°) da FRENTE do assento (de través, em TRÊS-QUARTOS: o assento e o colo vistos
//      de lado). Os números vêm do texto: 35° é a "câmera a ≥ 35–40° de cima" da regra 57 (e o "câmera alta em 3/4 (≥ 35°)" do MANUAL); 45° é o próprio TRÊS-QUARTOS
//      (o meio do caminho entre a frente, 0°, e o perfil, 90°) — o MESMO limite que esta AUDIT já usa para "perfil ou 3/4" na SP (SP_PERFIL, regra 186). [rev 1, construtor 3:
//      o 25° do construtor interrompido não estava em regra nenhuma e deixava passar a câmera a 26–30° do 09/24/26; com 45° todos os planos do Rei foram reenquadrados]
//   TR o REI SENTADO no TRONO (regras 2/92/196): o cartão NO lugar do assento (a ≤ TR_POS m de REI_P
//      e os pés no pedestal); o ASSENTO e os DOIS BRAÇOS do trono dentro do quadro (o trono que se vê é o que diz "sentado"); o assento coberto pelo cartão ≤ TR_COB (70%:
//      regra 92) — a almofada amostrada numa grade na tela, coberta = dentro do contorno do corpo desenhado e atrás dele; SENTAR dentro do plano (sd ≤ 0,01 antes de
//      _trono174.a e ≥ TR_SD depois de _trono174.b, regra 2) e SENTADO (≥ TR_SD) em todo outro plano do trono
//   SP o REBANHO se SEPARA na tela (06): antes de "ovelhas" ele está MISTURADO (algum bode à direita de alguma ovelha); depois do passo das ovelhas TODA ovelha à DIREITA do
//      Rei e depois do passo dos bodes TODO bode à ESQUERDA (o centro do bicho na tela, > 0 px do centro do Rei); na palavra ("ovelhas"/"bodes") cada bicho citado INTEIRO e a
//      ≥ SP_BORDA da borda (regras 6/182/156) e de PERFIL ou 3/4 (o eixo do corpo a ≥ SP_PERFIL graus da linha da câmera: regra 186)
//   CB nenhum lado marcado pela COR: a pele média dos da ESQUERDA não fica mais de GR_X (10) abaixo da dos da direita (a unidade da GR de 148), e a pelagem do BODE não fica
//      mais de GR_X abaixo da da OVELHA (só o CORPO — a pelagem que enche a tela —, no material do desenho; [rev 1] a média com a cara escondia o corpo mais escuro)
//   ND "não me deram" (20b/21): o pequenino continua SEM o objeto (a tigela vazia / a palma vazia: nada de pão, copo ou água nas mãos dele), quem passa NÃO se aproxima (a
//      distância na tela ao pequenino só cresce) e NÃO olha para ele (look·dir ≤ 0)
//   AF "se afastem" / "tormento" (19/29) SEM castigo: o grupo anda para LONGE do Rei na tela (o sinal de dir) > 0 m, com o rosto da família TRISTE (nenhum rosto de raiva,
//      medo, choque ou grito — a lista RAIVA de 099 e a SF de 150) e nenhuma luz, fogo ou coluna no plano (nenhuma peça de glow acesa)
//   VE "vinde" (08): os benditos andam PARA o Rei (o sinal de dir na tela) durante o passo e sorriem (família alegre) depois dele
const SP_PERFIL = 45, S196_ELEV = 35, S196_GIRO = SP_PERFIL;   // (SP_PERFIL = 45: 3/4)
// (S196) a elevação da câmera sobre o ombro desenhado de k e o giro dela em volta da frente do assento (graus, no chão)
function med196(k) { const S = poseCartao(k, 300, 455), C = cam.position, P = cards[k].m.position, elev = Math.atan2(C.y - S.y, Math.hypot(C.x - S.x, C.z - S.z)) * 180 / Math.PI,
    F = V3(0, 0, 1).applyQuaternion(TRONO174.getWorldQuaternion(new THREE.Quaternion())).setY(0).normalize(), D = V3(C.x - P.x, 0, C.z - P.z).normalize();
  return { elev, giro: Math.acos(clamp(F.dot(D), -1, 1)) * 180 / Math.PI }; }
// (S196) o motivo do ERRO de quem está sentado (null = o quadro cumpre a regra 196)
function sentado196(k) { if (!_trono174 || _trono174.k !== k || !visivel(TRONO174)) return 'sem assento à vista';
  const { elev, giro } = med196(k);
  if (elev < S196_ELEV) return `de FRENTE: a câmera só ${elev.toFixed(4)}° acima do ombro (< ${S196_ELEV}°)`;
  if (giro < S196_GIRO) return `de FRENTE: a câmera a ${giro.toFixed(4)}° da frente do assento (< ${S196_GIRO}°: de través, em 3/4)`;
  return null; }
const TR_POS = 0.02, TR_COB = 0.70, TR_SD = 0.99, SP_BORDA = 0.05;
const FAM_TRISTE174 = /^(sad|tristeBaixo|abatido|falaTriste)$/;
function auditoria174(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible, medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length;
  // (CB)
  { const dP = medL(ESQ174) - medL(DIR174), lb = a => lumCor165(a.corpo.children[0].material.color),
      dB = BODES174.map(lb).reduce((a, b) => a + b, 0) / BODES174.length - OVELHAS174.map(lb).reduce((a, b) => a + b, 0) / OVELHAS174.length;
    res.cb174 = [+dP.toFixed(4), +dB.toFixed(4)];
    if (dP < -GR_X) res.caixas.push(`PELE: os da esquerda ${dP.toFixed(4)} abaixo dos da direita (< −${GR_X}: nenhum lado marcado pela pele)`);
    if (dB < -GR_X) res.caixas.push(`PELAGEM: o bode ${dB.toFixed(4)} abaixo da ovelha (< −${GR_X}: nenhum lado marcado pela cor)`); }
  // (S196) a medida no res (a A1 acusa; aqui só o registro para a sonda)
  if (_trono174 && visK(_trono174.k) && (_pose[_trono174.k] || {}).sd > 0.01) { const q = med196(_trono174.k); res.s196 = [+q.elev.toFixed(4), +q.giro.toFixed(4)]; }
  // (TR)
  for (const k of Object.keys(cards)) { if (!visK(k)) continue; const po = _pose[k] || {}; if ((po.sd || 0) <= 0.01) continue;
    if (!_trono174 || _trono174.k !== k) continue;   // (sem trono: a A1 herdada já acusa)
    const P = cards[k].m.position, d = Math.hypot(P.x - REI_P[0], P.z - REI_P[1]); res.tr174 = [+d.toFixed(4)];
    if (d > TR_POS || Math.abs(P.y - THR_PED) > 0.01) res.caixas.push(`TRONO: ${k} sentado FORA do assento (a ${d.toFixed(4)} m do lugar > ${TR_POS} m, os pés em ${P.y.toFixed(3)} m)`);
    if (!visivel(TRONO174)) { res.caixas.push(`TRONO: ${k} sentado sem o trono no quadro`); continue; }
    if (po.sd > 0.5) { const dentro = o => { const c = caixaTela([o]); return c && !c.atras && c.x0 >= -1 && c.x1 <= 1 && c.y0 >= -1 && c.y1 <= 1; };
      for (const [nome, o] of [['o assento', THR_PARTES.assento], ['o braço esquerdo', THR_PARTES.bracos[0]], ['o braço direito', THR_PARTES.bracos[1]]]) if (!dentro(o)) res.caixas.push(`TRONO: ${nome} do trono fora do quadro (${k} sentado: regras 92/196)`);
      const cob = trCobre174(k); res.tr174.push(+cob.toFixed(4));
      if (cob > TR_COB) res.caixas.push(`TRONO: o assento ${(cob * 100).toFixed(4)}% coberto pelo cartão de ${k} (> ${TR_COB * 100}%: regra 92)`); } }
  if (_trono174 && visK(_trono174.k)) { const sd = (_pose[_trono174.k] || {}).sd || 0, { a, b } = _trono174;
    if (a != null && _t <= a - 1e-6) { if (sd > 0.01) res.caixas.push(`TRONO: ${_trono174.k} já sentado antes do verbo (sd ${sd.toFixed(4)})`); }
    else if ((b == null || _t >= b - 1e-6) && sd < TR_SD) res.caixas.push(`TRONO: ${_trono174.k} não está sentado (sd ${sd.toFixed(4)} < ${TR_SD})`); }
  // (SP)
  if (_rebanho174) { const { R, ov, bd, pal } = _rebanho174, xr = SPx(cards.jesus.m.position.clone().setY(0.6))[0], X = r => SPx(r.a.G.position.clone().setY(r.a.G.position.y + 0.35 * r.a.G.scale.x))[0];
    const O = R.filter(r => r.ov), B = R.filter(r => !r.ov);
    if (_t <= ov[0] + 1e-6 && !B.some(b => O.some(o => X(b) > X(o)))) res.caixas.push('REBANHO já começa separado (nenhum bode à direita de uma ovelha na tela: a separação tem de acontecer no plano)');
    if (_t >= ov[1] - 1e-6) for (const o of O) { const dx = X(o) - xr; if (dx <= 0) res.caixas.push(`REBANHO: uma ovelha à ESQUERDA do Rei depois de "ovelhas pra direita" (${dx.toFixed(4)} px ≤ 0)`); }
    if (_t >= bd[1] - 1e-6) for (const b of B) { const dx = xr - X(b); if (dx <= 0) res.caixas.push(`REBANHO: um bode à DIREITA do Rei depois de "bodes pra esquerda" (${dx.toFixed(4)} px ≤ 0)`); }
    for (const [lista, t0, nome] of [[O, pal.ov, 'ovelha'], [B, pal.bd, 'bode']]) if (Math.abs(_t - t0) < 0.2) for (const r of lista) {
      const c = caixaTela([r.a.G]); if (!c || c.atras) { res.caixas.push(`REBANHO: ${nome} fora do quadro na palavra`); continue; }
      const bo = Math.min(c.x0 + 1, 1 - c.x1, c.y0 + 1, 1 - c.y1) / 2; if (bo < SP_BORDA) res.caixas.push(`REBANHO: ${nome} a ${(bo * 100).toFixed(4)}% da borda na palavra (< ${SP_BORDA * 100}%: inteiro, regras 6/182)`);
      const fw = V3(1, 0, 0).applyQuaternion(r.a.G.getWorldQuaternion(new THREE.Quaternion())).setY(0).normalize(), vc = cam.position.clone().sub(r.a.G.position).setY(0).normalize(),
        ang = 90 - Math.abs(90 - Math.acos(clamp(fw.dot(vc), -1, 1)) * 180 / Math.PI);
      if (ang < SP_PERFIL) res.caixas.push(`REBANHO: ${nome} de FRENTE/COSTAS na palavra (o corpo a ${ang.toFixed(4)}° da linha da câmera < ${SP_PERFIL}°: regra 186)`); } }
  // (ND)
  if (_naoDeu174) { const { quem, pobre, obj, T } = _naoDeu174, z = auditoria174._nd || (auditoria174._nd = {});
    for (const sg of _segura) if (sg.dono === pobre && sg.nome !== 'tigela de madeira') res.caixas.push(`NÃO DERAM: ${pobre} com ${sg.nome} na mão (devia continuar sem)`);
    if (visK(quem) && visK(pobre)) { const xq = SPx(cards[quem].m.position)[0], xp = SPx(cards[pobre].m.position)[0], d = Math.abs(xq - xp), key = _cena;
      if (z[key] == null || _t <= T[0] + 1e-6) z[key] = d;
      if (d < z[key] - 1.5) res.caixas.push(`NÃO DERAM: ${quem} se APROXIMA de ${pobre} (${d.toFixed(1)} px < ${z[key].toFixed(1)} px: quem passa não para)`);
      z[key] = Math.max(z[key], d);
      const ld = ((_pose[quem] || {}).look || 0) * Math.sign(xp - xq); if (ld > 0) res.caixas.push(`NÃO DERAM: ${quem} olha para ${pobre} (look·dir ${ld.toFixed(4)} > 0)`); } }
  // (AF / VE)
  for (const [M, nome, triste] of [[_afasta174, 'AFASTAMENTO', true], [_vem174, 'VINDE', false]]) { if (!M) continue; const z = auditoria174['_' + nome] || (auditoria174['_' + nome] = {});
    for (const k of M.ks) { if (!visK(k)) continue; const P = cards[k].m.position, key = _cena + k;
      if (_t <= M.a + 1e-6 || z[key] == null) z[key] = P.clone();
      const D = P.clone().sub(z[key]), R = camR(), dx = D.dot(R) * M.dir;
      if (_t >= M.b - 1e-6 && dx <= 0) res.caixas.push(`${nome}: ${k} não anda para ${triste ? 'LONGE' : 'PERTO'} do Rei (${dx.toFixed(4)} m na direção dele ≤ 0)`);
      const e = (_pose[k] || {}).e || '';
      if (triste && _t >= M.a + 0.1 && !FAM_TRISTE174.test(e)) res.caixas.push(`${nome}: ${k} sem o rosto triste ('${e}')`);
      if (!triste && _t >= M.b && FAMILIA(e) !== 'alegre') res.caixas.push(`${nome}: ${k} sem o sorriso depois do passo ('${e}')`); }
    if (triste) for (const tp in POOLS) for (const m of POOLS[tp]) if (m.visible && m.material.opacity > 0.01) { res.caixas.push(`${nome}: luz/fogo aceso no plano do afastamento (peça '${tp}')`); break; } }
  // (AF) em TODO o vídeo nenhum rosto de RAIVA, MEDO, CHOQUE ou GRITO (o "tormento" e o "se afastem" sem castigo nem susto)
  for (const [k] of vis) { const e = (_pose[k] || {}).e || ''; if (RAIVA.includes(e) || /^(medo|falaMedo|grita|panico|choque|falaChoque)$/.test(e)) res.caixas.push(`CASTIGO/SUSTO: ${k} com o rosto '${e}' (nada de raiva, medo ou grito)`); }
}
// (TR) a fração da ALMOFADA do trono coberta pelo cartão de k na tela: a grade 9 × 5 no topo da almofada; coberto = o ponto cai dentro do CORPO desenhado (u 190–410, do
//   ombro sentado até a barra) e o cartão está mais perto da câmera que o ponto
function trCobre174(k) { const A = THR_PARTES.assento; A.updateMatrixWorld(true); if (!A.geometry.boundingBox) A.geometry.computeBoundingBox(); const bb = A.geometry.boundingBox;
  const po = _pose[k] || {}, desce = 150 * (po.sd || 0), Q = (u, v) => SPx(poseCartao(k, u, v - desce)), c0 = Q(190, 455), c1 = Q(410, 455), c2 = Q(410, 850), c3 = Q(190, 850);
  const x0 = Math.min(c0[0], c3[0]), x1 = Math.max(c1[0], c2[0]), y0 = Math.min(c0[1], c1[1]), y1 = Math.max(c2[1], c3[1]), dC = cam.position.distanceTo(cards[k].m.position);
  let n = 0, cob = 0;
  for (let i = 0; i <= 8; i++) for (let j = 0; j <= 4; j++) { const W = A.localToWorld(V3(lerp(bb.min.x, bb.max.x, i / 8), bb.max.y, lerp(bb.min.z, bb.max.z, j / 4))), s = SPx(W); n++;
    if (s[0] >= x0 && s[0] <= x1 && s[1] >= y0 && s[1] <= y1 && cam.position.distanceTo(W) > dC - 0.02) cob++; }
  return cob / n; }
