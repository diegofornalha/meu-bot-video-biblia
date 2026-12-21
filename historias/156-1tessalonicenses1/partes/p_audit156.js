// ═════════ [156] AUDIT própria da história dos tessalonicenses (cada regra com um caso em testeQuebra5 que PRECISA falhar e um caso no LIMITE EXATO: regra 140) — nada da
//   AUDIT herdada foi tirado nem afrouxado ═════════
//   (o S21 é UM plano só: "eles largam os ídolos e se viram pro deus vivo e verdadeiro", 56,80–61,05, a câmera sobe dentro dele)
//   I1 "eles largam os ídolos" (S21): o VERBO na palavra — do começo do S21 até o INÍCIO de "largam" (I1_T0 = 57,12) os DOIS ídolos estão NAS MÃOS (registro segura 'ídolo'
//       de cada dono); do FIM de "largam" (57,68) + I1_D = 0,3 s até o fim do S21, os dois estão CAÍDOS NO CHÃO no lugar onde caíram (o canto do pé do ídolo
//       a ≤ I1_POUSO = 0,03 m do ponto de queda no chão, pivoIdolo) e NINGUÉM os segura — [r1fix] era "pousados no tampo da pedra": a pedra no centro lia altar;
//   I2 o lugar dos ídolos (regras 68/181): fora do S21 os ídolos NÃO entram no quadro (a caixa na tela toda fora de [−1, 1]²); no S21 cada ídolo
//       está INTEIRO no quadro, cada lado a MAIS de I2_B = 2% da borda (o objeto do verbo nunca cortado pela borda);
//   I4 [r1fix · bloqueante 1] "se viram pro deus" lê ABANDONO e VIRADA, não altar: de I4_T = 59,95 (a caminhada acabou) até o fim do S21 (a luz entra pela DIREITA),
//       (a) cada ídolo inteiro À ESQUERDA de cada um dos dois: a borda direita do ídolo na tela à esquerda do contorno esquerdo do corpo (a mão caída, u = I4_U, v = 700),
//       o lado OPOSTO à luz; (b) os dois olham para a luz (look ≥ I4_LOOK = 0,3); e de I4_TP = 59,5 (a palma começa a abrir) até o fim, (c) nenhuma mão dos dois a menos de
//       I4_M = 5% da largura da caixa de um ídolo (a palma vai para a luz, nunca passa pelos ídolos);
//   I3 o ÍDOLO com ≥ 10% da altura do quadro no S21 é a regra herdada OBJETO DO VERBO (_obj/_objMin = 0,10): os casos idoloPequeno/idoloLimite;
//   P1 quem larga os ídolos não é marcado pela pele: a luminância da pele de cada um (o ancião 'povo1' e o homem de ocre 'pobre') ≥ a MÉDIA das peles do elenco do vídeo (ELENCO_156);
//   L1 "deus vivo e verdadeiro" (S21): Deus SÓ como LUZ (a luz que entra pela borda, a de 143/147/154) e no TEMPO da palavra — antes de "deus" (L1_T0 = 59,22) apagada
//       (força < L1_MIN = 0,05; força = a maior opacidade das peças da luz do ancião ÷ 0,75, MEDIDA no desenho); do fim de "deus" (L1_T1 = 59,56) em diante acesa
//       (força ≥ L1_MIN); de L1_PT = 60,15 até o fim do S21, PLENA (força ≥ L1_PLENA = 0,999);
//   H1 (a de 154) no S21, de H1_T = 59,0 (a câmera já no alto) até o fim, e [r1fix · bloqueante 2] no S26 e no S27 INTEIROS (a luz de Jesus): o pico de brilho do
//       quadro nunca na faixa da crista/horizonte (a luz de Deus não lê nascer do sol);
//   T1 (a de 154) o TOQUE NA PALAVRA: a mão no ombro (o registro _ombros143) posta do FIM da palavra + T1_D = 0,3 s até o fim do plano:
//       S12 "alegria" fiel → moço · S19 "acolheram" Lídia → Paulo · S27 "livra" Jesus → fiel · S30 "abafar" fiel → moço;
//   R1 "que deus ressuscita dos mortos" (S26): antes de "deus" (R1_T0 = 66,66) a luz de Jesus APAGADA (força < 0,05; força = a maior opacidade das peças da luz da borda dele ÷ 0,75,
//       medida no desenho); do fim de "ressuscita" (67,79) + 0,3 s até o fim do S26 a luz PLENA (≥ 0,999) e o rosto ERGUIDO (ergue ≥ R1_ERGUE = 0,2 e queixo ≤ R1_QUEIXO = 0,05).
const I1_T0 = 57.12, I1_T1 = 57.68, I1_D = 0.3, I1_POUSO = 0.03, I2_B = 0.02;
const H1_T = 59.0, L1_MIN = 0.05, L1_PLENA = 0.999, L1_T0 = 59.22, L1_T1 = 59.56, L1_PT = 60.15;
const I4_T = 59.95, I4_TP = 59.55, I4_LOOK = 0.3, I4_M = 0.05, I4_U = 165;
const T1_D = 0.3, R1_T0 = 66.66, R1_T1 = 67.79 + 0.3, R1_ERGUE = 0.2, R1_QUEIXO = 0.05;
const ELENCO_156 = ['paulo', 'fiel', 'vizinha', 'moco', 'pobre', 'povo1', 'povo2', 'sozinho', 'crianca', 'jesus', 'lidia', 'crianca2', 'onesi'];
const IDL_KS = ['pobre', 'povo1'];
const lumHex156 = h => { const n = parseInt(h.slice(1, 7), 16); return 0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255); };
// [plano, palavra, fim da palavra, quem toca, quem é tocado]
const TOQUES_156 = [['S12', 'alegria', 29.31, 'fiel', 'moco'], ['S19', 'acolheram', 54.68, 'lidia', 'paulo'], ['S27', 'livra', 69.70, 'jesus', 'fiel'], ['S30', 'abafar', 79.50, 'fiel', 'moco']];
const FIM_156 = { S12: 30.60, S19: 55.20, S27: 70.85, S30: DUR };
// a força da luz de Deus no ancião MEDIDA NO DESENHO (regra 188): a maior opacidade das peças da luz da borda dele ÷ 0,75 (a peça de dentro com a luz plena: luzLado),
//   arredondada na 6ª casa (a precisão do número; 0,75 × 0,05 ÷ 0,75 não dá 0,05 exato em ponto flutuante)
const forcaLuz156 = k => Math.round(POOLS.p.filter(m => m.visible && m.userData.luzDe === k).reduce((s, m) => Math.max(s, m.material.opacity / 0.75), 0) * 1e6) / 1e6;
const forcaDeus156 = () => forcaLuz156('povo1');
// a força da luz de Jesus MEDIDA NO DESENHO (regra 188): a maior opacidade das peças da luz da borda dele ÷ 0,75 (a opacidade da peça de dentro com a luz plena: luzLado)
const forcaJesus156 = () => forcaLuz156('jesus');
// H1 (a de 154, com os mesmos números)
const H1_DIST = 95, H1_CRISTA = 12, H1_FAIXA = 0.04, H1_D = 10, H1_B = 54;
function faixaCrista156() { const fw = cam.getWorldDirection(V3(0, 0, 0)); fw.y = 0; if (fw.length() < 1e-6) return null; fw.normalize();
  const A = cam.position.clone().addScaledVector(fw, H1_DIST); const q0 = proj(A.x, 0, A.z), q1 = proj(A.x, H1_CRISTA, A.z); if (q0[2] >= 1 || q1[2] >= 1) return null;
  const y0 = Math.min(q0[1], q1[1]) - 2 * H1_FAIXA, y1 = Math.max(q0[1], q1[1]) + 2 * H1_FAIXA; return y1 < -1 || y0 > 1 ? null : [y0, y1]; }
function picoCrista156() { const fx = faixaCrista156(); if (!fx) return null; const gl = R.getContext(); R.render(scene, cam); const px = new Uint8Array(4 * W * H); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
  let lb = -1, lf = -1; for (let by = 0; by + H1_B <= H; by += H1_B) for (let bx = 0; bx + H1_B <= W; bx += H1_B) { let s = 0; for (let y = by; y < by + H1_B; y += 3) for (let x = bx; x < bx + H1_B; x += 3) { const i = 4 * (y * W + x); s += 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]; }
    const L = s / (Math.ceil(H1_B / 3) ** 2), yc = (by + H1_B / 2) / H * 2 - 1; if (yc >= fx[0] && yc <= fx[1]) lb = Math.max(lb, L); else lf = Math.max(lf, L); }
  return lb < 0 || lf < 0 ? null : { lb, lf, dif: lf - lb, fx }; }
// a folga de uma caixa na tela até a borda (em fração da largura/altura do quadro); dentro = todos os lados dentro
const folga156 = c => Math.min(c.x0 + 1, 1 - c.x1, c.y0 + 1, 1 - c.y1) / 2;
const foraDoQuadro156 = c => !c || c.atras || c.x0 >= 1 || c.x1 <= -1 || c.y0 >= 1 || c.y1 <= -1;
// [r2 · bloqueante 1 · regras 28/188] J2V a FORMA VISÍVEL da luz da borda, medida no DESENHO (o quadro renderizado, depois do corte no chão), não na peça declarada (o raz0
//   da J2 de 147): o quadro reduzido a 270 × 480 (média de blocos 4 × 4, a medida do revisor r2), para cada limiar de luminância de J2V_LS a região CONEXA que nasce na borda
//   do lado da luz; altura/largura dela (as bordas refinadas por interpolação linear no limiar: a medida é contínua) ≥ J2V_RAZ = J2_RAZ = 1,6 (nunca disco, sol ou lâmpada)
const J2V_LS = [240, 225, 210, 190, 170], J2V_W = 270, J2V_H = 480;
function formaLuz156(lado) { const gl = R.getContext(); R.render(scene, cam); const px = new Uint8Array(4 * W * H); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const bw = W / J2V_W, bh = H / J2V_H, L = new Float32Array(J2V_W * J2V_H);
  for (let y = 0; y < J2V_H; y++) for (let x = 0; x < J2V_W; x++) { let sm = 0; for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) { const yy = H - 1 - (y * bh + j), q = 4 * (yy * W + x * bw + i); sm += 0.299 * px[q] + 0.587 * px[q + 1] + 0.114 * px[q + 2]; }
    L[y * J2V_W + x] = sm / (bw * bh); }
  const xb = lado > 0 ? J2V_W - 1 : 0, out = [];
  for (const th of J2V_LS) { const seen = new Uint8Array(J2V_W * J2V_H), st = [];
    for (let y = 0; y < J2V_H; y++) { const i = y * J2V_W + xb; if (L[i] >= th) { seen[i] = 1; st.push(i); } }
    if (!st.length) continue; const lin = new Map(), col = new Map();
    while (st.length) { const i = st.pop(), x = i % J2V_W, y = (i - x) / J2V_W;
      const di = lado > 0 ? J2V_W - 1 - x : x; if (!lin.has(y) || di > lin.get(y)[0]) lin.set(y, [di, x]); const c = col.get(x); if (!c) col.set(x, [y, y]); else { if (y < c[0]) c[0] = y; if (y > c[1]) c[1] = y; }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= J2V_W || ny >= J2V_H) continue; const k = ny * J2V_W + nx; if (!seen[k] && L[k] >= th) { seen[k] = 1; st.push(k); } } }
    const fr = (a, b) => (a - th) / Math.max(1e-6, a - b);   // a fração do pixel seguinte que ainda passa do limiar (interpolação linear)
    let larg = 0; for (const [y, [di, x]] of lin) { const nx = x + (lado > 0 ? -1 : 1); const e = nx >= 0 && nx < J2V_W ? fr(L[y * J2V_W + x], L[y * J2V_W + nx]) : 0; larg = Math.max(larg, di + 1 + Math.min(1, e)); }
    let y0 = 1e9, y1 = -1e9; for (const [x, [a, b]] of col) { const ea = a > 0 ? fr(L[a * J2V_W + x], L[(a - 1) * J2V_W + x]) : 0, eb = b < J2V_H - 1 ? fr(L[b * J2V_W + x], L[(b + 1) * J2V_W + x]) : 0;
      y0 = Math.min(y0, a - Math.min(1, ea)); y1 = Math.max(y1, b + 1 + Math.min(1, eb)); }
    out.push({ th, raz: (y1 - y0) / larg, larg, alt: y1 - y0 }); }
  return out; }
function auditoria156(res, vis) {
  const s21 = _cena.startsWith('S21');   // [156] o S21 e o antigo S22 viraram UM plano só (a câmera sobe dentro dele)
  // (I1) os ídolos nas mãos antes de "largam" e pousados na pedra depois
  if (s21) { const seg = IDL_KS.map(k => _segura.some(s => s.nome === 'ídolo' && s.dono === k));
    if (s21 && _t < I1_T0 - 1e-6) IDL_KS.forEach((k, i) => { if (!seg[i]) res.caixas.push(`ÍDOLO: antes de "largam" o ídolo de ${k} já não está na mão (t ${_t.toFixed(3)} < ${I1_T0})`); });
    if (_t >= I1_T1 + I1_D - 1e-6) IDL_KS.forEach((k, i) => { const A = IDOLOS[i], d = A.m.visible ? ptAdereco(A, ...IDL_PIVO_I[i]).distanceTo(pivoIdolo(i)) : 9;
      if (seg[i]) res.caixas.push(`ÍDOLO: depois de "largam" ${k} ainda SEGURA o ídolo (t ${_t.toFixed(3)} ≥ ${(I1_T1 + I1_D).toFixed(2)})`);
      if (d > I1_POUSO) res.caixas.push(`ÍDOLO: depois de "largam" o ídolo de ${k} não está caído no chão (o canto do pé a ${d.toFixed(4)} m do ponto de queda > ${I1_POUSO})`); }); }
  // (I2) os ídolos: inteiros no S21, fora do quadro no resto
  { const pecas = IDOLOS.map((A, i) => [`o ídolo ${i + 1}`, [A.m]]);
    for (const [n, os] of pecas) { const c = os.some(o => visivel(o)) ? caixaTela(os) : null;
      if (s21) { if (!c || c.atras) res.caixas.push(`ÍDOLOS: ${n} não aparece no plano ${_cena}`); else { const f = folga156(c); if (f <= I2_B) res.caixas.push(`ÍDOLOS: ${n} a ${(f * 100).toFixed(3)}% da borda no plano ${_cena} (≤ ${I2_B * 100}%: cortado ou encostado)`); } }
      else if (!foraDoQuadro156(c)) res.caixas.push(`ÍDOLOS FORA DO LUGAR: ${n} no quadro do plano ${_cena}, entra ${((Math.min(c.x1, 1) - Math.max(c.x0, -1)) / 2 * 100).toFixed(3)}% da largura (só existe no S21: regra 181)`); } }
  // (P1) quem larga os ídolos não é marcado pela pele
  if (s21) { const media = ELENCO_156.reduce((s, k) => s + lumHex156(ELENCO[k].pele), 0) / ELENCO_156.length;
    for (const k of IDL_KS) { const l = lumHex156(ELENCO[k].pele); if (l < media) res.caixas.push(`PELE: ${k} (quem larga os ídolos) com a pele de luminância ${l.toFixed(3)} < a média do elenco ${media.toFixed(3)}`); } }
  // (I4) o abandono e a virada: os ídolos do lado oposto à luz, os rostos para a luz, as mãos longe dos ídolos
  if (s21 && _t >= I4_TP - 1e-6) { const cx = IDOLOS.map(A => A.m.visible ? caixaTela([A.m]) : null), pxW = q => [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H];
    for (const k of IDL_KS) { if (!cards[k].m.visible) continue;
      if (_t >= I4_T - 1e-6) { const e = poseCartao(k, I4_U, 700), xe = proj(e.x, e.y, e.z)[0];
        cx.forEach((c, i) => { if (c && c.x1 >= xe) res.caixas.push(`ÍDOLOS DO LADO DA LUZ: o ídolo ${i + 1} não está todo à esquerda de ${k} (a borda direita dele em x ${c.x1.toFixed(4)} ≥ o contorno esquerdo de ${k} em ${xe.toFixed(4)}: a luz entra pela direita)`); });
        const lk = (_pose[k] || {}).look || 0; if (lk < I4_LOOK) res.caixas.push(`NÃO SE VIRAM PARA A LUZ: ${k} com look ${lk.toFixed(4)} < ${I4_LOOK} (a luz entra pela direita)`); }
      for (const sd of [-1, 1]) { const Hm = maoW(k, sd), [hx, hy] = pxW(proj(Hm.x, Hm.y, Hm.z));
        cx.forEach((c, i) => { if (!c) return; const [x0, y1] = pxW([c.x0, c.y0]), [x1, y0] = pxW([c.x1, c.y1]), d = Math.hypot(Math.max(x0 - hx, 0, hx - x1), Math.max(y0 - hy, 0, hy - y1)) / W;
          if (d < I4_M) res.caixas.push(`MÃO NOS ÍDOLOS: a mão ${sd > 0 ? 'direita' : 'esquerda'} de ${k} a ${(d * 100).toFixed(3)}% da largura do ídolo ${i + 1} (< ${I4_M * 100}%: a palma vai para a luz, nunca para os ídolos)`); }); } } }
  // (H1) o pico de brilho longe da crista nos planos da luz de Deus (S21 do alto; S26 e S27 inteiros: a luz de Jesus)
  if (((s21 && _t >= H1_T) || _cena.startsWith('S26') || _cena.startsWith('S27')) && !_semBrilho) { const m = picoCrista156(); res.h1 = m ? [+m.lb.toFixed(1), +m.lf.toFixed(1)] : null;
    if (m && m.dif <= H1_D) res.caixas.push(`PICO DE BRILHO NA CRISTA/HORIZONTE no ${_cena}: o bloco mais claro da faixa (lum ${m.lb.toFixed(2)}) só ${m.dif.toFixed(3)} abaixo do mais claro fora dela (≤ ${H1_D}: lê nascer do sol)`); }
  // (J2V) a forma VISÍVEL da luz da borda (S21 com a luz de Deus no ancião, à direita; S26 e S27 com a de Jesus, à esquerda)
  //   (no S26 e no S27 em TODO quadro com a luz acesa, força ≥ L1_MIN; no S21 — a luz da borda aprovada de 143/147/154, fora do pedido da r2 — com a luz PLENA, de L1_PT:
  //    enquanto ela acende, cada limiar é cruzado primeiro num ponto de 1 a 2 células, sem forma)
  if (!_semBrilho) { const ld = s21 && _t >= L1_PT ? ['povo1', 1] : (_cena.startsWith('S26') || _cena.startsWith('S27')) ? ['jesus', LUZ_LADO] : null;
    if (ld && forcaLuz156(ld[0]) >= L1_MIN) { const fs = formaLuz156(ld[1]); res.j2v = fs.map(f => [f.th, +f.raz.toFixed(4)]);
      for (const f of fs) if (f.raz < J2_RAZ) res.caixas.push(`LUZ de ${ld[0]} REDONDA NA TELA no ${_cena}: a parte visível com lum ≥ ${f.th} tem altura/largura ${f.raz.toFixed(4)} < ${J2_RAZ} (${f.alt.toFixed(1)} × ${f.larg.toFixed(1)} px em 270 × 480: lê disco, sol ou lâmpada; regras 28/188)`); } }
  // (L1/L1b) a luz de Deus no tempo de "deus"
  if (s21 && !_semBrilho) { const f = forcaDeus156();
    if (_t < L1_T0 && f >= L1_MIN) res.caixas.push(`LUZ DE DEUS antes de "deus" (força ${f.toFixed(4)} ≥ ${L1_MIN} em ${_t.toFixed(3)})`);
    if (_t >= L1_T1 && f < L1_MIN) res.caixas.push(`LUZ DE DEUS apagada depois de "deus" (força ${f.toFixed(4)} < ${L1_MIN} em ${_t.toFixed(3)})`);
    if (_t >= L1_PT && f < L1_PLENA) res.caixas.push(`LUZ DE DEUS não plena no fim do S21 (força ${f.toFixed(4)} < ${L1_PLENA} em ${_t.toFixed(3)})`);
  }
  // (T1) o toque na palavra
  for (const [pl, pal, fim, quem, outro] of TOQUES_156) { if (!_cena.startsWith(pl)) continue; const a = Math.min(fim + T1_D, FIM_156[pl] - 1 / 30), b = FIM_156[pl];
    if (_t >= a - 1e-6 && _t < b && !_ombros143.some(o => o.quem === quem && o.outro === outro)) res.caixas.push(`TOQUE NA PALAVRA: em "${pal}" a mão de ${quem} não está no ombro de ${outro} (t ${_t.toFixed(3)} ≥ ${a.toFixed(3)})`); }
  // (R1) a luz e o rosto de Jesus em "ressuscita"
  if (_cena.startsWith('S26') && !_semBrilho) { const f = forcaJesus156(), po = _pose.jesus || {};
    if (_t < R1_T0 && f >= L1_MIN) res.caixas.push(`RESSUSCITA: a luz de Jesus já acesa antes de "deus" (força ${f.toFixed(4)} ≥ ${L1_MIN} em ${_t.toFixed(3)})`);
    if (_t >= R1_T1 - 1e-6) { if (f < L1_PLENA) res.caixas.push(`RESSUSCITA: a luz de Jesus não plena depois de "ressuscita" (força ${f.toFixed(4)} < ${L1_PLENA} em ${_t.toFixed(3)})`);
      if ((po.ergue || 0) < R1_ERGUE || (po.queixo || 0) > R1_QUEIXO) res.caixas.push(`RESSUSCITA: o rosto de Jesus não se ergueu depois de "ressuscita" (ergue ${(po.ergue || 0).toFixed(4)}, queixo ${(po.queixo || 0).toFixed(4)} em ${_t.toFixed(3)})`); } }
}
