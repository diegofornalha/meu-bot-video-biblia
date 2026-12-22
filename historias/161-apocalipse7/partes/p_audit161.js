// ═════════ [161] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   (de 159, regras gerais que valem aqui) TU2 o "você" medido nos CARTÕES; OB o OBJETO DO VERBO (_obj) a ≥ 5% das bordas (|x|, |y| ≤ 0,9); TP TELEPORTE no corte (mesmo
//      nomeado, mesmo ângulo Δ < 15°, mesmo tamanho Δ < 15%, muda > 10% de lugar = ERRO)
//   NS o NASCENTE sem sol: nos planos de Patmos (_nasc161) toda peça de luz acesa que não é de ninguém (sem dono, sem luzDe, fora do fio do selo) é uma FAIXA deitada:
//      largura ≥ NS_RAZ (3) × altura; uma peça mais redonda que isso no quadro = um sol/disco = ERRO
//   SB "subindo": o topo da cabeça do anjo sobe na TELA ≥ SB_MIN (15% da altura) entre o começo e o fim da subida (regra 29: o que o versículo move se move ≥ 15%)
//   SL "selar na testa": no fim do fio (_sela161.b) a ponta do fio de luz está a ≤ SL_TOQUE (2% da largura) da TESTA desenhada de quem recebe (a luz TOCA), e o fio chega
//      DE CIMA: o selo acima da testa na tela e o fio a ≥ SL_ANG (30°) da horizontal (regras 150/161: nunca na horizontal pela lateral)
//   TR o TRONO só como luz: a coluna inteira (12 peças alongadas do pool 'p', razão ≥ 1,6), a base no chão/estrado (≤ TR_BASE, 0,1 m), o topo FORA do quadro, a poça acesa no
//      estrado, e NINGUÉM no trono (nenhum cartão a < TR_LIVRE, 0,7 m, do assento)
//   BR as VESTES BRANCAS e nada vermelho: no céu (_ceu161), cada um da multidão no quadro com o manto BRANCO (luminância ≥ BR_LUM 230, max−min ≤ 30) e NENHUMA peça vermelha
//      (R − max(G, B) > BR_VERM 70) na roupa de quem está no quadro nem no pano ("sangue": nada de vermelho)
//   CD o CORDEIRO sem ferida: nenhuma peça dele vermelha (R − max(G, B) > BR_VERM) e a escala dele inteira (CORD_S: nada encolhido ou cortado)
//   MV a multidão de TODAS AS NAÇÕES: nos planos da multidão (_mv161) as pessoas no quadro somam peles ESCURAS (lum < MV_ESC 120), MÉDIAS e CLARAS (> MV_CLA 165)
//   PA as PALMAS na mão: depois de "palmas" cada um da lista segura uma palma (registrada) com o ramo SUBINDO acima da mão ≥ PA_ALT (8% da altura da tela)
//   LV "lavaram e deixaram branco": no fundo do mergulho a barra de baixo do pano fica ABAIXO da linha d'água da bacia (na tela); antes do mergulho o pano é escuro
//      (lum ≤ LV_SUJO 170) e no fim é BRANCO (lum ≥ BR_LUM 230)
//   AJ o ajoelhar de 139 vale para VÁRIOS (_ajoelha.ks): quem ajoelha fora da lista = ERRO (a regra herdada continua: câmera ≥ 35°, as solas à vista)
const NS_RAZ = 3, SB_MIN = 0.15, SL_TOQUE = 0.02, SL_ANG = 30, TR_BASE = 0.1, TR_LIVRE = 0.7, BR_LUM = 230, BR_VERM = 70, MV_ESC = 120, MV_CLA = 165, PA_ALT = 0.08, LV_SUJO = 170;
const OB_BORDA161 = 0.9, TP_ANG161 = 15, TP_ALT161 = 0.15, TP_POS161 = 0.10;
let _tp161 = null; const _sb161 = {};
const rgb161 = h => { const n = new THREE.Color(h).getHex(); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };   // (o hex sRGB de 8 bits, como está escrito no elenco)
const lumC161 = h => { const [r, g, b] = rgb161(h); return 0.299 * r + 0.587 * g + 0.114 * b; };
const vermC161 = h => { const [r, g, b] = rgb161(h); return r - Math.max(g, b); };
const spreadC161 = h => { const [r, g, b] = rgb161(h); return Math.max(r, g, b) - Math.min(r, g, b); };
const tpFoto161 = () => { const d = cam.getWorldDirection(V3(0, 0, 0)), ks = {};
  for (const k of _foco) { if (!cards[k] || !cards[k].m.visible) continue; const P = cards[k].m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z);
    ks[k] = { alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1] }; }
  return { t: _t, cena: _cena, cy: Math.atan2(d.x, d.z) * 180 / Math.PI, ks }; };
// ═════════ [v164 r4 · bloqueante 1] PF/PR: a PROSTRAÇÃO DE PERFIL (o 22) medida no DESENHO (regra 188: a MESMA geometria que desenha — toon2 perfilGeo — é a que se mede)
//   PF quem está desenhado de perfil fica DE LADO para a câmera e olhando para o alvo (o trono): a direção quem → alvo a ≤ PF_LADO161 (35°) da direção do desenho na tela
//      (regra 57: o ajoelhado DE PERFIL com as solas à mostra vale sem a câmera alta; de frente, não)
//   PR "com o rosto no chão": no trecho _prostra161, cada um da lista de perfil com o ROSTO (o ponto do desenho entre o olho e a boca) a ≤ PR_H161 (0,10 m) da linha do
//      chão do DESENHO (v 975: onde estão os joelhos, os pés e as mãos espalmadas; em metros, na escala do cartão) e virado para ele (≥ PR_ANG161, 55°, abaixo da horizontal)
//   (o tamanho de quem está de perfil é o comprimento do CORPO desenhado na tela, tornozelo → joelho → quadril → ombro → cabeça → alto da cabeça, em fração da altura do quadro:
//      de pé é a altura de sempre; dobrado, o mesmo corpo medido ao longo dos ossos. A caixa do desenho e o recorte pela borda usam a caixa DESENHADA; quem cobre o rosto de
//      quem é o pixel opaco do desenho de perfil, não um retângulo de pessoa em pé)
const PR_H161 = 0.10, PR_ANG161 = 55, PF_LADO161 = 35;
function perfilCaixaW(k) { const b = _pose[k].perfil.box; return [[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]]].map(([u, v]) => doCartao(k, u, v)); }
function perfilXs(k) { return perfilCaixaW(k).map(P => proj(P.x, P.y, P.z)[0]); }
function perfilAlt(k) { const q = _pose[k].perfil.cadeia.map(([u, v]) => { const P = doCartao(k, u, v); return proj(P.x, P.y, P.z); }); let L = 0;
  for (let i = 1; i < q.length; i++) L += Math.hypot((q[i][0] - q[i - 1][0]) * cam.aspect, q[i][1] - q[i - 1][1]); return L / 2; }
function perfilCaixaAlt(k) { const ys = perfilCaixaW(k).map(P => proj(P.x, P.y, P.z)[1]); return (Math.max(...ys) - Math.min(...ys)) / 2; }
function cobrePerfil(o, Pw) { const m = cards[o].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Pw.clone().sub(C), den = n.dot(d); if (Math.abs(den) < 1e-9) return false;
  const tt = n.dot(m.position.clone().sub(C)) / den; if (tt <= 0 || tt >= 1) return false; const X = C.clone().addScaledVector(d, tt), [u, v] = paraCartao(o, X), c = cards[o];
  if (u < -100 || u > 700 || v < 0 || v > 1000) return false; return c.g.getImageData(Math.round((u + 100) * c.q), Math.round(v * c.q), 1, 1).data[3] > 128; }
// (W13 de perfil) a mão DESENHADA a menos de 3% da largura do contorno DESENHADO da própria cabeça com a barba (a cabeça girada e a barba como no toon2 drawPerfil), em pixels da tela
function maoCabecaPerfil(k) { const G = _pose[k].perfil, P0 = doCartao(k, ...G.C), P1 = doCartao(k, G.C[0] + 100, G.C[1]), q0 = proj(P0.x, P0.y, P0.z), q1 = proj(P1.x, P1.y, P1.z), esc = Math.hypot((q1[0] - q0[0]) * W / 2, (q1[1] - q0[1]) * H / 2) / 100;
  const loc = M => { const dx = (M[0] - G.C[0]) * G.dir, dy = M[1] - G.C[1], c = Math.cos(-G.al), s = Math.sin(-G.al); return [dx * c - dy * s, dx * s + dy * c]; };
  const dEl = (p, cx, cy, rx, ry) => (Math.hypot((p[0] - cx) / rx, (p[1] - cy) / ry) - 1) * Math.min(rx, ry);
  for (const [i, M] of G.maos.entries()) { const p = loc(M), d = (Math.min(dEl(p, 0, 0, 104, 124), dEl(p, 46, 100, 62, 72)) - 30) * esc;   // a cabeça (104 × 124) e a barba (o polígono do desenho num oval 62 × 72); a mão desenhada com raio 30
    if (d < 0.03 * W) return `MÃO ${i ? 'de cá' : 'de lá'} de ${k} a ${(d / W * 100).toFixed(1)}% do contorno da própria cabeça/barba (< 3%, de perfil)`; }
  return null; }
function perfilAng(k) { const G = (_pose[k] || {}).perfil; if (!G || !G.alvo) return 180; const P = cards[k].m.position, v = V3(G.alvo[0] - P.x, 0, G.alvo[1] - P.z).normalize();
  return Math.acos(Math.max(-1, Math.min(1, v.dot(camR().multiplyScalar(G.dir))))) * 180 / Math.PI; }   // o ângulo entre a direção quem → alvo e a direção do desenho na tela
function perfilDeLado(k) { return perfilAng(k) <= PF_LADO161; }
function auditoria161(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (TU2)
  if (_tu150 && _t >= _tu150.desde && visK(_tu150.k) && visK(_tu150.alvo)) { const { k, alvo, sd } = _tu150, xa = SPx(cards[alvo].m.position)[0], xk = SPx(cards[k].m.position)[0];
    if (Math.sign(xa - xk) !== sd) res.caixas.push(`VOCÊ: a palma de ${k} vai para o lado OPOSTO de ${alvo} (medido nos cartões)`); }
  // (OB)
  if (_obj && Array.isArray(_obj[1])) { const c = caixaTela(_obj[1]); if (c && !c.atras && (c.x0 < -OB_BORDA161 || c.x1 > OB_BORDA161 || c.y0 < -OB_BORDA161 || c.y1 > OB_BORDA161)) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} a menos de 5% da borda (x ${c.x0.toFixed(4)}…${c.x1.toFixed(4)}, y ${c.y0.toFixed(4)}…${c.y1.toFixed(4)}: regras 8/65)`); }
  // (TP) (a AUDIT roda 2× no mesmo t: o segundo repete os erros do primeiro)
  { const A = _tp161; if (A && Math.abs(_t - A.t) <= 0.001 && A.cena === _cena) { if (A.err) res.caixas.push(...A.err); }
    else { const Bf = tpFoto161(), err = [];
      if (A && A.cena !== _cena && _t - A.t > 0 && _t - A.t < 0.05) { const dAng = Math.abs(((Bf.cy - A.cy + 540) % 360) - 180);
        for (const k of Object.keys(Bf.ks)) { const a = A.ks[k], b = Bf.ks[k]; if (!a) continue; const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, a.alt, b.alt), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
          if (dAng < TP_ANG161 && dAlt < TP_ALT161 && dPos > TP_POS161) err.push(`TELEPORTE de ${k} no corte ${A.cena} → ${Bf.cena} (mesmo ângulo Δ ${dAng.toFixed(1)}° < ${TP_ANG161}°, mesmo tamanho Δ ${(dAlt * 100).toFixed(1)}% < 15%, muda ${(dPos * 100).toFixed(2)}% > 10% de lugar: regras 78/130/192)`); } }
      Bf.err = err; res.caixas.push(...err); _tp161 = Bf; } }
  // (NS)
  if (_nasc161) for (const g of Object.values(POOLS).flat()) { if (!g.visible || g.material.opacity < 0.02 || g.userData.dono || g.userData.luzDe || g.userData.selo) continue;
    const q = proj(g.position.x, g.position.y, g.position.z); if (q[2] >= 1 || Math.abs(q[0]) > 1.2 || Math.abs(q[1]) > 1.2) continue;
    const raz = g.scale.x / Math.max(1e-6, g.scale.y); if (raz < NS_RAZ) { res.caixas.push(`NASCENTE: uma peça de luz REDONDA no quadro (largura/altura ${raz.toFixed(3)} < ${NS_RAZ}: lê como sol ou disco)`); break; } }
  // (SB)
  if (_sobe161 && visK(_sobe161.k)) { const { k, a, b } = _sobe161, z = _sb161[_cena] || (_sb161[_cena] = { ini: null }), yT = () => { const T = topoCartao(k); return proj(T.x, T.y, T.z)[1]; };
    if (_t <= a + 1e-6) z.ini = yT();
    if (_t >= b - 1e-6 && z.ini !== null) { const sobe = (yT() - z.ini) / 2; res.sobe161 = +sobe.toFixed(4); if (sobe < SB_MIN) res.caixas.push(`SUBINDO: o topo de ${k} sobe só ${(sobe * 100).toFixed(2)}% da altura da tela (< ${SB_MIN * 100}%)`); } }
  // (SL)
  if (_sela161 && _t >= _sela161.b - 1e-6 && visK(_sela161.k)) { const { k, S, F, kf } = _sela161, ponta = S.clone().lerp(F, clamp(kf)), Ft = frente(rostoCartao(k, 0, -48), 0.03);
    const a = SPx(ponta), f = SPx(Ft), s = SPx(S), d = Math.hypot(a[0] - f[0], a[1] - f[1]) / W, ang = Math.atan2(f[1] - s[1], Math.abs(f[0] - s[0])) * 180 / Math.PI; res.sela161 = [+d.toFixed(4), +ang.toFixed(2)];
    if (d > SL_TOQUE) res.caixas.push(`SELO: o fio de luz não toca a testa de ${k} (a ponta a ${(d * 100).toFixed(2)}% da largura > ${SL_TOQUE * 100}%)`);
    if (ang < SL_ANG) res.caixas.push(`SELO: o fio chega a ${k} quase na horizontal (${ang.toFixed(2)}° < ${SL_ANG}°: o toque vem de CIMA)`); }
  // (TR)
  if (_trono161) { const col = POOLS.p.filter(g => g.visible && g.material.opacity > 0.01 && g.userData.trono), N = COL161_N;
    if (col.length < N) res.caixas.push(`TRONO: coluna de luz incompleta (${col.length} de ${N} peças)`);
    for (const g of POOLS.p) if (g.visible && g.material.opacity > 0.01 && !g.userData.luzDe && Math.max(g.scale.x, g.scale.y) / Math.min(g.scale.x, g.scale.y) < 1.6) { res.caixas.push('TRONO: uma peça de luz REDONDA acesa (disco, sol ou auréola)'); break; }
    if (col.length) { let base = 1e9, topo = -1e9; for (const g of col) { g.updateMatrixWorld(true); base = Math.min(base, g.localToWorld(V3(0, -0.5, 0)).y); const T = g.localToWorld(V3(0, 0.5, 0)); topo = Math.max(topo, proj(T.x, T.y, T.z)[1]); }
      res.trono161 = [+base.toFixed(4), +topo.toFixed(3)];
      if (base > TR_BASE) res.caixas.push(`TRONO: a coluna não encosta no chão (base a ${base.toFixed(4)} m > ${TR_BASE})`);
      if (topo <= 1) res.caixas.push(`TRONO: a coluna nasce DENTRO do quadro (topo em ${topo.toFixed(3)} ≤ 1)`); }
    if (!POCA_H.visible || POCA_H.material.opacity < 0.05) res.caixas.push('TRONO: a poça de luz não está no estrado');
    for (const [k, c] of vis) { const P = c.m.position, d = Math.hypot(P.x - TRN[0], P.z - (TRN[1] - 0.3)); if (d < TR_LIVRE) res.caixas.push(`TRONO: ${k} no trono (a ${d.toFixed(3)} m do assento < ${TR_LIVRE}: Deus só como luz)`); } }
  // (BR)
  if (_ceu161) { for (const [k] of vis) { const D = ELENCO[k]; if (!D || D.luz) continue;
      if (MULT161.includes(k) && (lumC161(D.manto) < BR_LUM || spreadC161(D.manto) > 30)) res.caixas.push(`BRANCO: o manto de ${k} não é branco (lum ${lumC161(D.manto).toFixed(2)}, max−min ${spreadC161(D.manto).toFixed(1)})`);
      for (const f of ['manto', 'barra', 'faixa', 'capuz', 'capa']) if (D[f] && vermC161(D[f]) > BR_VERM) res.caixas.push(`VERMELHO: a peça '${f}' de ${k} é vermelha (R − max(G,B) ${vermC161(D[f]).toFixed(2)} > ${BR_VERM}: nada de sangue)`); }
    if (PANO161.m.visible && PANO161.key && vermC161(PANO161.key) > BR_VERM) res.caixas.push(`VERMELHO: o pano (${PANO161.key}) é vermelho`); }
  // (CD)
  if (CORDEIRO.G.visible) { let ruim = null; CORDEIRO.G.traverse(m => { if (!ruim && m.isMesh && m.material && m.material.color && m.material !== SOMBRA161 && m.material.side !== THREE.BackSide && vermC161('#' + m.material.color.getHexString()) > BR_VERM) ruim = '#' + m.material.color.getHexString(); });
    if (ruim) res.caixas.push(`CORDEIRO: uma peça VERMELHA (${ruim}: ferida ou sangue)`);
    if (Math.abs(CORDEIRO.G.scale.x - CORD_S) > 1e-6) res.caixas.push(`CORDEIRO: escala ${CORDEIRO.G.scale.x.toFixed(4)} ≠ ${CORD_S} (encolhido)`); }
  // (MV)
  if (_mv161) { const ls = _mv161.ks.filter(visK).map(k => lumC161(ELENCO[k].pele)); res.mv161 = ls.length;
    if (ls.length >= 3) { const e = ls.filter(l => l < MV_ESC).length, c = ls.filter(l => l > MV_CLA).length, m = ls.length - e - c;
      if (!e || !m || !c) res.caixas.push(`NAÇÕES: a multidão no quadro sem a variedade de peles (${e} escuras, ${m} médias, ${c} claras)`); } }
  // (PA)
  if (_palmas161 && _t >= _palmas161.desde - 1e-6) for (const k of _palmas161.ks) { if (!visK(k)) continue; const sg = _segura.find(s => s.dono === k && s.nome === 'palma');
    if (!sg) { res.caixas.push(`PALMAS: ${k} sem a palma na mão`); continue; }
    const A = PALMAS161.find(A => A.m.visible && ptAdereco(A, ...PALMA_PEGA).distanceTo(sg.P) < 0.02); if (!A) { res.caixas.push(`PALMAS: a palma de ${k} longe da mão`); continue; }
    const top = ptAdereco(A, 70, 20), qa = proj(sg.P.x, sg.P.y, sg.P.z), qt = proj(top.x, top.y, top.z), sobe = (qt[1] - qa[1]) / 2;
    if (sobe < PA_ALT) res.caixas.push(`PALMAS: o ramo de ${k} não sobe acima da mão (${(sobe * 100).toFixed(2)}% < ${PA_ALT * 100}%)`); }
  // (LV)
  if (_lava161 && PANO161.m.visible) { const { a, m, b } = _lava161, cor = PANO161.key || '#000000', l = lumC161(cor); res.lava161 = +l.toFixed(2);
    if (_t <= a + 1e-6 && l > LV_SUJO) res.caixas.push(`LAVAR: o pano já está claro antes de lavar (lum ${l.toFixed(2)} > ${LV_SUJO})`);
    if (Math.abs(_t - m) <= 0.05 + 1e-6 && BACIA161.m.visible) { const fu = ptAdereco(PANO161, ...PANO_FUNDO), ag = ptAdereco(BACIA161, 150, BACIA_BOCA_PY), q1 = proj(fu.x, fu.y, fu.z)[1], q2 = proj(ag.x, ag.y, ag.z)[1];
      res.mergulho161 = +(q2 - q1).toFixed(4); if (q1 >= q2) res.caixas.push(`LAVAR: o pano não entra na água (a barra de baixo ${((q1 - q2) / 2 * 100).toFixed(3)}% acima da linha d'água)`); }
    if (_t >= b - 1e-6 && l < BR_LUM) res.caixas.push(`LAVAR: o pano não fica BRANCO (lum ${l.toFixed(2)} < ${BR_LUM})`); }
  // (PF) [v164 r4]
  for (const [k] of vis) { const G = (_pose[k] || {}).perfil; if (!G) continue;
    if (!perfilDeLado(k)) res.caixas.push(`PERFIL: ${k} desenhado de perfil sem a câmera de lado (o alvo a ${perfilAng(k).toFixed(3)}° da direção do desenho > ${PF_LADO161}°)`); }
  // (PR) [v164 r4]
  if (_prostra161 && _t >= _prostra161.a - 1e-6 && _t <= _prostra161.b + 1e-6) for (const k of _prostra161.ks) { if (!visK(k)) { res.caixas.push(`ROSTO NO CHÃO: ${k} fora do quadro`); continue; }
    const G = _pose[k].perfil; if (!G) { res.caixas.push(`ROSTO NO CHÃO: ${k} não está prostrado de perfil`); continue; }
    const h = (975 - G.rosto[1]) * 0.002 * cards[k].m.scale.x, F = doCartao(k, ...G.rosto), ang = Math.atan2(G.dirRosto[1], Math.abs(G.dirRosto[0])) * 180 / Math.PI; (res.prostra161 ||= {})[k] = [+h.toFixed(4), +ang.toFixed(2), +F.y.toFixed(4)];   // (a altura sobre a linha do chão do desenho, o ângulo, e a altura do rosto no mundo)
    if (h > PR_H161) res.caixas.push(`ROSTO NO CHÃO: o rosto de ${k} a ${h.toFixed(4)} m da linha do chão (> ${PR_H161})`);
    if (ang < PR_ANG161) res.caixas.push(`ROSTO NO CHÃO: o rosto de ${k} virado ${ang.toFixed(2)}° para baixo (< ${PR_ANG161}°: não olha para o chão)`); }
  for (const [k] of vis) if ((_pose[k] || {}).perfil) (res.perfil161 ||= {})[k] = { corpo: +perfilAlt(k).toFixed(4), caixa: +perfilCaixaAlt(k).toFixed(4) };
}
