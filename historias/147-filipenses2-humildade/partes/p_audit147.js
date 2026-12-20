// ═════════ [147] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) — nada da AUDIT herdada foi tirado nem afrouxado
//   (a A1 de 108 "ninguém ajoelha" só ganhou a exceção dos planos AJ_CENAS = 20/21, e ali a J1 abaixo é MAIS dura que a regra geral) ═════════
//   J1 "todo joelho" (regras 1/53/57/64): quem está de joelhos (aj > 0,4) só com a câmera ALTA — a elevação atan((y − alvo.y)/dist) ≥ 35° E a altura y − alvo.y ≥ 1,2 m,
//       o alvo = o tronco do ajoelhado (a base do cartão + 0,7 m × escala); fora de AJ_CENAS a A1 herdada já acusa;
//   J2 Deus SÓ COMO LUZ (regras 20/28): toda peça de luz presa a alguém (userData.luzDe) é ALONGADA (altura ≥ 1,6 × largura: nunca disco) e tem o CENTRO FORA do quadro
//       (|x| > 1 na tela: a luz entra pela borda, nunca é um sol ou um halo no quadro);
//   J3 "obediente até a morte" sem morte encenada: nos planos 16/17, Jesus só com rosto SERENO ('serenoN'/'alegre': nada de dor, choro, medo, susto), em pé (aj = 0) e
//       sem desabar (|lean| ≤ 2°);
//   J4 "vira servo / se humilha": nos planos 14/15 quem DÁ (o dono do objeto antes da palavra) é JESUS (o servo é ele, não quem recebe);
//   J5 "morte": no plano 16, depois de MORTE_T (38,3 s) a luz de Jesus só DIMINUI (nunca volta a crescer: tolerância 0,002 por quadro) e no fim (t ≥ 39,95) ela já
//       se apagou (força < 0,05).
const J1_ANG = 35, J1_DY = 1.2, J2_RAZ = 1.6, J3_LEAN = 2, J3_E = ['serenoN', 'alegre'], J5_T = 38.3, J5_FIM = 39.95, J5_MIN = 0.05, J5_TOL = 0.002;
let _j5 = null;
const forcaLuz147 = k => Math.max(0, ...POOLS.p.filter(m => m.visible && m.userData.luzDe === k).map(m => m.material.opacity / 0.75));   // luzLado: a 1ª peça tem opacidade 0,75 × força
function auditoria147(res, vis) {
  const vk = vis.map(([k]) => k);
  // (J1) a câmera alta de quem está de joelhos
  for (const k of vk) { const po = _pose[k] || {}; if ((po.aj || 0) <= 0.4) continue; const m = cards[k].m, A = V3(m.position.x, m.position.y + 0.7 * m.scale.y, m.position.z);
    const dy = cam.position.y - A.y, dh = Math.hypot(cam.position.x - A.x, cam.position.z - A.z), ang = Math.atan2(dy, dh) * 180 / Math.PI;
    if (ang < J1_ANG) res.caixas.push(`JOELHO de ${k} com a câmera a ${ang.toFixed(2)}° (< ${J1_ANG}°: de frente o ajoelhado lê baixinho em pé, regras 1/57)`);
    if (dy < J1_DY) res.caixas.push(`JOELHO de ${k} com a câmera só ${dy.toFixed(2)} m acima do tronco (< ${J1_DY} m: regra 1)`); }
  // (J2) a luz: alongada e com o centro fora do quadro
  for (const m of POOLS.p) { if (!m.visible || !m.userData.luzDe || m.material.opacity < 0.03) continue; const q = proj(m.position.x, m.position.y, m.position.z), raz = m.userData.raz0 ?? m.scale.y / m.scale.x;   // a proporção da peça INTEIRA (o corte no piso do glowSemChao não a torna redonda: só tira o que fica abaixo do chão)
    if (raz < J2_RAZ) res.caixas.push(`LUZ de ${m.userData.luzDe} REDONDA (altura/largura ${raz.toFixed(2)} < ${J2_RAZ}: lê disco ou sol)`);
    if (q[2] < 1 && Math.abs(q[0]) <= 1) res.caixas.push(`LUZ de ${m.userData.luzDe} com o centro DENTRO do quadro (x ${q[0].toFixed(3)}: lê sol ou halo, precisa entrar pela borda)`); }
  // (J3) a morte só como sugestão serena
  if (['16', '17'].some(c => _cena.startsWith(c)) && cards.jesus.m.visible) { const po = _pose.jesus || {};
    if (!J3_E.includes(po.e)) res.caixas.push(`MORTE ENCENADA: Jesus com o rosto '${po.e}' no plano ${_cena} (só ${J3_E.join('/')})`);
    if ((po.aj || 0) > 0) res.caixas.push(`MORTE ENCENADA: Jesus de joelhos (${(po.aj || 0).toFixed(2)}) no plano ${_cena}`);
    if (Math.abs(po.lean || 0) > J3_LEAN) res.caixas.push(`MORTE ENCENADA: Jesus inclinado ${Math.abs(po.lean || 0).toFixed(2)}° (> ${J3_LEAN}°: lê desabar) no plano ${_cena}`); }
  // (J4) o servo é Jesus
  if (['14', '15'].some(c => _cena.startsWith(c)) && _dar && _t < _dar.palavra - 1e-6 && _dar.dono !== 'jesus') res.caixas.push(`SERVO: quem dá no plano ${_cena} é ${_dar.dono}, não Jesus`);
  // (J5) a luz só diminui depois de "morte" e se apaga no fim do 16
  //   (a AUDIT pode rodar duas vezes no MESMO quadro: o erro do quadro fica guardado e é repetido, como na W12b de 143)
  //   (só na passada COM o brilho: na passada _semBrilho a luz está apagada)
  if (_cena.startsWith('16') && _t >= J5_T && !_semBrilho) { const f = forcaLuz147('jesus');
    if (_j5 && Math.abs(_t - _j5.t) <= 0.001) { if (_j5.err) res.caixas.push(_j5.err); }
    else { const err = _j5 && _j5.cena === _cena && _t - _j5.t > 0.001 && _t - _j5.t < 0.05 && f > _j5.f + J5_TOL ? `LUZ VOLTA a crescer depois de "morte" (${_j5.f.toFixed(4)} → ${f.toFixed(4)})` : null;
      if (err) res.caixas.push(err); _j5 = { cena: _cena, t: _t, f, err }; }
    if (_t >= J5_FIM && f >= J5_MIN) res.caixas.push(`LUZ ainda acesa no fim do 16 (força ${f.toFixed(3)} ≥ ${J5_MIN})`); }
}
