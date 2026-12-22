// ═════════ [155] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140; partes/p_teste155_proprios.js) ═════════
//   LD o LIDERAR: com todos andando, Moisés fica À FRENTE de cada um do povo na direção do passo, por ≥ LD155_FRENTE da largura NA TELA
//   AC o ACOLHER: o estrangeiro CHEGA (anda ≥ AC155_CHEGA da largura na tela desde o 1º quadro do plano) e a palma do jovem se abre para cima DO LADO dele
//   CL o CLAMAR: no fim do gesto cada um tem as MÃOS POSTAS e o rosto ERGUIDO (ergue ≥ CL155_ERGUE); no começo do plano o rosto ainda não estava erguido
//   LZ a LUZ de Deus = a COLUNA atrás de quem a recebe: depois de chegar, a base no chão (≤ LZ155_BASE m), o topo FORA do quadro, cada peça mais longe da câmera que cada
//      um que a recebe (comparada NA MESMA ALTURA: com a câmera alta, a peça de cima fica mais perto na profundidade sem estar na frente), a POÇA no chão com quem a recebe DENTRO dela (e ≤ 1) e ninguém mais dentro
//   IR a IRA = a NUVEM escura: depois de chegar, no quadro e sobre o rico (|x nuvem − x rico| ≤ IR155_X na tela); ninguém mais no quadro da nuvem
//   OL o OUTRO LADO: a nuvem do rico no quadro, do lado de lá (x da nuvem ≤ o menor x da viúva e do órfão − OL155_MARGEM), e eles na luz (LZ)
//   DV o DEVOLVER antes do pôr do sol: no plano do pôr do sol (_sol), a partir de DV155_LIM (0,5 s antes do corte) o manto já é do POBRE
//   CT o CATRE: começa sentado (tronco ≥ −0,05), deita em "cobre" (tronco ≤ CT155_TH), o manto cobre até o peito (cob ≥ CT155_COB) e ele DORME depois de "dormir" (olho fechado)
//   MT o MANTO dobrado à vista com ≥ MT155_ALT da altura do quadro · P6 a pele do rico na faixa · CZ braços cruzados só no rico, sem sorriso nem olho fechado
const LD155_FRENTE = 0.05, AC155_CHEGA = 0.10, CL155_ERGUE = 0.25, LZ155_BASE = 0.1, IR155_X = 0.5, OL155_MARGEM = 0.1, DV155_LIM = 50.72 - 0.5, CT155_TH = -1.4, CT155_COB = 0.99, MT155_ALT = 0.06;
const P6_KS155 = ['rico'], P6_OUT155 = ['moises', 'estr', 'viuva', 'orfao', 'jovem', 'pobre', 'povo1', 'povo2'];
const _ac155 = {};
const pocaE155 = P => Math.hypot((P.x - POCA_H.position.x) / (0.75 * POCA_H.scale.x), (P.z - POCA_H.position.z) / (0.75 * POCA_H.scale.y));
function auditoria155(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible, sx = k => SPx(cards[k].m.position)[0], err = m => res.caixas.push(m);
  // (P6 · "nenhum 'mau' marcado por pele mais escura") o rico a ≤ PELE_FAIXA da média dos outros
  { const med = P6_OUT155.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / P6_OUT155.length;
    for (const k of P6_KS155) { const d = lumHex(ELENCO[k].pele) - med; if (Math.abs(d) > PELE_FAIXA) err(`PELE de ${k} fora da faixa (${d.toFixed(2)}: > ${PELE_FAIXA})`); } }
  // (CZ · regra 90) braços cruzados só no rico, sem sorriso e de olhos abertos
  for (const k of _cruz155) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || '';
    if (k !== 'rico') err(`BRAÇOS CRUZADOS em ${k} (só no rico que fecha a cara: regra 90)`);
    if (FAMILIA(e) === 'alegre' || FECHA.includes(e)) err(`BRAÇOS CRUZADOS com sorriso ou olhos fechados em ${k} ('${e}': regra 90)`); }
  // (LD · "liderar o povo") Moisés à frente de cada um do povo, na tela, na direção do passo (para a direita)
  if (_lidera155 && visK(_lidera155.lider)) { const xl = sx(_lidera155.lider); res.lidera = {};
    for (const k of _lidera155.povo) { if (!visK(k)) continue; const g = (xl - sx(k)) / W; res.lidera[k] = +g.toFixed(4);
      if (g < LD155_FRENTE) err(`LIDERAR: ${k} não fica ATRÁS de Moisés no passo (${(g * 100).toFixed(2)}% < ${LD155_FRENTE * 100}% da largura)`); } }
  // (AC · "não oprime o estrangeiro" mostrado como ACOLHER) ele chega andando e a palma do jovem se abre para cima do lado dele
  if (_acolhe155 && visK(_acolhe155.k) && visK(_acolhe155.de)) { const A = _acolhe155, z = _ac155[_cena] || (_ac155[_cena] = {});
    if (A.anda.ka <= 1e-6) z.x0 = SPx(V3(A.anda.ini[0], 0, A.anda.ini[1]))[0];
    if (A.kp >= 0.85) { const po = _pose[A.k] || {}, lado = sx(A.de) < sx(A.k) ? 'e' : 'd';
      if (po.concha !== lado) err(`ACOLHE: a palma de ${A.k} não se abre para cima do lado de ${A.de} (concha ${JSON.stringify(po.concha ?? null)} ≠ '${lado}')`);
      if (z.x0 !== undefined) { const g = Math.abs(sx(A.de) - z.x0) / W; res.acolheAnda = +g.toFixed(4); if (g < AC155_CHEGA) err(`ACOLHE: ${A.de} só anda ${(g * 100).toFixed(2)}% da largura (< ${AC155_CHEGA * 100}%: ele precisa CHEGAR)`); } } }
  // (CL · "clamam") as mãos postas e o rosto erguido no fim do gesto; o rosto ainda baixo no começo (a mudança acontece no plano)
  if (_clama155) { const C = _clama155;
    for (const k of C.ks) { if (!visK(k)) continue; const po = _pose[k] || {}, eg = po.ergue || 0;
      if (C.k <= 1e-6 && eg >= CL155_ERGUE) err(`CLAMAR: ${k} já começa com o rosto erguido (a mudança é DENTRO do plano)`);
      if (C.k >= 0.999) { if (!po.ora) err(`CLAMAR: ${k} sem as mãos postas`); if (eg < CL155_ERGUE) err(`CLAMAR: ${k} sem o rosto erguido (ergue ${eg.toFixed(4)} < ${CL155_ERGUE})`); } } }
  // (LZ · "Deus só como luz", regras 13/28/41/61/103/128) a COLUNA atrás de quem a recebe, do chão até fora do quadro, e a POÇA sob ele
  if (_luz155 && _luz155.chegou) { const L5 = _luz155, ms = L5.ms.filter(m => m.visible && m.material.opacity > 0.01), ks = L5.ks;
    if (!ms.length) err('COLUNA de luz de Deus sem as peças');
    else { let base = 1e9, topo = -1e9; for (const g of ms) { g.updateMatrixWorld(true); base = Math.min(base, g.localToWorld(V3(0, -0.5, 0)).y); const T = g.localToWorld(V3(0, 0.5, 0)); topo = Math.max(topo, proj(T.x, T.y, T.z)[1]); }
      res.coluna155 = [+base.toFixed(4), +topo.toFixed(4)];
      if (base > LZ155_BASE) err(`COLUNA de luz não encosta no chão (base a ${base.toFixed(4)} m > ${LZ155_BASE}: regra 103)`);
      if (topo <= 1) err(`COLUNA de luz nasce DENTRO do quadro (topo em ${topo.toFixed(4)} ≤ 1: regras 28/103)`);
      // na frente = a peça cruza o raio da câmera ANTES do plano do cartão, num ponto DENTRO do cartão (o raio câmera → centro da peça corta o plano vertical do cartão)
      for (const k of ks) if (visK(k)) for (const g of ms) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = g.position.clone().sub(C), den = n.dot(d); if (Math.abs(den) < 1e-6) continue;
        const tt = n.dot(m.position.clone().sub(C)) / den, X = C.clone().addScaledVector(d, tt), lat = X.clone().sub(m.position).dot(V3(Math.cos(a), 0, -Math.sin(a))), s0 = m.scale.x;
        if (tt > 1 && Math.abs(lat) <= 0.47 * s0 && X.y >= 0 && X.y <= 1.9 * s0) { err(`COLUNA de luz na FRENTE de ${k} (ela fica ATRÁS de quem a recebe: regra 13)`); break; } } }
    if (!POCA_H.visible || POCA_H.material.opacity < 0.05) err('COLUNA de luz sem a POÇA no chão');
    else { res.poca155 = {}; for (const [k] of vis) { const e = pocaE155(cards[k].m.position); res.poca155[k] = +e.toFixed(4);
        if (ks.includes(k) && e > 1) err(`LUZ: ${k} fora da poça de luz que o toca (${e.toFixed(4)} > 1)`);
        if (!ks.includes(k) && e <= 1) err(`LUZ em ${k}, que não a recebe`); } } }
  // (IR · "minha ira vai acender", sem violência) a nuvem escura sobre a casa do rico, só ele no quadro
  if (_ira155) { const I = _ira155;
    if (I.chegou) { if (!TEMP.visible) err('IRA: a nuvem escura não está no quadro');
      else { const q = proj(TEMP.position.x, TEMP.position.y, TEMP.position.z), xr = proj(...cards[I.k].m.position.toArray())[0]; res.ira = [+q[0].toFixed(4), +xr.toFixed(4), +q[1].toFixed(3)];
        if (q[2] >= 1 || Math.abs(q[0]) > 1 || q[1] > 1 || q[1] < 0) err(`IRA: a nuvem fora do quadro (${q[0].toFixed(3)}, ${q[1].toFixed(3)})`);
        else if (Math.abs(q[0] - xr) > IR155_X) err(`IRA: a nuvem longe do rico (x ${q[0].toFixed(4)} × ${xr.toFixed(4)}: > ${IR155_X})`); } }
    for (const [k] of vis) if (k !== I.k) err(`IRA: ${k} no quadro da nuvem (só quem oprime fica sob ela)`); }
  // (OL · "viúva e órfão do outro lado") a nuvem fica do lado de lá deles, no quadro
  if (_outroLado155) { const O = _outroLado155;
    if (!TEMP.visible) err('OUTRO LADO: a nuvem do rico não está no quadro');
    else { const q = proj(TEMP.position.x, TEMP.position.y, TEMP.position.z), xs = O.ks.filter(visK).map(k => proj(...cards[k].m.position.toArray())[0]), lim = Math.min(...xs) - OL155_MARGEM; res.outroLado = [+q[0].toFixed(4), +lim.toFixed(4)];
      if (q[2] >= 1 || Math.abs(q[0]) > 1 || q[1] > 1) err(`OUTRO LADO: a nuvem fora do quadro (${q[0].toFixed(3)}, ${q[1].toFixed(3)})`);
      else if (q[0] > lim) err(`OUTRO LADO: a nuvem não fica do lado de lá (x ${q[0].toFixed(4)} > ${lim.toFixed(4)})`); } }
  // (DV · "devolve antes do sol se pôr") o manto já com o pobre antes do fim do plano do pôr do sol
  if (_devolve155) { if (!_sol) err('DEVOLVE: o manto volta fora do pôr do sol');
    if (_t >= DV155_LIM && _devolve155.dono !== 'pobre') err(`DEVOLVE: o manto ainda com ${_devolve155.dono} a ${(DV155_LIM + 0.5 - _t).toFixed(3)} s do corte (volta ao pobre ≥ 0,5 s antes)`); }
  // (CT · "o que cobre o corpo" e "dormir") sentado → deitado em "cobre", o manto até o peito, os olhos fecham em "dormir"
  if (_catre155) { const C = _catre155; if (!CAMA2D.m.visible) err('CATRE: fora do quadro');
    if (_t < DEITA22[0] && C.th < -0.05) err('CATRE: ele já começa deitado (o deitar acontece no plano, em "cobre")');
    if (_t >= DEITA22[1] + 0.05 && C.th > CT155_TH) err(`CATRE: não deitou (tronco ${C.th.toFixed(4)} > ${CT155_TH})`);
    if (_t >= COBRE22[1] + 0.05 && C.cob < CT155_COB) err(`CATRE: o manto não cobre o corpo até o peito (cob ${C.cob.toFixed(4)} < ${CT155_COB})`);
    if (_t >= DORME22 + 0.1 && !FECHA.includes(C.e)) err(`CATRE: não dorme depois de "dormir" ('${C.e}')`); }
  // (MT · regras 8/27) o MANTO dobrado à vista e legível
  if (visivel(MANTO_D.m)) { const c = caixaTela([MANTO_D.m]); if (c && !c.atras) { const h = (c.y1 - c.y0) / 2; res.mantoAlt = +h.toFixed(4); if (h < MT155_ALT) err(`MANTO pequeno: ${(h * 100).toFixed(2)}% da altura (< ${MT155_ALT * 100}%)`); } }
  auditoria155r1(res, vis);   // [rev 1] B1 (IR2/CS/AV/CH) e NB1/NB2 (PX)
}
// ═════════ [155 rev 1] AUDIT do bloqueante 1 (a ira e as casas do avesso) e do NB1/NB2 (a luz do 11 e a poça medida no pixel) — cada regra com o caso que FALHA e o caso no
//   LIMITE EXATO em testeQuebra155 (regra 140) ═════════
//   IR2 a NUVEM da ira MEDIDA NO PIXEL: no plano da ira (_ira155.area), a partir da palavra "ira" (IR155_T), ela cobre ≥ IR155_AREA do quadro (o quadro COM e SEM a nuvem) e
//       fica INTEIRA na tela (a caixa dos vértices DESENHADOS dela ≥ IR155_BORDA da borda: regra 65, objeto-chave cortado = ERRO)
//   CS a CASA DO RICO legível e só dele: nos planos dela (_casa155) cobre ≥ CS155_AREA do quadro (medida no pixel); no 15 (inteira) fica toda no quadro a ≥ BORDA_OBJ da
//       borda (regras 65/156); e NUNCA está na tela com outro cartão que não o rico (a casa é DELE, não da rua da viúva e do órfão: pixel mudado > 0 quando ela entra no frustum)
//   AV o AVESSO: no 15, depois do giro (_avesso155.t1), a PONTA do toldo DESENHADO está ≥ AV155_MOV da altura do quadro longe de onde estava no começo do plano (regra 29)
//   CH a CHUVA: risquinhos com contraste MEDIDO no pixel (a mediana do que eles mudam no centro de cada um À VISTA ≥ FEIXE_CONTRASTE: regra 42) e nenhum pingo dentro do círculo da
//       cabeça de ninguém (raio 0,32 m na tela, o mesmo da A9) — [rev 3] medido no RISCO inteiro desenhado (o segmento na tela, pingos e gêmeos), não em 3 pontos
//   PX a POÇA da coluna155 MEDIDA NO PIXEL (não a declaração POCA_H.visible, regra 188): depois que a luz chega, no chão 0,35 m à frente dos pés de quem a recebe (o lado
//       da câmera), o quadro SEM e COM a poça: ela soma ≥ POCA_CONTRASTE em cada ponto medível (fora do quadro ou atrás de outro cartão não se mede; nenhum medível = ERRO)
const IR155_AREA = 0.15, IR155_BORDA = 0, CS155_AREA = 0.15, AV155_MOV = 0.15, AREA155_DIF = 24;   // (AREA155_DIF: a soma |ΔR|+|ΔG|+|ΔB| que conta um pixel como MUDADO)
// a fração do quadro que o objeto O muda (o quadro COM e SEM ele, 1 pixel a cada 4 × 4)
function areaPx155(O) { const gl = R.getContext(), v = O.visible; R.render(scene, cam); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf); const A = _buf.slice();
  O.visible = false; R.render(scene, cam); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf); O.visible = v; R.render(scene, cam); let n = 0, m = 0;
  for (let y = 2; y < H; y += 4) for (let x = 2; x < W; x += 4) { const i = 4 * (y * W + x); m++; if (Math.abs(A[i] - _buf[i]) + Math.abs(A[i + 1] - _buf[i + 1]) + Math.abs(A[i + 2] - _buf[i + 2]) > AREA155_DIF) n++; }
  return n / m; }
// a distância (fração da ALTURA) entre a ponta do toldo desenhado agora e a ponta no ângulo do começo do plano (a mesma câmera: o movimento NA TELA)
function avessoMov155() { const a = TOLDO_RI.rotation.x, ponta = ang => { TOLDO_RI.rotation.x = ang; TOLDO_RI.updateMatrixWorld(true); return SPx(TOLDO_RI.localToWorld(V3(0, 0, TOLDO_P))); };
  const p1 = ponta(a), p0 = ponta(_avesso155.a0); TOLDO_RI.rotation.x = a; TOLDO_RI.updateMatrixWorld(true); return Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / H; }
// o ponto P do mundo fica ATRÁS de um cartão visível na tela (dentro da caixa desenhada dele e mais longe da câmera)
const atrasDeCartao155 = P => { const q = SPx(P); return Object.keys(cards).some(o => { if (!cards[o].m.visible) return false; const qa = SPx(poseCartao(o, 120, 150)), qc = SPx(poseCartao(o, 480, 1000));
  return q[0] > Math.min(qa[0], qc[0]) && q[0] < Math.max(qa[0], qc[0]) && q[1] > Math.min(qa[1], qc[1]) && q[1] < Math.max(qa[1], qc[1]) && cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(P); }); };
// o ponto P (do objeto alvo) fica escondido atrás de outra peça opaca do cenário (o toldo, a casa): o raio da câmera até ele bate antes em outra malha
const _rc155 = new THREE.Raycaster();
const escondido155 = (P, alvo) => { const d = P.clone().sub(cam.position), L = d.length(); _rc155.set(cam.position, d.normalize()); _rc155.near = 0; _rc155.far = L - 0.02;
  return _rc155.intersectObjects(scene.children, true).some(h => { let p = h.object; if (!p.isMesh || p.material.transparent || p.material === inkMat || p.material.side === THREE.BackSide) return false;
    while (p) { if (!p.visible || p === CHUVA155 || p === ceu || Object.values(cards).some(c => c.m === p)) return false; p = p.parent; } return true; }); };
// a chuva no pixel: a mediana de |Δ luminância| (3 × 3 px) no centro de cada pingo na tela, o quadro COM e SEM a chuva
function chuvaContraste155() { const gl = R.getContext(), b = new Uint8Array(36), pts = GOTAS155.filter(m => { if (!m.visible) return false; const P = m.getWorldPosition(V3(0, 0, 0)); return !atrasDeCartao155(P) && !escondido155(P, m); }).map(m => SPx(m.getWorldPosition(V3(0, 0, 0)))).filter(q => q[2] < 1 && q[0] > 3 && q[0] < W - 3 && q[1] > 3 && q[1] < H - 3);   // (o pingo escondido atrás de um cartão não se mede)
  if (!pts.length) return { n: 0, med: null };
  const lum = q => { gl.readPixels(Math.round(q[0]) - 1, Math.round(H - q[1]) - 1, 3, 3, gl.RGBA, gl.UNSIGNED_BYTE, b); let s = 0; for (let i = 0; i < 36; i += 4) s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; return s / 9; };
  CHUVA155.visible = false; R.render(scene, cam); const a = pts.map(lum); CHUVA155.visible = true; R.render(scene, cam); const d = pts.map((q, i) => Math.abs(lum(q) - a[i])).sort((x, y) => x - y);
  return { n: pts.length, med: +d[Math.floor(d.length / 2)].toFixed(1) }; }
// a poça no pixel: 0,35 m à frente dos pés de k (para o lado da câmera), 12 × 12 px, o quadro SEM e COM a poça; null = fora do quadro ou atrás de outro cartão
function pocaPx155(ks) { const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n), pts = {};
  for (const k of ks) { if (!cards[k] || !cards[k].m.visible) continue; const P = cards[k].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.35), G = V3(P.x + d.x, 0.045, P.z + d.z), q = SPx(G);
    if (q[2] >= 1 || q[0] < n || q[0] > W - n || q[1] < n || q[1] > H - n) { pts[k] = null; continue; }
    const tapa = Object.keys(cards).some(o => { if (o === k || !cards[o].m.visible) return false; const a = poseCartao(o, 120, 150), c = poseCartao(o, 480, 1000), qa = SPx(a), qc = SPx(c);
      return q[0] > Math.min(qa[0], qc[0]) && q[0] < Math.max(qa[0], qc[0]) && q[1] > Math.min(qa[1], qc[1]) && q[1] < Math.max(qa[1], qc[1]) && cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(G); });
    pts[k] = tapa ? null : q; }
  const lum = q => { gl.readPixels(Math.round(q[0]) - n / 2, Math.round(H - q[1]) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const v = POCA_H.visible; POCA_H.visible = false; R.render(scene, cam); const a = {}; for (const [k, q] of Object.entries(pts)) if (q) a[k] = lum(q);
  POCA_H.visible = v; R.render(scene, cam); const out = {}; for (const [k, q] of Object.entries(pts)) out[k] = q ? +(lum(q) - a[k]).toFixed(1) : null; return out; }
function auditoria155r1(res, vis) { const err = m => res.caixas.push(m);
  if (_ira155 && _ira155.area && _t >= IR155_T - 1e-6 && !_semBrilho) { const a = TEMP.visible ? areaPx155(TEMP) : 0, b = TEMP.visible ? objBorda128(TEMP) : null; res.iraArea = +a.toFixed(4); res.iraBorda = b === null ? null : +b.toFixed(4);
    if (a < IR155_AREA) err(`IRA: a nuvem só cobre ${(a * 100).toFixed(2)}% do quadro na palavra (< ${IR155_AREA * 100}%: regras 8/29, medida no pixel)`);
    if (b === null || b < IR155_BORDA) err(`IRA: a nuvem CORTADA pela borda (${b === null ? 'fora' : (b * 100).toFixed(2) + '%'}: regra 65)`); }
  // (IR3) a nuvem da ira declarada no plano (chegou) tem de APARECER no pixel (não só a projeção do centro: regra 188)
  if (_ira155 && _ira155.chegou && TEMP.visible && !_ira155.area && !_semBrilho) { const a = areaPx155(TEMP); res.iraVista = +a.toFixed(4); if (!(a > 0)) err('IRA: a nuvem escondida (nenhum pixel dela na tela: regra 188)'); }
  if (_casa155 && !_semBrilho) { const a = areaPx155(CASA_RI); res.casaArea = +a.toFixed(4);
    if (a < CS155_AREA) err(`CASA DO RICO pequena: ${(a * 100).toFixed(2)}% do quadro (< ${CS155_AREA * 100}%: regras 8/29, medida no pixel)`);
    if (_casa155.inteira) { const b = objBorda128(CASA_RI); res.casaBorda = b === null ? null : +b.toFixed(4); if (b === null || b < BORDA_OBJ) err(`CASA DO RICO cortada ou a ${b === null ? '?' : (b * 100).toFixed(2)}% da borda (< ${BORDA_OBJ * 100}%: regras 65/156)`); } }
  { const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)), bx = new THREE.Box3().setFromObject(CASA_RI, true);
    if (visivel(CASA_RI) && fr.intersectsBox(bx) && !_semBrilho) { const outro = vis.map(([k]) => k).find(k => k !== 'rico' && cards[k].m.visible);
      if (outro) { const a = areaPx155(CASA_RI); if (a > 0) err(`CASA DO RICO no quadro de ${outro} (${(a * 100).toFixed(2)}% da tela: a casa é só dele)`); } } }
  if (_avesso155 && _t >= _avesso155.t1 - 1e-6) { const d = avessoMov155(); res.avessoMov = +d.toFixed(4); if (d < AV155_MOV) err(`AVESSO: a ponta do toldo da casa do rico só se move ${(d * 100).toFixed(2)}% da altura (< ${AV155_MOV * 100}%: regra 29)`); }
  if (visivel(CHUVA155)) { if (_chuva155 && !_semBrilho) { const c = chuvaContraste155(); res.chuva = c; if (!c.n) err('CHUVA fora do quadro'); else if (c.med < FEIXE_CONTRASTE) err(`CHUVA sem contraste: +${c.med} de luminância no pingo (< ${FEIXE_CONTRASTE}: regra 42)`); }
    for (const [k] of vis) { if (!cards[k].m.visible) continue; const F = rostoCartao(k), qf = SPx(F), qr = SPx(F.clone().add(V3(0, 0.32, 0))), r = Math.abs(qr[1] - qf[1]); if (qf[2] >= 1) continue;
      const sd = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], u = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)); return Math.hypot(a[0] + u * dx - p[0], a[1] + u * dy - p[1]); };   // [rev 3] a distância do RISCO inteiro (a reta projetada) ao centro
      const hit = [...GOTAS155, ...GOTAS155B].some(m => { if (!visivel(m)) return false; const a = SPx(m.localToWorld(V3(0, CH155.L / 2, 0))), b = SPx(m.localToWorld(V3(0, -CH155.L / 2, 0))); return a[2] < 1 && b[2] < 1 && sd(qf, a, b) < r; });
      if (hit) { err(`CHUVA sobre a cabeça de ${k}`); break; } } }
  if (_luz155 && _luz155.chegou && POCA_H.visible && !_semBrilho) { const c = pocaPx155(_luz155.ks), v = Object.values(c).filter(x => x !== null); res.pocaPx155 = c;
    if (!v.length) err('POÇA de luz: nenhum ponto à frente dos pés medível (fora do quadro ou coberto)');
    else for (const [k, x] of Object.entries(c)) if (x !== null && x < POCA_CONTRASTE) { err(`POÇA de luz fraca na frente dos pés de ${k}: só +${x.toFixed(1)} de luminância (< ${POCA_CONTRASTE}: regras 103/128/188)`); break; } }
}
