// ═════════ [143] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) — nada da AUDIT herdada foi tirado nem afrouxado ═════════
//   E1b a 2ª CRIANÇA também com a escala 0,72 (a régua E1 de 138 só olhava 'crianca');
//   T1b TODA mão no ombro do quadro medida no ombro DESENHADO do outro (a T1 herdada mede só o último _ombro: com dois pares, o 1º passava sem conta) — ≤ 3% e o cotovelo
//       abaixo do ombro, a MESMA conta da T1;
//   A1 a comunidade de Filipos em ARCO, não em FILA DE FOTO: os pés de quem está no meio ficam na tela ≥ 3% da altura ACIMA da reta dos pés das duas pontas;
//   L2 a LEITURA: no plano da carta (_carta143), quem lê tem a carta (p.carta) e as mãos ABERTAS (≥ 100 px no desenho: a carta aberta, não o rolo fechado);
//   O1 nenhum rosto de PÁLPEBRA A MEIO ou de olhos fechados fora da piscada ('calmo', 'semi', 'tired', 'abatido', 'sereno', 'serenoSorri'…: lição "calmo lê presunçoso/sonolento");
//   H1 nenhuma CABEÇA TOMBADA (|cabeca| ≥ 3: lição "cabeça tombada de lado")
//   [revisão 1] T1c a mão no ombro com o ANTEBRAÇO a ≥ 25° da horizontal (a barra horizontal lia empurrar/apontar); B3 BRAÇO DOBRADO NO ALTO: o cotovelo acima de v 470 com a
//       mão a ≤ 0,8 do comprimento do braço (192 px) do ombro = ERRO (a regra pedida pelo revisor); W12b a ASA: a mão no peito ALTO (v 440–490, acima da janela da W12) com o
//       cotovelo para fora (≥ 45 px além da mão e ≥ 40 além do ombro) por mais de 6 quadros = ERRO (o "braço em T / suspensório" da leitura do 1º render); L3 a luz NÃO é
//       auréola: a borda do quadro do lado da luz é pelo menos tão clara quanto o ponto mais claro junto à cabeça (a luz ENTRA pela borda; o mais claro não é o contorno)
//   [revisão 2] M1 MÃO SOZINHA NA BARRIGA: uma mão DENTRO da linha do próprio ombro (cruzando para a frente do corpo), entre 2/3 do caminho do cinto ao queixo (v 490) e o
//       quadril (v 700, abaixo do cinto: a v 643 do fiel da rodada 2 escapava da W12, que para no cinto), com o COTOVELO PARA FORA (≥ 45 px além da mão), e a OUTRA mão
//       NÃO está também na frente do corpo na mesma altura (≤ 60 px: as mãos juntas ou a carta segura com as duas) = ERRO em QUALQUER quadro (sem tolerância de quadros)
const M1_V = [490, 700], M1_COT = 45, M1_PAR = 60,   // [revisão 2] a M1
  ARCO_MIN = 0.06,   // [revisão 1, ponto 2] a flecha que LÊ arco (3% lia fila no render)
  BARRA_MIN = 25, BRACO_ALTO_V = 470, BRACO_ALTO_K = 0.8, ASA_V = [440, 490], ASA_QUADROS = 6, CARTA_ABERTA = 100, OLHO_MEIO = ['calmo', 'semi', 'tired', 'abatido', 'fechado', 'reverente', 'happy', 'ri'], CABECA_MAX = 3;
function auditoria143(res, vis) {
  const vk = vis.map(([k]) => k);
  // (E1b) a 2ª criança, quando aparece, tem a escala 0,72 (±0,005): a mesma régua da E1
  if (cards.crianca2.m.visible) { const s = cards.crianca2.m.scale.x; if (Math.abs(s - CRIANCA_ESC) > CRIANCA_TOL) res.caixas.push(`CRIANÇA 2 com escala ${s.toFixed(4)} (≠ ${CRIANCA_ESC} ± ${CRIANCA_TOL}: muda de tamanho entre planos, regra 157)`); }
  // (T1b) cada mão no ombro (_ombros143), a mesma conta da T1: a mão DESENHADA a ≤ 3% da largura do ombro desenhado mais perto do outro; o cotovelo abaixo do ombro
  for (const o of _ombros143) { if (!cards[o.quem].m.visible || !_pose[o.quem]) continue; const b = bracoPos(_pose[o.quem].arms, o.sd), Hm = poseCartao(o.quem, ...b.mao), a = proj(Hm.x, Hm.y, Hm.z);
    const d = Math.min(...OMBRO_DES.map(([u, v]) => { const Q = poseCartao(o.outro, u, v), q = proj(Q.x, Q.y, Q.z); return Math.hypot(a[0] - q[0], (a[1] - q[1]) * H / W) / 2; }));
    if (d > 0.03) res.caixas.push(`MÃO NO OMBRO de ${o.quem} longe do ombro de ${o.outro} (${(d * 100).toFixed(1)}% da largura > 3%)`);
    if (b.cot[1] < b.sh[1]) res.caixas.push(`MÃO NO OMBRO de ${o.quem} com o cotovelo acima do ombro`); }
  // (A1) o ARCO: os pés (a base do cartão) de quem está no MEIO (na tela) ficam ≥ 3% da altura ACIMA da reta que liga os pés das duas pontas (a flecha do arco; em fila ela é ~0)
  //   [revisão 2] "na tela": só quem está INTEIRO no quadro (os mesmos cantos da GRUPO); quem ficou FORA do quadro num plano mais fechado não tem pé na tela (a projeção dele
  //   fora da tela dava flechas sem sentido); com menos de 3 na tela não há arco a medir. No plano com todos (19) nada muda
  const naTela = k => [80, 520].every(u => [150, 960].every(v => { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); return q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1; }));
  if (_filipos) { const pe = k => SPx(cards[k].m.position), ad = FIL_KS.filter(k => cards[k].m.visible && naTela(k)).map(k => [k, pe(k)]).sort((a, b) => a[1][0] - b[1][0]);
    if (ad.length >= 3) { const [A0, A1] = [ad[0][1], ad[ad.length - 1][1]], reta = x => A0[1] + (A1[1] - A0[1]) * (x - A0[0]) / (A1[0] - A0[0]);
      const dv = Math.min(...ad.slice(1, -1).map(([, q]) => (reta(q[0]) - q[1]) / H)); res.arco = +dv.toFixed(4);
      if (dv < ARCO_MIN) res.caixas.push(`FILA DE FOTO: o meio da comunidade só ${(dv * 100).toFixed(1)}% da altura acima da reta das pontas (< ${ARCO_MIN * 100}%: não lê em arco)`); } }
  // (L2) a leitura: quem lê tem a carta e as mãos abertas (a carta aberta)
  if (_carta143) { const po = _pose[_carta143];
    if (!po || !cards[_carta143].m.visible) res.caixas.push(`LEITURA: ${_carta143} fora do quadro`);
    else { const b = [-1, 1].map(sd => bracoPos(po.arms, sd).mao), d = Math.abs(b[1][0] - b[0][0]);
      if (!po.carta) res.caixas.push(`LEITURA: ${_carta143} sem a carta na mão`); else if (d < CARTA_ABERTA) res.caixas.push(`LEITURA: a CARTA de ${_carta143} fechada (as mãos a ${d.toFixed(0)} px < ${CARTA_ABERTA}: lê rolo, não leitura)`); } }
  // (T1c) a mão no ombro: o antebraço a ≥ 25° da horizontal
  for (const o of _ombros143) { if (!cards[o.quem].m.visible || !_pose[o.quem]) continue; const b = bracoPos(_pose[o.quem].arms, o.sd), g = Math.atan2(Math.abs(b.mao[1] - b.cot[1]), Math.abs(b.mao[0] - b.cot[0])) * 180 / Math.PI;
    if (g < BARRA_MIN) res.caixas.push(`MÃO NO OMBRO de ${o.quem} em BARRA: o antebraço a ${g.toFixed(1)}° da horizontal (< ${BARRA_MIN}°: lê empurrar/apontar)`); }
  // (B3) braço dobrado no alto e (W12b) a asa no peito alto
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.ora) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), dm = Math.hypot(b.mao[0] - b.sh[0], b.mao[1] - b.sh[1]);
      if (b.cot[1] < BRACO_ALTO_V && dm <= BRACO_ALTO_K * 240) res.caixas.push(`BRAÇO DOBRADO NO ALTO de ${k} (${sd < 0 ? 'esq' : 'dir'}): cotovelo em v ${b.cot[1].toFixed(1)} (< ${BRACO_ALTO_V}) e a mão a ${dm.toFixed(0)} px do ombro (≤ ${BRACO_ALTO_K * 240})`);
      const id = k + sd, A = _asa143[id], dentro = b.mao[1] > ASA_V[0] && b.mao[1] < ASA_V[1] && sd * (b.cot[0] - b.mao[0]) >= 45 && sd * (b.cot[0] - OMBRO[sd]) >= 40;
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0, err = n > ASA_QUADROS ? `ASA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} no peito alto (v ${b.mao[1].toFixed(0)}) com o cotovelo para fora por ${n} quadros (lê braço em T)` : null;
      _asa143[id] = { t: _t, cena: _cena, n, err }; if (err) res.caixas.push(err); } }
  // (M1) a mão SOZINHA na barriga com o cotovelo para fora (a outra mão não está junto dela, na frente do corpo e na mesma altura)
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.ora) continue;
    const B = { [-1]: bracoPos(po.arms, -1), [1]: bracoPos(po.arms, 1) }, dentroCorpo = sd => sd * (B[sd].mao[0] - B[sd].sh[0]) < 0;
    for (const sd of [-1, 1]) { const b = B[sd], o = B[-sd];
      if (!(b.mao[1] > M1_V[0] && b.mao[1] < M1_V[1] && dentroCorpo(sd) && sd * (b.cot[0] - b.mao[0]) >= M1_COT)) continue;
      if (dentroCorpo(-sd) && Math.abs(o.mao[1] - b.mao[1]) <= M1_PAR) continue;   // as duas mãos juntas na frente (como as de Lídia) ou a carta segura com as duas
      res.caixas.push(`MÃO SOZINHA NA BARRIGA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} na frente do corpo (u ${b.mao[0].toFixed(0)}, v ${b.mao[1].toFixed(0)}) com o cotovelo ${(sd * (b.cot[0] - b.mao[0])).toFixed(1)} px para fora (≥ ${M1_COT}) e a outra mão longe (lê mão parada no estômago)`); } }
  // (L3) a luz entra pela borda (não é auréola)
  if (_luzMente && !_semBrilho) for (const k of _luzMente.ks) { const m = luzAura143(k); if (m && m.borda < m.halo) res.caixas.push(`LUZ EM AURA de ${k}: a borda do quadro do lado da luz (lum ${m.borda.toFixed(1)}) mais escura que junto da cabeça (lum ${m.halo.toFixed(1)}): o mais claro é o contorno, não a borda`); }
  // (O1) pálpebra a meio / olhos fechados fora da piscada, em quem está no quadro
  for (const k of vk) { const po = _pose[k]; if (!po || !po.e || po.luz) continue; const o = OLHO_D(po.e); if (OLHO_MEIO.includes(o)) res.caixas.push(`OLHOS A MEIO/FECHADOS de ${k} ('${po.e}' → ${o}): lê presunçoso ou sonolento`); }
  // (H1) cabeça tombada
  for (const k of vk) { const po = _pose[k]; if (po && Math.abs(po.cabeca || 0) >= CABECA_MAX) res.caixas.push(`CABEÇA TOMBADA de ${k} (${(po.cabeca || 0).toFixed(1)} ≥ ${CABECA_MAX})`); }
}

let _asa143 = {};
// (L3) a luminância (12×12 px) na BORDA do quadro do lado da luz de k (o lado do centro das peças dela), na altura do rosto, e o ponto mais claro JUNTO à cabeça (1,5 raio dos
//   dois lados e 0,6 raio acima do topo, os que estão no quadro)
function luzAura143(k) { if (!cards[k].m.visible) return null; const luz = Object.values(POOLS).flat().filter(g => g.visible && (g.userData.luzDe === k || g.userData.dono === k)); if (!luz.length) return null;
  const lado = Math.sign(luz.reduce((s, g) => s + proj(g.position.x, g.position.y, g.position.z)[0], 0)) || -1;
  const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), r = Math.abs(qe[0] - qf[0]), T0 = topoCartao(k), qt = proj(T0.x, T0.y, T0.z);
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n); R.render(scene, cam);
  const lum = (x, y) => { gl.readPixels(Math.round(x) - n / 2, Math.round(y) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const px = q => [(q[0] + 1) / 2 * W, (q[1] + 1) / 2 * H], dentro = q => Math.abs(q[0]) < 0.97 && Math.abs(q[1]) < 0.97;
  const halo = [[qf[0] - 1.5 * r, qf[1]], [qf[0] + 1.5 * r, qf[1]], [qt[0], qt[1] + 0.6 * r * W / H]].filter(dentro).map(q => lum(...px(q)));
  if (!halo.length) return null; const yb = px(qf)[1], borda = lum(lado < 0 ? 8 : W - 8, Math.min(H - 8, Math.max(8, yb)));
  return { borda, halo: Math.max(...halo), lado }; }
