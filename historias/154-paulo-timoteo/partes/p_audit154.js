// ═════════ [154] AUDIT própria da história de Timóteo (cada regra com um caso em testeQuebra5 que PRECISA falhar e um caso no LIMITE EXATO: regra 140) — nada da AUDIT
//   herdada foi tirado nem afrouxado ═════════
//   G1 "paulo tá preso" / "mim preso" (T17, T25): a JANELA DE GRADES (o que diz "prisão" sem letra) está INTEIRA no quadro — cada lado a MAIS de G1_B = 2% da borda
//       (na largura e na altura) — e com altura ≥ G1_H = 4% da altura do quadro (não vira um risco);
//   G2 [v155] a regra 68 para a mesma janela em TODO plano da cela: inteira (folga > G1_B) ou toda fora do quadro; fatiada na borda = ERRO;
//   P1 "abandonado por gente da Ásia" (T27): quem ABANDONA não é marcado pela pele — a luminância da pele de cada um ≥ a MÉDIA das peles do elenco que aparece no vídeo
//       (ELENCO_154);
//   T1 TOQUE NA PALAVRA (regra 3: o verbo/gesto na tela): a mão no ombro (o registro _ombros143 da maoOmbro, só com o braço completo) está posta do FIM da palavra
//       + T1_D = 0,3 s (ou do último quadro do plano, se o plano acaba antes) até o fim do plano (ou até a mão sair, no T03):
//       "mãe" (T03) Lídia → Timóteo · "firmes" (T16) fiel → Timóteo · "vó Lóide" (T21) vizinha → Lídia · "mãe Eunice" (T21) Lídia → Timóteo ·
//       "lealdade" (T30) Onesíforo → Paulo · "segura" (T31) fiel → Timóteo;
//   L1 "Deus não deu covardia" (T23) / "deu poder, amor e equilíbrio" (T24): Deus SÓ como LUZ [v155: o FEIXE que desce do alto até a poça, não mais a luz da borda] e no TEMPO da palavra —
//       antes de "Deus" (t < 49,94) a luz de Timóteo está apagada (força < L1_MIN = 0,05; força = forcaDeus154: o quanto o feixe desceu, com a ponta à vista); do fim de "Deus" (50,08) em diante ela se vê (força ≥ L1_MIN);
//       no T24 inteiro ela está PLENA (força ≥ L1_PLENA = 0,999). (só na passada COM o brilho: na passada _semBrilho as luzes estão apagadas)
const G1_B = 0.02, G1_H = 0.04, T1_D = 0.3, L1_MIN = 0.05, L1_PLENA = 0.999, L1_T0 = 49.94, L1_T1 = 50.08;
const ELENCO_154 = ['moco', 'fiel', 'lidia', 'vizinha', 'crianca', 'crianca2', 'paulo', 'povo1', 'povo2', 'pobre', 'sozinho', 'onesi'];
const lumHex154 = h => { const n = parseInt(h.slice(1, 7), 16); return 0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255); };   // a luminância do hex (sRGB, sem a conversão linear do THREE.Color)
// [plano, palavra, fim da palavra, quem toca, quem é tocado, até (null = o fim do plano)]
const TOQUES_154 = [['T03', 'mãe', 4.32, 'lidia', 'moco', 5.30], ['T16', 'firmes', 32.61, 'fiel', 'moco', null], ['T21', 'vó Lóide', 45.99, 'vizinha', 'lidia', null],
  ['T21', 'mãe Eunice', 46.83, 'lidia', 'moco', null], ['T30', 'lealdade', 67.04, 'onesi', 'paulo', null], ['T31', 'segura', 67.65, 'fiel', 'moco', null]];
const FIM_154 = { T03: 5.85, T16: 34.05, T21: 47.05, T30: 67.10, T31: DUR };
// [v155 · revisão 1] a FORÇA da luz de Deus no T23/T24 = o quanto o FEIXE (feixeLargo154) já DESCEU (kd, 0..1); feixe ausente ou de outra pessoa = 0
const forcaDeus154 = () => !_feixe || _feixe.k !== 'moco' || !_feixe.ms.some(m => m.visible) ? 0 : _feixe.kd;
//   L1b: e a PONTA do feixe já está À VISTA (abaixo do alto do quadro: y da tela < 1) do fim de "Deus" (L1_T1) até o fim do T23, e no T24 inteiro (o feixe que ainda não
//   entrou no quadro não "se vê")
const pontaDeus154 = () => { if (!_feixe || _feixe.k !== 'moco' || !_feixe.ms.some(m => m.visible)) return null; const q = proj(_feixe.P.x, _feixe.ponta, _feixe.P.z); return q[2] < 1 ? q[1] : null; };
// [v155 · revisão 1, bloqueante 1] H1 "a luz de Deus nunca é um nascer do sol" (regras 28/87/107): nos planos da luz de Deus (T23/T24), o PICO de brilho do quadro nunca fica na
//   faixa da CRISTA/HORIZONTE. A faixa: da projeção do chão a H1_DIST = 95 m à frente da câmera (a base dos morros) à projeção do alto dos morros ali (H1_CRISTA = 12 m),
//   ± H1_FAIXA = 4% da altura do quadro. O quadro é lido em blocos de 54 × 54 px (a média de luminância de cada bloco): o bloco mais claro DA FAIXA precisa ficar a MAIS de
//   H1_D = 10 de luminância abaixo do bloco mais claro FORA dela (dif ≤ 10 = ERRO). Faixa toda fora do quadro (câmera alta, sem horizonte) = nada a medir.
const H1_DIST = 95, H1_CRISTA = 12, H1_FAIXA = 0.04, H1_D = 10, H1_B = 54;
function faixaCrista154() { const fw = cam.getWorldDirection(V3(0, 0, 0)); fw.y = 0; if (fw.length() < 1e-6) return null; fw.normalize();
  const A = cam.position.clone().addScaledVector(fw, H1_DIST); const q0 = proj(A.x, 0, A.z), q1 = proj(A.x, H1_CRISTA, A.z); if (q0[2] >= 1 || q1[2] >= 1) return null;
  const y0 = Math.min(q0[1], q1[1]) - 2 * H1_FAIXA, y1 = Math.max(q0[1], q1[1]) + 2 * H1_FAIXA; return y1 < -1 || y0 > 1 ? null : [y0, y1]; }   // em NDC (−1 embaixo, +1 em cima)
function picoCrista154() { const fx = faixaCrista154(); if (!fx) return null; const gl = R.getContext(); R.render(scene, cam); const px = new Uint8Array(4 * W * H); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
  let lb = -1, lf = -1; for (let by = 0; by + H1_B <= H; by += H1_B) for (let bx = 0; bx + H1_B <= W; bx += H1_B) { let s = 0; for (let y = by; y < by + H1_B; y += 3) for (let x = bx; x < bx + H1_B; x += 3) { const i = 4 * (y * W + x); s += 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]; }
    const L = s / (Math.ceil(H1_B / 3) ** 2), yc = (by + H1_B / 2) / H * 2 - 1; if (yc >= fx[0] && yc <= fx[1]) lb = Math.max(lb, L); else lf = Math.max(lf, L); }
  return lb < 0 || lf < 0 ? null : { lb, lf, dif: lf - lb, fx }; }
function auditoria154(res, vis) {
  // (H1) o pico de brilho longe da crista/horizonte nos planos da luz de Deus
  if ((_cena.startsWith('T23') || _cena.startsWith('T24')) && !_semBrilho) { const m = picoCrista154(); res.h1 = m ? [+m.lb.toFixed(1), +m.lf.toFixed(1)] : null;
    if (m && m.dif <= H1_D) res.caixas.push(`PICO DE BRILHO NA CRISTA/HORIZONTE no ${_cena}: o bloco mais claro da faixa (lum ${m.lb.toFixed(2)}) só ${m.dif.toFixed(3)} abaixo do mais claro fora dela (≤ ${H1_D}: lê nascer do sol)`); }
  // (G1) a janela de grades inteira e legível nos planos de "preso"
  if ((_cena.startsWith('T17') || _cena.startsWith('T25')) && _grade154) { const c = GRADE.visible ? caixaTela([GRADE]) : null;
    if (!c || c.atras) res.caixas.push(`GRADE: a janela de grades não aparece no plano ${_cena} ("preso" sem a prisão na tela)`);
    else { const b = Math.min(c.x0 + 1, 1 - c.x1, c.y0 + 1, 1 - c.y1) / 2, h = (c.y1 - c.y0) / 2;
      if (b <= G1_B) res.caixas.push(`GRADE a ${(b * 100).toFixed(3)}% da borda do quadro (≤ ${G1_B * 100}%: cortada ou encostada)`);
      if (h < G1_H) res.caixas.push(`GRADE com ${(h * 100).toFixed(3)}% da altura do quadro (< ${G1_H * 100}%: não se lê)`); } }
  // (G2) [v155 · regra 68] em TODO plano da cela (_grade154), a janela de grades está INTEIRA (cada lado a MAIS de G1_B = 2% da borda) ou TODA FORA do quadro:
  //   meia janela na borda (o T22 a cortava ao meio na borda esquerda) = ERRO
  if (_grade154 && GRADE.visible) { const c = caixaTela([GRADE]);
    if (c && !c.atras && c.x0 < 1 && c.x1 > -1 && c.y0 < 1 && c.y1 > -1) { const b = Math.min(c.x0 + 1, 1 - c.x1, c.y0 + 1, 1 - c.y1) / 2;
      if (b <= G1_B) res.caixas.push(`GRADE FATIADA no plano ${_cena}: a janela entra no quadro com ${(b * 100).toFixed(3)}% de folga (≤ ${G1_B * 100}%: inteira ou fora, regra 68)`); } }
  // (P1) quem abandona não é marcado pela pele
  if (_cena.startsWith('T27')) { const media = ELENCO_154.reduce((s, k) => s + lumHex154(ELENCO[k].pele), 0) / ELENCO_154.length;
    for (const k of ['pobre', 'sozinho']) { const l = lumHex154(ELENCO[k].pele); if (l < media) res.caixas.push(`PELE DO "MAU": ${k} (quem abandona) com a pele de luminância ${l.toFixed(3)} < a média do elenco ${media.toFixed(3)}`); } }
  // (T1) o toque na palavra
  for (const [pl, pal, fim, quem, outro, ate] of TOQUES_154) { if (!_cena.startsWith(pl)) continue; const a = Math.min(fim + T1_D, FIM_154[pl] - 1 / 30), b = ate ?? FIM_154[pl];
    if (_t >= a - 1e-6 && _t < b && !_ombros143.some(o => o.quem === quem && o.outro === outro)) res.caixas.push(`TOQUE NA PALAVRA: em "${pal}" a mão de ${quem} não está no ombro de ${outro} (t ${_t.toFixed(3)} ≥ ${a.toFixed(3)})`); }
  // (L1) a luz de Deus no tempo da palavra
  if ((_cena.startsWith('T23') || _cena.startsWith('T24')) && !_semBrilho) { const f = forcaDeus154();
    if (_cena.startsWith('T23') && _t < L1_T0 && f >= L1_MIN) res.caixas.push(`LUZ DE DEUS antes de "Deus" (força ${f.toFixed(4)} ≥ ${L1_MIN} em ${_t.toFixed(3)})`);
    if (_cena.startsWith('T23') && _t >= L1_T1 && f < L1_MIN) res.caixas.push(`LUZ DE DEUS apagada depois de "Deus" (força ${f.toFixed(4)} < ${L1_MIN} em ${_t.toFixed(3)})`);
    if (_cena.startsWith('T24') && f < L1_PLENA) res.caixas.push(`LUZ DE DEUS não plena no T24 (força ${f.toFixed(4)} < ${L1_PLENA})`);
    if (_cena.startsWith('T24') || _t >= L1_T1) { const y = pontaDeus154(); if (y == null || y >= 1) res.caixas.push(`PONTA DO FEIXE fora do quadro depois de "Deus" (y ${y == null ? 'sem feixe' : y.toFixed(4)} ≥ 1 em ${_t.toFixed(3)}: a luz ainda não se vê)`); } }
}
