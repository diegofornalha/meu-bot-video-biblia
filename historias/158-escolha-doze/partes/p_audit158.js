// ═════════ [158] AUDIT própria (cada regra com um caso em testeQuebra158 que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   JD JUDAS não é marcado pela pele: a luminância (lumHex, a unidade da P6/GR) da pele de Judas Iscariotes fica ≥ a MEDIANA dos doze (nunca no lado escuro do grupo) e
//      ele nunca é o mais escuro; em TODO quadro, o rosto dele nunca é da família do sorriso torto ('trama') nem da raiva (nada de "vilão" desenhado)
//   NM o NOME_8 chamado se VÊ: com _nome158, cada chamado fica no quadro; ANTES do nome (t < NOME_8 − 0,05) ainda na fila (passo ≤ NM_ANTES, 0,02 m) e DEPOIS do passo
//      (t ≥ NOME_8 + 0,05 + PASSO_D_8) à frente da fila ≥ NM_PASSO (0,25 m), olhando para o lado de Jesus (look ≥ AR_LOOK, 0,3) e com o rosto da família alegre
//   TR o "traidor" sem marca: com _traidor158, no fim da ação (t ≥ b) o rosto de Judas BAIXA (queixo ≥ TR_QUEIXO, 0,1) e DESVIA de Jesus (look ≤ −AR_LOOK); nenhuma luz
//      ou sombra presa a ele (peça de luz com dono/luzDe = judasI) e a cor do cartão é a de base (branca: a luz do quadro, nada tingido)
//   NT a NOITE e o AMANHECER no céu: no plano 05 a luminância do topo do céu no fim fica ≥ NT_DEG (10) ABAIXO da do começo e há ≥ 1 estrela acesa; no 07 o horizonte no
//      fim fica ≥ NT_DEG ACIMA do começo, nenhuma estrela acesa e nenhuma peça de luz REDONDA no céu (sol/disco: só o céu clareia)
//   SG "seguindo ele": no 01 TODA a galera anda NO MESMO PASSO de Jesus (o deslocamento no chão igual ao dele, ±SG_IGUAL = 5%) e os que vêm LOGO ATRÁS dele (a menos de
//      SG_PERTO = 5 m) se deslocam NA TELA ≥ SG_MIN (15% da largura) para o MESMO lado que ele (os do fundo, pela perspectiva, andam menos na tela); no 02 quem da galera
//      está na tela fica parado (≤ SG_PARA, 2%) e Jesus parte
//   PS [v161 r1 · regra 2, aviso de 21/12] o PASSO com rampa: entre dois quadros SEGUIDOS (1/30 s) do MESMO plano, a passada DESENHADA de cada cartão visível (26·sin(walk),
//      em px do cartão, a conta do toon2; 0 sem passo) não muda mais que PS_PASSO (9 px: a passada livre mais rápida desta história, f 7,5, muda ≤ 6,5 px por quadro; o
//      pulo de antes, ao ligar e desligar o passo(), chegava a 26 px num quadro), o balanço (bob·1000 px) não muda mais que PS_BOB (6 px) e a inclinação (lean) não muda
//      mais que PS_LEAN (1,5°/quadro): o corpo nunca troca de pose num quadro
//   DZ [v161 r1 · regras 134/179] os DOZE contáveis NA palavra: com _doze158 (o plano do "doze"), CADA um dos doze visível, a cabeça DESENHADA (cabecaTela) inteira no quadro,
//      a altura (pés → topo da cabeça) ≥ DZ_ALT (3% da altura do quadro), o contorno da cabeça a ≥ DZ_VAO (1% da largura) do contorno de cada um dos outros onze e o ROSTO
//      livre (o centro do rosto fora do corpo e da cabeça — u 120–480, do topo aos pés — de QUALQUER cartão mais perto da câmera)
//   MV [v161 r3 · regras 107/162, 31/185] a MÃO DO VERBO não toca ninguém: com _maoVerbo158 = {k, sd} (o 10b, "escolher": a palma de Jesus aberta para os doze), o antebraço
//      (cotovelo → mão, 5 pontos) e a palma ficam a ≥ MV_MIN (3% da largura) do contorno de QUALQUER outro cartão visível, na TELA (o quadrilátero do corpo desenhado
//      u 110–490, v 120–990 projetado — maior que o desenho: a conta é a favor da folga; a palma com raio de 70 u do cartão, o antebraço 42 u)
const MV_MIN = 0.03, MV_R = 70;
const mvPx = (k, u, v) => { const P = poseCartao(k, u, v), q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; };
const mvSeg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1e-9, s = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)); return Math.hypot(p[0] - a[0] - s * dx, p[1] - a[1] - s * dy); };
const mvDentro = (p, Q) => { let c = false; for (let i = 0, j = 3; i < 4; j = i++) { const [xi, yi] = Q[i], [xj, yj] = Q[j]; if (((yi > p[1]) !== (yj > p[1])) && (p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi)) c = !c; } return c; };
const mvDist = (k, sd) => { const b = bracoPos(_pose[k].arms, sd), m = mvPx(k, ...b.mao), c = mvPx(k, ...b.cot), a0 = mvPx(k, 300, 500), a1 = mvPx(k, 300 + MV_R, 500), r = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]); let mn = 1e9, quem = null;
  for (const o of Object.keys(cards)) { if (o === k || !cards[o].m.visible) continue; const Q = [[110, 120], [490, 120], [490, 990], [110, 990]].map(([u, v]) => mvPx(o, u, v));
    for (const s of [0, 0.25, 0.5, 0.75, 1]) { const p = [c[0] + (m[0] - c[0]) * s, c[1] + (m[1] - c[1]) * s], d = (mvDentro(p, Q) ? 0 : Math.min(...Q.map((q, i) => mvSeg(p, q, Q[(i + 1) % 4])))) - (s > 0.99 ? r : r * 0.6); if (d < mn) { mn = d; quem = o; } } }
  return { mn, quem }; };
//   MV (r4 · regras 199/3/188) também o PRÓPRIO contorno DESENHADO de quem faz o gesto: o cabelo comprido do toon2 por TRÁS da cabeça (fixo no cartão: 150,230 → 122,440 →
//      175,485 → 425,485 → 478,440 → 450,230 → 300,80, traço de 12), a CABEÇA (a superelipse 300,275 · 150 × 140, expoentes 1,85/2,3, traço de 12, com a barba dentro dela) e as
//      ORELHAS (152 e 448, 300 · 22 × 32, traço de 10), estas giradas e deslocadas como o toon2 as desenha (cabeça → queixo → nega → aceno, pivô 300,430): a palma (raio MV_R)
//      a ≥ MV_MIN da BORDA do traço, na TELA. (A W13 herdada mede uma elipse e só a ponta de cima da mão: deixou passar a palma a 1% do cabelo no r4.)
//   MV (r4 · regra 173) com _maoVerbo158.grupo (a palma aberta para os doze), o antebraço APONTA para eles: o ângulo entre cotovelo → mão e mão → o centro das cabeças
//      DESENHADAS (cabecaTela) dos doze, na tela, ≤ MV_ANG (a regra 173: > 30° de desvio = ERRO)
const MV_ANG = 30;
const _qb158 = (a, c, b, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]]; });
const MV_CABELO = [..._qb158([150, 230], [122, 440], [175, 485]), [425, 485], ..._qb158([425, 485], [478, 440], [450, 230]).slice(1), ..._qb158([450, 230], [300, 80], [150, 230]).slice(1, -1)];
const MV_CABECA = Array.from({ length: 64 }, (_, i) => { const a = i / 64 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), n = s < 0 ? 1.85 : 2.3; return [300 + 150 * Math.sign(c) * Math.abs(c) ** (2 / n), 275 + 140 * Math.sign(s) * Math.abs(s) ** (2 / n)]; });
const MV_ORELHA = cx => Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return [cx + 22 * Math.cos(a), 300 + 32 * Math.sin(a)]; });
const mvGira = (po, Q) => { const q = Math.min(1, po.queixo || 0), a = (po.cabeca || 0) * Math.PI / 180, sy = 1 - 0.06 * q;
  return Q.map(([u, v]) => { const x = u - 300, y = v - 430, X = x * Math.cos(a) - y * Math.sin(a), Y = (x * Math.sin(a) + y * Math.cos(a)) * sy; return [300 + X + (po.nega || 0), 430 + Y + 58 * q + (po.aceno || 0)]; }); };
const mvPoly = (p, Q) => { let c = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { const [xi, yi] = Q[i], [xj, yj] = Q[j]; if (((yi > p[1]) !== (yj > p[1])) && (p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi)) c = !c; } return c ? 0 : Math.min(...Q.map((q, i) => mvSeg(p, q, Q[(i + 1) % Q.length]))); };
const mvCabelo = (k, sd) => { const D = ELENCO[k] || {}; if (D.estilo !== 'longo' || D.capuz || D.nemes) return 1e9; const po = _pose[k] || {}, b = bracoPos(po.arms, sd), m = mvPx(k, ...b.mao);
  const a0 = mvPx(k, 300, 500), uPx = d => { const a1 = mvPx(k, 300 + d, 500); return Math.hypot(a1[0] - a0[0], a1[1] - a0[1]); }, tela = Q => Q.map(([u, v]) => mvPx(k, u, v));
  return Math.min(mvPoly(m, tela(MV_CABELO)) - uPx(6), mvPoly(m, tela(mvGira(po, MV_CABECA))) - uPx(6), mvPoly(m, tela(mvGira(po, MV_ORELHA(152)))) - uPx(5), mvPoly(m, tela(mvGira(po, MV_ORELHA(448)))) - uPx(5)) - uPx(MV_R); };
const mvAponta = (k, sd, ks) => { const b = bracoPos(_pose[k].arms, sd), h = mvPx(k, ...b.mao), c = mvPx(k, ...b.cot), G = ks.filter(q => cards[q] && cards[q].m.visible).map(q => cabecaTela(q)).filter(e => e && e.q[2] < 1);
  if (!G.length) return null; const gx = G.reduce((s, e) => s + e.px[0], 0) / G.length, gy = G.reduce((s, e) => s + e.px[1], 0) / G.length;
  let d = Math.abs(Math.atan2(h[1] - c[1], h[0] - c[0]) - Math.atan2(gy - h[1], gx - h[0])) * 180 / Math.PI; if (d > 180) d = 360 - d; return d; };
//   TT [v161 r4 · regra 186] nada de "totem": nenhum PÉ de quem está ATRÁS (a base dos pés mais alta na tela) na faixa da cabeça DESENHADA (cabecaTela) de quem está na frente.
//      Os dois pés do toon2 (as elipses em u 255 + passada e 345 − passada, v 958): |x do pé − x do centro da cabeça| < TT_LAT·ax (meia largura da cabeça) E o pé entre TT_ACIMA·ay (r5: uma)
//      altura da cabeça) acima do topo da cabeça e o queixo = ERRO (em TODO quadro, TODOS os cartões visíveis, figurantes também)
//   LG [v161 r4 · regras 26/105/6] quem NÃO é desenhado num plano tem o LUGAR em que está NAQUELE plano (lugar158) INTEIRO fora do quadro: o cartão (u 60–540, v 129–975) posto
//      lá, numa grade de 5 × 6 pontos; qualquer ponto dentro = ERRO
let TT_ACIMA = 1.0, TT_LAT = 1.0;   // [r5 · 8º] ENDURECIDA: o pé de quem está atrás fica a ≥ 1,0·ay ACIMA do topo da cabeça da frente (uma meia-altura de cabeça inteira de ar entre o pé e o cabelo) OU a |dx| ≥ 1,0·ax do centro dela (antes 0,5·ay: a r5 mediu pés a 0,51–0,85·ay acima do cabelo na mesma coluna, que leem como pilha; 'let' só para a busca de lugares trabalhar com folga extra: a AUDIT final roda com estes valores)
const ttPes = k => { const st = Math.sin((_pose[k] || {}).walk || 0) * 26; return [255 + st, 345 - st].map(u => { const P = poseCartao(k, u, 958), q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; }); };
const ttBase = k => { const P = poseCartao(k, 300, 975), q = proj(P.x, P.y, P.z); return (1 - q[1]) / 2 * H; };
const LG_U = [60, 180, 300, 420, 540], LG_V = [129, 298, 467, 636, 805, 975];
const lgDentro = (k, L) => { const y = yM(L[0], L[1]), a = Math.atan2(cam.position.x - L[0], cam.position.z - L[1]), s = ESC[k] || 1; let n = 0;
  for (const u of LG_U) for (const v of LG_V) { const r = (u - 300) * 0.002 * s, q = proj(L[0] + r * Math.cos(a), y + (1000 - v) * 0.002 * s, L[1] - r * Math.sin(a)); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) n++; } return n; };
const PS_PASSO = 9, PS_BOB = 6, PS_LEAN = 1.5, DZ_ALT = 0.03, DZ_VAO = 0.01; const _ps158 = {};
const dzAlt = k => { const T = topoCartao(k), Pp = poseCartao(k, 300, 975), qt = proj(T.x, T.y, T.z), qp = proj(Pp.x, Pp.y, Pp.z); return (qt[1] - qp[1]) / 2; };
const dzVao = (A, Bc) => { const dx = Bc.px[0] - A.px[0], dy = Bc.px[1] - A.px[1], d = Math.hypot(dx, dy), rr = E => { const c = dx / Math.max(d, 1e-6), s = dy / Math.max(d, 1e-6); return 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (s * s) / (E.ay * E.ay)); }; return d - rr(A) - rr(Bc); };
const JD_KS = DOZE, NM_ANTES = 0.02, NM_PASSO = 0.25, TR_QUEIXO = 0.1, NT_DEG = 10, SG_MIN = 0.15, SG_PARA = 0.02, SG_IGUAL = 0.05, SG_PERTO = 5;
const _nt158 = {}, _sg158 = {};
const lumCor = c => 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b);
function auditoria158(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (JD)
  { const v = JD_KS.map(k => lumHex(ELENCO[k].pele)).sort((a, b) => a - b), med = (v[5] + v[6]) / 2, j = lumHex(ELENCO.judasI.pele); res.judas158 = [+j.toFixed(2), +med.toFixed(2)];
    if (j < med) res.caixas.push(`JUDAS: a pele de judasI (${j.toFixed(2)}) abaixo da mediana dos doze (${med.toFixed(2)})`);
    if (j <= v[0]) res.caixas.push('JUDAS: judasI é o mais escuro dos doze');
    if (visK('judasI')) { const f = FAMILIA((_pose.judasI || {}).e || ''); if (f === 'trama' || f === 'raiva') res.caixas.push(`JUDAS com rosto de vilão ('${_pose.judasI.e}': família ${f})`); } }
  // (NM)
  if (_nome158) for (const k of _nome158.ks) { if (!visK(k)) { res.caixas.push(`NOME: ${k} fora do quadro no plano do nome`); continue; }
    const po = _pose[k] || {}, dz = cards[k].m.position.z - FILA_8[k][1], t0 = NOME_8[k] + 0.05;
    if (_t < t0 - 0.1 && dz > NM_ANTES) res.caixas.push(`NOME: ${k} já saiu da fila antes do nome (passo ${dz.toFixed(3)} > ${NM_ANTES})`);
    if (_t >= t0 + PASSO_D_8) { if (dz < NM_PASSO) res.caixas.push(`NOME: ${k} não dá o passo à frente (${dz.toFixed(4)} < ${NM_PASSO})`);
      if ((po.look || 0) < AR_LOOK) res.caixas.push(`NOME: ${k} não olha para Jesus (look ${(po.look || 0).toFixed(3)} < ${AR_LOOK})`);
      if (FAMILIA(po.e || '') !== 'alegre') res.caixas.push(`NOME: ${k} sem o sorriso de quem é chamado ('${po.e}')`); } }
  // (TR)
  if (_traidor158 && visK(_traidor158.k)) { const { k, b } = _traidor158, po = _pose[k] || {};
    for (const m of Object.values(POOLS).flat()) if (m.visible && m.material.opacity > 0.01 && (m.userData.dono === k || m.userData.luzDe === k)) { res.caixas.push(`TRAIDOR: luz/sombra presa a ${k}`); break; }
    if (cards[k].m.material.color.getHexString() !== new THREE.Color(L158()).getHexString()) res.caixas.push(`TRAIDOR: o cartão de ${k} tingido (#${cards[k].m.material.color.getHexString()})`);
    if (_t >= b) { if ((po.queixo || 0) < TR_QUEIXO) res.caixas.push(`TRAIDOR: o rosto de ${k} não baixa (queixo ${(po.queixo || 0).toFixed(4)} < ${TR_QUEIXO})`);
      if ((po.look || 0) > -AR_LOOK) res.caixas.push(`TRAIDOR: ${k} não desvia o olhar de Jesus (look ${(po.look || 0).toFixed(3)} > −${AR_LOOK})`); } }
  // (NT)
  if (_cena.startsWith('05 ') || _cena.startsWith('07 ')) { const z = _nt158[_cena] || (_nt158[_cena] = { ini: null }), top = lumCor(skyMat.uniforms.top.value), hor = lumCor(skyMat.uniforms.hor.value);
    const nEst = POOLS.b.filter(m => m.visible && m.material.opacity > 0.05 && m.userData.estrela158).length, A = CORTES158[_cena];
    if (_t <= A[0] + 0.02) z.ini = { top, hor };
    if (_t >= A[1] - 0.04 && z.ini) { res.ceu158 = [+z.ini.top.toFixed(1), +top.toFixed(1), +z.ini.hor.toFixed(1), +hor.toFixed(1), nEst];
      if (_cena.startsWith('05 ')) { if (z.ini.top - top < NT_DEG) res.caixas.push(`NOITE: o céu escurece só ${(z.ini.top - top).toFixed(2)} (< ${NT_DEG})`); if (nEst < 1) res.caixas.push('NOITE: nenhuma estrela acesa'); }
      else { if (hor - z.ini.hor < NT_DEG) res.caixas.push(`AMANHECE: o horizonte clareia só ${(hor - z.ini.hor).toFixed(2)} (< ${NT_DEG})`); if (nEst > 0) res.caixas.push(`AMANHECE: ${nEst} estrela(s) ainda acesa(s)`); } }
    if (_cena.startsWith('07 ')) for (const m of Object.values(POOLS).flat()) if (m.visible && m.material.opacity > 0.01 && !POOLS.p.includes(m) && !m.userData.estrela158) { res.caixas.push('AMANHECE: uma peça de luz REDONDA no céu (sol/disco)'); break; } }
  // (PS)
  //   (o AUDIT(t) chama a auditoria DUAS vezes no mesmo t: guarda-se o quadro ANTERIOR distinto — prev — e o atual — cur —, e compara-se sempre com o anterior)
  for (const k of Object.keys(cards)) { if (!visK(k) || !_pose[k]) { delete _ps158[k]; continue; } const po = _pose[k], s = 26 * Math.sin(po.walk || 0), b = (po.bob || 0) * 1000, l = po.lean || 0;
    const z = _ps158[k] || (_ps158[k] = {}); if (!z.cur || Math.abs(z.cur.t - _t) > 1e-6) { z.prev = z.cur; } z.cur = { t: _t, cena: _cena, s, b, l }; const A = z.prev;
    if (A && A.cena === _cena && Math.abs(_t - A.t - 1 / 30) < 2e-3) {
      if (Math.abs(s - A.s) > PS_PASSO) res.caixas.push(`PASSO SALTA: a passada de ${k} muda ${Math.abs(s - A.s).toFixed(2)} px num quadro (> ${PS_PASSO} px)`);
      if (Math.abs(b - A.b) > PS_BOB) res.caixas.push(`PASSO SALTA: o balanço de ${k} muda ${Math.abs(b - A.b).toFixed(2)} px num quadro (> ${PS_BOB} px)`);
      if (Math.abs(l - A.l) > PS_LEAN) res.caixas.push(`PASSO SALTA: a inclinação de ${k} muda ${Math.abs(l - A.l).toFixed(2)}° num quadro (> ${PS_LEAN}°)`); } }
  // (DZ)
  if (_doze158) { const E = {};
    for (const k of _doze158.ks) { if (!visK(k)) { res.caixas.push(`DOZE: ${k} fora do quadro na palavra`); continue; }
      const e = cabecaTela(k); if (!e || e.q[2] >= 1 || e.px[0] - e.ax < 0 || e.px[0] + e.ax > W || e.px[1] - e.ay < 0 || e.px[1] + e.ay > H) { res.caixas.push(`DOZE: a cabeça de ${k} cortada ou fora do quadro`); continue; }
      const a = dzAlt(k); if (a < DZ_ALT) res.caixas.push(`DOZE: ${k} pequeno demais para contar (${(a * 100).toFixed(4)}% < ${DZ_ALT * 100}% da altura)`);
      E[k] = e; }
    const Lk = Object.keys(E); res.doze158 = Lk.length;
    for (let i = 0; i < Lk.length; i++) for (let j = i + 1; j < Lk.length; j++) { const v = dzVao(E[Lk[i]], E[Lk[j]]); if (v < DZ_VAO * W) res.caixas.push(`DOZE: as cabeças de ${Lk[i]} e ${Lk[j]} não se separam (vão ${v.toFixed(2)} px < ${(DZ_VAO * W).toFixed(1)} px)`); }
    for (const k of Lk) { const F = rostoCartao(k), qf = proj(F.x, F.y, F.z), dk = cam.position.distanceTo(cards[k].m.position);
      for (const o of Object.keys(cards)) { if (o === k || !visK(o) || cam.position.distanceTo(cards[o].m.position) > dk - 0.05) continue;
        const a = poseCartao(o, 120, 150), b = poseCartao(o, 480, 975), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z);
        if (qf[0] > Math.min(qa[0], qb[0]) && qf[0] < Math.max(qa[0], qb[0]) && qf[1] > Math.min(qa[1], qb[1]) && qf[1] < Math.max(qa[1], qb[1])) { res.caixas.push(`DOZE: o rosto de ${k} coberto por ${o}`); break; } } } }
  // (TT)
  { const V = Object.keys(cards).filter(k => visK(k) && ELENCO[k]); const E = {}, F = {}, B = {}; for (const k of V) { E[k] = cabecaTela(k); F[k] = ttPes(k); B[k] = ttBase(k); }
    for (const a of V) { const A = E[a]; if (!A || A.q[2] >= 1) continue; const top = A.px[1] - A.ay;
      for (const b of V) { if (a === b || B[b] >= B[a]) continue;
        for (const [fx, fy, fz] of F[b]) { if (fz >= 1) continue; const dx = fx - A.px[0];
          if (Math.abs(dx) < A.ax * TT_LAT && fy >= top - TT_ACIMA * A.ay && fy <= A.px[1] + A.ay) { res.caixas.push(`TOTEM: o pé de ${b} sobre a cabeça de ${a} (|dx| ${Math.abs(dx).toFixed(1)} < ax ${A.ax.toFixed(1)}: dentro ${(A.ax - Math.abs(dx)).toFixed(1)} px; o pé ${(fy - (top - TT_ACIMA * A.ay)).toFixed(1)} px abaixo do limite de cima e ${(A.px[1] + A.ay - fy).toFixed(1)} px acima do queixo)`); break; } } } } }
  // (LG)
  if (_cena && _fora) for (const k of ['jesus', ...DOZE, ...MUITOS]) { if (visK(k)) continue; const L = (typeof LUGAR_TESTE158 !== 'undefined' && LUGAR_TESTE158 && LUGAR_TESTE158[k]) || lugar158(k, _cena, _t); if (!L) continue; const n = lgDentro(k, L); if (n) res.caixas.push(`LUGAR: ${k} não é desenhado, mas o lugar dele no plano (${(L[0] - GX).toFixed(2)}, ${L[1].toFixed(2)}) cai no quadro (${n}/${LG_U.length * LG_V.length} pontos)`); }
  // (MV)
  if (_maoVerbo158 && visK(_maoVerbo158.k) && _pose[_maoVerbo158.k]) { const { k, sd } = _maoVerbo158, { mn, quem } = mvDist(k, sd); res.maoVerbo158 = [+(mn / W * 100).toFixed(3), quem];
    if (mn < MV_MIN * W) res.caixas.push(`MÃO DO VERBO de ${k} encosta em ${quem} (${(mn / W * 100).toFixed(2)}% < ${MV_MIN * 100}% do contorno)`); 
    const mc = mvCabelo(k, sd); res.maoCabelo158 = +(mc / W * 100).toFixed(3); if (mc < MV_MIN * W) res.caixas.push(`MÃO DO VERBO de ${k} junto do PRÓPRIO cabelo/cabeça (${(mc / W * 100).toFixed(2)}% < ${MV_MIN * 100}% do contorno desenhado)`);
    if (_maoVerbo158.grupo) { const da = mvAponta(k, sd, _maoVerbo158.grupo); if (da !== null) { res.aponta158 = +da.toFixed(2); if (da > MV_ANG) res.caixas.push(`MÃO DO VERBO de ${k} não aponta para o grupo (antebraço a ${da.toFixed(2)}° do centro das cabeças > ${MV_ANG}°: regra 173)`); } } }
  // (SG)
  if (_cena.startsWith('01 ') || _cena.startsWith('02 ')) { const z = _sg158[_cena] || (_sg158[_cena] = { ini: null }), A = CORTES158[_cena];
    const xs = Object.fromEntries(['jesus', ...MUITOS].filter(visK).map(k => [k, SPx(cards[k].m.position)[0] / W]).filter(([, x]) => x >= 0 && x <= 1));   // (só quem está NA TELA)
    const ws = Object.fromEntries(['jesus', ...MUITOS].filter(visK).map(k => [k, cards[k].m.position.clone()]));
    if (_t <= A[0] + 0.02) z.ini = { xs, ws };
    if (_t >= A[1] - 0.04 && z.ini) { const dj = xs.jesus - z.ini.xs.jesus, wj = ws.jesus.distanceTo(z.ini.ws.jesus);
      for (const g of MUITOS) { if (_cena.startsWith('01 ')) { if (!(g in ws) || !(g in z.ini.ws)) { res.caixas.push(`SEGUE: ${g} fora da cena`); continue; } const wg = ws[g].distanceTo(z.ini.ws[g]);
          if (Math.abs(wg - wj) > SG_IGUAL * wj) res.caixas.push(`SEGUE: ${g} fora do passo de Jesus (${wg.toFixed(3)} m contra ${wj.toFixed(3)} m: > ${SG_IGUAL * 100}%)`);
          if (Math.hypot(GAL_8[g][0], GAL_8[g][1]) > SG_PERTO) continue; }
        if (!(g in xs) || !(g in z.ini.xs)) { if (_cena.startsWith('01 ')) res.caixas.push(`SEGUE: ${g} fora do quadro`); continue; } const d = xs[g] - z.ini.xs[g];
        if (_cena.startsWith('01 ') && (Math.sign(d) !== Math.sign(dj) || Math.abs(d) < SG_MIN)) res.caixas.push(`SEGUE: ${g} não segue Jesus na tela (${(d * 100).toFixed(2)}% < ${SG_MIN * 100}% para o lado dele)`);
        if (_cena.startsWith('02 ') && Math.abs(d) > SG_PARA) res.caixas.push(`SOME: ${g} anda junto (${(d * 100).toFixed(2)}% > ${SG_PARA * 100}%): só Jesus parte`); } } }
}
const CORTES158 = { '01 galera': [0, 3.90], '02 some': [3.90, 5.17], '05 noite': [9.63, 11.71], '07 amanhece': [13.86, 15.23] };
let _L158 = '#ffffff'; const L158 = () => _L158;
