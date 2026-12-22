// ═════════ [180] AUDIT própria do Jordão (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   FX  a COLUNA DE LUZ do céu aberto (17–20) passa pelas MESMAS medidas de 145/151: o eixo sobre Jesus (regra 80), ninguém mais no miolo, nada de branco neutro nem canal
//       estourado, nenhum pico na cabeça (auréola), a borda sem vinco, os quads com alfa zero na borda (copiada de p_audit151, sem mudar nenhum limite)
//   EL  ELENCO: em cada plano só os cartões da cena (ELENCO180_OK); um cartão conta quando o retângulo do desenho (u 75–525, v 150–925) toca o quadro (≥ 1 px dentro)
//   (a altura VISÍVEL de quem está na água — da linha da água ao topo da cabeça — vai em res.altVis, só como MEDIDA para o relatório: o _alt da base mede dos pés)
//   QA  QUEIXO NA ÁGUA (regras 18/136): de quem está na água, o ponto do desenho abaixo da barba (u 300, v 480, girado pelo lean) fica ACIMA da água (folga ≥ 0)
//   BT  BATISMO (regras 110/115/154): durante o mergulho (km > 0,05) a mão de João está no OMBRO de quem mergulha (_ombro) e quem mergulha inclina para LONGE de João
//       (o lean com o sinal oposto ao lado de João na tela, nunca 0)
//   MA  MACHADO PARADO: o machado nunca se mexe (o topo do cabo a ≤ MACHADO_MEXE m de onde foi posto) e a lâmina toca o chão (a ponta mais baixa a ≤ 0,08 m): sem golpe
//   PF  PELE DOS FARISEUS (nenhum \"mau\" marcado pela cor): a luminância da pele de fa1, fa2 e sa1 a ≤ PELE_FAIXA da média de João, Jesus e da galera
//   RV  SEM RAIVA: João, Jesus, os fariseus e o saduceu nunca com expressão da família raiva (João corta FIRME e calmo; eles se espantam)
//   PO  POMBA: (1) a borda de baixo do desenho da pomba fica ≥ POMBA_FOLGA da altura acima do topo da cabeça de Jesus (nada encosta: regras 116/132); (2) o centro dela
//       dentro da meia-largura do cartão de Jesus a partir do eixo da coluna (a mesma medida da regra 80); (3) no 18, de POMBA17_T[1] em diante, ela DESCEU ≥ 15% da altura
//   PQ  [v185 r3] POMBA FORA DO QUADRO: com a pomba desenhada (17 e 18), o retângulo INTEIRO do desenho dela (o plano 0,8 × 0,6 × escala: conservador) fica a ≥ POMBA_BORDA (5%) da
//       borda do quadro (topo, esquerda, direita, base) em TODO quadro: a descida é medida desde o 1º quadro, já com a pomba inteira na tela (a r2 media a descida a partir de uma
//       posição FORA do quadro e passava com ~5% de descida visível)
//   NB  [v185 r3 · regra 68] NUVEM180 CORTADA NA BORDA: a checagem N da base só percorre NUVENS; aqui as duas metades NUV180 passam pela MESMA medida (caixa projetada com os
//       cantos dentro E fora do quadro = ERRO) sempre que PARADAS (k ≤ 0,001, fechadas, ou k ≥ 0,999, abertas): fechadas ficam INTEIRAS dentro do quadro e abertas INTEIRAS fora.
//       Só no deslocamento (0 < k < 1, ~0,8 s de ease em \"abre\") elas atravessam a borda saindo de cena, como qualquer nuvem em movimento
//   NA  NUVENS ABREM: no 17, antes de \"abre\" as duas metades estão juntas (centros a ≤ NUV_FECHA em NDC) e depois de ABRE16_T[1] afastadas (≥ NUV_ABRE)
//   PE  PENEIRA: no 12, de PENEIRA11_T[0] + 0,3 até o fim do sacudir, ≥ 3 lascas de palha no quadro e a mais longe ≥ PALHA_LONGE da largura à DIREITA da peneira, ≥ 4 grãos
//       caindo abaixo dela; e as DUAS mãos de João no aro (a ≤ 2,5% da largura do círculo do aro na tela: regra 93)
//   AN  [v185 rev 1 · regras 13/28/139] AURÉOLA NO QUADRO, medida no quadro FINAL (com o céu, a água e a areia: a PICO NA CABEÇA acima mede só a luz que o feixe SOMA, sem o
//       fundo, e ficou cega à coroa de areia + coluna da rodada 1, quando o ponto mais claro da luz era a faixa dourada em volta da cabeça): com a coluna acesa por inteiro,
//       ANEL = o percentil 90 da luminância no anel em volta da cabeça de quem recebe (do contorno — o raio topo↔centro da cabeça × 1,05 — até + AN_ANEL da altura do
//       quadro; a metade de CIMA, o topo e os lados, onde a ferradura da rodada 1 se lia; fora dos cartões e da pomba) e COLUNA = o MESMO percentil 90 na faixa do eixo da
//       coluna (± AN_FAIXA px) de AN_COL[0] a AN_COL[1] da altura do quadro acima do topo da cabeça (fora dos cartões e da pomba). ANEL > COLUNA = ERRO (o ponto mais claro
//       da luz em volta da cabeça lê auréola/coroa; a rodada 1 dava ANEL 222–231 × COLUNA 172–183)
//   MD  [v185 rev 1 · regra 8] MÃOS DADAS NA ÁGUA: a H2 da base (mãos de duas pessoas a < 8% da largura na tela) só vale com a mão acima de 0,75 m do ZERO do mundo, e quem
//       está na água tem o pé do cartão a JY (−0,75 m): nos planos da água (05, 13, 15) ela ficava desligada. Aqui a MESMA medida da H2 (fora de abraço/toque/entrega; a mão
//       que segura um adereço entre as duas mãos fica de fora), com a altura da mão medida do PÉ DO CARTÃO de cada um (> MAOS_ALT180, os mesmos 0,75 m da H2), para todo
//       par em que ao menos um está na água
const AN_ANEL = 0.05, AN_COL = [0.03, 0.15], AN_FAIXA = 30, MAOS_DIST180 = 0.08, MAOS_ALT180 = 0.75;
// o ANEL em volta da cabeça de k e a COLUNA acima dela no quadro final (ver AN); null se a cabeça não está no quadro
function aureola180(k) { if (!cards[k] || !cards[k].m.visible) return null; const gl = R.getContext(), T = SPx(topoCartao(k)), C0 = SPx(poseCartao(k, 300, 300)), Q = SPx(poseCartao(k, 300, 470)), rh = Math.abs(C0[1] - T[1]), ax = _feixe ? SPx(_feixe.P)[0] : T[0];
  const x0 = Math.max(0, Math.floor(Math.min(C0[0] - rh - AN_ANEL * H, ax - AN_FAIXA))), x1 = Math.min(W - 1, Math.ceil(Math.max(C0[0] + rh + AN_ANEL * H, ax + AN_FAIXA))), y0 = Math.max(0, Math.floor(Math.min(T[1] - AN_COL[1] * H, C0[1] - rh - AN_ANEL * H))), y1 = Math.min(H - 1, Math.ceil(C0[1]));
  if (x1 <= x0 || y1 <= y0) return null; const w = x1 - x0 + 1, h = y1 - y0 + 1, A = new Uint8Array(4 * w * h), B = new Uint8Array(4 * w * h), ler = F => gl.readPixels(x0, H - 1 - y1, w, h, gl.RGBA, gl.UNSIGNED_BYTE, F);   // (o GL lê de baixo para cima)
  R.render(scene, cam); ler(A); const esc = [...Object.values(cards).map(c => c.m), POMBA180].filter(m => m.visible); esc.forEach(m => m.visible = false); R.render(scene, cam); ler(B); esc.forEach(m => m.visible = true); R.render(scene, cam);
  const at = (F, x, y) => 4 * ((y1 - y) * w + (x - x0)), an = [], co = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = at(A, x, y); if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 6) continue;   // (fora dos cartões e da pomba: o quadro igual com e sem eles)
    const L = 0.299 * A[i] + 0.587 * A[i + 1] + 0.114 * A[i + 2], d = Math.hypot(x - C0[0], y - C0[1]);
    if (y <= C0[1] && d > 1.05 * rh && d <= rh + AN_ANEL * H) an.push(L);   // (a metade de CIMA: o topo e os lados da cabeça, onde a coroa/auréola se lê)
    if (Math.abs(x - ax) <= AN_FAIXA && y >= T[1] - AN_COL[1] * H && y <= T[1] - AN_COL[0] * H) co.push(L); }
  if (!an.length || !co.length) return null; an.sort((p, q) => p - q); co.sort((p, q) => p - q);
  return { anel: an[Math.floor(0.9 * (an.length - 1))], col: co[Math.floor(0.9 * (co.length - 1))], col50: co[Math.floor(0.5 * (co.length - 1))], n: [an.length, co.length] }; }
const MACHADO_MEXE = 0.01, POMBA_FOLGA = 0.02, POMBA_DESCE = 0.15, POMBA_BORDA = 0.05, NUV_FECHA = 1.0, NUV_ABRE = 1.5, PALHA_LONGE = 0.10, ARO_MAO = 0.025;
const ELENCO180_OK = { '01': ['joao'], '02': ['joao', 'fiel', 'vizinha'], '03': ['joao'], '04': [...GALERA04], '05': ['joao', 'povo1'], '06': ['fa1', 'fa2', 'sa1'],
  '07a': ['joao'], '07b': ['fa1', 'fa2', 'sa1'], '08': ['joao'], '09': ['joao'], '10': ['joao'], '11': ['joao'], '12': ['jesus'], '13': ['jesus', 'joao'],
  '14': ['jesus', 'joao'], '15': ['jesus', 'joao'], '16': ['jesus', 'joao'], '17': ['jesus', 'joao'], '18': ['jesus', 'joao'], '19': [...GALERA19], '20': ['jesus', 'joao'] };
function caixaCartao180(k) { const xs = [], ys = []; for (const u of [75, 525]) for (const v of [150, 925]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); xs.push(q[0]); ys.push(q[1]); }
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; }
const naAgua180 = k => cards[k].m.position.y < -0.05;
// a altura VISÍVEL (fração do quadro) de k na água: da linha da água sob ele ao topo da cabeça
const altVis180 = k => { const P = cards[k].m.position, a = SPx(topoCartao(k))[1], b = SPx(V3(P.x, AGUA_Y, P.z))[1]; return (b - a) / H; };
const folgaQueixo180 = k => poseCartao(k, 300, 480).y - AGUA_Y;
// a pomba: a borda de baixo do DESENHO (o ventre em y 262 de 360 no canvas; o plano tem 0,6 de altura) e o centro, na tela
const pombaBaixo180 = () => { const U = V3(0, 1, 0).applyQuaternion(POMBA180.quaternion); return SPx(POMBA180.position.clone().addScaledVector(U, (180 - 262) / 360 * 0.6 * POMBA180.scale.y)); };
const nuvGap180 = () => { const a = proj(...NUV180[0].position.toArray())[0], b = proj(...NUV180[1].position.toArray())[0]; return b - a; };
const machadoTopo180 = () => MACHADO180.userData.cabo.localToWorld(V3(0, 0.45, 0));
const machadoBaixo180 = () => { const b = new THREE.Box3().setFromObject(MACHADO180.userData.lamina, true); return b.min.y; };
const lumPele180 = k => lumHex(ELENCO[k].pele);
const PELE_REF180 = ['joao', 'jesus', ...GALERA180];
function auditoria180(res, vis) {
  const em = n => _cena.startsWith(n), visK = k => cards[k] && cards[k].m.visible;
  // FX (de 151, sem mudança de limite)
  if (_feixe && !_anjos145 && visK(_feixe.k)) { const k = _feixe.k, J = cards[k];
    const ax = SPx(_feixe.P)[0], cx = SPx(J.m.position)[0], half = Math.abs(SPx(poseCartao(k, 430, 700))[0] - SPx(poseCartao(k, 300, 700))[0]);
    if (Math.abs(ax - cx) > half) res.caixas.push(`FEIXE fora de ${k}: o eixo a ${Math.abs(ax - cx).toFixed(2)} px do cartão (meia-largura ${half.toFixed(2)} px: regra 80)`);
    const meio = _feixe.ms.find(m => m.userData.feixe === 'largo'), hf = meio ? 0.5 * meio.scale.x * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / cam.position.distanceTo(meio.position) * 0.6 : 0;
    for (const [o] of vis) { if (o === k) continue; const ox = SPx(cards[o].m.position)[0], oh = Math.abs(SPx(poseCartao(o, 430, 700))[0] - SPx(poseCartao(o, 300, 700))[0]);
      if (Math.abs(ox - ax) - oh < hf) res.caixas.push(`FEIXE pega ${o}: o cartão a ${(Math.abs(ox - ax) - oh).toFixed(2)} px do eixo (< ${hf.toFixed(2)} px do miolo: regra 80)`); }
    if (!_semBrilho) { const b = feixeBranco145(); res.feixeBranco = b;
      if (b && b.nc > 0) res.caixas.push(`LUZ ESTOURADA em canal colorido: ${b.nc} px com dois canais ≥ ${ESTOURO_CANAL} onde a luz soma (regras 28/125)`);
      if (b && b.n > 0) res.caixas.push(`LUZ ESTOURADA em branco neutro: ${b.n} px com min ≥ ${BRANCO_MIN} e max − min < ${BRANCO_COR} onde a luz soma (regras 28/107)`); }
    if (_feixe.kd >= 0.999 && !_semBrilho) { const pc = feixePico145(); res.feixePico = pc;
      if (pc && pc.cab > pc.col) res.caixas.push(`PICO NA CABEÇA de ${k}: o feixe soma +${pc.cab.toFixed(1)} junto da cabeça > +${pc.col.toFixed(1)}, o máximo da coluna acima (lê auréola: regras 13/28/125)`);
      const r = feixeRampa145(); res.feixeRampa = r;
      if (r) { if (r.ini > FEIXE_RAMPA_INI) res.caixas.push(`FEIXE COM VINCO: a luz somada começa na borda com inclinação ${r.ini.toFixed(4)}/px (> ${FEIXE_RAMPA_INI}: regra 140)`);
        if (r.px < FEIXE_RAMPA_PX) res.caixas.push(`FEIXE COM VINCO: a borda sobe de 2% a 90% em só ${r.px} px (< ${FEIXE_RAMPA_PX}: regra 140)`);
        if (r.partida > FEIXE_RAMPA_SUAVE) res.caixas.push(`FEIXE COM VINCO: a borda parte em ${r.partida.toFixed(3)}× a inclinação média da subida (> ${FEIXE_RAMPA_SUAVE}: regra 140)`); } }
    for (const m of [..._feixe.ms, POCA_H]) { if (!m.visible) continue; const a = bordaAlfa145(m); if (a > 0) { res.caixas.push(`LUZ COM BORDA: a textura de um quad de luz tem alfa ${(a / 255).toFixed(4)} (${a}/255) na borda (> 0: regra 140)`); break; } } }
  // AN
  if (_feixe && _feixe.kd >= 0.999 && !_semBrilho && visK(_feixe.k)) { const a = aureola180(_feixe.k); if (a) { res.aureola180 = { anel: +a.anel.toFixed(2), col: +a.col.toFixed(2) };
    if (a.anel > a.col) res.caixas.push(`AURÉOLA NO QUADRO de ${_feixe.k}: o anel em volta da cabeça a lum ${a.anel.toFixed(2)} > a coluna acima a lum ${a.col.toFixed(2)} (+${(a.anel - a.col).toFixed(2)}: o ponto mais claro da luz em volta da cabeça lê auréola, regras 13/28/139)`); } }
  // MD
  if (!_toques.length && !_abraco && !_dar) { const ms = vis.map(([k]) => [k, (_maos[k] || []).filter((_, i) => !(_segura.filter(sg => sg.dono === k).length >= 2 && _segura.some(sg => sg.dono === k && sg.sd === (i ? 1 : -1))))]);
    for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++) { const ka = ms[i][0], kb = ms[j][0]; if (!naAgua180(ka) && !naAgua180(kb)) continue; const ya = cards[ka].m.position.y, yb = cards[kb].m.position.y;
      for (const A of ms[i][1]) for (const Bm of ms[j][1]) { const a = proj(A.x, A.y, A.z), b = proj(Bm.x, Bm.y, Bm.z); if (Math.abs(a[0]) > 1 || Math.abs(b[0]) > 1) continue; const d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2, h = Math.max(A.y - ya, Bm.y - yb);
        if (d < MAOS_DIST180 && h > MAOS_ALT180) res.caixas.push(`MÃOS DADAS NA ÁGUA: ${ka} e ${kb} a ${(d * 100).toFixed(4)}% da largura, a mão a ${h.toFixed(4)} m do pé do cartão (> ${MAOS_ALT180}: parecem de mãos dadas, regra 8)`); } } }
  // EL
  { const id = _cena.split(' ')[0], ok = ELENCO180_OK[id] || [];
    for (const [k] of vis) { if (ok.includes(k)) continue; const c = caixaCartao180(k);
      if (c.x1 > -1 + 2 / W && c.x0 < 1 - 2 / W && c.y1 > -1 + 2 / H && c.y0 < 1 - 2 / H) res.caixas.push(`ELENCO: o cartão de ${k} no quadro do ${id} (x ${c.x0.toFixed(4)}..${c.x1.toFixed(4)}): fora desta cena`); } }
  // AV
  for (const k of _foco) if (visK(k) && naAgua180(k)) { const a = altVis180(k); res.altVis = res.altVis || {}; res.altVis[k] = +a.toFixed(4);  }
  // QA
  for (const [k] of vis) if (naAgua180(k)) { const f = folgaQueixo180(k); if (f < 0) res.caixas.push(`QUEIXO NA ÁGUA: ${k} com o ponto abaixo da barba ${(-f).toFixed(4)} m dentro da água (cabeça flutuando: regras 18/136)`); }
  // BT
  if (_mergulho180 && _mergulho180.km > 0.05 && visK(_mergulho180.k)) { const k = _mergulho180.k;
    if (!(_ombro && _ombro.quem === 'joao' && _ombro.outro === k)) res.caixas.push(`BATISMO sem a mão de joão no ombro de ${k} (regras 110/154)`);
    if (visK('joao')) { const lado = Math.sign(SPx(cards.joao.m.position)[0] - SPx(cards[k].m.position)[0]), ln = (_pose[k] || {}).lean || 0;
      if (!(ln * lado < 0)) res.caixas.push(`BATISMO: ${k} inclina ${ln === 0 ? 'nada (lean 0)' : 'PARA joão'} (lean ${ln.toFixed(4)}: para longe de quem batiza, regra 115)`); } }
  // MA
  if (visivel(MACHADO180)) { const d = machadoTopo180().distanceTo(MACHADO180.userData.topo0), y = machadoBaixo180();
    if (d > MACHADO_MEXE) res.caixas.push(`MACHADO MEXE: o topo do cabo a ${d.toFixed(4)} m de onde foi posto (> ${MACHADO_MEXE}: sem golpe)`);
    if (y > 0.08) res.caixas.push(`MACHADO NO AR: a lâmina a ${y.toFixed(4)} m do chão (> 0,08: encostado na raiz)`); }
  // PF
  { const med = PELE_REF180.reduce((a, k) => a + lumPele180(k), 0) / PELE_REF180.length;
    for (const k of ['fa1', 'fa2', 'sa1']) { const d = lumPele180(k) - med; if (Math.abs(d) > PELE_FAIXA) res.caixas.push(`PELE de ${k} fora da faixa (${d.toFixed(2)}: > ${PELE_FAIXA})`); } }
  // RV
  for (const k of ['joao', 'jesus', 'fa1', 'fa2', 'sa1']) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || ''; if (FAMILIA(e) === 'raiva' || RAIVA.includes(e)) res.caixas.push(`RAIVA: ${k} com '${e}' (corta firme e calmo; eles se espantam)`); }
  // PO
  if (POMBA180.visible && visK('jesus')) { const b = pombaBaixo180(), tp = SPx(topoCartao('jesus')), g = (tp[1] - b[1]) / H;
    if (g < POMBA_FOLGA) res.caixas.push(`POMBA NA CABEÇA: a pomba a ${(g * 100).toFixed(3)}% da altura acima do topo da cabeça (< ${POMBA_FOLGA * 100}%)`);
    if (_feixe) { const ax = SPx(_feixe.P)[0], px = SPx(POMBA180.position)[0], half = Math.abs(SPx(poseCartao('jesus', 430, 700))[0] - SPx(poseCartao('jesus', 300, 700))[0]);
      if (Math.abs(px - ax) > half) res.caixas.push(`POMBA FORA DA LUZ: o centro a ${Math.abs(px - ax).toFixed(2)} px do eixo da coluna (> ${half.toFixed(2)} px)`); }
    if (em('17') && _t >= POMBA17_T[1] - 1e-6 && _pomba180 && _pomba180.y0 !== undefined) { const d = (SPx(POMBA180.position)[1] - _pomba180.y0) / H; if (d < POMBA_DESCE) res.caixas.push(`POMBA NÃO DESCE: só ${(d * 100).toFixed(3)}% da altura (< ${POMBA_DESCE * 100}%)`); } }
  // PQ
  if (POMBA180.visible) { const ys = [], xs = []; for (const sx of [-0.4, 0.4]) for (const sy of [-0.3, 0.3]) { const q = SPx(POMBA180.localToWorld(V3(sx, sy, 0))); xs.push(q[0]); ys.push(q[1]); }
    const t0 = Math.min(...ys) / H, l0 = Math.min(...xs) / W, r0 = 1 - Math.max(...xs) / W, b0 = 1 - Math.max(...ys) / H, m = Math.min(t0, l0, r0, b0);
    if (m < POMBA_BORDA) res.caixas.push(`POMBA FORA DO QUADRO: o desenho dela a ${(m * 100).toFixed(3)}% da borda (< ${POMBA_BORDA * 100}%; topo ${(t0 * 100).toFixed(2)}%)`); }
  // NB
  if (_abre180 && (_abre180.k <= 0.001 || _abre180.k >= 0.999)) { for (const G of NUV180) { if (!G.visible) continue; const b = new THREE.Box3().setFromObject(G); let den = 0, fo = 0;
      for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
      if (den && fo) { res.caixas.push('NUVEM180 cortada na borda do quadro'); break; } } }
  // NA
  if (em('16') && _abre180) { const g = nuvGap180();
    if (_t < ABRE16_T[0] - 1e-6 && g > NUV_FECHA) res.caixas.push(`NUVENS JÁ ABERTAS antes de \"abre\": centros a ${g.toFixed(4)} (> ${NUV_FECHA})`);
    if (_t >= ABRE16_T[1] - 1e-6 && g < NUV_ABRE) res.caixas.push(`NUVENS NÃO ABREM: centros a ${g.toFixed(4)} (< ${NUV_ABRE}) depois de \"abre\"`); }
  // PE
  if (em('11') && _peneira180 && _t >= PENEIRA11_T[0] + 0.3 && _t <= PENEIRA11_T[1] - 0.1) { const pl = (_palha180 && _palha180.palha) || [], gr = (_palha180 && _palha180.graos) || [], c = SPx(_peneira180.P);
    const dx = Math.max(-1, ...pl.map(m => (SPx(m.position)[0] - c[0]) / W));
    if (pl.length < 3 || dx < PALHA_LONGE) res.caixas.push(`PALHA NÃO VOA: ${pl.length} lascas, a mais longe a ${(dx * 100).toFixed(2)}% da largura à direita (< 3 ou < ${PALHA_LONGE * 100}%)`);
    if (gr.length < 4) res.caixas.push(`GRÃOS NÃO CAEM: ${gr.length} grãos abaixo da peneira (< 4)`); }
  if (_peneira180 && visK(_peneira180.k)) { const k = _peneira180.k, c = SPx(PENEIRA180.position), r = Math.abs(SPx(PENEIRA180.localToWorld(V3(0.23, 0, 0)))[0] - c[0]);
    for (const sd of [-1, 1]) { const h = SPx(maoW(k, sd)), d = Math.abs(Math.hypot(h[0] - c[0], h[1] - c[1]) - r) / W; if (d > ARO_MAO) res.caixas.push(`PENEIRA SOLTA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d * 100).toFixed(3)}% da largura do aro (> ${ARO_MAO * 100}%: regra 93)`); } }
}
