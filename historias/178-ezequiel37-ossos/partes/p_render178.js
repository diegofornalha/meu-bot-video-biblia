  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  MESA_G.visible = false; REBANHO.forEach(a => a.G.visible = false); OVELHA_P.G.visible = false; CAJADO3.visible = false; PATAS.visible = false; MAO3.forEach(m => m.g.visible = false); _pernasP = null; _kpPega = 0;
  // [122/127/132/142/146] o estado do quadro (nada vem do quadro anterior: regra 198); as peças das outras histórias nunca aparecem nesta
  MANTO.m.visible = false; MANTO.m.material.opacity = 1; _mantoDe = null; _mantoMao = null; _mantoMesa = false; CHAVE_G.visible = false; _chaveDe = null; _chaveMesa = false; _faiscas = [];
  TRONO_G.visible = false; ESTACA.visible = false; ESTACA_W.visible = false; estaca(1); portaAbre(-1, 0); portaAbre(1, 0);
  _faiscaArgs = null; _feixe = null; _luzFala = false; _luzPara = null; _tira = null; _veste = null; _pegaChave = null; _portaG = null; _estacaK = null; _cabisbaixo = null; _confia = null; _ombroK = null; _peito122 = null;
  _ergue146 = null; _volta146 = null; _alivio146 = null; _pera146 = null; _dedo146 = null; _longe146 = null; _novo146 = null; BANCAS.visible = false; POCA_H.visible = false; POCA_A.visible = false; POCA_C.visible = false; POCA_A.rotation.set(-Math.PI / 2, 0, 0); POCA_C.rotation.set(-Math.PI / 2, 0, 0);
  // [178] o estado próprio do quadro: ossos, corpos de luz, vento, ondas, a pedra, a poça da porta, o broto
  OSSO_IM.forEach(m => { m.visible = m.userData.ink.visible = false; }); FIGS.forEach(F => { F.G.visible = false; }); VENTO.forEach(m => { m.visible = false; }); _vi = 0; ONDAS.forEach(m => { m.visible = false; });
  POCA_S.visible = false; BROTO_G.visible = false; pedraEm(0); PORTA_S.visible = true; _portaGlow = null;
  _anda178 = null; _ergue178 = null; _rola178 = null; _ossosChave = null; _corposChave = null; _ventoChave = null; _ossosVis = 0; _corposVis = []; _exercito178 = null; _triste178 = null; _broto178 = null; _ondas178 = null; _ventoEntra = false;
  const C8 = CORTES178;
  const iP = C8.filter(c => c <= t + 1e-9).length;   // a ordem do plano (1..33: o 23 são dois, 23a e 23b)
  const vale = ![1, 2, 3, 29, 30, 31].includes(iP); _amb178 = vale || iP >= 29 ? 'vale' : 'rua'; amb(_amb178);
  const luzVe = (a, b) => { if (t >= a && t < b) _luzFala = true; };   // o Senhor FALA: a luz dele à vista (a AUDIT L1 mede o ganho no pixel: ≥ 40, regra 42)
  const fT2 = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  let luzFeita = false;
  // a luz do Senhor (o feixe de 122/146 que desce de FORA do quadro até a POÇA no chão): a coluna só no plano em que o eixo dela entra no quadro (luzNoPlano, regra 26)
  const LG146 = 1.1, luzEm = (P, o, kp) => { luzFeita = true; if (luzNoPlano(P)) feixeEm(V3(P.x, P.y - FEIXE_DY146, P.z), FEIXE_O * o, 1, null, LG146); POCA_H.position.set(P.x, 0.045, P.z + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp * Math.min(1, o); };
  const luzV = (o = 1) => luzEm(LUZ_V, o, 1);
  const EZ = (p, Q = EZ_P) => P_('ezequiel', Q[0], Q[1], p);
  const lin = (a, d) => clamp((t - a) / d);   // passo de velocidade CONSTANTE (regra 10: nunca o passo parado no começo e no fim do ease)
  const exercito = (p = {}, base = {}) => { const v = grupo(ARMY, { luz: L, base: { e: 'serenoN', look: 0, ...base }, p }); for (const k of foraDoPlano(ARMY_K)) if (cards[k].m.visible) { cards[k].m.visible = false; delete _pose[k]; } return v; };
  const brilhoAtras = (k, o) => { if (o <= 0.01 || !cards[k].m.visible) return; const P = atras(poseCartao(k, 300, 600), 0.3), s = cards[k].m.scale.x; glowT('q', P.x, P.y, P.z, 1.5 * s, 0.30 * o, 2.4 * s); };
  // a POEIRA seca levantada rente ao chão (de 091: o fumo cor de areia), de A para B
  const poeira = (a, d, A, Bp, n = 5, s = 0.9, o = 0.55) => { for (let i = 0; i < n; i++) { const k = (t - a - i * 0.12) / d; if (k <= 0 || k >= 1) continue; const P = A.clone().lerp(Bp, k); fumo(P.x + 0.3 * Math.sin(i * 2.1), 0.25 + 0.25 * k + 0.08 * i, P.z + 0.2 * Math.cos(i * 1.7), s * (0.7 + 0.6 * k), o * Math.sin(Math.PI * k), '#e8d2a4'); } };
  if (t < C8[1]) {
    // ——— 01 · "ezequiel tá na dele,": EZEQUIEL em casa (o caminho de 146, capim verde), sossegado, de meio corpo; nenhuma luz ainda ———
    _cena = '01 na dele'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    const al = [EZC[0], 1.1, EZC[1]]; camMove(t, 0, C8[1], pos(al, -24, 4.6, 0.25), pos(al, -21, 4.4, 0.25), al, al, 38);
    EZ({ e: 'serenoN', look: -0.35, cabeca: -3 }, EZC);
  } else if (t < C8[2]) {
    // ——— 02 · "e do nada a mão do senhor vem sobre ele": mais aberto, outro ângulo, câmera FIXA. Em "mão" (2,48) o FEIXE de luz do Senhor (o de 122/146, sem mão
    //      desenhada: regras 141/150/161) desce de FORA do quadro por TRÁS dele e chega nele em "vem sobre ele" (3,20–4,08), com a POÇA nos pés (regra 61);
    //      ele ERGUE o rosto para a luz, maravilhado (olhos abertos, regra 71) ———
    _cena = '02 mao'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [EZC[0], 1.0, EZC[1]]; camAt(pos(al, 18, 8.2, 0.9), al, 38);
    const kd = ease(t, 2.48, 3.55), ku = ease(t, 3.2, 3.7);
    EZ({ e: t < 2.7 ? 'serenoN' : 'perplexo', look: lerp(-0.35, 0.15, ku), cabeca: lerp(-3, 1, ku), ergue: 0.26 * ku }, EZC);
    if (t >= 2.48) { feixeEm(atras(V3(EZC[0], 0, EZC[1]), 0.2), FEIXE_O * ease(t, 2.48, 2.8), kd, 'ezequiel');   /* [r4] o feixe DELE desce até o CHÃO atrás dele (a base na poça, não no peito): uma coluna lisa da cabeça aos pés, sem o bulbo amarelo em volta da cabeça que lia 'aura' */ if (TESTE === 'feixeAlheio' && _feixe) _feixe.k = 'alheio'; const kp = ease(t, 3.3, 3.7); POCA_H.position.set(EZC[0], 0.045, EZC[1] + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp; }
    luzFeita = true;
    if (t >= 3.7) _ergue178 = { k: 'ezequiel' };
  } else if (t < C8[3]) {
    // ——— 03 · "e o espírito leva ele pra um": câmera FIXA de frente; o VENTO (riscos de luz branco-azulados) envolve Ezequiel e o LEVA para a DIREITA (≥ 1/3 da
    //      largura: regras 10/38); a luz que estava sobre ele se recolhe (sobe e apaga), nunca fica sobre a cabeça ———
    _cena = '03 leva'; _foco = ['ezequiel']; _alt = 0.25; _dirKey = 'leva';
    const al = [EZC[0] + 0.95, 1.0, EZC[1]]; camAt(pos(al, 0, 7.6, 0.8), al, 38);
    const q = lin(4.45, 1.1), x = lerp(EZC[0], EZC[0] + 1.9, q);
    EZ({ e: 'perplexo', look: 0.4, cabeca: 2, ergue: 0.12, ...(q > 0 && q < 1 ? passo(t, 7.0) : {}) }, [x, EZC[1]]);
    _partida = { ezequiel: proj(x, 1.0, EZC[1])[0] };
    { const o = 1 - ease(t, 4.30, 4.75); if (o > 0.01) { POCA_H.position.set(EZC[0], 0.045, EZC[1] + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = true; POCA_H.material.opacity = 0.75 * o; } }   // [178] a luz se recolhe: só a poça se apaga (a coluna nunca fica sobre a cabeça, regras 13/128)
    luzFeita = true;
    rajada(t, V3(x - 1.7, 0.55, EZC[1] + 0.45), V3(x + 1.7, 0.75, EZC[1] + 0.45), 4.30, C8[3], 10, 1, 0.45, 1.25, 3);
    _ventoChave = { a: 4.36, b: 5.12 };
  } else if (t < C8[4]) {
    // ——— 04 · "vale lotado de ossos,": o VALE seco, plano GERAL do alto (só SITUA: regra 7): o chão cheio de OSSOS espalhados, os morros secos dos lados e ao fundo,
    //      a luz do Senhor lá no fundo; Ezequiel CHEGA pela esquerda, andando para a direita (a mesma direção do 03: regra 104) e para ———
    _cena = '04 vale'; _foco = ['ezequiel']; _alt = 0.10;
    const al = [VX - 11.17, 4.00, -4.88]; camMove(t, C8[3], C8[4], pos(al, -48, 7.42, 3.0), pos(al, -47, 7.3, 3.0), al, al, 40);
    const q = lin(C8[3], 1.1), x = lerp(EZ_A[0] - 1.3, EZ_A[0], q);
    EZ({ e: 'perplexo', look: 0.4, cabeca: 3, ...(q < 1 ? passo(t, 6.4) : {}) }, [x, EZ_A[1]]);
    _ossosChave = { a: 6.88, b: 7.36, min: 0.25 };
  } else if (t < C8[5]) {
    // ——— 05 · "tudo espalhado e sequíssimo.": do alto, mais perto: os ossos ESPALHADOS pelo chão seco; Ezequiel olha para eles, perplexo, e baixa o rosto;
    //      em "sequíssimo" (8,56) um sopro de POEIRA seca passa rente ao chão por cima dos ossos ———
    _cena = '05 espalhado'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 5.50, 1.00, -9.30]; camAt(pos(al, -64, 7.42, 3.0), al, 40);
    EZ({ e: 'perplexo', look: 0.4, cabeca: 3, queixo: 0.18 * ease(t, 7.6, 8.1) }, EZ_A);
    poeira(8.45, 1.1, V3(EZ_A[0] + 3.4, 0, EZ_A[1] - 2.2), V3(EZ_A[0] + 1.4, 0, EZ_A[1] + 0.4), 5, 0.9, 0.5);
    _ossosChave = { a: 7.68, b: 8.24, min: 0.15 };
  } else if (t < C8[6]) {
    // ——— 06 · "aí deus faz ele andar no meio daquilo": câmera FIXA; Ezequiel ANDA no meio dos ossos, da esquerda para a direita (≥ 1/3 da largura, regras 10/38);
    //      a luz do Senhor no fundo, à direita ———
    _cena = '06 andar'; _foco = ['ezequiel']; _alt = 0.25; _dirKey = 'anda';
    const al = [VX - 5.53, 1.75, -8.39]; camAt(pos(al, -52, 7.90, 1.25), al, 36);
    const q = lin(10.2, 1.4), x = lerp(EZ_A[0], EZ_P[0], q), z = lerp(EZ_A[1], EZ_P[1], q);
    EZ({ e: t < 10.6 ? 'perplexo' : 'serenoN', look: 0.4, cabeca: 2, queixo: 0.1, ...(q > 0 && q < 1 ? passo(t, 6.6) : {}) }, [x, z]);
    _partida = { ezequiel: proj(x, 1.0, z)[0] };
  } else if (t < C8[7]) {
    // ——— 07 · "e pergunta bem direto:": Ezequiel PARADO no meio dos ossos; em "pergunta" (11,84) ele VIRA a cabeça e as pupilas para a LUZ do Senhor, que fala (à direita,
    //      no fundo: a coluna dentro do quadro) ———
    _cena = '07 pergunta'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [VX - 4.05, 1.66, -9.66]; camMove(t, C8[6], C8[7], pos(al, -40, 7.96, 0.84), pos(al, -39, 7.85, 0.84), al, al, 38);
    const kv = ease(t, 11.85, 12.35);
    EZ({ e: 'serenoN', look: lerp(0.1, 0.6, kv), cabeca: lerp(0, 5, kv), ergue: 0.14 * kv });
    _olhar = { k: 'ezequiel', lado: 1, a: 11.85, b: 12.35 };
    luzV(); luzVe(11.84, 99);
  } else if (t < C8[8]) {
    // ——— 08 · "'filho do homem, esses ossos aí vão viver?'": o Senhor (a luz, no fundo) pergunta; os OSSOS na frente, Ezequiel no meio deles; em "esses ossos" (14,56)
    //      ele OLHA para os ossos (baixa o rosto) ———
    _cena = '08 viver'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 3.60, 1.85, -8.97]; camMove(t, C8[7], C8[8], pos(al, -24, 7.61, 2.47), pos(al, -23, 7.5, 2.47), al, al, 38);
    const ko = ease(t, 14.5, 14.95);
    EZ({ e: t < 14.5 ? 'serenoN' : 'perplexo', look: lerp(0.6, 0.35, ko), cabeca: lerp(5, 2, ko), ergue: 0.14 * (1 - ko), queixo: 0.2 * ko });
    luzV(); luzVe(13.46, 99);
    _ossosChave = { a: 14.56, b: 15.04, min: 0.10 };
  } else if (t < C8[9]) {
    // ——— 09 · "e ezequiel só manda: 'senhor deus, tu que sabe'.": Ezequiel de perto (≥ 40%), as DUAS PALMAS abertas para cima (o "não sei: tu sabes" de 122/146),
    //      o rosto erguido para a luz (à direita, fora do quadro), a fala serena de olhos abertos ———
    _cena = '09 sabe'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZ_P, C8[8], C8[9], 25, 28, 3.5, 3.3, 1.3, 36, 0.05);
    const kp = ease(t, 17.1, 17.6);
    EZ({ e: t < 17.3 ? 'perplexo' : fN(17.97, 20.08), look: 0.5, cabeca: 4, ergue: 0.2, ...angCaminho(SOLTO_O, SERIO, kp) }); if (t >= 17.97) _falam.push('ezequiel');
  } else if (t < C8[10]) {
    // ——— 10 · "então deus: 'profetiza pra eles:'": a LUZ do Senhor fala (no fundo, à direita); Ezequiel ouve e, em "profetiza" (21,20), ACENA que sim e VIRA o rosto
    //      para os ossos (para baixo, à direita) ———
    _cena = '10 profetiza'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [VX - 3.46, 1.66, -9.29]; camMove(t, C8[9], C8[10], pos(al, -24, 7.96, 0.84), pos(al, -23, 7.85, 0.84), al, al, 38);
    const kb = ease(t, 21.3, 21.8), kp = ease(t, 20.2, 20.6);
    EZ({ e: 'serenoN', look: lerp(0.55, 0.4, kb), cabeca: lerp(4, 2, kb), ergue: 0.18 * (1 - kb), queixo: 0.16 * kb, aceno: 4 * pulso(t, 21.2, 0.6), ...angCaminho(SERIO, SOLTO_O, kp) });
    luzV(); luzVe(C8[9], 99);
  } else if (t < C8[11]) {
    // ——— 11 · "ossos secos, ouçam a palavra do senhor…": do alto, os OSSOS na frente; a PALAVRA do Senhor = ONDAS de luz que saem da poça (no fundo) e passam pelo chão
    //      por baixo dos ossos (o aprovado de 167: a voz como ondas no chão, sem letra); os ossos BRILHAM quando a onda passa ———
    _cena = '11 oucam'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 4.68, 1.85, -9.49]; camMove(t, C8[10], C8[11], pos(al, -40, 7.42, 3.0), pos(al, -39, 7.3, 3.0), al, al, 40);
    EZ({ e: 'serenoN', look: 0.4, cabeca: 2, queixo: 0.16 });
    luzV(); luzVe(C8[10], 99);
    ondas(t, LUZ_V, 23.9, 3, 9.0, 0.5, 34);
    _ondas178 = { a: 23.96, b: 25.0 };
  } else if (t < C8[12]) {
    // ——— 12 · "eu vou pôr espírito em vocês; vai ter": o Senhor promete: um SOPRO de vento (o espírito) gira por cima dos ossos, sem tocar neles (ainda é promessa);
    //      Ezequiel olha, maravilhado ———
    _cena = '12 por'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [VX - 3.60, 1.85, -8.97]; camMove(t, C8[11], C8[12], pos(al, -24, 7.2, 2.4), pos(al, -25, 7.1, 2.4), al, al, 38);
    EZ({ e: t < 26.3 ? 'serenoN' : 'perplexo', look: 0.5, cabeca: 3, ergue: 0.12 * ease(t, 26.0, 26.5) });   // (começa como acabou o 11 e se espanta DENTRO do plano: regra 81)
    luzV(); luzVe(C8[11], 99);
    rajada(t, V3(VX - 1.6, 1.5, -10.6), V3(VX + 1.8, 1.3, -11.4), 25.95, 27.9, 8, 0.95, 0.6, 1.3, 12);
    _ventoChave = { a: 26.04, b: 26.72 };
  } else if (t < C8[13]) {
    // ——— 13 · "nervo, carne, pele, e vocês vão viver'.": Ezequiel de perto (≥ 40%), ouvindo a promessa: a luz do Senhor por TRÁS dele (contraluz, regras 13/128);
    //      em "viver" (30,88) o rosto se ABRE num sorriso de esperança ———
    _cena = '13 viver'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZ_P, C8[12], C8[13], 32, 30, 3.6, 3.4, 1.3, 36, 0.05);
    EZ({ e: t < 30.9 ? 'perplexo' : 'alegre', look: 0.45, cabeca: 3, ergue: 0.16 });
    contraluz178('ezequiel', 3.0, -1); luzV(); luzVe(C8[12], 99);   // [r3] o brilho de lado (como no 25), mais forte: a luz do Senhor se vê (L1 ≥ 40; com 2,2 dava 36,5) sem ficar centrada atrás da cabeça (LZ2)
  } else if (t < C8[14]) {
    // ——— 14 · "ezequiel fala exatamente isso e, na hora,": Ezequiel FALA aos ossos: a palma aberta PARA CIMA estendida para eles (à direita), a fala serena ———
    _cena = '14 fala'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [VX - 4.30, 1.94, -8.92]; camMove(t, C8[13], C8[14], pos(al, -68, 7.98, 0.56), pos(al, -66, 7.85, 0.56), al, al, 38);
    const kp = ease(t, 31.9, 32.4);
    EZ({ e: t < 32.3 ? 'alegre' : fN(31.84, 34.96), look: 0.45, cabeca: 2, queixo: 0.1, ...angCaminho(SOLTO_O, FALA_D178, kp) }); _falam.push('ezequiel');
  } else if (t < C8[15]) {
    // ——— 15 · "começa um barulho, um tremor, e": do alto, os ossos TREMEM no lugar (o chão estremece: a câmera treme de leve), sobe POEIRA; Ezequiel se ASSUSTA
    //      (choque, olhos abertos) e recolhe a palma ———
    _cena = '15 tremor'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 3.29, 0.74, -8.08]; camMove(t, C8[14], C8[15], pos(al, -80, 7.06, 3.76), pos(al, -79, 6.95, 3.76), al, al, 40);
    { const kt = ease(t, 35.45, 35.8) * (1 - ease(t, 36.9, 37.15)); if (kt > 0) { cam.position.x += 0.035 * kt * Math.sin(t * 47); cam.position.y += 0.03 * kt * Math.sin(t * 39 + 1); cam.updateMatrixWorld(); } }
    const kd = ease(t, 35.1, 35.5);
    EZ({ e: t < 35.4 ? 'serenoN' : 'choque', look: 0.4, cabeca: 2, queixo: 0.12, ...angCaminho(FALA_D178, SOLTO_O, kd) });
    poeira(35.5, 1.4, V3(VX - 1.9, 0, -7.6), V3(VX - 0.6, 0, -7.4), 4, 0.8, 0.45);   /* [r6] a 1ª nuvem sobe à DIREITA da cabeça de Ezequiel (antes de z −8,6 a −10,4: passava atrás do capuz e lia como halo, revisão 2 c) */ poeira(36.2, 0.9, V3(VX - 0.2, 0, -6.4), V3(VX + 0.9, 0, -8.2), 3, 0.7, 0.4);
    _ossosChave = { a: 35.44, b: 37.04, min: 0.15 };
  } else if (t < C8[16]) {
    // ——— 16 · "os ossos vão se juntando cada um no seu lugar;": do alto, perto: cada osso PULA para o SEU lugar e eles formam os corpos deitados (espinha, ombros,
    //      quadril, braços, pernas: nenhuma caveira); Ezequiel olha, de olhos arregalados ———
    _cena = '16 juntando'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 4.52, -0.50, -7.76]; camMove(t, C8[15], C8[16], pos(al, -60, 7.42, 3.0), pos(al, -59, 7.3, 3.0), al, al, 40);
    EZ({ e: 'choque', look: 0.45, cabeca: 3, queixo: 0.14 });
    _ossosChave = { a: 37.45, b: 39.9, min: 0.15 };
  } else if (t < C8[17]) {
    // ——— 17 · "ele olha e já tem nervos, carne, pele…": Ezequiel OLHA (40,32: a cabeça e as pupilas para o corpo deitado mais perto, à direita, embaixo) e o corpo
    //      ganha NERVOS (41,20: fios de luz ao longo dos ossos), CARNE (41,92: o brilho quente e macio que enche a forma) e PELE (42,60: a silhueta de luz lisa) ———
    _cena = '17 pele'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 3.6, 0.3, -9.8]; camAt(pos(al, 150, 4.2, 2.6), al, 44);   // [r4] do NORTE, de cima: o corpo 7 deitado em PRIMEIRO PLANO (560×626 px na tela; antes o maior tinha ~150 px) e Ezequiel atrás dele, olhando: os NERVOS, a CARNE e a PELE se veem (antes só 1,75% da tela mudava em "carne"); outro ângulo e outro tamanho que o 16 (sem jump cut)
    const ko = ease(t, 40.3, 40.75);
    EZ({ e: t < 40.7 ? 'choque' : 'perplexo', look: lerp(0.1, 0.6, ko), cabeca: lerp(0, 5, ko), queixo: 0.2 * ko });
    _olhar = { k: 'ezequiel', lado: 1, a: 40.3, b: 40.75 };
    _corposChave = { a: 41.2, b: 43.3, min: 0.12 };
  } else if (t < C8[18]) {
    // ——— 18 · "mas tá tudo sem fôlego ainda.": do alto, aberto: os corpos de luz deitados, PARADOS (nada respira ainda); Ezequiel espera, perplexo ———
    _cena = '18 folego'; _foco = ['ezequiel']; _alt = 0.25;   // [r5] antes 0,17 (Ezequiel com 20% da altura): o contrato pede ≥ 25% (a isenção do plano geral não vale: é o plano do \"mas\" da narração)
    const al = [VX - 3.53, 0.64, -6.6]; camMove(t, C8[17], C8[18], pos(al, -4, 5.0, 3.6), pos(al, -3, 4.9, 3.6), al, al, 40);   // [r5] a câmera chega mais perto (d 6,7 → 5,0) e o alvo recua 1,6 m: Ezequiel com 28% da altura, os corpos parados à vista, nenhuma silhueta na borda de cima (a ponta da 4ª no canto sup. direito foi tirada pela CO1 da silhueta inteira)
    EZ({ e: 'perplexo', look: 0.45, cabeca: 3, queixo: 0.12 });
  } else if (t < C8[19]) {
    // ——— 19 · "aí deus vira e manda: 'profetiza pro espírito:": a LUZ do Senhor fala de novo (no fundo); Ezequiel olha para ela e, em "profetiza" (47,60), ACENA que sim ———
    _cena = '19 manda'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [VX - 3.46, 1.66, -9.29]; camMove(t, C8[18], C8[19], pos(al, -24, 7.96, 0.84), pos(al, -25, 7.85, 0.84), al, al, 38);
    EZ({ e: t < 47.2 ? 'perplexo' : 'serenoN', look: 0.55, cabeca: 4, ergue: 0.16, aceno: 4 * pulso(t, 47.6, 0.6) });
    luzV(); luzVe(C8[18], 99);
  } else if (t < C8[20]) {
    // ——— 20 · "vem dos quatro ventos e sopra nesses mortos',": do alto: Ezequiel ergue a palma para o alto, para os ventos; o VENTO chega dos QUATRO lados do quadro
    //      (esquerda, direita, fundo e frente) e SOPRA por cima dos corpos de luz ———
    _cena = '20 ventos'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 4.0, 0.9, -7.6]; camAt(pos(al, 0, 5.2, 3.0), al, 40);
    const kp = ease(t, 49.3, 49.8);
    EZ({ e: 'serenoN', look: 0.45, cabeca: 3, ergue: 0.14, ...angCaminho(SOLTO_O, FALA_D178, kp) });
    // (as quatro correntes nascem nas QUATRO bordas do quadro — esquerda, direita, alto e baixo — e vão para o mesmo ponto do campo de corpos, à direita de Ezequiel)
    const C = V3(VX - 2.0, 0.9, -11.5), qc = proj(C.x, C.y, C.z), naBorda = (xn, yn, yPl) => { const P = V3(xn, yn, 0.5).unproject(cam), d = P.sub(cam.position).normalize(), k = (yPl - cam.position.y) / d.y; return cam.position.clone().addScaledVector(d, k); };
    const qz = (xn, yn) => { const P = V3(xn, yn, qc[2]).unproject(cam); return P; };
    corrente(t, qz(-1.25, qc[1]), C, 49.3, C8[20], 0);    // da ESQUERDA
    corrente(t, qz(1.25, qc[1]), C, 49.35, C8[20], 1);    // da DIREITA
    corrente(t, qz(qc[0], 1.25), C, 49.4, C8[20], 2);     // do ALTO
    corrente(t, naBorda(qc[0], -1.15, 0.5), C, 49.45, C8[20], 3);   // de BAIXO (rente ao chão)
    _ventoChave = { a: 49.68, b: 51.04 };
  } else if (t < C8[21]) {
    // ——— 21 · "e ezequiel obedece de novo.": Ezequiel de perto (≥ 40%), FALA ao vento, a palma aberta para cima estendida (à direita); o vento passa atrás dele ———
    _cena = '21 obedece'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZ_P, C8[20], C8[21], 20, 23, 3.6, 3.4, 1.3, 36, 0.05);
    EZ({ e: fN(52.40, 54.04), look: 0.45, cabeca: 3, ergue: 0.14, ...FALA_D178 }); _falam.push('ezequiel');
    { const P = cards.ezequiel.m.position, R = camR(), Bk = atras(V3(P.x, 0, P.z), 1.6); rajada(t, Bk.clone().addScaledVector(R, -2.6).setY(2.3), Bk.clone().addScaledVector(R, 2.6).setY(2.0), 52.3, C8[21], 6, 0.9, 0.3, 1.2, 31); }
  } else if (t < C8[22]) {
    // ——— 22 · "pronto, o espírito entra neles,": do alto: o vento DESCE e ENTRA em cada corpo de luz (cada risco termina no peito de um corpo) e eles ACENDEM ———
    _cena = '22 entra'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 3.6, 0.3, -8.0]; if (TESTE === 'corpoCabeca') { const a0 = [VX - 4.42, -0.64, -8.65]; camMove(t, C8[21], C8[22], pos(a0, -52, 6.13, 5.14), pos(a0, -51, 6.05, 5.14), a0, a0, 40); } else camAt(pos(al, 60, 6.0, 3.6), al, 44);   // [r7] de LADO: o corpo de luz 4 deitado, inteiro e comprido (cabeça, braços e pernas) em PRIMEIRO PLANO (do lado da cabeça, como na r4–r6, ele lia como 'mão espalmada'), e Ezequiel atrás dele, no alto; é o MESMO corpo que levanta no 23a. (r4) nenhum corpo acima da cabeça dele (o vão é de 62% da largura; antes uma silhueta ficava a ~1% do capuz e, com r2, nenhum corpo ficava no quadro: CO2 0%); o vento que ENTRA no peito do corpo se vê grande
    EZ({ e: t < 54.7 ? 'serenoN' : 'perplexo', look: 0.45, cabeca: 3, ergue: 0.14 * (1 - ease(t, 54.3, 54.8)), queixo: 0.12 * ease(t, 54.3, 54.8), ...angCaminho(FALA_D178, SOLTO_O, ease(t, 54.25, 54.75)) });   // (a palma do 21 desce DENTRO do plano: regra 81)
    _ventoEntra = true;
    _corposChave = { a: 55.5, b: 56.3, min: 0.12 };
  } else if (t < C8[23]) {
    // ——— 23a · "eles vivem e levantam": de PERTO, de frente: os corpos de luz da fileira da FRENTE respiram (56,80) e LEVANTAM do chão (57,06–57,91: giram em torno
    //      dos pés até ficar DE PÉ; o topo sobe ≥ 15% da tela: regra 63, LV1); Ezequiel, ao lado, maravilhado ———
    _cena = '23a levantam'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [VX - 2.6, 0.55, -7.5]; camAt(pos(al, 29, 5.5, 1.95), al, 46);   // [r7] o corpo 4 (fileira 1), grande, à direita, sem encostar em Ezequiel (inteiro, à esquerda)
    EZ({ e: t < 57.4 ? 'perplexo' : 'alegre', look: 0.45, cabeca: 3, ergue: 0.1 * ease(t, 57.4, 57.9) });
    _corposChave = { a: 57.36, b: C8[23], min: 0.12, levanta: true };
  } else if (t < C8[24]) {
    // ——— 23b · "de pé, (virando)": mais ABERTO: os corpos de luz já DE PÉ, cada um com vão próprio (CC1/CC2), e Ezequiel INTEIRO, sorrindo ———
    _cena = '23b de pé'; _foco = ['ezequiel']; _alt = 0.25;
    const VELHO23 = TESTE === 'corpoCorpo';   // (o caso corpoCorpo volta à câmera REPROVADA da r4, onde 3 silhuetas se fundiam, e desliga a escolha CC1/CC2: a AUDIT precisa acusar)
    const al = VELHO23 ? [VX - 3.30, -0.71, -6.70] : [VX - 3.8, 0.4, -9.0]; if (VELHO23) camAt(pos(al, -7, 7.3, 2.5), al, 40); else camAt(pos(al, -6, 8, 2.2), al, 44);
    EZ({ e: 'alegre', look: 0.45, cabeca: 3, ergue: 0.1 });
    _corposChave = { a: 57.96, b: 58.88, min: 0.12, levanta: true };
  } else if (t < C8[25]) {
    // ——— 24 · "virando um exército enorme.": do alto, aberto: no lugar de cada corpo de luz, uma PESSOA de pé (25, em 7 fileiras desencontradas), a luz deles ainda
    //      brilhando ATRÁS de cada um e se apagando; alegres; Ezequiel na frente, à esquerda. Nenhuma arma: o "exército" é a multidão viva ———
    _cena = '24 exercito'; _foco = ['cort1', 'pv2']; _alt = 0.25; _grupo = { nome: 'o exército', ks: ['cort1', 'pv2'], n: 2 };
    if (TESTE === 'pisaCabeca') { const a0 = [VX, 1.0, -3.2]; camMove(t, C8[24], C8[25], pos(a0, 4, 7.5, 3.5), pos(a0, 5, 7.4, 3.5), a0, a0, 38); }   // (o caso de teste da PB1: a câmera reprovada na revisão 3, am1 'em pé' na cabeça de pv3)
    else { const al = [VX, 1.4, -4.8]; camMove(t, C8[24], C8[25], pos(al, -2.5, 8.6, 4.4), pos(al, -1.5, 8.5, 4.4), al, al, 36.5); }   // [r8] mais alta e mais longe: entre a barra/os pés de um e a cabeça do outro sempre há areia (PB1), as cabeças do fundo longe do topo
    exercito({}, { e: 'alegre', look: -0.2, cabeca: -2, ergue: 0.1 });
    EZ({ e: 'alegre', look: 0.45, cabeca: 3, ergue: 0.1 });   // (fora do quadro, à esquerda: continua no lugar dele)
    { const o = 1 - ease(t, 58.95, 60.15); if (o > 0.01) ARMY_K.forEach(k => brilhoAtras(k, o)); }
    _exercito178 = true;
  } else if (t < C8[26]) {
    // ——— 25 · "aí deus fecha a fofoca explicando:": Ezequiel de meio corpo, o exército atrás dele, a LUZ do Senhor no fundo, que fala ———
    _cena = '25 explicando'; _foco = ['ezequiel']; _alt = 0.40; _prot = 'ezequiel';
    closeA(EZ_P, C8[25], C8[26], 176, 174, 3.6, 3.4, 1.3, 36, 0.95);   // [178] do NORTE para o sul: o exército fica fora do quadro (atrás e ao lado da câmera)
    EZ({ e: 'alegre', look: -0.45, cabeca: -3, ergue: 0.16 });   // (a mesma expressão do fim do 24: nenhum salto no corte, regra 81)
    exercito({}, { e: 'serenoN', look: 0.3, cabeca: 2 });
    contraluz178('ezequiel', 2.2, -1); luzV(); luzVe(C8[25], 99);
  } else if (t < C8[27]) {
    // ——— 26 · "'esses ossos são a casa de israel,": três do exército de perto (a fileira da frente): a CASA DE ISRAEL, serenos, olhando para a luz ———
    _cena = '26 israel'; _foco = ['cort1', 'pv2']; _alt = 0.25; _grupo = { nome: 'a casa de israel', ks: ['cort1', 'pv2'], n: 2 };
    const al = [VX, 1.0, -3.16]; camMove(t, C8[26], C8[27], pos(al, 14, 7.0, 3.6), pos(al, 12, 6.85, 3.6), al, al, 38);
    exercito({ a1: { e: 'alegre' } }, { e: 'serenoN', look: 0.35, cabeca: 2, ergue: 0.1 });   // [r7] a1 tem cílios: com 'serenoN' ela lia como cenho franzido (o P_ já troca esse caso por 'alegre'; o exército não trocava)
  } else if (t < C8[28]) {
    // ——— 27 · "que tá dizendo que a esperança acabou;": os mesmos três, de outro ângulo: o que eles DIZIAM — pv2 fala, triste, balançando a cabeça devagar (não);
    //      os outros baixam o rosto, tristes (sem raiva, sem choro) ———
    _cena = '27 esperanca'; _foco = ['pv2']; _alt = 0.40; _prot = 'pv2';   // [178] close de pv2: quem diz que a esperança acabou (triste, sem raiva); o par já foi mostrado no 26
    closeA(ARMY.pv2, C8[27], C8[28], 38, 36, 3.6, 3.4, 1.3, 36, 0.05);
    const kq = ease(t, 65.6, 66.1);
    exercito({ pv2: { e: t < 65.73 ? 'serenoN' : fT2(65.73, 67.52), look: 0.2, cabeca: 1, queixo: 0.14 * kq, nega: 5 * Math.sin((t - 66.3) * 9) * pulso(t, 66.3, 0.9) }, cort1: { e: t < 65.7 ? 'serenoN' : 'sad', look: 0.2, cabeca: 1, queixo: 0.2 * kq } }, { e: 'serenoN', look: 0.3, cabeca: 2 });
    if (t >= 65.73) _falam.push('pv2');
    _triste178 = { ks: ['cort1', 'pv2'], desde: 65.9 };
  } else if (t < C8[29]) {
    // ——— 28 · "eu vou abrir as sepulturas,": a ROCHA: a PEDRA REDONDA da porta ROLA para a direita (67,84–68,6) e a porta se abre CHEIA DE LUZ (nenhum corpo); a poça de
    //      luz no chão; Ezequiel, à esquerda, olha ———
    _cena = '28 abrir'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [ROCHA_X + 0.75, 0.8, ROCHA_F + 3.75]; camAt(pos(al, -5.19, 8.284, 2.7), al, 42);   // [178] do alto: Ezequiel na frente, embaixo; a pedra e a porta acima dele, inteiras
    const kr = ease(t, 67.84, 68.6);
    pedraEm(kr); _rola178 = { k: kr, a: 67.84, b: 68.6 };
    EZ({ e: t < 68.0 ? 'serenoN' : 'perplexo', look: 0.3, cabeca: 2, ergue: 0.12 * ease(t, 68.0, 68.5) }, EZ_S);
    portaLuz(ease(t, 68.0, 68.6));
  } else if (t < C8[30]) {
    // ——— 29 · "trazer vocês de volta pra sua terra": câmera FIXA: a casa de Israel SAI da porta de luz e ANDA para a DIREITA, para a TERRA verde e a aldeia
    //      (≥ 1/3 da largura: regras 10/38) ———
    _cena = '29 volta'; _foco = ['pv2', 'am2']; _alt = 0.25; _grupo = { nome: 'vocês', ks: ['pv2', 'am2'], n: 2 }; _dirKey = 'volta';
    const al = VELHO29 ? [ROCHA_X + 4.62, 1.0, ROCHA_F + 2.377] : [ROCHA_X + 4.3832, 1.0, ROCHA_F + 2.2226]; camAt(pos(al, VELHO29 ? -34 : -32.2, 9.0, 1.0), al, VELHO29 ? 36 : 37.5);   // [r5] a câmera gira 1,8° para a esquerda e abre 1,5° (FOV 37,5): a QUINA da rocha (x = +9 m) sai do quadro pela direita e a parede cobre a borda inteira (antes a quina ficava a 1,7% da borda: uma tira de céu e capim, ~20 px, separada por uma linha escura); o trajeto andou 0,28 m para a esquerda (mesma posição na tela); a pedra continua fora do quadro, à esquerda
       // [r4] de frente-ESQUERDA, na altura dos olhos: a porta de luz e a pedra ficam à esquerda, FORA do quadro (nunca atrás de uma cabeça: LZ2/LZ3/LZ4; a pedra inteira fora, nada fatiado na borda); os dois inteiros, ≥ 27% da altura, andando ≥ 1/3 da largura (antes 19%, pv2 cortado)   // [r2] câmera ALTA: as cabeças ficam sobre a parede de rocha, acima da porta e da pedra   // (de frente-direita: Ezequiel, lá na frente à esquerda, fica fora do quadro)
    pedraEm(1); portaLuz(1);
    const q = lin(69.2, 2.0), anda = q > 0 && q < 1;
    const [a29, b29] = TESTE === 'portaCabeca' ? [[ROCHA_X - 0.2, ROCHA_F + 2.0], [ROCHA_X + 0.2, ROCHA_F + 2.1]] : TESTE === 'pedraCabeca' ? [PEDRA29, PEDRA29] : VELHO29 ? [A29_V, B29_V] : [A29, B29];   // (os casos de teste: o grupo diante da porta / da borda da pedra)
    const Q = { am2: [lerp(a29[0], b29[0], q), lerp(a29[1], b29[1], q)], pv2: [lerp(a29[0], b29[0], q) - D29[0], lerp(a29[1], b29[1], q) + D29[1]] };
    P_('am2', ...Q.am2, { e: 'alegre', look: 0.45, cabeca: 2, ...(anda ? passo(t, 6.2) : {}) });
    P_('pv2', ...Q.pv2, { e: 'alegre', look: 0.45, cabeca: 2, ...(anda ? passo(t, 6.2, 1.3) : {}) });
    _partida = { am2: proj(Q.am2[0], 1.0, Q.am2[1])[0], pv2: proj(Q.pv2[0], 1.0, Q.pv2[1])[0] };
  } else if (t < C8[31]) {
    // ——— 30 · "e pôr meu espírito em vocês'": pv2 de perto (≥ 40%), a TERRA verde e a aldeia atrás; o VENTO passa em volta dele (atrás, sem tocar o rosto) e a luz chega
    //      por TRÁS (contraluz: regras 13/194); ele ERGUE o rosto, sereno, de olhos abertos ———
    _cena = '30 espirito'; _foco = ['pv2']; _alt = 0.40; _prot = 'pv2';
    const Q = [B29[0] - D29[0], B29[1] + D29[1]]; closeA(Q,   /* [r4] onde o 29 termina (pv2 no fim da caminhada) */ C8[30], C8[31], -90, -86, 3.6, 3.4, 1.25, 36, 0.05);   // [r4] de OESTE: atrás dele só a terra verde e o céu (antes a parede de rocha marrom enchia o fundo e o ceu.mjs acusava 23 faixas)
    const ku = ease(t, 71.6, 72.2);
    P_('pv2', Q[0], Q[1], { e: t < 72.0 ? 'alegre' : 'serenoN', look: 0.5, cabeca: 3, ergue: 0.1 + 0.14 * ku });
    contraluz178('pv2', 0.95 * ease(t, 71.5, 72.2), -1);   // [r3] o brilho do lado esquerdo da tela, sobre a terra, longe do céu (o lado direito deixava o topo do céu cinza)
    { const P = cards.pv2.m.position, R = camR(), Bk = atras(V3(P.x, 0, P.z), 1.4); rajada(t, Bk.clone().addScaledVector(R, -2.4).setY(0.9), Bk.clone().addScaledVector(R, 2.4).setY(1.3), 71.4, C8[31], 7, 0.9, 0.3, 1.2, 41); }
    _ergue178 = { k: 'pv2', desde: 72.2 };
  } else if (t < C8[32]) {
    // ——— 31 · "— e fica aquela sensação de que o fim, às vezes,": de volta ao vale: Ezequiel de meio corpo, sereno, o exército vivo atrás, a luz no fundo ———
    _cena = '31 fim'; _foco = ['ezequiel']; _alt = 0.30;
    const al = [EZ_P[0], 1.5, EZ_P[1]]; camMove(t, C8[31], C8[32], pos(al, 178, 6.6, 0.3), pos(al, 175, 6.4, 0.3), al, al, 38);   // [178] do NORTE para o sul (o exército fora do quadro)
    EZ({ e: 'serenoN', look: 0.4, cabeca: 2 });
    exercito({}, { e: 'serenoN', look: -0.2, cabeca: -1 });
  } else {
    // ——— 32 · "era só silêncio antes do recomeço.": baixo, perto do chão seco: um BROTO verde nasce junto dos pés de Ezequiel (cresce em "recomeço", 78,80);
    //      ele olha para o broto e sorri ———
    _cena = '32 recomeco'; _foco = ['ezequiel']; _alt = 0.25;
    const al = [BROTO_P[0], 0.85, BROTO_P[1] + 0.6]; camAt(pos(al, 180, 3.4, 0.15), al, 42);   // [178] baixo, do NORTE: o broto na frente (≥ 10% da altura), Ezequiel inteiro atrás dele
    const kb = ease(t, 78.6, 79.4), ko = ease(t, 77.5, 78.0);
    EZ({ e: t < 78.9 ? 'serenoN' : 'alegre', look: lerp(0.3, -0.2, ko), cabeca: lerp(2, -2, ko), queixo: 0.24 * ko });
    BROTO_G.visible = kb > 0.001; BROTO_G.position.set(BROTO_P[0], 0.03, BROTO_P[1]); BROTO_G.scale.setScalar(Math.max(0.001, kb));
    _broto178 = { k: kb, a: 78.8 };
    exercito({}, { e: 'serenoN', look: -0.2, cabeca: -1 });
  }
  // [178 · regra 61] o VALE: a luz do Senhor fica NO MESMO LUGAR em todos os planos do vale (a coluna só quando o eixo dela entra no quadro); os ossos até a pele cobri-los;
  //   os corpos de luz de 41,1 s até virarem gente (58,9 s)
  if (vale) { if (!luzFeita) luzV();
    if (t < OSSO_FIM) ossos(t, _ondas178 ? 0.35 * pulso(t, 24.1, 1.0) : 0);
    if (t >= 41.1 && t < C8[24]) corpos(t);
    if (_ventoEntra) corpos178Vento(t); }
