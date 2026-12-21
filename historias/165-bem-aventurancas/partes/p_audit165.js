// ═════════ [165] AUDIT própria (cada regra com um caso em testeQuebra165 que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   PR a PERSEGUIÇÃO sem contato: nas cenas da rejeição (_rej165) nenhuma mão de quem rejeita a menos de PR_MIN da largura do corpo/mãos de João (e vice-versa: escGap139)
//   PE a pele: quem rejeita/briga (REJ165) e o pobre (POBRE165) nunca mais escuros que os outros (média a mais de GR_X abaixo da média de PE_OUT)
//   BA o SINAL de cada bem-aventurança, a partir da palavra (_bemav165.desde): pobre = [r2] a TIGELA vazia nas mãos (antes: a palma aberta para cima); chora = o rosto do choro; manso = a mão deitada no
//      peito (_maoPeito dele); fome e sede de justiça = a balança DESEQUILIBRADA (≥ BA_BAL_MIN graus); herdar = a palma aponta LONGE (_apontaLonge dele); saciado = a balança
//      ACERTADA (≤ BA_BAL_EQ grau); consolado (CS) = quem chorava com o rosto da família 'alegre', a amiga NO QUADRO e ao alcance do braço (os rostos a ≤ CS_DIST m: ~0,6 m de
//      braço de cada uma; medido no mundo, não na tela, para não depender da câmera) (e antes da virada
//      ela ainda NÃO sorri)
//   PZ a PAZ: os dois começam olhando para LONGE um do outro (look·dir < 0 até _paz165.a) e terminam olhando um para o outro (look·dir ≥ PZ_LOOK a partir de _paz165.b),
//      e o pacificador fica ENTRE os dois na tela
//   DE Deus só como LUZ: nos planos da coluna (_deus165) nenhum cartão além dos citados com o centro na faixa |x| < DE_X da tela (nenhuma "figura" na luz)
//   FP PÉS NA CABEÇA (revisão r1, regras 117/186): para TODOS os cartões visíveis, os pés (a barra da túnica, u 205…395, v 1000) de quem está mais LONGE da câmera
//      nunca ficam a menos de FP_MIN da altura do quadro ACIMA do topo desenhado da cabeça (TOPO_V139, com o desce de quem senta/ajoelha) de quem está mais PERTO, quando a
//      barra e a cabeça (±0,27 m) se cruzam na horizontal da tela (pés abaixo do topo também contam: o de trás "sai" da cabeça do da frente)
//   AP APONTAR o morro (revisão r1, regra 173), medido no DESENHO: o alvo (_aponta165.alvo, um ponto do mundo) dentro do quadro (≥ AP_BORDA da borda); o ANTEBRAÇO
//      (cotovelo → mão, na tela) e a linha ombro → mão a ≤ AP_ANG da linha ombro → alvo (o gesto do "você", antebraço de lado à altura da cintura, não aponta o morro)
//   TG a TIGELA VAZIA do 09 (revisão r2): à vista (no quadro, ≥ 5% da borda), SEGURA pelas DUAS mãos do dono (_segura), com ≥ TG_ALT da altura do quadro (o mínimo do
//      objeto-chave, o mesmo da bolsa de 104), a BOCA virada para a câmera (cos ≥ TG_BOCA: o vazio à vista) e o fundo VAZIO (o disco de madeira, nada dentro);
//      [r3] o INTERIOR (parede e fundo) ≥ TG_ESC 40 de luminância abaixo do exterior, o fundo não mais claro que a parede, e a BORDA DE TRÁS inteira na frente do cartão do dono;
//      [r3 · conferência] o EXTERIOR ≥ TG_PELE 40 de luminância longe de todos os tons da pele desenhada de quem segura (regra 55)
//   OT BRAÇO EM "T" COM A MÃO NO OMBRO (revisão r2, regras 132/176): o cotovelo a menos de OT_DV px ABAIXO do ombro (na altura dele ou acima) com a mão a menos de
//      OT_D px do ombro (no desenho do cartão) = ERRO, para todos os cartões (a "concha" de asas do 09 da r1: cotovelo 45 px abaixo, a mão a 33 px do ombro)
//   SE Jesus SENTA (05) dentro do plano (ajoelhado ≤ 0,01 antes de _senta165.a e ≥ SE_AJ depois de _senta165.b) e continua sentado (≥ SE_AJ) em todo plano marcado
const PR_MIN = 0.08, BA_BAL_MIN = 15, BA_BAL_EQ = 1, CS_DIST = 1.2, PZ_LOOK = 0.3, DE_X = 1.2, SE_AJ = 0.99, FP_MIN = 0.05, AP_ANG = 30, AP_BORDA = 0.05, TG_ALT = 0.08, TG_BOCA = 0.3, TG_ESC = 40, TG_PELE = 40, OT_DV = 60, OT_D = 80;
const PE_OUT = ['jesus', 'pedro', 'joao', 'hananias', 'vizinha', 'vizinho', 'fiel', 'povo2', 'homem', 'moco', 's1', 'f2'];
CZ_KS.push('colega');   // [r1] os braços cruzados da desconfiança (regra 90) SÓ no colega do 21 (a CZ de 148 confere o rosto sem sorriso e de olhos abertos)
function auditoria165(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible, medL = ks => ks.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / ks.length, xT = k => SPx(cards[k].m.position)[0];
  // (PE)
  { const dR = medL(REJ165) - medL(PE_OUT), dP = medL([POBRE165]) - medL(PE_OUT); res.pele165 = [+dR.toFixed(2), +dP.toFixed(2)];
    if (dR < -GR_X) res.caixas.push(`PELE: quem rejeita/briga ${dR.toFixed(2)} abaixo dos outros (< −${GR_X})`);
    if (dP < -GR_X) res.caixas.push(`PELE: o pobre ${dP.toFixed(2)} abaixo dos outros (< −${GR_X})`); }
  // (PR)
  if (_rej165 && visK(_rej165.alvo)) for (const k of _rej165.ks) { if (!visK(k)) continue; const g = escGap139(k, _rej165.alvo).d;
    if (g < PR_MIN) res.caixas.push(`PERSEGUIÇÃO COM CONTATO: ${k} a ${(g * 100).toFixed(4)}% de ${_rej165.alvo} (< ${PR_MIN * 100}%: só gesto, ninguém encosta)`); }
  // (BA / CS)
  if (_bemav165 && visK(_bemav165.k)) { const { k, sinal, desde, outro } = _bemav165, P = _pose[k] || {}, ja = _t >= desde - 1e-6;
    if (sinal === 'consolo') { const fam = FAMILIA(P.e || '');
      if (!ja && _t < desde - 0.45 && fam === 'alegre') res.caixas.push(`CONSOLO: ${k} já sorri antes de ser consolada`);
      if (ja) { if (fam !== 'alegre') res.caixas.push(`CONSOLO: ${k} sem o rosto alegre depois do consolo ('${P.e}')`);
        if (!visK(outro)) res.caixas.push(`CONSOLO: ${outro} (quem consola) fora do quadro`);
        else { const d = rostoCartao(k).distanceTo(rostoCartao(outro)); res.cs165 = +d.toFixed(4);
          if (d > CS_DIST) res.caixas.push(`CONSOLO: ${outro} longe de ${k} (rostos a ${d.toFixed(4)} m > ${CS_DIST} m: fora do alcance do braço)`); } } }
    else if (ja) {
      const a = _bal165 ? Math.abs(_bal165.a) : null; if (a != null) res.bal165 = +a.toFixed(3);
      if (sinal === 'concha' && !P.concha) res.caixas.push(`BEM-AVENTURANÇA "pobre": ${k} sem a palma aberta para cima`);
      if (sinal === 'tigela' && !(visivel(TIG165) && _segura.some(sg => sg.nome === 'tigela de madeira' && sg.dono === k))) res.caixas.push(`BEM-AVENTURANÇA "pobre": ${k} sem a tigela vazia nas mãos`);
      if (sinal === 'chora' && P.e !== 'chora') res.caixas.push(`BEM-AVENTURANÇA "chora": ${k} sem o rosto do choro ('${P.e}')`);
      if (sinal === 'peito' && !(_maoPeito && _maoPeito.k === k)) res.caixas.push(`BEM-AVENTURANÇA "manso": ${k} sem a mão deitada no peito`);
      if (sinal === 'herda' && !(_apontaLonge && _apontaLonge.k === k)) res.caixas.push(`BEM-AVENTURANÇA "herdar": ${k} sem a palma apontando a terra ao longe`);
      if (sinal === 'balanca' && (a == null || a < BA_BAL_MIN)) res.caixas.push(`BEM-AVENTURANÇA "justiça": a balança quase equilibrada (${a == null ? '—' : a.toFixed(3)}° < ${BA_BAL_MIN}°)`);
      if (sinal === 'saciado' && (a == null || a > BA_BAL_EQ)) res.caixas.push(`BEM-AVENTURANÇA "saciado": a balança ainda torta (${a == null ? '—' : a.toFixed(3)}° > ${BA_BAL_EQ}°)`); } }
  // (PZ)
  if (_paz165) { const [p, q] = _paz165.ks; if (visK(p) && visK(q)) { const xp = xT(p), xq = xT(q), dp = Math.sign(xq - xp), lp = ((_pose[p] || {}).look || 0) * dp, lq = ((_pose[q] || {}).look || 0) * -dp;
      res.paz165 = [+lp.toFixed(3), +lq.toFixed(3)];
      if (_t <= _paz165.a + 1e-6) for (const [k, l] of [[p, lp], [q, lq]]) if (l >= 0) res.caixas.push(`PAZ: ${k} já começa olhando para o outro (look·dir ${l.toFixed(3)} ≥ 0)`);
      if (_t >= _paz165.b - 1e-6) for (const [k, l] of [[p, lp], [q, lq]]) if (l < PZ_LOOK) res.caixas.push(`PAZ: ${k} não vira para o outro (look·dir ${l.toFixed(3)} < ${PZ_LOOK})`);
      if (visK(_paz165.meio)) { const xm = xT(_paz165.meio); if ((xm - xp) * (xm - xq) >= 0) res.caixas.push(`PAZ: ${_paz165.meio} (quem faz a paz) fora do meio dos dois`); }
      else res.caixas.push(`PAZ: ${_paz165.meio} (quem faz a paz) fora do quadro`); } }
  // (DE)
  if (_deus165) for (const k of Object.keys(cards)) { if (!visK(k) || _deus165.ks.includes(k)) continue; const q = proj(cards[k].m.position.x, cards[k].m.position.y + 0.9, cards[k].m.position.z);
    if (q[2] < 1 && Math.abs(q[0]) < DE_X) res.caixas.push(`DEUS SÓ COMO LUZ: o cartão de ${k} no plano da coluna (centro em x ${q[0].toFixed(4)}, |x| < ${DE_X})`); }
  // (FP)
  { const vk = Object.keys(cards).filter(visK); let pior = null;
    for (const b of vk) for (const a of vk) { if (a === b) continue; const g = fpGap165(a, b); if (g == null) continue;
      if (!pior || g < pior.g) pior = { a, b, g };
      if (g < FP_MIN) res.caixas.push(`PÉS NA CABEÇA: os pés de ${b} a ${(g * 100).toFixed(4)}% da altura acima do topo da cabeça de ${a} (< ${FP_MIN * 100}%: parece em pé na cabeça, regras 117/186)`); }
    if (pior) res.fp165 = [pior.a, pior.b, +(pior.g * 100).toFixed(4)]; }
  // (AP)
  if (_aponta165 && visK(_aponta165.k)) { const a = apAng165(_aponta165); res.ap165 = a ? [+a.ant.toFixed(4), +a.mao.toFixed(4)] : null;
    if (!a) res.caixas.push(`APONTA O MORRO: o alvo de ${_aponta165.k} fora do quadro (< ${AP_BORDA * 100}% da borda)`);
    else { if (a.ant > AP_ANG) res.caixas.push(`APONTA O MORRO: o antebraço de ${_aponta165.k} a ${a.ant.toFixed(4)}° da linha ombro → morro (> ${AP_ANG}°: regra 173)`);
      if (a.mao > AP_ANG) res.caixas.push(`APONTA O MORRO: a mão de ${_aponta165.k} a ${a.mao.toFixed(4)}° da linha ombro → morro (> ${AP_ANG}°: regra 173)`); } }
  // (TG)
  if (_tigela165) { const k = _tigela165.k, n = _segura.filter(sg => sg.nome === 'tigela de madeira' && sg.dono === k).length, c = visivel(TIG165) ? caixaTela([TIG165]) : null;
    if (!c || c.atras) res.caixas.push(`TIGELA de ${k} fora do quadro ou escondida`);
    else { const alt = (c.y1 - c.y0) / 2, N = V3(0, 1, 0).applyQuaternion(TIG165.getWorldQuaternion(new THREE.Quaternion())), P = TIG165.getWorldPosition(V3(0, 0, 0)), cosB = N.dot(cam.position.clone().sub(P).normalize());
      res.tg165 = [+alt.toFixed(5), +cosB.toFixed(4)];
      if (c.x0 < -1 + 2 * AP_BORDA || c.x1 > 1 - 2 * AP_BORDA || c.y0 < -1 + 2 * AP_BORDA || c.y1 > 1 - 2 * AP_BORDA) res.caixas.push(`TIGELA de ${k} a menos de 5% da borda`);
      if (alt < TG_ALT) res.caixas.push(`TIGELA de ${k} pequena: ${(alt * 100).toFixed(4)}% da altura (< ${TG_ALT * 100}%)`);
      if (cosB < TG_BOCA) res.caixas.push(`TIGELA de ${k} com a boca escondida (cos ${cosB.toFixed(4)} < ${TG_BOCA}: o vazio não aparece)`);
      if (TIG165.userData.boca.material !== TIG165.userData.vazia || !TIG165.userData.boca.visible) res.caixas.push(`TIGELA de ${k} não está vazia`);
      // [r3] o INTERIOR (parede e fundo) ≥ TG_ESC de luminância ABAIXO do exterior (cores chapadas: a cor do material é a da tela) e o fundo NÃO mais claro que a parede
      //   (o degradê claro no meio da r2 lia como volume convexo: bola, pão, laranja)
      const ud = TIG165.userData, lE = lumCor165(ud.fora.material.color);
      for (const [nome, m] of [['a parede de dentro', ud.parede], ['o fundo', ud.fundo]]) { const dl = lE - lumCor165(m.material.color);
        if (dl < TG_ESC) res.caixas.push(`TIGELA de ${k} com o interior claro: ${nome} só ${dl.toFixed(4)} abaixo do exterior (< ${TG_ESC})`); }
      // [r3 · conferência] o EXTERIOR longe da PELE de quem segura: ≥ TG_PELE 40 de luminância (a regra 55: objeto-chave contra quem o segura) de TODOS os tons da
      //   pele desenhada (a cor do elenco e as duas pontas do degradê do rosto/mãos do drawRobed)
      { const dp = tgPele165(k); res.tg165.push(+dp.toFixed(4)); if (dp < TG_PELE) res.caixas.push(`TIGELA de ${k} da cor da PELE: o exterior só ${dp.toFixed(4)} de luminância longe da pele de quem segura (< ${TG_PELE}: regra 55)`); }
      { const df = lumCor165(ud.fundo.material.color) - lumCor165(ud.parede.material.color); if (df > 0) res.caixas.push(`TIGELA de ${k} com o CENTRO CLARO: o fundo ${df.toFixed(4)} acima da parede (> 0)`); }
      // [r3] a BORDA DE TRÁS à vista: o ponto da borda mais LONGE da câmera fica do lado da câmera do plano do cartão do dono (senão o cartão a corta: a "meia-esfera colada na barriga")
      { const dT = tgBordaTras165(k); res.tg165.push(+dT.toFixed(5));
        if (dT < 0) res.caixas.push(`TIGELA de ${k} com a BORDA DE TRÁS atrás do cartão (${(dT * 1000).toFixed(4)} mm < 0: o cartão corta a tigela)`); } }
    if (n !== 2) res.caixas.push(`TIGELA de ${k} sem as DUAS mãos (${n} de 2)`); }
  // (OT)
  for (const k of Object.keys(cards)) { if (!visK(k)) continue; const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), dv = b.cot[1] - b.sh[1], d = Math.hypot(b.mao[0] - b.sh[0], b.mao[1] - b.sh[1]);
      if (dv < OT_DV && d < OT_D) { res.caixas.push(`BRAÇO EM T com a mão no ombro: ${k} ${sd < 0 ? 'esquerdo' : 'direito'} (cotovelo ${dv.toFixed(4)} px abaixo do ombro < ${OT_DV}, mão a ${d.toFixed(1)} px do ombro < ${OT_D})`); break; } } }
  // (SE)
  if (_senta165 && visK(_senta165.k)) { const aj = (_pose[_senta165.k] || {}).aj || 0; res.senta165 = +aj.toFixed(4);
    if (_senta165.a != null && _t <= _senta165.a - 1e-6) { if (aj > 0.01) res.caixas.push(`SENTA: ${_senta165.k} já sentado antes do verbo (aj ${aj.toFixed(3)})`); }
    else if ((_senta165.b == null || _t >= _senta165.b - 1e-6) && aj < SE_AJ) res.caixas.push(`SENTA: ${_senta165.k} não está sentado (aj ${aj.toFixed(4)} < ${SE_AJ})`); }
}

// (FP) a folga (fração da altura do quadro) entre os pés de b (mais longe) e o topo da cabeça de a (mais perto), ou null se não se cruzam na horizontal / fora do quadro
function fpGap165(a, b) {
  const geo = k => { const m = cards[k].m, s0 = m.scale.x, po = _pose[k] || {}, y = yawDe(m), ax = Math.cos(y), az = -Math.sin(y), desce = 210 * (po.aj || 0) + (po.aj ? 0 : 150 * (po.sd || 0)) + (po.bob || 0) * 1000;
    const T = poseCartao(k, 300, (TOPO_V139[k] ?? 150) + desce), F = rostoCartao(k, 0, desce), qF = proj(F.x, F.y, F.z), A = poseCartao(k, 205, 1000), B = poseCartao(k, 395, 1000), qa = proj(A.x, A.y, A.z), qb = proj(B.x, B.y, B.z);
    const xl = proj(F.x - 0.27 * s0 * ax, F.y, F.z - 0.27 * s0 * az)[0], xr = proj(F.x + 0.27 * s0 * ax, F.y, F.z + 0.27 * s0 * az)[0];
    return { yt: proj(T.x, T.y, T.z)[1], hx0: Math.min(xl, xr), hx1: Math.max(xl, xr), cabOk: qF[2] < 1 && Math.abs(qF[0]) < 1.05 && Math.abs(qF[1]) < 1.05,
      py: (qa[1] + qb[1]) / 2, px0: Math.min(qa[0], qb[0]), px1: Math.max(qa[0], qb[0]), pesOk: qa[2] < 1 && qa[1] > -1 && qa[1] < 1, d: cam.position.distanceTo(m.position) }; };
  const A = geo(a), B = geo(b); if (!A.cabOk || !B.pesOk || A.d >= B.d - 0.05) return null;
  if (Math.min(B.px1, A.hx1) - Math.max(B.px0, A.hx0) <= 0) return null;
  return (B.py - A.yt) / 2;
}

// (AP) os ângulos (graus, na tela) do antebraço e da linha ombro → mão contra a linha ombro → alvo; null se o alvo sai do quadro
function apAng165({ k, sd, alvo }) {
  const b = bracoPos(_pose[k].arms, sd), P = (u, v) => SPx(poseCartao(k, u, v)), S = P(...b.sh), E = P(...b.cot), M = P(...b.mao), T = SPx(alvo);
  if (T[2] > 1 || T[0] < AP_BORDA * W || T[0] > (1 - AP_BORDA) * W || T[1] < AP_BORDA * H || T[1] > (1 - AP_BORDA) * H) return null;
  const ang = (a, b) => { const d = Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]); return Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) * 180 / Math.PI; }, st = [T[0] - S[0], T[1] - S[1]];
  return { ant: ang([M[0] - E[0], M[1] - E[1]], st), mao: ang([M[0] - S[0], M[1] - S[1]], st) };
}

// [r3] luminância (0–255) de uma THREE.Color em sRGB, sem arredondar (o caso no limite precisa de valor contínuo)
function mixHex165(a, b, t) { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), ch = s => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t).toString(16).padStart(2, '0'); return `#${ch(16)}${ch(8)}${ch(0)}`; }   // o mix() do toon2
function tgPele165(k) { const pl = ELENCO[k].pele, lE = lumCor165(TIG165.userData.fora.material.color);
  return Math.min(...[pl, mixHex165(pl, '#ffe8c0', 0.25), mixHex165(pl, '#c98a7a', 0.45)].map(h => Math.abs(lE - lumCor165(new THREE.Color(h))))); }
function lumCor165(c) { const o = { r: 0, g: 0, b: 0 }; c.getRGB(o, THREE.SRGBColorSpace); return 255 * (0.299 * o.r + 0.587 * o.g + 0.114 * o.b); }
// [r3] distância (m) do ponto da borda da tigela mais LONGE da câmera ao plano do cartão de k, positiva do lado da câmera
function tgBordaTras165(k) { TIG165.updateMatrixWorld(true); const cd = cards[k].m, C = cd.getWorldPosition(V3(0, 0, 0)), n = V3(0, 0, 1).applyQuaternion(cd.getWorldQuaternion(new THREE.Quaternion())).normalize();
  if (n.dot(cam.position.clone().sub(C)) < 0) n.negate();
  let pior = Infinity; for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, Q = TIG165.localToWorld(V3(TIG165_R * Math.cos(a), TIG165_Y, TIG165_R * Math.sin(a))); pior = Math.min(pior, Q.sub(C).dot(n)); }
  return pior; }
