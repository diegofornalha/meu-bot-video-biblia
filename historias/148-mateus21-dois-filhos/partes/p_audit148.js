// ═════════ [148] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) ═════════
//   VA o 1º filho VAI: com a câmera fixa anda ≥ 1/3 da largura NA TELA e termina DENTRO do corredor da vinha (VX + 0,5 ≤ x ≤ VX + 1,4, z ≤ 3,9) · NV o 2º filho NÃO VAI:
//   anda ≥ 1/3 da largura PARA LONGE da vinha (o x da tela diminui), a VINHA aparece no quadro (≥ 6 pés com a copa projetada dentro) e VAZIA (nenhum cartão com
//   x ≥ VX − 0,5) · AR o ARREPENDIMENTO na tela: no fim do plano o rosto é da família triste (nunca raiva, nunca neutro) e o olhar vira para a vinha (look ≥ 0,3); antes
//   da palavra ele NÃO estava triste (a mudança acontece no plano) · CZ braços cruzados (regra 90) SÓ nos dois que desconfiam, nunca com sorriso nem olhos fechados ·
//   P6 a pele dos dois de braços cruzados e do 2º filho a ≤ 30 de luminância da média dos outros (nenhum "mau" marcado pela pele) · LZ a luz do Reino só ATRÁS dos
//   humildes: nenhuma peça de luz dos dois de braços cruzados, e no fim cada humilde tem a sua
const VA_MIN = 1 / 3, VA_X = [0.5, 1.4], VA_Z = 3.9, NV_VINHA = -0.5, AR_LOOK = 0.3, NV_PES = 6, CZ_KS = ['sac', 'sabio'];
const _va148 = {}, _nv148 = {}, _ar148 = {};
// luminância PERCEBIDA (sRGB, a mesma conta do motor na linha do bloco de cor), não a linear do three
const lumS148 = h => { const x = new THREE.Color(h).getHex(); return 0.299 * (x >> 16 & 255) + 0.587 * (x >> 8 & 255) + 0.114 * (x & 255); };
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
  { const med = P6_OUT.map(k => lumS148(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / P6_OUT.length;
    for (const k of P6_KS) { const d = lumS148(ELENCO[k].pele) - med; if (Math.abs(d) > PELE_FAIXA) res.caixas.push(`PELE de ${k} fora da faixa (${d.toFixed(2)}: > ${PELE_FAIXA})`); } }
  // (LZ · "Deus ou o Reino só como luz") a luz do Reino só ATRÁS dos humildes; no fim do 17 (_luzMente) cada um tem a sua
  if (_luzReino) { const luz = Object.values(POOLS).flat().filter(g => g.visible && g.material.opacity > 0.01);
    for (const g of luz) { const d = g.userData.dono || g.userData.luzDe; if (d && !_luzReino.ks.includes(d)) res.caixas.push(`LUZ DO REINO em ${d} (só nos humildes que entram)`); }
    if (_luzMente) for (const k of _luzReino.ks) if (visK(k) && !luz.some(g => g.userData.luzDe === k)) res.caixas.push(`LUZ DO REINO sem a luz de ${k}`); }
}
