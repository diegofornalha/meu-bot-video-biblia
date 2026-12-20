// ═════════ [147] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE EXATO: regra 140) — nada da AUDIT herdada foi tirado nem afrouxado
//   (a A1 de 108 "ninguém ajoelha" ficou SEM exceção e MAIS dura: acusa a partir de aj ≥ 0,01; os de joelhos estão nos INSERTS desenhados, conferidos pela J4/J6) ═════════
//   J1 "todo joelho" (regras 1/53/57/64): quem está de joelhos (aj > 0,4) só com a câmera ALTA — a elevação atan((y − alvo.y)/dist) ≥ 35° E a altura y − alvo.y ≥ 1,2 m,
//       o alvo = o tronco do ajoelhado (a base do cartão + 0,7 m × escala) — vale para qualquer cartão (que a A1 já acusa: nenhum cartão ajoelha na 147);
//   J2 Deus SÓ COMO LUZ (regras 20/28): toda peça de luz presa a alguém (userData.luzDe) é ALONGADA (altura ≥ 1,6 × largura: nunca disco) e tem o CENTRO FORA do quadro
//       (|x| > 1 na tela: a luz entra pela borda, nunca é um sol ou um halo no quadro);
//   J3 "obediente até a morte" sem morte encenada: nos planos 16/17, Jesus só com rosto SERENO ('serenoN'/'alegre': nada de dor, choro, medo, susto), em pé (aj = 0) e
//       sem desabar (|lean| ≤ 2°);
//   J4 "vira servo" = o LAVA-PÉS (o insert 14b, regra 127), [r2] do 1º quadro do insert (LAVA_I.a) até o fim do plano: quem está de JOELHOS é JESUS; ele está ajoelhado ERETO (o quadril
//       ≥ J6_COXA px acima do chão e a ≤ 120 px do joelho na horizontal: a coxa em pé) com as SOLAS desenhadas; as DUAS mãos estão NO PÉ (a < J4_D = 40 px da caixa do pé
//       da frente); o ROSTO está voltado para os pés (a cabeça à esquerda do quadril e inclinada para baixo: a < J4_A = −0,3); os pés estão NA ÁGUA (o calcanhar abaixo da
//       linha da água) e, de 33,8 s, a água brilha sobre eles (> J4_AGUA = 0,9); "se humilha": no 15 quem DÁ o pão (o dono antes da palavra) é JESUS;
//   J6 "todo joelho dobrar" (o insert 20b, regras 53/196): cada uma ERETA (a coxa em pé, como na J4) com as solas desenhadas; de 48,95 s a cabeça INCLINADA
//       (a < J6_A = −0,25); [r2 · regras 2/69] o AJOELHAR acontece NO plano: antes de "dobrar" (t < J6_DOBRA = 48,68) o joelho ainda está ALTO (> J6_ALTO = 120 px do
//       chão: nada de já estar de joelhos no corte) e no último quadro (t ≥ J6_FIM = 49,16) o joelho está NO CHÃO (< J6_CHAO = 8 px);
//   J7 [r2] "Deus o exaltou" (o 19, regra 29): Jesus se ELEVA dentro do plano — antes de "exalta" (t < J7_T0 = 44,86) os pés estão no chão (elevação < J7_CHAO = 2% da
//       altura do quadro) e de J7_T1 = 46,1 s em diante estão ALTO (> J7_MIN = 15% da altura do quadro); a elevação = a altura dos pés acima do chão ÷ a altura que o
//       quadro cobre na distância dele (2·d·tan(fov/2), d ao longo do eixo da câmera);
//   J9 [r4 · regras 42/170] a LUZ DE DEUS do 19 (a luz da borda, luzLado) LÊ como luz: com a luz plena (t ≥ J9_T = 46,0), no MIOLO da luz que entra (a 10% da borda por
//       onde ela entra, na altura do centro da peça; o céu atrás), o pixel com a luz passa o MESMO pixel sem a luz (a passada _semBrilho da AUDIT) por ≥ J9_MIN = +40
//       (a mesma medida do r3 na coluna: o contraste no miolo da luz sobre o céu);
//   J10 [r4] a luz de Deus é SÓ o pool 'p': nos planos da luz de Jesus (13, 16, 19, 22) nenhuma peça do pool 'q' (a luz PRÁTICA, de lamparina) à vista (opacidade ≥ 0,03);
//   J8 [r2] a BORDA dos INSERTS: cada peça que conta a ação (a cabeça, as mãos, as solas, o joelho, a bacia) fica a MAIS de 5% da borda do quadro (na largura e na altura);
//   J5 "morte": no plano 16, depois de MORTE_T (38,3 s) a luz de Jesus só DIMINUI (nunca volta a crescer: tolerância 0,002 por quadro) e no fim (t ≥ 39,95) ela já
//       se apagou (força < 0,05).
const J9_T = 46.0, J9_MIN = 40, J10_O = 0.03, J10_PLANOS = ['13', '16', '19', '22'];
// a luminância média (8 × 8 px) num ponto do quadro já desenhado (NDC)
const lumNDC147 = (xn, yn, n = 8) => { const gl = R.getContext(), bb = new Uint8Array(4 * n * n); gl.readPixels(Math.round((xn + 1) / 2 * W) - n / 2, Math.round((yn + 1) / 2 * H) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb);
  let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
// o ponto da J9: o MIOLO da luz que entra — a 10% da borda, na altura do centro da 1ª peça (a mais forte) da luz de Jesus
const pontoJ9 = () => { const m = POOLS.p.find(g => g.userData.luzDe === 'jesus'), y = m ? proj(m.position.x, m.position.y, m.position.z)[1] : 0; return [LUZ19_LADO * 0.8, Math.max(-0.9, Math.min(0.9, y))]; };
let _j9 = null;
const J6_DOBRA = 48.68, J6_ALTO = 120, J6_FIM = 49.16, J6_CHAO = 8, J7_T0 = 44.86, J7_T1 = 46.1, J7_CHAO = 0.02, J7_MIN = 0.15, J8_B = 0.05;
// a elevação de Jesus no 19 (fração da altura do quadro)
const sobe147 = () => { const P = cards.jesus.m.position, fw = V3(0, 0, -1).applyQuaternion(cam.quaternion), d = P.clone().sub(cam.position).dot(fw); return P.y / (2 * d * Math.tan(cam.fov * Math.PI / 360)); };
// as peças do insert (caixas em px do QUADRO 1080 × 1920): [nome, x0, y0, x1, y1]
const pecasIns147 = I => { const c = (n, p, r) => [n, p[0] - r, p[1] - r, p[0] + r, p[1] + r];
  if (I.tipo === 'lava') { const J = I.J, B = I.bacia; return [c('a cabeça de Jesus', J.H, 165), ...I.maos.map((m, i) => c(i ? 'a mão da frente' : 'a mão de trás', m, 32)), c('as solas de Jesus', J.solas, 45), ['a bacia', B.cx - B.rx, B.R - B.ry, B.cx + B.rx, B.fundo]]; }
  const [k, ox, oy] = I.M, T = q => [q[0] * k + ox, q[1] * k + oy, q[2] * k + ox, q[3] * k + oy], out = [];
  I.js.forEach((J, i) => { const nm = i ? 'de Lídia' : 'da vizinha'; for (const q of [c(`a cabeça ${nm}`, J.H, 165), c(`as solas ${nm}`, J.solas, 45), c(`o joelho ${nm}`, [J.K - 10, I.GY - 64 - J.joelhoAlt], 70), ...J.maos.map(m => c(`a mão ${nm}`, m, 32))]) out.push([q[0], ...T(q.slice(1))]); });
  return out; };
const J1_ANG = 35, J1_DY = 1.2, J2_RAZ = 1.6, J3_LEAN = 2, J3_E = ['serenoN', 'alegre'], J5_T = 38.3, J5_FIM = 39.95, J5_MIN = 0.05, J5_TOL = 0.002, J4_D = 40, J4_A = -0.3, J4_AGUA = 0.9, J6_COXA = 300, J6_A = -0.25;
let _j5 = null;
const forcaLuz147 = k => Math.max(0, ...POOLS.p.filter(m => m.visible && m.userData.luzDe === k).map(m => m.material.opacity / 0.75));   // luzLado: a 1ª peça tem opacidade 0,75 × força
// a distância (px do desenho) de um ponto à CAIXA do pé de perfil (calcanhar em hx, hy): 0 dentro dela
const distPe147 = (p, pe) => { const x0 = pe.hx - 24, x1 = pe.hx + 304, y0 = pe.hy - 112, y1 = pe.hy + 2; return Math.hypot(Math.max(x0 - p[0], 0, p[0] - x1), Math.max(y0 - p[1], 0, p[1] - y1)); };
// ajoelhado ERETO no insert: o quadril alto e logo acima do joelho, as solas desenhadas
const eretoErr147 = (nome, J, GY) => { const e = []; if (!(J.Q[1] < GY - J6_COXA)) e.push(`${nome}: ajoelhado SENTADO nos calcanhares (o quadril a ${(GY - J.Q[1]).toFixed(1)} px do chão ≤ ${J6_COXA}: a coxa não está em pé)`);
  if (Math.abs(J.Q[0] - J.K) > 120) e.push(`${nome}: a coxa deitada (o quadril a ${Math.abs(J.Q[0] - J.K).toFixed(0)} px do joelho na horizontal > 120)`); if (!J.solas) e.push(`${nome}: de joelhos SEM as solas desenhadas (regra 53)`); return e; };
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
  // (J4) o servo é Jesus: no insert do 14b ele LAVA os pés do fiel; no 15 ele dá o pão
  if (_cena.startsWith('14b') && _ins147 && _ins147.tipo === 'lava' && _t >= LAVA_I.a) { const I = _ins147, J = I.J;
    if (I.quem !== 'jesus') res.caixas.push(`SERVO: quem está de joelhos lavando os pés é ${I.quem}, não Jesus`);
    for (const e of eretoErr147('Jesus', J, I.GY)) res.caixas.push(`LAVA-PÉS: ${e}`);
    I.maos.forEach((m, i) => { const d = distPe147(m, I.pe); if (d >= J4_D) res.caixas.push(`LAVA-PÉS: a mão ${i ? 'da frente' : 'de trás'} de Jesus a ${d.toFixed(1)} px do pé (≥ ${J4_D}: não segura os pés)`); });
    if (!(J.H[0] < J.Q[0])) res.caixas.push(`LAVA-PÉS: o rosto de Jesus não está voltado para os pés (a cabeça à direita do quadril)`);
    if (J.a >= J4_A) res.caixas.push(`LAVA-PÉS: a cabeça de Jesus não se inclina para os pés (a ${J.a.toFixed(3)} ≥ ${J4_A})`);
    if (!(I.pe.hy > I.bacia.R + 14)) res.caixas.push(`LAVA-PÉS: os pés FORA da água (o calcanhar em ${I.pe.hy.toFixed(1)}, a água em ${(I.bacia.R + 14).toFixed(1)})`);
    if (_t >= 33.8 && I.agua <= J4_AGUA) res.caixas.push(`LAVA-PÉS: a água não aparece sobre os pés (${I.agua.toFixed(3)} ≤ ${J4_AGUA})`); }
  // (J6) os de joelhos do insert 20b: eretos, com as solas, e a cabeça inclinada em "dobrar"
  if (_cena.startsWith('20b') && _ins147 && _ins147.tipo === 'joelho') for (const [i, J] of _ins147.js.entries()) { const nome = i ? 'Lídia' : 'a vizinha';
    for (const e of eretoErr147(nome, J, _ins147.GY)) res.caixas.push(`TODO JOELHO: ${e}`);
    if (_t >= 48.95 && J.a >= J6_A) res.caixas.push(`TODO JOELHO: a cabeça de ${nome} não se inclina (a ${J.a.toFixed(3)} ≥ ${J6_A})`);
    if (_t < J6_DOBRA && J.joelhoAlt <= J6_ALTO) res.caixas.push(`TODO JOELHO: ${nome} JÁ de joelhos antes de "dobrar" (o joelho a ${J.joelhoAlt.toFixed(1)} px do chão ≤ ${J6_ALTO}: o ajoelhar tem de acontecer no plano, regras 2/69)`);
    if (_t >= J6_FIM && J.joelhoAlt >= J6_CHAO) res.caixas.push(`TODO JOELHO: ${nome} não chegou de joelhos no fim do plano (o joelho a ${J.joelhoAlt.toFixed(1)} px do chão ≥ ${J6_CHAO})`); }
  // (J7) a elevação de Jesus acontece no 19
  if (_cena.startsWith('19') && cards.jesus.m.visible) { const e = sobe147();
    if (_t < J7_T0 && e >= J7_CHAO) res.caixas.push(`EXALTA: Jesus JÁ no alto antes de "exalta" (os pés a ${(e * 100).toFixed(2)}% da altura do quadro ≥ ${J7_CHAO * 100}%: a elevação tem de acontecer no plano, regra 29)`);
    if (_t >= J7_T1 && e <= J7_MIN) res.caixas.push(`EXALTA: Jesus não se eleva (os pés a ${(e * 100).toFixed(2)}% da altura do quadro acima do chão ≤ ${J7_MIN * 100}%)`); }
  // (J9) o quanto a luz de Deus clareia o céu no 19: a passada SEM brilho guarda o pixel; a passada COM brilho compara (o mesmo quadro)
  if (_cena.startsWith('19') && _t >= J9_T) { const [x, y] = pontoJ9(), L = lumNDC147(x, y);
    if (_semBrilho) _j9 = { t: _t, L };
    else if (_j9 && Math.abs(_j9.t - _t) < 1e-6) { const c = L - _j9.L; if (c < J9_MIN) res.caixas.push(`EXALTA: a luz de Deus só +${c.toFixed(2)} sobre o céu (< ${J9_MIN}: não lê como luz, regras 42/170)`); } }
  // (J10) nenhuma peça do pool 'q' nos planos da luz de Deus
  if (!_semBrilho && J10_PLANOS.some(c => _cena.startsWith(c))) { const q = POOLS.q.filter(m => m.visible && m.material.opacity >= J10_O);
    if (q.length) res.caixas.push(`LUZ DIVINA com o pool 'q' (a luz PRÁTICA, de lamparina: ${q.length} peça(s), opacidade ${Math.max(...q.map(m => m.material.opacity)).toFixed(3)} ≥ ${J10_O}) no plano ${_cena}: a luz de Deus é só o pool 'p'`); }
  // (J8) a borda dos inserts
  if (_insert && _ins147 && (_cena.startsWith('14b') || _cena.startsWith('20b'))) for (const [n, x0, y0, x1, y1] of pecasIns147(_ins147)) { const b = Math.min(x0 / IW, (IW - x1) / IW, y0 / IH, (IH - y1) / IH);
    if (b <= J8_B) res.caixas.push(`INSERT: ${n} a ${(b * 100).toFixed(2)}% da borda do quadro (≤ ${J8_B * 100}%)`); }
  if (_cena.startsWith('15') && _dar && _t < _dar.palavra - 1e-6 && _dar.dono !== 'jesus') res.caixas.push(`SERVO: quem dá no plano ${_cena} é ${_dar.dono}, não Jesus`);
  // (J5) a luz só diminui depois de "morte" e se apaga no fim do 16
  //   (a AUDIT pode rodar duas vezes no MESMO quadro: o erro do quadro fica guardado e é repetido, como na W12b de 143)
  //   (só na passada COM o brilho: na passada _semBrilho a luz está apagada)
  if (_cena.startsWith('16') && _t >= J5_T && !_semBrilho) { const f = forcaLuz147('jesus');
    if (_j5 && Math.abs(_t - _j5.t) <= 0.001) { if (_j5.err) res.caixas.push(_j5.err); }
    else { const err = _j5 && _j5.cena === _cena && _t - _j5.t > 0.001 && _t - _j5.t < 0.05 && f > _j5.f + J5_TOL ? `LUZ VOLTA a crescer depois de "morte" (${_j5.f.toFixed(4)} → ${f.toFixed(4)})` : null;
      if (err) res.caixas.push(err); _j5 = { cena: _cena, t: _t, f, err }; }
    if (_t >= J5_FIM && f >= J5_MIN) res.caixas.push(`LUZ ainda acesa no fim do 16 (força ${f.toFixed(3)} ≥ ${J5_MIN})`); }
}
