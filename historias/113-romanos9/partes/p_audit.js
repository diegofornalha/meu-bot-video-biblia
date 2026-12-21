// ═════════ [113] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/113-romanos9/partes/testes.sh) ═════════
const _arcoAnt = {}, _rcI = new THREE.Raycaster();
let _topoSem = null; const _maoAnt113 = {}, _bracoAnt113 = {}, _penaAnt113 = {};   // a luminância do topo do quadro no passe SEM brilho (o AUDIT renderiza duas vezes: regra 42)
// o ponto P é VISTO? (nenhuma malha visível e opaca do cenário entre a câmera e ele; os cartões, o céu, o arco-íris e o que é transparente não contam)
function arcoIrisVisto(P) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const o = cam.position, dir = P.clone().sub(o), L = dir.length(); _rcI.set(o, dir.normalize()); _rcI.far = L - 0.5;
  for (const h of _rcI.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || m.parent === ARCO || (m.material && (m.material.transparent || m.material.side === THREE.BackSide))) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (v) return false; }
  return true; }
// [revisão 3 · regra 188] o ponto P é VISTO no desenho? dentro do quadro e sem nenhuma malha visível e opaca do cenário entre a câmera e ele (os cartões, o céu,
//   o que é transparente e as malhas de 'excl' não contam). Mede o DESENHO projetado, não a posição declarada
function vistoAte(P, excl) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const q = proj(P.x, P.y, P.z); if (!(q[2] < 1) || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) return false;
  const o = cam.position, dir = P.clone().sub(o), L = dir.length(); _rcI.set(o, dir.normalize()); _rcI.far = L - 0.004;
  for (const h of _rcI.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (excl && excl(m)) || (m.material && (m.material.transparent || m.material.side === THREE.BackSide))) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (v) return false; }
  return true; }
const _dePena = m => { for (let p = m; p; p = p.parent) if (p === PENA) return true; return m === TINT_M; };
// a fração da PENA à vista no quadro (6 pontos da haste e da pluma)
function penaVista() { if (!visivel(PENA)) return 0; const pts = [0.07, 0.1, 0.13, 0.16, 0.19].map(y => PENA.localToWorld(V3(0, y, 0))).concat([PENA.localToWorld(V3(0.008, 0.17, 0))]);
  return pts.filter(P => vistoAte(P, _dePena)).length / pts.length; }
// (R23) a distância na TELA (fração da largura) da PONTA da pena ao contorno projetado da FOLHA (0 = dentro dela)
function penaFolhaD() { const SP = P => { const r = proj(P.x, P.y, P.z); return [(r[0] + 1) / 2 * W, (1 - r[1]) / 2 * H]; }, q = SP(PENA.getWorldPosition(V3(0, 0, 0))), cs = [[-0.15, -0.12], [0.15, -0.12], [0.15, 0.12], [-0.15, 0.12]].map(([x, z]) => SP(PRANCHA.localToWorld(V3(x, 0.014, z))));
  let dentro = true, dmin = 1e9; for (let i = 0; i < 4; i++) { const A = cs[i], B = cs[(i + 1) % 4], C = cs[(i + 2) % 4], cr = (B[0] - A[0]) * (q[1] - A[1]) - (B[1] - A[1]) * (q[0] - A[0]), s2 = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); if (cr * s2 < 0) dentro = false;
    const L2 = (B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2, u = Math.max(0, Math.min(1, ((q[0] - A[0]) * (B[0] - A[0]) + (q[1] - A[1]) * (B[1] - A[1])) / L2)); dmin = Math.min(dmin, Math.hypot(q[0] - A[0] - u * (B[0] - A[0]), q[1] - A[1] - u * (B[1] - A[1]))); }
  return dentro ? 0 : dmin / W; }
// a fração da BOCA do TINTEIRO à vista (8 pontos da borda de cima)
function tinteiroVisto() { if (!TINT_M || !visivel(TINT_M)) return 0; const pts = []; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; pts.push(TINT_M.localToWorld(V3(0.04 * Math.cos(a), 0.045, 0.04 * Math.sin(a)))); }
  return pts.filter(P => vistoAte(P, _dePena)).length / pts.length; }
// a fração do ANTEBRAÇO (cotovelo → punho, 9 pontos) de k, lado sd, à vista (o desenho do cartão coberto por um objeto do cenário: a prancha, o tampo)
function antebracoVisto(k, sd) { const po = _pose[k]; if (!po || !po.arms) return 1; const b = bracoPos(po.arms, sd), pts = [];
  for (let i = 0; i <= 8; i++) pts.push(poseCartao(k, lerp(b.cot[0], b.mao[0], i / 9), lerp(b.cot[1], b.mao[1], i / 9)));
  return pts.filter(P => vistoAte(P, _dePena)).length / pts.length; }
const dTela = (A, Bp) => { const a = proj(A.x, A.y, A.z), b = proj(Bp.x, Bp.y, Bp.z); return Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2; };   // (de 108) distância na tela, em fração da largura
const lumTopo = () => { const c = topoQuadro(); return 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; };
function auditoria113(res, vis) {
  const vk = vis.map(([k]) => k), SP = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
  const cabecas = vk.map(k => [k, cabecaTela(k)]).filter(([, c]) => c && c.q[2] < 1);
  // (R1 · aliança) o ARCO-ÍRIS só no plano 13 (a partir de 36,2), OPACO (regra 14), crescendo sem salto (Δescala ≤ 0,12 por quadro), longe das CABEÇAS (3% da largura),
  //   PRESENTE na palavra "alianças" (36,80–37,30: escala ≥ 0,6), INTEIRO no quadro (nenhum ponto à vista fora da borda: cortado) e com as PONTAS escondidas atrás
  //   de algo (a muralha), nunca soltas no ar
  if (_cena.startsWith('13') && _t >= 36.8 && _t <= 37.3 && (!ARCO.visible || ARCO.scale.x < 0.6)) res.caixas.push('ARCO-ÍRIS AUSENTE na palavra "alianças" (36,80)');
  if (ARCO.visible) { if (!_cena.startsWith('13') || _t < 36.15) res.caixas.push('ARCO-ÍRIS fora do plano das alianças (13)');
    if (ARCO.children.some(m => m.material.transparent || m.material.opacity < 1)) res.caixas.push('ARCO-ÍRIS translúcido (regra 14)');
    const f = Math.round(_t * 30), A = _arcoAnt[f - 1]; if (A && A.cena === _cena && Math.abs(ARCO.scale.x - A.s) > 0.12) res.caixas.push(`ARCO-ÍRIS SALTA de escala ${A.s.toFixed(2)} → ${ARCO.scale.x.toFixed(2)} num quadro (regra 2)`);
    _arcoAnt[f] = { cena: _cena, s: ARCO.scale.x };
    const ext = ARCO_R + ARCO_F * 0.52, int = ARCO_R - 6 * ARCO_F - ARCO_F * 0.52, pts = []; let fora = null;
    for (let i = 0; i <= 90; i++) { const a = Math.PI * i / 90; for (const r of [ext, int]) { const P = ARCO.localToWorld(V3(r * Math.cos(a), r * Math.sin(a), 0)), s = SP(P); if (s[2] >= 1 || !arcoIrisVisto(P)) continue;
      if (s[0] < 0 || s[0] > W || s[1] < 0 || s[1] > H) { fora = fora || s; continue; } pts.push(s); } }
    if (fora) res.caixas.push(`ARCO-ÍRIS CORTADO pela borda do quadro (ponto à vista em ${fora[0].toFixed(0)}, ${fora[1].toFixed(0)} px)`);
    for (const a of [0, Math.PI]) for (const r of [ext, int]) { const P = ARCO.localToWorld(V3(r * Math.cos(a), r * Math.sin(a), 0)), s = SP(P);
      if (s[2] < 1 && s[0] >= 0 && s[0] <= W && s[1] >= 0 && s[1] <= H && arcoIrisVisto(P)) { res.caixas.push('ARCO-ÍRIS com a PONTA SOLTA no ar (o pé do arco à vista, sem nada na frente)'); break; } }
    for (const [k, c] of cabecas) { const r = Math.max(c.ax, c.ay);
      if (pts.some(([x, y]) => Math.hypot(x - c.px[0], y - c.px[1]) < r + 0.03 * W)) { res.caixas.push(`ARCO-ÍRIS encostado na cabeça de ${k} (< 3%: vira coroa/auréola)`); break; } } }
  // (R2 · "separado de Cristo") ANTES de _separa.antes Paulo está DENTRO da luz (o eixo da coluna a menos de um raio dele, na tela); DEPOIS de _separa.desde ele está FORA
  //   (mais que o raio + meia-largura), a LUZ continua acesa e PARADA onde estava, e o rosto nunca sorri (é dor, não alívio)
  if (_separa && cards[_separa.k].m.visible) { const P = cards[_separa.k].m.position, d = cam.position.distanceTo(P), mpx = W / 2 / (d * Math.tan(cam.fov * Math.PI / 360) * W / H);
    const qa = SP(V3(CIL_A.G.position.x, 1.0, CIL_A.G.position.z)), qp = SP(V3(P.x, 1.0, P.z)), dx = Math.abs(qa[0] - qp[0]);
    if (_t < _separa.antes) { if (!CIL_A.G.visible || CIL_A.o < 0.5) res.caixas.push(`SEPARADO: antes do passo a luz não está acesa (${_separa.k} tem de começar DENTRO dela)`);
      else if (dx > CIL_A.r * 0.6 * mpx) res.caixas.push(`SEPARADO: antes do passo ${_separa.k} está FORA da luz (${dx.toFixed(0)} px do eixo > ${(CIL_A.r * 0.6 * mpx).toFixed(0)} px)`); }
    if (_t >= _separa.desde) { if (!CIL_A.G.visible || CIL_A.o < 0.5) res.caixas.push('SEPARADO: a luz SUMIU (ela fica onde estava)');
      else { if (Math.abs(CIL_A.G.position.x - LUZ_S.x) > 0.01 || Math.abs(CIL_A.G.position.z - (LUZ_S.z - 0.55)) > 0.01) res.caixas.push('SEPARADO: a luz SAIU do lugar');
        if (dx < (CIL_A.r + 0.3) * mpx) res.caixas.push(`SEPARADO: ${_separa.k} ainda DENTRO da luz (${dx.toFixed(0)} px < ${((CIL_A.r + 0.3) * mpx).toFixed(0)} px)`); } }
    if (_t >= _separa.antes && FAMILIA((_pose[_separa.k] || {}).e) === 'alegre') res.caixas.push(`SEPARADO: ${_separa.k} SORRINDO ('${_pose[_separa.k].e}')`); }
  // (R3 · regras 16/93) a PENA de Paulo: NA mão (a ponta a ≤ 4% da largura da mão) ou EM PÉ no tinteiro, nunca solta no ar
  if (visivel(PENA)) { if (_pena === 'mao') { const P = PENA.localToWorld(V3(0, 0.06, 0)); if (dTela(maoW('paulo', 1), P) > 0.04) res.caixas.push(`PENA fora da mão de paulo (${(dTela(maoW('paulo', 1), P) * 100).toFixed(1)}%)`); }
    else { const P = PENA.getWorldPosition(V3(0, 0, 0)); if (Math.hypot(P.x - TINT.x, P.z - TINT.z) > 0.03 || Math.abs(P.y - ESCR_H - 0.03) > 0.02) res.caixas.push(`PENA solta no ar (fora do tinteiro: ${P.y.toFixed(2)} m)`); } }
  // (R4 · regras 28/42) a GLÓRIA: o CENTRO do halo sempre ACIMA da borda de cima (vem de fora do quadro; dentro dele vira sol/disco) e, acesa (≥ 0,9), CLAREIA o topo
  //   do quadro em ≥ 40 de luminância sobre o mesmo quadro sem ela (medido no render)
  if (_semBrilho) _topoSem = { t: _t, l: lumTopo() };
  if (_cena.startsWith('13') || _cena.startsWith('21')) for (const m of POOLS.p) { if (!m.visible || m.material.opacity < 0.02 || m.scale.x < 10) continue; const q = proj(m.position.x, m.position.y, m.position.z);
    if (q[2] < 1 && q[1] < 1.0) { res.caixas.push(`GLÓRIA com o centro DENTRO do quadro (y ${q[1].toFixed(2)}: vira sol, regra 28)`); break; } }
  if (!_semBrilho && _gloria && _gloria.o >= 0.9 && _topoSem && Math.abs(_topoSem.t - _t) < 1e-6) { const dl = lumTopo() - _topoSem.l; if (dl < 40) res.caixas.push(`GLÓRIA sem contraste: o topo clareia só ${dl.toFixed(0)} (< 40: regra 42)`); }
  // (R5 · tom) a TRISTEZA e a DOR (07 depois de "tristeza", 08): Paulo nunca sorri
  if (cards.paulo.m.visible && ((_cena.startsWith('07') && _t > 18.9) || _cena.startsWith('08')) && FAMILIA((_pose.paulo || {}).e) === 'alegre') res.caixas.push(`TRISTEZA: paulo SORRINDO ('${_pose.paulo.e}')`);
  // (R6 · regras 28/107) as ESTRELAS: cada uma com raio ≤ 2% da largura (pontinho, nunca orbe/bolha) e o CÉU do plano das estrelas ESCURO (o alto do céu com luminância ≤ 110)
  if (_ceuEstrelas) { const c = skyMat.uniforms.top.value, l = 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); if (l > 110) res.caixas.push(`ESTRELAS em céu CLARO (o alto do céu com luminância ${l.toFixed(0)} > 110: lê como bolhas/neve)`);
    for (const m of ESTR113) { if (!m.visible) continue; const d = cam.position.distanceTo(m.position), wM = 2 * d * Math.tan(cam.fov * Math.PI / 360) * W / H, r = m.scale.x / 2 / wM;
      if (r > 0.02) { res.caixas.push(`ESTRELA grande demais (raio ${(r * 100).toFixed(1)}% da largura > 2%)`); break; } } }
  for (const m of [...POOLS.b, ...POOLS.q]) if (_ceuEstrelas && m.visible && m.material.opacity > 0.05 && m.position.distanceTo(cam.position) > 40) { res.caixas.push('ESTRELA com HALO (disco de brilho em volta)'); break; }
  // (R7 · regra 109) as JUNTAS VERTICAIS da muralha (faixas): nenhuma a menos de 2% da largura do TOPO de uma cabeça cujo topo esteja na altura da muralha
  if (_juntasMuro.length) for (const [k, c] of cabecas) { const yT = c.px[1] - c.ay, xs = _juntasMuro.map(x => SP(V3(x, 2.0, MURO_FRENTE))), yA = SP(V3(c.q[0], MURO_TOPO, MURO_FRENTE));
    const top = SP(V3(MURO_H[0], MURO_TOPO, MURO_FRENTE))[1], bas = SP(V3(MURO_H[0], 0, MURO_FRENTE))[1];
    if (yT < top || yT > bas) continue;
    const s = xs.find(([x, , z]) => z < 1 && Math.abs(x - c.px[0]) < 0.02 * W + c.ax * 0.3); if (s) { res.caixas.push(`FAIXA vertical da muralha a menos de 2% do topo da cabeça de ${k} (fio de marionete: regra 109)`); break; } }
  // (R8 · regra 139) as AMEIAS (a faixa de 4,2 a 4,75 m da muralha): nada a menos de 3% da ALTURA do topo de uma cabeça (ameias + cabeça = coroa)
  if (_fora && cards && MURO_M.some(m => visivel(m))) for (const [k, c] of cabecas) { const T = topoCartao(k), q = SP(V3(T.x, T.y, T.z)), d = cam.position.distanceTo(T);
    const dir = V3(T.x, T.y, T.z).sub(cam.position), kz = (MURO_FRENTE - cam.position.z) / dir.z; if (!(kz > 1)) continue;
    const Xm = cam.position.x + dir.x * kz; if (Math.abs(Xm - MURO_H[0]) > MURO_L / 2) continue;
    const yB = SP(V3(Xm, MURO_TOPO, MURO_FRENTE))[1], yC = SP(V3(Xm, AMEIA_TOPO, MURO_FRENTE))[1], yT = c.px[1] - c.ay;
    const dist = yT >= yC && yT <= yB ? 0 : Math.min(Math.abs(yT - yB), Math.abs(yT - yC));
    if (dist < 0.03 * H) { res.caixas.push(`AMEIAS da muralha a ${(dist / H * 100).toFixed(1)}% do topo da cabeça de ${k} (< 3%: vira coroa, regra 139)`); break; } }
  // (R9 · regras 4/133) quem ORA junta as mãos À ALTURA DO PEITO (v ≤ 560) e com os COTOVELOS junto do corpo (u entre 150 e 450): no cinto e de cotovelos abertos = mão na cintura
  for (const k of _orantes) { const po = _pose[k]; if (!po || !po.arms || !cards[k].m.visible) continue; for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd);
    if (b.mao[1] > 560 || b.cot[0] < 150 || b.cot[0] > 450) { res.caixas.push(`ORAÇÃO de ${k} com as mãos no CINTO ou os cotovelos para fora (mão v ${b.mao[1].toFixed(0)}, cotovelo u ${b.cot[0].toFixed(0)}: regras 4/133)`); break; } } }
  // (R10 · regra 27) a LEI: as TÁBUAS na mão do ancião com ≥ 10% da altura do quadro
  if (_lei && visivel(TABUAS)) { const b = new THREE.Box3().setFromObject(TABUAS), ys = [b.min.y, b.max.y].map(y => SP(V3((b.min.x + b.max.x) / 2, y, (b.min.z + b.max.z) / 2))[1]), h = Math.abs(ys[0] - ys[1]) / H;
    if (h < 0.10) res.caixas.push(`TÁBUAS DA LEI pequenas (${(h * 100).toFixed(1)}% < 10% da altura)`); }

  // ——— [revisão 2] ———
  // (R11 · regra 71, de 127) PUPILAS NO ALTO do olho (cima > 0,3): com o olho aberto lê como REVIRAR os olhos; olhar para o alto = a cabeça erguida (ergue)
  for (const k of vk) { const po = _pose[k]; if (po && (po.cima || 0) > 0.3) res.caixas.push(`PUPILAS NO ALTO do olho de ${k} (cima ${po.cima.toFixed(2)} > 0,3: revirar os olhos, regra 71)`); }
  // (R12 · regra 2, de 127) nenhuma MÃO desenhada SALTA: de um quadro para o seguinte do MESMO plano, cada mão anda no máximo 5% da largura na tela
  // (R13 · regra 2) nenhum BRAÇO SOME (ou aparece) de um quadro para o outro dentro do plano (o semBraco do abraço trocava num quadro)
  { const f = Math.round(_t * 30);
    for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
      const sb = String(po.semBraco || ''), B = _bracoAnt113[k + '|' + (f - 1)]; _bracoAnt113[k + '|' + f] = { cena: _cena, sb };
      if (B && B.cena === _cena && B.sb !== sb) res.caixas.push(`BRAÇO de ${k} SOME/APARECE num quadro ('${B.sb}' → '${sb}': regra 2)`);
      for (const sd of [-1, 1]) { const q = SP(poseCartao(k, ...bracoPos(po.arms, sd).mao)), id = k + '|' + sd, A = _maoAnt113[id + '|' + (f - 1)]; _maoAnt113[id + '|' + f] = { cena: _cena, q };
        if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > 0.05) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 2)`); break; } } } } }
  // (R14 · regra 53) nenhum BRAÇO ou MÃO DENTRO de um objeto sólido (a escrivaninha, a mesinha, a pedra das tábuas): pontos do braço desenhado (no plano do cartão)
  //   dentro da caixa do móvel e abaixo do tampo (2 cm de folga)
  { const caixas = [];
    if (cards.paulo && visivel(cards.paulo.m)) caixas.push(['a escrivaninha', ESCR.x - 0.33, ESCR.x + 0.33, ESCR_H - 0.02, ESCR.z - 0.23, ESCR.z + 0.23]);
    if (MESA_LG.visible) caixas.push(['a mesinha', MESA_L.x - 0.4, MESA_L.x + 0.4, MESA_LH - 0.02, MESA_L.z - 0.25, MESA_L.z + 0.25]);
    if (PEDRA_T.visible) { const b = new THREE.Box3().setFromObject(PEDRA_T); caixas.push(['a pedra', b.min.x, b.max.x, b.max.y - 0.02, b.min.z, b.max.z]); }
    for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue; let ach = null;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); for (let i = 0; i <= 8 && !ach; i++) { const a = i / 8, [u, v] = i <= 4 ? [lerp(b.sh[0], b.cot[0], a * 2), lerp(b.sh[1], b.cot[1], a * 2)] : [lerp(b.cot[0], b.mao[0], a * 2 - 1), lerp(b.cot[1], b.mao[1], a * 2 - 1)], P = poseCartao(k, u, v);
        for (const [nome, x0, x1, yT, z0, z1] of caixas) if (P.x > x0 && P.x < x1 && P.y < yT && P.y > 0 && P.z > z0 && P.z < z1) { ach = `${sd < 0 ? 'BRAÇO esquerdo' : 'BRAÇO direito'} de ${k} DENTRO d${nome.slice(0, 1) === 'a' ? nome : 'e ' + nome} (atravessa o objeto: regra 53)`; break; } } }
      if (ach) res.caixas.push(ach); } }
  // (R15 · regras 28/42) a GLÓRIA não ESTOURA: no topo do quadro (80 linhas) no máximo 1% dos pixels quase brancos (R, G e B ≥ 248)
  if (_gloria && !_semBrilho) { const gl = R.getContext(), n = 80, b = new Uint8Array(W * n * 4); gl.readPixels(0, H - n, W, n, gl.RGBA, gl.UNSIGNED_BYTE, b); let c = 0;
    for (let i = 0; i < b.length; i += 4) if (b[i] >= 248 && b[i + 1] >= 248 && b[i + 2] >= 248) c++;
    if (c / (W * n) > 0.01) res.caixas.push(`GLÓRIA ESTOURADA: ${(c / (W * n) * 100).toFixed(1)}% do topo em branco puro (> 1%: vira sol/holofote)`); }
  // (R15b · v114 revisão 7 · regras 23/33/54/67) com a glória acesa, NENHUMA EMENDA NEUTRA no alto (0–30% da altura): numa linha, um trecho horizontal CONTÍNUO de pixels
  //   neutros (max−min < 25, 60 < lum < 230: o critério do céu cinza) com mais de 2% da largura (> 21,6 px) é ERRO. A r6 reprovou por isso: a ponta esmaecida dos feixes
  //   dourados sobre o azul passava pelo cinza (149,147,143) em 35–49% da largura. A borda lateral suavizada de um feixe dá trechos de 1–4 px (não é faixa)
  if (_gloria && !_semBrilho) { const gl = R.getContext(), n = Math.round(H * 0.3), b = new Uint8Array(W * n * 4); gl.readPixels(0, H - n, W, n, gl.RGBA, gl.UNSIGNED_BYTE, b); let mx = 0, my = 0, mc = null;
    for (let y = 0; y < n; y++) { let run = 0; for (let x = 0; x < W; x++) { const i = 4 * (y * W + x), r = b[i], g = b[i + 1], bl = b[i + 2], mm = Math.max(r, g, bl) - Math.min(r, g, bl), l = 0.299 * r + 0.587 * g + 0.114 * bl;
      if (mm < 25 && l > 60 && l < 230) { run++; if (run > mx) { mx = run; my = y; mc = [r, g, bl]; } } else run = 0; } }
    if (mx / W > 0.02) res.caixas.push(`EMENDA NEUTRA no alto: trecho cinza contínuo de ${mx} px (${(mx / W * 100).toFixed(2)}% > 2% da largura) a ${((n - 1 - my) / H * 100).toFixed(1)}% da altura, ${mc.join(',')} (a luz vira faixa cinza: regras 23/33/67)`); }
  // (R16 · regra 53) a mão POUSADA nas tábuas a no máximo 2,5% da largura do contorno delas (na tela)
  if (_lei && visivel(TABUAS) && _pose[_lei.k] && _pose[_lei.k].arms) { const bb = new THREE.Box3().setFromObject(TABUAS), pts = [];
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) pts.push(SP(V3(x, y, z)));
    const x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
    const m = SP(poseCartao(_lei.k, ...bracoPos(_pose[_lei.k].arms, 1).mao)), dx = Math.max(x0 - m[0], 0, m[0] - x1), dy = Math.max(y0 - m[1], 0, m[1] - y1), d = Math.hypot(dx, dy) / W;
    if (d > 0.025) res.caixas.push(`MÃO de ${_lei.k} a ${(d * 100).toFixed(1)}% das TÁBUAS (> 2,5%: não está pousada nelas)`); }

  // ——— [revisão 3] ———
  // (R17 · regras 16/188) a PENA medida no DESENHO: de um quadro para o seguinte do MESMO plano ela nunca SOME da tela (≥ 50% dos pontos à vista → < 50%): um quadro basta
  //   (a pena que vira 'tinteiro' fora do quadro ou atrás da prancha era um teletransporte, v114 r3)
  { const f = Math.round(_t * 30), v = penaVista(), A = _penaAnt113[f - 1]; _penaAnt113[f] = { cena: _cena, v };
    if (A && A.cena === _cena && A.v >= 0.5 && v < 0.5) res.caixas.push(`PENA SOME da tela num quadro (${(A.v * 100).toFixed(0)}% → ${(v * 100).toFixed(0)}% à vista: regras 16/188)`);
  // (R18 · regra 188) a pena 'no tinteiro' à vista exige o TINTEIRO à vista (≥ 50% da boca dele no quadro e sem nada na frente): senão ela está em pé no nada
    if (_pena === 'tinteiro' && v >= 0.5 && tinteiroVisto() < 0.5) res.caixas.push(`TINTEIRO escondido: a pena está 'no tinteiro' mas só ${(tinteiroVisto() * 100).toFixed(0)}% da boca dele aparece (< 50%: regra 188)`); }
  // (R19 · regras 55/188) o ANTEBRAÇO de quem está no _foco nunca fica mais da METADE escondido por um objeto do cenário (a prancha, o tampo, as tábuas):
  //   antebraço coberto vira um espinho ou uma cunha (v114 r3, 8,90–8,97 s)
  for (const k of _foco) { if (!cards[k] || !visivel(cards[k].m) || !_pose[k] || !_pose[k].arms) continue;
    for (const sd of [-1, 1]) { const fr = antebracoVisto(k, sd);
      if (fr < 0.5) { res.caixas.push(`ANTEBRAÇO ${sd < 0 ? 'esquerdo' : 'direito'} de ${k} COBERTO pelo cenário (${(fr * 100).toFixed(0)}% à vista < 50%: vira espinho ou mão sem braço, regras 55/188)`); break; } } }
  // (R20 · regra 61) a COLUNA de luz acesa (≥ 0,5) num plano da luz cai SOBRE alguém do _foco: o eixo, na tela, dentro da meia-largura (0,45 m) do cartão de um deles.
  //   Exceção escrita: o "separado" do 08 DEPOIS do passo (a luz fica, ele saiu: R2 confere isso)
  for (const C of CILS) { if (!C.G.visible || C.o < 0.5 || (_separa && _t >= _separa.antes)) continue; let ok = false, melhor = 1e9;
    for (const k of _foco) { const m = cards[k] && cards[k].m; if (!m || !visivel(m)) continue; const a = yawDe(m), y = m.position.y + 0.9, cx = proj(m.position.x, y, m.position.z)[0],
      hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * Math.cos(a), y, m.position.z - 0.45 * m.scale.x * Math.sin(a))[0] - cx), lx = proj(C.G.position.x, y, C.G.position.z)[0];
      melhor = Math.min(melhor, Math.abs(lx - cx) / hw); if (Math.abs(lx - cx) <= hw) ok = true; }
    if (!ok) res.caixas.push(`LUZ SEM NINGUÉM: a coluna acesa não cai sobre ninguém do _foco (eixo a ${melhor < 1e8 ? melhor.toFixed(2) : '∞'} meias-larguras: regra 61)`); }
  // (R21 · regras 151/160) o CÉU do 13 e do 21 é o do LUGAR e da HORA do 12 (a rua de dia): a glória é luz que ENTRA, não o céu que muda de cor (lia como pôr do sol)
  if (_cena.startsWith('13') || _cena.startsWith('21')) { const c0 = new THREE.Color(AMB.cafar.top), c1 = new THREE.Color(AMB.cafar.hor), t0 = skyMat.uniforms.top.value, h0 = skyMat.uniforms.hor.value, dc = (A, B) => Math.max(Math.abs(A.r - B.r), Math.abs(A.g - B.g), Math.abs(A.b - B.b)) * 255;
    if (dc(c0, t0) > 2 || dc(c1, h0) > 2) res.caixas.push(`CÉU do ${_cena.slice(0, 2)} diferente do lugar (o do 12, a rua de dia): Δ ${Math.max(dc(c0, t0), dc(c1, h0)).toFixed(0)} (regra 160: a glória vira pôr do sol)`); }
  // (R22 · regras 107/167) as TÁBUAS nunca ficam APOIADAS em nada (em pé sobre um bloco leem como LÁPIDE): nenhuma malha opaca do cenário a menos de 0,25 m abaixo da base delas;
  //   e as DUAS mãos encostam nelas (R16 vale para as duas)
  if (_lei && visivel(TABUAS)) { const bb = new THREE.Box3().setFromObject(TABUAS), cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2, o = V3(cx, bb.min.y + 0.02, cz);
    _rcI.set(o, V3(0, -1, 0)); _rcI.far = 0.27; if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m));
    const apoio = _rcI.intersectObjects(scene.children, true).find(h => { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (m.material && m.material.transparent)) return false; for (let p = m; p; p = p.parent) { if (!p.visible) return false; if (p === TABUAS) return false; } return true; });
    if (apoio) res.caixas.push(`TÁBUAS APOIADAS num objeto (${(o.y - 0.02 - apoio.point.y).toFixed(2)} m abaixo da base): em pé sobre um bloco leem como lápide (regras 107/167)`);
    if (_pose[_lei.k] && _pose[_lei.k].arms) { const pts = []; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) pts.push(SP(V3(x, y, z)));
      const x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
      const m = SP(poseCartao(_lei.k, ...bracoPos(_pose[_lei.k].arms, -1).mao)), d = Math.hypot(Math.max(x0 - m[0], 0, m[0] - x1), Math.max(y0 - m[1], 0, m[1] - y1)) / W;
      if (d > 0.025) res.caixas.push(`MÃO esquerda de ${_lei.k} a ${(d * 100).toFixed(1)}% das TÁBUAS (> 2,5%: as duas mãos seguram)`); } }
  // (R23 · regras 16/93 · revisão 4) ESCREVER: durante a escrita a PONTA da pena encosta na FOLHA, medida na tela: o ponto projetado da ponta fica dentro do contorno projetado
  //   da folha ou a no máximo 2,5% da largura dele (regra 93); pena no ar, longe da folha, lê como "segura/mostra uma pena"
  if (_escrevendo && visivel(PENA) && _pena === 'mao') { const d = penaFolhaD(); if (d > 0.025) res.caixas.push(`ESCREVER: a ponta da pena a ${(d * 100).toFixed(1)}% da FOLHA (> 2,5%: pena no ar, regras 16/93)`); }
}
