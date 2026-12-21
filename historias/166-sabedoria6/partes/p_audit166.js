// ═════════ [166] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   SB a SABEDORIA nunca é figura: num plano com a lamparina (_sab166), NENHUM cartão fora do _foco aparece no quadro (nem um pedaço: a caixa projetada dele dentro de
//      [−1, 1]) e nenhum cartão de LUZ (ELENCO.luz: a "figura de luz") fica visível — ela é a lamparina, não uma mulher, uma deusa ou um vulto
//   LT a lamparina na PALAVRA (regra 27: o objeto que decide a história com ≥ 10% da altura NA palavra): nas palavras dela (LT_PAL), com o plano dela no ar, a lamparina
//      inteira (pedestal + chama) mede ≥ LT_MIN (0,10) da altura da tela; e no FIM da palavra ela já está de pé (escala 1: surgiu ANTES ou durante a palavra)
//   CH a chama CONSTANTE ("não murcha nunca"): com a lamparina de pé (escala ≥ 0,999), a chama nunca fica menor que CH_MIN (0,9) da de sempre
//   MU a flor MURCHA na tela: do fim da murcha (_flor166.b) em diante, a cabeça da flor desceu ≥ MU_DY (0,15 da altura da tela: regra 29) em relação à flor viva, medida
//      no quadro (a flor viva é reposta e projetada no mesmo quadro: sem estado), e a flor inteira fica a ≥ 5% das bordas
//   PO "sentada na TUA porta": no plano da porta (_porta166) o pé da lamparina fica a ≤ PO_D (0,60 m) do meio do degrau, POUSADO no degrau (|y − 0,12| ≤ 0,01) e o vão
//      escuro da porta aparece no quadro (o meio dele dentro de [−0,9, 0,9])
//   AU nenhuma AURÉOLA: o centro de todo brilho da lamparina (luzDe 'sabedoria') fica FORA da caixa da cabeça de todo cartão visível alargada de AU_D (3% da largura)
//   PE o PESO sai PELA MÃO: enquanto cada mão segura a pedra (a esquerda: _pedra166.kl < 0,05; a direita: _pedra166.solta < 0,05), ela fica a ≤ PE_D (2,5% da largura) da borda da pedra na tela;
//      depois da queda (_pedra166.pousa ≥ 0,999), a pedra está POUSADA no CHÃO (|base| ≤ 0,02 m), nada parado no ar (regra 112)
//   [r1] PE também: enquanto ele SEGURA a pedra (solta < 0,05), a pedra inteira está NA TELA (a caixa dela dentro de [−1, 1]): a pedra nunca é posta fora da câmera
//      (no 1º quadro do 12 ela ficava no lugar do 11 e a regra pulava o quadro)
//   [r1] MA o MANTO não acende: a luz (qualquer brilho somado) fica ATRÁS do cartão — a luminância de 9 pontos do manto abaixo do cinto (u 240/300/360 × v 620/700/770),
//      só onde o 1º objeto no raio é o próprio cartão, com os brilhos e sem eles no MESMO quadro, não sobe mais que MA_D (12): sem som, "o vestido brilha"
//   [r1] MU a borda vale em todo plano com a flor (_flor166.borda no 01; a murcha só onde há _flor166.b)
const MA_D = 12;
const LT_MIN = 0.10, CH_MIN = 0.9, MU_DY = 0.15, PO_D = 0.60, AU_D = 0.03, PE_D = 0.025;
const LT_PAL = [[1.60, 2.00], [10.48, 10.56], [13.44, 14.30], [18.99, 19.52], [27.20, 27.48], [28.80, 29.14], [34.29, 34.64], [48.72, 49.12]];   // brilhando, ver, encontrando, aparece, lá, porta, então, aparece
const caixaNDC166 = objs => { const c = caixaTela(objs); return c && !c.atras ? c : null; };
function cabecaNDC166(k) { const pts = [[150, TOPO_V139[k] ?? 150], [450, TOPO_V139[k] ?? 150], [150, 430], [450, 430]].map(([u, v]) => { const P = poseCartao(k, u, v); return proj(P.x, P.y, P.z); });
  return { x0: Math.min(...pts.map(p => p[0])), x1: Math.max(...pts.map(p => p[0])), y0: Math.min(...pts.map(p => p[1])), y1: Math.max(...pts.map(p => p[1])) }; }
function auditoria166(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (SB)
  if (_sab166) for (const [k, c] of Object.entries(cards)) { if (!c.m.visible) continue; const b = caixaNDC166([c.m]); if (!b || b.x1 < -1 || b.x0 > 1 || b.y1 < -1 || b.y0 > 1) continue;
    if (ELENCO[k] && ELENCO[k].luz) res.caixas.push(`SABEDORIA: figura de luz ${k} no plano da lamparina (ela não é vulto nem pessoa)`);
    else if (!_foco.includes(k)) res.caixas.push(`SABEDORIA: o cartão de ${k} (fora do _foco) no plano da lamparina (x ${b.x0.toFixed(4)}…${b.x1.toFixed(4)}: nenhuma figura junto dela)`); }
  // (LT)
  if (_sab166 && !_sab166.chao) for (const [a, b] of LT_PAL) if (_t >= a - 1e-6 && _t <= b + 1e-6) {
    const s = LAMP166.visible ? LAMP166.scale.x : 0;
    if (_t >= b - 1 / 30 && s < 0.999) res.caixas.push(`LAMPARINA ainda surgindo no fim da palavra (${a.toFixed(2)}–${b.toFixed(2)}: escala ${s.toFixed(3)})`);
    if (s >= 0.999) { const al = altObj([LAMP166]); res.lamp166 = +al.toFixed(4); if (al < LT_MIN) res.caixas.push(`LAMPARINA com ${(al * 100).toFixed(2)}% < ${LT_MIN * 100}% da altura na palavra (${a.toFixed(2)}–${b.toFixed(2)}: regra 27)`); } }
  // (CH)
  if (LAMP166.visible && LAMP166.scale.x >= 0.999) { const f = CHAMA166.scale.x / CHAMA166_S; res.chama166 = +f.toFixed(4); if (f < CH_MIN) res.caixas.push(`CHAMA da lamparina em ${f.toFixed(4)} < ${CH_MIN} da de sempre ("não murcha nunca")`); }
  // (MU)
  if (_flor166 && FLOR166.visible) { const cab = () => { const P = FLOR166_CAB.getWorldPosition(V3(0, 0, 0)); return proj(P.x, P.y, P.z); };
    const agora = cab(), mAt = _florM166; florMurcha(0); const viva = cab(); florMurcha(mAt);
    const dy = (viva[1] - agora[1]) / 2; res.flor166 = +dy.toFixed(4);
    if (_flor166.b != null && _t >= _flor166.b - 1e-6 && dy < MU_DY) res.caixas.push(`FLOR: a cabeça desceu só ${(dy * 100).toFixed(2)}% < ${MU_DY * 100}% da altura no fim da murcha (regra 29)`);
    const c = caixaNDC166([FLOR166]); if (c && (c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) res.caixas.push(`FLOR a menos de 5% da borda (x ${c.x0.toFixed(3)}…${c.x1.toFixed(3)})`); }
  // (PO)
  if (_porta166) { const P = LAMP166.position, d = Math.hypot(P.x - DEG166.x, P.z - DEG166.z); res.porta166 = +d.toFixed(4);
    if (!LAMP166.visible) res.caixas.push('PORTA: a lamparina não está à porta no plano da porta');
    else { if (d > PO_D) res.caixas.push(`PORTA: a lamparina a ${d.toFixed(4)} m > ${PO_D} m do degrau`); if (Math.abs(P.y - DEG166_H) > 0.01) res.caixas.push(`PORTA: a lamparina fora do degrau (y ${P.y.toFixed(3)})`); }
    const q = proj(PORTA_J[0], 1.05, PORTA_J[1] + 0.03); if (q[2] >= 1 || Math.abs(q[0]) > 0.9 || Math.abs(q[1]) > 0.9) res.caixas.push(`PORTA: o vão da porta fora do quadro (${q[0].toFixed(3)}, ${q[1].toFixed(3)})`); }
  // (AU)
  { const heads = vis.map(([k]) => [k, cabecaNDC166(k)]);
    for (const m of _lampGlows166) { if (!m.visible || m.material.opacity < 0.02) continue; const q = proj(m.position.x, m.position.y, m.position.z); if (q[2] >= 1) continue;
      for (const [k, h] of heads) { const ex = AU_D * 2, ey = AU_D * 2 * W / H;
        if (q[0] > h.x0 - ex && q[0] < h.x1 + ex && q[1] > h.y0 - ey && q[1] < h.y1 + ey) { res.caixas.push(`AURÉOLA: brilho da lamparina na cabeça de ${k} (a menos de ${AU_D * 100}% da largura)`); break; } } } }
  // (PE)
  if (_pedra166 && visK(_pedra166.k)) { const k = _pedra166.k, c = caixaNDC166([PEDRA166]);
    if (_pedra166.solta < 0.05 && (!c || c.x0 < -1 || c.x1 > 1 || c.y0 < -1 || c.y1 > 1)) res.caixas.push(`PEDRA fora da tela enquanto ${k} a segura (${c ? `x ${c.x0.toFixed(4)}…${c.x1.toFixed(4)}, y ${c.y0.toFixed(4)}…${c.y1.toFixed(4)}` : 'atrás da câmera'}: ela não pode surgir do nada)`);
    if (c) for (const sd of [-1, 1]) { if ((sd < 0 ? _pedra166.kl : _pedra166.solta) >= 0.05) continue; const [u, v] = bracoPos(_pose[k].arms, sd).mao, M = poseCartao(k, u, v), q = proj(M.x, M.y, M.z);
      const dx = Math.max(0, c.x0 - q[0], q[0] - c.x1) / 2, dy = Math.max(0, c.y0 - q[1], q[1] - c.y1) / 2 * H / W, d = Math.hypot(dx, dy); res['pedraMao' + sd] = +d.toFixed(4);
      if (d > PE_D) res.caixas.push(`PEDRA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d * 100).toFixed(2)}% > ${PE_D * 100}% da pedra (o peso sai PELA MÃO)`); }
    if (_pedra166.pousa >= 0.999) { const b = new THREE.Box3().setFromObject(PEDRA166), base = b.min.y; res.pedraBase = +base.toFixed(4);
      if (Math.abs(base) > 0.02) res.caixas.push(`PEDRA solta no ar (base ${base.toFixed(3)} m, chão 0 m: regra 112)`); } }
  // (MA)
  for (const k of _foco) { if (!visK(k)) continue; const d = mantoD166(k); if (d == null) continue; res['manto' + k] = +d.toFixed(2);
    if (d > MA_D) res.caixas.push(`MANTO de ${k} acende +${d.toFixed(1)} com a luz (> ${MA_D}: o brilho fica ATRÁS do cartão, nunca na frente do corpo)`); }
}
// (MA) quanto o manto de k (9 pontos abaixo do cinto, só onde o 1º objeto no raio é o próprio cartão) clareia com TODOS os brilhos acesos contra apagados, no mesmo quadro
function mantoD166(k) { const ms = Object.values(POOLS).flat().filter(m => m.visible && m.material.opacity > 0.001); if (!ms.length) return null; const pts = [];
  for (const v of [620, 700, 770]) for (const u of [240, 300, 360]) { const P = poseCartao(k, u, v), q = SPx(P); if (!(q[2] < 1 && q[0] > 3 && q[0] < W - 3 && q[1] > 3 && q[1] < H - 3)) continue;
    const h = primeiroNoRaio(P); if (h && deQuem(h.object, cards[k].m)) pts.push(q); }
  if (!pts.length) return null;
  const gl = R.getContext(), px = new Uint8Array(4 * 9), lum = q => { gl.readPixels(Math.round(q[0]) - 1, Math.round(H - q[1]) - 1, 3, 3, gl.RGBA, gl.UNSIGNED_BYTE, px); let s = 0; for (let i = 0; i < 36; i += 4) s += 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]; return s / 9; };
  R.render(scene, cam); const com = pts.map(lum); ms.forEach(m => m.visible = false); R.render(scene, cam); const sem = pts.map(lum); ms.forEach(m => m.visible = true); R.render(scene, cam);
  return Math.max(...com.map((a, i) => a - sem[i])); }
