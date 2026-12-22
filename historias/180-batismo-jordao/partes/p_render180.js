  // ——— [180] ajudantes do quadro (só câmera, adereços e poses já aprovados: regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // fala séria e calma: olhos do serenoN, boca falaN (129/133/137/139/145/151)
  const negaC = (t, a, b, amp = 13) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;   // o "não" de cabeça (v140/151)
  const deserto = () => { amb('deserto151'); semNevoa(); };
  const jordao = (k = 0) => { amb('jordao180', k > 0 ? 'ceuAberto180' : undefined, k); semNevoa(); _aguas = [RIO180]; _rioCorre = { tex: aguaJ180 }; };
  const PJ = (x, z, p, y) => P_('jesus', x, z, { e: 'serenoN', look: 0, ...SOLTO_O, ...p }, y ?? yAgua(z));
  const PJo = (x, z, p, y) => P_('joao', x, z, { e: 'serenoN', look: 0, ...SOLTO_O, ...p }, y ?? yAgua(z));
  const PF = (k, x, z, p, y) => P_(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O, ...p }, y ?? yAgua(z));
  // a mão de quem batiza no OMBRO DESENHADO do outro (regra 188; o cotovelo baixo, ramo fixo: regra 48); k = 0..1 do solto até o ombro — chamar depois do P_ do outro
  const maoOmbro = (quem, sd, outro, k) => { const alvo = poseCartao(outro, sd < 0 ? 378 : 222, 478), [u, v] = uvVis(quem, alvo), solto = bracoPos(SOLTO_O, sd).mao;
    return ikBaixo(sd, lerp(solto[0], u, k), lerp(solto[1], v, k)); };
  const andaLin = (t, a, b, A, B) => { const u = clamp((t - a) / (b - a)); return [lerp(A[0], B[0], u), lerp(A[1], B[1], u), t > a && t < b - 0.04]; };   // velocidade constante (o passo nunca anda no lugar)
  const ceuAberto = (k = 1) => { feixe180('jesus', k); if (_feixe) _feixe.tPoca = 0; POCA_H.position.set(JE_RASO[0], AGUA_Y + 0.012, JE_RASO[1] + 0.1); POCA_H.visible = true; POCA_H.material.opacity = 0.75; };
  const pombaPaira = () => { const T0 = topoCartao('jesus'), P = atrasCam(V3(T0.x, T0.y + POMBA_ALT, T0.z), 'jesus', -0.05); pomba180(P, POMBA_S180, 0.35 + 0.3 * Math.sin(t * 9)); };

  if (t < CORTES180[1]) {
    // ——— 01 · "joão batista tá no deserto da judeia, na dele, vivendo simples,": JOÃO sozinho no DESERTO (a roupa de pelos), sereno, de corpo inteiro ———
    _cena = '01 deserto'; _foco = ['joao']; _alt = 0.40; _fora = true;
    deserto();
    { const al = [JD[0], 1.0, JD[1]]; camMove(t, 0, CORTES180[1], pos(al, 10, 5.0, 0.1), pos(al, 7, 4.7, 0.1), al, al, 38); }
    PJo(...JD, { look: 0.25 }, 0);
  } else if (t < CORTES180[2]) {
    // ——— 02 · "e do nada vira a voz mais comentada da região.": João FALA (a palma para cima, para os dois) e os dois à direita o escutam e COMENTAM um com o outro ———
    _cena = '02 comentada'; _foco = ['joao', 'fiel', 'vizinha']; _alt = 0.25; _fora = true;
    deserto();
    { const al = [JD[0] + 0.85, 1.0, JD[1] + 0.2]; camMove(t, CORTES180[1], CORTES180[2], pos(al, -8, 7.4, 0.2), pos(al, -6, 7.1, 0.2), al, al, 38); }
    const kv = ease(t, 4.95, 5.45) * (1 - ease(t, 7.45, 7.95));   // (a palma desce antes do corte para o 03: a mão erguida não cai no corte)
    PJo(...JD, { e: fN(5.44, 7.9), look: 0.45, ...vaiC(VOCE_D180, kv) }, 0);
    const kc = ease(t, 6.25, 6.6), kd = ease(t, 6.7, 7.05);
    PF('fiel', ...OUV.fiel, { e: t < 6.45 ? 'serenoN' : fN(6.48, 7.2), look: lerp(-0.6, 0.6, kc), cabeca: lerp(-3, 4, kc) }, 0);
    PF('vizinha', ...OUV.vizinha, { look: lerp(-0.55, -0.7, kd), cabeca: -4 * kd }, 0);
    _olhar = { k: 'fiel', lado: 1, a: 6.25, b: 6.6 };
  } else if (t < CORTES180[3]) {
    // ——— 03 · "ele começa a pregar na lata: 'muda de vida, porque o reino dos céus tá perto'": João de PERTO pregando; a palma para cima, para o povo; em "reino dos céus"
    //      ele ERGUE o rosto para o alto ———
    _cena = '03 prega'; _foco = ['joao']; _alt = 0.40; _fora = true;
    deserto();
    closeA(JD, CORTES180[2], CORTES180[3], -14, -11, 3.4, 3.25, 1.2, 36, 0.05);
    const kv = ease(t, 9.5, 9.95), ke = ease(t, 10.85, 11.3) * (1 - ease(t, 12.0, 12.45));
    PJo(...JD, { e: fN(8.36, 12.5), look: 0.35 * (1 - ke), ergue: 0.45 * ke, cima: ke > 0.9 ? 1 : 0, ...vaiC(VOCE_D180, kv) }, 0);
    if (ke > 0.9) _cima.push('joao');
  } else if (t < CORTES180[4]) {
    // ——— 04 · "e a galera de jerusalém, da judeia toda e do entorno do jordão começa a aparecer em peso,": a MARGEM do Jordão de cima, câmera FIXA: dois na frente já
    //      chegando e três ENTRANDO pela esquerda, até a margem ficar cheia ———
    _cena = '04 aparecem'; _foco = ['fiel', 'povo2']; _alt = 0.25; _fora = true;
    jordao();
    camAt(...CAM04);
    for (const k of GALERA04) { const [x1, z1] = M04[k], [, z, anda] = andaLin(t, ...T04[k], [x1, z1 - D04[k]], [x1, z1]), x = x1;
      PF(k, x, z, { look: 0.45, ...(anda ? passo(t, 6.5, SEED[k]) : {}) }); }
        _grupo = { nome: 'a galera', ks: GALERA04, n: t >= 15.6 ? 3 : 2, cabecas: true };
  } else if (t < CORTES180[5]) {
    // ——— 05 · "confessando pecado e entrando na água pra ser batizada.": NA ÁGUA, o ancião de cabeça baixa e a mão no PEITO (confessa); em "batizada" João põe a mão no
    //      ombro dele e ele MERGULHA (inclinado para longe de João, os olhos sempre acima da água) e volta, com a água escorrendo ———
    _cena = '05 batizada'; _foco = ['joao', 'povo1']; _alt = 0.25; _fora = true;
    jordao();
    { const al = [(JJ[0] + JB[0]) / 2 - 0.15, 0.35, (JJ[1] + JB[1]) / 2]; camMove(t, CORTES180[4], CORTES180[5], pos(al, -18, 5.7, 1.5), pos(al, -16, 5.55, 1.45), al, al, 38); }   // (um pouco ALTA: a cabeça de quem está mais perto fica mais baixa na tela, longe da de João)
    const kc = ease(t, ...CONFESSA_T), km = mergulho(t, MERGULHO05), ko = ease(t, 19.55, 19.92);
    PF('povo1', JB[0], JB[1], { e: 'abatido', look: 0.2, queixo: 0.12 * kc, ...angMix(SOLTO_O, ORA_C180, kc), ...(kc > 0.5 ? { ora: true } : {}), lean: -5 * km }, JY - 0.12 * km);
        PJo(...JJ, { look: -0.45, ...maoOmbro('joao', -1, 'povo1', ko * (1 - ease(t, 20.8, 21.17))) });
    if (ko > 0.95 && t < 20.8) _ombro = { quem: 'joao', sd: -1, outro: 'povo1' };
    _mergulho180 = { k: 'povo1', km };
    if (t > MERGULHO05[2]) gotas180(t, MERGULHO05[2] + 0.12, poseCartao('povo1', 300, 430), 10, 0.3);
    if (t > MERGULHO05[0] + 0.15) aneis180(t, MERGULHO05[0] + 0.15, cards.povo1.m.position);
  } else if (t < CORTES180[6]) {
    // ——— 06 · "aí chegam fariseus e saduceus querendo entrar na onda,": a margem, câmera FIXA: os dois FARISEUS e o SADUCEU (roupa fina, barra dourada) CHEGAM andando
    //      da esquerda até a beira da água ———
    _cena = '06 chegam'; _foco = t < 21.66 ? ['fa2'] : t < 22.38 ? ['fa2', 'fa1'] : ['fa1', 'fa2', 'sa1']; _alt = 0.25; _fora = true;   // cada um entra no _foco quando já está INTEIRO, antes do nome (CITA 21,68 / 22,40)
    jordao();
    camAt(...CAM06);
    for (const k of ['sa1', 'fa1', 'fa2']) { const [x, z, anda] = andaLin(t, ...T06[k], FAR0[k], FAR[k]); PF(k, x, z, { look: 0.4, ...(anda ? passo(t, 6.8, SEED[k]) : {}) }); }
    _entra = { ks: ['fa1', 'sa1'], ate: 22.38 };
    _anda145 = { k: 'fa1', x0: FAR0.fa1, fim: t >= CORTES180[6] - 1 / 30 - 1e-6 };
  } else if (t < CORTES180[7]) {
    // ——— 07a · "e joão já corta: 'ninhada de…'": João de PERTO na água, sério e calmo (sem raiva): a palma para cima vai para a ESQUERDA, para eles ———
    _cena = '07a corta'; _foco = ['joao']; _alt = 0.40; _fora = true;
    jordao();
    closeA([JJ[0], JJ[1]], CORTES180[6], CORTES180[7], -20, -17, 3.8, 3.7, 0.55, 36, 0.05);
    const kv = ease(t, ...CORTA_T);
    PJo(...JJ, { e: fN(24.84, 26.3), look: -0.6, ...vaiC(VOCE_E180, kv) });
  } else if (t < CORTES180[8]) {
    // ——— 07b · "'…víboras… quem ensinou vocês a fugir da ira que vem aí?'": os dois FARISEUS e o SADUCEU na margem, de frente: PERPLEXOS, eles RECUAM um passo e se
    //      entreolham em "fugir" ———
    _cena = '07b voces'; _foco = ['fa1', 'fa2', 'sa1']; _alt = 0.30; _fora = true;
    jordao();
    { const al = [AL07B[0] - 0.1, AL07B[1], AL07B[2]]; camMove(t, CORTES180[7], CORTES180[8], pos(al, 6, 7.55, 0.5), pos(al, 4, 7.4, 0.5), al, al, 40); }
    const kr = ease(t, ...VIBORA_T), kf = ease(t, ...FUGIR_T);
    for (const k of ['sa1', 'fa1', 'fa2']) { const [x, z] = FAR[k]; PF(k, x - 0.15 * kr, z + 0.2 * kr, { e: t < VIBORA_T[0] + 0.1 ? 'serenoN' : 'perplexo', look: lerp(0.55, k === 'fa2' ? -0.5 : 0.5, kf), cabeca: (k === 'fa2' ? -4 : 4) * kf }); }
    _vibora180 = { kr };
  } else if (t < CORTES180[9]) {
    // ——— 08 · "e ainda manda: 'quero ver fruto de arrependimento, não vem com abraão é nosso pai'. ele avisa que o negócio é sério, que 'o machado já tá na raiz'": de
    //      DENTRO do rio: João na frente e a FIGUEIRA inteira na margem; em "fruto" a palma de João vai para o cacho de FIGOS; em "não vem com" a mão desce e a cabeça
    //      balança o "não"; em "o negócio é sério" a câmera DESCE para o pé da árvore, onde o MACHADO está encostado na RAIZ (parado, sem golpe), e a palma vai para ele ———
    _cena = '08 fruto'; _foco = ['joao']; _alt = 0.25; _fora = true;
    jordao();
    { const k = ease(t, ...DESCE08_T), A = CAM08.a, Bc = CAM08.b; camAt(A[0].map((v, i) => lerp(v, Bc[0][i], k)), A[1].map((v, i) => lerp(v, Bc[1][i], k)), 40, false);
      _camSpec = { a: CORTES180[8], b: CORTES180[9], f: tt => { const kk = ease(tt, ...DESCE08_T); camAt(A[0].map((v, i) => lerp(v, Bc[0][i], kk)), A[1].map((v, i) => lerp(v, Bc[1][i], kk)), 40, false); } }; }
    const kv = ease(t, ...FRUTO_T) * (1 - ease(t, ...NAO08_B)), km = ease(t, ...MACHADO08_T) * (1 - ease(t, ...MACHADO08_B));
    PJo(...JJ, { e: fN(30.56, 38.8), look: -0.55 * Math.max(kv, km), nega: negaC(t, ...NAO08_T), queixo: 0.15 * km, ...vaiC(VOCE_E180, Math.max(kv, km)) });   // (olhando +z, a figueira fica à ESQUERDA dele na tela: a palma ESQUERDA)
    if (t < DESCE08_T[0]) { _obj = ['os figos', [FIGOS180]]; _objMin = 0.10; _figos180 = true; } else if (t >= DESCE08_T[1]) { _obj = ['o machado', [MACHADO180]]; _objMin = 0.10; _machado180 = true; }
    _inteiros.push(['a figueira', [ARV180]]);
  } else if (t < CORTES180[10]) {
    // ——— 09 · "e que ele só batiza com água,": João tira ÁGUA do rio com a mão em concha, ergue até o peito e a água ESCORRE de volta (as gotas); a mão desce ———
    _cena = '09 agua'; _foco = ['joao']; _alt = 0.40; _fora = true;
    jordao();
    closeA([JJ[0], JJ[1]], CORTES180[9], CORTES180[10], -14, -12, 2.9, 2.8, 0.45, 36, 0.25);   // [v185 rev 1] (era CORTES180[10] duas vezes: a câmera ficava parada no fim do movimento)
    const ks = ease(t, ...CONCHA09_T), kb = ease(t, ...CONCHA09_B);
    PJo(...JJ, { e: fN(39.1, 40.6), look: 0.15, queixo: 0.25, ...conchaAlta180(kb > 0 ? { ...angMix(CONCHA_L180, SOLTO_O, kb), concha: 'd' } : { ...angMix(SOLTO_O, CONCHA_L180, ks), concha: 'd' }) });
    if (t > DERRAMA09_T[0] && t < DERRAMA09_T[1] + 0.6) gotas180(t, DERRAMA09_T[0], naFrente(maoW('joao', 1).add(V3(0, -0.04, 0)), ['joao']), 14, 0.12, 0.6);
  } else if (t < CORTES180[11]) {
    // ——— 10 · "mas vem alguém depois dele muito maior,": João APONTA para longe (a palma aberta, o braço na linha do ombro: regra 173), para a margem de onde Jesus vai
    //      chegar; em "muito maior" o braço desce e a cabeça se CURVA (humilde) ———
    _cena = '10 maior'; _foco = ['joao']; _alt = 0.30; _fora = true;
    jordao();
    { const al = [JJ[0] - 0.3, 0.45, JJ[1]]; camMove(t, CORTES180[10], CORTES180[11], pos(al, -6, 4.2, 0.5), pos(al, -4, 4.0, 0.5), al, al, 38); }
    const kl = ease(t, ...LONGE10_T) * (1 - ease(t, ...LONGE10_B)), kq = ease(t, ...MAIOR10_T);
    PJo(...JJ, { e: fN(40.72, 42.1), look: -0.55 * (1 - kq), queixo: 0.35 * kq, ...vaiC(LONGE_E, kl) });
    if (kl > 0.85) _apontaLonge = { k: 'joao', sd: -1 };
  } else if (t < CORTES180[12]) {
    // ——— 11 · "que vai batizar 'com o espírito santo e com fogo', separando trigo de palha.": João ergue da água a PENEIRA com trigo até o peito e fala; em "separando"
    //      ele a sacode: os GRÃOS caem na água e a PALHA voa para longe com o vento (nenhuma chama: o "fogo" fica na fala) ———
    _cena = '11 peneira'; _foco = ['joao']; _alt = 0.40; _fora = true;
    jordao();
    closeA([JJ[0], JJ[1]], CORTES180[11], CORTES180[12], -12, -9, 3.95, 3.8, 0.5, 36, 0.3);
    const ke = ease(t, ...ERGUE11_T), u = clamp((t - PENEIRA11_T[0]) / (PENEIRA11_T[1] - PENEIRA11_T[0])), sac = u > 0 && u < 1 ? 0.03 * Math.sin(t * 34) : 0;
    const su = sac / 0.002, kd = ease(t, 47.95, 48.14), PP = { ...SOLTO_O, ...ikBaixo(-1, 125, 545 - su), ...ikBaixo(1, 475, 545 - su) };   // as MÃOS sacodem junto com a peneira (o aro sempre nas mãos)
    PJo(...JJ, { e: fN(43.2, 47.9), look: 0, queixo: 0.15, ...(ke < 1 ? angMix(PENEIRA_B180, PENEIRA_P180, ke) : kd > 0 ? angMix(PENEIRA_P180, PENEIRA_B180, kd) : PP) });
    const P = peneira180('joao'); separa180(t, P, u);
  } else if (t < CORTES180[13]) {
    // ——— 12 · "aí jesus chega da galileia no jordão pra ser batizado,": a margem, câmera FIXA: JESUS chega andando pela margem (da esquerda) e ENTRA na água ———
    _cena = '12 chega'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    jordao();
    camAt(...CAM12);
    const [x, z, anda] = andaLin(t, ...ANDA12_T, JE0, JE12);
    PJ(x, z, { look: 0.4, ...(anda ? passo(t, 6.5) : {}) });
    PJo(...JJ, { look: -0.6 });
    _anda145 = { k: 'jesus', x0: JE0, fim: t >= CORTES180[13] - 1 / 30 - 1e-6 };
  } else if (t < CORTES180[14]) {
    // ——— 13 · "e joão fica resistindo: 'eu é que preciso ser batizado por você, e você vem a mim?'": os dois NA ÁGUA; Jesus chega ao lado de João; João balança a cabeça
    //      (resiste), a mão no PEITO em "eu" e a palma para cima para Jesus em "por você"; Jesus sereno ———
    _cena = '13 resiste'; _foco = ['jesus', 'joao']; _alt = 0.30; _fora = true;
    jordao();
    { const al = [(JE12[0] + JJ[0]) / 2 - 0.1, 0.6, (JE[1] + JJ[1]) / 2 + 0.3]; camMove(t, CORTES180[13], CORTES180[14], pos(al, -18, 6.9, 1.3), pos(al, -16, 6.75, 1.25), al, al, 38); }
    const kp = ease(t, ...PEITO13_T) * (1 - ease(t, 54.0, 54.4)), kv = ease(t, ...VOCE13_T), ko = ease(t, ...OLHA13_T);   // (em "eu" a cabeça se curva, humilde: as mãos postas e a mão no peito de João não cabem no desenho dele, regras 197/199)
    const [x, z, anda] = andaLin(t, ...ENTRA13_T, JE12, JE);
    PJ(x, z, { look: 0.45, ...SOLTO_J180, ...(anda ? passo(t, 6.0) : {}) });
    PJo(...JJ, { e: fN(52.08, 56.5), look: lerp(0, -0.55, ko), cabeca: -5 * ko, queixo: 0.3 * kp, nega: negaC(t, ...NAO13_T), ...vaiC(VOCE_E180, kv) });
    _olhar = { k: 'joao', lado: -1, a: OLHA13_T[0], b: OLHA13_T[1] };
  } else if (t < CORTES180[15]) {
    // ——— 14 · "e jesus: 'deixa por agora, é assim que a gente cumpre o que é certo',": Jesus de PERTO, sereno, falando; a palma para cima, para João, em "deixa" ———
    _cena = '14 deixa'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    jordao();
    closeA([JE[0], JE[1]], CORTES180[14], CORTES180[15], -12, -10, 3.1, 3.0, 0.6, 36, 0.05);
    const kv = ease(t, ...DEIXA14_T) * (1 - ease(t, 60.2, 60.6));
    PJ(...JE, { e: fN(57.63, 60.9), look: 0.35, ...vaiC(VOCE_D180, kv) });
  } else if (t < CORTES180[16]) {
    // ——— 15 · "e joão cede. quando jesus sai da água,": os dois na água; João ACENA que sim e põe a mão no ombro de Jesus; Jesus DESCE na água (inclinado para longe de
    //      João, os olhos sempre fora da água) e SAI dela, com a água escorrendo ———
    _cena = '15 batismo'; _foco = ['jesus', 'joao']; _alt = 0.30; _fora = true;
    jordao();
    { const al = [(JE[0] + JJ[0]) / 2 - 0.15, 0.35, (JE[1] + JJ[1]) / 2]; camMove(t, CORTES180[15], CORTES180[16], pos(al, -18, 5.7, 1.5), pos(al, -16, 5.55, 1.45), al, al, 38); }
    const kc = ease(t, ...CEDE15_T) * (1 - ease(t, 61.6, 61.9)), ko = ease(t, ...OMBRO15_T), km = mergulho(t, MERGULHO15);
    const [sx, sz, sanda] = andaLin(t, ...SAI15_T, JE, JE_RASO);   // [v185 rev 1] depois do mergulho Jesus SAI da água andando para o raso (continua no 16)
    PJ(sx, sz, { look: 0.2, lean: -5 * km, ...SOLTO_J180, ...(sanda ? passo(t, 6.0) : {}) }, yAgua(sz) - 0.12 * km);
    PJo(...JJ, { look: -0.45, queixo: 0.3 * kc, ...maoOmbro('joao', -1, 'jesus', ko * (1 - ease(t, 62.8, 63.3))) });
    if (ko > 0.95 && t < 62.8) _ombro = { quem: 'joao', sd: -1, outro: 'jesus' };
    _mergulho180 = { k: 'jesus', km };
    if (t > MERGULHO15[2]) gotas180(t, MERGULHO15[2] + 0.1, poseCartao('jesus', 300, 430), 12, 0.32);
    if (t > MERGULHO15[0] + 0.15) aneis180(t, MERGULHO15[0] + 0.15, V3(JE[0], 0, JE[1]));   // (os anéis ficam onde ele mergulhou)
  } else if (t < CORTES180[17]) {
    // ——— 16 · "o céu se abre,": da altura da ÁGUA, olhando rio acima: Jesus na água (João não é desenhado: o _foco é só Jesus) e o CÉU: as nuvens se AFASTAM em
    //      "abre" e a coluna de luz suave desce de fora do quadro até Jesus (a poça na água em volta dele); Jesus ergue o rosto ———
    _cena = '16 ceu'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    jordao(ease(t, ABRE16_T[0] - 0.3, ABRE16_T[1] + 0.3));   // o céu se APROFUNDA enquanto as nuvens se abrem (rampa de 1,4 s)
    camPlano180(t, '16', CORTES180[16], CORTES180[17]);   // [v185 rev 1] na altura da água, nivelada, rio acima: só céu atrás da cabeça e dos ombros; o horizonte abaixo dos ombros (regra 139)
    const ka = ease(t, ...ABRE16_T), kd = ease(t, LUZ16_180, LUZ16_180 + 1.0), kp = ease(t, LUZ16_180 + 0.95, LUZ16_180 + 1.35), ke = ease(t, 64.6, 65.05);
    nuvens180(ka);
    { const [sx, sz, sanda] = andaLin(t, ...SAI15_T, JE, JE_RASO); PJ(sx, sz, { look: 0, ergue: 0.45 * ke, cima: ke > 0.9 ? 1 : 0, ...(sanda ? passo(t, 6.0) : {}) }); }   // [v185 rev 1] termina de sair para o raso (até 64,3) e pára
    feixe180('jesus', kd); if (_feixe) _feixe.tPoca = LUZ16_180 + 1.4;
    POCA_H.position.set(JE_RASO[0], AGUA_Y + 0.012, JE_RASO[1] + 0.1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp;
    if (ke > 0.9) _cima.push('jesus');
  } else if (t < CORTES180[18]) {
    // ——— 17 · "o espírito de deus desce como pomba sobre ele,": Jesus na luz, mais de PERTO (a mesma câmera rio acima do 16); a POMBA branca desce de cima, dentro da
    //      coluna, batendo as asas, e pára pairando ACIMA da cabeça dele (sem encostar) ———
    _cena = '17 pomba'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    jordao(1);
    camPlano180(t, '17', CORTES180[17], CORTES180[18]);
    nuvens180(1);
    PJ(...JE_RASO, { look: 0, ergue: 0.45, cima: 1 });
    _cima.push('jesus');
    ceuAberto();
    { const kd = ease(t, ...POMBA17_T), T0 = topoCartao('jesus'), Pk = d => atrasCam(V3(T0.x, T0.y + POMBA_ALT + (1 - d) * POMBA_DESCE_M, T0.z), 'jesus', -0.05); pomba180(Pk(kd), POMBA_S180, kd < 1 ? 0.5 + 0.5 * Math.sin(t * 13) : 0.35 + 0.3 * Math.sin(t * 9), 1, SPx(Pk(0))[1]); }   // (o 5º argumento: onde ela estava na tela no começo da descida, para a AUDIT PO3)
  } else if (t < CORTES180[19]) {
    // ——— 18 · "e uma voz lá de cima crava: 'este é o meu filho amado, em quem me agrado'": Jesus na água, na luz, sereno com o rosto erguido; a pomba pairando acima
    //      dele (João não é desenhado: o _foco é só Jesus); a câmera rio acima, de novo mais aberta (≥ 20% menor que no 17: sem jump cut) ———
    _cena = '18 voz'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    jordao(1);
    camPlano180(t, '18', CORTES180[18], CORTES180[19]);
    nuvens180(1);
    PJ(...JE_RASO, { look: 0, ergue: 0.45, cima: 1 });
    _cima.push('jesus');
    ceuAberto(); pombaPaira();
  } else if (t < CORTES180[20]) {
    // ——— 19 · "fica aquele silêncio que pesa, como se todo mundo entendesse": de cima do rio, olhando a MARGEM: a galera (três: GALERA19, sem os fariseus) PARADA, olhando Jesus na luz (fora do quadro, à direita) ———
    _cena = '19 silencio'; _foco = ['fiel', 'povo2']; _alt = 0.25; _fora = true;
    jordao(1);
    camMove(t, CORTES180[19], CORTES180[20], CAM19[0], CAM19[1], CAM19[2], CAM19[2], 44);
    // (Jesus e João ficam FORA do quadro, à direita do mundo: o que todos olham; não são desenhados)
    for (const k of GALERA19) PF(k, ...M19[k], { look: lookPara(M19[k], JE_RASO), queixo: -0.05 });
    _grupo = { nome: 'todo mundo', ks: GALERA19, n: 3, cabecas: true };
  } else {
    // ——— 20 · "que algo grande acabou de começar.": Jesus de PERTO, sereno, o rosto um pouco erguido; a luz atrás dos ombros (contraluz: regra 128); a câmera chega devagar ———
    _cena = '20 comeca'; _foco = ['jesus']; _alt = 0.40; _fora = true;   // (a luz atrás dos ombros: contraluz180, acima da água)
    jordao(1);
    closeA([JE_RASO[0], JE_RASO[1]], CORTES180[20], DUR, 8, 6, 4.0, 3.8, 0.45, 36, 0.0);   // (NIVELADA, o céu mais fundo do céu aberto atrás)
    PJ(...JE_RASO, { look: 0, ergue: 0.2 });
    contraluz180('jesus', 0.6);
  }
