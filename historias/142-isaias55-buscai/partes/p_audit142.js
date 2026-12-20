// ——— [142] regras próprias desta história (Isaías 55,6-9), cada uma com o seu caso NO LIMITE em p_teste142.js (regra 140). As de 127/132 que valem aqui
//     (B1 mão que salta, B2/B2b braços e punhos em W, C1 o céu do mesmo lugar) vêm iguais; as da torre, do aviso, do quieto e do olhar casado saíram com o assunto delas ———
const _maoTela142 = {}, _wAnt142 = {}, _volAnt142 = {};   // por QUADRO (round(t·30)): a AUDIT roda o mesmo t mais de uma vez: compara com o quadro f − 1
// o lado da LUZ na tela para k: +1 = a luz está à direita do rosto dele, −1 = à esquerda
const ladoLuz = (k, P) => Math.sign(SPx(P)[0] - SPx(rostoCartao(k))[0]) || 1;
// o maior alfa (0–255) na BORDA da textura de um glow (cache por canvas)
const _bordaCache = new Map();
function alfaBorda(m) { const cv = m.material && m.material.map && m.material.map.image; if (!cv || !cv.getContext) return 0; if (_bordaCache.has(cv)) return _bordaCache.get(cv);
  const g = cv.getContext('2d'), w = cv.width, h = cv.height, d = g.getImageData(0, 0, w, h).data; let mx = 0;
  for (let x = 0; x < w; x++) for (const y of [0, h - 1]) mx = Math.max(mx, d[4 * (y * w + x) + 3]);
  for (let y = 0; y < h; y++) for (const x of [0, w - 1]) mx = Math.max(mx, d[4 * (y * w + x) + 3]);
  _bordaCache.set(cv, mx); return mx; }
const fimPlano142 = t => CORTES142.find(c => c > t + 1e-6) ?? DUR;
function auditoria142(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30);
  // (B1 · de 127/132, regra 2) nenhuma MÃO desenhada SALTA: de um quadro para o seguinte do MESMO plano, cada mão anda no máximo 5% da largura na TELA
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    for (const sd of [-1, 1]) { const q = SPx(poseCartao(k, ...bracoPos(po.arms, sd).mao)), id = k + '|' + sd, A = _maoTela142[id + '|' + (f - 1)]; _maoTela142[id + '|' + f] = { cena: _cena, q };
      if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > 0.05) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 2)`); break; } } } }
  // (B2 · de 127/132) BRAÇOS EM W: os DOIS antebraços erguidos quase na vertical
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    const ergue = sd => { const b = bracoPos(po.arms, sd), sobe = b.cot[1] - b.mao[1]; return sobe >= 40 && Math.abs(b.mao[0] - b.cot[0]) < 0.6 * sobe; };
    if (ergue(-1) && ergue(1)) res.caixas.push(`BRAÇOS EM W: ${k} com os dois antebraços erguidos (regras 2/36)`); }
  // (B2b · de 127/132) os DOIS punhos altos no peito, cada um do seu lado, por mais de 3 quadros
  for (const k of vk) { const po = _pose[k], id = k + '|' + f; if (!po || !po.arms) continue; const A = _wAnt142[k + '|' + (f - 1)];
    const b = [-1, 1].map(sd => bracoPos(po.arms, sd)), mb = po.arms.mb || (po.maoBoca === true ? 1 : po.maoBoca || 0);
    const w = mb < 0.9 && b.every(x => x.mao[1] < 575 && x.cot[1] - x.mao[1] >= 30) && Math.abs(b[1].mao[0] - b[0].mao[0]) >= 60;
    const n = w ? ((A && A.cena === _cena ? A.n : 0) + 1) : 0; _wAnt142[id] = { cena: _cena, n };
    if (n > 3) res.caixas.push(`PUNHOS ALTOS EM W: ${k} com as duas mãos altas no peito, cada uma do seu lado, por ${n} quadros (> 3)`); }
  // (E1 · pedido "um homem PARA e ERGUE o rosto para a luz" · regras 71/131) depois do verbo (_ergue142): ele está PARADO (sem passo), o rosto ERGUIDO (ergue ≥ 0,2),
  //   a cabeça e as pupilas viradas para o lado da LUZ na tela (look ≥ 0,3, cabeca ≥ 3 para lá), os olhos abertos e sem raiva
  if (_ergue142 && cards[_ergue142.k].m.visible) { const { k, luz } = _ergue142, po = _pose[k] || {}, lado = ladoLuz(k, luz);
    if (po.anda) res.caixas.push(`ERGUE O ROSTO: ${k} ainda anda (o verbo é PARAR e erguer o rosto)`);
    if ((po.ergue || 0) < 0.2) res.caixas.push(`ERGUE O ROSTO: ${k} sem erguer o rosto (ergue ${(po.ergue || 0).toFixed(2)} < 0,2)`);
    if ((po.look || 0) * lado < 0.3) res.caixas.push(`ERGUE O ROSTO: ${k} não olha para a luz (look ${(po.look || 0).toFixed(2)})`);
    if ((po.cabeca || 0) * lado < 3) res.caixas.push(`ERGUE O ROSTO: a cabeça de ${k} não vira para a luz (cabeca ${(po.cabeca || 0).toFixed(1)})`);
    if (FECHA.includes(po.e) || ['raiva', 'trama'].includes(FAMILIA(po.e))) res.caixas.push(`ERGUE O ROSTO: ${k} com '${po.e}' (olhos fechados ou raiva)`); }
  // (V2 · pedido "dá meia-volta e anda em direção à luz (câmera não mais rápida que o passo)" · regras 10/38/149) enquanto VOLTA (_volta142): a cada quadro com passo,
  //   o pé dele anda NA TELA para o lado da luz (se a câmera corre mais que ele, ele recua na tela = ERRO), o olhar vai para a luz (look ≥ 0,3 para lá); no último
  //   quadro do plano, o deslocamento total na tela desde 'desde' é ≥ 1/3 da largura
  if (_volta142 && _t >= _volta142.desde && _t <= (_volta142.ate ?? 99) && cards[_volta142.k].m.visible) { const { k, luz } = _volta142, po = _pose[k] || {}, lado = ladoLuz(k, luz);
    const x = SPx(cards[k].m.position)[0], id = _cena + '|' + k, A = _volAnt142[id + '|' + (f - 1)]; _volAnt142[id + '|' + f] = { x, x0: A ? A.x0 : x };
    if (A && po.anda && (x - A.x) * lado < 0) res.caixas.push(`VOLTA: ${k} recua na tela ${((x - A.x) * lado / W * 100).toFixed(2)}% num quadro (a câmera mais rápida que o passo, ou ele anda para longe da luz)`);
    if ((po.look || 0) * lado < 0.3) res.caixas.push(`VOLTA: ${k} não olha para a luz para onde volta (look ${(po.look || 0).toFixed(2)})`);
    if (_t + 1 / 30 >= Math.min(fimPlano142(_t), _volta142.ate ?? 99) - 1e-6) { const tot = (x - (A ? A.x0 : x)) * lado; if (tot < W / 3) res.caixas.push(`VOLTA: ${k} cruza só ${(tot / W * 100).toFixed(1)}% da largura no plano (< 1/3: regra 38)`); } }
  // (A2 · pedido "rostos aliviados, sem sorriso presunçoso" · regras 30/72) depois do perdão (_alivio142): cada um do povo olha para a LUZ (look ≥ 0,3 para lá), ergue o
  //   rosto (≥ 0,15) e tem os olhos ABERTOS e a boca serena ou alegre ('serenoN' / 'alegre'): o 'calmo' de pálpebra a meio lê presunçoso ou sonolento; riso não
  if (_alivio142) for (const k of _alivio142.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {}, lado = ladoLuz(k, _alivio142.luz);
    if (!['serenoN', 'alegre'].includes(po.e)) res.caixas.push(`ALIVIADO: ${k} com '${po.e}' (só olhos abertos e boca serena: 'serenoN' ou 'alegre')`);
    if ((po.look || 0) * lado < 0.3) res.caixas.push(`ALIVIADO: ${k} não olha para a luz (look ${(po.look || 0).toFixed(2)})`);
    if ((po.ergue || 0) < 0.15) res.caixas.push(`ALIVIADO: ${k} sem erguer o rosto (ergue ${(po.ergue || 0).toFixed(2)} < 0,15)`); }
  // (P1 · pedido "povo perplexo: pera… mesmo depois de tudo?") enquanto o povo está PERPLEXO (_pera142): a expressão é da família da DÚVIDA (perplexo/confuso), nunca
  //   alegre, raiva ou trama
  if (_pera142 && _t >= _pera142.desde && _t <= _pera142.ate) for (const k of _pera142.ks) { if (!cards[k].m.visible) continue; const e = (_pose[k] || {}).e;
    if (FAMILIA(e) !== 'duvida') res.caixas.push(`PERPLEXO: ${k} com '${e}' (família ${FAMILIA(e)}: só perplexo/confuso)`); }
  // (N1 · pedido "o povo vivendo 'deixando pra depois', de costas para a luz") enquanto o povo está OCUPADO (_povoLonge142): ninguém olha para o lado da luz (look ≤ 0
  //   para lá) — quem olha para ela já a buscou
  if (_povoLonge142) for (const k of _povoLonge142.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {}, lado = ladoLuz(k, _povoLonge142.luz);
    if ((po.look || 0) * lado > 0) res.caixas.push(`DE COSTAS: ${k} olha para a luz (look ${(po.look || 0).toFixed(2)}) enquanto o povo "deixa pra depois"`); }
  // (G1 · revisores "glow com borda dura em QUALQUER borda do quad") todo GLOW visível (os pools q/b/p/e e a poça) tem alfa ZERO em todas as bordas da textura
  //   (alfa máximo na borda ≤ 2 de 255): borda dura vira um retângulo de luz
  for (const m of [...Object.values(POOLS).flat(), POCA_H, POCA_A]) { if (!m.visible || m.material.opacity < 0.02) continue; const a = alfaBorda(m);
    if (a > 2) { res.caixas.push(`GLOW com BORDA DURA: alfa ${a} na borda do quad (> 2: vira retângulo)`); break; } }
  // (C1 · de 132, regra 160) o CÉU do mesmo lugar e da mesma hora é o MESMO em todos os planos
  { const a = AMB.rua, top = new THREE.Color(a.top), hor = new THREE.Color(a.hor), d = (c1, c2) => Math.max(Math.abs(c1.r - c2.r), Math.abs(c1.g - c2.g), Math.abs(c1.b - c2.b)) * 255;
    const dt = d(skyMat.uniforms.top.value, top), dh = d(skyMat.uniforms.hor.value, hor); if (dt > 2 || dh > 2) res.caixas.push(`CÉU muda de cor no mesmo lugar e hora (Δ ${Math.max(dt, dh).toFixed(0)} > 2: regra 160)`); }
  // (PS1 · revisão v143 r1/r2, regras 117/186) PÉS SOBRE A CABEÇA: entre quaisquer dois cartões à vista que se sobrepõem na horizontal (o corpo desenhado, u 120–480 na
  //   altura v 700), os pés de quem está ATRÁS (mais alto na tela) ficam pelo menos 3% da altura acima do topo da cabeça de quem está na frente
  { const bx = vk.filter(k => cards[k] && !(_pose[k] || {}).luz).map(k => { const a = SPx(poseCartao(k, 120, 700)), b = SPx(poseCartao(k, 480, 700));
      return { k, x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), top: SPx(topoCartao(k))[1], pe: SPx(cards[k].m.position)[1] }; }).filter(q => q.x1 > 0 && q.x0 < W && q.pe > 0 && q.top < H);   // (só quem aparece no quadro)
    for (const A of bx) for (const B of bx) { if (A === B || B.pe >= A.pe) continue; if (Math.min(A.x1, B.x1) - Math.max(A.x0, B.x0) <= 0) continue;
      const vao = (A.top - B.pe) / H; if (vao < 0.03) res.caixas.push(`PÉS de ${B.k} sobre a cabeça de ${A.k} (vão ${(vao * 100).toFixed(1)}% < 3% com os dois sobrepostos na horizontal: regras 117/186)`); } }
}
