// ═════════ [167] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO que não pode acusar: regra 140; lista em partes/testes.sh) ═════════
//   OB [159] o OBJETO DO VERBO (_obj) inteiro no quadro: a caixa dele a ≥ 5% das bordas (|x|, |y| ≤ OB_BORDA = 0,9 em NDC)
//   TP [159] TELEPORTE no corte: o mesmo nomeado (no _foco dos dois lados) com a câmera no MESMO ângulo (Δ < 15°) e do MESMO tamanho (Δ < 15%) que muda de lugar
//      na tela mais de 10% = ERRO (regras 78/130/192)
//   V1 o LUGAR VAZIO ("gente morrendo" = AUSÊNCIA): com o banco do avô à vista, ninguém sentado, deitado ou em pé sobre ele: nenhum cartão visível com o centro
//      a menos de V1_X (0,80 m = meio banco 0,50 + meio corpo 0,30) do centro do banco em x E a menos de V1_Z (0,40 m) em z; e o MANTO dobrado à vista (≥ 50% dos pontos)
//   D1 a LUZ QUE DESCE ("o Senhor desce do céu"): o MIOLO claro desce dentro da coluna larga (que já encosta no chão): (a) no 1º quadro do plano o PÉ do miolo está FORA do quadro, acima da borda de cima (ela vem de fora: nunca nasce
//      no meio do céu, onde viraria disco/sol); (b) a partir de D1_FIM (o fim de "desce", 36,80 s) o pé encosta no chão (≤ D1_CHAO = 0,02 m) e a poça está acesa (regra 103)
//   O1 as ONDAS de luz no CHÃO ("voz/trombeta"): cada anel aceso fica no chão (y ≤ 0,06 m) e o contorno projetado dele nunca passa a menos de O1_D (3% da largura) da
//      cabeça desenhada de ninguém (anel em volta da cabeça = auréola, regras 13/116)
//   A1 ACORDAR ("os mortos em Cristo ressuscitam", revisão r1): o AVÔ deitado na padiola (o desenho de 135); antes de "ressuscitam" (_acorda167.a) ele DORME (olhos
//      fechados) e NENHUMA luz está acesa; durante a palavra (.a … .b) os olhos estão ABERTOS; do fim do sentar (.fim) em diante o topo da cabeça desenhada subiu
//      ≥ A1_SOBE (15% da altura da tela) em relação à cabeça deitada (regras 63/178)
//   N1 a NUVEM QUE ERGUE ("arrebatados nas nuvens"): (a) do fim da subida (_nuvem167.fim) em diante o topo da cabeça de cada um subiu ≥ N1_SOBE (15% da altura da tela)
//      em relação a onde estaria no chão, medido na projeção; (b) com a nuvem acesa, os PÉS de cada um ficam DENTRO dela (o ponto do pé, v 975, a ≤ 0,30 m do centro da
//      esfera mais próxima, na altura da nuvem: ninguém em pé no ar); (c) a nuvem inteira no quadro (caixa a ≥ 5% das bordas) OU inteira FORA dele (regra 68: nuvem cortada = ERRO)
//   P1 "NÃO PASSA NA FRENTE": em todo quadro do plano, a caixa projetada do corpo de quem vem (_passa167.k) nunca entra na de quem tem a vez (_passa167.alvo): a borda direita
//      dele fica à esquerda da borda esquerda do outro; e no fim da caminhada ele andou ≥ 1/3 da largura da tela (regra 10, câmera parada)
//   C1 [revisão r1, bloqueante 1] TROCA DE PESSOA NO CORTE: no 1º quadro de um plano, a cabeça desenhada de um nomeado (_foco) NÃO pode cair no lugar da tela onde,
//      no último quadro do plano anterior, estava a cabeça de OUTRO nomeado: entre o contorno da cabeça nova e o da cabeça velha (de pessoas diferentes) tem de haver
//      um vão de ≥ C1_VAO (1% da largura, o mesmo das cabeças desenhadas: regras 188/193); senão, sem som, lê como "um virou o outro"
//      Vale quando o corte CONTINUA a cena: pelo menos um nomeado está nos dois planos e a cabeça dele muda < C1_TAM (35%) de tamanho (max/min − 1); com o
//      enquadramento claramente outro (todos os que continuam mudam ≥ 35%: "mude o ângulo de forma clara") ou sem ninguém em comum (outra cena), o corte é um corte comum
//   R6C [revisão r2] a cabeça DESENHADA de quem está no CATRE (o avô do 16 não é cartão e ficava fora da R6) entra na R6: a elipse da cabecaTela levada pelo camaPx
//      (gira com o tronco ao sentar); vão ≥ R6C_VAO (1% da largura) até a cabeça de qualquer cartão visível, em todo quadro
//   R6M [revisão r3] o que mais as regras de cabeça checam, com a cabeça do CATRE: a regra 185 (V9: mão a < 3% do contorno da cabeça de OUTRA pessoa = ERRO) nos dois
//      sentidos: a MÃO de qualquer cartão visível a ≥ R6M_D (3% da largura) da elipse da cabeça do avô no catre; e a MÃO do avô desenhada no catre (bracoPos da pose dele,
//      levada pelo camaPx) a ≥ 3% da elipse da cabeça (cabecaTela) de qualquer cartão visível. Os pontos da mão são os da V9 (punho, palma ou concha).
//      (o rosto coberto da regra 189 / Q5 já cai na R6C: o rosto fica dentro da elipse da cabeça, e a R6C exige vão ≥ 1% entre as elipses)
//   B1 [revisão r1, bloqueante 4] BARRA NO TOQUE (regra 197): a mão que está no OMBRO de outro (_toques; a mão a ≤ 90 px do alto do ombro dele, no desenho dele) tem o
//      COTOVELO DOBRADO abaixo do ombro: o cotovelo ≥ B1_COT (40 px do cartão) mais baixo que o ombro de quem toca; braço quase reto na altura do ombro = "barra" = empurrar
const OB_BORDA = 0.9, TP_ANG = 15, TP_ALT = 0.15, TP_POS = 0.10;
const C1_VAO = 0.01, R6C_VAO = 0.01, R6M_D = 0.03, C1_TAM = 0.35, B1_COT = 40, V1_X = 0.80, V1_Z = 0.40, D1_FIM = 36.80, D1_CHAO = 0.02, O1_D = 0.03, A1_SOBE = 0.15, N1_SOBE = 0.15, N1_PE = 0.30;
let _tp167 = null, _c1167 = null, _acorda167 = null, _passa167 = null, _desceIni167 = {};
const tpFoto167 = () => { const d = cam.getWorldDirection(V3(0, 0, 0)), ks = {};
  for (const k of _foco) { if (!cards[k] || !cards[k].m.visible) continue; const P = cards[k].m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z);
    ks[k] = { alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1] }; }
  return { t: _t, cena: _cena, cy: Math.atan2(d.x, d.z) * 180 / Math.PI, ks }; };
// a caixa projetada (NDC) do corpo de k: o contorno do tronco (u 170–430, v 130–980) e as duas mãos
function corpoNDC(k) { const pts = [[170, 150], [430, 150], [170, 980], [430, 980]].map(([u, v]) => poseCartao(k, u, v));
  if (_pose[k] && _pose[k].arms) for (const sd of [-1, 1]) pts.push(poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao));
  const q = pts.map(P => proj(P.x, P.y, P.z)); return { x0: Math.min(...q.map(p => p[0])), x1: Math.max(...q.map(p => p[0])), y0: Math.min(...q.map(p => p[1])), y1: Math.max(...q.map(p => p[1])) }; }
const OLHO_FECHADO = /^(sereno|sleep|serenoSorri|reverente)$/;
// [167 · revisão r2] a cabeça DESENHADA de quem está no catre (o avô do 16: não é cartão, fica fora da R6): a mesma elipse da cabecaTela (o contorno com orelhas
//   e barba), levada pelo camaPx (gira com o tronco ao sentar) e projetada na tela; ex/ey = os eixos da elipse na tela (giram com th)
const CAMA_K167 = 'velho';
function cabecaCatre167() { if (!_cama || _cama.vazio || !CAMA2D.m.visible) return null; const D = ELENCO[CAMA_K167], th = _cama.th, ki = _cama.ki || 0;
  const top = D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.barba ? 452 : 420, ax = D.estilo === 'longo' ? 184 : 178, cv = (top + bot) / 2, ay = (bot - top) / 2;
  const T = (u, v) => { const [x, y] = camaPx(u, v, th, ki), P = ptAdereco(CAMA2D, x, y), q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
  const c = T(300, cv), X = T(300 + ax, cv), Y = T(300, cv - ay), lx = Math.hypot(X[0] - c[0], X[1] - c[1]), ly = Math.hypot(Y[0] - c[0], Y[1] - c[1]);
  return { px: [c[0], c[1]], q: [0, 0, c[2]], ax: lx, ay: ly, ex: [(X[0] - c[0]) / lx, (X[1] - c[1]) / lx], ey: [(Y[0] - c[0]) / ly, (Y[1] - c[1]) / ly] }; }
// o vão (px) entre a elipse do catre e a cabeça do cartão k (cabecaTela: eixos da tela); null se não há catre ou k não está visível
function vaoCatre167(k) { const A = cabecaCatre167(), B = cards[k] && cards[k].m.visible ? cabecaTela(k) : null; if (!A || !B || A.q[2] >= 1 || B.q[2] >= 1) return null;
  const dx = B.px[0] - A.px[0], dy = B.px[1] - A.px[1], d = Math.hypot(dx, dy); if (d < 1e-6) return -W; const n = [dx / d, dy / d];
  const rr = (E, ex, ey) => { const a = n[0] * ex[0] + n[1] * ex[1], b = n[0] * ey[0] + n[1] * ey[1]; return 1 / Math.sqrt((a * a) / (E.ax * E.ax) + (b * b) / (E.ay * E.ay)); };
  return d - rr(A, A.ex, A.ey) - rr(B, [1, 0], [0, 1]); }
// [167 · revisão r3 · R6M] a distância (px, radial) de um ponto da tela até o contorno de uma elipse de cabeça (negativa = dentro)
function ateCabeca167(E, ex, ey, x, y) { const dx = x - E.px[0], dy = y - E.px[1], d = Math.hypot(dx, dy); if (d < 1e-6) return -Math.max(E.ax, E.ay);
  const n = [dx / d, dy / d], a = n[0] * ex[0] + n[1] * ex[1], b = n[0] * ey[0] + n[1] * ey[1]; return d - 1 / Math.sqrt((a * a) / (E.ax * E.ax) + (b * b) / (E.ay * E.ay)); }
// os pontos da mão desenhada (os mesmos da V9: palma erguida, concha ou punho), em coordenadas do desenho do cartão
function ptsMao167(po, sd) { const lado = sd < 0 ? 'e' : 'd', pal = po.palmas === true || po.palmas === lado, con = po.concha === true || po.concha === lado;
  return pal ? [[0, 0], [-19, 0], [19, 0], [0, -64 * (po.palmasK ?? 1)], [-19, -32], [19, -32]] : con ? [[0, 0], [-48, -12], [48, -12], [0, 30], [0, -24], [-24, 14], [24, 14]] : [[0, 0], [-23, 0], [23, 0], [0, -23], [0, 23]]; }
const SPx167 = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
// a menor distância (px) das MÃOS do cartão k até a cabeça do avô no catre; null se não há catre, k não está visível ou não tem braços
function maoCatre167(k) { const A = cabecaCatre167(), po = _pose[k]; if (!A || A.q[2] >= 1 || !cards[k] || !cards[k].m.visible || !po || !po.arms || po.luz) return null; let m = null;
  for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; for (const [du, dv] of ptsMao167(po, sd)) { const s = SPx167(poseCartao(k, u + du, v + dv)); if (s[2] >= 1) continue; const d = ateCabeca167(A, A.ex, A.ey, s[0], s[1]); if (m === null || d < m) m = d; } }
  return m; }
// a menor distância (px) das MÃOS do avô DESENHADAS no catre até a cabeça do cartão k; null se não há catre ou k não está visível
function maoAvoCatre167(k) { if (!_cama || _cama.vazio || !CAMA2D.m.visible || !cards[k] || !cards[k].m.visible) return null; const B = cabecaTela(k); if (!B || B.q[2] >= 1) return null; const p = _cama.p; let m = null;
  for (const sd of [-1, 1]) { const [u, v] = bracoPos(p, sd).mao; for (const [du, dv] of ptsMao167(p, sd)) { const [x, y] = camaPx(u + du, v + dv, _cama.th, _cama.ki || 0), s = SPx167(ptAdereco(CAMA2D, x, y)); if (s[2] >= 1) continue;
    const d = ateCabeca167(B, [1, 0], [0, 1], s[0], s[1]); if (m === null || d < m) m = d; } }
  return m; }
function auditoria167(res, vis) {
  const vk = vis.map(([k]) => k), SP = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
  // (OB)
  if (_obj) { const c = caixaTela(_obj[1]); if (c && !c.atras && (c.x0 < -OB_BORDA || c.x1 > OB_BORDA || c.y0 < -OB_BORDA || c.y1 > OB_BORDA)) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} a menos de 5% da borda (x ${c.x0.toFixed(4)}…${c.x1.toFixed(4)}, y ${c.y0.toFixed(4)}…${c.y1.toFixed(4)}: regras 8/65/68)`); }
  // (TP) (a AUDIT roda 2× no mesmo t: o segundo repete os erros do primeiro)
  { const A = _tp167; if (A && Math.abs(_t - A.t) <= 0.001 && A.cena === _cena) { if (A.err) res.caixas.push(...A.err); }
    else { const B = tpFoto167(), err = [];
      if (A && A.cena !== _cena && _t - A.t > 0 && _t - A.t < 0.05) { const dAng = Math.abs(((B.cy - A.cy + 540) % 360) - 180);
        for (const k of Object.keys(B.ks)) { const a = A.ks[k], b = B.ks[k]; if (!a) continue; const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, a.alt, b.alt), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
          if (dAng < TP_ANG && dAlt < TP_ALT && dPos > TP_POS) err.push(`TELEPORTE de ${k} no corte ${A.cena} → ${B.cena} (mesmo ângulo Δ ${dAng.toFixed(1)}° < ${TP_ANG}°, mesmo tamanho Δ ${(dAlt * 100).toFixed(1)}% < 15%, muda ${(dPos * 100).toFixed(2)}% > 10% de lugar: regras 78/130/192)`); } }
      B.err = err; res.caixas.push(...err); _tp167 = B; } }
  // (R6C · regras 188/189/193/195, revisão r2) a cabeça desenhada no CATRE entra na R6: vão ≥ 1% da largura até a cabeça de QUALQUER cartão visível, deitado, sentando e sentado
  for (const k of vk) { const v = vaoCatre167(k); if (v !== null && +v.toFixed(3) < +(R6C_VAO * W).toFixed(3)) res.caixas.push(`CABEÇAS DESENHADAS de ${CAMA_K167} (no catre) e ${k} com vão de ${v.toFixed(1)} px (< ${(R6C_VAO * W).toFixed(1)} px = 1% da largura) [regras 188/189/193/195, R6C]`); }
  // (R6M · regra 185 com a cabeça do catre, revisão r3) nenhuma mão a < 3% da largura da cabeça de OUTRA pessoa: a de qualquer cartão até a cabeça do avô, e a do avô até a cabeça de qualquer cartão
  for (const k of vk) { const LIM = +(R6M_D * W).toFixed(3), a = maoCatre167(k), b = maoAvoCatre167(k);
    if (a !== null && +a.toFixed(3) < LIM) res.caixas.push(`MÃO de ${k} a ${a.toFixed(1)} px da CABEÇA de ${CAMA_K167} (no catre) (< ${LIM.toFixed(1)} px = 3% da largura) [regra 185, R6M]`);
    if (b !== null && +b.toFixed(3) < LIM) res.caixas.push(`MÃO de ${CAMA_K167} (no catre) a ${b.toFixed(1)} px da CABEÇA de ${k} (< ${LIM.toFixed(1)} px = 3% da largura) [regra 185, R6M]`); }
  // (C1) (a AUDIT roda 2× no mesmo t: o segundo repete os erros do primeiro)
  { const A = _c1167; if (A && Math.abs(_t - A.t) <= 0.001 && A.cena === _cena) { if (A.err) res.caixas.push(...A.err); }
    else { const hs = _foco.filter(k => cards[k] && cards[k].m.visible).map(k => [k, cabecaTela(k)]).filter(([, e]) => e && e.q[2] < 1), err = [];
      const comum = A ? hs.filter(([k]) => A.hs.some(([j]) => j === k)).map(([k, E]) => { const F = A.hs.find(([j]) => j === k)[1]; return +(Math.max(E.ay, F.ay) / Math.min(E.ay, F.ay) - 1).toFixed(3); }) : [];
      const mesma = comum.length > 0 && Math.min(...comum) < C1_TAM;   // a MESMA cena: alguém dos dois planos continua, com a cabeça quase do mesmo tamanho
      if (mesma && A.cena !== _cena && _t - A.t > 0 && _t - A.t < 0.05) for (const [b, Bc] of hs) for (const [a, Ac] of A.hs) { if (a === b) continue;
        const dx = Bc.px[0] - Ac.px[0], dy = Bc.px[1] - Ac.px[1], d = Math.hypot(dx, dy), rr = E => { const c = dx / Math.max(d, 1e-6), sn = dy / Math.max(d, 1e-6); return 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (sn * sn) / (E.ay * E.ay)); };
        const vao = d < 1e-6 ? -W : +(d - rr(Ac) - rr(Bc)).toFixed(3); if (vao < +(C1_VAO * W).toFixed(3)) err.push(`TROCA DE PESSOA no corte ${A.cena} → ${_cena}: a cabeça de ${b} cai onde estava a de ${a} (vão ${(vao / W * 100).toFixed(2)}% < 1% da largura: C1)`); }
      _c1167 = { t: _t, cena: _cena, hs, err }; res.caixas.push(...err); } }
  // (B1)
  for (const [a, b] of (_toques || [])) { const po = _pose[a]; if (!po || !po.arms || !cards[a].m.visible || !cards[b] || !cards[b].m.visible) continue;
    for (const sd of [-1, 1]) { const bp = bracoPos(po.arms, sd), Hm = poseCartao(a, ...bp.mao), [u, v] = noDesenho(b, Hm), ombroV = 455, perto = Math.abs(v - ombroV) <= 90 && u > 120 && u < 480;
      if (perto && bp.cot[1] - bp.sh[1] < B1_COT) res.caixas.push(`BARRA NO TOQUE: o braço ${sd < 0 ? 'esquerdo' : 'direito'} de ${a} no ombro de ${b} com o cotovelo só ${(bp.cot[1] - bp.sh[1]).toFixed(1)} px abaixo do ombro (< ${B1_COT}: braço reto = empurrar, regra 197, B1)`); } }
  // (V1)
  if (visivel(BANCO_A)) { for (const k of vk) { const P = cards[k].m.position, dx = +Math.abs(P.x - BANCO_A.position.x).toFixed(6), dz = +Math.abs(P.z - BANCO_A.position.z).toFixed(6);   // em µm (x ≈ 1600 m: o erro de ponto flutuante não decide o limite)
      if (dx < V1_X && dz < V1_Z) { res.caixas.push(`LUGAR VAZIO: ${k} sobre o banco do avô (Δx ${dx.toFixed(3)} < ${V1_X} m e Δz ${dz.toFixed(3)} < ${V1_Z} m: a ausência some, V1)`); break; } }
    const pts = [[-0.36, 0.13, -0.1], [0, 0.13, -0.1], [-0.36, 0.13, 0.1], [0, 0.13, 0.1], [-0.18, 0.13, 0], [-0.18, 0.08, 0.14]].map(([x, y, z]) => BANCO_A.localToWorld(V3(x, BANCO_AH - 0.44 + 0.44 + y - 0.0, z)));
    const fr = pts.filter(P => vistoAte(P, m => { for (let p = m; p; p = p.parent) if (p === BANCO_A) return true; return false; })).length / pts.length;
    if (fr < 0.5) res.caixas.push(`LUGAR VAZIO: o manto dobrado do avô só ${(fr * 100).toFixed(0)}% à vista (< 50%: V1)`); }
  // (D1)
  if (_desce167) { const base = _desce167.base, Bp = V3(CIL_D.G.position.x, base, CIL_D.G.position.z), q = proj(Bp.x, Bp.y, Bp.z);
    const ini = CORTES.filter(c => c <= _t + 1e-6).pop(); if (_t - ini < 1 / 30 - 1e-6 && q[2] < 1 && q[1] < 1) res.caixas.push(`COLUNA QUE DESCE nasce DENTRO do quadro (o pé em y ${q[1].toFixed(3)} < 1 no 1º quadro: ela vem de fora, regras 28/103, D1)`);
    if (_t >= D1_FIM && (base > D1_CHAO || !POCA_G.visible)) res.caixas.push(`COLUNA QUE DESCE não encosta no chão em "desce" (o pé a ${base.toFixed(3)} m > ${D1_CHAO} m${POCA_G.visible ? '' : ', sem poça'}: regra 103, D1)`); }
  // (O1)
  for (const { m } of _aneis167) { if (!m.visible) continue; if (m.position.y > 0.06) { res.caixas.push(`ONDA de luz fora do chão (y ${m.position.y.toFixed(2)} m > 0,06: O1)`); continue; }
    const pts = []; for (let i = 0; i < 48; i++) { const a = i * 2 * Math.PI / 48; pts.push(SP(m.localToWorld(V3(Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0)))); }
    let pior = null; for (const k of vk) { const c = cabecaTela(k); if (!c || c.q[2] >= 1) continue;
      for (const p of pts) { if (p[2] >= 1) continue; const dx = (p[0] - c.px[0]) / c.ax, dy = (p[1] - c.px[1]) / c.ay, r = Math.hypot(dx, dy); if (r <= 1e-9) { pior = { k, d: 0 }; break; }
        const d = Math.max(0, Math.hypot(p[0] - c.px[0], p[1] - c.px[1]) * (1 - 1 / r)) / W; if (!pior || d < pior.d) pior = { k, d }; } }
    if (pior && pior.d < O1_D) { res.caixas.push(`ONDA de luz a ${(pior.d * 100).toFixed(2)}% da cabeça de ${pior.k} (< 3%: vira auréola, regras 13/116, O1)`); break; } }
  // (A1) [revisão r1] o AVÔ deitado na padiola (o desenho): antes da palavra, olhos FECHADOS e nenhuma luz; na palavra, olhos ABERTOS; do fim do sentar em diante,
  //   o topo da cabeça desenhada SUBIU ≥ A1_SOBE (15% da altura da tela) em relação a onde estava deitado (th −1,47), medido na projeção (regras 63/178)
  if (_acorda167 && _cama && !_cama.vazio && CAMA2D.m.visible) { const A = _acorda167, e = _cama.p.e || '', fechado = OLHO_FECHADO.test(e) || !!_cama.p.blink;
    if (_t < A.a - 0.4 && !fechado) res.caixas.push(`ACORDAR: o avô já de olhos abertos antes de "ressuscitam" (${_t.toFixed(2)} s: o acordar não acontece na tela, A1)`);
    if (_t < A.a - 1e-6 && (A.luz || 0) > 0.01) res.caixas.push(`ACORDAR: a luz chega ANTES de "ressuscitam" (${_t.toFixed(3)} s, luz ${(A.luz).toFixed(2)}: A1)`);
    if (_t >= A.a && _t <= A.b && fechado) res.caixas.push(`ACORDAR: o avô de olhos FECHADOS na palavra "ressuscitam" (${_t.toFixed(3)} s: a reação some, regras 66/158, A1)`);
    if (_t >= A.fim) { const top = th => { const [x, y] = camaPx(300, 150, th, _cama.ki || 0), P = ptAdereco(CAMA2D, x, y); return proj(P.x, P.y, P.z)[1]; }, d = (top(_cama.th) - top(-1.47)) / 2;
      if (d < A1_SOBE) res.caixas.push(`ACORDAR: a cabeça do avô sobe só ${(d * 100).toFixed(2)}% da altura da tela ao sentar (< 15%: regras 63/178, A1)`); } }
  // (N1)
  if (_nuvem167) { const N = _nuvem167;
    if (N.fim !== undefined && _t >= N.fim) for (const k of N.ks) { if (!visivel(cards[k].m)) continue; const T = topoCartao(k), a = proj(T.x, T.y, T.z), b = proj(T.x, T.y - N.y, T.z), d = (a[1] - b[1]) / 2;
      if (d < N1_SOBE) { res.caixas.push(`NUVEM: ${k} subiu só ${(d * 100).toFixed(2)}% da altura da tela (< 15%: "arrebatados" não se vê, regras 29/63, N1)`); break; } }
    if (visivel(NUVEM_L)) { const esf = NUVEM_L.children.map(m => m.getWorldPosition(V3(0, 0, 0)));
      for (const k of (N.ks || [])) { if (!visivel(cards[k].m) || N.y < 0.02) continue; const Pp = poseCartao(k, 300, 975), d = Math.min(...esf.map(E => Math.hypot(E.x - Pp.x, (E.y - Pp.y) * 2, (E.z - Pp.z) * 0.5)));
        if (d > N1_PE) { res.caixas.push(`NUVEM: os pés de ${k} fora da nuvem (${d.toFixed(3)} m > ${N1_PE} m: em pé no ar, N1)`); break; } }
      const c = caixaTela([NUVEM_L]); if (c && !c.atras) { const dentro = c.x0 >= -OB_BORDA && c.x1 <= OB_BORDA && c.y0 >= -OB_BORDA && c.y1 <= OB_BORDA, fora = c.x1 < -1 || c.x0 > 1 || c.y1 < -1 || c.y0 > 1;
        if (!dentro && !fora) res.caixas.push(`NUVEM cortada pela borda (x ${c.x0.toFixed(3)}…${c.x1.toFixed(3)}, y ${c.y0.toFixed(3)}…${c.y1.toFixed(3)}: inteira dentro a ≥ 5% ou inteira fora, regra 68, N1)`); } } }
  // (P1)
  if (_passa167 && visivel(cards[_passa167.k].m) && visivel(cards[_passa167.alvo].m)) { const A = corpoNDC(_passa167.k), B = corpoNDC(_passa167.alvo);
    if (A.x1 > B.x0) res.caixas.push(`PASSA NA FRENTE: o corpo de ${_passa167.k} entra no de ${_passa167.alvo} na tela (borda ${A.x1.toFixed(3)} > ${B.x0.toFixed(3)}: P1)`);
    if (_t >= _passa167.fim) { const P0 = V3(_passa167.x0, 0.9, _passa167.z), P1 = V3(cards[_passa167.k].m.position.x, 0.9, _passa167.z), d = Math.abs(proj(P1.x, P1.y, P1.z)[0] - proj(P0.x, P0.y, P0.z)[0]) / 2;
      if (d < 1 / 3) res.caixas.push(`PASSA NA FRENTE: ${_passa167.k} andou só ${(d * 100).toFixed(2)}% da largura (< 33,33%: a vinda não se vê, regra 10, P1)`); } }
}
