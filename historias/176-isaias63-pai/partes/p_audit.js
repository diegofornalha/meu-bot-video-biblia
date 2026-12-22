// ═════════ [113] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/113-romanos9/partes/testes.sh) ═════════
const _arcoAnt = {}, _rcI = new THREE.Raycaster();
let _topoSem = null; const _maoAnt113 = {}, _bracoAnt113 = {}, _penaAnt113 = {}, _viraAnt164 = {};   // a luminância do topo do quadro no passe SEM brilho (o AUDIT renderiza duas vezes: regra 42)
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
// [164 r1] o quanto o ROSTO de k sobe na tela (fração da altura da cabeça desenhada), refazendo as contas do toon2: o centro do rosto em (300, 275 − 26·ergue),
//   o queixo desce 58·queixo e a cabeça gira p.cabeca graus em volta do pescoço (300, 430)
function rostoErguido(k) { const po = _pose[k] || {}, er = po.ergue || 0, q = Math.min(1, po.queixo || 0), a = (po.cabeca || 0) * Math.PI / 180;
  const SP = P => { const r = proj(P.x, P.y, P.z); return [(r[0] + 1) / 2 * W, (1 - r[1]) / 2 * H]; }, dx = 0, dy = 275 - 26 * er - 430;
  const x = 300 + dx * Math.cos(a) - dy * Math.sin(a), y = 430 + dx * Math.sin(a) + dy * Math.cos(a) + 58 * q;
  const A = SP(poseCartao(k, 300, 275)), B = SP(poseCartao(k, x, y)), T = SP(poseCartao(k, 300, 135)), Bo = SP(poseCartao(k, 300, 415));
  return (A[1] - B[1]) / Math.abs(Bo[1] - T[1]); }
// [164 r1] o cartão mais perto da mão DIREITA de k na tela (fora o próprio k) e a distância da mão ao corpo dele (fração da largura)
function palmaDestino(k) { const SP = P => { const r = proj(P.x, P.y, P.z); return [(r[0] + 1) / 2 * W, (1 - r[1]) / 2 * H]; }, [mu, mv] = bracoPos(_pose[k].arms, 1).mao;
  const ms = [[0, 0], [-48, -12], [48, -12], [0, 30]].map(([du, dv]) => SP(poseCartao(k, mu + du, mv + dv))); let best = { k: null, d: 1e9 };   // a CONCHA desenhada (o centro e as pontas: as de toon2)
  for (const c of Object.keys(cards)) { if (c === k || !visivel(cards[c].m)) continue; const ps = [[170, 430], [430, 430], [170, 980], [430, 980]].map(([u, v]) => SP(poseCartao(c, u, v)));
    if (_pose[c] && _pose[c].arms) for (const sd of [-1, 1]) { const [u, v] = bracoPos(_pose[c].arms, sd).mao; for (const [du, dv] of [[-28, -28], [28, 28]]) ps.push(SP(poseCartao(c, u + du, v + dv))); }   // e as mãos dele (raio 19 + contorno)
    const x0 = Math.min(...ps.map(p => p[0])), x1 = Math.max(...ps.map(p => p[0])), y0 = Math.min(...ps.map(p => p[1])), y1 = Math.max(...ps.map(p => p[1]));
    const d = Math.min(...ms.map(m => Math.hypot(Math.max(x0 - m[0], 0, m[0] - x1), Math.max(y0 - m[1], 0, m[1] - y1)))) / W; if (d < best.d) best = { k: c, d }; }
  return best; }
// [164 r1] a luminância média de uma caixa de 9 × 9 px em volta do ponto de tela (x, y a partir do alto)
let _luzSem = null;
function lumCaixa(p) { const gl = R.getContext(), x = Math.max(0, Math.min(W - 9, Math.round(p[0]) - 4)), y = Math.max(0, Math.min(H - 9, Math.round(p[1]) - 4)), b = new Uint8Array(9 * 9 * 4);
  gl.readPixels(x, H - y - 9, 9, 9, gl.RGBA, gl.UNSIGNED_BYTE, b); let s = 0; for (let i = 0; i < b.length; i += 4) s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; return s / 81; }
function auditoria164(res, vis) {
  const vk = vis.map(([k]) => k), SP = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
  const cabecas = vk.map(k => [k, cabecaTela(k)]).filter(([, c]) => c && c.q[2] < 1);
  // (R1 · [164]) nenhum ARCO-ÍRIS nesta história (o recurso da 113 fica desligado: aceso em qualquer quadro = ERRO)
  if (ARCO.visible) res.caixas.push('ARCO-ÍRIS fora do plano (não há aliança nesta história)');
  // (R3 · regras 16/93) a PENA de Paulo: NA mão (a ponta a ≤ 4% da largura da mão) ou EM PÉ no tinteiro, nunca solta no ar
  if (visivel(PENA)) { if (_pena === 'mao') { const P = PENA.localToWorld(V3(0, 0.06, 0)); if (dTela(maoW('paulo', 1), P) > 0.04) res.caixas.push(`PENA fora da mão de paulo (${(dTela(maoW('paulo', 1), P) * 100).toFixed(1)}%)`); }
    else { const P = PENA.getWorldPosition(V3(0, 0, 0)); if (Math.hypot(P.x - TINT.x, P.z - TINT.z) > 0.03 || Math.abs(P.y - ESCR_H - 0.03) > 0.02) res.caixas.push(`PENA solta no ar (fora do tinteiro: ${P.y.toFixed(2)} m)`); } }
  // (R4 · [164 r1] regras 28/87) a GLÓRIA de 113 (os feixes de canto e a faixa dourada-branca no alto) NÃO é mais usada: lia como SOL fora do quadro num dia azul.
  //   Acesa em qualquer quadro = ERRO (a luz do Pai é a COLUNA atrás de quem recebe, nos planos abertos, e o CONTRALUZ, nos closes)
  if (_gloria || GLORIA_M.visible || RAIOS.some(m => m.visible)) res.caixas.push('GLÓRIA de feixes/faixa no alto acesa (lê como sol fora do quadro: regra 87; use a coluna ou o contraluz)');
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
  // (K8 · regras 2/191 · [164 r2]) a TROCA FRENTE↔PERFIL nunca é seca: entre dois quadros seguidos do mesmo plano em que a cabeça de k troca de frente para perfil
  //   (ou volta), (a) a cabeça está ESTREITA nos dois quadros (p.estreita ≥ 0,8: largura ≤ 66%), (b) no quadro de frente o rosto já GIROU (p.gira ≥ 0,9) e,
  //   na ida para o perfil, (c) a virada durou ≥ 9 quadros (0,3 s): os 9 quadros de frente antes da troca já tinham p.gira > 0,05
  { const f = Math.round(_t * 30);
    for (const k of vk) { const po = _pose[k]; if (!po) continue;
      const cur = { cena: _cena, pf: po.perfil ? 1 : 0, ps: po.perfil ? Math.sign(po.perfil) : 0, es: po.estreita || 0, gi: po.gira || 0 };   /* [v181 r3 · c10] ps: o lado do perfil */ _viraAnt164[k + '|' + f] = cur;
      const A = _viraAnt164[k + '|' + (f - 1)]; if (!A || A.cena !== _cena || A.pf === cur.pf) continue;
      const fr = A.pf ? cur : A, es = Math.min(A.es, cur.es), sP = (A.pf ? A.ps : cur.ps) || 1, gd = fr.gi * sP;   /* [v181 r3 · c10] o giro medido NO SENTIDO do perfil (para a esquerda: gira < 0) */
      if (es < 0.8) { res.caixas.push(`VIRA DE PERFIL SECO: a cabeça de ${k} troca ${A.pf ? 'perfil→frente' : 'frente→perfil'} num quadro sem estreitar (estreita ${es.toFixed(2)} < 0,80: regra 2)`); continue; }
      if (gd < 0.9) { res.caixas.push(`VIRA DE PERFIL SECO: ${k} troca para o perfil com o rosto de frente ainda sem girar (gira ${gd.toFixed(2)} no sentido do perfil < 0,90: regra 2)`); continue; }
      if (!A.pf) { let n = 0; for (let i = 1; i <= 9; i++) { const B = _viraAnt164[k + '|' + (f - i)]; if (B && B.cena === _cena && !B.pf && B.gi * sP > 0.05) n++; else break; }
        if (n < 9) res.caixas.push(`VIRA DE PERFIL CURTA: a virada de ${k} durou ${n} quadros antes da troca (< 9 = 0,3 s: regra 2)`); } } }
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
    // [176] quem RECEBE a luz pode ser o OBJETO do verbo, declarado em _luzAlvo ("quando tu desce, os montes tremem": a luz desce SOBRE o monte, sem ninguém perto, K18):
    //   a mesma conta, com a meia-largura do alvo (o raio do monte na altura em que a luz pousa) no lugar da do cartão
    if (_luzAlvo && C === _luzAlvo.C) { const A = _luzAlvo, cx = proj(A.x, A.y, A.z)[0], rr = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), hw = Math.abs(proj(A.x + rr.x * A.r, A.y, A.z + rr.z * A.r)[0] - cx), lx = proj(C.G.position.x, A.y, C.G.position.z)[0];
      melhor = Math.min(melhor, Math.abs(lx - cx) / hw); if (Math.abs(lx - cx) <= hw + 1e-12) ok = true; }
    if (!ok) res.caixas.push(`LUZ SEM NINGUÉM: a coluna acesa não cai sobre ninguém do _foco (eixo a ${melhor < 1e8 ? melhor.toFixed(2) : '∞'} meias-larguras: regra 61)`); }
  // (R23 · regras 16/93 · revisão 4) ESCREVER: durante a escrita a PONTA da pena encosta na FOLHA, medida na tela: o ponto projetado da ponta fica dentro do contorno projetado
  //   da folha ou a no máximo 2,5% da largura dele (regra 93); pena no ar, longe da folha, lê como "segura/mostra uma pena"
  if (_escrevendo && visivel(PENA) && _pena === 'mao') { const d = penaFolhaD(); if (d > 0.025) res.caixas.push(`ESCREVER: a ponta da pena a ${(d * 100).toFixed(1)}% da FOLHA (> 2,5%: pena no ar, regras 16/93)`); }
  // ═════════ [164] as regras próprias desta história (cada uma com um caso que PRECISA falhar e um no LIMITE EXATO que não pode acusar: partes/testes.sh) ═════════
  // (K1 · conteúdo) "O MUNDO NÃO RECONHECE": quem é "de fora" (_deFora.fora) nunca é o de pele mais escura do quadro: a menor luminância de pele entre os de fora visíveis
  //   tem de ser ≥ a menor entre os de dentro visíveis (empate passa). E quem é de fora nunca tem cara de RAIVA (perplexo/neutro: não entender não é ser mau)
  if (_deFora) { const lp = k => { const c = new THREE.Color(ELENCO[k].pele); c.convertLinearToSRGB(); return 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); };
    const vf = _deFora.fora.filter(k => cards[k] && visivel(cards[k].m)), vd = _deFora.dentro.filter(k => cards[k] && visivel(cards[k].m));
    if (vf.length && vd.length) { const mf = Math.min(...vf.map(lp)), md = Math.min(...vd.map(lp)), kf = vf.find(k => lp(k) === mf);
      if (mf < md) res.caixas.push(`PELE: o mais escuro do quadro é "de fora" (${kf}, luminância ${mf.toFixed(2)} < ${md.toFixed(2)} da comunidade): ninguém é marcado como "o mundo" pela pele (K1)`); }
    for (const k of vf) if (FAMILIA((_pose[k] || {}).e) === 'raiva') { res.caixas.push(`DE FORA BRAVO: ${k} com cara de raiva ('${_pose[k].e}': não entender não é ser mau, K1)`); break; } }
  // (K3 · regras 32/98) "VAI SE PURIFICANDO": de _agua164.a a _agua164.b o FIO d'água termina NA CONCHA de quem lava (a ponta do fio, na tela, a ≤ 2,5% da largura
  //   da mão direita desenhada) e a água TRANSBORDA (gotas descendo da mão). Fio que cai na pia ou ao lado da mão = a água não chega
  if (_agua164 && _t >= _agua164.a && _t <= _agua164.b && cards[_agua164.k].m.visible) { const k = _agua164.k;
    if (!_jato || _jato.naPia) res.caixas.push(`PURIFICA: na palavra a água cai na PIA, não na mão de ${k} (K3)`);
    else { const d = dTela(_jato.P, maoW(k, 1)); if (d > 0.025) res.caixas.push(`PURIFICA: o fio termina a ${(d * 100).toFixed(2)}% da mão de ${k} (> 2,5%: a água não chega na concha, K3)`);
      if (!_gotasMao.length) res.caixas.push(`PURIFICA: a água não transborda da concha de ${k} (K3)`); } }
  // (K4 · regras 16/27/93) "QUEM SEGURA ESSA ESPERANÇA": a LAMPARINA acesa nas mãos de _lampa164.k: (a) cada mão a ≤ 2,5% da largura do contorno projetado dela;
  //   (b) da base à ponta da chama com ≥ 10% da altura do quadro (objeto que decide o plano, regra 27)
  if (_lampa164 && visivel(LAMPA_H) && _pose[_lampa164.k] && _pose[_lampa164.k].arms) { const k = _lampa164.k; LAMPA_H.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(LAMPA_H), pts = []; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) pts.push(SP(V3(x, y, z)));
    const x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
    for (const sd of [-1, 1]) { const m = SP(poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)), d = Math.hypot(Math.max(x0 - m[0], 0, m[0] - x1), Math.max(y0 - m[1], 0, m[1] - y1)) / W;
      if (d > 0.025) { res.caixas.push(`LAMPARINA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d * 100).toFixed(2)}% dela (> 2,5%: não está segurando, K4)`); break; } }
    const hb = SP(V3((bb.min.x + bb.max.x) / 2, bb.min.y, (bb.min.z + bb.max.z) / 2)), Ft = CHAMA_H.localToWorld(V3(0, 0.05, 0)), ht = SP(Ft), h = Math.abs(hb[1] - ht[1]) / H;
    if (h < 0.10) res.caixas.push(`LAMPARINA pequena: da base à chama ${(h * 100).toFixed(2)}% da altura (< 10%: regra 27, K4)`); }
  // (K5 · regras 71/131 · [164 r1]) "VER COMO ELE É" / "CHAMADO FILHO": de _olhaLuz.a a _olhaLuz.b o ROSTO de quem vê está ERGUIDO para a luz do alto, MEDIDO NO DESENHO:
  //   o centro do rosto (como o toon2 o desenha: ergue, cabeca, queixo) sobe na tela pelo menos _olhaLuz.min da altura da cabeça desenhada (o r1 passava só no dado:
  //   ergue 1 = 26 px, 10% da cabeça, não se via); e a LUZ está acesa nele (uma coluna ≥ 0,5 ou o contraluz ≥ 0,5 atrás dele)
  if (_olhaLuz && _t >= _olhaLuz.a && _t <= _olhaLuz.b && cards[_olhaLuz.k].m.visible) { const k = _olhaLuz.k, fr = rostoErguido(k);
    const luz = CILS.some(C => C.G.visible && C.o >= 0.5) || (_contra164 && _contra164.k >= 0.5 && _contra164.quem.includes(k));
    if (fr < _olhaLuz.min) res.caixas.push(`OLHA A LUZ: o rosto de ${k} sobe só ${(fr * 100).toFixed(2)}% da cabeça no desenho (< ${(_olhaLuz.min * 100).toFixed(0)}%: K5)`);
    if (!luz) res.caixas.push(`OLHA A LUZ: ${k} olha para o alto SEM luz acesa nele (K5)`); }
  // (K6 · regras 58/131 · [164 r1]) "O MUNDO NÃO RECONHECE": a PALMA oferecida (_palma164.k, mão direita) chega em quem é "de fora": na tela, de todos os outros cartões
  //   visíveis o MAIS PERTO da mão é um de _deFora.fora (ninguém no caminho nem como destinatário aparente) e a CONCHA desenhada (centro e pontas) fica a ≤ 5% da largura do corpo dele
  //   (o corpo = a caixa projetada do tronco, u 170 a 430, v 430 a 980, somada às duas mãos dele com o contorno). Encostar (< 3% do contorno) a regra geral já barra
  if (_palma164 && _t >= _palma164.a && _t <= _palma164.b && _deFora && cards[_palma164.k].m.visible && _pose[_palma164.k] && _pose[_palma164.k].arms) { const r = palmaDestino(_palma164.k);
    if (!r.k) res.caixas.push(`PALMA de ${_palma164.k} sem ninguém perto (K6)`);
    else if (!_deFora.fora.includes(r.k)) res.caixas.push(`PALMA de ${_palma164.k} chega em ${r.k} (comunidade), não em quem é de fora (K6)`);
    else if (r.d > 0.05) res.caixas.push(`PALMA de ${_palma164.k} a ${(r.d * 100).toFixed(2)}% do corpo de ${r.k} (> 5%: o convite não chega, K6)`); }
  // (K7 · regras 42/61/91 · [164 r1]) a LUZ DO PAI ENCOSTA em quem a recebe: de _luzGrupo.a a _luzGrupo.b, para CADA um de _luzGrupo.ks, o fundo logo ao lado da cabeça
  //   (os dois lados, u 300 ± 170, v 385 do cartão: entre a cabeça e o ombro, atrás dele) clareia ≥ _luzGrupo.min de luminância com a luz sobre o MESMO quadro sem ela
  //   (o AUDIT renderiza duas vezes; a coluna e a poça também somem no passe sem brilho). Vale o lado MAIS FRACO (os dois lados encostam)
  if (_luzGrupo && _t >= _luzGrupo.a && _t <= _luzGrupo.b) { const L = {}; for (const k of _luzGrupo.ks) if (cards[k] && visivel(cards[k].m)) L[k] = [-1, 1].map(sd => lumCaixa(SP(poseCartao(k, 300 + sd * 170, 385))));
    if (_semBrilho) _luzSem = { t: _t, L };
    else if (_luzSem && Math.abs(_luzSem.t - _t) < 1e-6) for (const k in L) { if (!_luzSem.L[k]) continue; const d = Math.min(L[k][0] - _luzSem.L[k][0], L[k][1] - _luzSem.L[k][1]);
      if (d < _luzGrupo.min) { res.caixas.push(`LUZ NÃO ENCOSTA em ${k}: atrás dele o fundo clareia só ${d.toFixed(1)} (< ${_luzGrupo.min}: regras 42/61/91, K7)`); break; } } }
}
