// ═════════ [170] AUDIT própria (os adereços e os verbos novos desta história) ═════════
// (P1 · regras 16/138) ADEREÇO NOVO SOLTO NO AR: a roca, o fuso e o fardo de lã e linho, visíveis, estão numa mão (_segura com o nome) ou POUSADOS: a base a ≤ 4 cm
//   do tampo declarado (_apoio170; a roca, de pé no chão: y 0). Mais de 4 cm = ERRO
// (P2 · regras 5/97) VERBO NA PALAVRA: de 0,30 s a 0,60 s depois do início de "pega" (lã e linho), "segura" (a roca), "pega" (o fuso) e "segura" (50,88: a roca),
//   a mão da MULHER já segura o objeto do verbo; senão ERRO (a ação atrasada mais de 0,30 s não se lê como o verbo)
// (P3) o FIO da roca: visível, as duas pontas a ≤ 2 cm da lã da roca e do topo do fuso (o fio nunca fica solto no ar nem atravessa o quadro sem o fuso)
// (P4 · regra 8) os RUBIS: em "rubi" (14,12–14,76) a caixinha à vista, INTEIRA no quadro e com ≥ 10% da altura do quadro (r2: era 6%; a regra 8 pede ≥ 10%)
// (P5 · regra 112) as PÉTALAS caídas (fim do plano 21) ficam no tampo do banquinho: |y − tampo| ≤ 3 cm e dentro da largura dele; senão "pétala no ar"
// (P6 · regras 3/77/183, r2) BRAÇO SUPERIOR CRUZA O TRONCO ("Z" / meio X): o cotovelo entra na METADE DE DENTRO do próprio lado do tronco, isto é, fica mais de
//   43 px para dentro do próprio ombro (43 = metade dos 86 px entre o ombro, u 214/386, e a linha do meio, u 300) = ERRO em QUALQUER quadro, de qualquer cartão visível
//   (o braço que desce para dentro e o antebraço que volta para fora é o "Z" do fuso; os dois cotovelos para dentro são o X). Limite exato: 43 px passa, 44 px acusa.
// (P7 · regra 132, r2) LÃ ENCOSTANDO NA CABEÇA NUM CLOSE (plano com _alt ≥ 0,40, o mínimo de close/momento-título da regra 7): cada tufo desenhado da lã da roca e do
//   fardo (círculo projetado) a menos de 3% da largura do quadro do contorno da cabeça desenhada (cabecaTela: o mesmo contorno das regras 185/199, com véu, cabelo e
//   barba) de QUALQUER cartão visível = ERRO (3% = a medida de "encostar" das regras 185/199)
// (P8 · regra 65 e aviso de 21/12, r2 · 3º) OBJETO DO VERBO CORTADO PELA BORDA: o objeto do verbo de cada plano (a lista OBJ_VERBO170: a flor com o vaso no 21, o cesto
//   no 16 e no 24, a roca, o fuso, o fardo, a mecha, a panela, o pão, os rubis), quando visível, fica INTEIRO no quadro e a ≥ 5% da borda: a caixa projetada dele
//   (caixaTela, a mesma da sonda borda.js) a ≥ 5% da largura das bordas de lado e a ≥ 5% da altura das bordas de cima e de baixo. Menos de 5% = ERRO (5% = a folga da
//   mão na borda da regra 156). Limite exato: 4,9% acusa, 5,1% passa.
const P6_LIM = 43, P7_LIM = 0.03, P8_LIM = 0.05;
const OBJ_VERBO170 = () => ({ '05': [['rubis', RUBIS]], '08': [['panela', PANELA.m]], '09': [['pão', PAOZ.m]], '10': [['lã e linho', LALINHO.m]], '11': [['lã e linho', LALINHO.m], ['mecha', MECHA.m]],
  '12': [['roca', ROCA.m]], '13': [['fuso', FUSO.m]], '15': [['pão', PAOZ.m]], '16': [['cesto', CESTO_H.m]], '20': [['roca', ROCA.m], ['fuso', FUSO.m]], '21': [['flor', VASO]], '24': [['cesto', CESTO_H.m]] });
function margemObj(A) { const b = caixaTela([A]); if (!b) return null; return { m: b.atras ? -1 : Math.min(b.x0 + 1, 1 - b.x1, b.y0 + 1, 1 - b.y1) / 2, b }; }
const BOLAS_ROCA = [[90, 60, 44], [62, 100, 40], [118, 100, 40], [70, 150, 42], [112, 150, 42], [90, 196, 40], [90, 120, 44]], BOLAS_LAL = [[56, 86, 40], [92, 62, 40], [96, 112, 40], [130, 90, 38], [60, 128, 34]];
function laCabecaGap(k) { const E = cabecaTela(k); if (!E || E.q[2] >= 1) return null; const P = v => [(v[0] + 1) / 2 * W, (1 - v[1]) / 2 * H]; let mn = null;
  for (const [nome, A, bolas] of [['roca', ROCA, BOLAS_ROCA], ['fardo', LALINHO, BOLAS_LAL]]) { if (!A.m.visible) continue;
    for (const [x, y, r] of bolas) { const C = ptAdereco(A, x, y), R = ptAdereco(A, x + r, y), qc = proj(C.x, C.y, C.z); if (qc[2] >= 1) continue; const pc = P(qc), pr = P(proj(R.x, R.y, R.z)), rp = Math.hypot(pr[0] - pc[0], pr[1] - pc[1]);
      const g = (Math.hypot((pc[0] - E.px[0]) / E.ax, (pc[1] - E.px[1]) / E.ay) - 1) * Math.min(E.ax, E.ay) - rp; if (!mn || g < mn.g) mn = { g, nome }; } }
  return mn; }
const VERBOS170 = [[25.84, 'lã e linho'], [30.76, 'roca'], [31.95, 'fuso'], [50.88, 'roca']];
function auditoria170(res, vis) {
  for (const [nome, A, base, y0] of [['roca', ROCA, ROCA_BASE, 0], ['fuso', FUSO, FUSO_BASE, null], ['lã e linho', LALINHO, LAL_BASE, null]]) { if (!A.m.visible) continue;
    if (_segura.some(sg => sg.nome === nome)) continue;
    const B0 = ptAdereco(A, ...base), ap = _apoio170.find(x => x[1] === A), yA = ap ? ap[3] : y0;
    if (yA === null || Math.abs(B0.y - yA) > 0.04) res.caixas.push(`${nome.toUpperCase()} solto no ar (sem mão e sem apoio: base em y ${B0.y.toFixed(3)}${yA === null ? '' : ', apoio ' + yA.toFixed(3)}) [170 P1]`); }
  for (const [w, nome] of VERBOS170) if (_t >= w + 0.30 && _t < w + 0.60 && !_segura.some(sg => sg.nome === nome && sg.dono === 'mulher'))
    res.caixas.push(`VERBO sem a ação: a mulher não segura ${nome} ${(_t - w).toFixed(2)} s depois da palavra (${w.toFixed(2)}) [170 P2]`);
  if (FIO.visible) { const L0 = FIO.scale.z, d = V3(0, 0, 1).applyQuaternion(FIO.quaternion), A = FIO.position.clone().addScaledVector(d, -L0 / 2), Bp = FIO.position.clone().addScaledVector(d, L0 / 2);
    if (!ROCA.m.visible || !FUSO.m.visible) res.caixas.push('FIO sem a roca ou sem o fuso [170 P3]');
    else { const da = A.distanceTo(ptAdereco(ROCA, ...ROCA_LA)), db = Bp.distanceTo(ptAdereco(FUSO, ...FUSO_TOPO)); if (da > 0.02 || db > 0.02) res.caixas.push(`FIO solto: pontas a ${da.toFixed(3)} m da lã e ${db.toFixed(3)} m do fuso (> 0,02) [170 P3]`); } }
  if (_t >= 14.12 && _t < 14.76) { if (!visivel(RUBIS)) res.caixas.push('RUBIS fora da tela na palavra "rubi" [170 P4]');
    else { const b = new THREE.Box3().setFromObject(RUBIS); let fora = false; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora = true; }
      const al = altObj([RUBIS]); if (fora) res.caixas.push('RUBIS cortados pela borda na palavra "rubi" [170 P4]'); if (al < 0.10) res.caixas.push(`RUBIS pequenos na palavra "rubi" (${(al * 100).toFixed(1)}% < 10%) [170 P4]`); } }
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), dentro = (b.sh[0] - b.cot[0]) * sd; if (dentro > P6_LIM) { res.caixas.push(`BRAÇO SUPERIOR CRUZA O TRONCO: ${k} ${sd < 0 ? 'esquerdo' : 'direito'} (cotovelo ${dentro.toFixed(1)} px para dentro do ombro > ${P6_LIM}) [170 P6]`); break; } } }
  for (const [nome, A] of OBJ_VERBO170()[_cena.slice(0, 2)] || []) { if (!visivel(A)) continue; const r = margemObj(A); if (r && r.m < P8_LIM) res.caixas.push(`OBJETO DO VERBO (${nome}) a ${(r.m * 100).toFixed(2)}% da borda do quadro (< 5%) [170 P8]`); }
  if (_alt >= 0.40) for (const [k] of vis) { const g = laCabecaGap(k); if (g && g.g < P7_LIM * W) res.caixas.push(`LÃ (${g.nome}) encosta na cabeça de ${k} (${(g.g / W * 100).toFixed(2)}% < 3% da largura) [170 P7]`); }
  if (_cena.startsWith('21') && VASO.visible && _t > 54.35) for (const [i, p] of PETALAS.entries()) { const P = p.getWorldPosition(new THREE.Vector3());
    if (Math.abs(P.y - BANQ.h) > 0.03 || Math.abs(P.x - BANQ.x) > BANQ.w / 2 || Math.abs(P.z - BANQ.z) > BANQ.d / 2 + 0.02) { res.caixas.push(`PÉTALA ${i} fora do tampo depois de cair (y ${P.y.toFixed(3)} / tampo ${BANQ.h}; dx ${(P.x - BANQ.x).toFixed(2)}, dz ${(P.z - BANQ.z).toFixed(2)}) [170 P5]`); break; } }
}
