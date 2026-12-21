// ═════════ [157] AUDIT própria (cada regra com um caso em testeQuebra157 que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   CH "ele chega": com a câmera fixa, o doutor anda ≥ CH_MIN (1/3) da largura NA TELA (regra 10), PARA O LADO de Jesus (o x da tela diminui)
//   JT "se juntam": cada um dos que andam fica, na tela, ≥ JT_MIN (4% da largura) mais perto do doutor no fim da ação do que no começo
//   AP "mandam" (apontar para longe, regra 173): depois do gesto armado, a mão de quem aponta fica na linha ombro → alvo (Jesus) na tela: desvio ≤ AP_DESVIO (30°)
//   LF a luz de "amar a Deus" FICA (regra 61): depois que ela se acende (LUZ10q[1]), em TODO quadro com alguém da galera à vista, a poça está acesa no MESMO lugar
//      (≤ LF_DESVIO, 1 cm, do centro dela) e a coluna inteira (COL157: 12 peças da luz de Deus) está acesa
//   TL (rev 1 · aviso de 21/12) TROCA DE LUGAR no corte com a câmera igual: para cada pessoa do _foco dos dois lados de um corte, com a câmera IGUAL — o ângulo
//      muda < TL_ANG (15°, o "mudar claramente o ângulo" da regra 78) E o tamanho dela na tela muda < TL_ESC (1/3: menos de um degrau de plano, médio → próximo = ×1,5) —,
//      o x dela na tela (o peito do desenho, o mesmo ponto do jumpCut) não pode andar ≥ TL_MAX (15% da largura, o deslocamento da regra 192). Vale em TODO corte (no jumpCut)
//   PE nenhum "mau" marcado pela pele: a média dos que testam Jesus (doutor, sacerdote, ancião dos fariseus, saduceus) nunca abaixo da média da galera, e o mais
//      moreno do elenco da história é da galera
const CH_MIN = 1 / 3, JT_MIN = 0.04, AP_DESVIO = 30, LF_DESVIO = 0.01;
const PE_TESTAM = ['doutor', 'sac', 'sabio', 'sad1', 'sad2'], PE_GALERA = ['povo1', 'povo2', 'fiel'], PE_TODOS = ['jesus', ...PE_TESTAM, ...PE_GALERA];
const _ch157 = {}, _jt157 = {};
function auditoria157(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (PE · pele)
  { const L = Object.fromEntries(PE_TODOS.map(k => [k, lumHex(ELENCO[k].pele)])), med = ks => ks.reduce((a, k) => a + L[k], 0) / ks.length, dif = med(PE_TESTAM) - med(PE_GALERA);
    res.pele157 = +dif.toFixed(2);
    if (dif < 0) res.caixas.push(`PELE: os que testam mais escuros que a galera (média ${dif.toFixed(2)} < 0)`);
    const min = PE_TODOS.reduce((a, k) => L[k] < L[a] ? k : a, PE_TODOS[0]); if (!PE_GALERA.includes(min)) res.caixas.push(`PELE: o mais moreno do elenco (${min}) não é da galera`); }
  // (CH · "chega")
  if (_chega157 && visK(_chega157.k)) { const { k, a, b, x0 } = _chega157, P = cards[k].m.position, z = _ch157[_cena] || (_ch157[_cena] = { ini: null });
    if (_t <= a + 1e-6) z.ini = SPx(V3(x0[0], P.y, x0[1]))[0];
    if (_t >= b && z.ini !== null) { const g = (z.ini - SPx(P)[0]) / W; res.chega157 = +g.toFixed(4);
      if (g < CH_MIN) res.caixas.push(`CHEGA: ${k} anda só ${(g * 100).toFixed(2)}% da largura para o lado de Jesus (< 33,33%)`); } }
  // (JT · "se juntam")
  if (_junta157 && visK(_junta157.alvo)) { const { ks, alvo, a, b } = _junta157, z = _jt157[_cena] || (_jt157[_cena] = {}), xa = SPx(cards[alvo].m.position)[0];
    for (const k of ks) { if (!visK(k)) continue; const d = Math.abs(SPx(cards[k].m.position)[0] - xa) / W;
      if (_t <= a + 1e-6) z[k] = d;
      if (_t >= b && z[k] !== undefined) { const g = z[k] - d; (res.junta157 = res.junta157 || {})[k] = +g.toFixed(4);
        if (g < JT_MIN) res.caixas.push(`JUNTAM: ${k} chega só ${(g * 100).toFixed(2)}% da largura mais perto de ${alvo} (< ${JT_MIN * 100}%)`); } } }
  // (AP · aponta longe)
  if (_aponta157 && _t >= _aponta157.desde - 1e-6 && visK(_aponta157.k)) { const { k, sd, alvo } = _aponta157, po = _pose[k] || {}, b = bracoPos(po.arms || SOLTO_O, sd);
    const S = SPx(poseCartao(k, ...b.sh)), M = SPx(poseCartao(k, ...b.mao)), T = SPx(V3(alvo[0], 1.45, alvo[1]));
    const a1 = Math.atan2(M[1] - S[1], M[0] - S[0]), a2 = Math.atan2(T[1] - S[1], T[0] - S[0]), dv = Math.abs(((a1 - a2) * 180 / Math.PI + 540) % 360 - 180); res.aponta157 = +dv.toFixed(2);
    if (dv > AP_DESVIO) res.caixas.push(`APONTA: a mão de ${k} fora da linha ombro → Jesus (desvio ${dv.toFixed(2)}° > ${AP_DESVIO}°)`); }
  // (LF · a luz de Deus fica no mesmo lugar)
  if (_t >= LUZ10q[1] && GALERA157.some(visK)) { const N = COL157.faixas.length * COL157.n, col = POOLS.p.filter(g => g.visible && g.material.opacity > 0.01 && g.userData.luzDe === 'deus').length;
    const dv = POCA_H.visible ? Math.hypot(POCA_H.position.x - POCA157.c[0], POCA_H.position.z - POCA157.c[1]) : null; res.luzFica157 = [dv == null ? null : +dv.toFixed(4), col];
    if (dv == null || POCA_H.material.opacity < 0.05) res.caixas.push('LUZ FICA: a galera à vista sem a poça de luz de amar a Deus (regra 61)');
    else if (dv > LF_DESVIO) res.caixas.push(`LUZ FICA: a poça fora do lugar (${(dv * 100).toFixed(2)} cm > ${LF_DESVIO * 100} cm: regra 61)`);
    if (col < N) res.caixas.push(`LUZ FICA: a coluna de luz incompleta (${col} de ${N} peças: regra 61)`); }
}

// (TL · troca de lugar no corte com a câmera igual) — chamada no jumpCut (montar.py), com os dois retratos do corte (snapJC: x em NDC, alt = fração da altura, cy = ângulo)
const TL_MAX = 0.15, TL_ANG = 15, TL_ESC = 1 / 3;
let _snapA157 = null;   // o retrato do último quadro do plano anterior (só para os casos de teste no limite: a medida é a mesma da regra)
const tlDx157 = (a, b) => Math.abs(b.x - a.x) / 2;
function trocaLugar157(A, B) { const err = []; if (A.cy === undefined || B.cy === undefined) return err;
  const dAng = Math.abs(((B.cy - A.cy + 540) % 360) - 180); if (dAng >= TL_ANG) return err;
  for (const k of new Set([...A.foco, ...B.foco])) { const a = A.ks[k], b = B.ks[k]; if (!a || !b) continue;
    const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)); if (dAlt >= TL_ESC) continue;
    const dx = tlDx157(a, b);
    if (dx >= TL_MAX) err.push(`TROCA DE LUGAR: ${k} pula ${(dx * 100).toFixed(2)}% da largura no corte ${A.cena} → ${B.cena} com a câmera igual (ângulo Δ ${dAng.toFixed(2)}° < ${TL_ANG}°, tamanho Δ ${(dAlt * 100).toFixed(2)}% < 33,33%; o limite é < ${TL_MAX * 100}%)`); }
  return err; }
