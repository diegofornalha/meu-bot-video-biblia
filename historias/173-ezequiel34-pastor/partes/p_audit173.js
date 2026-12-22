// ═════════ [173] AUDITORIA PRÓPRIA (Ezequiel 34: os bichos, a luz que toca, o deitar, o curativo, o "destruo" sem violência, o julgar) ═════════
// as medidas (usadas pela AUDIT, pelo render — o fundo do rebanho — e pelos casos de teste)
// a CAIXA DESENHADA do bicho na tela (px): o corpo (lã/pelo), a cabeça e as pernas (sem a sombra no chão)
function caixaTela173(a) { const b = new THREE.Box3(); for (const o of [a.corpo, a.H, ...a.pernas]) { o.updateMatrixWorld(true); b.expandByObject(o); }
  if (b.isEmpty()) return null; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, atras = false;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = SPx(V3(x, y, z)); if (q[2] >= 1) atras = true; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  return { x0, y0, x1, y1, atras, b }; }
// a ALTURA do bicho na tela (fração de H): do ponto mais alto do desenho até o chão, na vertical do centro (sem a perspectiva das quinas da caixa)
function altTela173(a) { const c = caixaTela173(a); if (!c) return 0; const cx = (c.b.min.x + c.b.max.x) / 2, cz = (c.b.min.z + c.b.max.z) / 2, qt = SPx(V3(cx, c.b.max.y, cz)), qc = SPx(V3(cx, 0, cz)); return (qc[1] - qt[1]) / H; }
// o VÃO (px) entre a caixa do bicho e a ELIPSE da cabeça desenhada de k (cabecaTela, com os acessórios); < 0 = sobrepõe
function vaoCabecaBicho173(a, k) { const c = caixaTela173(a), E = cabecaTela(k); if (!c || !E || c.atras) return 1e9; const [cx, cy] = E.px;
  const nx = clamp(cx, c.x0, c.x1), ny = clamp(cy, c.y0, c.y1), dx = nx - cx, dy = ny - cy; if (dx === 0 && dy === 0) return -1;
  const r = Math.hypot(dx, dy), re = 1 / Math.sqrt((dx / r / E.ax) ** 2 + (dy / r / E.ay) ** 2); return r - re; }
// o bicho cairia, na tela, sobre (ou a menos de 1% da largura de) a cabeça de algum cartão visível (regras 174/186/195)
const sobreCabeca173 = a => Object.entries(cards).some(([k, c]) => c.m.visible && vaoCabecaBicho173(a, k) < 0.03 * W);   // (a DECISÃO do fundo usa 3% de folga: entre as amostras o bicho anda; a REGRA AN1 continua 1%)
// o ângulo (graus) entre a FRENTE do bicho (o +x local, para onde a cabeça aponta) e a direção até a câmera, no chão: 90 = perfil, 0/180 = de frente/de costas;
//   e a ELEVAÇÃO da câmera vista do bicho (graus acima do horizonte)
function angBicho173(a) { const P = a.G.position, f = V3(1, 0, 0).applyQuaternion(a.G.quaternion).setY(0).normalize(), dc = cam.position.clone().sub(P), dh = Math.hypot(dc.x, dc.z);
  return { yaw: Math.acos(clamp(f.dot(V3(dc.x, 0, dc.z).normalize()), -1, 1)) * 180 / Math.PI, elev: Math.atan2(dc.y - 0.5, dh) * 180 / Math.PI }; }
// a cor (THREE.Color) de um material desenhado do bicho
const corMat173 = m => m && m.material && m.material.color ? m.material.color : null;
const rgbHex173 = h => [1, 3, 5].map(i => parseInt(h.replace('#', '').slice(i - 1, i + 1), 16) / 255);   // sRGB (a cor escrita, sem a conversão linear do THREE.Color)
const lumHex173 = h => { const [r, g, b] = rgbHex173(h); return 255 * (0.299 * r + 0.587 * g + 0.114 * b); };
// os pontos de pele: as cores PRINCIPAIS (lã/pelo) de cada bicho e a cor da cara
const LA_DE173 = new Map([...OV173.map((a, i) => [a, LA173[i % LA173.length]]), ...CARN173.map((a, i) => [a, LA173[(i * 2 + 1) % LA173.length]]), ...BODE173.map((a, i) => [a, ['#efe4cc', '#f2e8d4', '#ece0c6'][i]])]);
const JULGADOS173 = [GORDA, ...CARN173, ...BODE173];
const _deitaAnt173 = {}, _faixaAnt173 = {};
function auditoria173(res, vis) {
  const f = Math.round(_t * 30), vk = vis.map(([k]) => k);
  // (OV1 · regras 6/8/27/65/182) o BICHO DO VERBO na palavra (_alvo173: a0..b0): visível, INTEIRO no quadro e a ≥ 5% das bordas (nenhuma quina da caixa desenhada
  //   mais perto), e com ≥ 10% da ALTURA do quadro (o objeto-chave do verbo, regra 8)
  for (const A of _alvo173) { if (_t < A.a0 - 1e-6 || _t > A.b0 + 1e-6) continue; const a = A.a;
    if (!a.G.visible) { res.caixas.push(`BICHO DO VERBO: ${A.nome} invisível na palavra`); continue; }
    const c = caixaTela173(a), m = 0.05 * W;
    if (!c || c.atras || c.x0 < m || c.x1 > W - m || c.y0 < 0.05 * H || c.y1 > H - 0.05 * H) res.caixas.push(`BICHO DO VERBO: ${A.nome} cortado ou a menos de 5% da borda (x ${c ? c.x0.toFixed(0) : '?'}–${c ? c.x1.toFixed(0) : '?'}, y ${c ? c.y0.toFixed(0) : '?'}–${c ? c.y1.toFixed(0) : '?'} px)`);
    const al = altTela173(a); if (al < 0.10 - 1e-9) res.caixas.push(`BICHO DO VERBO: ${A.nome} com ${(al * 100).toFixed(2)}% da altura (< 10%: regra 8)`);
    // (AN2 · regra 186) de PERFIL ou 3/4 na palavra: o ângulo entre a frente dele e a câmera entre 45° e 135°, e a câmera a no máximo 45° acima dele (de cima perde a silhueta)
    const g = angBicho173(a); if (g.yaw < 45 - 1e-6 || g.yaw > 135 + 1e-6) res.caixas.push(`BICHO DE FRENTE: ${A.nome} a ${g.yaw.toFixed(2)}° da câmera (perfil ou 3/4 = 45–135°, regra 186)`);
    if (g.elev > 45 + 1e-6) res.caixas.push(`BICHO VISTO DE CIMA: ${A.nome} com a câmera ${g.elev.toFixed(2)}° acima (> 45°, regra 186)`);
    // (LZ1 · aviso 21/12 "a luz precisa TOCAR quem a recebe", regra 61) quando o verbo é da LUZ (luz: true): os pés do bicho dentro do NÚCLEO de uma poça/rio de luz
    //   (r ≤ 0,6 do raio: onde o alfa da textura é ≥ 0,75)
    if (A.luz) { const r = pocaEm173(V3(a.G.position.x, 0.045, a.G.position.z)); if (r > 0.6 + 1e-9) res.caixas.push(`LUZ NÃO TOCA: ${A.nome} com os pés a r ${r.toFixed(3)} da poça mais perto (> 0,6: fora do núcleo da luz)`); } }
  // (AN1 · regras 174/186/195) nenhum BICHO visível sobre a cabeça de alguém na tela: vão ≥ 1% da largura entre a caixa desenhada dele e a elipse da cabeça (chapéu, cabelo)
  for (const a of ANIM173) { if (!a.G.visible) continue; for (const k of vk) { const v = vaoCabecaBicho173(a, k); if (v < 0.01 * W - 1e-6) { res.caixas.push(`BICHO NA CABEÇA: ${NOME173.get(a)} a ${(v / W * 100).toFixed(2)}% da largura da cabeça de ${k} (< 1%: chapéu ou cabelo, regras 174/186)`); break; } } }
  // (RB1 · regra 113) PALAVRA DE GRUPO dos bichos ("as ovelhas", "todo mundo", "o rebanho", "elas"): desde a palavra, ≥ n bichos INTEIROS no quadro
  if (_rebanho173 && _t >= _rebanho173.desde - 1e-6) { let n = 0; for (const a of ANIM173) { if (!a.G.visible) continue; const c = caixaTela173(a); if (c && !c.atras && c.x0 >= 0 && c.x1 <= W && c.y0 >= 0 && c.y1 <= H) n++; }
    if (n < _rebanho173.n) res.caixas.push(`REBANHO "${_rebanho173.nome}": só ${n} bichos inteiros no quadro (< ${_rebanho173.n}, regra 113)`); }
  // (DT1 · regras 2/151/188) DEITAR/LEVANTAR sem troca por limiar, medido no DESENHO: o quanto as pernas de cada bicho estão dobradas (a escala delas: deitado = 0,38 ×
  //   (1 − escala) / 0,30) e o quanto a pata da frente está erguida (o giro dela / 0,95) mudam no máximo 1/9 por quadro (a transição inteira leva ≥ 0,3 s a 30 fps)
  for (const a of ANIM173) { if (!a.G.visible) continue; const id = NOME173.get(a), A = _deitaAnt173[id + '|' + (f - 1)], d = clamp(0.38 * (1 - a.pernas[0].scale.y) / 0.30), m = a.pernas[2].userData.manca || 0;
    _deitaAnt173[id + '|' + f] = { cena: _cena, d, m };
    if (A && A.cena === _cena) { if (Math.abs(d - A.d) > 1 / 9 + 1e-9) res.caixas.push(`DEITA SALTA: ${id} muda ${Math.abs(d - A.d).toFixed(4)} num quadro (> 1/9: a transição em menos de 0,3 s, regra 2)`);
      if (Math.abs(m - A.m) > 1 / 9 + 1e-9) res.caixas.push(`PATA SALTA: ${id} muda ${Math.abs(m - A.m).toFixed(4)} num quadro (> 1/9, regra 2)`); } }
  // (CR1 · conteúdo "sem sangue" e regras 2/14) o CURATIVO: a faixa surge por ESCALA (no máximo 1/9 por quadro), só com a ferida dentro do núcleo da luz;
  //   e NENHUM bicho tem cor vermelha (r − max(g, b) > 0,3: sangue, ferida aberta)
  if (_curativo173) { const { a } = _curativo173, k = FAIXA173.visible ? FAIXA173.scale.x : 0, A = _faixaAnt173[f - 1];   // a escala DESENHADA da faixa
    _faixaAnt173[f] = { cena: _cena, k };   // [v177 · regra 112] esta gravação estava DENTRO do comentário da linha de cima: a CR1 nunca comparava dois quadros
    if (A && A.cena === _cena && Math.abs(k - A.k) > 1 / 9 + 1e-9) res.caixas.push(`CURATIVO SALTA: a faixa muda ${Math.abs(k - A.k).toFixed(4)} num quadro (> 1/9: surge por escala em ≥ 0,3 s, regra 14)`);
    if (k > 0.01 && pocaEm173(V3(a.G.position.x, 0.045, a.G.position.z)) > 0.6 + 1e-9) res.caixas.push('CURATIVO fora da luz: a ferida não está no núcleo da poça quando a faixa surge'); }
  for (const a of ANIM173) { if (!a.G.visible) continue; let ruim = null; a.G.traverse(o => { if (ruim || !o.visible || !o.isMesh || o.material === SOMBRA_MAT) return; const c = corMat173(o); if (!c) return; const hx = c.getHexString(), [r, g, b] = rgbHex173(hx); if (r - Math.max(g, b) > 0.3 + 1e-9) ruim = hx; });
    if (ruim) { res.caixas.push(`VERMELHO em ${NOME173.get(a)} (#${ruim}: r − max(g, b) > 0,3 = sangue/ferida aberta, proibido)`); break; } }
  // (EM1 · regra 185 "sem violência se mede na PROJEÇÃO") "a gorda e a forte eu destruo": as GRANDES nunca encostam nas PEQUENAS na tela (as caixas desenhadas não se
  //   sobrepõem: vão ≥ 0 px), e nenhuma delas fica de frente para as pequenas andando para elas (sem investida)
  if (_empurra173) for (const g of _empurra173.grandes) for (const p of _empurra173.pequenas) { if (!g.G.visible || !p.G.visible) continue; const A = caixaTela173(g), B = caixaTela173(p); if (!A || !B) continue;
    const sx = Math.min(A.x1, B.x1) - Math.max(A.x0, B.x0), sy = Math.min(A.y1, B.y1) - Math.max(A.y0, B.y0); if (sx > 1e-6 && sy > 1e-6) res.caixas.push(`ENCOSTA: ${NOME173.get(g)} sobre ${NOME173.get(p)} na tela (${sx.toFixed(1)} × ${sy.toFixed(1)} px: lido como ataque, regra 185)`); }
  // (PE1 · conteúdo "nenhum mau marcado por cor mais escura") a lã/pelo de cada bicho JULGADO (a gorda, os carneiros, os bodes) tem luminância ≥ a da ovelha comum
  //   mais escura − 25 (de 255, sRGB)
  if (ANIM173.some(a => a.G.visible)) { const lumLa = a => lumHex173('#' + a.corpo.children[0].material.color.getHexString());   // a cor DESENHADA da lã/pelo (regra 188: mede o desenho, não o declarado)
    const comuns = OV173.filter(a => !JULGADOS173.includes(a)).map(lumLa), lo = Math.min(...comuns);
    for (const a of JULGADOS173) { const l = lumLa(a); if (l < lo - 25 - 1e-9) { res.caixas.push(`PELAGEM: ${NOME173.get(a)} (lum ${l.toFixed(2)}) mais escura que a ovelha comum mais escura (${lo.toFixed(2)}) − 25: a cor marca o lado julgado`); break; } } }
  // (JL1 · "julgar ENTRE ovelha e ovelha, entre carneiros e bodes") depois de 'desde': o RIO de luz (o 0) passa ENTRE os dois grupos na tela: todos os de A de um lado da
  //   linha do rio e todos os de B do outro (o centro da caixa desenhada de cada um)
  if (_julga173 && _t >= _julga173.desde - 1e-6) { const R = RIO173[0]; if (!R.visible) res.caixas.push('JULGAR: o rio de luz não está entre os grupos');
    else { R.updateMatrixWorld(); const P0 = SPx(R.localToWorld(V3(-0.75, 0, 0))), P1 = SPx(R.localToWorld(V3(0.75, 0, 0))), lado = a => { const c = caixaTela173(a); const cx = (c.x0 + c.x1) / 2, cy = (c.y0 + c.y1) / 2; return Math.sign((P1[0] - P0[0]) * (cy - P0[1]) - (P1[1] - P0[1]) * (cx - P0[0])); };
      const la = _julga173.A.filter(a => a.G.visible).map(lado), lb = _julga173.B.filter(a => a.G.visible).map(lado);
      if (!la.length || !lb.length || new Set(la).size > 1 || new Set(lb).size > 1 || la[0] === lb[0]) res.caixas.push(`JULGAR: o rio de luz não separa os dois grupos na tela (lados ${la.join(',')} | ${lb.join(',')})`); } }
  // (GC1 · regras 6/68/140, o glowCortado146 estendido às poças NOVAS de 173) o NÚCLEO (r ≤ 0,375 do quad, alfa ≥ 0,5) de cada RIO de luz e de cada POÇA nos pés
  //   (RIO173/PES173) nunca fica fatiado pela borda esquerda/direita do quadro: ou inteiro dentro, ou inteiro fora (a mesma conta da glowCortado146, que só via
  //   POCA_H/POCA_A/POCA_C)
  for (const [nome, ms] of [['RIO', RIO173], ['PÉS', PES173]]) ms.forEach((m, i) => { if (!m.visible || m.material.opacity < 0.05) return; m.updateMatrixWorld();
    const v = []; let n = 0; for (let j = 0; j < 24; j++) { const a = j / 24 * 2 * Math.PI, q = SPx(m.localToWorld(V3(0.375 * Math.cos(a), 0.375 * Math.sin(a), 0))); n++; if (q[2] < 1) v.push(q); }
    if (v.length < n || !v.length) return; if (Math.max(...v.map(q => q[1])) < 0 || Math.min(...v.map(q => q[1])) > H) return;
    const x0 = Math.min(...v.map(q => q[0])), x1 = Math.max(...v.map(q => q[0]));
    if ((x0 < 0 && x1 > 0) || (x0 < W && x1 > W)) res.caixas.push(`GLOW CORTADO (GC1) na borda ${x0 < 0 ? 'esquerda' : 'direita'}: a poça ${nome} ${i} com o núcleo de x ${x0.toFixed(1)} a ${x1.toFixed(1)} px (mancha fatiada: regras 6/68)`); });
  // (K16 · de 171 r3, regra 2 e o aviso de 21/12) SALTO DE POSE num quadro só (cotovelos, mãos e topo da cabeça, relativos ao ombro), em todo cartão visível
  saltoPose173(res, vis);
}
// [171 r3 → 173] K16 · SALTO DE POSE NUM QUADRO (a mesma regra de 171: d de um quadro > 3× o MAIOR dos dois vizinhos, vizinhos parados contam 1 px)
const _salto173 = {}, SALTO173_R = 3;
function pontosPose173(k) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || !D) return null;
  const SPp = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; }, o = SPp(poseCartao(k, 300, 455));
  const rel = (u, v) => { const p = SPp(poseCartao(k, u, v)); return [p[0] - o[0], p[1] - o[1]]; }, r = {};
  for (const sd of [-1, 1]) { const B = bracoPos(po.arms, sd), lado = sd < 0 ? 'esquerdo' : 'direito'; r['cotovelo ' + lado] = rel(...B.cot); r['mão ' + (sd < 0 ? 'esquerda' : 'direita')] = rel(...B.mao); }
  const top = D.coroa ? 50 : D.capacete ? 70 : D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0);
  r['topo da cabeça'] = rel(...rotCab(po, po.nega || 0, top + dv - 430)); return r; }
function saltoPose173(res, vis) { const f = Math.round(_t * 30);
  for (const [k] of vis) { const P = pontosPose173(k); if (!P) continue; _salto173[k + '|' + f] = { cena: _cena, P };
    const Q = [f - 3, f - 2, f - 1, f].map(i => _salto173[k + '|' + i]); if (Q.some(x => !x || x.cena !== _cena)) continue;
    for (const nome in P) { let d = [1, 2, 3].map(i => { const a = Q[i - 1].P[nome], b = Q[i].P[nome]; return a && b ? Math.hypot(b[0] - a[0], b[1] - a[1]) : NaN; }); if (d.some(isNaN)) continue;
      // o LIMITE EXATO (regra 140): no quadro 1530 (51,00 s, plano 24) a mão direita de pv2 recebe deslocamentos sintéticos (vizinhos 5,4 px; ou parados = piso de 1 px)
      if (k === 'pv2' && nome === 'mão direita' && f - 1 === SALTO173_Q) { if (TESTE === 'salto301' || TESTE === 'salto300') d = [5.4, (TESTE === 'salto301' ? 3.01 : 3.00) * 5.4, 5.4]; if (TESTE === 'piso301' || TESTE === 'piso300') d = [0, TESTE === 'piso301' ? 3.01 : 3.00, 0]; }
      const viz = Math.max(d[0], d[2], 1);
      if (d[1] > SALTO173_R * viz + 1e-9) { res.caixas.push(`SALTO DE POSE: ${nome} de ${k} anda ${d[1].toFixed(1)} px no quadro ${f - 1} (${((f - 1) / 30).toFixed(3)} s) = ${(d[1] / viz).toFixed(2)}× os vizinhos (${d[0].toFixed(1)} / ${d[2].toFixed(1)} px; > 3×: troca num quadro só, regra 2, K16)`); break; } } } }
const SALTO173_Q = 1560;   // 52,00 s (o plano 24, o povo parado ouvindo)
