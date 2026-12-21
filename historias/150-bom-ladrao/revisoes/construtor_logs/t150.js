// ═════════ [150] os casos das regras próprias (auditoria150), cada uma com o caso que PRECISA falhar e o caso no LIMITE EXATO (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra150(T, t, em) {
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // PL a pele do que zomba bem mais escura (× 0,45 linear) e no LIMITE (a 30,05 abaixo da média do bom e de Jesus: o hex de 8 bits mais perto dá −30,29)
  if ((T === 'peleMau' || T === 'peleMauLimite') && em('02')) { const c0 = window._peleM || (window._peleM = ELENCO.mau.pele), base = new THREE.Color(c0), med = (lumHex(ELENCO.bom.pele) + lumHex(ELENCO.jesus.pele)) / 2;
    const poe = s => { ELENCO.mau.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.mau.pele) - med; };
    if (T === 'peleMau') poe(0.45); else { const [lo] = bis(poe, -30.05, 0.2, 1); poe(lo); } }
  // VC "vira a cara": não vira (o olhar fica onde estava); no LIMITE (look 0,299 < 0,3); já começa virado (0,6) e no LIMITE (0,001 > 0); o rosto do fim triste (não indignado)
  if (em('06') && _vira150 && _pose.bom) { const P = _pose.bom, M = _vira150;
    if (T === 'viraNao' && t >= M.b) P.look = -0.1;
    if (T === 'viraLimite' && t >= M.b) P.look = 0.299;
    if (T === 'viraJa' && t <= M.a) P.look = 0.6;
    if (T === 'viraJaLimite' && t <= M.a) P.look = 0.001;
    if (T === 'viraRosto' && t >= M.b) P.e = 'sad'; }
  // OL "olha pra jesus": não olha; no LIMITE (0,299); já começa olhando, no LIMITE (0,001)
  if (em('10') && _olha150 && _pose.bom) { const P = _pose.bom, M = _olha150;
    if (T === 'olhaNao' && t >= M.b) P.look = -0.1;
    if (T === 'olhaLimite' && t >= M.b) P.look = 0.299;
    if (T === 'olhaJaLimite' && t <= M.a) P.look = 0.001; }
  // TU o "você" do outro no 05: a palma recolhida para dentro do ombro (u 220); no LIMITE (o punho a 29,99 além do ombro, bissecção no próprio bracoPos); sem a concha;
  //   e Jesus posto do OUTRO lado (a palma vai para o lado oposto)
  if (em('05') && _tu150 && _pose.mau) { const P = _pose.mau;
    if (T === 'tuDentro') Object.assign(P.arms, ikBaixo(-1, 220, 560));
    if (T === 'tuLimite') { const fora = u => -(bracoPos({ ...P.arms, ...ikBaixo(-1, u, 560) }, -1).mao[0] - OMBRO[-1]);   // (fora = (u − ombro)·sd, sd = −1: cresce quando u diminui)
      let lo = 100, hi = 214; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (fora(md) >= OI_FORA - 0.01) lo = md; else hi = md; } Object.assign(P.arms, ikBaixo(-1, hi, 560)); }
    if (T === 'tuSemConcha') P.concha = false;
    if (T === 'tuLado') poe('jesus', MAU[0] + 1.2, MAU[1]); }
  // PZ o paraíso: uma peça REDONDA acesa no céu (o disco/sol); a luz no corpo do bom; a coluna com uma peça a menos (o limite: a contagem é inteira); a coluna que não
  //   encosta no chão (+0,6 m) e no LIMITE (base a 0,1001); a que nasce DENTRO do quadro (topo 0,85) e no LIMITE (0,999); o bom fora da parte cheia (e 0,8) e no LIMITE
  //   (0,6001); a poça fraca (× 0,2) e no LIMITE (a menor das duas medidas logo abaixo de 40); sem a poça
  if (em('14') && _paraiso) {
    if (T === 'paraisoDisco') glowT('q', PX, 3.2, -1.2, 0.9, 0.5);
    if (T === 'paraisoCorpo') luzAtras('bom', 0.47);
    const col = POOLS.p.filter(g => g.visible && g.userData.paraiso), mexe = dy => col.forEach(g => { g.position.y += dy; g.updateMatrixWorld(true); });
    const base = () => Math.min(...col.map(g => g.localToWorld(V3(0, -0.5, 0)).y)), topo = () => Math.max(...col.map(g => { const P = g.localToWorld(V3(0, 0.5, 0)); return proj(P.x, P.y, P.z)[1]; }));
    if (col.length && T === 'paraisoFalta') col[col.length - 1].visible = false;
    if (col.length && T === 'paraisoAlta') mexe(0.6);
    if (col.length && T === 'paraisoAltaLimite') mexe(0.1001 - base());
    if (col.length && (T === 'paraisoDentro' || T === 'paraisoDentroLimite')) { const alvo = T === 'paraisoDentro' ? 0.85 : 0.999; let lo = -8, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; mexe(md); const v = topo(); mexe(-md); if (v < alvo) lo = md; else hi = md; } mexe(hi); if (topo() > alvo) mexe(lo - hi); }
    const naE = e => { const rx = 0.75 * POCA_H.scale.x, rz = 0.75 * POCA_H.scale.y, a = Math.PI - 0.15; poe('bom', POCA_H.position.x + rx * e * Math.cos(a), POCA_H.position.z + rz * e * Math.sin(a)); };
    if (T === 'paraisoFora') naE(0.8);
    if (T === 'paraisoForaLimite') naE(0.6001);
    const o0 = POCA_H.material.opacity;
    if (T === 'paraisoFraca') POCA_H.material.opacity = o0 * 0.2;
    if (T === 'paraisoFracaLimite') { const mn = () => Math.min(...['bom', 'jesus'].map(k => pocaNaFrente(k) ?? 999)); let lo = 0, hi = 1;
      for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; POCA_H.material.opacity = o0 * md; if (mn() < POCA_CONTRASTE) lo = md; else hi = md; } POCA_H.material.opacity = o0 * lo; }
    if (T === 'paraisoSemPoca') POCA_H.visible = false; }
  // AC "acolhido": já começa alegre (sem a culpa); o rosto do fim triste; no LIMITE: o rosto se abre UM quadro depois do fim da ação; sem a luz atrás dele
  if (em('17') && _acolhe150 && _pose.bom) { const P = _pose.bom, M = _acolhe150;
    if (T === 'acolheSemCulpa' && t <= M.a) P.e = 'alegre';
    if (T === 'acolheFecha' && t >= M.b) P.e = 'sad';
    if (T === 'acolheTarde' && t >= M.b - 1 / 30 && t < M.b + 1 / 30) P.e = 'sad';
    if (T === 'acolheSemLuz' && t >= M.b) Object.values(POOLS).flat().forEach(g => { if (g.userData.dono === 'bom' || g.userData.luzDe === 'bom') g.visible = false; }); }
  // MD "muda tudo": a luz do fim baixada a 15% (cresce pouco); no LIMITE (a força achada por bissecção na própria medida até a subida ficar em 7,90–7,95: logo abaixo de 8, e a mensagem com 1 casa não arredonda para 8,0)
  if (em('20') && _muda150 && t >= _muda150.b) { const z = _md150[_cena]; if (z && z.ini != null && !z.fim) { const ms = Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === 'bom' || g.userData.luzDe === 'bom')), o0 = ms.map(m => m.material.opacity), poeF = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    if (T === 'mudaPouco') poeF(0.15);
    if (T === 'mudaLimite') { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const md = (lo + hi) / 2; poeF(md); const v = luzContraste128(['bom']).bom; if (v != null && v - z.ini < MD_DEGRAU - 0.05) lo = md; else hi = md; } poeF(lo); } } }
  // SF sofrimento: o bom chorando no 02; no LIMITE: o mais brando da lista ('abatido', o vizinho do 'sad' que o vídeo usa)
  if (T === 'sofre' && em('02') && _pose.bom) _pose.bom.e = 'chora';
  if (T === 'sofreLimite' && em('02') && _pose.bom) _pose.bom.e = 'abatido';
}
