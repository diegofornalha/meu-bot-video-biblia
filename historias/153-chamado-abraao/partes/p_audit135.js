// ——— [135] regras próprias desta história (Lc 7,11-17) + as regras de mão de 127-jeremias20-fogo (B1 MÃO SALTA, B2 BRAÇOS EM W, B2b PUNHOS ALTOS EM W: o mesmo código, copiado de 127/partes/p_audit127.js) ———
// o GANHO de luminância de um pool de luz no quadro já desenhado (o deltaLuz de 122, para qualquer pool): desenha de novo SEM as peças do pool, compara em blocos de
//   24 px e desenha de novo COM elas. Devolve o maior ganho de um bloco (0–255)
function deltaPool(tp) { const vis = POOLS[tp].filter(m => m.visible); if (!vis.length) return 0; const gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, B = 24;
  const ler = () => { const b = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, b); const nx = Math.floor(w / B), ny = Math.floor(h / B), o = new Float32Array(nx * ny);
    for (let by = 0; by < ny; by++) for (let bx = 0; bx < nx; bx++) { let sm = 0; for (let y = by * B; y < by * B + B; y += 4) for (let x = bx * B; x < bx * B + B; x += 4) { const i = 4 * (y * w + x); sm += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; } o[by * nx + bx] = sm / ((B / 4) * (B / 4)); } return o; };
  R.render(scene, cam); const com = ler(); vis.forEach(m => m.visible = false); R.render(scene, cam); const sem = ler(); vis.forEach(m => m.visible = true); R.render(scene, cam);
  let g = 0; for (let i = 0; i < com.length; i++) g = Math.max(g, com[i] - sem[i]); return g; }
const _maoTela127 = {};   // por QUADRO (round(t·30)): as mãos na tela (a AUDIT roda o mesmo t mais de uma vez: compara com o quadro f − 1)
let _olhar05 = null; const _wAnt127 = {};   // o último olhar de Jeremias no 05 (o contraplano do 06)
// o ângulo (graus) no cotovelo DESENHADO: 180 = braço reto
const angCotovelo = b => { const a = [b.sh[0] - b.cot[0], b.sh[1] - b.cot[1]], c = [b.mao[0] - b.cot[0], b.mao[1] - b.cot[1]]; return Math.acos(clamp((a[0] * c[0] + a[1] * c[1]) / (Math.hypot(...a) * Math.hypot(...c) || 1), -1, 1)) * 180 / Math.PI; };
const _padAnt135 = {};   // a padiola na tela no quadro anterior
const _jovAnt135 = {};   // [135 · revisão 2] a pose do jovem por quadro (V17)
const FECHA135 = ['reverente', 'sleep'];
const mTela = (k, sd) => SPx(poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao));
function auditoria135(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30);
  // ——— (B1/B2/B2b) de 127, sem mudança ———
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    for (const sd of [-1, 1]) { const q = SPx(poseCartao(k, ...bracoPos(po.arms, sd).mao)), id = k + '|' + sd, A = _maoTela127[id + '|' + (f - 1)]; _maoTela127[id + '|' + f] = { cena: _cena, q };
      if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > 0.05) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 2)`); break; } } } }
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    const ergue = sd => { const b = bracoPos(po.arms, sd), sobe = b.cot[1] - b.mao[1]; return sobe >= 40 && Math.abs(b.mao[0] - b.cot[0]) < 0.6 * sobe; };
    if (ergue(-1) && ergue(1)) res.caixas.push(`BRAÇOS EM W: ${k} com os dois antebraços erguidos (regras 2/36)`); }
  for (const k of vk) { const po = _pose[k], id = k + '|' + f; if (!po || !po.arms) continue; const A = _wAnt127[k + '|' + (f - 1)];
    const b = [-1, 1].map(sd => bracoPos(po.arms, sd)), mb = po.arms.mb || (po.maoBoca === true ? 1 : po.maoBoca || 0);
    const w = mb < 0.9 && b.every(x => x.mao[1] < 575 && x.cot[1] - x.mao[1] >= 30) && Math.abs(b[1].mao[0] - b[0].mao[0]) >= 60;
    const n = w ? ((A && A.cena === _cena ? A.n : 0) + 1) : 0; _wAnt127[id] = { cena: _cena, n };
    if (n > 3) res.caixas.push(`PUNHOS ALTOS EM W: ${k} com as duas mãos altas no peito, cada uma do seu lado, por ${n} quadros (> 3)`); }
  const cv = CAMA2D.m.visible;
  // (V1 · pedido "gente triste carregando a padiola") a PADIOLA é CARREGADA: cada ponta de vara que está NA TELA tem o seu carregador visível, com a mão DESENHADA
  //   a ≤ 2,5% da largura da ponta (nada de padiola flutuando, regra "objeto flutuante")
  if (cv && _padiola && !(_cama && _cama.vazio)) for (const [k, sd, P] of [['am2', 1, _padiola.PE], ['homem', -1, _padiola.PD]]) { const s = SPx(P);
    if (s[0] < 0 || s[0] > W || s[1] < 0 || s[1] > H) continue;
    if (!vk.includes(k) || !_pose[k] || !_pose[k].arms) { res.caixas.push(`PADIOLA: a ponta da vara na tela sem o carregador ${k}`); continue; }
    const d = Math.hypot(...mTela(k, sd).slice(0, 2).map((v, i) => v - s[i])) / W; if (d > 0.025) res.caixas.push(`PADIOLA: a mão de ${k} a ${(d * 100).toFixed(1)}% da ponta da vara (> 2,5%)`); }
  // (V2 · regra 2) a padiola não SALTA na tela de um quadro para o seguinte do mesmo plano (≤ 5% da largura)
  if (cv) { const q = SPx(CAMA2D.m.position), A = _padAnt135[f - 1]; _padAnt135[f] = { cena: _cena, q };
    if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > 0.05) res.caixas.push(`PADIOLA SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%)`); } }
  // (V3 · pedido "olhos fechados, como dormindo"; "o menino senta e começa a falar") o jovem na padiola: os olhos FECHADOS antes de 29,45 (depois de "levanta"), ABERTOS depois de 29,6;
  //   deitado (th ≤ −1,4) antes de _senta.a e sentado (th ≥ −0,1) depois de _senta.b
  if (cv && _cama && !_cama.vazio) { const e = _cama.p.e;
    if (_t < 29.45 && !FECHA135.includes(e)) res.caixas.push(`JOVEM: os olhos abertos antes de "levanta" ('${e}')`);
    if (_t >= 29.6 && FECHA135.includes(e)) res.caixas.push(`JOVEM: os olhos ainda fechados depois de "levanta" ('${e}')`);
    if (_t < 30.38 && _cama.th > -1.4) res.caixas.push(`JOVEM: levanta o tronco antes de "senta" (th ${_cama.th.toFixed(2)})`);
    if (_t > 30.88 && _cama.th < -0.1) res.caixas.push(`JOVEM: não sentou depois de "senta" (th ${_cama.th.toFixed(2)})`);
    if (['medo', 'choque', 'grita', 'raiva', 'bravo'].includes(e)) res.caixas.push(`JOVEM com a cara '${e}' (regra: nada assustador)`); }
  // (V4 · pedido "luz suave sobre ele") a luz sobre o jovem, declarada (_luzJovem ≥ 0,9), SE VÊ: ganho ≥ 40 de luminância num bloco (o deltaPool de 127)
  if (_luzJovem && _luzJovem.o >= 0.9 && cv) { const g = deltaPool('p') + 0; res.luzJovemDelta = Math.round(g); if (g < 40) res.caixas.push(`LUZ sobre o jovem declarada e quase invisível (ganho ${g.toFixed(0)} < 40)`); }
  // (V5 · pedido "encosta no esquife") a mão de Jesus que ENCOSTA está DESENHADA na borda da padiola: ≤ 3% da largura, depois de 'desde'
  if (_encosta && _t >= _encosta.desde && vk.includes(_encosta.k) && _pose[_encosta.k] && _pose[_encosta.k].arms) { const s = SPx(_encosta.P), m = mTela(_encosta.k, _encosta.sd);
    const d = Math.hypot(m[0] - s[0], m[1] - s[1]) / W; if (d > 0.03) res.caixas.push(`ENCOSTA: a mão de ${_encosta.k} a ${(d * 100).toFixed(1)}% da padiola (> 3%)`); }
  // (V6 · pedido "quem carrega para") depois de "para" (T_S2) os carregadores e a padiola PARADOS
  if (_t >= T_S2 && padX(_t) !== padX(T_S2)) res.caixas.push('PADIOLA anda depois de "para"');
  // (V7 · pedido "pela mão") as MÃOS DADAS declaradas se tocam no DESENHO: ≤ 3% da largura
  if (_maosDadas) for (const [a, sa, b, sb] of _maosDadas.pares) { if (!vk.includes(a) || !vk.includes(b) || !_pose[a].arms || !_pose[b].arms) { res.caixas.push(`MÃOS DADAS ${a}–${b} com alguém fora do quadro`); continue; }
    const p = mTela(a, sa), q = mTela(b, sb), d = Math.hypot(p[0] - q[0], p[1] - q[1]) / W; if (d > 0.03) res.caixas.push(`MÃOS DADAS ${a}–${b} a ${(d * 100).toFixed(1)}% (> 3%)`); }
  // (V8 · pedido "a notícia corre pela Judeia" · W1) quem leva a notícia (_corre) ANDA de verdade (≥ 0,8 m/s no chão) e a câmera que acompanha é MAIS LENTA que eles (≤ 0,9 da velocidade)
  if (_corre) { const dt = 1 / 30, sp = _camSpec; sp.f(_t - dt); const c0 = cam.position.clone(); sp.f(_t + dt); const c1 = cam.position.clone(); sp.f(_t); const vc = c0.distanceTo(c1) / (2 * dt);
    for (const k of _corre.ks) { const a = ONDEp(k, _t - dt), b = ONDEp(k, _t + dt), v = Math.hypot(b[0] - a[0], b[1] - a[1]) / (2 * dt);
      if (v < 0.8) res.caixas.push(`NOTÍCIA: ${k} anda a ${v.toFixed(2)} m/s (< 0,8)`); else if (vc > 0.9 * v) res.caixas.push(`NOTÍCIA: a câmera (${vc.toFixed(2)} m/s) mais rápida que 0,9 de ${k} (${v.toFixed(2)} m/s: W1)`); } }
  // (V8b · revisão 1, regra 38) e NA TELA: com a câmera FIXA do plano (a mesma posição no começo e no fim), quem leva a notícia se desloca ≥ 1/3 da largura (0,667 em NDC)
  //   entre o começo e o fim do plano (medido com as posições do chão projetadas pela câmera do quadro)
  if (_corre && _corre.a !== undefined) { const sp = _camSpec; sp.f(_corre.a); const ca = cam.position.clone(); sp.f(_corre.b - 1e-3); const cb = cam.position.clone(); sp.f(_t);
    if (ca.distanceTo(cb) > 1e-3) res.caixas.push(`NOTÍCIA: a câmera ANDA no plano (${ca.distanceTo(cb).toFixed(2)} m): tem de ser FIXA`);
    for (const k of _corre.ks) { const A = ONDEp(k, _corre.a), B = ONDEp(k, _corre.b - 1e-3), d = Math.abs(proj(B[0], 1.0, B[1])[0] - proj(A[0], 1.0, A[1])[0]);
      if (d < 0.667) res.caixas.push(`NOTÍCIA: ${k} anda só ${(d / 2 * 100).toFixed(0)}% da largura NA TELA (< 33%)`); } }
  // (V9 · pedido "tomada de temor... um grande profeta") o TEMOR é reverente: nada de medo, susto, riso ou sorriso
  if (_temor) for (const k of _temor.ks) { const po = _pose[k]; if (!po || !vk.includes(k)) continue;
    if (['medo', 'choque', 'grita', 'alegre', 'falaAlegre', 'ri', 'riso', 'raiva', 'bravo'].includes(po.e)) res.caixas.push(`TEMOR: ${k} com a cara '${po.e}' (reverência, não medo nem riso)`); }
  // ——— [135 · revisão 1] ———
  // (V10 · regras 195/186) a CABEÇA DO JOVEM DESENHADO na padiola entra na checagem das cabeças pelo desenho: o contorno dela (a mesma elipse do cartão: (300, 274),
  //   178 × 146 unidades, girada com o tronco) projetado na tela, com um vão ≥ 1% da largura até o contorno da cabeça de QUALQUER cartão visível, em todo quadro
  if (cv && _cama && !_cama.vazio) { const E = cabecaCamaTela(), Pp = v => [(v[0] + 1) / 2 * W, (1 - v[1]) / 2 * H];
    for (const [k] of vis) { if ((_pose[k] || {}).luz) continue; const C = cabecaTela(k); if (!C || C.q[2] >= 1) continue; const dx = C.px[0] - E.c[0], dy = C.px[1] - E.c[1], d = Math.hypot(dx, dy);
      const rE = rrRot(E, dx / Math.max(d, 1e-6), dy / Math.max(d, 1e-6)), c = dx / Math.max(d, 1e-6), s = dy / Math.max(d, 1e-6), rC = 1 / Math.sqrt((c * c) / (C.ax * C.ax) + (s * s) / (C.ay * C.ay)), vao = d - rE - rC;
      if (vao < 0.01 * W) res.caixas.push(`CABEÇA DO JOVEM (desenhado na padiola) e a de ${k} com vão de ${vao.toFixed(0)} px (< ${(0.01 * W).toFixed(0)} px = 1% da largura) [regras 195/186]`); } }
  // (V11 · regras 7/63/178/196) "o menino SENTA": sentado (th ≥ −0,1, ainda no tampo), o TOPO da cabeça desenhada subiu ≥ 15% da altura da TELA em relação ao mesmo desenho
  //   deitado (th −1,47, a mesma câmera), ele ocupa ≥ 25% da altura (do topo da cabeça ao quadril) e, no plano todo, o TAMPO (o assento) fica inteiro a ≥ 5% das bordas
  if (_senta && cv && _cama && !_cama.vazio) { const tampo = [[CAMA_OX + 140, 1240], [CAMA_OX + 2460, 1240], [CAMA_OX + 220, 1880], [CAMA_OX + 2380, 1880]].map(([x, y]) => SPx(ptAdereco(CAMA2D, x, y)));
    if (tampo.some(([x, y]) => x < 0.05 * W || x > 0.95 * W || y < 0.05 * H || y > 0.95 * H)) res.caixas.push(`SENTA: o tampo da padiola (o assento) cortado ou a < 5% da borda (regra 63)`);
    if (_cama.th >= -0.1 && (_cama.ki || 0) < 0.01) { const topo = (th, ki) => Math.min(...elipseCama(th, ki).map(P => SPx(P)[1])), y0 = topo(-1.47, 0), y1 = topo(_cama.th, 0), yq = SPx(ptAdereco(CAMA2D, ...camaPx(300, 700, _cama.th, 0)))[1];
      res.sentaMed = [+((y0 - y1) / H).toFixed(3), +((yq - y1) / H).toFixed(3)];
      if ((y0 - y1) / H < 0.15) res.caixas.push(`SENTA: a cabeça do jovem sobe só ${((y0 - y1) / H * 100).toFixed(0)}% da altura da tela (< 15%: regra 63)`);
      if ((yq - y1) / H < 0.25) res.caixas.push(`SENTA: o jovem sentado ocupa só ${((yq - y1) / H * 100).toFixed(0)}% da altura (< 25%: regra 7)`); } }
  // (V12 · regra 62) a PADIOLA INTEIRA: num plano que a declara (_padInteira) as duas pontas das varas ficam a ≥ 5% das bordas; e em "carregando o esquife" (13,36–13,97)
  //   ela PRECISA estar inteira (com os dois carregadores: a V1)
  if (cv && (_padInteira || (_t >= 13.36 && _t < 13.97))) { const ps = [[40, 1820], [CAMA_W - 40, 1820]].map(([x, y]) => SPx(ptAdereco(CAMA2D, x, y)));
    if (!_padInteira || ps.some(([x, y]) => x < 0.05 * W || x > 0.95 * W || y < 0.05 * H || y > 0.95 * H)) res.caixas.push(`ESQUIFE NÃO INTEIRO: as pontas das varas em x ${ps.map(p => (p[0] / W * 100).toFixed(0) + '%').join(' e ')} (≥ 5% das bordas: regra 62)`); }
  if (!cv && _t >= 13.36 && _t < 13.97) res.caixas.push('ESQUIFE fora do quadro em "carregando o esquife" (regra 62)');
  // (V13 · regras 70/166/8/188) nenhuma BARRA da padiola (as varas e a borda de madeira da tábua) sobre o TRONCO de um cartão entre o QUEIXO e o CINTO: pelo DESENHO (o alfa do desenho da padiola, na frente,
  //   no raio da câmera até cada ponto do tronco desenhado do cartão) — "Jesus carregando uma caixa" / a vara como corrimão no peito
  if (cv) for (const [k] of vis) { const n = troncoCoberto(k); if (n > 0) res.caixas.push(`BARRA da padiola (vara/borda da tábua) sobre o TRONCO de ${k} entre o queixo e o cinto (${n} pontos do desenho: regras 70/166)`); }
  // (V14 · regras 166/8/188) "ENCOSTA NO ESQUIFE": a mão de quem encosta APARECE: a parte do desenho da mão que não fica atrás da padiola tem o diâmetro equivalente ≥ 1,5% da largura
  if (_encosta && _t >= _encosta.desde && vk.includes(_encosta.k)) { const dm = maoVisivelPx(_encosta.k, _encosta.sd); res.encostaVis = +(dm / W * 100).toFixed(2);
    if (dm < 0.015 * W) res.caixas.push(`ENCOSTA: a mão de ${_encosta.k} quase escondida pela padiola (${(dm / W * 100).toFixed(1)}% < 1,5% da largura à vista)`);
    // (V14b · revisão "o toque escondido") a mão do toque fica INTEIRA à vista: ≥ 80% dos pontos do desenho da mão na frente da padiola (meia mão atrás da borda não lê como toque)
    const fr = maoVisivelFr(_encosta.k, _encosta.sd); res.encostaFr = +fr.toFixed(3); if (fr < ENCOSTA_FR) res.caixas.push(`ENCOSTA: só ${(fr * 100).toFixed(0)}% da mão de ${_encosta.k} à vista (< ${(ENCOSTA_FR * 100).toFixed(0)}%: o toque escondido atrás da borda da padiola)`); }
  // ——— [135 · retomada da revisão] ———
  // (V15 · regras 186/117/195, bloqueante 1 "uma cabeça EM CIMA da outra") nenhuma cabeça DESENHADA fica LOGO ACIMA de outra na tela: com os contornos sobrepostos na
  //   horizontal em mais da metade (|dx| < metade da soma das meias-larguras) e o vão vertical entre o queixo de cima e o topo de baixo menor que a altura de uma cabeça
  //   (a média das duas). Vale para TODO par de cartões com a cabeça na tela e para a cabeça do jovem desenhada na padiola quando ele se ergue (o totem de cabeças,
//   mesmo sem encostar)
  { const hs = []; for (const [k] of vis) { if ((_pose[k] || {}).luz) continue; const C = cabecaTela(k); if (C && C.q[2] < 1 && Math.abs(C.q[0]) < 1 && Math.abs(C.q[1]) < 1) hs.push([k, C.px[0], C.px[1], C.ax, C.ay]); }
    if (cv && _cama && !_cama.vazio && _cama.th > -1.0) { const E = cabecaCamaTela();   /* (a cabeça desenhada entra quando ela SOBE: o sentar do 10; deitado, rente ao tampo, é a cabeça do esquife) */ hs.push(['jovem (padiola)', E.c[0], E.c[1], Math.max(Math.abs(E.a[0]), Math.abs(E.b[0])), Math.max(Math.abs(E.a[1]), Math.abs(E.b[1]))]); }
    for (let i = 0; i < hs.length; i++) for (let j = 0; j < hs.length; j++) { if (i === j) continue; const A = hs[i], B = hs[j]; if (A[2] >= B[2]) continue;   // A em cima (y menor)
      const dx = Math.abs(A[1] - B[1]), vao = (B[2] - B[4]) - (A[2] + A[4]), hh = A[4] + B[4];
      if (dx < CAB_SOBRE * (A[3] + B[3]) && vao < hh) res.caixas.push(`CABEÇA SOBRE CABEÇA: ${A[0]} logo acima de ${B[0]} (sobreposição horizontal ${(dx / (A[3] + B[3])).toFixed(2)} < ${CAB_SOBRE} da soma das larguras, vão ${vao.toFixed(0)} px < ${hh.toFixed(0)} px) [regras 186/117]`); } }
  // (V16 · regras 113/156, bloqueante 8 "a rua esvazia") o ÚLTIMO plano de um lugar (_fimLugar) traz TODOS os que foram vistos ali: cada um visível e inteiro no quadro
  //   (os quatro cantos do desenho, u 80–520 e v 150–960, dentro da tela), e a padiola (o objeto do lugar) inteira, a ≥ 5% das bordas
  if (_fimLugar) { for (const k of _fimLugar.ks) { if (!cards[k] || !cards[k].m.visible) { res.caixas.push(`RUA VAZIA: ${k}, visto antes neste lugar, fora do último plano (regras 113/156)`); continue; }
      let fora = false; for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora = true; }
      if (fora) res.caixas.push(`RUA VAZIA: ${k} cortado pela borda no último plano do lugar (regras 113/156)`); }
    if (_fimLugar.padiola) { if (!cv) res.caixas.push('RUA VAZIA: a padiola, vista antes neste lugar, fora do último plano'); else { const ps = [[40, 1240], [CAMA_W - 40, 1240], [40, 1880], [CAMA_W - 40, 1880]].map(([x, y]) => SPx(ptAdereco(CAMA2D, x, y)));
      if (ps.some(([x, y]) => x < 0.05 * W || x > 0.95 * W || y < 0.05 * H || y > 0.95 * H)) res.caixas.push('RUA VAZIA: a padiola cortada ou a < 5% da borda no último plano'); } } }
  // ——— [135 · revisão 2] ———
  // (V17 · regras 2/81, bloqueante "de sentado a de pé só pelo corte") a POSE do jovem (deitado / sentado / de pé) é a MESMA dos dois lados de um corte: pelo DESENHO na
  //   padiola (th ≤ −0,5 deitado; th > −0,5 sentado, de pé se já ergueu: ki ≥ 0,99) ou pelo CARTÃO (o quadril abaixo da altura de quem está de pé: posição y < −0,11 m,
  //   sentado no tampo; senão de pé). Mudar de pose se vê ACONTECENDO, dentro de um plano
  { const cj = cards.jovem, est = cv && _cama && !_cama.vazio ? (_cama.th <= -0.5 ? 'deitado' : (_cama.ki || 0) >= 0.99 ? 'de pé' : 'sentado') : cj && cj.m.visible ? (cj.m.position.y < -0.11 ? 'sentado' : 'de pé') : null;
    const A = _jovAnt135[f - 1]; _jovAnt135[f] = { cena: _cena, est };
    if (A && A.cena !== _cena && A.est && est && A.est !== est) res.caixas.push(`POSE do jovem salta no corte ${A.cena} → ${_cena} (${A.est} → ${est}: levantar/sentar se vê acontecendo, regras 2/81)`); }
}
// (V14b) a FRAÇÃO da mão desenhada de k (lado sd) que fica na frente da padiola (pontos do desenho da mão, raio 26 unidades)
function maoVisivelFr(k, sd) { const c = cards[k], q = c.q, [mu, mv] = bracoPos(_pose[k].arms, sd).mao; let n = 0, tot = 0;
  for (let dv = -26; dv <= 26; dv += 2) for (let du = -26; du <= 26; du += 2) { if (du * du + dv * dv > 26 * 26) continue; const a = c.g.getImageData(Math.round((mu + du + 100) * q), Math.round((mv + dv) * q), 1, 1).data[3]; if (a < 128) continue;
    tot++; if (!atrasDaPadiola(poseCartao(k, mu + du, mv + dv))) n++; } return tot ? n / tot : 0; }
const ENCOSTA_FR = 0.8, CAB_SOBRE = 0.5;
// ——— [135 · revisão 1] ferramentas das regras V10–V14 (a padiola DESENHADA medida no desenho) ———
// os pontos (mundo) do contorno da cabeça do jovem desenhado (a elipse do cartão em (300, 274), 178 × 146 unidades) para o ângulo th e o erguer ki
const elipseCama = (th, ki) => Array.from({ length: 24 }, (_, i) => { const a = i / 24 * 2 * Math.PI; return ptAdereco(CAMA2D, ...camaPx(300 + 178 * Math.cos(a), 274 + 146 * Math.sin(a), th, ki)); });
// a cabeça desenhada na tela: o centro e os dois semi-eixos (vetores em px), para o raio na direção (c, s)
function cabecaCamaTela() { const th = _cama.th, ki = _cama.ki || 0, P = (u, v) => SPx(ptAdereco(CAMA2D, ...camaPx(u, v, th, ki))), c = P(300, 274), a = P(478, 274), b = P(300, 128);
  return { c, a: [a[0] - c[0], a[1] - c[1]], b: [b[0] - c[0], b[1] - c[1]] }; }
const rrRot = (E, c, s) => { const la = Math.hypot(...E.a), lb = Math.hypot(...E.b), ua = [E.a[0] / la, E.a[1] / la], x = c * ua[0] + s * ua[1], y = -c * ua[1] + s * ua[0]; return 1 / Math.sqrt((x * x) / (la * la) + (y * y) / (lb * lb)); };
// o ponto W (mundo) fica ATRÁS de um pixel opaco do desenho da padiola? (o raio da câmera até W cruza o plano da padiola antes de W, num pixel com alfa > 128)
function atrasDaPadiola(Wp, soBarra = false) { const A = CAMA2D, C = cam.position, d = Wp.clone().sub(C), L = d.length(); d.normalize(); const n = cam.getWorldDirection(V3(0, 0, 0)), den = n.dot(d); if (den < 1e-6) return false;
  const s = n.dot(A.m.position.clone().sub(C)) / den; if (s <= 0 || s >= L - 0.02) return false; const Pl = A.m.worldToLocal(C.clone().addScaledVector(d, s)), px = Math.round(Pl.x / A.pxm + A.wpx / 2), py = Math.round(A.hpx / 2 - Pl.y / A.pxm);
  if (px < 0 || py < 0 || px >= A.wpx || py >= A.hpx || (soBarra && (py < 1760 || py > 1900))) return false; return A.g.getImageData(px, py, 1, 1).data[3] > 128; }
// quantos pontos do TRONCO desenhado de k (u 200–400, do queixo v 452 ao cinto v 627) ficam atrás de uma BARRA da padiola (a faixa horizontal de madeira:
//   as varas e a borda da tábua, y 1760–1900 do desenho)
function troncoCoberto(k) { const c = cards[k], q = c.q; let n = 0; for (let v = 452; v <= 627; v += 25) for (let u = 200; u <= 400; u += 25) { const a = c.g.getImageData(Math.round((u + 100) * q), Math.round(v * q), 1, 1).data[3]; if (a < 128) continue;
  if (atrasDaPadiola(poseCartao(k, u, v), true)) n++; } return n; }
// o diâmetro equivalente (px da tela) da parte À VISTA da mão desenhada de k (lado sd): a área dos pontos do desenho da mão (raio 26 unidades) que não ficam atrás da padiola
function maoVisivelPx(k, sd) { const c = cards[k], q = c.q, [mu, mv] = bracoPos(_pose[k].arms, sd).mao, pu = Math.hypot(...[0, 1].map(i => SPx(poseCartao(k, mu + 1, mv))[i] - SPx(poseCartao(k, mu, mv))[i])); let n = 0;
  for (let dv = -26; dv <= 26; dv += 2) for (let du = -26; du <= 26; du += 2) { if (du * du + dv * dv > 26 * 26) continue; const a = c.g.getImageData(Math.round((mu + du + 100) * q), Math.round((mv + dv) * q), 1, 1).data[3]; if (a < 128) continue;
    if (!atrasDaPadiola(poseCartao(k, mu + du, mv + dv))) n++; } return 2 * Math.sqrt(n * 4 * pu * pu / Math.PI); }
// (ferramenta de conferência, só leitura: o estado de um instante já desenhado, para a construção dos planos)
window.DBGPAD135 = () => { const f = P => P && [...SPx(P).map(Math.round), +P.x.toFixed(2), +P.z.toFixed(2)]; return { cena: _cena, PE: _padiola && f(_padiola.PE), PD: _padiola && f(_padiola.PD), cam: cam.position.toArray().map(v => +v.toFixed(2)), cama: [CAMA2D.m.position.x, CAMA2D.m.position.z].map(v => +v.toFixed(2)) }; };
window.DBG135 = () => { const o = { cena: _cena, cam: cam.position.toArray().map(v => +v.toFixed(2)), alvo: _alvo ? _alvo.toArray().map(v => +v.toFixed(2)) : null, cards: {} };
  for (const k in cards) { const m = cards[k].m; if (!m.visible) continue; const q = m.position.clone().project(cam); o.cards[k] = [+m.position.x.toFixed(2), +m.position.z.toFixed(2), +q.x.toFixed(2)]; }
  o.cama = CAMA2D.m.visible ? [CAMA2D.m.position.toArray().map(v => +v.toFixed(2)), +CAMA2D.m.position.clone().project(cam).x.toFixed(2)] : '-'; return o; };
window.DBGVIS135 = ks => { const spec = _camSpec, out = []; for (const tt of [0, 1, 2, 3, 4, 5, 6].map(i => i < 6 ? spec.a + (spec.b - spec.a) * i / 6 : spec.b - 1e-3)) { spec.f(tt); const Rr = camR();
    for (const k of ks) { const [x, z] = ONDEp(k, tt); const pts = []; for (const y of [0.6, 1.34]) for (const s of [-1, 1]) { const q = proj(x + Rr.x * 0.5 * s, y, z + Rr.z * 0.5 * s); pts.push(q.map(v => +v.toFixed(2))); }
      out.push([+tt.toFixed(2), k, +x.toFixed(2), +z.toFixed(2), JSON.stringify(pts)]); } } spec.f(_t); return out; };
window.DBGCAB135 = k => { const pts = pixelsCabelo(k), po = _pose[k]; const m = [-1, 1].map(sd => { const [u, v] = bracoPos(po.arms, sd).mao, Hm = poseCartao(k, u, v), q = proj(Hm.x, Hm.y, Hm.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, u, v]; });
  const near = m.map(([hx, hy]) => { let b = null, dm = 1e9; for (const p of pts) { const d = (p[0] - hx) ** 2 + (p[1] - hy) ** 2; if (d < dm) { dm = d; b = p; } } return [b, Math.sqrt(dm)]; });
  let ymax = 0; for (const p of pts) ymax = Math.max(ymax, p[1]); return { n: pts.length, ymax, m, near }; };
window.DBGMAP135 = k => { const c = cards[k], D = ELENCO[k], q = c.q, cores = [D.cabelo, D.barba, D.capuz, D.turbante].filter(Boolean).map(h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; }); const rows = {};
  for (let v = 40; v < 700; v += (v < 470 ? 20 : 4)) { const us = []; for (let u = 20; u < 580; u += 4) { const d = c.g.getImageData(Math.round((u + 100) * q), Math.round(v * q), 1, 1).data; if (d[3] < 200) continue; if (cores.some(([r, g, b]) => Math.abs(d[0] - r) <= 10 && Math.abs(d[1] - g) <= 10 && Math.abs(d[2] - b) <= 10)) us.push(u); } if (us.length) rows[v] = [Math.min(...us), Math.max(...us), us.length]; }
  const po = _pose[k]; return { rows, maos: [-1, 1].map(sd => bracoPos(po.arms, sd).mao) }; };
window.DBGARM135 = (k, sd) => { const b = bracoPos(_pose[k].arms, sd), P = cards[k].m.position; return { sh: b.sh.map(Math.round), cot: b.cot.map(Math.round), mao: b.mao.map(Math.round), pos: [P.x, P.y, P.z].map(v => +v.toFixed(3)), s: cards[k].m.scale.x }; };
window.DBGEVAL135 = e => eval(e);
