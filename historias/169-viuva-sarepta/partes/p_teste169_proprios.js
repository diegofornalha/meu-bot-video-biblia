  // ——— [169] os casos próprios (S1–S9): cada regra com o caso que FALHA e o caso NO LIMITE (passa do limite por POUCO, achado por bisseção com o mesmo cálculo da AUDIT) ———
  const dePx = (px, py, z) => V3(px / W * 2 - 1, 1 - py / H * 2, z).unproject(cam);   // (o ponto do mundo no pixel (px, py) da tela, na profundidade z do NDC)
  const camLado169 = () => { const R = camR(), P0 = cam.position.clone(); return m => { cam.position.copy(P0).addScaledVector(R, m); cam.updateMatrixWorld(); return m; }; };
  // S1 · o pote nas mãos (12, depois de erguido): levado 12% da largura para o lado; e NO LIMITE (3,1% do meio das mãos; limite 3%)
  const medSolto = () => { const k = _segObj.k, a = mTela(k, -1), b = mTela(k, 1), p = SPx(_segObj.C); return Math.hypot((a[0] + b[0]) / 2 - p[0], (a[1] + b[1]) / 2 - p[1]) / W; };
  const levaPote = dx => { const q = SPx(_segObj.C0 || (_segObj.C0 = _segObj.C.clone())), Q = dePx(q[0] + dx * W, q[1], _segObj.C0.clone().project(cam).z); POTE.position.add(Q.clone().sub(_segObj.C)); POTE.updateMatrixWorld(true); _segObj.C = Q; return dx; };
  if (T === 'objSolto' && em('12') && _segObj && t > 31.7) levaPote(0.12);
  if (T === 'objSoltoLimite' && em('12') && _segObj && t > 31.7) bis(levaPote, medSolto, MAO_OBJ + 0.001, 0, 0.2);
  // S2 · os objetos do banco (19): a câmera de lado até o pote sair pela borda; e NO LIMITE (4,9% da borda; limite 5%)
  const margemTodos = () => { const ms = OBJS169().map(([, G]) => margemObj(G)).filter(m => m !== null); return ms.length ? Math.min(...ms) : -1; };
  if (T === 'objBorda' && em('19')) camLado169()(0.6);
  if (T === 'objBordaLimite' && em('19')) bis(camLado169(), margemTodos, OBJ_BORDA - 0.001, 0, 0.6);
  // S3 · o pote pousado no banco (19) erguido 5 cm; e NO LIMITE (2,1 cm; limite 2 cm)
  if (T === 'objAr' && em('19')) { POTE.position.y += 0.05; POTE.updateMatrixWorld(true); }
  if (T === 'objArLimite' && em('19')) { POTE.position.y += 0.021; POTE.updateMatrixWorld(true); }
  // S4 · o pote CHEIO antes do milagre (19) e VAZIO depois dos dias (23); e NO LIMITE (0,21 > 0,2; 0,89 < 0,9)
  if (T === 'poteCheio' && em('19')) poteNivel(1.0);
  if (T === 'poteCheioLimite' && em('19')) poteNivel(POTE_POUCO + 0.01);
  if (T === 'poteVazio' && em('23')) poteNivel(0.12);
  if (T === 'poteVazioLimite' && em('23')) poteNivel(POTE_CHEIO - 0.01);
  // S5 · o azeite (24, o fio descendo): deitado na tela; NO LIMITE (69% vertical; limite 70%); o bico junto do rosto; NO LIMITE (1 cm dentro); o fio que não chega; NO LIMITE (2,1 cm)
  const fioPx = v => { const a = SPx(_fio.bico), L = 0.08 * H; _fio.fim = dePx(a[0] + L * Math.sqrt(1 - v * v), a[1] + L * v, _fio.bico.clone().project(cam).z); };
  if (T === 'azeiteDeitado' && em('24') && _fio) fioPx(0.2);
  if (T === 'azeiteDeitadoLimite' && em('24') && _fio) fioPx(FIO_VERT - 0.01);
  const bicoA = dd => { const F = rostoCartao(_fio.k), d = frente(F, 0.3).sub(F).normalize(); _fio.bico = F.clone().addScaledVector(d, dd); };
  if (T === 'bicoRosto' && em('24') && _fio) bicoA(0.2);
  if (T === 'bicoRostoLimite' && em('24') && _fio) bicoA(BICO_ROSTO * cards[_fio.k].m.scale.x - 0.01);
  if (T === 'azeiteNaoChega' && em('24') && _fio && _fio.chega) _fio.fim = _fio.alvo.clone().add(V3(0, 0.06, 0));
  if (T === 'azeiteNaoChegaLimite' && em('24') && _fio && _fio.chega) _fio.fim = _fio.alvo.clone().add(V3(0, FIO_CHEGA + 0.001, 0));
  // S6 · o céu do 22 (a troca de dia): cinza; e NO LIMITE (o céu desbotado até max−min ficar 24,9 numa altura; limite 25)
  const ceu0 = () => (skyMat.userData.c0 = skyMat.userData.c0 && skyMat.userData.t0 === t ? skyMat.userData.c0 : (skyMat.userData.t0 = t, [skyMat.uniforms.top.value.clone(), skyMat.uniforms.hor.value.clone()]));
  const desbota = f => { const [a, b] = ceu0(); for (const [u, c] of [[skyMat.uniforms.top, a], [skyMat.uniforms.hor, b]]) { const l = 0.299 * c.r + 0.587 * c.g + 0.114 * c.b; u.value.setRGB(l + (c.r - l) * f, l + (c.g - l) * f, l + (c.b - l) * f); } return f; };
  const mmCeu = () => Math.min(...[0, 0.25, 0.5, 0.75, 1].map(fr => { const c = ceuEm(fr), r = c.r * 255, g = c.g * 255, b = c.b * 255, l = 0.299 * r + 0.587 * g + 0.114 * b; return l < 230 ? Math.max(r, g, b) - Math.min(r, g, b) : 999; }));
  if (T === 'ceuCinza' && em('22')) desbota(0.05);
  if (T === 'ceuCinzaLimite' && em('22')) bis(desbota, mmCeu, CEU_MM - 0.1, 1, 0);
  // S7 · o TELEPORTE no corte 16 → 17: a câmera do fim do 16 no começo do 17 e Elias posto 0,9 m de lado; e NO LIMITE (10,05% de lugar; limite 10%)
  const camFim16 = () => { const al = [SAR - 0.72, 0.95, -3.7]; camAt(pos(al, 6, 7.45, 0.4), al, F_ABERTO, true); };   // (spec = true: no 1º quadro do plano nuvensDoPlano() repõe a câmera de _camSpec; sem isso a câmera do teste some no quadro do corte)
  const tpMed = () => { cards.elias.m.rotation.set(0, yawDe(cards.elias.m), 0); cards.elias.m.updateMatrixWorld(); const P = _tp169, B = tpFoto169(), a = P && P.ks.elias, b = B.ks.elias; return a && b ? Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2) : 0; };
  if (T === 'teleporte' && em('17') && t < 46.0) { camFim16(); mv('elias', E2[0] + 0.9, E2[1]); }
  if (T === 'teleporteLimite' && em('17') && t < 46.0 && _tp169 && _tp169.cena !== _cena) { camFim16(); bis(dx => (mv('elias', E2[0] + dx, E2[1]), dx), tpMed, TP_POS + 0.0005, 0, 0.9); }
  // S8 · a viúva com o passo e PARADA no 08; e NO LIMITE (0,39 m/s; limite 0,4)
  if ((T === 'andaNoLugar' || T === 'andaNoLugarLimite') && em('08') && t > 20.4) { const v = T === 'andaNoLugar' ? 0 : ANDA_MIN - 0.01; mv('viuva', VP[0] + v * (t - 20.4), VP[1]); }
  // S9 · os três do 25 com a MESMA pele; e NO LIMITE (a pele do menino só 11,9 mais clara que a da mãe; limite 12)
  if (T === 'peleIgual' && em('25')) _peles = { elias: ELENCO.viuva.pele, filho: ELENCO.viuva.pele };
  if (T === 'peleIgualLimite' && em('25')) { const l2 = lumaHex(ELENCO.viuva.pele); _peles = { filho: new THREE.Color(ELENCO.viuva.pele).multiplyScalar((l2 + (PELE_DIF - 0.1)) / l2) }; }
  // (regra 78 NO LIMITE) a câmera do fim do 01 deslocada de lado no começo do 02 até o deslocamento ficar logo abaixo de 15% (o ramo 10–15% da regra 78 ainda acusa)
  if (T === 'jumpCut78Limite' && em('02') && t < 3.2) { const al = [H_R[0] + JC78_LIM, 1.3, H_R[1]]; camAt(pos(al, -3, 3.15, 0.1), al, 34, true); }
  // (regra 68 dos objetos parados) o objeto do banco que ficaria CORTADO pela borda fica à vista mesmo assim: a S2 acusa (o caso propCortado está no p_render169.js: bancoProps)
