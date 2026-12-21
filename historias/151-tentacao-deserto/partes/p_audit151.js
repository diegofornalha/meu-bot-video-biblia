// ═════════ [151] AUDIT própria da tentação no deserto (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   EL  ELENCO: o tentador é VOZ FORA DO QUADRO — nenhum cartão além de Jesus entra no quadro; os anjos (anjo1, anjo2) só no 19. Um cartão conta quando o retângulo
//       do desenho (u 75–525, v 150–925, a mesma caixa do _foco) toca o quadro (≥ 1 px dentro)
//   VA  VENTO ALTO: os tufos do vento de areia (a presença do tentador, 05 e 18) com o centro a ≤ VENTO_TETO do chão (nunca de pé, nunca uma figura)
//   VR  VENTO NO ROSTO: o disco de NENHUM tufo (na frente ou atrás) toca o círculo da cabeça de Jesus na tela (a folga < 0 = ERRO)
//   PC  PÃO CEDO: as pedras NÃO viram pão — o pão (PAO12) só aparece no 19, a partir do 1º quadro dele (PAO_DESDE151: ele nasce na mão do anjo que cresce: r1, bloq. 1/2)
//   GF  GLÓRIA FORA: as cúpulas dos reinos só acendem no 14 e no 15 (emissivo ≤ GLORIA_FORA fora deles: nada de "glória" quando o tentador já foi embora)
//   GL  GLÓRIA FRACA: no 14 depois de "glória" (GLORIA_T[1]) e no 15 inteiro, a cúpula mais acesa ≥ GLORIA_MIN (o verbo "mostra a glória" tem de se ver)
//   FM  FOME: no 04 depois de "fome" (FOME_T[1]) a mão esquerda de Jesus está na BARRIGA: u 235–365 e v em (540, 640] (abaixo da caixa do peito, acima do quadril)
//   BR  BEIRA: no alto do templo (10, 11) Jesus fica a ≥ BEIRA_FOLGA da beira (z ≤ TEMPLO_Z − BEIRA_FOLGA): ele NÃO se joga
//   FX  a COLUNA DE LUZ das cenas 02/08/17 passa pelas MESMAS medidas do céu aberto de 145 (que lá só rodavam com os anjos de 145): o eixo sobre Jesus (regra 80),
//       ninguém mais no miolo, nada de branco neutro nem canal estourado, nenhum pico na cabeça, a borda sem vinco, os quads com alfa zero na borda
const VENTO_TETO = 0.9, GLORIA_FORA = 0.15, GLORIA_MIN = 0.9, FOME_V = [540, 640], FOME_U = [235, 365], BEIRA_FOLGA = 0.3;
// o retângulo do desenho de k na tela (NDC), a mesma caixa do _foco
function caixaCartao151(k) { const xs = [], ys = []; for (const u of [75, 525]) for (const v of [150, 925]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); xs.push(q[0]); ys.push(q[1]); }
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; }
// a folga (em px da largura) entre o disco de um tufo e o círculo da cabeça de k: < 0 = encosta/cobre
function folgaVento151(m, k) { const q = proj(m.position.x, m.position.y, m.position.z), r = 0.38 * m.scale.x / cam.position.distanceTo(m.position) / Math.tan(cam.fov * Math.PI / 360);
  const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), rc = Math.abs(qe[0] - qf[0]) * W / H;
  return (Math.hypot((q[0] - qf[0]) * W / H, q[1] - qf[1]) - r - rc) * H / 2; }
//   [r1] regras novas da revisão 1 (cada uma com o caso grosseiro e o caso no LIMITE EXATO em testes.sh):
//   MB  MÃO NO BRILHO (bloq. 1, regras 16/55/135/177): enquanto o pão é do anjo (figura de luz), a mão que o segura fica FORA do corpo de luz: u ≤ MAO_LUZ_U (lado −1)
//       ou u ≥ 600 − MAO_LUZ_U (lado +1). Sobre o corpo, o braço e a mão somem no brilho e o pão flutua
//   AC  ANJO PRONTO NO CORTE (bloq. 2, regras 2/14): no 1º quadro do 19 cada anjo tem ≤ ANJO_CORTE_ALT da altura do quadro (o aparecer — crescer — acontece DENTRO do plano)
//   QN  QUARENTA SEM NOITE (bloq. 3): no 03, de 5,50 a 5,70 ("noites" 5,66) o topo do céu tem luminância (sRGB) ≤ NOITE_LUM e ≥ 5 estrelas no quadro
//   VT  VENTO TARDE (bloq. 4): no 05, de CHEGA_W + 0,1 até 10,4 s, ao menos um tufo do vento com o centro DENTRO do quadro (ele chega NA palavra "chega")
//   VC  VENTO SEM CONTRASTE (bloq. 4, regra 42): no 05 (9,7–10,4) e no 06 (12,6–13,3) o vento soma ≥ VENTO_GANHO de luminância no render (média 3×3, com − sem os tufos)
//   BA  BEIRA SEM ALTURA (bloq. 5): no 11 ao menos uma casa do pátio lá embaixo (15 m) com o centro dentro do quadro
//   OB  OLHAR QUE NÃO DESCE (bloq. 5, regra 131): no 11 depois de OLHA11_T[1] o queixo de Jesus ≥ OLHA11_QX (a cabeça desce para o vazio; as pupilas e o giro: O1)
//   RI  REINO CORTADO (bloq. 6): no 14 ao menos um reino com a caixa INTEIRA dentro do quadro (|x|, |y| ≤ 1)
const MAO_LUZ_U = 154, ANJO_CORTE_ALT = 0.08, NOITE_LUM = 90, CHEGA_W = 9.58, VENTO_GANHO = 40, OLHA11_QX = 0.3;
// o ganho de luminância do vento no render: o quadro com e sem os tufos (o maior aumento, média 3×3)
function ventoGanho151() { const fs = FUMOS.filter(m => m.visible); if (!fs.length) return 0; const gl = R.getContext(), A = new Uint8Array(4 * W * H), B = new Uint8Array(4 * W * H);
  R.render(scene, cam); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, A); fs.forEach(m => m.visible = false); R.render(scene, cam); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, B); fs.forEach(m => m.visible = true); R.render(scene, cam);
  const L = (X, i) => 0.299 * X[i] + 0.587 * X[i + 1] + 0.114 * X[i + 2]; let mx = 0;
  for (let y = 1; y < H - 1; y += 2) for (let x = 1; x < W - 1; x += 2) { let d = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const i = 4 * ((y + dy) * W + x + dx); d += L(A, i) - L(B, i); } mx = Math.max(mx, d / 9); }
  return mx; }
// a altura (fração do quadro) do desenho de k na tela (do topo da cabeça aos pés)
// a luminância do topo do céu em sRGB (o uniform guarda LINEAR; em linear o azul de dia daria ~54 e passaria)
const srgb151 = x => x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055;
const lumCeu151 = () => { const c = skyMat.uniforms.top.value; return 255 * (0.299 * srgb151(c.r) + 0.587 * srgb151(c.g) + 0.114 * srgb151(c.b)); };
const altTela151 = k => { const a = proj(...poseCartao(k, 300, 150).toArray()), b = proj(...poseCartao(k, 300, 940).toArray()); return Math.abs(a[1] - b[1]) / 2; };
// a menor folga (NDC) da caixa de um grupo até a borda do quadro (< 0 = cortado)
function folgaCaixa151(G) { const b = new THREE.Box3().setFromObject(G); let f = Infinity;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] >= 1) return -Infinity; f = Math.min(f, 1 - Math.abs(q[0]), 1 - Math.abs(q[1])); }
  return f; }
function auditoria151(res, vis) {
  const em = n => _cena.startsWith(n), visK = k => cards[k] && cards[k].m.visible;
  // EL
  const pode = ['jesus', ...(em('19') ? ['anjo1', 'anjo2'] : [])];
  for (const [k] of vis) { if (pode.includes(k)) continue; const c = caixaCartao151(k);
    if (c.x1 > -1 + 2 / W && c.x0 < 1 - 2 / W && c.y1 > -1 + 2 / H && c.y0 < 1 - 2 / H) res.caixas.push(`ELENCO: o cartão de ${k} no quadro (x ${c.x0.toFixed(4)}..${c.x1.toFixed(4)}): o tentador é só voz e os anjos só no 19`); }
  // VA / VR
  if (_vento151 && _vento151.ps) { const ts = _vento151.ps.filter(m => m && m.visible && m.material.opacity >= 0.05);   // (as duas medidas independentes: um tufo alto não esconde um no rosto)
    const alto = ts.find(m => m.position.y > VENTO_TETO); if (alto) res.caixas.push(`VENTO ALTO: um tufo com o centro a ${alto.position.y.toFixed(4)} m do chão (> ${VENTO_TETO}: lê figura de pé)`);
    if (visK('jesus')) { const fs = ts.map(m => folgaVento151(m, 'jesus')), f = Math.min(Infinity, ...fs); if (f < 0) res.caixas.push(`VENTO NO ROSTO de jesus: o tufo encosta na cabeça (folga ${f.toFixed(2)} px < 0)`); } }
  // PC
  if (PAO12.m.visible && _t < PAO_DESDE151 - 1e-6) res.caixas.push(`PÃO antes da hora: o pão no quadro em ${_t.toFixed(3)} s (< ${PAO_DESDE151.toFixed(2)}: as pedras NÃO viram pão)`);
  // GF / GL
  { const es = REINOS.map(([G, cup]) => visivel(G) ? cup.material.emissiveIntensity : 0), mx = Math.max(...es);
    if (!em('14') && !em('15') && mx > GLORIA_FORA) res.caixas.push(`GLÓRIA FORA do 14/15: uma cúpula com emissivo ${mx.toFixed(4)} (> ${GLORIA_FORA})`);
    if ((em('14') && _t >= GLORIA_T[1] - 1e-6) || em('15')) { if (mx < GLORIA_MIN) res.caixas.push(`GLÓRIA FRACA: a cúpula mais acesa com emissivo ${mx.toFixed(4)} (< ${GLORIA_MIN})`); } }
  // FM
  if (em('04') && _fome151 && _t >= FOME_T[1] - 1e-6 && visK('jesus')) { const [u, v] = bracoPos(_pose.jesus.arms, -1).mao;
    if (!(u >= FOME_U[0] && u <= FOME_U[1] && v > FOME_V[0] && v <= FOME_V[1])) res.caixas.push(`FOME: a mão esquerda de jesus fora da barriga (u ${u.toFixed(3)}, v ${v.toFixed(3)}: precisa u ${FOME_U[0]}–${FOME_U[1]}, v ${FOME_V[0]}–${FOME_V[1]})`); }
  // BR
  if (_beira151 && visK(_beira151.k)) { const z = cards[_beira151.k].m.position.z; if (z > TEMPLO_Z - BEIRA_FOLGA) res.caixas.push(`BEIRA: ${_beira151.k} a ${(TEMPLO_Z - z).toFixed(4)} m da beira do templo (< ${BEIRA_FOLGA}: lê que vai pular)`); }
  // FX (só quando o bloco do céu aberto de 145 não roda)
  if (_feixe && !_anjos145 && visK(_feixe.k)) { const k = _feixe.k, J = cards[k];
    const ax = SPx(_feixe.P)[0], cx = SPx(J.m.position)[0], half = Math.abs(SPx(poseCartao(k, 430, 700))[0] - SPx(poseCartao(k, 300, 700))[0]);
    if (Math.abs(ax - cx) > half) res.caixas.push(`FEIXE fora de ${k}: o eixo a ${Math.abs(ax - cx).toFixed(2)} px do cartão (meia-largura ${half.toFixed(2)} px: regra 80)`);
    const meio = _feixe.ms.find(m => m.userData.feixe === 'largo'), hf = meio ? 0.5 * meio.scale.x * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / cam.position.distanceTo(meio.position) * 0.6 : 0;
    for (const [o] of vis) { if (o === k) continue; const ox = SPx(cards[o].m.position)[0], oh = Math.abs(SPx(poseCartao(o, 430, 700))[0] - SPx(poseCartao(o, 300, 700))[0]);
      if (Math.abs(ox - ax) - oh < hf) res.caixas.push(`FEIXE pega ${o}: o cartão a ${(Math.abs(ox - ax) - oh).toFixed(2)} px do eixo (< ${hf.toFixed(2)} px do miolo: regra 80)`); }
    if (!_semBrilho) { const b = feixeBranco145(); res.feixeBranco = b;
      if (b && b.nc > 0) res.caixas.push(`LUZ ESTOURADA em canal colorido: ${b.nc} px com dois canais ≥ ${ESTOURO_CANAL} onde a luz soma (regras 28/125)`);
      if (b && b.n > 0) res.caixas.push(`LUZ ESTOURADA em branco neutro: ${b.n} px com min ≥ ${BRANCO_MIN} e max − min < ${BRANCO_COR} onde a luz soma (regras 28/107)`); }
    if (_feixe.kd >= 0.999 && !_semBrilho) { const pc = feixePico145(); res.feixePico = pc;
      if (pc && pc.cab > pc.col) res.caixas.push(`PICO NA CABEÇA de ${k}: o feixe soma +${pc.cab.toFixed(1)} junto da cabeça > +${pc.col.toFixed(1)}, o máximo da coluna acima (lê auréola: regras 13/28/125)`);
      const r = feixeRampa145(); res.feixeRampa = r;
      if (r) { if (r.ini > FEIXE_RAMPA_INI) res.caixas.push(`FEIXE COM VINCO: a luz somada começa na borda com inclinação ${r.ini.toFixed(4)}/px (> ${FEIXE_RAMPA_INI}: regra 140)`);
        if (r.px < FEIXE_RAMPA_PX) res.caixas.push(`FEIXE COM VINCO: a borda sobe de 2% a 90% em só ${r.px} px (< ${FEIXE_RAMPA_PX}: regra 140)`);
        if (r.partida > FEIXE_RAMPA_SUAVE) res.caixas.push(`FEIXE COM VINCO: a borda parte em ${r.partida.toFixed(3)}× a inclinação média da subida (> ${FEIXE_RAMPA_SUAVE}: regra 140)`); } }
    for (const m of [..._feixe.ms, POCA_H]) { if (!m.visible) continue; const a = bordaAlfa145(m); if (a > 0) { res.caixas.push(`LUZ COM BORDA: a textura de um quad de luz tem alfa ${(a / 255).toFixed(4)} (${a}/255) na borda (> 0: regra 140)`); break; } } }
  // ——— [r1] ———
  // MB
  if (_maoLuz151 && visK(_maoLuz151.k)) { const { k, sd } = _maoLuz151, u = bracoPos(_pose[k].arms, sd).mao[0], ok = sd < 0 ? u <= MAO_LUZ_U : u >= 600 - MAO_LUZ_U;
    if (!ok) res.caixas.push(`MÃO NO BRILHO: a mão de ${k} que segura o pão em u ${u.toFixed(4)} (sobre o corpo de luz: precisa ${sd < 0 ? '≤ ' + MAO_LUZ_U : '≥ ' + (600 - MAO_LUZ_U)})`); }
  // AC
  if (em('19') && _t < CORTES151[18] + 1.5 / 30) for (const a of ['anjo1', 'anjo2']) if (visK(a)) { const h = altTela151(a); if (h > ANJO_CORTE_ALT) res.caixas.push(`ANJO PRONTO NO CORTE: ${a} já com ${(h * 100).toFixed(3)}% da altura no 1º quadro do 19 (> ${ANJO_CORTE_ALT * 100}%: o aparecer acontece no plano)`); }
  // QN
  if (em('03') && _t >= 5.5 - 1e-6 && _t <= 5.7 + 1e-6) { const lum = lumCeu151(), n = ESTRELAS.filter(m => m.visible && (q => q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1)(proj(m.position.x, m.position.y, m.position.z))).length;
    if (lum > NOITE_LUM || n < 5) res.caixas.push(`QUARENTA SEM NOITE: o topo do céu com luminância ${lum.toFixed(4)} (> ${NOITE_LUM}?) e ${n} estrelas no quadro (< 5?) em "noites"`); }
  // VT
  if (em('05') && _t >= CHEGA_W + 0.1 - 1e-6 && _t <= 10.4) { const ts = (_vento151 && _vento151.ps || []).filter(m => m.visible && m.material.opacity >= 0.05), xs = ts.map(m => proj(m.position.x, m.position.y, m.position.z)[0]);
    if (!xs.some(x => Math.abs(x) < 1)) res.caixas.push(`VENTO TARDE: nenhum tufo com o centro no quadro em ${_t.toFixed(2)} s (o mais perto em x ${xs.length ? Math.max(...xs).toFixed(4) : '—'}: ele chega NA palavra)`); }
  // VC
  if (!_semBrilho && ((em('05') && _t >= 9.7 && _t <= 10.4) || (em('06') && _t >= 12.6 && _t <= 13.3))) { const g = ventoGanho151(); res.ventoGanho = g; if (g < VENTO_GANHO) res.caixas.push(`VENTO SEM CONTRASTE: o vento soma só +${g.toFixed(2)} de luminância (< ${VENTO_GANHO}: regra 42)`); }
  // BA
  if (_altura151) { const n = CASAS_PATIO.filter(m => (q => q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1)(proj(...m.getWorldPosition(V3(0, 0, 0)).toArray()))).length; if (!n) { const f = Math.max(...CASAS_PATIO.map(m => (q => q[2] < 1 ? 1 - Math.max(Math.abs(q[0]), Math.abs(q[1])) : -9)(proj(...m.getWorldPosition(V3(0, 0, 0)).toArray())))); res.caixas.push(`BEIRA SEM ALTURA: nenhuma casa do pátio lá embaixo no quadro do 11 (a mais perto com folga ${f.toFixed(4)})`); } }
  // OB
  if (em('11') && _t >= OLHA11_T[1] - 1e-6 && visK('jesus')) { const qx = (_pose.jesus || {}).queixo || 0; if (qx < OLHA11_QX) res.caixas.push(`OLHAR QUE NÃO DESCE: o queixo de jesus em ${qx.toFixed(4)} (< ${OLHA11_QX}: ele olha o vazio lá embaixo)`); }
  // RI
  if (_reinoInteiro151) { const f = Math.max(...REINOS.map(([G]) => folgaCaixa151(G))); if (f < 0) res.caixas.push(`REINO CORTADO: nenhum reino inteiro no quadro do 14 (a maior folga ${f.toFixed(4)} < 0)`); }
}
