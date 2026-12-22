// ——— [146] regras próprias desta história (Ezequiel 18,25-28), cada uma com o seu caso NO LIMITE em p_teste146.js (regra 140). As de 127/132/142 que valem aqui
//     (B1 mão que salta, B2/B2b braços e punhos em W, E1 ergue o rosto, V2 a volta, G1 glow sem borda, C1 o céu do mesmo lugar) vêm iguais; as NOVAS: P1 (o povo que
//     insiste), D1 (o dedo apontado sem raiva), L1 (o justo longe da luz, nada mórbido), PL1 (a pele não marca o justo nem o ímpio), A2 (aliviados), NV1 (coração novo) ———
const _maoTela146 = {}, _wAnt146 = {}, _volAnt146 = {};   // por QUADRO (round(t·30)): a AUDIT roda o mesmo t mais de uma vez: compara com o quadro f − 1
// o lado da LUZ na tela para k: +1 = a luz está à direita do rosto dele, −1 = à esquerda
const ladoLuz = (k, P) => Math.sign(camR().dot(P.clone().sub(rostoCartao(k)))) || 1;   // [146 · regra 187] pelo vetor DIREITO da câmera (nunca projetando um ponto que pode estar atrás dela: o x sai invertido)
// o maior alfa (0–255) na BORDA da textura de um glow (cache por canvas)
const _bordaCache = new Map();
function alfaBorda(m) { const cv = m.material && m.material.map && m.material.map.image; if (!cv || !cv.getContext) return 0; if (_bordaCache.has(cv)) return _bordaCache.get(cv);
  const g = cv.getContext('2d'), w = cv.width, h = cv.height, d = g.getImageData(0, 0, w, h).data; let mx = 0;
  for (let x = 0; x < w; x++) for (const y of [0, h - 1]) mx = Math.max(mx, d[4 * (y * w + x) + 3]);
  for (let y = 0; y < h; y++) for (const x of [0, w - 1]) mx = Math.max(mx, d[4 * (y * w + x) + 3]);
  _bordaCache.set(cv, mx); return mx; }
// ——— [v147 · revisão 1] CB1 (a coluna desce até a poça, regra 103) e GB1 (glow cortado na borda, regras 6/68): as medidas, usadas pela AUDIT e pelos casos de teste ———
const POCAS146 = () => [POCA_H, POCA_A, POCA_C];
// o raio NORMALIZADO de um ponto do chão numa poça (0 = centro, 1 = a borda do círculo de mkPoca, raio 0,75 antes da escala); o alfa da textura é ≥ 0,75 até 0,6
function rPoca146(m, P) { m.updateMatrixWorld(); const L = m.worldToLocal(P.clone()); return Math.hypot(L.x, L.y) / 0.75; }
const pocaEm146 = P => { let r = 9; for (const m of POCAS146()) if (m.visible && m.material.opacity >= 0.3) r = Math.min(r, rPoca146(m, P)); return r; };
// a PONTA VISÍVEL da coluna: o ponto da peça 'largo' mais BAIXA (ao longo do eixo U0) a 0,6 da meia-altura dela, onde o alfa cai a 40% do pico dela
function pontaColuna146(F) { let lo = null, dmin = 1e9; for (const m of F.ms) { if (m.userData.feixe !== 'largo' || !m.visible) continue; const d = m.position.clone().sub(F.P).dot(F.U0); if (d < dmin) { dmin = d; lo = m; } }
  return lo ? lo.position.clone().addScaledVector(F.U0, -0.6 * 0.5 * lo.scale.y) : null; }
// a borda de TRÁS do núcleo da poça (r ≤ 0,5) a partir do pé G da coluna, na direção que se afasta da câmera (no chão); null = G fora de qualquer núcleo
function bordaPoca146(G) { if (pocaEm146(G) > 0.5) return null; const d = G.clone().sub(cam.position).setY(0).normalize(); let E = G.clone();
  for (let i = 1; i <= 400; i++) { const Q = G.clone().addScaledVector(d, 0.02 * i); if (pocaEm146(Q) > 0.5) break; E = Q; } return E; }
// CB1: [] = ok; senão a lista de falhas desta coluna
function colunaBase146() { const F = _feixe; if (!F || F.k || !F.ms.length) return []; const A = proj(F.P.x, 1.06, F.P.z); if (A[2] >= 1 || Math.abs(A[0]) > 1) return [];   // (o eixo fora do quadro: nada a conferir)
  const G = V3(F.P.x, 0.045, F.P.z), qG = proj(G.x, G.y, G.z), out = [];
  if (qG[2] >= 1 || Math.abs(qG[0]) > 1 || Math.abs(qG[1]) > 1) return [`COLUNA SEM BASE: o pé da coluna fora do quadro (regra 103: ela desce até a poça DENTRO do quadro)`];
  const r = pocaEm146(G); if (r > 0.5) return [`COLUNA SEM BASE: nenhuma poça no pé da coluna (r ${r.toFixed(3)} > 0,5 do raio: termina no ar, regra 103)`];
  const T = pontaColuna146(F), E = bordaPoca146(G); if (T && E) { const yT = SPx(T)[1], yE = SPx(E)[1]; if (yE > yT) out.push(`COLUNA SEM BASE: a ponta visível da coluna ${(yE - yT).toFixed(1)} px ACIMA da poça (termina no ar: tocha ou chama, regra 103)`); }
  return out; }
// GB1: o NÚCLEO (alfa ≥ 50% do pico: r ≤ 0,5) de todo glow visível (os pools q/b/p/e e as poças) fica INTEIRO dentro do quadro na horizontal ou INTEIRO fora:
//   núcleo cruzando a borda esquerda ou direita = mancha FATIADA. Devolve [lado, x0, x1, nome] do primeiro cortado (null = nenhum)
function glowCortado146() { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), U = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  const corta = (qs, nome) => { const v = qs.filter(q => q[2] < 1); if (v.length < qs.length || !v.length) return null; const x0 = Math.min(...v.map(q => q[0])), x1 = Math.max(...v.map(q => q[0]));
    if (Math.max(...v.map(q => q[1])) < 0 || Math.min(...v.map(q => q[1])) > H) return null;   // (o núcleo inteiro acima ou abaixo do quadro: nada dele aparece)
    if (x0 < 0 && x1 > 0) return ['esquerda', x0, x1, nome]; if (x0 < W && x1 > W) return ['direita', x0, x1, nome]; return null; };
  for (const [tp, ms] of Object.entries(POOLS)) for (const m of ms) { if (!m.visible || m.material.opacity < 0.05) continue;
    const qs = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => SPx(m.position.clone().addScaledVector(R, a * 0.25 * m.scale.x).addScaledVector(U, b * 0.25 * m.scale.y)));
    const c = corta(qs, `glow '${tp}'${m.userData.feixe ? ' (coluna)' : ''}`); if (c) return c; }
  for (const [nome, m] of [['POCA_H', POCA_H], ['POCA_A', POCA_A], ['POCA_C', POCA_C]]) { if (!m.visible || m.material.opacity < 0.05) continue; m.updateMatrixWorld();
    const qs = []; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI; qs.push(SPx(m.localToWorld(V3(0.375 * Math.cos(a), 0.375 * Math.sin(a), 0)))); }
    const c = corta(qs, 'a poça ' + nome); if (c) return c; }
  return null; }
const fimPlano146 = t => CORTES146.find(c => c > t + 1e-6) ?? DUR;
function auditoria146(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30);
  // (B1 · de 127/132, regra 2) nenhuma MÃO desenhada SALTA: de um quadro para o seguinte do MESMO plano, cada mão anda no máximo 5% da largura na TELA
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    for (const sd of [-1, 1]) { const q = SPx(poseCartao(k, ...bracoPos(po.arms, sd).mao)), id = k + '|' + sd, A = _maoTela146[id + '|' + (f - 1)]; _maoTela146[id + '|' + f] = { cena: _cena, q };
      if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > 0.05) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 2)`); break; } } } }
  // (B2 · de 127/132) BRAÇOS EM W: os DOIS antebraços erguidos quase na vertical
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    const ergue = sd => { const b = bracoPos(po.arms, sd), sobe = b.cot[1] - b.mao[1]; return sobe >= 40 && Math.abs(b.mao[0] - b.cot[0]) < 0.6 * sobe; };
    if (ergue(-1) && ergue(1)) res.caixas.push(`BRAÇOS EM W: ${k} com os dois antebraços erguidos (regras 2/36)`); }
  // (B2b · de 127/132) os DOIS punhos altos no peito, cada um do seu lado, por mais de 3 quadros
  for (const k of vk) { const po = _pose[k], id = k + '|' + f; if (!po || !po.arms) continue; const A = _wAnt146[k + '|' + (f - 1)];
    const b = [-1, 1].map(sd => bracoPos(po.arms, sd)), mb = po.arms.mb || (po.maoBoca === true ? 1 : po.maoBoca || 0);
    const w = mb < 0.9 && b.every(x => x.mao[1] < 575 && x.cot[1] - x.mao[1] >= 30) && Math.abs(b[1].mao[0] - b[0].mao[0]) >= 60;
    const n = w ? ((A && A.cena === _cena ? A.n : 0) + 1) : 0; _wAnt146[id] = { cena: _cena, n };
    if (n > 3) res.caixas.push(`PUNHOS ALTOS EM W: ${k} com as duas mãos altas no peito, cada uma do seu lado, por ${n} quadros (> 3)`); }
  // (E1 · de 142 · "o ímpio vive": PARA e ERGUE o rosto para a luz · regras 71/131) depois do verbo (_ergue146): ele está PARADO (sem passo), o rosto ERGUIDO (ergue ≥ 0,2),
  //   a cabeça e as pupilas viradas para o lado da LUZ na tela (look ≥ 0,3, cabeca ≥ 3 para lá), os olhos abertos e sem raiva
  if (_ergue146 && cards[_ergue146.k].m.visible) { const { k, luz } = _ergue146, po = _pose[k] || {}, lado = ladoLuz(k, luz);
    if (po.anda) res.caixas.push(`ERGUE O ROSTO: ${k} ainda anda (o verbo é PARAR e erguer o rosto)`);
    if ((po.ergue || 0) < 0.2) res.caixas.push(`ERGUE O ROSTO: ${k} sem erguer o rosto (ergue ${(po.ergue || 0).toFixed(4)} < 0,2)`);
    if ((po.look || 0) * lado < 0.3) res.caixas.push(`ERGUE O ROSTO: ${k} não olha para a luz (look ${(po.look || 0).toFixed(4)})`);
    if ((po.cabeca || 0) * lado < 3) res.caixas.push(`ERGUE O ROSTO: a cabeça de ${k} não vira para a luz (cabeca ${(po.cabeca || 0).toFixed(3)})`);
    if (FECHA.includes(po.e) || ['raiva', 'trama'].includes(FAMILIA(po.e))) res.caixas.push(`ERGUE O ROSTO: ${k} com '${po.e}' (olhos fechados ou raiva)`); }
  // (V2 · de 142 · "muda de rumo": anda em direção à luz (câmera fixa) · regras 10/38/149) enquanto VOLTA (_volta146): a cada quadro com passo,
  //   o pé dele anda NA TELA para o lado da luz (se a câmera corre mais que ele, ele recua na tela = ERRO), o olhar vai para a luz (look ≥ 0,3 para lá); no último
  //   quadro do plano, o deslocamento total na tela desde 'desde' é ≥ 1/3 da largura
  if (_volta146 && _t >= _volta146.desde && _t <= (_volta146.ate ?? 99) && cards[_volta146.k].m.visible) { const { k, luz } = _volta146, po = _pose[k] || {}, lado = ladoLuz(k, luz);
    const x = SPx(cards[k].m.position)[0], id = _cena + '|' + k, A = _volAnt146[id + '|' + (f - 1)]; _volAnt146[id + '|' + f] = { x, x0: A ? A.x0 : x };
    if (A && po.anda && (x - A.x) * lado < 0) res.caixas.push(`VOLTA: ${k} recua na tela ${((x - A.x) * lado / W * 100).toFixed(2)}% num quadro (a câmera mais rápida que o passo, ou ele anda para longe da luz)`);
    if ((po.look || 0) * lado < 0.3) res.caixas.push(`VOLTA: ${k} não olha para a luz para onde volta (look ${(po.look || 0).toFixed(4)})`);
    if (_t + 1 / 30 >= Math.min(fimPlano146(_t), _volta146.ate ?? 99) - 1e-6) { const tot = (x - (A ? A.x0 : x)) * lado; if (tot < W / 3) res.caixas.push(`VOLTA: ${k} cruza só ${(tot / W * 100).toFixed(2)}% da largura no plano (< 1/3: regra 38)`); } }
  // (A2 · de 142 · "convertam-se": rostos aliviados, sem sorriso presunçoso · regras 30/72) depois de _alivio146: cada um do povo olha para a LUZ (look ≥ 0,3 para lá),
  //   ergue o rosto (≥ 0,15), os olhos ABERTOS e a boca serena ou alegre ('serenoN' / 'alegre': pv4 tem cílios e o serenoN dela vira 'alegre')
  if (_alivio146) for (const k of _alivio146.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {}, lado = ladoLuz(k, _alivio146.luz);
    if (!['serenoN', 'alegre'].includes(po.e)) res.caixas.push(`ALIVIADO: ${k} com '${po.e}' (só olhos abertos e boca serena: 'serenoN' ou 'alegre')`);
    if ((po.look || 0) * lado < 0.3) res.caixas.push(`ALIVIADO: ${k} não olha para a luz (look ${(po.look || 0).toFixed(4)})`);
    if ((po.ergue || 0) < 0.15) res.caixas.push(`ALIVIADO: ${k} sem erguer o rosto (ergue ${(po.ergue || 0).toFixed(4)} < 0,15)`); }
  // (P1 · pedido "o povo aponta e insiste: 'não é justo', 'teu caminho não é correto'") enquanto o povo reclama (_pera146): a expressão é da DÚVIDA (perplexo/confuso) ou,
  //   para quem fala a queixa, TRISTE (falaTriste) — nunca raiva, trama (desdém), riso ou susto
  if (_pera146 && _t >= _pera146.desde && _t <= _pera146.ate) for (const k of _pera146.ks) { if (!cards[k].m.visible) continue; const e = (_pose[k] || {}).e, fm = FAMILIA(e);
    if (!['duvida', 'triste'].includes(fm)) res.caixas.push(`QUEIXA: ${k} com '${e}' (família ${fm}: só dúvida ou tristeza, nunca raiva, desdém, riso ou susto)`); }
  // (D1 · pedido "apontar o dedo SEM raiva violenta" · regras 3/173/183 e as lições "braço reto como barra horizontal") enquanto aponta (_dedo146): o rosto sem raiva,
  //   desdém nem riso; o COTOVELO abaixo do ombro (v ≥ 470); o braço DOBRADO (o ângulo entre o braço e o antebraço ≥ 25°: braço esticado = barra); a mão à altura do
  //   peito (v 480–600) e do lado do alvo na tela
  if (_dedo146) for (const k of _dedo146.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {}, fm = FAMILIA(po.e); if (!po.arms) continue;
    if (['raiva', 'trama', 'alegre'].includes(fm) || RAIVA.includes(po.e)) res.caixas.push(`DEDO COM RAIVA: ${k} aponta com '${po.e}' (família ${fm})`);
    if (!po.dedo) res.caixas.push(`DEDO: ${k} sem o dedo apontado`);
    const b = bracoPos(po.arms, 1), a1 = Math.atan2(b.cot[0] - b.sh[0], b.cot[1] - b.sh[1]), a2 = Math.atan2(b.mao[0] - b.cot[0], b.mao[1] - b.cot[1]);
    const dobra = Math.abs(((a2 - a1) * 180 / Math.PI + 540) % 360 - 180);
    if (b.cot[1] < 470) res.caixas.push(`DEDO: o cotovelo de ${k} acima de v 470 (v ${b.cot[1].toFixed(1)}: gesto de ameaça)`);
    if (dobra < 25) res.caixas.push(`DEDO: o braço de ${k} ESTICADO como barra (dobra ${dobra.toFixed(1)}° < 25°)`);
    if (b.mao[1] < 480 || b.mao[1] > 600) res.caixas.push(`DEDO: a mão de ${k} fora da altura do peito (v ${b.mao[1].toFixed(0)})`);
    const qm = SPx(poseCartao(k, ...b.mao)), qs = SPx(poseCartao(k, ...b.sh)); if ((qm[0] - qs[0]) * _dedo146.alvo <= 0) res.caixas.push(`DEDO: ${k} aponta para o lado oposto do alvo`); }
  // (L1 · pedido "'morre' sem nada mórbido: a pessoa se afasta da luz e fica sozinha") depois de 'desde' (_longe146): o justo a ≥ 3,5 m da luz (no chão), nenhuma luz do
  //   Senhor nele (nenhum glow 'p'/'e' a menos de 1,2 m dele), em pé (nunca deitado, sentado ou ajoelhado), e o rosto triste ou abatido (nunca alegre nem susto)
  if (_longe146 && _t >= (_longe146.desde || 0) && cards[_longe146.k].m.visible) { const { k, luz } = _longe146, P = cards[k].m.position, po = _pose[k] || {}, d = Math.hypot(P.x - luz.x, P.z - luz.z);
    if (d < 3.5) res.caixas.push(`LONGE: o justo ${k} a ${d.toFixed(3)} m da luz (< 3,5 m)`);
    for (const tp of ['p', 'e']) for (const m of POOLS[tp]) if (m.visible && m.material.opacity > 0.02 && Math.hypot(m.position.x - P.x, m.position.z - P.z) < 1.2) { res.caixas.push(`LUZ NO JUSTO: um glow da luz a ${Math.hypot(m.position.x - P.x, m.position.z - P.z).toFixed(2)} m de ${k} (ele se afastou dela)`); break; }
    if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01 || po.deitado) res.caixas.push(`LONGE: ${k} fora de pé (nada mórbido: nenhuma queda)`);
    if (['alegre', 'choque'].includes(FAMILIA(po.e))) res.caixas.push(`LONGE: ${k} com '${po.e}' (o justo que se afasta fica triste, nunca alegre nem em susto)`); }
  // (PL1 · pedido "o justo que cai e o ímpio que se converte NÃO marcados pela pele") a luminância da pele dos dois fica DENTRO da faixa do povo (entre a mais clara e a
  //   mais escura de cort2, cort1 e pv2) e a diferença entre os dois é ≤ 25 (de 255): nenhum dos dois é o mais claro ou o mais escuro, nem o oposto do outro
  if (vk.includes('homem') || vk.includes('impio')) { const lu = h => { const c = new THREE.Color(h); return 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); };
    const pv = ['cort2', 'cort1', 'pv2'].map(k => lu(ELENCO[k].pele)), lo = Math.min(...pv), hi = Math.max(...pv), lj = lu(ELENCO.homem.pele), li = lu(ELENCO.impio.pele);
    for (const [k, l] of [['homem', lj], ['impio', li]]) if (l <= lo || l >= hi) res.caixas.push(`PELE: ${k} (lum ${l.toFixed(1)}) fora da faixa do povo (${lo.toFixed(1)}–${hi.toFixed(1)}): a cor da pele marca o papel`);
    if (Math.abs(lj - li) > 25) res.caixas.push(`PELE: o justo e o ímpio com ${Math.abs(lj - li).toFixed(1)} de diferença de luminância (> 25): claro × escuro`); }
  // (NV1 · pedido "coração novo SEM coração e sem letras: a luz entrando na pessoa e o rosto se iluminando" · regras 13/194) depois de _novo146: a contraluz (glow 'p') está
  //   ATRÁS do cartão de k (mais longe da câmera que ele) com alfa ≥ 0,25, nenhum glow na frente dele, os olhos ABERTOS e o rosto erguido (≥ 0,2)
  if (_novo146 && cards[_novo146.k].m.visible) { const k = _novo146.k, po = _pose[k] || {}, P = cards[k].m.position, dC = cam.position.distanceTo(P); let atras = 0, frente_ = 0;
    for (const m of POOLS.p) if (m.visible && m.material.opacity > 0.02 && Math.hypot(m.position.x - P.x, m.position.z - P.z) < 1.0) { if (cam.position.distanceTo(m.position) > dC + 0.05) atras = Math.max(atras, m.material.opacity); else frente_++; }
    if (atras < 0.25) res.caixas.push(`CORAÇÃO NOVO: nenhuma luz ATRÁS de ${k} (alfa ${atras.toFixed(3)} < 0,25)`);
    if (frente_) res.caixas.push(`CORAÇÃO NOVO: glow NA FRENTE de ${k} (pinta o cartão: regras 13/194)`);
    if (FECHA.includes(po.e)) res.caixas.push(`CORAÇÃO NOVO: ${k} de olhos fechados ('${po.e}')`);
    if ((po.ergue || 0) < 0.2) res.caixas.push(`CORAÇÃO NOVO: ${k} sem erguer o rosto (ergue ${(po.ergue || 0).toFixed(4)} < 0,2)`); }
  // (CB1 · revisão 1 da v147 · regra 103) a COLUNA de luz sem dono, com o eixo dentro do quadro, DESCE ATÉ A POÇA: o pé dela no chão dentro do quadro, uma poça visível
  //   (opacidade ≥ 0,3) com o pé a ≤ 0,5 do raio dela, e a ponta visível da coluna (a peça mais baixa a 0,6 da meia-altura) na tela NO MÁXIMO na altura da borda de trás
  //   do núcleo da poça (nenhum px de chão entre as duas). Coluna que termina no ar lê como tocha ou chama (o 22 da v147 reprovado)
  for (const e of colunaBase146()) res.caixas.push(e);
  // (GB1 · revisão 1 da v147 · regras 6/68) nenhum GLOW com o NÚCLEO (alfa ≥ 50%) cortado pela borda ESQUERDA ou DIREITA do quadro: a mancha fatiada (o 20 da v147, 47,0 s)
  { const c = glowCortado146(); if (c) res.caixas.push(`GLOW CORTADO na borda ${c[0]}: ${c[3]} com o núcleo de x ${c[1].toFixed(1)} a ${c[2].toFixed(1)} px (mancha fatiada: regras 6/68)`); }
  // (G1 · revisores "glow com borda dura em QUALQUER borda do quad") todo GLOW visível (os pools q/b/p/e e a poça) tem alfa ZERO em todas as bordas da textura
  //   (alfa máximo na borda ≤ 2 de 255): borda dura vira um retângulo de luz
  for (const m of [...Object.values(POOLS).flat(), POCA_H, POCA_A, POCA_C]) { if (!m.visible || m.material.opacity < 0.02) continue; const a = alfaBorda(m);
    if (a > 2) { res.caixas.push(`GLOW com BORDA DURA: alfa ${a} na borda do quad (> 2: vira retângulo)`); break; } }
  // (C1 · de 132, regra 160) o CÉU do mesmo lugar e da mesma hora é o MESMO em todos os planos
  { const a = AMB[_amb178] || AMB.rua, top = new THREE.Color(a.top), hor = new THREE.Color(a.hor), d = (c1, c2) => Math.max(Math.abs(c1.r - c2.r), Math.abs(c1.g - c2.g), Math.abs(c1.b - c2.b)) * 255;
    const dt = d(skyMat.uniforms.top.value, top), dh = d(skyMat.uniforms.hor.value, hor); if (dt > 2 || dh > 2) res.caixas.push(`CÉU muda de cor no mesmo lugar e hora (Δ ${Math.max(dt, dh).toFixed(0)} > 2: regra 160)`); }
}
