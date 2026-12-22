// ═════════ [145] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   AL o "longe" aponta LONGE (regra 173: cotovelo abaixo do ombro, ombro → mão ≤ 30° da horizontal, a mão ≥ 5% da borda, a palma aberta: de 139) · LV Natanael LEVANTA
//   (o topo da cabeça sobe ≥ 15% do corpo: de 139) · CO a CORRIDA de Filipe cruza ≥ 1/3 da largura com câmera fixa (regra 10) · P6 a pele de Natanael e de Filipe na faixa
//   dos outros · E9 Jesus sem sorriso de olhos fechados nem sorriso de canto; Natanael e Filipe nunca de olhos fechados (lição: "sorriso de olho fechado lê presunçoso/
//   sonolento") · DS o "desconfiado" de Natanael nunca lê bravo, debochado nem sonolento (nada da família raiva, nada de 'confuso'/'sorrisoFalso'/'disfarca', cabeça
//   tombada ≤ 4°) · VC "vira a chave": depois de "vira" o rosto é de ESPANTO (família choque, sem raiva); depois da troca, a REVERÊNCIA: de joelhos, mãos postas, o rosto
//   ERGUIDO, olhos abertos, sem sorriso · FG a FIGUEIRA lê ÁRVORE FRONDOSA (copa ≥ 1,2× mais larga que alta na tela, o tronco à vista abaixo dela ≥ 30% da altura da árvore)
//   · CA o "céu aberto": o feixe acende sobre JESUS (o eixo dentro da meia-largura do cartão dele; os outros FORA do feixe: regra 80), a poça pousa, os ANJOS (cartões de luz com asas; o MEIO do desenho)
//   ficam a ≤ 1× a meia-largura do cartão de Jesus do eixo [rev 2: era 1,5×; agora o MESMO limite da regra 80 para o eixo do feixe] e onde o feixe soma ≥ 40 (medido no pixel) [rev 1], longe do contorno de qualquer cabeça (≥ 0,5 raio:
//   regras 13/125 — nada de auréola), SOBEM e DESCEM ≥ 10% da altura da tela; toda peça de luz tem ALFA ZERO em toda a borda do quad (regra 140); [rev 1] nenhum pixel
//   em BRANCO NEUTRO onde a luz soma (regras 28/107) e a borda do feixe sem VINCO (a luz somada parte suave e sobe em ≥ 60 px: regra 140)
const ORA_V = [490, 520], ORA_ANG = 30, ORA_JUNTAS = 60, ORA_KMIN = 0.5, CONFISSAO_ALT = 0.40;   // [rev 1 da v146] as mãos postas e a confissão de perto (ver a REVERÊNCIA)
const APONTA_ANG = 30, APONTA_BORDA = 0.05, LEVANTA_MIN = 0.15, CORRE_MIN = 1 / 3, CABECA_TOMBA = 4, COPA_RAZAO = 1.2, TRONCO_VIS = 0.30, ANJO_FOLGA = 0.5, ANJO_SOBE = 0.10, ANJO_EIXO = 1.0, ANJO_GANHO = 40;   // [rev 2] cada risco a ≤ 1× a meia-largura do cartão de Jesus do eixo, onde o feixe soma ≥ 40
const _lv145 = {}, _co145 = {}, _an145 = {};
const E_PROIBE145 = /^(serenoSorri|sorri|ri$|risada|happy|ternura|sorrisoFalso|disfarca)/;
const DEBOCHE145 = ['confuso', 'falaConfuso', 'sorrisoFalso', 'disfarca'];
// [rev 1 da v146 · regra 140, "vinco vertical na borda do feixe"] a LUZ SOMADA pelo feixe (o quadro com as peças do feixe menos o quadro sem elas; sem os cartões, os riscos
//   e a poça nas duas vezes), em faixas de 32 linhas de 48 em 48 px, do alto do quadro até 20 px acima do topo da cabeça de quem recebe, só onde o feixe soma ≥ 60 no
//   pico. Em cada faixa, o perfil normalizado n(x) = luz/pico (média das 32 linhas, suavizado em 5 px), de cada lado do eixo, de FORA para DENTRO, a partir de onde ele
//   passa de 2% do pico: (1) a inclinação de PARTIDA (os 4 px seguintes) ≤ FEIXE_RAMPA_INI/px; (2) a subida até 90% do pico dura ≥ FEIXE_RAMPA_PX px; (3) a partida é
//   SUAVE: ≤ FEIXE_RAMPA_SUAVE × a inclinação média da subida (um degradê LINEAR parte na inclinação média, 1×, e faz a quina = o vinco; smoothstep/gaussiano partem
//   de ~0). Devolve o pior caso de cada medida.
const FEIXE_RAMPA_INI = 0.02, FEIXE_RAMPA_PX = 60, FEIXE_RAMPA_SUAVE = 0.7, FEIXE_RAMPA_G = 60;   // G: só as faixas em que o feixe soma ≥ 60 no pico (abaixo disso 1 de luminância já passa de 1,7% do pico e a partida a 2% não se mede). SUAVE: na teoria o smoothstep parte (de 2% do pico) em 0,38× a média da subida e o linear em 1,0×; 0,7 é o meio   // (só as faixas em que o feixe soma ≥ 40 no pico: abaixo disso 1 de luminância já é 2,5% do pico)
function feixeRampa145() { if (!_feixe || !_feixe.ms.length) return null; const gl = R.getContext(), k = _feixe.k, qT = SPx(topoCartao(k)), ax = Math.round(SPx(_feixe.P)[0]);
  const esconde = [...Object.values(cards).map(c => c.m), POCA_H, POMBA180].filter(m => m.visible); esconde.forEach(m => m.visible = false);   // [v185] a POMBA (sprite opaco à frente da luz, como os cartões) não entra na medida da LUZ
  const n = 32, faixas = []; for (let y = 24; y < qT[1] - 20 - n; y += 48) faixas.push(y);
  const ler = () => faixas.map(y => { const b = new Uint8Array(4 * W * n); gl.readPixels(0, H - y - n, W, n, gl.RGBA, gl.UNSIGNED_BYTE, b); return b; });
  R.render(scene, cam); const A = ler(); _feixe.ms.forEach(m => m.visible = false); R.render(scene, cam); const B = ler(); _feixe.ms.forEach(m => m.visible = true);
  esconde.forEach(m => m.visible = true); R.render(scene, cam);
  const out = { ini: 0, px: 1e9, quina: 0, onde: null };
  faixas.forEach((y, j) => { const g = new Float32Array(W); for (let r = 0; r < n; r++) for (let x = 0; x < W; x++) { const i = 4 * (r * W + x); g[x] += (0.299 * (A[j][i] - B[j][i]) + 0.587 * (A[j][i + 1] - B[j][i + 1]) + 0.114 * (A[j][i + 2] - B[j][i + 2])) / n; }
    const s = new Float32Array(W); for (let x = 0; x < W; x++) { let a = 0, c = 0; for (let d = -2; d <= 2; d++) if (x + d >= 0 && x + d < W) { a += g[x + d]; c++; } s[x] = a / c; }
    let G = 0; for (let x = Math.max(0, ax - 40); x < Math.min(W, ax + 40); x++) G = Math.max(G, s[x]); if (G < FEIXE_RAMPA_G) return; const nn = x => s[Math.max(0, Math.min(W - 1, x))] / G;
    for (const sd of [-1, 1]) { let xs = null; for (let x = ax; x >= 0 && x < W && nn(x) >= 0.02; x += sd) xs = x;   // (do eixo para FORA, até o perfil cair abaixo de 2%: um pixel solto lá fora não conta)
      if (xs == null) continue;   // [v185] sem pixel >= 2% a partir do eixo: nada a medir (o guarda original estava DENTRO do comentário e o laço do x9 não terminava); o corte pela borda (xs<=8) continua medido como antes
      const d = -sd, ini = (nn(xs + 4 * d) - nn(xs)) / 4; let x9 = xs; while (Math.abs(x9 - ax) > 0 && nn(x9) < 0.9) x9 += d; const px = Math.abs(x9 - xs);
      // (a PARTIDA medida em posição FRACIONÁRIA — onde o perfil, interpolado entre os pixels, cruza 2% e 90% —: sem o degrau de 1 px a medida varia contínua)
      const xo = xs - d, NF = tt => { const i = Math.floor(tt), f = tt - i; return (1 - f) * nn(xo + i * d) + f * nn(xo + (i + 1) * d); };
      const t0 = (0.02 - nn(xo)) / Math.max(1e-6, nn(xs) - nn(xo)); let i9 = 1; while (i9 < px + 2 && nn(xo + i9 * d) < 0.9) i9++;
      const t9 = (i9 - 1) + (0.9 - nn(xo + (i9 - 1) * d)) / Math.max(1e-6, nn(xo + i9 * d) - nn(xo + (i9 - 1) * d)), q = t9 > t0 ? ((NF(t0 + 4) - 0.02) / 4) / (0.88 / (t9 - t0)) : 9;
      if (ini > out.ini) out.ini = ini; if (px < out.px) out.px = px; if (q > out.quina) { out.quina = q; out.onde = [xs, y + n / 2]; } } });
  return out.px === 1e9 ? null : { ini: +out.ini.toFixed(4), px: out.px, partida: +out.quina.toFixed(3), onde: out.onde }; }
// [rev 1 da v146 · regras 28/107] o feixe NUNCA estoura em BRANCO NEUTRO: no quadro inteiro, os pixels em que a luz de Deus (as peças do feixe, os riscos e a poça)
//   soma ≥ 4 de luminância e que ficam com min ≥ BRANCO_MIN e max − min < BRANCO_COR (branco/ciano sem cor = "sol"); conta e devolve o primeiro
const BRANCO_MIN = 235, BRANCO_COR = 25;
function feixeBranco145() { if (!_feixe) return null; const gl = R.getContext(), luz = [..._feixe.ms, POCA_H].filter(m => m.visible);   // [rev 3] os anjos agora são CARTÕES (não somam luz)
  const A = new Uint8Array(4 * W * H), B = new Uint8Array(4 * W * H); R.render(scene, cam); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, A);
  luz.forEach(m => m.visible = false); R.render(scene, cam); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, B); luz.forEach(m => m.visible = true); R.render(scene, cam);
  let n = 0, um = null, nc = 0, umc = null; for (let i = 0; i < W * H; i++) { const j = 4 * i, r = A[j], g = A[j + 1], b = A[j + 2], mn = Math.min(r, g, b);
    if (0.299 * (r - B[j]) + 0.587 * (g - B[j + 1]) + 0.114 * (b - B[j + 2]) < 4) continue;
    if ((r >= ESTOURO_CANAL) + (g >= ESTOURO_CANAL) + (b >= ESTOURO_CANAL) >= 2) { nc++; if (!umc) umc = [i % W, H - 1 - Math.floor(i / W), r, g, b]; }   // [rev 3] DOIS canais estourados (amarelo 255,255,x; ciano x,255,255)
    if (mn < BRANCO_MIN || Math.max(r, g, b) - mn >= BRANCO_COR) continue; n++; if (!um) um = [i % W, H - 1 - Math.floor(i / W), r, g, b]; }
  return { n, um, nc, umc }; }
// [rev 3 da v146 · regras 13/28/125, "o brilho em volta de Jesus é auréola"] o PERFIL da luz somada pelo feixe NO EIXO (9 px de largura; o quadro com as peças do feixe
//   menos o quadro sem elas, SEM os cartões nas duas vezes; média móvel de 9 linhas), do alto do quadro até o topo da cabeça de quem recebe: o MAIOR ganho na faixa da
//   CABEÇA (do topo até PICO_FAIXA m acima dele, na tela) não pode passar do MAIOR ganho da COLUNA acima dela (um máximo local junto da cabeça = auréola/chama)
const PICO_FAIXA = 0.5, ESTOURO_CANAL = 250;
function feixePico145() { if (!_feixe || !_feixe.ms.length) return null; const gl = R.getContext(), k = _feixe.k, T = topoCartao(k), qT = SPx(T), qF = SPx(V3(T.x, T.y + PICO_FAIXA, T.z)), ax = Math.round(SPx(_feixe.P)[0]);
  const y0 = Math.round(qT[1]), yF = Math.round(qF[1]); if (y0 < 40 || yF < 20) return null;
  const esconde = [...Object.values(cards).map(c => c.m), POMBA180].filter(m => m.visible); esconde.forEach(m => m.visible = false);   // [v185] a pomba fora da medida da luz
  const ler = () => { const b = new Uint8Array(4 * 9 * y0); gl.readPixels(ax - 4, H - y0, 9, y0, gl.RGBA, gl.UNSIGNED_BYTE, b); return b; };
  R.render(scene, cam); const A = ler(); _feixe.ms.forEach(m => m.visible = false); R.render(scene, cam); const B = ler(); _feixe.ms.forEach(m => m.visible = true); esconde.forEach(m => m.visible = true); R.render(scene, cam);
  const g = new Float32Array(y0); for (let r = 0; r < y0; r++) { let v = 0; for (let c = 0; c < 9; c++) { const i = 4 * (r * 9 + c); v += 0.299 * (A[i] - B[i]) + 0.587 * (A[i + 1] - B[i + 1]) + 0.114 * (A[i + 2] - B[i + 2]); } g[r] = v / 9; }   // r = 0: a linha do topo da cabeça (y0), subindo
  const s = r => { let v = 0, c = 0; for (let d = -4; d <= 4; d++) if (r + d >= 0 && r + d < y0) { v += g[r + d]; c++; } return v / c; };
  const nb = y0 - yF; let cab = -1e9, onde = 0, col = -1e9; for (let r = 4; r < y0 - 8; r++) { const v = s(r); if (r <= nb) { if (v > cab) { cab = v; onde = y0 - r; } } else if (v > col) col = v; }
  return { cab: +cab.toFixed(1), col: +col.toFixed(1), y: onde, x: ax }; }
// [rev 1 da v146] o quanto o FEIXE soma (sem os riscos, sem os cartões) no ponto de cada risco visível (8×8 px): o menor
function anjoGanho145() { if (!_feixe || !_anjos145) return null; const ens = _anjos145.ms.filter(e => e.m.visible); if (!ens.length) return null;   // [rev 3] no MEIO de cada anjo (cartão de luz)
  const gl = R.getContext(), es = Object.values(cards).map(c => c.m).filter(m => m.visible), pts = ens.map(e => SPx(anjoCentro145(e))), n = 8, bb = new Uint8Array(4 * n * n);
  const lum = q => { gl.readPixels(Math.round(q[0]) - n / 2, H - Math.round(q[1]) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let v = 0; for (let i = 0; i < bb.length; i += 4) v += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return v / (n * n); };
  es.forEach(m => m.visible = false); R.render(scene, cam); const a = pts.map(lum); _feixe.ms.forEach(m => m.visible = false); R.render(scene, cam); const b = pts.map(lum);
  _feixe.ms.forEach(m => m.visible = true); es.forEach(m => m.visible = true); R.render(scene, cam);
  let mn = 1e9, onde = null; a.forEach((v, i) => { if (v - b[i] < mn) { mn = v - b[i]; onde = pts[i]; } }); return { g: +mn.toFixed(1), onde: onde.slice(0, 2).map(v => Math.round(v)) }; }
// a maior opacidade (0..255) da TEXTURA de um quad de luz na BORDA (as 4 linhas de fora do canvas)
function bordaAlfa145(m) { const im = m.material.map && m.material.map.image; if (!im || !im.getContext) return 0; const w = im.width, h = im.height, d = im.getContext('2d').getImageData(0, 0, w, h).data; let mx = 0;
  for (let x = 0; x < w; x++) for (const y of [0, h - 1]) mx = Math.max(mx, d[4 * (y * w + x) + 3]);
  for (let y = 0; y < h; y++) for (const x of [0, w - 1]) mx = Math.max(mx, d[4 * (y * w + x) + 3]);
  return mx; }
function auditoria145(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (AL · regra 173, de 139) cotovelo abaixo do ombro, a linha ombro → mão a ≤ 30° da horizontal, a mão ≥ 5% da borda do quadro, a palma aberta
  if (_apontaLonge && visK(_apontaLonge.k)) { const { k, sd } = _apontaLonge, po = _pose[k], b = bracoPos(po.arms, sd), ang = Math.abs(Math.atan2(b.sh[1] - b.mao[1], Math.abs(b.mao[0] - b.sh[0]))) * 180 / Math.PI, q = SPx(maoW(k, sd));
    res.aponta = +ang.toFixed(1);
    if (b.cot[1] < b.sh[1]) res.caixas.push(`APONTA: o cotovelo de ${k} acima do ombro (regra 173)`);
    if (ang > APONTA_ANG) res.caixas.push(`APONTA: o braço de ${k} a ${ang.toFixed(0)}° da horizontal (> ${APONTA_ANG}°: regra 173)`);
    if (Math.min(q[0], W - q[0]) / W < APONTA_BORDA) res.caixas.push(`APONTA: a mão de ${k} a ${(Math.min(q[0], W - q[0]) / W * 100).toFixed(2)}% da borda (< 5%)`);
    if (po.concha !== (sd < 0 ? 'e' : 'd')) res.caixas.push(`APONTA: ${k} sem a palma aberta (nunca o dedo)`); }
  // (LV · de 139) do 1º quadro de joelhos ao fim, o topo da cabeça sobe ≥ 15% da altura do corpo na tela (pés → topo de pé)
  if (_levanta145 && visK(_levanta145.k)) { const k = _levanta145.k, yT = SPx(topoCartao(k))[1];
    if (_t <= _levanta145.a + 1e-6 && _lv145[_cena] === undefined) _lv145[_cena] = yT;
    if (_t >= _levanta145.b && _lv145[_cena] !== undefined) { const alt = Math.abs(SPx(poseCartao(k, 300, 975))[1] - SPx(poseCartao(k, 300, 150))[1]) || 1, g = (_lv145[_cena] - yT) / alt; res.levanta = +g.toFixed(3);
      if (g < LEVANTA_MIN) res.caixas.push(`LEVANTA: a cabeça de ${k} sobe só ${(g * 100).toFixed(1)}% do corpo (< 15%)`); } }
  // (CO · regra 10) a corrida com câmera FIXA: no fim, Filipe cruzou ≥ 1/3 da largura NA TELA (o ponto de partida projetado com a câmera do quadro)
  if (_corre145 && visK(_corre145.k)) { const k = _corre145.k, x = SPx(cards[k].m.position)[0], x0 = SPx(V3(_corre145.x0[0], cards[k].m.position.y, _corre145.x0[1]))[0];
    if (_corre145.ka >= 0.999) { const g = Math.abs(x - x0) / W; res.corre = +g.toFixed(3); if (g < CORRE_MIN) res.caixas.push(`CORRIDA: ${k} cruza só ${(g * 100).toFixed(1)}% da largura (< 33%: regra 10)`); } }
  // (CO2 · regra 10) a TRAVESSIA andando de 08a, também com câmera FIXA: no último quadro do plano, Natanael cruzou ≥ 1/3 da largura NA TELA desde o ponto de partida
  if (_anda145 && visK(_anda145.k) && _anda145.fim) { const k = _anda145.k, x = SPx(cards[k].m.position)[0], x0 = SPx(V3(_anda145.x0[0], cards[k].m.position.y, _anda145.x0[1]))[0], g = Math.abs(x - x0) / W;
    res.anda = +g.toFixed(3); if (g < CORRE_MIN) res.caixas.push(`TRAVESSIA: ${k} cruza só ${(g * 100).toFixed(1)}% da largura (< 33%: regra 10)`); }
  // (P6 · "ninguém marcado por cor de pele") a pele de Natanael e de Filipe a ≤ 30 de luminância da média dos outros
  { const outros = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda', 'servo', 'colega'].map(k => lumHex(ELENCO[k].pele)), med = outros.reduce((a, b) => a + b, 0) / outros.length;
    for (const k of ['natanael', 'filipe']) { const d = lumHex(ELENCO[k].pele) - med; if (Math.abs(d) > PELE_FAIXA) res.caixas.push(`PELE de ${k} fora da faixa (${d.toFixed(1)}: > ${PELE_FAIXA})`); } }
  // (E9 · lições "sorriso de olho fechado lê presunçoso/sonolento") Jesus: nada de olhos fechados nem sorriso de canto; Natanael e Filipe: nunca de olhos fechados
  for (const k of ['jesus', 'natanael', 'filipe']) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || '';
    if (FECHA.includes(e) || E_PROIBE145.test(e)) res.caixas.push(`EXPRESSÃO de ${k} proibida ('${e}': olhos abertos, nada de sorriso presunçoso/sonolento)`); }
  // (DS · "desconfiado não pode ler bravo nem presunçoso") enquanto Natanael desconfia (do 1º quadro até "vira a chave"): nada de raiva, deboche nem cabeça tombada
  if (visK('natanael') && _t < CHAVE_T[0]) { const po = _pose.natanael, e = po.e || '';
    if (FAMILIA(e) === 'raiva' || RAIVA.includes(e)) res.caixas.push(`DESCONFIADO BRAVO: natanael com '${e}' (família raiva)`);
    if (DEBOCHE145.includes(e) || FAMILIA(e) === 'trama') res.caixas.push(`DESCONFIADO DEBOCHADO: natanael com '${e}' (sobrancelha torta/sorriso de canto lê presunçoso)`);
    if (Math.abs(po.cabeca || 0) > CABECA_TOMBA) res.caixas.push(`DESCONFIADO SONOLENTO: a cabeça de natanael tombada ${(po.cabeca || 0).toFixed(1)}° (> ${CABECA_TOMBA}°: lê cochilo)`); }
  // (VC · "vira a chave = espanto que vira reverência") depois de "vira": o ESPANTO (família choque, nunca a raiva); depois da troca (rever): de joelhos, mãos postas,
  //   rosto erguido, olhos abertos, sem sorriso
  if (_chave145 && visK(_chave145.k)) { const k = _chave145.k, po = _pose[k], e = po.e || '';
    if (_chave145.rever === undefined || _t < _chave145.rever) { if (_t >= _chave145.t0 && (FAMILIA(e) !== 'choque' || RAIVA.includes(e))) res.caixas.push(`VIRA A CHAVE sem espanto: ${k} com '${e}' (precisa da família choque, sem raiva)`); }
    else { if ((po.aj || 0) < 0.999 && _t >= JOELHO_T[1]) res.caixas.push(`REVERÊNCIA: ${k} não está de joelhos (aj ${(po.aj || 0).toFixed(2)})`);
      if (!po.ora && _t >= POSTA_T[1]) res.caixas.push(`REVERÊNCIA: ${k} sem as mãos postas`);
      // [rev 1 da v146 · regra 90] as mãos POSTAS medidas no DESENHO (os punhos colados de 139 liam BRAÇOS CRUZADOS): as duas PALMAS abertas (p.palmas, dedos para cima:
      //   palmasK ≥ ORA_KMIN), lado a lado (os punhos a ≤ ORA_JUNTAS unidades um do outro: palma contra palma), os punhos em v ORA_V[0]–ORA_V[1] e cada ANTEBRAÇO subindo
      //   ≥ ORA_ANG° do cotovelo até a mão (o cotovelo baixo e para fora)
      else if (po.ora && _t >= POSTA_T[1]) { const bl = bracoPos(po.arms, -1), br = bracoPos(po.arms, 1);
        if (po.palmas !== true || (po.palmasK ?? 1) < ORA_KMIN) res.caixas.push(`REVERÊNCIA: as mãos postas de ${k} sem as PALMAS de dedos para cima (palmas ${JSON.stringify(po.palmas ?? null)}, palmasK ${(po.palmasK ?? 1).toFixed(3)} < ${ORA_KMIN})`);
        else if (Math.abs(br.mao[0] - bl.mao[0]) > ORA_JUNTAS) res.caixas.push(`REVERÊNCIA: as palmas de ${k} separadas (${Math.abs(br.mao[0] - bl.mao[0]).toFixed(2)} > ${ORA_JUNTAS}: não se tocam)`);
        else for (const b of [bl, br]) { const v = b.mao[1], ang = Math.atan2(b.cot[1] - b.mao[1], Math.abs(b.mao[0] - b.cot[0])) * 180 / Math.PI;
          if (v < ORA_V[0] || v > ORA_V[1]) { res.caixas.push(`REVERÊNCIA: o punho de ${k} em v ${v.toFixed(2)} (fora de ${ORA_V[0]}–${ORA_V[1]}: as mãos postas no peito)`); break; }
          if (ang < ORA_ANG) { res.caixas.push(`REVERÊNCIA: o antebraço de ${k} a ${ang.toFixed(2)}° (< ${ORA_ANG}°: lê braços cruzados, regra 90)`); break; } } }
      if ((po.ergue || 0) < 0.1 && _t >= POSTA_T[1]) res.caixas.push(`REVERÊNCIA: ${k} sem o rosto erguido (ergue ${(po.ergue || 0).toFixed(2)} < 0,10)`);
      if (FECHA.includes(e) || FAMILIA(e) === 'alegre' || RAIVA.includes(e)) res.caixas.push(`REVERÊNCIA: ${k} com '${e}' (olhos abertos, sem sorriso, sem raiva)`); }
    // [rev 1 da v146] a CONFISSÃO ("filho de deus", _chave145.close) se lê no rosto: quem confessa com ≥ CONFISSAO_ALT da altura do quadro (o 13 antigo dava 26%)
    if (_chave145.close && _t >= _chave145.close[0] - 1e-6 && _t <= _chave145.close[1] + 1e-6) { const m = cards[k].m, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(m.position.x, m.position.y, m.position.z), alt = (qt[1] - qp[1]) / 2;
      if (alt < CONFISSAO_ALT) res.caixas.push(`CONFISSÃO pequena: ${k} com ${(alt * 100).toFixed(2)}% da altura (< ${CONFISSAO_ALT * 100}%)`); } }
  // (FG · "a figueira precisa ler como árvore frondosa, não cone nem tufo") nos planos em que ela é o objeto (01, 11): a COPA mais larga que alta (≥ 1,2×) e o TRONCO à vista
  //   abaixo da copa (≥ 30% da altura da árvore na tela)
  if (_obj && _obj[0] === 'a figueira' && visivel(FIGUEIRA)) { const copa = FIGUEIRA.children.filter(m => m.geometry.type !== 'CylinderGeometry'), tudo = cenaTela128([FIGUEIRA]), cc = cenaTela128(copa);
    if (tudo && cc) { const raz = (cc.x1 - cc.x0) / Math.max(1, cc.y1 - cc.y0), tr = (tudo.y1 - cc.y1) / Math.max(1, tudo.y1 - tudo.y0); res.figueira = [+raz.toFixed(3), +tr.toFixed(3)];
      if (raz < COPA_RAZAO) res.caixas.push(`FIGUEIRA lê cone/tufo: a copa só ${raz.toFixed(2)}× mais larga que alta (< ${COPA_RAZAO})`);
      if (tr < TRONCO_VIS) res.caixas.push(`FIGUEIRA sem tronco à vista: ${(tr * 100).toFixed(1)}% da altura abaixo da copa (< 30%)`); } }
  // (CA · "céu aberto e anjos subindo e descendo" = só luz suave)
  if (_anjos145) { const { k, ms, ka } = _anjos145, J = cards[k];
    // o feixe sobre ele (regra 80): o eixo dentro da meia-largura do cartão dele; os outros fora do feixe
    if (_feixe && J.m.visible) { const ax = SPx(_feixe.P)[0], cx = SPx(J.m.position)[0], half = Math.abs(SPx(poseCartao(k, 430, 700))[0] - SPx(poseCartao(k, 300, 700))[0]);
      if (Math.abs(ax - cx) > half) res.caixas.push(`FEIXE fora de ${k}: o eixo a ${Math.abs(ax - cx).toFixed(0)} px do cartão (meia-largura ${half.toFixed(0)} px: regra 80)`);
      const meio = _feixe.ms.find(m => m.userData.feixe === 'largo'); const hf = meio ? 0.5 * meio.scale.x * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / cam.position.distanceTo(meio.position) * 0.6 : 0;
      for (const [o] of vis) { if (o === k || ANJOS.includes(o)) continue; const ox = SPx(cards[o].m.position)[0], oh = Math.abs(SPx(poseCartao(o, 430, 700))[0] - SPx(poseCartao(o, 300, 700))[0]);
        if (Math.abs(ox - ax) - oh < hf) res.caixas.push(`FEIXE pega ${o}: o cartão a ${(Math.abs(ox - ax) - oh).toFixed(0)} px do eixo (< ${hf.toFixed(0)} px do miolo: regra 80)`); } }
    if (_t >= CEU_T + 1.5 && !POCA_H.visible) res.caixas.push('FEIXE sem a poça nos pés (regra 103)');
    // os brilhos: dentro do feixe, longe das cabeças, atrás do cartão
    const fw = cam.getWorldDirection(new THREE.Vector3()), pr = P => P.clone().sub(cam.position).dot(fw);
    for (const e of ms) { const m = e.m; if (!m.visible) continue; const q = SPx(anjoCentro145(e));   // [rev 3] o MEIO do desenho do anjo
      if (_feixe) { const ax = SPx(_feixe.P)[0], half = Math.abs(SPx(poseCartao(k, 430, 700))[0] - SPx(poseCartao(k, 300, 700))[0]);   // [rev 1] não mais a meia-largura do feixe
        if (Math.abs(q[0] - ax) > ANJO_EIXO * half) res.caixas.push(`ANJO longe do eixo do feixe (${Math.abs(q[0] - ax).toFixed(1)} px > ${ANJO_EIXO} × ${half.toFixed(1)} px, a meia-largura do cartão de ${k})`); }
      else res.caixas.push('ANJO sem o feixe (o brilho solto lê medalhão: regra 97)');
      if (pr(m.position) < pr(J.m.position) + 0.05) res.caixas.push(`ANJO NA FRENTE do cartão de ${k} (regra 13)`);
      for (const [o] of vis) { if (ANJOS.includes(o)) continue; const d = anjoFolga145(e, o);   // [rev 3] o ponto do anjo (pés, cabeça, lados, pontas das asas) mais perto da cabeça
        if (d < ANJO_FOLGA) { res.caixas.push(`ANJO junto da cabeça de ${o} (folga ${d.toFixed(3)} raio < ${ANJO_FOLGA}: lê auréola, regras 125/13)`); break; } } }
    // [rev 1] os riscos só onde o feixe SOMA ≥ ANJO_GANHO (medido no pixel, sem os riscos e sem os cartões)
    if (_feixe && _feixe.kd >= 0.999 && !_semBrilho) { const g = anjoGanho145(); res.anjoGanho = g;
      if (g && g.g < ANJO_GANHO) res.caixas.push(`ANJO fora da luz: o feixe soma só +${g.g.toFixed(1)} no anjo em x ${g.onde[0]}, y ${g.onde[1]} (< ${ANJO_GANHO})`); }
    // [rev 1] nada de BRANCO NEUTRO onde a luz de Deus soma (o "sol"/"sol nascente", regras 28/107)
    if (_feixe && !_semBrilho) { const b = feixeBranco145(); res.feixeBranco = b;
      if (b && b.nc > 0) res.caixas.push(`LUZ ESTOURADA em canal colorido: ${b.nc} px com dois canais ≥ ${ESTOURO_CANAL} onde a luz soma (o 1º em x ${b.umc[0]}, y ${b.umc[1]}: RGB ${b.umc.slice(2).join(',')}; regras 28/125)`);
      if (b && b.n > 0) res.caixas.push(`LUZ ESTOURADA em branco neutro: ${b.n} px com min ≥ ${BRANCO_MIN} e max − min < ${BRANCO_COR} onde a luz soma (o 1º em x ${b.um[0]}, y ${b.um[1]}: RGB ${b.um.slice(2).join(',')}; regras 28/107)`); }
    // [rev 3] nenhum MÁXIMO de luz junto da cabeça (auréola/chama): o perfil no eixo
    if (_feixe && _feixe.kd >= 0.999 && !_semBrilho) { const pc = feixePico145(); res.feixePico = pc;
      if (pc && pc.cab > pc.col) res.caixas.push(`PICO NA CABEÇA de ${k}: o feixe soma +${pc.cab.toFixed(1)} junto da cabeça (em y ${pc.y}) > +${pc.col.toFixed(1)}, o máximo da coluna acima (lê auréola: regras 13/28/125)`); }
    // [rev 1] a borda do FEIXE medida no pixel: começa suave e sobe sem quina (feixeRampa145)
    if (_feixe && _feixe.kd >= 0.999 && !_semBrilho) { const r = feixeRampa145(); res.feixeRampa = r;
      if (r) { if (r.ini > FEIXE_RAMPA_INI) res.caixas.push(`FEIXE COM VINCO: a luz somada começa na borda com inclinação ${r.ini.toFixed(4)}/px (> ${FEIXE_RAMPA_INI}: regra 140)`);
        if (r.px < FEIXE_RAMPA_PX) res.caixas.push(`FEIXE COM VINCO: a borda sobe de 2% a 90% em só ${r.px} px (< ${FEIXE_RAMPA_PX}: regra 140)`);
        if (r.partida > FEIXE_RAMPA_SUAVE) res.caixas.push(`FEIXE COM VINCO: a borda parte em ${r.partida.toFixed(3)}× a inclinação média da subida (> ${FEIXE_RAMPA_SUAVE}: degradê linear, quina na borda; em x ${r.onde[0]}, y ${r.onde[1]}: regra 140)`); } }
    // as bordas dos quads de luz (feixe, poça, brilhos): alfa ZERO em toda a borda
    // [rev 3] só os quads de LUZ (feixe e poça): os anjos agora são cartões
    for (const m of [...(_feixe ? _feixe.ms : []), POCA_H]) { if (!m.visible) continue; const a = bordaAlfa145(m); if (a > 0) { res.caixas.push(`LUZ COM BORDA: a textura de um quad de luz tem alfa ${(a / 255).toFixed(4)} (${a}/255) na borda (> 0: regra 140)`); break; } }
    // sobe e desce: por trilha, o quanto andou NA TELA no seu sentido desde que nasceu (fração da altura); no fim da janela, o maior de cada sentido ≥ 10%
    const z = _an145[_cena] || (_an145[_cena] = { y: {}, t: -9, sobe: 0, desce: 0, n: 0 });
    // (a AUDIT roda mais de uma vez no MESMO quadro: a 2ª chamada não mexe na conta; um quadro que pula recomeça a conta)
    if (Math.abs(_t - z.t) < 1e-6) { /* o mesmo quadro */ }
    else if (Math.abs(_t - z.t - 1 / 30) < 0.004 || z.t < 0) ms.forEach(e => { const { sg, i } = e, y = SPx(anjoCentro145(e))[1], p = z.y[i];
      if (p && p.sg === sg && (y - p.y) * -sg > 0) { p.ac += (p.y - y) * sg; if (sg > 0) z.sobe = Math.max(z.sobe, p.ac / H); else z.desce = Math.max(z.desce, p.ac / H); p.y = y; } else z.y[i] = { y, sg, ac: 0 }; });
    else z.y = {};
    z.t = _t; res.anjos = [+z.sobe.toFixed(3), +z.desce.toFixed(3)];
    if (_t >= ANJOS_T[1] - 0.35 && ka > 0 && (z.sobe < ANJO_SOBE || z.desce < ANJO_SOBE)) res.caixas.push(`ANJOS não sobem e descem: ${[z.sobe < ANJO_SOBE ? `sobe ${(z.sobe * 100).toFixed(1)}%` : '', z.desce < ANJO_SOBE ? `desce ${(z.desce * 100).toFixed(1)}%` : ''].filter(Boolean).join(', ')} da altura (< 10%)`); }   // [rev 4] só o sentido que falha
  // (OI · regra 3, de 139) uma palma de pé com o punho para fora da linha do ombro e acima de v 560 lê "oi"/tchau
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || !po.palmas || (po.palmasK ?? 1) <= 0.5) continue;
    for (const sd of [-1, 1]) { if (!(po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd'))) continue; const [u, v] = bracoPos(po.arms, sd).mao, fora = sd * (u - OMBRO[sd]);
      if (fora > 30 && v < 560) res.caixas.push(`PALMA "OI": a palma de pé de ${k} ${fora.toFixed(1)} unidades para fora do ombro (u ${u.toFixed(1)}, v ${v.toFixed(0)}: > 30, acima de v 560)`); } }
}
