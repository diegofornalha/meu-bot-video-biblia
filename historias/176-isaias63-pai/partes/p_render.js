  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  _ceuLugar = 'cafar';
  const rua = (a = 'cafar') => { amb(a); _ceuLugar = a; };
  const mem = () => { amb('lembraQ'); _ceuLugar = 'lembraQ'; _lembra = true; };   // [176 · regra 59] o DOURADO da lembrança (o de 110)
  const campo = () => { amb('cafar'); _ceuLugar = 'cafar'; };
  const up = (lk, ku, amp = 1.8) => ({ e: 'alegre', look: lerp(lk, 0, ku), ergue: amp * ku, cima: 0.25 * ku });   // [164 r1 · regra 71] o rosto erguido para a luz do alto
  const nega171 = (t0, a, b, amp = 7) => amp * Math.sin((t - t0) * 9) * ease(t, a, a + 0.25) * (1 - ease(t, b - 0.3, b));
  const aceno = (a) => 0.28 * (ease(t, a, a + 0.17) * (1 - ease(t, a + 0.19, a + 0.37)) + ease(t, a + 0.41, a + 0.58) * (1 - ease(t, a + 0.6, a + 0.79)));   // o "sim" com a cabeça (de 164)
  // o gesto de "você"/"tu" (regra 58): a palma da DIREITA para cima, estendida para o lado, o cotovelo baixo (de 107/108/164)
  const VOCE = { ...SOLTO_O, ...ikBaixo(1, 445, 575), concha: 'd' };
  // o lugar no chão (x, z) que a câmera ATUAL vê em x de NDC nx, a d metros (na horizontal) da câmera
  const naTela = (nx, d) => { const v = V3(nx, 0, 0.5).unproject(cam).sub(cam.position); const h = Math.hypot(v.x, v.z); return [cam.position.x + v.x / h * d, cam.position.z + v.z / h * d]; };
  // o povo da rua nas posições FIXAS (RUA176); quem não está em ks fica fora do plano (visibilidade decidida por PLANO: regra 26)
  const povo = (ks, p = {}, base = {}) => grp(Object.fromEntries(ks.map(k => [k, RUA176[k]])), p, base);
  const TODOS = ['am1', 'cana', 'd5'];
  // os closes da rua: a câmera BAIXA (0,8 m), olhando de leve para cima: as ameias da muralha ficam longe do topo da cabeça (regra 139; o 04 de 171)
  const closeR = (Q, a, b, y0, y1, d0 = 3.4, d1 = 3.2) => closeA(Q, a, b, y0, y1, d0, d1, 1.25, 36, -0.45);
  const isaClose = (a, b, y0, y1, d0, d1) => closeR(ISA, a, b, y0, y1, d0, d1);
  // os planos ABERTOS da rua (Isaías à frente e o povo atrás): a câmera na altura dos olhos (1,65 m): a muralha fica bem ACIMA das cabeças (regra 139)
  const aberto = (a, b, yaw0, yaw1, d0 = 9.7, d1 = 9.5) => { const al = [RX + 0.4, 1.3, -0.1]; camMove(t, a, b, pos(al, yaw0, d0, 0.35), pos(al, yaw1, d1, 0.35), al, al, 44); };
  // o POVO (am1, cana, d5) de mais perto, sem Isaías no quadro
  const grupoR = (a, b, yaw0, yaw1, d0 = 7.1, d1 = 6.9) => { const al = [RX + 1.1, 1.3, -2.2]; camMove(t, a, b, pos(al, yaw0, d0, 0.3), pos(al, yaw1, d1, 0.3), al, al, 44); };
  // a mão ESQUERDA no peito (regra 82: o giro de 127; regra 183: a palma deitada) de a até a + 0,6 s — só em quem NÃO tem barba (regra 199)
  const peitoDe = (k, a) => { const g = giroPara(-1, [238, 484], PEITO_JOAO), P = g(giroK(t, a, a + 0.4), ease(t, a + 0.4, a + 0.6)); if (t >= a + 0.6) _maoPeito = { k, desde: a + 0.6 }; return { armL: P.armL, bendL: P.bendL }; };
  // as DUAS mãos juntas no peito (ORA_P de 113: arrependimento) pelo GIRO de 127 (regra 82: o cotovelo parado junto do flanco, o antebraço gira, depois a mão sobe reta)
  const juntaDe = a => { const gL = giroPara(-1, [292, 526], { ...SOLTO_O, ...ikRamo(-1, 292, 526, -1) }), gR = giroPara(1, [308, 526], { ...SOLTO_O, ...ikRamo(1, 308, 526, 1) }), kg = giroK(t, a, a + 0.4), kr = ease(t, a + 0.4, a + 0.6);
    const L = gL(kg, kr), Rr = gR(kg, kr); return { armL: L.armL, bendL: L.bendL, armR: Rr.armR, bendR: Rr.bendR, ...(kg >= 0.5 ? { ora: true } : {}) }; };   // as mãos POSTAS declaradas com o gesto já começado (como oraK de 137/139/148 aprovadas: k > 0,15–0,3); nesses quadros a AUDIT sem ora só acusava as mãos juntas (aud_30_b), nenhum X/linha do meio/regra 197
  // [v181 r2] as mãos juntas BAIXAS (v 650, a altura do ORA_B de 110), por BAIXO: cada mão primeiro vai para dentro rente às coxas (v 735, abaixo do quadril,
  //   o cotovelo esticado junto do corpo) e só então sobe reta até juntar; os antebraços terminam em diagonal (V), nunca a faixa horizontal no peito
  //   ("braços cruzados") nem a mão passando pelo quadril com o cotovelo para fora (o JUNTA de 110 em linha reta passava 2 quadros ali)
  const juntaB = a => { const k = ease(t, a, a + 0.6), o = {};
    for (const sd of [-1, 1]) { const A = bracoPos(_angPad(SOLTO_O), sd).mao, M = [sd < 0 ? 262 : 338, 735], B = [sd < 0 ? 292 : 308, 650], f = k < 0.5 ? k / 0.5 : (k - 0.5) / 0.5, P = k < 0.5 ? A : M, Q = k < 0.5 ? M : B;
      Object.assign(o, ikRamo(sd, lerp(P[0], Q[0], f), lerp(P[1], Q[1], f), sd)); }
    return { armL: o.armL, bendL: o.bendL, armR: o.armR, bendR: o.bendR, ...(k > 0.85 ? { ora: true } : {}) }; };
  // [v181 r2 · c6] o POVO da lembrança (anc1 e d3, no sopé): olha a luz que desce com espanto e reverência (rosto erguido, mãos em CONCHA; 'serenoN', nunca o sorriso) e se inclina para trás no tremor
  // [v181 r3 · c9 · bloqueante 1c] a REAÇÃO legível (regra 175: de frente e pequenos, pupilas e rosto erguido não liam): em "desce" (34,00) cada um VIRA A CABEÇA DE PERFIL para a luz
  //   que pousa na lenha entre eles (anc1, à esquerda, para a direita; d3 para a esquerda: a virada animada de 164, 0,42 s) e ERGUE o rosto (a cabeça inclina para cima, para o alto da coluna);
  //   em "tremem" (35,28) recuam o corpo (para fora da luz), com reverência; as mãos ficam soltas (a concha lia "não sei")
  const viraP = (k, T0) => { const sd = k === 'anc1' ? 1 : -1, perf = t >= T0, gira = ease(t, T0 - 0.42, T0);
    let gv = perf ? 0 : sd * gira; if (k === 'd3' && !perf && t >= T0 - 1 / 30) { if (TESTE === 'viraEsq089') gv = -0.89; if (TESTE === 'viraEsq090') gv = -0.90; if (TESTE === 'viraLadoErrado') gv = 0.99; }   /* [c10] K8 no sentido do perfil: −0,89 falha, −0,90 é o limite, virar para o lado errado falha */
    return { look: perf ? 0 : sd * lerp(0, 0.9, gira), gira: gv, estreita: perf ? 1 - ease(t, T0, T0 + 0.13) : ease(t, T0 - 0.13, T0), ...(perf ? { perfil: sd } : {}) }; };
  const povoLuz = () => { const ku = ease(t, 34.0, 34.5), ks = ease(t, 35.28, 35.55) * (1 - ease(t, 35.75, 36.03));
    for (const k of ['anc1', 'd3']) { const sd = k === 'anc1' ? 1 : -1; P_(k, ...POVO176[k], { e: 'serenoN', ...viraP(k, 34.06), cabeca: -sd * 22 * ku, lean: -sd * 4 * ks, ...(t >= 34.06 ? { perfilO: 1 } : {}), ...SOLTO_O });   /* [v181 r3 · c11] a virada começa em 33,64 (o céu se abre em 33,62) e vira o perfil em 34,06 (a meio giro, em 34,10, ainda lia "olhando a câmera"); o rosto sobe de "desce" (34,00) a 34,50: em 34,10 já não olham a câmera */   /* [c9] de perfil: boca em "o" e sobrancelha erguida (assombro reverente, regra 171), nunca o sorriso */ } };   // [v181 r2 · c7] cada um se inclina PARA FORA (d3 para dentro da silhueta da coluna acusava LUZ DIVINA sobre a cabeça, 35,50–35,67 s)
  let _contraK = 0, _contraQuem = 'isaias', _contra176 = false;
  if (t < 2.14) {
    // ——— 01 · "isaías tá ali falando pelo povo,": a RUA de dia; ISAÍAS (barba escura, manto azul) na frente do POVO, fala para nós e estende a palma para o povo ———
    _cena = '01 falando'; _foco = ['isaias']; _alt = 0.25; rua();
    aberto(0, 2.14, 5, 3);
    const kv = ease(t, 1.0, 1.5);
    povo(TODOS, { am1: { look: -0.4 }, cana: { e: 'alegre', look: -0.5 }, d5: { look: -0.6 } });
    P_('isaias', ...ISA, { e: fC(0.08, 2.1), look: 0, ...reta(SOLTO_O, VOCE, kv), ...(kv > 0.5 ? { concha: 'd' } : {}) });
    _falam.push('isaias');
    _grupo = { nome: 'povo', ks: TODOS, n: 3 };
  } else if (t < 5.40) {
    // ——— 02 · "com aquela sensação de 'a gente tá meio largado',": o povo de mais perto; em "largado" (4,32) as cabeças CAEM e os rostos ficam tristes (largados) ———
    _cena = '02 largado'; _foco = ['am1', 'cana', 'd5']; _alt = 0.28; rua();
    grupoR(2.14, 5.40, -10, -8);
    const kq = ease(t, 4.3, 4.9), e = t < 4.4 ? 'serenoN' : 'sad';
    povo(TODOS, { am1: { e, look: 0.2 * (1 - kq), queixo: 0.5 * kq }, cana: { e: t < 4.4 ? 'alegre' : 'sad', queixo: 0.45 * kq }, d5: { e, look: -0.2 * (1 - kq), queixo: 0.5 * kq } });
    _grupo = { nome: 'a gente', ks: ['am1', 'cana', 'd5'], n: 3 };
  } else if (t < 7.80) {
    // ——— 03 · "como se nem pertencesse mais a Deus.": CANA de perto; em "pertencesse" (6,04) ERGUE o rosto para o céu, esperançosa; em "Deus" (7,00) o céu continua vazio
    //      e ela BAIXA o rosto, triste ———
    _cena = '03 pertence'; _foco = ['cana']; _alt = 0.40; rua();
    closeR(RUA176.cana, 5.40, 7.80, 8, 5);
    const ku = ease(t, 6.0, 6.45), kd = ease(t, 7.0, 7.5);
    const kp = ease(t, 6.0, 6.45) * (1 - ease(t, 7.0, 7.5));   // [v181 r2 · bloqueante 4b] as mãos em CONCHA sobem com o rosto (o pedido) e descem com ele
    P_('cana', ...RUA176.cana, { e: t < 5.70 || t >= 7.35 ? 'sad' : 'falaTriste', look: 0, ergue: 1.8 * ku * (1 - kd), cima: 0.25 * ku * (1 - kd), queixo: 0.35 * kd, ...reta(SOLTO_O, CONCHA_B, kp), ...(kp > 0.5 ? { concha: true } : {}) });   // [v181 r2] anseio: sobrancelha triste e boca falaN (nunca o sorriso, regra 11)
  } else if (t < 9.87) {
    // ——— 04 · "aí ele vira pra Deus e manda:": Isaías de perto; em "vira" (8,24) VIRA o rosto e os olhos para o alto; em "manda" (9,44) ABRE as mãos (palmas para cima) ———
    _cena = '04 vira'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(7.80, 9.87, -10, -7);
    const kv = ease(t, 8.2, 8.6), ka = ease(t, 8.95, 9.8);
    P_('isaias', ...ISA, { e: t < 9.45 ? 'serenoN' : fA(9.45, 9.85), look: -0.6 * kv, cabeca: -6 * kv, ergue: 1.4 * kv, ...abreConcha(ka) });
    _olhar = { k: 'isaias', lado: -1, a: 8.24, b: 8.62 };
  } else if (t < 13.00) {
    // ——— 05 · "tu é nosso pai, nosso redentor desde sempre,": Isaías inteiro na rua (a câmera do lado direito: o povo, atrás à direita, fica fora do quadro); em "pai" (10,48) a COLUNA DE LUZ desce de fora do quadro ATRÁS dele
    //      (a poça sob os pés, o contraluz nos ombros: só nele, regra 80) e ele ERGUE o rosto para ela e abre as mãos em CONCHA (receber), sereno ———
    _cena = '05 pai'; _foco = ['isaias']; _alt = 0.30; rua(); _luzPlano = true;
    const al = [ISA[0], 1.25, ISA[1]]; camMove(t, 9.87, 13.00, pos(al, 18, 6.4, -0.75), pos(al, 16, 6.2, -0.75), al, al, 44);
    const ku = ease(t, 10.4, 10.9), kc = ease(t, 10.3, 10.9);
    P_('isaias', ...ISA, { e: 'alegre', look: -0.6 * (1 - ku), cabeca: -6 * (1 - ku), ergue: lerp(1.4, 1.8, ku), cima: 0.25 * ku, ...reta(abreConcha(1), CONCHA_B, kc), ...(kc > 0.5 ? { concha: true } : {}) });
    luzNoGrupo(['isaias'], ease(t, 10.2, 10.95), 'isaias'); _luzGrupo = { ks: ['isaias'], a: 10.95, b: 12.97, min: 40 };
    _olhaLuz = { k: 'isaias', a: 10.95, b: 12.97, min: 0.15 };
  } else if (t < 15.48) {
    // ——— 06 · "porque abraão nem sabe mais da gente".": a LEMBRANÇA (o dourado: regra 59): ABRAÃO, o velho de barba branca, olha o horizonte; em "nem sabe" (13,79)
    //      volta o rosto para nós, PERPLEXO, balança a cabeça e dá de ombros (não sabe deles) ———
    _cena = '06 abraao'; _foco = ['velho']; _alt = 0.40; mem();
    closeA(ABR176, 13.00, 15.48, 8, 5, 3.6, 3.4, 1.25, 36);
    const kv = ease(t, 13.6, 14.0), ka = ease(t, 14.05, 14.6);
    P_('velho', ...ABR176, { e: t < 13.8 ? 'serenoN' : 'perplexo', look: 0.55 * (1 - kv), cabeca: 4 * (1 - kv), nega: nega171(14.1, 14.1, 15.2, 6), ...abreConcha(ka) });
    luzMonte(0, 0); pedrasEm(t);
  } else if (t < 17.13) {
    // ——— 07 · "do nada ele cutuca:": Isaías de perto, do outro lado; em "cutuca" (16,24) estende a palma PARA CIMA para o alto (o "tu" a Deus: regra 58), perplexo ———
    _cena = '07 cutuca'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(15.48, 17.13, ...ISA07_YAW);   // [v181 r2 · bloqueante 2] 12→9 deixava o beiral da casa solto no céu na borda esquerda (K25)
    const kv = ease(t, 16.15, 16.6);
    P_('isaias', ...ISA, { e: t < 16.2 ? 'serenoN' : 'perplexo', look: -0.4 * kv, ergue: 0.8 * kv, cabeca: -3 * kv, ...reta(SOLTO_O, VOCE, kv), ...(kv > 0.5 ? { concha: 'd' } : {}) });
  } else if (t < 18.92) {
    // ——— 08 · "por que tu deixa a gente sair do caminho": o CAMPO; um homem anda pelo CAMINHO de terra da esquerda para a direita (câmera parada) e, em "sair" (18,12),
    //      SAI do caminho para as pedras e o capim (K22), perdido ———
    _cena = '08 caminho'; _foco = ['d4']; _alt = 0.25; campo();
    const al = [-0.3, 1.0, 28.4]; camAt(pos(al, 0, 7.4, 0.9), al, 44);
    const P0 = [-1.2, CAM176_Z], P1 = [-0.15, CAM176_Z], P2 = [0.45, CAM176_Z + CAM176_L / 2 + 0.45];
    const q1 = clamp((t - 17.13) / 0.82), q2 = clamp((t - 17.95) / 0.97), x = q2 > 0 ? lerp(P1[0], P2[0], q2) : lerp(P0[0], P1[0], q1), z = q2 > 0 ? lerp(P1[1], P2[1], q2) : P0[1];
    P_('d4', x, z, { e: t < 18.2 ? 'serenoN' : 'confuso', look: 0.6, ...passo(t, 7.5) });
    _partida = { d4: proj(x, 1.0, z)[0] }; _dirKey = 'segue';
    _saiCaminho = { k: 'd4', z, borda: CAM176_Z + CAM176_L / 2, min: 0.3, fim: t > 18.85 };
  } else if (t < 20.52) {
    // ——— 09 · "e o coração ficar duro?",": d5 (do povo) de perto; em "coração" (19,20) VIRA o rosto para o lado e ergue o queixo, fechado (sério, sem sorriso) ———
    _cena = '09 duro'; _foco = ['d5']; _alt = 0.40; rua();
    closeR(RUA176.d5, 18.92, 20.52, -6, -4, 3.3, 3.15);
    const kv = ease(t, 19.2, 19.65);
    P_('d5', ...RUA176.d5, { e: 'serenoN', look: 0.8 * kv, cabeca: 9 * kv, ergue: 0.35 * kv });
    _olhar = { k: 'd5', lado: 1, a: 19.2, b: 19.66 };
  } else if (t < 22.94) {
    // ——— 10 · "e já emenda: 'volta pros teus servos,": Isaías de perto; em "emenda" (20,88) ergue o rosto e as mãos em CONCHA para o alto e, em "volta" (21,56), PEDE ———
    _cena = '10 volta'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(20.52, 22.94, -12, -9, 3.6, 3.4);
    const ku = ease(t, 20.9, 21.4) * (1 - ease(t, 22.35, 22.85));   // as mãos sobem em "emenda" e voltam a cair em "servos" (o 11 começa com elas soltas: regra 81)
    P_('isaias', ...ISA, { e: t < 21.5 ? 'serenoN' : fT(21.56, 22.9), look: 0, ergue: 1.4 * ku, cima: 0.2 * ku, ...reta(SOLTO_O, CONCHA_B, ku), ...(ku > 0.5 ? { concha: true } : {}) });
    _falam.push('isaias');
  } else if (t < 24.68) {
    // ——— 11 · "pras tribos da tua herança".": a rua aberta: o POVO todo (as tribos) junto de Isaías ERGUE o rosto para o alto, esperando ———
    _cena = '11 tribos'; _foco = ['isaias']; _alt = 0.25; rua();
    aberto(22.94, 24.68, -4, -3);
    const ku = ease(t, 23.25, 23.75);
    povo(TODOS, { am1: up(0.2, ku, 1.4), cana: up(0, ku, 1.4), d5: up(-0.2, ku, 1.4) });
    P_('isaias', ...ISA, { e: t < 23.3 ? 'sad' : 'alegre', look: 0, ergue: 1.4 * ku, cima: 0.2 * ku });
    _grupo = { nome: 'tribos', ks: TODOS, n: 3 };
  } else if (t < 28.80) {
    // ——— 12 · "e a tensão é essa: 'a gente tá parecendo um povo que tu nunca dominou,": o povo do outro lado: cada um olha para um lado, PERDIDO (ninguém os guia) ———
    _cena = '12 dominou'; _foco = ['am1', 'cana', 'd5']; _alt = 0.28; rua();
    grupoR(24.68, 28.80, 10, 8, 7.1, 6.9);
    const k1 = ease(t, 26.1, 26.6), k2 = ease(t, 27.1, 27.6);
    povo(TODOS, { am1: { e: t < 26.2 ? 'alegre' : 'confuso', look: -0.7 * k1, cabeca: -5 * k1 }, cana: { e: t < 26.2 ? 'alegre' : 'perplexo', look: 0.6 * k2, cabeca: 5 * k2 },
      d5: { e: t < 26.2 ? 'alegre' : 'confuso', look: 0.7 * k1, cabeca: 4 * k1 } });
    _grupo = { nome: 'povo', ks: ['am1', 'cana', 'd5'], n: 3 };
  } else if (t < 31.70) {
    // ——— 13 · "como se nunca tivesse sido chamado pelo teu nome".": um rapaz do povo de perto; olha para um lado e, em "chamado" (30,04), VIRA para o outro (como quem
    //      espera ouvir o próprio nome); ninguém chama: em "nome" (31,04) baixa o rosto ———
    _cena = '13 chamado'; _foco = ['am1']; _alt = 0.40; rua();
    closeR(RUA176.am1, 28.80, 31.70, 6, 3, 3.3, 3.15);
    const k1 = ease(t, 29.1, 29.5), k2 = ease(t, 30.0, 30.45), kd = ease(t, 31.0, 31.5);
    P_('am1', ...RUA176.am1, { e: t < 31.05 ? 'confuso' : 'sad', look: lerp(-0.6 * k1, 0.7, k2), cabeca: lerp(-5 * k1, 6, k2), queixo: 0.4 * kd });
    _olhar = { k: 'am1', lado: 1, a: 30.0, b: 30.46 };
  } else if (t < 33.55) {
    // ——— 14 · "ele puxa a memória do que já viu:": Isaías de perto; em "memória" (32,24) FECHA os olhos e ergue um pouco o rosto (lembrando: a moldura da lembrança, regra 59) ———
    _cena = '14 memoria'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(31.70, 33.55, -5, -2);   // [v181 r2 · bloqueante 2] 9→6 deixava o beiral solto na borda (K25); o outro lado também separa do close do rapaz no 13 (6→3)
    const ku = ease(t, 32.2, 32.6);
    P_('isaias', ...ISA, { e: t < 32.25 ? 'serenoN' : 'sereno', look: 0, ergue: 0.8 * ku });
  } else if (t < 36.06) {
    // ——— 15 · "'quando tu desce, os montes tremem…": a LEMBRANÇA (dourado); os TRÊS MONTES inteiros; em "desce" (34,00) a COLUNA de luz DESCE de fora do quadro até o pico
    //      (K17); em "montes" (34,72) os montes TREMEM e, em "tremem" (35,28), as PEDRAS rolam encosta abaixo com poeira (K18: ninguém perto) ———
    _cena = '15 montes'; _foco = ['anc1', 'd3']; _alt = 0.25; mem(); _luzPlano = true;
    // [v181 r2 · c6 · bloqueante 3] a câmera atrás do POVO (2 figuras de ~26% da altura, no sopé), os três montes ao fundo e, no alto, as NUVENS que se abrem: a luz sai do rasgo, desce larga e
    //   ENVOLVE o alto do monte (a poça de luz chega até a frente do povo); nada de feixe que sai do pico
    camAt([MMX, 2.3, -4.0], [MMX, 2.07, -61], 42);   // [v181 r3 · c11] 0,9 → 2,3 m de altura (44° → 42°, 0,3 m para trás: o povo com o mesmo tamanho): as CABEÇAS ficam abaixo do pé dos montes (antes só o pico aparecia entre as cabeças, todo atrás da coluna: "monte de vidro/redoma"; e as pedras caíam atrás das cabeças ou na coluna)
    ceuAbre176(t, 1.9, -5.9, 0.85);   /* [c11] as nuvens 5 m mais baixas e o par 15% mais junto (com a câmera alta o banco de cima e os de lado saíam pela borda; a coluna estreita cabe no rasgo) */ luzMonte(ease(t, 33.80, 34.45), 1); montesTremem(t); povoLuz();   /* [c11] a frente da luz já está no quadro em 34,10 */   // [c9] a frente da luz desce de 10 m até o chão da lenha em "desce" (33,95–34,60)
    _transf = { nome: 'os montes (tremem: as pedras rolam)', objs: [MONTES176, ...PEDRAS176], P0: pedraSobe(0), P: PEDRAS176[0].position.clone(), naPalavra: t >= 35.28 && t < 36.04, fim: t >= TREME0 + ROLA_T };
  } else if (t < 38.84) {
    // ——— 16 · "faz teu nome aparecer como fogo pegando na madeira,": a LENHA ao pé do monte (a coluna no pico, ao fundo); em "aparecer" (36,64) as FAÍSCAS da luz descem
    //      do pico em arco até a lenha e, quando a primeira chega, o FOGO pega e cresce (K19; regra 50) ———
    _cena = '16 fogo'; _foco = ['anc1', 'd3']; _alt = 0.25; mem(); _luzPlano = true;
    // [v181 r2 · c6] a mesma lenha e o mesmo povo, a câmera mais BAIXA (0,4 m) e 1,2 m mais perto (o povo cresce 18% e a lenha, de frente para a luz, fica maior; fora do jump cut da regra 78), de frente para a luz, fica maior; o rasgo das nuvens, a luz e o pico continuam no quadro.
    //   As FAÍSCAS nascem no rasgo e descem DENTRO da luz até a lenha (e, quando a 1ª chega, o fogo pega)
    camAt([MMX, 0.4, -5.8], [MMX, 9.8, -61], 44);
    ceuAbre176(t, 1.7); luzMonte(1, 1); pedrasEm(t); faiscasEFogo(t); povoLuz();   // [c10] o banco direito 0,2 m mais para dentro (K26a: estava a 1,73% da borda)
  } else if (t < 40.51) {
    // ——— 17 · "pras nações tremerem".": dois de OUTRAS NAÇÕES junto do fogo que pegou na lenha (o fogo à direita, a 3 m deles); em "nações" (39,04) olham para ele e, em
    //      "tremerem" (39,52), recuam o corpo, espantados (sem medo pesado) ———
    _cena = '17 nacoes'; _foco = ['merc', 'a3']; _alt = 0.25; mem();
    const C17 = [LENHA_P.x - 8.6, 1.55, LENHA_P.z - 1.9]; camAt(C17, [LENHA_P.x, 1.15, C17[2] + 0.65], 44);
    pedrasEm(t); faiscasEFogo(t);
    const kv = ease(t, 39.0, 39.4), ks = ease(t, 39.5, 39.9), tr = 2 * Math.sin(t * 40) * ease(t, 39.5, 39.7) * (1 - ease(t, 40.1, 40.45));
    const pN = { merc: naTela(-0.55, 6.6), a3: naTela(0.12, 7.2) };
    for (const k of ['a3', 'merc']) P_(k, ...pN[k], { e: t < 39.55 ? 'serenoN' : 'choque', look: 0.6 * kv, lean: -5 * ks, nega: tr });
    _grupo = { nome: 'nações', ks: ['merc', 'a3'], n: 2 };
  } else if (t < 43.24) {
    // ——— 18 · "só que aí ele entrega o lado feio da história:": de volta a Isaías (o fim da lembrança: regra 59); em "entrega" (41,28) abre as mãos (entrega),
    //      e em "feio" (42,08) baixa o rosto, triste ———
    _cena = '18 entrega'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(40.51, 43.24, -9, -6);
    const kc = ease(t, 41.2, 41.7), kd = ease(t, 42.0, 42.5);
    P_('isaias', ...ISA, { e: t < 41.3 ? 'serenoN' : fT(41.3, 43.2), look: 0, queixo: 0.4 * kd, ...reta(SOLTO_O, CONCHA_B, kc), ...(kc > 0.5 ? { concha: true } : {}) });
    _falam.push('isaias');
  } else if (t < 45.50) {
    // ——— 19 · "'a gente pecou por muito tempo…": o povo; em "pecou" (43,72) baixam a cabeça, tristes, e am1 junta as mãos no peito (arrependido) ———
    _cena = '19 pecou'; _foco = ['am1', 'cana', 'd5']; _alt = 0.28; rua();
    grupoR(43.24, 45.50, 9, 7, 7.05, 6.85);   // um pouco mais longe: d5 ficava a 5,0% da borda direita no fim (no limiar da regra 156)
    const kq = ease(t, 43.7, 44.3), e = t < 43.8 ? 'serenoN' : 'sad';
    // [v181 r2 · não bloqueante] am1 junta as mãos BAIXAS (juntaB: antebraços em V), nunca a faixa horizontal no peito ("braços cruzados")
    povo(TODOS, { am1: { e, queixo: 0.45 * kq, ...juntaB(43.85) }, cana: { e: t < 43.8 ? 'alegre' : 'sad', queixo: 0.5 * kq }, d5: { e, queixo: 0.5 * kq } });
    _grupo = { nome: 'a gente', ks: ['am1', 'cana', 'd5'], n: 3 };
  } else if (t < 46.69) {
    // ——— 20 · "dá pra ser salvo?",": Isaías de perto ERGUE o rosto e as mãos em concha para o alto, pedindo ———
    _cena = '20 salvo'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(45.50, 46.69, 5, 3);   // [v181 r2 · bloqueante 2] 10→8 deixava o beiral solto na borda esquerda (K25)
    const ku = ease(t, 45.55, 46.0);
    P_('isaias', ...ISA, { e: fT(45.52, 46.66), look: 0, ergue: 1.4 * ku, cima: 0.2 * ku, ...reta(SOLTO_O, CONCHA_B, ku), ...(ku > 0.5 ? { concha: true } : {}) });
    _falam.push('isaias');
  } else if (t < 50.14) {
    // ——— 21 · "e reconhece que até as 'coisas certas' tão manchadas,": no campo, a1 junto do VARAL olha a TÚNICA CLARA estendida; em "certas" (48,64) sorri de leve;
    //      em "manchadas" (49,24) as MANCHAS de barro se espalham na túnica (cinza-castanho: sem sangue, K20) e ela fica triste, as mãos juntas no peito ———
    _cena = '21 manchadas'; _foco = ['a1']; _alt = 0.35; campo();
    const al = [(A1_VARAL[0] - 0.45 + VARAL_X1 + 0.05) / 2, 1.2, VARAL_Z + 0.3]; camMove(t, 46.69, 50.14, pos(al, 2, 5.6, -0.1), pos(al, 0, 5.4, -0.1), al, al, 40);
    const kl = ease(t, 46.8, 47.3), km = ease(t, 49.24, 49.95);
    P_('a1', ...A1_VARAL, { e: t < 48.6 ? 'serenoN' : t < 49.3 ? 'alegre' : 'sad', look: 0.65 * kl, cabeca: 4 * kl, ...juntaDe(49.45) });
    manchas('a1', km);
  } else if (t < 52.18) {
    // ——— 22 · "e a culpa vai levando todo mundo": o caminho de terra; dois do povo vão sendo LEVADOS pelo vento da esquerda para a direita (câmera parada), de cabeça baixa,
    //      a poeira passando atrás deles, rente ao chão ———
    _cena = '22 levando'; _foco = ['am1', 'cana']; _alt = 0.25; campo();
    const al = [0.18, 1.0, 28.0]; camAt(pos(al, 1.0, 8.1, 0.55), al, 44);   // [v181 r2] 1° de lado: a quina de uma casa distante ficava cortada na borda direita (10 px)
    const x0 = lerp(-0.98, 0.12, clamp((t - 50.14) / 2.04));   // [v181 r2] termina 0,24 m antes: com a ponta do véu ao vento, cana chegava a < 5% da borda direita
    // [v181 r2 · AUDIT 1/30] com o fim 0,24 m antes a PARTIDA de cana caiu a 30% (< 1/3, regra 38): cana anda MAIS que am1 (o vento a leva à frente):
    //   começa 0,85 m à direita dele e termina 1,05 m à direita (1,30 m na tela ≈ 35%), sem passar do fim antigo de 0,12 + 1,0 + 0,05 m
    const dC = lerp(0.85, 1.05, clamp((t - 50.14) / 2.04));
    const L22 = { am1: [x0, CAM176_Z + 0.05], cana: [x0 + dC, CAM176_Z + 0.15] };
    const rj = 0.75 + 0.25 * Math.sin((t - 50.14) * 5.3);   // [v181 r2 · bloqueante 6] a RAJADA (o vento varia, nunca para)
    for (const k of ['am1', 'cana']) P_(k, ...L22[k], { e: 'sad', look: 0.3, queixo: 0.35, ...passo(t + (k === 'cana' ? 0.2 : 0), 7.0), lean: 10 * rj, vento: rj });   /* [construtor 4] 7→10 (≤ 12°, regra 34): o corpo inclinado pelo vento não se lia */
    for (let i = 0; i < 10; i++) { const f = ((t - 50.14) * 0.9 + i / 10) % 1, zf = CAM176_Z - 0.7 - 0.3 * (i % 4);   /* só ATRÁS deles: fumaça na frente do corpo deixa translúcido (L) */ fumo(lerp(-2.8, 3.0, f), 0.18 + 0.08 * Math.sin(i * 3), zf, 0.5 + 0.25 * (i % 3), 0.42 * Math.sin(Math.PI * f), '#efe2c4'); }
    folhasRajada(t, 50.14);
    _partida = { cana: proj(x0 + dC, 1.0, CAM176_Z + 0.15)[0] }; _dirKey = 'segue';
    _grupo = { nome: 'todo mundo', ks: ['am1', 'cana'], n: 2 };
  } else if (t < 54.40) {
    // ——— 23 · "que nem folha no vento".": a FOLHA SECA na ponta de um graveto, de perto, contra o céu; em "folha" (52,80) o vento a SOLTA e a LEVA para a direita,
    //      girando (K21) ———
    _cena = '23 folha'; _foco = []; _alt = 0; campo();
    camAt([ARB176.x + 0.28, 0.62, ARB176.z + 1.95], [ARB176.x + 0.28, 0.66, ARB176.z], 36);
    folhaVento(t);
  } else if (t < 56.73) {
    // ——— 24 · "no fim, ele admite:": Isaías de perto, de olhos baixos; em "admite" (55,84) acena devagar com a cabeça (sim), triste ———
    _cena = '24 admite'; _foco = ['isaias']; _alt = 0.40; rua();
    isaClose(54.40, 56.73, -8, -5);
    P_('isaias', ...ISA, { e: t < 55.8 ? 'serenoN' : 'sad', look: 0, queixo: 0.25 + aceno(55.9) });
  } else if (t < 58.68) {
    // ——— 25 · "'ninguém tá te chamando de verdade,": o povo conversando entre si, distraído: ninguém olha para o alto (ninguém chama) ———
    _cena = '25 ninguem'; _foco = ['am1', 'cana', 'd5']; _alt = 0.28; rua();
    grupoR(56.73, 58.68, -16, -14);
    povo(TODOS, { am1: { e: fala(t, 56.8, 58.6, 'falaCalmo', 'calmo'), look: 0.6, cabeca: 4 }, cana: { e: 'serenoN', look: -0.6, cabeca: -4 }, d5: { e: 'serenoN', look: 0, queixo: 0.45 } });   // [v181 r3 · c9] sem sorriso em "ninguém tá te chamando" (distraídos, não alegres)
    _falam.push('am1');
    _grupo = { nome: 'ninguém', ks: ['am1', 'cana', 'd5'], n: 3 };
  } else if (t < 60.24) {
    // ——— 26 · "tu escondeu teu rosto",": a rua: a MESMA luz do 05 atrás de Isaías (regra 61); em "escondeu" (58,80) uma NUVEM se forma no alto, na frente da coluna, e a COBRE;
    //      a luz se apaga atrás dela (K23) e ele baixa o rosto ———
    _cena = '26 escondeu'; _foco = ['isaias']; _alt = 0.30; rua(); _luzPlano = true;
    const al = [ISA[0], 1.25, ISA[1]]; camMove(t, 58.68, 60.24, pos(al, 22, 6.0, -0.75), pos(al, 21, 5.9, -0.75), al, al, 44);
    const kd = ease(t, 59.5, 60.1);
    P_('isaias', ...ISA, { e: t < 59.5 ? 'alegre' : 'sad', look: 0, ergue: 1.8 * (1 - kd), cima: 0.25 * (1 - kd), queixo: 0.35 * kd });
    { const g0 = { ..._gi }; luzNoGrupo(['isaias'], 1, 'isaias'); for (const tp in POOLS) { for (let i = g0[tp]; i < _gi[tp]; i++) POOLS[tp][i].visible = false; _gi[tp] = g0[tp]; } }   /* [v181 r3 · c9 · bloqueante 2] esta chamada só POSICIONA a coluna: os brilhos dela (o = 1) ficavam acesos até o fim do plano (o halo atrás dele em 59,6–60,2 s) */
    const M = CIL_G.G.position, o = nuvemEsconde(t, 58.75, 59.3, M, 2.5, M.z + CIL_G.r + 0.05);
    luzNoGrupo(['isaias'], o, 'isaias');
  } else if (t < 63.94) {
    // ——— 27 · "e fica aquele silêncio pesado de quem sabe que se perdeu,": a rua aberta: Isaías e o povo todo PARADOS, de cabeça baixa, em silêncio; em "perdeu" (63,12)
    //      Isaías baixa ainda mais o rosto ———
    _cena = '27 silencio'; _foco = ['isaias']; _alt = 0.25; rua();
    aberto(60.24, 63.94, 2, 1, 9.7, 9.3);
    const kq = ease(t, 63.1, 63.7);
    povo(TODOS, { am1: { e: 'sad', queixo: 0.5 }, cana: { e: 'sad', queixo: 0.45 }, d5: { e: 'sad', queixo: 0.5 } });
    P_('isaias', ...ISA, { e: 'sad', look: 0, queixo: 0.3 + 0.3 * kq });
  } else {
    // ——— 28 · "mas ainda tá pedindo volta.": Isaías de perto ERGUE o rosto e as mãos em concha (pede); em "volta" (64,96) a LUZ volta: o contraluz cresce atrás dos ombros
    //      dele (num close não vai coluna, regra 128) ———
    _cena = '28 pedindo'; _foco = ['isaias']; _alt = 0.40; rua(); _luzPlano = true;
    isaClose(63.94, DUR, 4, 1, 3.4, 3.2);
    const ku = ease(t, 64.1, 64.6), kc = ease(t, 64.5, 65.0);
    // [v181 r2 · bloqueante 4a] SÚPLICA (sobrancelha triste, boca falaN), nunca o sorriso; sereno (sem sorriso) só depois de "volta" (fora de ±0,3 s)
    P_('isaias', ...ISA, { e: t < 64.1 ? 'sad' : t < 65.9 ? fT(64.1, 65.6) : 'serenoN', look: 0, queixo: 0.6 * (1 - ku), ergue: 1.8 * ku, cima: 0.25 * ku, ...reta(SOLTO_O, CONCHA_B, kc), ...(kc > 0.5 ? { concha: true } : {}) });
    _falam.push('isaias'); _contraK = ease(t, 64.95, 65.6); _contraQuem = ['isaias']; _contra176 = true;
    _olhaLuz = { k: 'isaias', a: 65.6, b: DUR, min: 0.15 }; _luzGrupo = { ks: ['isaias'], a: 65.6, b: DUR, min: 40 };
  }
  // [164 · W11] a luz atrás de quem a recebe, POSTA depois do P_ do quadro (regra 198)
  if (_contraK > 0.01) for (const k of [].concat(_contraQuem)) if (cards[k] && cards[k].m.visible) (_contra176 ? contraluz176 : contraluz)(k, _contraK);
  _contra164 = { k: _contraK, quem: [].concat(_contraQuem) };
  if (_olhaLuz) _olhaLuz.ergue = (_pose[_olhaLuz.k] || {}).ergue || 0;
