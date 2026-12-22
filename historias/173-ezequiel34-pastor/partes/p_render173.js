  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  MESA_G.visible = false; REBANHO.forEach(a => a.G.visible = false); OVELHA_P.G.visible = false; CAJADO3.visible = false; PATAS.visible = false; MAO3.forEach(m => m.g.visible = false); _pernasP = null; _kpPega = 0;
  // [122/127/132/142/146] o estado do quadro (nada vem do quadro anterior: regra 198); as peças de 122/146 nunca aparecem nesta história
  MANTO.m.visible = false; MANTO.m.material.opacity = 1; _mantoDe = null; _mantoMao = null; _mantoMesa = false; CHAVE_G.visible = false; _chaveDe = null; _chaveMesa = false; _faiscas = [];
  TRONO_G.visible = false; ESTACA.visible = false; ESTACA_W.visible = false; estaca(1); portaAbre(-1, 0); portaAbre(1, 0);
  _faiscaArgs = null; _feixe = null; _luzFala = false; _luzPara = null; _tira = null; _veste = null; _pegaChave = null; _portaG = null; _estacaK = null; _cabisbaixo = null; _confia = null; _ombroK = null; _peito122 = null;
  _ergue146 = null; _volta146 = null; _alivio146 = null; _pera146 = null; _dedo146 = null; _longe146 = null; _novo146 = null; BANCAS.visible = false; POCA_H.visible = false; POCA_A.visible = false; POCA_C.visible = false; POCA_A.rotation.set(-Math.PI / 2, 0, 0); POCA_C.rotation.set(-Math.PI / 2, 0, 0);
  // [173] o estado próprio do quadro
  NUV173.visible = false; ANIM173.forEach(a => a.G.visible = false); FAIXA173.visible = false; FAIXA173.scale.set(1, 1, 1); RIO173.forEach(m => m.visible = false); PES173.forEach(m => m.visible = false);
  _anim173 = []; _alvo173 = []; _rebanho173 = null; _deita173 = null; _curativo173 = null; _empurra173 = null; _julga173 = null;
  amb('rua');
  const C7 = CORTES173;
  const luzVe = (a, b) => { if (t >= a && t < b) _luzFala = true; };   // a luz do Senhor À VISTA (a AUDIT L1 mede o ganho dela no pixel: ≥ 40, regra 42)
  const fT2 = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  // a luz do Senhor (o feixe de fora do quadro até a poça), o = força, kp = a poça; [v147 · regra 103] o apoio do feixe 0,5 m abaixo (a ponta encosta na poça)
  let luzFeita = false;
  const LG146 = 1.1, luzEm = (P, o, kp) => { luzFeita = true; if (luzNoPlano(P)) feixeEm(V3(P.x, P.y - FEIXE_DY146, P.z), FEIXE_O * o, 1, null, LG146); POCA_H.position.set(P.x, 0.045, P.z + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp * Math.min(1, o); };
  const luzQ = (o = 1, kp = 1) => luzEm(LUZ_Q, o, kp);
  const EZ = (p, x = EZQ[0], z = EZQ[1]) => P_('ezequiel', x, z, p);
  const povo = (p = {}, base = {}) => grupo(POVO173, { luz: L, base: { e: 'serenoN', look: 0.45, ...base }, p });
  const OV = (a, x, z, ry, q = {}) => bicho173(a, x, z, ry, t, q);
  const Q = (dx, z) => [QX + dx, z];
  const fixa = (al, yaw, d, dy, fov = 38) => camAt(pos(al, yaw, d, dy), al, fov);
  // o FUNDO do rebanho (quem não é o alvo do verbo): por PLANO, sai inteiro quem ficaria cortado, a < 5% da borda ou sobre uma cabeça em algum quadro (7 amostras)
  const fundo = fn => { const key = _cena;
    if (!_rebCache173[key] && _camSpec) { const fora = new Set(), guarda = _anim173.slice();
      // [v177 · regras 165/198] TODOS os quadros do PLANO (do corte ao corte seguinte), não o intervalo do _camSpec: com câmera FIXA o _camSpec só cobre o 1º quadro
      //   calculado (e o 1º quadro muda com a fatia de cada worker); os bichos ANDAM no plano fixo (08: duas ovelhas passavam pela cabeça de Ezequiel entre amostras)
      const ic = C7.reduce((m, c, i) => c <= t + 1e-9 ? i : m, 0), pa = C7[ic], pb = ic + 1 < C7.length ? C7[ic + 1] : DUR, f0 = Math.ceil(pa * 30 - 1e-6), f1 = Math.ceil(pb * 30 - 1e-6) - 1;
      for (const tt of Array.from({ length: f1 - f0 + 1 }, (_, i) => (f0 + i) / 30)) { _camSpec.f(tt);
        for (const [a, x, z, ry, q] of fn(tt)) { bicho173(a, x, z, ry, tt, q || {}); if (cortado(a.G) || rebPerto(a.G) || sobreCabeca173(a)) fora.add(a); } }
      _camSpec.f(t); _rebCache173[key] = fora; _anim173 = guarda; }
    const fora = _rebCache173[key] || new Set();
    for (const [a, x, z, ry, q] of fn(t)) { if (TESTE !== 'rebanhoCortado' && fora.has(a)) { a.G.visible = false; continue; } bicho173(a, x, z, ry, t, q || {}); } };
  // o rebanho ESPALHADO (o dia disperso) e JUNTO (em volta da luz): ovelhas de 4 em diante (0–3 são a perdida, a ferida, a enferma e a gorda)
  const espalhado = (q = {}) => tt => FL_ESP.map(([dx, z, ry], i) => [OV173[4 + i], QX + dx, z, ry, typeof q === 'function' ? q(i, tt) : q]);
  const junto = (q = {}) => tt => FL_JUNTO.map(([dx, z, ry], i) => [OV173[4 + i], QX + dx, z, ry, typeof q === 'function' ? q(i, tt) : q]);
  const pesDe = a => V3(a.G.position.x, 0, a.G.position.z);
  const V = S => fixa(S[0], S[1], S[2], S[3], 38);
  const pas = (a, b) => (b > 0 && b < 1 ? { walk: t * 7 + a } : {});
  // [v177 · aviso 21/12] o giro de a para b pelo lado mais curto, com k 0..1 (o bicho VIRA em ~0,25 s, nunca troca de direção num quadro só)
  const giraAng = (a, b, k) => { const d = ((((b - a) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI)) - Math.PI; return a + d * k; };
  if (t < C7[1]) {
    // ——— 01 · "o senhor deus tá olhando pras ovelhas dele": o PASTO (vista A); em "deus" (0,48) a LUZ do Senhor acende (a poça primeiro, depois a coluna, em fade), à
    //      direita, sobre as ovelhas ESPALHADAS, que erguem a cabeça; Ezequiel (à esquerda) vira a cabeça e as pupilas para elas em "olhando" (0,88) ———
    _cena = '01 olhando'; _foco = ['ezequiel']; _alt = 0.25;
    V(VA173);
    if (t >= 0.48) { const kp = ease(t, 0.48, 0.68); luzEm(LUZ_Q, t >= 0.6 ? ease(t, 0.6, 1.3) : 0, kp); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp; luzVe(1.3, 99); } else luzFeita = true;   // [v147 · regra 103] a POÇA acende primeiro e a coluna desce nela: nunca um quadro de coluna sem a poça;   // (antes de "deus": nenhuma luz, nem a poça)
    const kv = ease(t, 0.85, 1.35);
    EZ({ e: 'serenoN', look: lerp(-0.4, 0.5, kv), cabeca: lerp(-3, 4, kv) });
    _olhar = { k: 'ezequiel', lado: 1, a: 0.85, b: 1.35 };
    povo({}, { look: 0.5, cabeca: 3 });
    fundo(espalhado((i, tt) => ({ bale: 0.6 * ease(tt, 1.0 + 0.1 * i, 1.6 + 0.1 * i), cab: 0.6 * (1 - ease(tt, 1.0, 1.6)) })));
    _rebanho173 = { n: 3, desde: 1.52, nome: 'as ovelhas' };
  } else if (t < C7[2]) {
    // ——— 02 · "e a cena é meio triste:": Ezequiel de perto (≥ 40%), TRISTE, olhando para as ovelhas (à direita, fora do quadro) ———
    _cena = '02 triste'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZQ, C7[1], C7[2], 46, 43, 3.5, 3.3, 1.3, 36, 0.05);
    EZ({ e: t < 3.3 ? 'serenoN' : 'sad', look: 0.5, cabeca: 4, queixo: 0.12 * ease(t, 3.3, 3.9) });
  } else if (t < C7[3]) {
    // ——— 03 · "todo mundo espalhado, perdido no meio da confusão.": câmera FIXA (vista B); em "espalhado" (4,72) as ovelhas CORREM cada uma para um lado (do bolo
    //      junto da luz para o espalhado); em "perdido" (5,81) a PERDIDA, na frente das pedras, vira a cabeça de um lado para o outro e bale; em "confusão" (6,64)
    //      duas giram no lugar. Ezequiel (à esquerda) olha, triste ———
    _cena = '03 espalhado'; _foco = ['ezequiel']; _alt = 0.25;
    V(VB173);
    EZ({ e: 'sad', look: 0.55, cabeca: 4, queixo: 0.12 });
    povo({}, { e: 'sad', look: 0.5, cabeca: 3 });
    fundo(tt => FL_ESP.map(([dx, z, ry], i) => { const k = ease(tt, 4.72, 5.75), [jx, jz] = FL_JUNTO[i], x = QX + lerp(jx, dx, k), zz = lerp(jz, z, k), dir = Math.atan2(-(z - jz), dx - jx);
      const gira = i === 3 || i === 5 ? 2.2 * ease(tt, 6.64, 7.4) : 0;
      return [OV173[4 + i], x, zz, giraAng(ry, dir, ease(tt, 4.47, 4.75)) + gira, { ...(tt > 4.72 && tt < 5.75 ? { walk: tt * 11 + i } : {}), bale: 0.5 * ease(tt, 5.9, 6.4) }]; }));
    const kp = ease(t, 5.81, 6.2), vira = Math.sin((t - 5.81) * 6) * 0.7 * pulso(t, 5.81, 1.4);
    OV(PERDIDA, ...PERDIDA_P, perfil173(-1, 20), { vira, bale: 0.7 * kp });
    _alvo173.push({ a: PERDIDA, nome: 'a perdida', a0: 5.81, b0: 6.16, luz: false });
    _rebanho173 = { n: 3, desde: 4.32, nome: 'todo mundo' };
  } else if (t < C7[4]) {
    // ——— 04 · "aí ele chega e manda:": câmera FIXA; EZEQUIEL chega andando da DIREITA até o lugar dele, na frente do povo, e PARA; em "manda" (8,72) abre a palma
    //      PARA CIMA para o povo (à esquerda). O povo olha para ele ———
    _cena = '04 chega'; _foco = ['ezequiel']; _alt = 0.30;
    fixa([QX + 0.0, 1.0, -0.5], 20, 7, 0.8, 38);
    const q = clamp((t - 7.80) / 0.85), x = lerp(QX + 0.6, EZQ[0], q), zz = lerp(-1.0, EZQ[1], q), anda = q > 0 && q < 1, kp = ease(t, 8.7, 9.15);
    EZ({ e: t < 8.0 ? 'sad' : 'serenoN', look: -0.5, cabeca: -3, ...(anda ? passo(t, 6.4) : {}), ...angCaminho(SOLTO_O, FALA_E, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) }, x, zz);
    povo({}, { look: 0.55, cabeca: 4 });
  } else if (t < C7[5]) {
    // ——— 05 · "'sou eu mesmo que vou": Ezequiel de perto (≥ 40%), a palma aberta para o povo, a fala serena de olhos abertos ———
    _cena = '05 sou eu'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZQ, C7[4], C7[5], 30, 33, 3.4, 3.2, 1.3, 36, 0.05);
    EZ({ e: fN(9.48, 10.56), look: -0.5, cabeca: -4, ...FALA_E }); _falam.push('ezequiel');
  } else if (t < C7[6]) {
    // ——— 06 · "procurar minhas ovelhas e buscar uma por uma".": câmera FIXA (vista A); as ovelhas ESPALHADAS; em "procurar" (10,64) o RIO de luz sai da poça e
    //      CHEGA aos pés da 1ª em "ovelhas" (11,36), que ergue a cabeça; em "buscar" (11,92) outro rio chega à 2ª em "uma" (12,48) e o 3º à 3ª em "uma" (12,96) ———
    _cena = '06 procurar'; _foco = ['ezequiel']; _alt = 0.25;
    V(VA173);
    { const kd = ease(t, 10.75, 11.25); EZ({ e: 'serenoN', look: 0.55, cabeca: 4, ...angCaminho(FALA_E, SOLTO_O, kd), ...(kd < 0.5 ? { concha: 'e' } : {}) }); }
    povo({}, { look: 0.5, cabeca: 3 });
    const A1 = OV173[4], A2 = OV173[5], A3 = OV173[6], [P1, P2, P3] = KA173;
    const r1 = ease(t, 10.64, 11.36), r2 = ease(t, 11.92, 12.48), r3 = ease(t, 12.40, 12.96);
    fundo(tt => FL_ESP.map(([dx, z, ry], i) => [OV173[4 + i], QX + dx, z, ry, { cab: 0.7 }]).filter(([a]) => ![A1, A2, A3].includes(a)));
    OV(A1, ...P1, perfil173(1, 25), { cab: 0.7 * (1 - ease(t, 11.2, 11.6)), bale: 0.4 * ease(t, 11.3, 11.7) });
    OV(A2, ...P2, perfil173(-1, 25), { cab: 0.7 * (1 - ease(t, 12.3, 12.7)), bale: 0.4 * ease(t, 12.4, 12.8) });
    OV(A3, ...P3, perfil173(1, -25), { cab: 0.7 * (1 - ease(t, 12.8, 13.2)), bale: 0.4 * ease(t, 12.9, 13.3) });
    rio173(0, r1, V3(P1[0], 0, P1[1])); rio173(1, r2, V3(P2[0], 0, P2[1])); rio173(2, r3, V3(P3[0], 0, P3[1]));
    _alvo173.push({ a: A1, nome: 'a 1ª ovelha', a0: 11.36, b0: 11.76, luz: true }, { a: A2, nome: 'a 2ª ovelha', a0: 12.48, b0: 12.72, luz: true }, { a: A3, nome: 'a 3ª ovelha', a0: 12.96, b0: 13.6, luz: true });
    _rebanho173 = { n: 3, desde: 10.96, nome: 'minhas ovelhas' };
  } else if (t < C7[7]) {
    // ——— 07 · "e não é busca de longe, não;": Ezequiel de meio corpo, por outro lado; em "não" (13,72) e em "não" (14,76) balança a cabeça devagar, sereno ———
    _cena = '07 de longe'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [EZQ[0], 1.1, EZQ[1]]; camMove(t, C7[6], C7[7], pos(al, 58, 5.6, 0.3), pos(al, 56, 5.3, 0.3), al, al, 38);
    const ng = 5 * Math.sin((t - 13.72) * 9) * pulso(t, 13.72, 0.8) + 5 * Math.sin((t - 14.76) * 9) * pulso(t, 14.76, 0.8);
    const kp7 = ease(t, 13.75, 14.25); EZ({ e: fN(13.72, 15.2), look: -0.45, cabeca: -3, nega: ng, ...angCaminho(SOLTO_O, FALA_E, kp7), ...(kp7 > 0.5 ? { concha: 'e' } : {}) }); _falam.push('ezequiel');
  } else if (t < C7[8]) {
    // ——— 08 · "ele fala que é como pastor no meio do rebanho": câmera FIXA (vista B); as ovelhas vêm andando e ficam EM VOLTA da luz: em "meio" (16,92) a luz está
    //      NO MEIO do rebanho (a coluna e a poça no centro, as ovelhas em volta); Ezequiel à esquerda, a palma aberta para lá ———
    _cena = '08 meio'; _foco = ['ezequiel']; _alt = 0.25;
    V(VB173);
    const kd = ease(t, 15.35, 15.85);
    EZ({ e: 'serenoN', look: 0.55, cabeca: 4, ...angCaminho(FALA_E, SOLTO_O, kd), ...(kd < 0.5 ? { concha: 'e' } : {}) });
    povo({}, { look: 0.5, cabeca: 3 });
    // [v177 · regras 113/165/174] três ovelhas com caminho PRÓPRIO, em faixas separadas (≥ 0,8 m entre elas em todo quadro), que chegam EM VOLTA da luz: à esquerda na
    //   frente (ov4), à direita (ov8) e atrás (ov9). Os caminhos do espalhado ao junto passavam, na vista B, pela cabeça de Ezequiel ou do povo (AN1), e o fundo as tirava
    //   (ficavam só 2 no quadro em "rebanho"). O giro final é animado (nenhuma troca de pose num quadro só).
    const VEM8 = [[OV173[4], [1.3, -0.5], [1.8, -3.4], 15.4, 16.8], [OV173[8], [2.6, -11.0], [3.2, -4.4], 15.4, 16.8], [OV173[9], [4.8, -13.6], [2.8, -7.2], 15.6, 17.0]];
    fundo(tt => FL_JUNTO.map(([dx, z, ry], i) => { const k = ease(tt, 15.4 + 0.1 * i, 16.8), [sx, sz] = FL_ESP[i], x = QX + lerp(sx, dx, k), zz = lerp(sz, z, k), dir = Math.atan2(-(z - sz), dx - sx);
      return [OV173[4 + i], x, zz, dir + 0.3 * (i % 3 - 1) * ease(tt, 16.8, 17.3), { ...(k > 0 && k < 1 ? { walk: tt * 7 + i } : {}), bale: 0.3 * k }]; }).filter(([a]) => !VEM8.some(v => v[0] === a)));
    VEM8.forEach(([a, [sx, sz], [ex, ez], k0, k1], i) => { const k = ease(t, k0, k1), dir = Math.atan2(-(ez - sz), ex - sx);
      OV(a, QX + lerp(sx, ex, k), lerp(sz, ez, k), dir, { ...(k > 0 && k < 1 ? { walk: t * 7 + i } : {}), bale: 0.3 * k }); });
    _rebanho173 = { n: 3, desde: 17.28, nome: 'o rebanho' };
  } else if (t < C7[9]) {
    // ——— 09 · "no dia em que tá tudo disperso, e ele:": vista A; as NUVENS baixas azul-escuras ao fundo; as ovelhas ESPALHADAS, de cabeça erguida, balindo;
    //      Ezequiel ergue o rosto para as nuvens e em "ele" (20,0) volta o rosto para o povo ———
    _cena = '09 disperso'; _foco = ['ezequiel']; _alt = 0.25;
    NUV173.visible = true;
    V(VA173);
    const kv = ease(t, 19.9, 20.4);
    EZ({ e: t < 18.3 ? 'serenoN' : 'sad', look: lerp(0.4, -0.45, kv), cabeca: lerp(3, -3, kv), ergue: 0.25 * (1 - kv) });
    povo({}, { e: 'sad', look: 0.5, cabeca: 3 });
    fundo(espalhado(() => ({ bale: 0.6 })));
    OV(PERDIDA, ...PERDIDA_P, perfil173(-1, 20), { bale: 0.6 });
    _rebanho173 = { n: 3, desde: 18.6, nome: 'tudo disperso' };
  } else if (t < C7[10]) {
    // ——— 10 · "'eu vou livrar elas de todo lugar onde foram parar,": vista B; em "livrar" (20,96) o RIO de luz chega à PERDIDA, presa na frente das pedras, e ela
    //      SAI dali andando pela luz, para a poça ———
    _cena = '10 livrar'; _foco = ['ezequiel']; _alt = 0.25;
    NUV173.visible = true;
    V(VB173);
    EZ({ e: t < 21.4 ? 'sad' : 'serenoN', look: 0.55, cabeca: 4 });
    povo({}, { look: 0.5, cabeca: 3 });
    const r = ease(t, 20.7, 21.0), q = clamp((t - 21.5) / 1.8), P0 = PERDIDA_P, P1 = [QX + 2.2, -4.0];
    const x = lerp(P0[0], P1[0], q), z = lerp(P0[1], P1[1], q);
    rio173(0, r, V3(P0[0], 0, P0[1]));
    OV(PERDIDA, x, z, giraAng(perfil173(-1, 20), Math.atan2(-(P1[1] - P0[1]), P1[0] - P0[0]), ease(t, 21.25, 21.55)), { ...pas(0, q), bale: 0.3 });
    _alvo173.push({ a: PERDIDA, nome: 'a perdida (livrar)', a0: 20.96, b0: 21.28, luz: true });
    fundo(espalhado(() => ({ cab: 0.5 })));
    _rebanho173 = { n: 3, desde: 21.44, nome: 'elas' };
  } else if (t < C7[11]) {
    // ——— 11 · "naquele dia de nuvem e escuridão".": câmera BAIXA, olhando para cima: as NUVENS azul-escuras em cima e, embaixo, a LUZ que desce até a poça e as
    //      ovelhas em volta dela; Ezequiel olha para as nuvens e depois para a luz ———
    _cena = '11 nuvem'; _foco = ['ezequiel']; _alt = 0.25;
    NUV173.visible = true;
    fixa([QX + 0.9, 1.6, -2.4], -12, 8.0, -0.6, 40);
    const kv = ease(t, 24.9, 25.4);
    EZ({ e: t < 23.9 ? 'serenoN' : 'perplexo', look: 0.5, cabeca: 4, ergue: lerp(0.28, 0.05, kv) });
    povo({}, { e: 'perplexo', look: 0.5, cabeca: 3, ergue: 0.2 });
    fundo(junto({ cab: 0.2 }));
    luzVe(C7[10], 99);
  } else if (t < C7[12]) {
    // ——— 12 · "do nada o tom muda pra cuidado mesmo, e ele solta:": Ezequiel de perto; o rosto fica TERNO (sereno, a cabeça inclinada); em "solta" (28,92) a palma
    //      aberta ———
    _cena = '12 cuidado'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZQ, C7[11], C7[12], 40, 37, 3.5, 3.3, 1.3, 36, 0.05);
    const km = ease(t, 26.96, 27.5), kp = ease(t, 28.9, 29.4);
    EZ({ e: t < 26.3 ? 'perplexo' : 'serenoN', look: -0.4, cabeca: lerp(-2, -6, km), queixo: 0.1 * km, ...angCaminho(SOLTO_O, FALA_E, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) });
  } else if (t < C7[13]) {
    // ——— 13 · "'eu vou apascentar,": vista A; o RIO de luz até a ovelha da frente, que PASTA (a cabeça desce até o capim em "apascentar", 29,92); o rebanho em volta
    //      da luz pasta também ———
    _cena = '13 apascentar'; _foco = ['ezequiel']; _alt = 0.25;
    V(VA173);
    { const kd = ease(t, 29.55, 30.05); EZ({ e: 'serenoN', look: 0.5, cabeca: 4, ...angCaminho(FALA_E, SOLTO_O, kd), ...(kd < 0.5 ? { concha: 'e' } : {}) }); }
    povo({}, { look: 0.5, cabeca: 3 });
    const kc = ease(t, 29.9, 30.4), A = OV173[4];
    rio173(0, 1, V3(KA173[1][0], 0, KA173[1][1]));
    OV(A, ...KA173[1], perfil173(1, 20), { cab: kc });
    fundo(tt => FL_JUNTO.map(([dx, z, ry], i) => [OV173[4 + i], QX + dx, z, ry, { cab: ease(tt, 29.9 + 0.08 * i, 30.4 + 0.08 * i) }]).filter(([a]) => a !== A));
    _alvo173.push({ a: A, nome: 'a ovelha que pasta', a0: 29.92, b0: 30.72, luz: true });
  } else if (t < C7[14]) {
    // ——— 14 · "e vou fazer elas deitarem em segurança".": vista B; as ovelhas na luz DEITAM no capim em "deitarem" (31,48), devagar (≥ 0,3 s) ———
    _cena = '14 deitar'; _foco = ['ezequiel']; _alt = 0.25;
    V(VB173);
    EZ({ e: 'serenoN', look: 0.5, cabeca: 4, queixo: 0.08 });
    povo({}, { look: 0.5, cabeca: 3 });
    const A = OV173[4];
    rio173(0, 1, V3(KB173[0][0], 0, KB173[0][1]));
    OV(A, ...KB173[0], perfil173(1, 20), { deita: ease(t, 31.48, 32.2) });
    fundo(tt => FL_JUNTO.map(([dx, z, ry], i) => [OV173[4 + i], QX + dx, z, ry, { deita: ease(tt, 31.6 + 0.1 * i, 32.3 + 0.1 * i) }]).filter(([a]) => a !== A));
    _alvo173.push({ a: A, nome: 'a ovelha que deita', a0: 31.48, b0: 33.2, luz: true });
    _rebanho173 = { n: 3, desde: 31.32, nome: 'elas' };
  } else if (t < C7[15]) {
    // ——— 15 · "e ele vai listando sem rodeio:": Ezequiel de meio corpo, sereno e firme (sem raiva), a palma aberta ———
    _cena = '15 listando'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [EZQ[0], 1.1, EZQ[1]]; camMove(t, C7[14], C7[15], pos(al, 34, 5.4, 0.3), pos(al, 32, 5.1, 0.3), al, al, 38);
    const kp15 = ease(t, 33.3, 33.8); EZ({ e: fN(33.6, 35.2), look: -0.45, cabeca: -3, ...angCaminho(SOLTO_O, FALA_E, kp15), ...(kp15 > 0.5 ? { concha: 'e' } : {}) }); _falam.push('ezequiel');
  } else if (t < C7[16]) {
    // ——— 16 · "'vou atrás da perdida, trago de volta a desgarrada,": câmera FIXA (vista A): a PERDIDA presa na frente das pedras; o RIO de luz vai até ela e chega
    //      em "perdida" (35,88); em "trago" (36,6) ela ANDA pela luz, das pedras até a frente, perto do rebanho ———
    _cena = '16 perdida'; _foco = ['ezequiel']; _alt = 0.25;
    fixa([QX + 1.0, 0.7, -1.0], 0, 10, 1.0, 38);
    { const kd = ease(t, 35.3, 35.8); EZ({ e: 'serenoN', look: 0.55, cabeca: 4, ...angCaminho(FALA_E, SOLTO_O, kd), ...(kd < 0.5 ? { concha: 'e' } : {}) }); }
    povo({}, { look: 0.5, cabeca: 3 });
    const r = ease(t, 35.3, 35.88), q = ease(t, 36.6, 38.2), P0 = PERDIDA_P, P1 = [QX + 0.9, -2.2], x = lerp(P0[0], P1[0], q), z = lerp(P0[1], P1[1], q);
    rio173(0, r, V3(P0[0], 0, P0[1])); if (t >= 36.5) rio173(1, ease(t, 36.5, 37.0), V3(P1[0], 0, P1[1]));
    OV(PERDIDA, x, z, Math.atan2(-(P1[1] - P0[1]), P1[0] - P0[0]), { ...pas(0, q), bale: 0.6 * (1 - ease(t, 35.9, 36.3)) });   // (de perfil desde o começo: virada para onde vai voltar)
    _alvo173.push({ a: PERDIDA, nome: 'a perdida', a0: 35.88, b0: 36.56, luz: true }, { a: PERDIDA, nome: 'a desgarrada', a0: 37.44, b0: 38.4, luz: true });
  } else if (t < C7[17]) {
    // ——— 17 · "faço curativo na ferida": de perto, a FERIDA (a pata da frente erguida, mancando) na poça de luz; em "curativo" (38,72) a FAIXA clara surge por
    //      escala em volta da pata, com um brilho; em "ferida" (39,52) ela baixa a pata, firme. Ezequiel ao lado, as mãos longe dela, olha com ternura ———
    _cena = '17 curativo'; _foco = ['ezequiel']; _alt = 0.30;
    const FP = [QX + 1.2, -1.2]; fixa([QX + 0.8, 0.8, -0.4], -6, 8, 1.4, 38);
    EZ({ e: 'serenoN', look: 0.55, cabeca: 5, queixo: 0.12 });
    const kf = ease(t, 38.72, 39.2), kb = ease(t, 39.55, 40.05);
    rio173(0, 1, V3(FP[0], 0, FP[1]));
    OV(FERIDA, ...FP, perfil173(1, 15), { manca: 1 - kb, cab: 0.2 });
    FAIXA173.visible = kf > 0.01; FAIXA173.scale.set(kf, kf, kf);
    _curativo173 = { a: FERIDA, k: kf, desde: 38.72 };
    _alvo173.push({ a: FERIDA, nome: 'a ferida', a0: 38.72, b0: 40.0, luz: true });
  } else if (t < C7[18]) {
    // ——— 18 · "e fortaleço a enferma".": a ENFERMA deitada, de cabeça baixa, na poça de luz; em "fortaleço" (40,28) ela LEVANTA devagar (≥ 0,3 s) e ergue a cabeça ———
    _cena = '18 fortaleco'; _foco = ['ezequiel']; _alt = 0.40;
    const EP = [QX + 1.0, -0.6]; fixa([QX + 0.6, 0.8, -0.2], -9, 6.5, 0.6, 38);
    EZ({ e: 'serenoN', look: 0.55, cabeca: 4 });
    const kl = ease(t, 40.28, 40.95);
    rio173(0, 1, V3(EP[0], 0, EP[1]));
    OV(ENFERMA, ...EP, perfil173(1, -15), { deita: 1 - kl, cab: 0.8 * (1 - kl), bale: 0.3 * kl });
    _alvo173.push({ a: ENFERMA, nome: 'a enferma', a0: 40.28, b0: 41.76, luz: true });
    _deita173 = { desde: 40.06 };
  } else if (t < C7[19]) {
    // ——— 19 · "só que aí vem a parte que pega:": Ezequiel de perto, SÉRIO (sereno, a boca reta) ———
    _cena = '19 pega'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZQ, C7[18], C7[19], 50, 47, 3.4, 3.2, 1.3, 36, 0.05);
    EZ({ e: 'serenoN', look: -0.45, cabeca: -3 });
  } else if (t < C7[20]) {
    // ——— 20 · "'mas a gorda e a forte eu destruo;": vista B; a GORDA e a FORTE (o carneiro) ocupam o rio de luz e comem; as pequenas, fora da luz, esperam;
    //      em "gorda" (44,32) e "forte" (44,96) elas erguem a cabeça; em "destruo" (45,76) a luz SAI de baixo delas (o rio recua) e vai para as pequenas; as duas
    //      grandes ficam paradas, de cabeça baixa, sem luz. Ninguém encosta em ninguém (sem violência, regra 185) ———
    _cena = '20 gorda'; _foco = ['ezequiel']; _alt = 0.25;
    V(VB173);
    EZ({ e: 'serenoN', look: 0.55, cabeca: 4 });
    povo({}, { look: 0.5, cabeca: 3 });
    const ks = ease(t, 45.76, 46.4);
    rio173(0, 1 - ks, V3(KB173[0][0], 0, KB173[0][1]));
    OV(GORDA, ...KB173[0], perfil173(1, 15), { cab: t < 44.3 ? 1 - ease(t, 44.0, 44.32) : 0.6 * ks });
    OV(FORTE, ...KB173[1], perfil173(-1, 15), { cab: t < 44.96 ? 1 - ease(t, 44.6, 44.96) : 0.6 * ks });
    _alvo173.push({ a: GORDA, nome: 'a gorda', a0: 44.32, b0: 44.72, luz: true }, { a: FORTE, nome: 'a forte', a0: 44.96, b0: 45.52, luz: true });
  } else if (t < C7[21]) {
    // ——— 21 · "eu apascento com julgamento".": vista A; as PEQUENAS pastam no rio de luz (a ferida com a faixa, a enferma de pé); a gorda e a forte ficaram fora da luz (fora do quadro) ———
    _cena = '21 julgamento'; _foco = ['ezequiel']; _alt = 0.25;
    V(VA173);
    EZ({ e: 'serenoN', look: 0.55, cabeca: 4 });
    povo({}, { look: 0.5, cabeca: 3 });
    rio173(0, 1, V3(KA173[1][0], 0, KA173[1][1]));
    const kc = ease(t, 46.9, 47.4);
    OV(OV173[6], ...KA173[1], perfil173(1, 15), { cab: kc });
    fundo(tt => [[FERIDA, QX + 2.2, -3.6, 1.0, { cab: 0.6 }], [ENFERMA, QX + 3.2, -5.4, 2.4, { cab: 0.6 }], [OV173[7], QX + 1.6, -4.6, -0.5, { cab: 0.6 }]]);   // (a gorda e a forte ficaram fora da luz, longe: fora do quadro)
    FAIXA173.visible = FERIDA.G.visible;
    _empurra173 = { grandes: [GORDA, FORTE], pequenas: [OV173[6], OV173[7], FERIDA, ENFERMA] };
    _alvo173.push({ a: OV173[6], nome: 'a pequena apascentada', a0: 46.88, b0: 47.48, luz: true });
  } else if (t < C7[22]) {
    // ——— 22 · "e ele fecha deixando claro": Ezequiel de meio corpo, do outro lado, sério e sereno, a palma aberta para o povo ———
    _cena = '22 fecha'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [EZQ[0], 1.1, EZQ[1]]; camMove(t, C7[21], C7[22], pos(al, 62, 5.6, 0.3), pos(al, 60, 5.3, 0.3), al, al, 38);
    const kp = ease(t, 50.0, 50.5);
    EZ({ e: fN(50.08, 51.28), look: -0.45, cabeca: -3, ...angCaminho(SOLTO_O, FALA_E, kp), ...(kp > 0.5 ? { concha: 'e' } : {}) }); _falam.push('ezequiel');
  } else if (t < C7[23]) {
    // ——— 23 · "que não passa tudo batido:": o POVO ouve, olhando para Ezequiel (à direita, fora do quadro), sério; pv2 assente devagar ———
    _cena = '23 batido'; _foco = [...PK173]; _alt = 0.25;
    const al = [QX - 2.55, 1.0, 0.85]; camMove(t, C7[22], C7[23], pos(al, 22, 8.8, 0.6), pos(al, 20, 8.5, 0.6), al, al, 38);
    povo({ pv2: { queixo: 0.12 * pulso(t, 51.9, 0.9) } }, { e: 'serenoN', look: 0.55, cabeca: 4 });
  } else if (t < C7[24]) {
    // ——— 24 · "'eu vou julgar entre ovelha e ovelha,": vista B; duas ovelhas, uma de cada lado; em "julgar" (53,76) o RIO de luz passa ENTRE as duas e cada uma
    //      vira a cabeça para ele ———
    _cena = '24 julgar'; _foco = ['ezequiel']; _alt = 0.25;
    V(VB173);
    EZ({ e: 'serenoN', look: 0.55, cabeca: 4 });
    // [v177 · GC1/regra 107] B mais ao fundo e à direita (antes ficava ~70% atrás de A na tela: lia como UMA ovelha) e a ponta do rio dentro do quadro (a poça dos
    //   pés saía fatiada pela borda direita: GC1). O rio continua passando ENTRE as duas (JL1)
    const r = ease(t, 53.6, 54.3), A = [QX + 1.3, -0.6], B = [QX + 2.9, -3.8];
    rio173(0, r, V3(QX + 1.85, 0, -0.4));
    OV(OV173[10], ...A, perfil173(1, 0), { vira: 0.5 * ease(t, 54.4, 54.9) }); OV(OV173[11], ...B, perfil173(-1, 0), { vira: -0.5 * ease(t, 55.0, 55.5) });
    _alvo173.push({ a: OV173[10], nome: 'ovelha (um lado)', a0: 54.6, b0: 54.96, luz: false }, { a: OV173[11], nome: 'ovelha (outro lado)', a0: 55.12, b0: 55.84, luz: false });
    _julga173 = { A: [OV173[10]], B: [OV173[11]], desde: 54.3 };
  } else if (t < C7[25]) {
    // ——— 25 · "entre carneiros e bodes": vista A; os CARNEIROS (chifres enrolados) de um lado e os BODES (barbicha) do outro, o rio de luz ENTRE eles; em "carneiros"
    //      (56,2) os carneiros erguem a cabeça e em "bodes" (56,96) os bodes ———
    _cena = '25 bodes'; _foco = ['ezequiel']; _alt = 0.25;
    V(VA173);
    EZ({ e: 'serenoN', look: 0.55, cabeca: 4 });
    rio173(0, 1, V3(QX + 1.4, 0, 0.6));
    const kc = ease(t, 56.2, 56.6), kb = ease(t, 56.96, 57.4);
    OV(CARN173[0], QX + 1.0, -1.2, perfil173(1, 10), { cab: 0.7 * (1 - kc) }); OV(BODE173[0], QX + 2.3, -1.4, perfil173(-1, 10), { cab: 0.7 * (1 - kb) });
    fundo(tt => [[CARN173[1], QX + 1.5, -4.2, perfil173(1, -20), { cab: 0.7 * (1 - kc) }], [CARN173[2], QX + 1.9, -6.4, perfil173(1, 25), { cab: 0.7 * (1 - kc) }],
      [BODE173[1], QX + 3.3, -6.2, perfil173(-1, -20), { cab: 0.7 * (1 - kb) }], [BODE173[2], QX + 3.7, -7.4, perfil173(-1, 25), { cab: 0.7 * (1 - kb) }]]);
    _alvo173.push({ a: CARN173[0], nome: 'os carneiros', a0: 56.2, b0: 56.8, luz: false }, { a: BODE173[0], nome: 'os bodes', a0: 56.96, b0: 57.6, luz: false });
    _julga173 = { A: CARN173, B: BODE173, desde: 55.9 };
  } else {
    // ——— 26 · "como quem diz que ele tá vendo exatamente quem tá fazendo o quê.": o PASTO aberto: Ezequiel, o povo, as ovelhas em volta da luz, os carneiros e os
    //      bodes dos dois lados; Ezequiel assente devagar em "vendo" (59,12) ———
    _cena = '26 vendo'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [QX + 2.0, 0.8, -2.4]; camMove(t, C7[25], DUR, pos(al, -42, 10.0, 3.2), pos(al, -42, 10.4, 3.3), al, al, 38);   // (de outro lado: Ezequiel à direita, a luz à esquerda; regra 78)
    EZ({ e: 'serenoN', look: 0.5, cabeca: 4, queixo: 0.12 * pulso(t, 59.12, 0.9) });
    povo({}, { look: 0.5, cabeca: 3 });
    fundo(tt => [...FL_JUNTO.map(([dx, z, ry], i) => [OV173[4 + i], QX + dx, z, ry, { cab: 0.5 * (i % 2) }]),
      ...CARN173.map((a, i) => [a, QX + [0.2, -0.6, 0.6][i], [-6.8, -8.4, -9.6][i], perfil173(1, 20), { cab: 0.4 }]),
      ...BODE173.map((a, i) => [a, QX + [4.6, 5.4, 4.0][i], [-7.2, -8.8, -10.0][i], perfil173(-1, 20), { cab: 0.4 }])]);
    _rebanho173 = { n: 3, desde: 58.19, nome: 'o rebanho todo' };
  }
  // [173 · regra 61] a luz do Senhor fica NO MESMO LUGAR do pasto em TODOS os planos (o quadro a corta ou não: nunca omitida por plano)
  if (!luzFeita) luzQ();
  // [v177 · L1, regra 42] enquanto o SENHOR FALA (as seis falas entre aspas da narração: do 1º ao último quadro de cada uma), em todo plano em que a luz dele está no
  //   quadro, ela SE VÊ (a AUDIT L1 mede o ganho no pixel, ≥ 40). Antes só o 01 e o 11 ligavam o _luzFala: os outros planos da fala ficavam sem a conferência
  const FALAS173 = [[9.48, 13.6], [20.693, 25.92], [29.573, 33.2], [35.227, 41.76], [43.973, 48.96], [53.467, 58.16]];
  if (FALAS173.some(([a, b]) => t >= a && t < b) && luzNoPlano(LUZ_Q)) _luzFala = true;
