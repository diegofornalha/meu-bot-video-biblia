// ═════════ [148] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   VA o 1º filho VAI: com a câmera fixa anda ≥ 1/3 da largura NA TELA e termina DENTRO do corredor da vinha (VX + 0,5 ≤ x ≤ VX + 1,4, z ≤ 3,9) · NV o 2º filho NÃO VAI:
//   anda ≥ 1/3 da largura PARA LONGE da vinha (o x da tela diminui), a VINHA aparece no quadro (≥ 6 pés com a copa projetada dentro) e VAZIA (nenhum cartão com
//   x ≥ VX − 0,5) · AR o ARREPENDIMENTO na tela: no fim do plano o rosto é da família triste (nunca raiva, nunca neutro) e o olhar vira para a vinha (look ≥ 0,3); antes
//   da palavra ele NÃO estava triste (a mudança acontece no plano) · CZ braços cruzados (regra 90) SÓ nos dois que desconfiam, nunca com sorriso nem olhos fechados ·
//   P6 a pele dos dois de braços cruzados e do 2º filho a ≤ 30 de luminância da média dos outros (nenhum "mau" marcado pela pele) · GR nenhum GRUPO marcado pela pele
//   (humildes, sacerdotes, família): as médias dos grupos a ≤ GR_X uma da outra (e a dos humildes nunca abaixo da dos sacerdotes por mais de GR_X), e a pele VARIA dos dois
//   lados (um sacerdote abaixo da mediana do elenco, um humilde acima dela) · LZ a luz do Reino é a POÇA no chão: nenhuma luz no corpo de ninguém; antes da caminhada cada
//   humilde FORA dela, no fim cada um DENTRO da parte cheia, ninguém mais dentro, e ela soma ≥ POCA_CONTRASTE (40, o da poça aprovada) no chão à frente dos pés de cada um
const VA_MIN = 1 / 3, VA_X = [0.5, 1.4], VA_Z = 3.9, NV_VINHA = -0.5, AR_LOOK = 0.3, NV_PES = 6, CZ_KS = ['sac', 'sabio'];
const _va148 = {}, _nv148 = {}, _ar148 = {};
// [rev 2] P6 e GR na luminância LINEAR do motor (lumHex): a unidade em que PELE_FAIXA = 30 foi calibrada (a troca para sRGB da rev 1 afrouxava a P6)
// GR_X = PELE_FAIXA / 3 = 10: UMA pessoa levada até a borda da faixa individual (30) move a média de um grupo de 3 em 10; passar disso = mais de um puxando para o mesmo
//   lado = grupo marcado. (O grupo de 2, os sacerdotes, recebe o mesmo X: o mais exigente dos dois tamanhos.)
const GR_G = { humildes: ['povo1', 'povo2', 'fiel'], sacerdotes: ['sac', 'sabio'], familia: ['pai', 'f1', 'f2'] }, GR_ELENCO = ['jesus', 'pai', 'f1', 'f2', 'sac', 'sabio', 'joao', 'povo1', 'povo2', 'fiel'];
const GR_X = PELE_FAIXA / 3, LZ_DENTRO = 0.6, LZ_BASE = 0.1;   // (LZ_BASE: a base da coluna no chão, a 0,1 m — a apara do glowSemChao deixa 0,06)   // (LZ_DENTRO: a parte CHEIA da poça = o 1º degrau do gradiente de mkPoca, 0,6 do raio; dali para fora ela some)
function pocaE(P) { return Math.hypot((P.x - POCA_H.position.x) / (0.75 * POCA_H.scale.x), (P.z - POCA_H.position.z) / (0.75 * POCA_H.scale.y)); }
function pocaNaFrente(k) { const P = cards[k].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.35), G = V3(P.x + d.x, 0.045, P.z + d.z), q = proj(G.x, G.y, G.z);
  if (!(q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95)) return null;
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n), x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2;
  const lum = () => { gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const v = POCA_H.visible; POCA_H.visible = false; R.render(scene, cam); const a = lum(); POCA_H.visible = v; R.render(scene, cam); return +(lum() - a).toFixed(1); }
const P6_KS = ['sac', 'sabio', 'f2'], P6_OUT = ['jesus', 'pai', 'f1', 'joao', 'povo1', 'povo2', 'fiel'];
function auditoria148(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (VA · pedido "o filho para, muda o rosto, vira e caminha até a vinha") a travessia medida NA TELA e o ponto de chegada no MUNDO
  if (_vai148 && visK(_vai148.k)) { const { k, ka, x0 } = _vai148, P = cards[k].m.position, xs = SPx(P)[0];
    if (ka <= 1e-6) _va148[_cena] = SPx(V3(x0[0], P.y, x0[1]))[0];
    if (ka >= 0.999 && _va148[_cena] !== undefined) { const g = (xs - _va148[_cena]) / W; res.vai = +g.toFixed(4);
      if (g < VA_MIN) res.caixas.push(`VAI: ${k} anda só ${(g * 100).toFixed(1)}% da largura para a vinha (< 33%)`);
      const dx = P.x - VX; if (dx < VA_X[0] || dx > VA_X[1] || P.z > VA_Z) res.caixas.push(`VAI: ${k} termina FORA do corredor da vinha (x − VX ${dx.toFixed(2)}, z ${P.z.toFixed(2)})`); } }
  // (NV · pedido "o filho que diz 'vou' precisa ser visto NÃO indo") ele se afasta da vinha, a vinha está no quadro e vazia
  if (_naoVai148 && visK(_naoVai148.k)) { const { k, ka, x0 } = _naoVai148, P = cards[k].m.position, xs = SPx(P)[0];
    if (ka <= 1e-6) _nv148[_cena] = SPx(V3(x0[0], P.y, x0[1]))[0];
    if (ka >= 0.999 && _nv148[_cena] !== undefined) { const g = (_nv148[_cena] - xs) / W; res.naoVai = +g.toFixed(4);
      if (g < VA_MIN) res.caixas.push(`NÃO VAI: ${k} se afasta só ${(g * 100).toFixed(1)}% da largura da vinha (< 33%)`); }
    { let n = 0; for (const [x, z, s] of VINHA_P) { const C = SPx(V3(x, VINHA_COPA_Y * s, z)), q = V3(x, 1, z).project(cam); if (q.z < 1 && C[0] >= 0 && C[0] <= W && C[1] >= 0 && C[1] <= H) n++; }
      res.vinhaPes = n; if (n < NV_PES) res.caixas.push(`NÃO VAI: a VINHA fora do quadro (${n} pés à vista < ${NV_PES}: a vinha vazia precisa aparecer)`); }
    for (const [q] of vis) if (cards[q].m.position.x >= VX + NV_VINHA) res.caixas.push(`NÃO VAI: ${q} DENTRO da vinha (ela precisa aparecer vazia)`); }
  // (AR · pedido "o arrepender-se precisa aparecer na tela") no fim: rosto triste e olhar para a vinha; no começo: ainda não triste
  if (_arrep148 && visK(_arrep148.k)) { const { k, a, b } = _arrep148, po = _pose[k] || {}, z = _ar148[_cena] || (_ar148[_cena] = { ini: null });
    if (_t <= a + 1e-6 && z.ini === null) z.ini = FAMILIA(po.e || '');
    if (_t >= b) { if (FAMILIA(po.e || '') !== 'triste') res.caixas.push(`ARREPENDE: o rosto de ${k} não muda para o arrependimento ('${po.e}')`);
      if ((po.look || 0) < AR_LOOK) res.caixas.push(`ARREPENDE: ${k} não olha para a vinha (look ${(po.look || 0).toFixed(3)} < ${AR_LOOK})`);
      if (z.ini === 'triste') res.caixas.push(`ARREPENDE: ${k} já começa triste (a mudança tem de acontecer no plano)`); } }
  // (CZ · regra 90) braços cruzados só nos dois que desconfiam, sem sorriso e de olhos abertos
  for (const k of _cruzados) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || '';
    if (!CZ_KS.includes(k)) res.caixas.push(`BRAÇOS CRUZADOS em ${k} (só nos que desconfiam: regra 90)`);
    if (FAMILIA(e) === 'alegre' || E_PROIBE139.test(e) || FECHA.includes(e)) res.caixas.push(`BRAÇOS CRUZADOS com sorriso ou olhos fechados em ${k} ('${e}': regra 90)`); }
  // (P6 · "nenhum 'mau' marcado por pele mais escura")
  { const med = P6_OUT.map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / P6_OUT.length;
    for (const k of P6_KS) { const d = lumHex(ELENCO[k].pele) - med; if (Math.abs(d) > PELE_FAIXA) res.caixas.push(`PELE de ${k} fora da faixa (${d.toFixed(2)}: > ${PELE_FAIXA})`); } }
  // (GR · pedido "nenhum grupo marcado pela pele")
  { const mg = {}; for (const g in GR_G) mg[g] = GR_G[g].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / GR_G[g].length;
    res.peleGrupos = Object.fromEntries(Object.entries(mg).map(([g, v]) => [g, +v.toFixed(2)]));
    const d = mg.humildes - mg.sacerdotes; if (d < -GR_X) res.caixas.push(`PELE: os humildes ${(-d).toFixed(2)} mais escuros que os sacerdotes (> ${GR_X}: grupo marcado)`);
    const gs = Object.keys(mg), hi = gs.reduce((a, b) => mg[a] > mg[b] ? a : b), lo = gs.reduce((a, b) => mg[a] < mg[b] ? a : b);
    if (mg[hi] - mg[lo] > GR_X) res.caixas.push(`PELE: o grupo ${lo} ${(mg[hi] - mg[lo]).toFixed(2)} mais escuro que o grupo ${hi} (> ${GR_X}: grupo marcado)`);
    const todos = GR_ELENCO.map(k => lumHex(ELENCO[k].pele)).sort((a, b) => a - b), med = (todos[4] + todos[5]) / 2;
    if (!GR_G.sacerdotes.some(k => lumHex(ELENCO[k].pele) < med)) res.caixas.push(`PELE: nenhum sacerdote abaixo da mediana do elenco (${med.toFixed(2)}): a variedade só de um lado`);
    if (!GR_G.humildes.some(k => lumHex(ELENCO[k].pele) > med)) res.caixas.push(`PELE: nenhum humilde acima da mediana do elenco (${med.toFixed(2)}): a variedade só de um lado`); }
  // (LZ · "Deus ou o Reino só como luz", "os humildes ANDAM e ENTRAM na luz") a POÇA no chão
  if (_luzReino) { const luz = Object.values(POOLS).flat().filter(g => g.visible && g.material.opacity > 0.01);
    for (const g of luz) { const d = g.userData.dono || g.userData.luzDe || g.userData.ondaDe; if (d && !g.userData.reino) res.caixas.push(`LUZ DO REINO no corpo de ${d} (só a coluna e a poça: nada contornando ninguém)`); }
    // (regras 28/103) a COLUNA: contínua do chão (a poça) até FORA do quadro, em cima
    { const col = luz.filter(g => g.userData.reino); if (!col.length) res.caixas.push('LUZ DO REINO sem a coluna');
      else if (col.length < COL17.faixas.length * COL17.n) res.caixas.push(`COLUNA do Reino incompleta (${col.length} de ${COL17.faixas.length * COL17.n} peças: o pool de luz acabou)`);
      else { let base = 1e9, topo = -1e9; for (const g of col) { g.updateMatrixWorld(true); base = Math.min(base, g.localToWorld(V3(0, -0.5, 0)).y); const T = g.localToWorld(V3(0, 0.5, 0)); topo = Math.max(topo, proj(T.x, T.y, T.z)[1]); }
        res.colunaReino = [+base.toFixed(3), +topo.toFixed(3)];
        if (base > LZ_BASE) res.caixas.push(`COLUNA do Reino não encosta no chão (base a ${base.toFixed(3)} m > ${LZ_BASE}: regra 103)`);
        if (topo <= 1) res.caixas.push(`COLUNA do Reino nasce DENTRO do quadro (topo em ${topo.toFixed(3)} ≤ 1: regras 28/103)`); } }
    if (!POCA_H.visible || POCA_H.material.opacity < 0.05) res.caixas.push('LUZ DO REINO: a poça não está no chão');
    else { const es = {}; for (const [k] of vis) es[k] = +pocaE(cards[k].m.position).toFixed(3); res.pocaE = es;
      for (const [k] of vis) if (!_luzReino.ks.includes(k) && es[k] <= 1) res.caixas.push(`LUZ DO REINO em ${k} (só nos humildes que entram)`);
      if (_luzReino.antes) for (const k of _luzReino.ks) if (visK(k) && pocaE(cards[k].m.position) <= 1) res.caixas.push(`LUZ DO REINO: ${k} já começa DENTRO da luz (${pocaE(cards[k].m.position).toFixed(3)} ≤ 1: precisa entrar andando)`);
      if (_luzReino.dentro) for (const k of _luzReino.ks) { if (!visK(k)) continue; const e = pocaE(cards[k].m.position);
        if (e > LZ_DENTRO) { res.caixas.push(`LUZ DO REINO: ${k} fora da parte cheia da luz no fim (${e.toFixed(3)} > ${LZ_DENTRO})`); continue; }
        if (!_semBrilho) { const v = pocaNaFrente(k); (res.pocaK = res.pocaK || {})[k] = v;
          if (v == null) res.caixas.push(`LUZ DO REINO: o chão à frente de ${k} fora do quadro (não se mede)`);
          else if (v < POCA_CONTRASTE) res.caixas.push(`LUZ DO REINO fraca à frente de ${k}: só +${v.toFixed(1)} (< ${POCA_CONTRASTE})`); } } } }
}
