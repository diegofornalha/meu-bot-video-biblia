  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  // [149] Lucas 5,1–11 — A PESCA MARAVILHOSA, planificada pelos tempos CONFERIDOS (partes/tempos_149.json) da narração 146_pesca-maravilhosa (65,35 s)
  const AGUA_T = '#5a88c8';
  // quase afundando: o casco desce AF (a borda livre vai de 0,58 a ~0,37 m: 64%) e, cheio, quase não balança (MAR_F): o convés fica 1 a 2 cm acima da água
  const AF = 0.215, MAR_F = 0.12;   // a cor do lago: UMA só (de manhã, o mesmo lugar e a mesma hora em todos os planos: regra 160)
  const B1S = [LX + 2.0, SH - 1.25], B1F = [LX + 2.0, SH - 3.0];   // o barco de Simão na BEIRA (01–05) e já afastado da terra (06–08)
  const B2X = XN, B2Z = ZN - 2.6, B2T = LX - 3.6;   // B2T: onde o 2º barco encosta na praia (à esquerda do de Simão, 5,6 m)   // o 2º barco ao lado do de Simão, na água funda (do lado do lago)
  // quem está no barco: NO_BARCO (dx, dz) → [x, z, y do convés]; p = poses
  const tripula = (p, ks = Object.keys(NO_BARCO)) => { for (const k of ks) { const L0 = noBarco(k); P_(k, L0[0], L0[1], { ...(p[k] || {}) }, L0[2]); } return new Set(ks); };
  const tripula2 = (p, ks = Object.keys(NO_BARCO2)) => { for (const k of ks) { const L0 = noBarco2(k); P_(k, L0[0], L0[1], { ...(p[k] || {}) }, L0[2]); } return new Set(ks); };
  const POVO2 = { a1: [LX + 1.9, SH + 1.7], velho: [LX + 2.6, SH + 2.0], a2: [LX + 3.3, SH + 1.6], a3: [LX + 4.0, SH + 2.0] };   // o povo na areia (07–07b, 22b)
  // os PINGOS da rede lavada: gotas que caem do fundo da malha desenhada até a água (função pura de t), com um anel onde caem
  const pingos = (k, t, n, ph) => { const po = _pose[k]; if (!po || !po.rede) return; const hl = bracoPos(po.arms, -1).mao, hr = bracoPos(po.arms, 1).mao, f = Math.max(hl[1], hr[1]) + (po.redeFundo ?? 230) + 20;
    for (let i = 0; i < n; i++) { const m = RESP[_ri2++]; if (!m) return; const per = 0.55, u = ((t + ph + i * per / n) % per) / per, P0 = poseCartao(k, (hl[0] + hr[0]) / 2 + (i - (n - 1) / 2) * 34, f), y = P0.y * (1 - u * u);
      m.visible = true; m.position.set(P0.x, Math.max(0.01, y), P0.z + 0.02); m.scale.set(1.1, 1.9, 1.1); m.updateMatrixWorld(); if (u > 0.85) anel(P0.x, P0.z, t, t - (u - 0.85) * per, 0.25, 0.6); } };
  let _ri2 = 0;
  // os peixes que SALTAM em volta da rede (054: arcos curtos e baixos, quase deitados, nunca em pé; respingo na saída e na volta)
  const saltos = (t, C, t0, t1, n = 12) => SALTA.slice(0, n).forEach((f, i) => { const per = 0.62, ph = rnd(i * 3.1) * 1.4, tt = t - t0 - ph; if (tt < 0 || t > t1) return; const u = (tt % 1.4) / per; if (u > 1) return;
    const a = rnd(i * 7.3) * 6.28, r0 = 1.4 + rnd(i * 2.2) * 0.6, r1 = r0 + 0.5, cx = C.x + Math.cos(a) * lerp(r0, r1, u), cz = C.z + Math.sin(a) * lerp(r0, r1, u) * 0.7;
    f.visible = true; f.scale.setScalar(0.55); f.position.set(cx, Math.sin(u * Math.PI) * 0.7, cz); f.rotation.set(0, -a, (0.5 - u) * 0.8); f.updateMatrixWorld();
    salpico(cx, 0, cz, clamp(u / 0.3), 0.5, 4); });
  const C_REDE = () => V3(XN - 0.35, 0, ZN - 2.25);   // onde a rede cai: do lado do LAGO (−z), à frente do barco de Simão (as câmeras 12–14 olham dali para a praia)
  if (t < 2.68) {
    // ——— 01 · "simão tá só o pó depois de pescar a noite inteira": o barco de Simão na BEIRA, de manhã cedo; Simão e André no barco, cansados (tristes), Simão segura a
    //      REDE VAZIA pendurada entre as mãos (p.rede de 054); a câmera chega devagar ———
    _cena = '01 cansados'; _foco = ['pedro', 'd1']; _alt = 0.25; _prot = 'pedro';
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1S, t, 0.1);
    const al = [B1S[0] + 0.25, 1.05, B1S[1]]; camMove(t, 0, 2.68, pos(al, -12, 7.6, 0.9), pos(al, -12, 7.0, 0.8), al, al, 38);
    tripula({ pedro: { e: 'sad', look: 0.2, ...REDE_B }, d1: { e: 'sad', look: -0.3, queixo: 0.12, ...BORDA } });
  } else if (t < 4.11) {
    // ——— 01b · "e voltar de MÃOS VAZIAS,": Simão de perto; em "mãos" (3,28) ERGUE a rede aberta à frente do peito: a malha VAZIA, nada dentro; em "vazias" balança a cabeça ———
    _cena = '01b vazias'; _foco = ['pedro']; _alt = 0.40;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1S, t, 0.1);
    const Pp = noBarco('pedro'); closeA([Pp[0] + 0.05, Pp[1]], 2.68, 4.11, -12, -9, 3.9, 3.6, Pp[2] + 1.1, 36, 0.0);
    const k = ease(t, 3.10, 3.55), nega = 9 * Math.sin((t - 3.62) * 11) * ease(t, 3.6, 3.7) * (1 - ease(t, 3.92, 4.05));
    tripula({ pedro: { e: 'sad', look: 0.2, nega, ...redeK(REDE_B, REDE_ALTA, k) } }, ['pedro']);
  } else if (t < 7.80) {
    // ——— 02 · "ali na beira do lago, LAVANDO as redes e tentando aceitar o fracasso.": Simão e André na BEIRA, com os pés na água rasa, LAVAM as redes: sacodem a malha
    //      para cima e para baixo e ela PINGA (gotas e anéis na água); em "fracasso" Simão para e baixa a cabeça ———
    _cena = '02 lavando'; _foco = ['pedro', 'd1']; _alt = 0.30;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1S, t, 0.1);
    const PL = [LX - 4.15, SH - 0.25], AL = [LX - 3.25, SH - 0.3], al = [LX - 3.7, 1.0, SH - 0.27];   // (3,5 m à esquerda do barco: o casco nunca encosta nas cabeças)
    camMove(t, 4.11, 7.80, pos(al, -16, 6.3, 0.4), pos(al, -14, 6.0, 0.35), al, al, 38);
    const kl = 1 - ease(t, 6.3, 6.7), kq = ease(t, 6.5, 7.0);
    P_('pedro', ...PL, { e: 'sad', look: 0.3, queixo: 0.15 * kq, ...LAVA(t, kl) });
    P_('d1', ...AL, { e: 'sad', look: -0.3, ...LAVA(t + 0.21, 1) });
    _ri2 = 0; pingos('pedro', t, 3, 0); pingos('d1', t, 3, 0.2);
  } else if (t < 8.66) {
    // ——— 03 · "JESUS CHEGA": câmera FIXA na areia: Jesus ENTRA andando da esquerda para a direita (≥ 1/3 da largura: regras 10/38), o lago e o barco atrás ———
    _cena = '03 chega'; _foco = ['jesus']; _alt = 0.30; _prot = 'jesus';
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1S, t, 0.1);
    const zj = SH + 1.3, x = LX - 4.45 + 1.15 * (t - 7.80), al = [LX - 4.1, 0.95, zj]; camAt(pos(al, 0, 6.4, 0.25), al, 38);
    P_('jesus', x, zj, { e: 'serenoN', look: 0.3, ...passo(t, 8.6) });
    _partida = { jesus: proj(x, 1.0, zj)[0] };
  } else if (t < 10.45) {
    // ——— 03b · "e a MULTIDÃO APERTA tanto pra ouvir": de lado (o lago à direita): Jesus na beira; o povo vem chegando e APERTA: os três dão um passo para cima dele
    //      (de 1,5 m para 0,8 m), e Jesus recua um passo para a água ———
    _cena = '03b aperta'; _foco = ['jesus', 'a1', 'velho', 'a2']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const ka = ease(t, 8.95, 9.75), kj = ease(t, 9.35, 9.95), X0 = LX - 3.7, J = [X0, SH + 0.35 - 0.3 * kj];
    const al = [X0, 0.95, SH + 1.5]; camAt(pos(al, 75, 9.0, 0.3), al, 38);   // de lado (o lago à direita): o povo enfileirado na tela à esquerda, Jesus na beira à direita
    const M = { a1: [X0 + 0.3, SH + 1.45 - 0.55 * ka], velho: [X0 - 0.2, SH + 2.05 - 0.55 * ka], a2: [X0 + 0.1, SH + 2.65 - 0.55 * ka] };
    P_('jesus', ...J, { e: 'serenoN', look: -0.4, ...(kj > 0 && kj < 1 ? passo(t, 7) : {}) });
    const andam = ka > 0 && ka < 1;
    grp(M, { a1: { e: 'alegre', look: 0.4, ...(andam ? passo(t, 7) : {}) }, velho: { e: 'alegre', look: 0.45, ...(andam ? passo(t, 7, 1.3) : {}) }, a2: { e: 'alegre', look: 0.5, ...(andam ? passo(t, 7, 2.1) : {}) } });
    _grupo = { nome: 'a multidão', ks: ['a1', 'velho', 'a2'], n: 3 }; _aperta = { ks: ['a1', 'velho', 'a2'], alvo: 'jesus', a: 8.95, b: 9.75 };
  } else if (t < 11.50) {
    // ——— 04 · "que ele OLHA os barcos,": Jesus de perto; em "olha" (10,65) a cabeça e as pupilas VIRAM para a direita (para os barcos, fora do quadro: regra 131) ———
    _cena = '04 olha'; _foco = ['jesus']; _alt = 0.40;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const J = [LX - 3.7, SH + 0.05]; closeA(J, 10.45, 11.50, -6, -4, 3.4, 3.2, 1.3, 34, 0.0);
    const kl = ease(t, 10.62, 11.0);
    P_('jesus', ...J, { e: 'serenoN', look: lerp(-0.2, 0.7, kl), cabeca: 6 * kl });
    _olhar = { k: 'jesus', lado: 1, a: 10.6, b: 11.02 };
  } else if (t < 13.30) {
    // ——— 05 · "ENTRA bem no do simão e MANDA:": câmera FIXA: Jesus PASSA por cima da borda e entra no barco de Simão (o pé sempre numa superfície: regra 17);
    //      Simão e André já estão nele; em "manda" (12,82) Jesus abre a palma para Simão ———
    _cena = '05 entra'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1S, t, 0.1);
    NO_BARCO.jesus = [-1.0, 0.0];
    const al = [B1S[0] - 0.15, 1.0, B1S[1] + 0.35]; camAt(pos(al, -10, 7.2, 0.5), al, 38);
    const [dx, dz] = NO_BARCO.jesus, q = ease(t, 11.58, 12.48), x0 = B1S[0] + dx - 0.15, z0 = SH + 0.45;
    const xw = lerp(x0, B1S[0] + dx, q), zw = lerp(z0, B1S[1] + dz, q), yw = q <= 0 ? 0 : lerp(0, deckY(dx, dz), q) + 0.6 * Math.sin(Math.PI * q);
    P_('jesus', xw, zw, { e: 'serenoN', look: 0.5, ...gestoP(SOLTO_O, FALA_JD, ease(t, 12.7, 13.15)) }, yw);
    tripula({ pedro: { e: 'serenoN', look: -0.4, ...REDE_B }, d1: { e: 'serenoN', look: -0.5, ...BORDA } }, ['pedro', 'd1']);
    if (q > 0 && q < 1) _passa = ['jesus'];
  } else if (t < 14.96) {
    // ——— 05b · "'AFASTA um pouco da terra',": câmera FIXA de 3/4: Jesus fala com a palma para o lago; André REMA (p.remo) e o barco se AFASTA da terra
    //      (vai para o fundo e para a direita da tela) ———
    _cena = '05b afasta'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const ka = ease(t, 13.75, 14.95), bz = lerp(B1S[1], B1F[1], ka); barcoEm(B1S[0], bz, t, 0.15);
    NO_BARCO.jesus = [-1.0, 0.0];
    const al = [B1S[0] - 0.1, 0.95, (B1S[1] + B1F[1]) / 2]; camAt(pos(al, 45, 9.0, 0.4), al, 38);
    tripula({ jesus: { e: fC(13.38, 14.60), look: 0.5, ...FALA_JD }, pedro: { e: 'serenoN', look: -0.4, ...REDE_B }, d1: { e: 'serenoN', look: -0.3, ...REMA2(t) } });
    if (t > 13.38 && t < 14.6) _falam.push('jesus');
    _partida = { barco: proj(B1S[0], 1.0, bz)[0] };
  } else if (t < 16.40) {
    // ——— 06 · "e fica ENSINANDO dali,": Jesus de perto, em pé no barco (do lado do lago: a praia com o povo atrás), fala com a palma para cima, para o povo ———
    _cena = '06 ensina'; _foco = ['jesus']; _alt = 0.40;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1F, t, 0.12);
    NO_BARCO.jesus = [-1.0, 0.0];
    const Jp = noBarco('jesus'); closeA([Jp[0], Jp[1] + 0.2], 14.96, 16.40, 262, 258, 3.6, 3.4, Jp[2] + 1.15, 34, 0.25);   // de lado: a praia (o povo) fica à direita, fora do quadro (regra 131)
    tripula({ jesus: { e: fC(15.16, 16.32), look: 0.5, cabeca: 3, ...FALA_JD } }, ['jesus']); _falam.push('jesus');
    grp(POVO2, { a1: { e: 'alegre' }, velho: { e: 'alegre' }, a2: { e: 'alegre' }, a3: { e: 'alegre' } });
  } else if (t < 18.30) {
    // ——— 06b · "como se fosse a coisa mais normal do mundo.": plano GERAL de lugar: o barco perto da beira, Jesus em pé ensinando e o povo na areia, ouvindo (ninguém reage) ———
    _cena = '06b geral'; _foco = ['jesus']; _alt = 0.12;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1F, t, 0.12);
    NO_BARCO.jesus = [-1.0, 0.0];
    const al = [LX + 2.4, 0.9, SH - 0.6]; camMove(t, 16.40, 18.30, pos(al, 195, 8.2, 4.5), pos(al, 194, 7.9, 4.4), al, al, 40);   // do lago, alto: o barco embaixo e o povo na areia em cima (ninguém na frente de ninguém)
    tripula({ jesus: { e: fC(16.42, 18.08), look: 0, ...FALA_JD }, pedro: { e: 'serenoN', look: 0, ...REDE_B }, d1: { e: 'serenoN', look: 0, ...BORDA } }); _falam.push('jesus');
    grp(POVO2, { a1: { e: 'alegre', look: 0.3 }, velho: { e: 'alegre', look: 0.2 }, a2: { e: 'alegre', look: 0 }, a3: { e: 'alegre', look: -0.1 } });
    _grupo = { nome: 'o povo', ks: ['a1', 'velho', 'a2', 'a3'], n: 4, geral: 'de longe (plano de lugar: o barco e o povo ouvindo, sem verbo)' };
  } else if (t < 20.70) {
    // ——— 07 · "quando ele termina, VIRA pro simão e solta:": Jesus e Simão no barco; em "vira" (19,36) Jesus vira a cabeça e as pupilas para Simão (à direita: regra 131) ———
    _cena = '07 vira'; _foco = ['jesus', 'pedro']; _alt = 0.30;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1F, t, 0.12);
    NO_BARCO.jesus = [-1.0, 0.0];
    const al = [B1F[0] - 0.45, 1.3, B1F[1]]; camAt(pos(al, -8, 5.6, 0.2), al, 36);
    const kv = ease(t, 19.3, 19.72);
    tripula({ jesus: { e: 'serenoN', look: lerp(-0.4, 0.7, kv), cabeca: lerp(-2, 5, kv) }, pedro: { e: 'serenoN', look: -0.5, ...REDE_B } }, ['jesus', 'pedro']);
    _olhar = { k: 'jesus', lado: 1, a: 19.28, b: 19.75 };
  } else if (t < 22.85) {
    // ——— 08 · "'vai pra água funda e JOGA as redes'": Jesus de perto; fala calmo e ESTENDE a mão direita, palma para cima, para o fundo do lago ———
    _cena = '08 joga'; _foco = ['jesus']; _alt = 0.40;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1F, t, 0.12);
    NO_BARCO.jesus = [-1.0, 0.0];
    const Jp = noBarco('jesus'); closeA([Jp[0] + 0.18, Jp[1]], 20.70, 22.85, 8, 6, 3.9, 3.7, Jp[2] + 1.15, 34, 0.0);   // (Jesus à esquerda: o braço estendido cabe)
    tripula({ jesus: { e: fC(20.80, 22.50), look: 0.5, cabeca: 3, ...gestoP(SOLTO_O, VAI_JD, ease(t, 20.95, 21.4)) } }, ['jesus']); _falam.push('jesus');
  } else if (t < 27.25) {
    // ——— 09 · "e simão fica tipo: 'mestre, a gente tentou a noite toda e NADA…": Simão de perto, cansado (triste), com a rede vazia nas mãos; em "nada" balança a cabeça ———
    _cena = '09 mestre'; _foco = ['pedro']; _alt = 0.40;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1F, t, 0.12);
    const Pp = noBarco('pedro'); closeA([Pp[0], Pp[1]], 22.85, 27.25, -10, -7, 3.7, 3.4, Pp[2] + 1.15, 34, 0.0);
    const nega = 9 * Math.sin((t - 26.42) * 11) * ease(t, 26.4, 26.5) * (1 - ease(t, 26.82, 26.98));
    tripula({ pedro: { e: fT(24.26, 26.76), look: -0.45, nega, ...REDE_B } }, ['pedro']); if (t > 24.26 && t < 26.76) _falam.push('pedro');
  } else if (t < 29.95) {
    // ——— 10 · "mas já que tu tá dizendo, EU VOU'.": Simão e André no barco, que já vai para o fundo (André REMA); Simão DECIDE: em "mas" o rosto fica sereno e, em
    //      "eu vou" (29,04), ele ERGUE a rede ao peito ———
    _cena = '10 eu vou'; _foco = ['pedro', 'd1']; _alt = 0.30;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const zb = lerp(B1F[1], B1F[1] - 2.2, clamp((t - 27.25) / 2.7)); barcoEm(B1F[0], zb, t, 0.2);
    const al = [B1F[0] + 0.25, 1.2, zb]; camAt(pos(al, -8, 5.8, 0.3), al, 38);
    const kr = ease(t, 28.95, 29.4);
    tripula({ pedro: { e: t < 27.45 ? 'sad' : fC(27.30, 29.38), look: -0.4, ...redeK(REDE_B, { ...REDE_ALTA, redeFundo: 200 }, kr) }, d1: { e: 'serenoN', look: -0.3, ...REMA2(t) } }, ['pedro', 'd1']);
    if (t > 27.3 && t < 29.38) _falam.push('pedro');
  } else if (t < 31.70) {
    // ——— 11 · "eles LANÇAM e do nada vem": a ÁGUA FUNDA (a praia lá atrás); Simão PREPARA o corpo e LANÇA a rede: na soltura (30,32) a rede desenhada sai das mãos e
    //      o DISCO de malha (054) voa abrindo e pousa na água (30,87), com respingo e anel; André olha; Jesus no barco ———
    _cena = '11 lanca'; _foco = ['pedro', 'd1']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(XN, ZN, t, 0.2);
    NO_BARCO.jesus = [-1.0, 0.0];
    const C = C_REDE(), al = [XN + 0.1, 0.9, ZN - 1.0]; camAt(pos(al, 186, 7.0, 1.3), al, 38);
    const prep = ease(t, 29.95, 30.28), SOLTA = 30.32, VOO = 0.55, voo = clamp((t - SOLTA) / VOO);
    const poseP = t < SOLTA ? { e: 'serenoN', look: 0.4, lean: -9 * prep, ...redeK(REDE_B, LANCA_PREP, prep) } : { e: 'serenoN', look: 0.6, lean: lerp(7, 0, ease(t, 30.7, 31.2)), ...reta(LANCA_PREP, LANCA_SOLTA, ease(t, SOLTA - 0.02, SOLTA + 0.14)) };
    tripula({ pedro: poseP, d1: { e: t < 30.5 ? 'serenoN' : 'perplexo', look: 0.6, ...BORDA }, jesus: { e: 'serenoN', look: 0.5 } });
    if (t >= SOLTA) { const b = bracoPos(LANCA_SOLTA, -1).mao, b2 = bracoPos(LANCA_SOLTA, 1).mao, P0 = poseCartao('pedro', (b[0] + b2[0]) / 2, (b[1] + b2[1]) / 2);
      DISCO.visible = true; DISCO.position.copy(arcoP(P0, V3(C.x, 0.02, C.z), voo, 0.7)); DISCO.scale.setScalar(lerp(0.22, 1.05, sm(voo))); DISCO.rotation.set(0, voo * 0.8, 0); DISCO.updateMatrixWorld(true);
      if (voo >= 1) { salpico(C.x, 0, C.z, (t - SOLTA - VOO) / 0.5, 1.0, 12); anel(C.x, C.z, t, SOLTA + VOO, 1.2, 0.8); } }
    _lanca = { k: 'pedro', obj: DISCO, solta: SOLTA, pousa: SOLTA + VOO }; _grupo = { nome: 'eles (Simão e André)', ks: ['pedro', 'd1'], n: 2 };
  } else if (t < 33.00) {
    // ——— 12 · "PEIXE DEMAIS,": a rede (o saco de malha de 054) SOBE da água ESTUFADA de peixes (regra 29: _transf) e os peixes SALTAM em volta; Simão e André
    //      PUXAM a corda, inclinados para trás ———
    _cena = '12 peixe'; _foco = ['pedro', 'd1']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(XN, ZN, t, 0.3);
    NO_BARCO.jesus = [-1.0, 0.0];
    const C = C_REDE(), al = [XN + 0.0, 0.85, ZN - 1.2]; camAt(pos(al, 184, 5.4, 0.25), al, 38);
    const ench = ease(t, 31.75, 32.6), sy = 0.15 + 0.6 * ench;
    SACO.visible = true; SACO.position.set(C.x, -0.05, C.z); SACO.scale.set(0.55 + 0.1 * ench, sy * 0.66, 0.55 + 0.1 * ench); SACO.rotation.set(0, 0, 0.04 * Math.sin(t * 5)); SACO_IN.visible = ench > 0.05; RASGO.visible = false; SACO.updateMatrixWorld(true);
    _transf = { nome: 'a rede cheia', objs: [SACO], P0: V3(C.x, -0.05 + 0.15 * 0.66, C.z), P: V3(C.x, -0.05 + sy * 0.66, C.z), naPalavra: t >= 31.80 && t <= 32.54, fim: t > 32.85 };
    saltos(t, C, 31.72, 33.0, 8);
    const puxa = Math.sin((t - 31.7) * 2 * Math.PI / 0.9) * ench, PX = PUXA;
    tripula({ pedro: { e: t < 32.0 ? 'perplexo' : 'choque', look: 0.5, lean: -6 - 4 * puxa, ...PX }, d1: { e: t < 32.1 ? 'perplexo' : 'choque', look: 0.4, lean: -6 - 4 * puxa, ...PX }, jesus: { e: 'serenoN', look: 0.5 } });
    { const po = _pose.pedro, h = bracoPos(po.arms, -1).mao, Hm = poseCartao('pedro', h[0], h[1]); corda(Hm, V3(C.x + 0.25, 0.1 + 0.3 * ench, C.z + 0.45)); segura('corda', 'pedro', -1, Hm, '#c8a060'); }
    _grupo = { nome: 'eles (Simão e André)', ks: ['pedro', 'd1'], n: 2 };
  } else if (t < 34.30) {
    // ——— 13 · "a rede começa a RASGAR,": baixo e perto do saco (054 "18b"): em "rasgar" (33,60) os fios grossos ARREBENTAM, o buraco abre e os peixes escapam por ele
    //      e caem na água; Simão no barco, atrás, com o rosto de choque ———
    _cena = '13 rasga'; _foco = ['pedro']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(XN, ZN, t, 0.3);
    NO_BARCO.jesus = [-1.0, 0.0];
    const C = C_REDE(), al = [C.x + 0.05, 0.85, (C.z + ZN) / 2]; camAt(pos(al, 182, 4.6, 0.15), al, 40);
    const rasga = ease(t, 33.55, 33.95);
    SACO.visible = true; SACO.position.set(C.x, -0.05, C.z); SACO.scale.set(0.65, 0.75 * 0.66, 0.65); SACO.rotation.set(0, 0, 0.04 * Math.sin(t * 5)); SACO_IN.visible = true; SACO.updateMatrixWorld(true);
    if (rasga > 0) { RASGO.visible = true; BURACO.position.set(0, 0.42, -0.93); BURACO.scale.set(0.04 + 0.2 * rasga, 0.04 + 0.22 * rasga, 1);
      FIOS.forEach((f, i) => { const sd = i % 2 ? 1 : -1, r = 0.06 + 0.34 * rasga; f.position.set(sd * r, 0.42 + (Math.floor(i / 2) - 1) * 0.16, -1.0); f.rotation.set(0, 0, sd * (0.3 + 1.0 * rasga)); }); SACO.updateMatrixWorld(true); }
    for (let i = 0; i < 6; i++) { const a = t - 33.75 - i * 0.09; if (a < 0 || a > 0.6) continue; const f = SALTA[6 + i], u = a / 0.6, x = C.x + (i - 2.5) * 0.08 * (1 + u), z = C.z - 0.62 - 0.6 * u;
      f.visible = true; f.position.set(x, 0.62 * 0.65 * 0.75 + Math.sin(u * Math.PI) * 0.25 - 0.3 * u, z); f.rotation.set(0, 0, 0.5 * (u - 0.5)); f.scale.setScalar(0.4); f.updateMatrixWorld(); if (u > 0.85) salpico(x, 0, z, (u - 0.85) / 0.15, 0.4, 4); }
    const PX = PUXA;
    tripula({ pedro: { e: 'choque', look: 0.4, lean: -6, ...PX }, d1: { e: 'choque', look: 0.4, lean: -6, ...PX } }, ['pedro', 'd1']);
    { const po = _pose.pedro, h = bracoPos(po.arms, -1).mao, Hm = poseCartao('pedro', h[0], h[1]); corda(Hm, V3(C.x + 0.25, 0.4, C.z + 0.45)); segura('corda', 'pedro', -1, Hm, '#c8a060'); }
    _obj = ['a rede', [SACO]]; _objMin = 0.10; _rasga = { a: 33.55, b: 33.95 };
  } else if (t < 35.75) {
    // ——— 14 · "e eles fazem SINAL pro outro barco": Simão e André, de perto, ERGUEM o braço direito na diagonal, longe da cabeça (o ESTENDE aprovado: nada de aceno)
    //      para o outro barco (à direita, lá longe na água) e chamam (olhos de choque, boca aberta: nunca sorriso, regra 36) ———
    _cena = '14 sinal'; _foco = ['pedro', 'd1']; _alt = 0.30;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(XN, ZN, t, 0.3); barco2Em(XN - 12, B2Z - 1.5, t, 0.3);
    const al = [XN + 0.25, 1.25, ZN]; camAt(pos(al, 190, 5.2, 0.2), al, 38);
    const ks = ease(t, 34.45, 34.85), ks2 = ease(t, 34.6, 35.0), PX = PUXA;
    tripula({ pedro: { e: fala(t, 34.9, 35.7, 'falaChoque', 'choque'), look: 0.7, cabeca: 4, ...reta(PX, SINAL, ks) }, d1: { e: fala(t, 35.0, 35.7, 'falaChoque', 'choque'), look: 0.7, cabeca: 4, ...reta(PX, SINAL, ks2) } }, ['pedro', 'd1']);
    tripula2({ d3: { e: 'serenoN', look: 0.4, ...BORDA }, d4: { e: 'serenoN', look: 0.4, ...BORDA } });
    if (t > 34.9) _falam.push('pedro', 'd1');
    _aponta2 = { ks: ['pedro', 'd1'], sd: 1, alvo: () => BARCO2.localToWorld(V3(0, DECK + 1.5, 0)), desde: 34.95 };
    _grupo = { nome: 'eles (Simão e André)', ks: ['pedro', 'd1'], n: 2 };
  } else if (t < 36.95) {
    // ——— 14b · "vir CORRENDO ajudar,": câmera FIXA: o barco de Tiago e João vem remando DEPRESSA (os dois remos), atravessa ≥ 1/3 da largura (regras 10/38), espuma na proa ———
    _cena = '14b correndo'; _foco = ['d3', 'd4']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const k = clamp((t - 35.75) / 1.2), bx = XN - 4.6 + 1.25 * k; barco2Em(bx, B2Z - 1.2, t, 0.5);
    const al = [XN - 4.0, 1.0, B2Z - 1.2]; camAt(pos(al, 180, 8.5, 0.35), al, 36);
    tripula2({ d3: { e: 'choque', look: -0.4, ...REMA2(t, 0, 4.2) }, d4: { e: 'choque', look: -0.4, ...REMA2(t, 1.3, 4.2) } });
    for (let i = 0; i < 3; i++) salpico(bx + 2.9, 0, B2Z - 1.2 - 0.5, ((t / 0.5 + i / 3) % 1) / 0.6, 0.7, 6);
    _partida = { barco2: proj(bx, 1.0, B2Z - 1.2)[0] }; _grupo = { nome: 'Tiago e João', ks: ['d3', 'd4'], n: 2 };
  } else if (t < 38.15) {
    // ——— 15 · "porque tá ENCHENDO tudo": os dois barcos lado a lado; os montes de PEIXE sobem nos dois (o de 054, crescendo do piso); Tiago e João, na frente, puxam a rede ———
    _cena = '15 enchendo'; _foco = ['d3', 'd4']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const pe = ease(t, 37.05, 37.95); barcoEm(XN, ZN, t, 0.25, 0, pe); barco2Em(B2X, B2Z, t, 0.25, 0, pe);
    NO_BARCO.jesus = [-1.0, 0.0]; NO_BARCO.pedro = [-0.05, 0.05]; NO_BARCO.d1 = [0.9, -0.05];
    const al = [XN + 0.1, 0.7, B2Z + 0.6]; camAt(pos(al, 200, 6.4, 2.6), al, 40);
    tripula({ jesus: { e: 'serenoN', look: 0.4 }, pedro: { e: 'choque', look: 0.4, ...BORDA }, d1: { e: 'choque', look: 0.3, ...BORDA } });
    tripula2({ d3: { e: 'choque', look: 0.4, ...BORDA }, d4: { e: 'choque', look: 0.2, ...BORDA } });
    _enche = { a: 37.05, b: 37.95 }; _obj = ['os peixes', [...BARCO2.userData.pilhas]]; _objMin = 0.10;
  } else if (t < 40.35) {
    // ——— 16 · "e os dois barcos ficam quase AFUNDANDO.": baixo, rente à água: os dois barcos cheios DESCEM até a água quase entrar pela borda (a borda livre cai a ≤ 1/3),
    //      respingos na borda; todos com medo, agarrados à borda ———
    _cena = '16 afundando'; _foco = ['d3', 'd4']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const kf = ease(t, 38.45, 39.75), af = AF * kf, mf = lerp(0.5, MAR_F, kf); barcoEm(XN, ZN, t, mf, af, 1); barco2Em(B2X, B2Z, t, mf, af, 1);
    NO_BARCO.jesus = [-1.0, 0.0]; NO_BARCO.pedro = [-0.05, 0.05]; NO_BARCO.d1 = [0.9, -0.05];
    const al = [XN - 0.1, 0.75, B2Z + 0.4]; camAt(pos(al, 196, 7.0, 0.45), al, 40);
    tripula({ jesus: { e: 'serenoN', look: 0.4 }, pedro: { e: 'medo', look: 0.4, ...BORDA }, d1: { e: 'medo', look: 0.3, ...BORDA } });
    tripula2({ d3: { e: 'medo', look: 0.4, ...BORDA }, d4: { e: 'medo', look: -0.3, ...BORDA } });
    if (af > 0.05) for (const [G, bz] of [[BARCO, ZN], [BARCO2, B2Z]]) for (const lx of [-1.6, 0, 1.6]) { const P = G.localToWorld(V3(lx / BOAT_S, DECK + 0.5, -1.1)); salpico(P.x, Math.max(0, P.y), P.z, ((t - 38.6 + lx * 0.07) % 0.7) / 0.7, 0.5, 3); }
    _afundaB = { objs: [BARCO, BARCO2], a: 38.45, b: 39.75 }; _medo = ['pedro', 'd1', 'd3', 'd4'];
  } else if (t < 41.40) {
    // ——— 17 · "simão VÊ aquilo": Simão de perto, no meio dos peixes; em "vê" (40,76) vira a cabeça e as pupilas para o monte de peixe (à esquerda) e fica em choque ———
    _cena = '17 ve'; _foco = ['pedro']; _alt = 0.40;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(XN, ZN, t, MAR_F, AF, 1); barco2Em(B2X, B2Z, t, MAR_F, AF, 1);
    NO_BARCO.jesus = [-1.0, 0.0]; NO_BARCO.pedro = [-0.05, 0.05]; NO_BARCO.d1 = [0.9, -0.05];
    const Pp = noBarco('pedro'); closeA([Pp[0], Pp[1]], 40.35, 41.40, 196, 193, 3.5, 3.3, Pp[2] + 1.15, 34, 0.25);
    const kl = ease(t, 40.6, 40.98);
    tripula({ pedro: { e: t < 40.8 ? 'medo' : 'choque', look: lerp(0.3, 0.75, kl), cabeca: 5 * kl, ...BORDA } }, ['pedro']);
    _olhar = { k: 'pedro', lado: 1, a: 40.55, b: 41.0 };
  } else if (t < 43.55) {
    // ——— 17b · "e DESABA ali aos pés de jesus:": câmera ALTA (≥ 35°) e em 3/4: Simão cai de JOELHOS (0,45 s animados) junto aos pés de Jesus, as SOLAS atrás
    //      (regras 1/53/57/196); Jesus em pé, sereno, olha para ele ———
    _cena = '17b desaba'; _foco = ['pedro', 'jesus']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(XN, ZN, t, MAR_F, AF, 1); barco2Em(B2X, B2Z, t, MAR_F, AF, 1);
    NO_BARCO.jesus = [-1.0, 0.0]; NO_BARCO.pedro = [-0.3, 0.18]; NO_BARCO.d1 = [0.9, -0.05];
    const al = [XN - 0.45, 0.55, ZN + 0.05]; camAt(pos(al, -24, 4.0, 3.1), al, 40);
    const ka = ease(t, 41.45, 41.90);
    tripula({ jesus: { e: 'serenoN', look: 0.5, queixo: 0.12 }, pedro: { e: 'choque', look: -0.6, ergue: 0.3 * ka, ...ajo(ka, 'd'), ...oraK(ka) } }, ['jesus', 'pedro']);
    _ajoelha = { ks: ['pedro'], a: 41.45, b: 41.90 }; _aosPes = { k: 'pedro', de: 'jesus' };
  } else if (t < 46.95) {
    // ——— 18 · "'senhor, se afasta de mim… eu sou PECADOR',": de cima e de perto: Simão de joelhos fala, triste (nunca sorriso), e em "pecador" baixa a cabeça ———
    _cena = '18 pecador'; _foco = ['pedro']; _alt = 0.35;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(XN, ZN, t, MAR_F, AF, 1); barco2Em(B2X, B2Z, t, MAR_F, AF, 1);
    NO_BARCO.jesus = [-1.0, 0.0]; NO_BARCO.pedro = [-0.3, 0.18]; NO_BARCO.d1 = [0.9, -0.05];
    const Pp = noBarco('pedro'), al = [Pp[0], Pp[2] + 0.55, Pp[1]]; camMove(t, 43.55, 46.95, pos(al, -18, 2.9, 2.2), pos(al, -16, 2.75, 2.1), al, al, 40);
    tripula({ pedro: { e: fT(43.60, 46.56), look: -0.5, ergue: 0.3 * (1 - ease(t, 45.9, 46.3)), queixo: 0.2 * ease(t, 45.9, 46.3), ...ajo(1, 'd'), ...oraK(1) } }, ['pedro']); _falam.push('pedro');
    _ajoelha = { ks: ['pedro'], a: 0, b: 0 };
  } else if (t < 48.50) {
    // ——— 19 · "porque o choque PEGA GERAL,": André (no barco de Simão) e Tiago e João (no outro barco, atrás) — todos ≥ 25%; em "pega" (47,64) os rostos viram CHOQUE ———
    _cena = '19 geral'; _foco = ['d1', 'd3', 'd4']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(XN, ZN, t, MAR_F, AF, 1); barco2Em(B2X, B2Z, t, MAR_F, AF, 1);
    NO_BARCO.jesus = [-1.0, 0.0]; NO_BARCO.pedro = [-0.3, 0.18]; NO_BARCO.d1 = [0.9, -0.05];
    const al = [XN + 0.15, 1.0, ZN - 1.3]; camAt(pos(al, 165, 7.5, 0.8), al, 38);   // do lado do lago: Tiago e João na frente, André atrás à esquerda
    const e = t < 47.6 ? 'perplexo' : 'choque';
    tripula({ d1: { e, look: 0.5, ...BORDA } }, ['d1']); tripula2({ d3: { e, look: -0.5, ...BORDA }, d4: { e, look: -0.3, ...BORDA } });
    _grupo = { nome: 'geral', ks: ['d1', 'd3', 'd4'], n: 3 };
  } else if (t < 50.80) {
    // ——— 19b · "inclusive TIAGO e JOÃO, que trabalham com ele.": Tiago e João de perto, no barco deles, em choque, olhando para Simão (à esquerda) ———
    _cena = '19b tiago joao'; _foco = ['d3', 'd4']; _alt = 0.35;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(XN, ZN, t, MAR_F, AF, 1); barco2Em(B2X, B2Z, t, MAR_F, AF, 1);
    const P3 = noBarco2('d3'), P4 = noBarco2('d4'), cx = (P3[0] + P4[0]) / 2, al = [cx, P3[2] + 1.1, P3[1]]; camMove(t, 48.50, 50.80, pos(al, 174, 4.8, 0.15), pos(al, 176, 4.6, 0.15), al, al, 36);   // do lado do lago (o outro barco nunca na frente)
    tripula2({ d3: { e: 'choque', look: -0.5, cabeca: -3, ...BORDA }, d4: { e: 'choque', look: 0.5, cabeca: 3, ...BORDA } });   // olham um para o outro
    _grupo = { nome: 'Tiago e João', ks: ['d3', 'd4'], n: 2 };
  } else if (t < 53.20) {
    // ——— 20 · "aí jesus só SEGURA o clima e fala:": câmera ALTA em 3/4: Jesus em pé, sereno, olha para Simão (de joelhos a seus pés) e, em "segura" (51,82), abre a palma
    //      esquerda para cima, para ele (calma); Simão ergue o rosto para Jesus ———
    _cena = '20 segura'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(XN, ZN, t, MAR_F, AF, 1); barco2Em(B2X, B2Z, t, MAR_F, AF, 1);
    NO_BARCO.jesus = [-1.0, 0.0]; NO_BARCO.pedro = [-0.3, 0.18]; NO_BARCO.d1 = [0.9, -0.05];
    const al = [XN - 0.45, 0.6, ZN + 0.05]; camMove(t, 50.80, 53.20, pos(al, 22, 3.9, 3.0), pos(al, 20, 3.8, 2.95), al, al, 40);
    tripula({ jesus: { e: 'serenoN', look: 0.55, queixo: 0.12, ...gestoP(SOLTO_O, FALA_JD, ease(t, 51.62, 52.05)) }, pedro: { e: t < 51.9 ? 'sad' : 'perplexo', look: -0.55, ergue: 0.3, ...ajo(1, 'd'), ...oraK(1) } }, ['jesus', 'pedro']);
    _ajoelha = { ks: ['pedro'], a: 0, b: 0 }; _aosPes = { k: 'pedro', de: 'jesus' };
  } else if (t < 55.35) {
    // ——— 21 · "'NÃO TENHA MEDO; de agora em diante você vai": Jesus de perto (≥ 40%), fala calmo, com a palma direita para cima, para Simão (à direita, embaixo) ———
    _cena = '21 nao tenha medo'; _foco = ['jesus']; _alt = 0.40;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(XN, ZN, t, MAR_F, AF, 1); barco2Em(B2X, B2Z, t, MAR_F, AF, 1);
    NO_BARCO.jesus = [-1.0, 0.0]; NO_BARCO.pedro = [-0.3, 0.18]; NO_BARCO.d1 = [0.9, -0.05];
    const Jp = noBarco('jesus'); closeA([Jp[0], Jp[1]], 53.20, 55.35, -14, -11, 3.5, 3.3, Jp[2] + 1.2, 34, 0.15);
    tripula({ jesus: { e: fC(53.26, 55.30), look: 0.45, queixo: 0.08, ...FALA_JD } }, ['jesus']); _falam.push('jesus');
  } else if (t < 56.70) {
    // ——— 21b · "PESCAR GENTE'," (o momento-TÍTULO): do lado do lago, Jesus grande (≥ 40%) ESTENDE a mão direita, palma para cima, para a PRAIA: o POVO lá na areia
    //      (a mesma multidão do 03b/06) — "gente" é o que eles vão pescar ———
    _cena = '21b pescar gente'; _foco = ['jesus']; _alt = 0.40; _prot = 'jesus';
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(XN, ZN, t, MAR_F, AF, 1); barco2Em(B2X, B2Z, t, MAR_F, AF, 1);
    NO_BARCO.jesus = [-1.0, 0.0];
    const Jp = noBarco('jesus'); closeA([Jp[0] - 0.05, Jp[1]], 55.35, 56.70, 196, 194, 3.8, 3.6, Jp[2] + 1.05, 36, 0.1);
    tripula({ jesus: { e: fC(55.46, 56.22), look: -0.5, cabeca: -3, ...gestoP(SOLTO_O, VAI_JD, ease(t, 55.36, 55.7)) } }, ['jesus']); _falam.push('jesus');
    grp(POVO2, { a1: { e: 'alegre', look: 0.2 }, velho: { e: 'alegre', look: 0.1 }, a2: { e: 'alegre', look: -0.1 }, a3: { e: 'alegre', look: -0.2 } });
    _aponta2 = { ks: ['jesus'], sd: 1, alvo: () => V3(LX + 2.95, 1.0, SH + 1.8), desde: 55.7 };
  } else if (t < 58.55) {
    // ——— 22 · "e eles ENCOSTAM os barcos na terra,": câmera FIXA na areia, de 3/4: os dois barcos cheios chegam e ENCOSTAM na beira (em "terra", 57,96), com espuma ———
    _cena = '22 encostam'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const k = ease(t, 56.75, 57.95), z1 = lerp(SH - 3.5, B1S[1], k), z2 = lerp(SH - 3.9, B1S[1] - 0.4, k); barcoEm(B1S[0], z1, t, MAR_F * (1 - k), AF * (1 - k), 1); barco2Em(B2T, z2, t, MAR_F * (1 - k), AF * (1 - k), 1);
    NO_BARCO.jesus = [-1.0, 0.0]; NO_BARCO.pedro = [-0.05, 0.05]; NO_BARCO.d1 = [0.9, -0.05];
    const al = [B1S[0] - 0.1, 0.9, SH - 2.4]; camAt(pos(al, -50, 9.0, 1.0), al, 38);
    tripula({ jesus: { e: 'serenoN', look: 0.5 }, pedro: { e: 'serenoN', look: -0.4, ...BORDA }, d1: { e: 'serenoN', look: -0.4, ...BORDA } }); tripula2({ d3: { e: 'serenoN', look: -0.4, ...BORDA }, d4: { e: 'serenoN', look: -0.4, ...BORDA } });
    if (t > 57.85) for (const x of [B1S[0], B2T]) salpico(x - 0.8, 0, SH - 0.35, (t - 57.85) / 0.45, 0.8, 8);
    _partida = { barco: proj(B1S[0], 1.0, z1)[0] };
  } else if (t < 59.45) {
    // ——— 23 · "LARGAM tudo": na areia, ao lado do barco cheio de peixe: Simão SOLTA a rede da mão (58,62) e ela CAI na areia (o monte de rede de 054) e fica lá ———
    _cena = '23 largam'; _foco = ['pedro']; _alt = 0.35;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1S, t, 0, 0, 1); barco2Em(B2T, B1S[1] - 0.4, t, 0, 0, 1);
    const PP = [LX + 1.35, SH + 0.75], al = [PP[0] + 0.3, 0.95, PP[1]]; camAt(pos(al, -12, 4.8, 1.7), al, 38);   // alta: atrás deles, a areia (o casco nunca encosta nas cabeças)
    const SOLTA = 58.62, Q = 0.36, rk = clamp((t - SOLTA) / Q), kv = ease(t, 58.95, 59.3);
    P_('pedro', ...PP, { e: 'serenoN', look: lerp(-0.3, 0.7, kv), cabeca: 4 * kv, ...(t < SOLTA ? REDE_D : reta(REDE_D, SOLTO_O, ease(t, SOLTA, SOLTA + 0.4))), ...(t < SOLTA ? {} : { rede: false }) });
    P_('d1', PP[0] + 0.95, PP[1] - 0.15, { e: 'serenoN', look: -0.4, ...BORDA });
    if (t >= SOLTA) { const h = bracoPos(REDE_D.armR !== undefined ? REDE_D : SOLTO_O, 1).mao, P0 = poseCartao('pedro', h[0] + 35, h[1] + 120), P1 = V3(PP[0] + 0.25, 0.0, PP[1] + 0.25);
      MONTE_A.visible = true; MONTE_A.position.set(lerp(P0.x, P1.x, rk), lerp(P0.y, P1.y, rk * rk), lerp(P0.z, P1.z, rk)); MONTE_A.scale.set(lerp(0.5, 0.8, rk), lerp(1.6, 0.8, rk), lerp(0.5, 0.8, rk)); MONTE_A.updateMatrixWorld(true); }
    _larga = { k: 'pedro', obj: MONTE_A, solta: SOLTA, chao: SOLTA + Q };
  } else if (t < 62.40) {
    // ——— 24 · "e VÃO ATRÁS DELE." (+ "e fica aquele silêncio por dentro,"): câmera FIXA na areia: Jesus vai na frente, da esquerda para a direita, e Simão e André
    //      SEGUEM atrás dele (≥ 1/3 da largura: regras 10/38/104); os barcos cheios e a rede largada ficam para trás ———
    _cena = '24 seguem'; _foco = ['jesus', 'pedro']; _alt = 0.25; _dirKey = 'segue';
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1S, t, 0, 0, 1); barco2Em(B2T, B1S[1] - 0.4, t, 0, 0, 1);
    MONTE_A.visible = true; MONTE_A.position.set(LX + 1.6, 0.0, SH + 1.0); MONTE_A.scale.setScalar(0.8); MONTE_A.updateMatrixWorld(true);
    const s = Math.max(0, t - 59.5), v = 0.47, xj = LX + 0.9 + v * s, xp = LX + 0.25 + v * Math.max(0, t - 59.65), xa = LX - 0.4 + v * Math.max(0, t - 59.8);
    const al = [LX + 0.95, 0.9, SH + 1.3]; camAt(pos(al, 0, 9.0, 0.3), al, 38);
    P_('jesus', xj, SH + 1.55, { e: 'serenoN', look: 0.45, ...(t > 59.5 ? passo(t, 4.6) : {}) });
    P_('pedro', xp, SH + 1.25, { e: 'serenoN', look: 0.5, ...(t > 59.65 ? passo(t, 4.6, 1) : {}) });
    P_('d1', xa, SH + 1.0, { e: 'serenoN', look: 0.5, ...(t > 59.8 ? passo(t, 4.6, 2.2) : {}) });
    _partida = { jesus: proj(xj, 1.0, SH + 1.55)[0], pedro: proj(xp, 1.0, SH + 1.25)[0] };
  } else {
    // ——— 25 · "sabe, quando a vida vira do avesso num segundo.": plano GERAL de lugar (sem verbo): a praia com os dois barcos CHEIOS de peixe e a rede largada na areia,
    //      deixados para trás; ninguém no quadro ———
    _cena = '25 deixados'; _foco = []; _alt = 0;
    amb('tardeL'); aguaEm(t, AGUA_T); barcoEm(...B1S, t, 0, 0, 1); barco2Em(B2T, B1S[1] - 0.4, t, 0, 0, 1);
    MONTE_A.visible = true; MONTE_A.position.set(LX + 1.6, 0.0, SH + 1.0); MONTE_A.scale.setScalar(0.8); MONTE_A.updateMatrixWorld(true);
    const al = [LX + 4.2, 0.6, SH - 1.0]; camMove(t, 62.40, DUR, pos(al, -20, 10.5, 2.4), pos(al, -18, 9.6, 2.2), al, al, 40);
  }
