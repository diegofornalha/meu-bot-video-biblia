  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  const quarto = () => { _fora = false; MESA_G.visible = false; amb('quarto164'); };   // o quarto de João À NOITE (paredes altas: nada de céu, regra 89)
  _ceuLugar = 'cafar';
  const rua = (a = 'cafar') => { amb(a); _ceuLugar = a; };
  // [164 r1 · regra 71] erguem o ROSTO para a luz que desce do ALTO (a cabeça, com as pupilas no centro): o ergue 1 movia o rosto só 26 px do desenho (9% da cabeça:
  //   não se via); agora amp × 26 px (1,8 → 47 px, 17% da cabeça). Sem giro de lado: a luz vem de cima, atrás deles
  const up = (lk, ku, amp = 1.8) => ({ e: 'alegre', look: lerp(lk, 0, ku), ergue: amp * ku, cima: 0.25 * ku });
  const nega164 = (t0, a, b) => 7 * Math.sin((t - t0) * 9) * ease(t, a, a + 0.25) * (1 - ease(t, b - 0.3, b));   // balançar a cabeça: "não entendo"
  // o gesto de "você" (regra 58): a palma da DIREITA para cima, estendida para o lado do outro, o cotovelo baixo (OFERECE aprovado de 107/108)
  const VOCE = { ...SOLTO_O, ...ikBaixo(1, 445, 575), concha: 'd' };
  // [164 r1 · regras 3/183/197/199] o "não" de quem é de fora (a3, sem barba): a PALMA aberta à frente do PEITO, do lado da mão (u 400, v 515: no peito, a ponta dos dedos
  //   longe do queixo, regra 199), o cotovelo BAIXO e para DENTRO, junto do corpo (ikBaixo: nunca para fora, regras 4/197), os dedos abrindo em rampa até 0,85 (o NAO_D aprovado); a mão SOBE e DESCE em reta
  //   rente ao corpo (o cotovelo nunca sai para fora: regras 4/82). k = 0 solta … 1 no peito
  const vira164 = (t, T0) => { const perf = t >= T0, gira = ease(t, T0 - 0.42, T0);   // [164 r2 · regra 2] a VIRADA animada: 0,42 s girando (traços e pupilas para a direita) até T0;
    //   nos 4 quadros antes e depois de T0 a cabeça estreita (até 58% da largura) e a troca frente→perfil acontece no meio, com a cabeça estreita
    return { look: perf ? 0 : lerp(-0.55, 0.9, gira), gira: perf ? 0 : gira, estreita: perf ? 1 - ease(t, T0, T0 + 0.13) : ease(t, T0 - 0.13, T0), ...(perf ? { perfil: 1 } : {}) }; };
  const SOLTO_MD = bracoPos(SOLTO_O, 1).mao, nao164 = k => { const u = lerp(SOLTO_MD[0], 400, k), v = lerp(SOLTO_MD[1], 515, k);
    return { ...SOLTO_O, ...(k > 0.001 ? ikBaixo(1, u, v) : {}), ...(k > 0.55 ? { palmas: 'd', palmasK: 0.85 * sm((k - 0.55) / 0.45) } : {}) }; };
  const OFERECE = { ...SOLTO_O, ...ikBaixo(1, 490, 560), concha: 'd' };   // [164 r1] o mesmo gesto, a mão mais estendida (chega em quem recebe o convite)
  let _contraK = 0, _contraQuem = 'joao';
  if (t < 2.28) {
    // ——— 01 · "joão tá aqui escrevendo pra comunidade,": o QUARTO à noite, a lamparina acesa; JOÃO, o ancião, de pé na escrivaninha ESCREVE com a PENA
    //      (traços curtos na folha em branco), os olhos na folha; a câmera se aproxima ———
    _cena = '01 escreve'; _foco = ['joao']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.05, PQ[1]], 0, 2.28, -14, -10, 4.5, 4.25, 1.1, 34);
    P_('joao', ...PQ, joao({ e: 'serenoN', look: 0.5, queixo: 0.3, ...escrevePose(t) })); penaNaMao(); lamparina();
  } else if (t < 4.52) {
    // ——— 02 · "tentando segurar a cabeça de todo mundo": a RUA de dia, a COMUNIDADE aflita: em "segurar" (2,80) o ancião POUSA a mão no ombro do rapaz triste
    //      (maoOmbro de 088/113, aprovada) e o rapaz ERGUE o rosto para ele; a mulher ao lado, triste, se acalma ———
    _cena = '02 segura'; _foco = ['anc2', 'servo', 'a1']; _alt = 0.25; rua();
    ESC.servo = 0.9;
    const al = [(SEG.servo[0] + SEG.anc2[0]) / 2 - 0.35, 1.0, -0.2]; camMove(t, 2.28, 4.52, pos(al, 8, 7.0, 0.8), pos(al, 5, 6.7, 0.8), al, al, 38);
    const ko = ease(t, 2.45, 2.95), ku = ease(t, 3.25, 3.7);
    poe('servo', ...SEG.servo); poe('anc2', ...SEG.anc2);
    P_('servo', ...SEG.servo, { e: t < 3.3 ? 'sad' : 'serenoN', look: 0.4 * ku, queixo: 0.3 * (1 - ku), cabeca: 3 * ku, ergue: 0.5 * ku });
    P_('anc2', ...SEG.anc2, { e: 'ternura', look: -0.4, cabeca: -4 * ko, ...SOLTO_O, ...(ko > 0 ? maoOmbro('anc2', 'servo', -1, ko, 0) : {}) });
    P_('a1', ...SEG.a1, { e: t < 3.9 ? 'sad' : 'serenoN', look: 0.45 });
    _toques = [['anc2', 'servo']];
    _grupo = { nome: 'todo mundo', ks: ['anc2', 'servo', 'a1'], n: 3 };
  } else if (t < 7.26) {
    // ——— 03 · "enquanto o mundo olha e não entende nada.": três "de fora" na rua; em "olha" (5,36) VIRAM a cabeça para a comunidade (à esquerda, fora do quadro);
    //      em "não entende" (5,71) ficam PERPLEXOS e balançam a cabeça (nunca bravos) ———
    _cena = '03 mundo'; _foco = ['homem', 'a3', 'merc']; _alt = 0.25; rua();
    const al = [RX, 0.95, -0.4]; camMove(t, 4.52, 7.26, pos(al, -6, 8.4, 0.45), pos(al, -4, 8.2, 0.45), al, al, 38);
    const kl = ease(t, 5.2, 5.6), ng = nega164(5.75, 5.75, 6.95), pp = t < 5.72 ? null : 'perplexo';
    grp(POVO, { homem: { e: pp || 'serenoN', look: lerp(0.2, -0.6, kl), cabeca: -5 * kl, nega: ng }, a3: { e: pp || 'alegre', look: lerp(0.1, -0.6, kl), cabeca: -5 * kl, nega: ng },
      merc: { e: pp || 'serenoN', look: lerp(0.25, -0.6, kl), cabeca: -5 * kl, nega: ng }, vend: { look: -0.4 } });
    _olhar = { k: 'homem', lado: -1, a: 5.2, b: 5.65 };
    _grupo = { nome: 'mundo', ks: ['homem', 'a3', 'merc'], n: 3 };
  } else if (t < 8.60) {
    // ——— 04 · "ele chega e manda:": João; em "chega" (7,48) leva a PENA ao tinteiro (por cima e pelo lado da prancha), VIRA o rosto para nós e fala ———
    _cena = '04 chega'; _foco = ['joao']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.12, PQ[1]], 7.26, 8.60, 8, 5, 4.0, 3.6, 1.3, 34);
    const Pm = t < 7.35 ? escrevePose(t) : t < 7.9 ? rumoTinteiro(t, 7.35, 7.77) : voltaDoTinteiro(t, 7.9, 8.5);
    P_('joao', ...PQ, joao({ e: t < 7.95 ? 'serenoN' : fC(7.95, 8.56), look: 0.5 * (1 - ease(t, 7.45, 7.85)), queixo: 0.3 * (1 - ease(t, 7.45, 7.85)), ...Pm }));
    penaEntra(ease(t, 7.75, 7.89));
    _falam.push('joao'); lamparina();
  } else if (t < 10.36) {
    // ——— 05 · "olha o tamanho do amor do pai:": três da comunidade na rua; eles ERGUEM o rosto para a luz ———
    //      [164 r1] a luz é a COLUNA do Pai que desce de fora do quadro ATRÁS dos três (o brilho entre e em volta deles) e a POÇA sob os pés; ela se ACENDE em "olha"
    //      e cresce até "tamanho"; em "amor" eles já estão com o rosto erguido (o grupo maior: ≥ 30% da altura)
    _cena = '05 amor'; _foco = ['cana', 'd5', 'am2']; _alt = 0.30; rua(); _luzPlano = true;
    const al = [RX, 1.25, 0.1]; camMove(t, 8.60, 10.36, pos(al, -6, 6.4, -0.75), pos(al, -4, 6.2, -0.75), al, al, 44);
    const ku = ease(t, 8.95, 9.4);
    grp(GLO, { cana: up(0.3, ku), d5: up(0, ku), am2: up(-0.3, ku) });
    luzNoGrupo(['cana', 'd5', 'am2'], ease(t, 8.62, 9.75), 'd5'); _luzGrupo = { ks: ['cana', 'd5', 'am2'], a: 9.75, b: 10.33, min: 40 };
    _grupo = { nome: 'comunidade', ks: ['cana', 'd5', 'am2'], n: 3 };
  } else if (t < 12.68) {
    // ——— 06 · "a gente é chamado de filho de deus…" (o MOMENTO-TÍTULO): a MENINA sozinha na rua, de perto; a LUZ do Pai a envolve por trás (contraluz atrás dos ombros:
    //      num close não vai coluna, regra 128); ela ERGUE o rosto para a luz do alto e abre as mãos (receber), sorrindo ———
    _cena = '06 filho'; _foco = ['filha']; _alt = 0.40; rua(); _luzPlano = true;
    ESC.filha = 0.72;
    const al = [FILHA_P[0], 0.85, FILHA_P[1]]; camMove(t, 10.36, 12.68, pos(al, -4, 3.7, -0.15), pos(al, -2, 3.4, -0.15), al, al, 44);
    const kl = ease(t, 10.6, 11.1), ku = ease(t, 10.75, 11.15);
    P_('filha', ...FILHA_P, { e: 'alegre', ergue: 1.8 * ku, look: 0, cima: 0.25 * ku, ...reta(SOLTO_O, CONCHA_B, ease(t, 11.2, 11.65)) });
    _contraK = kl; _contraQuem = ['filha'];   // [164 r1] a luz do Pai (no close, só o contraluz atrás dos ombros: regra 128) CHEGA nela em "chamado"
    _olhaLuz = { k: 'filha', a: 11.44, b: 12.64, min: 0.15 };   // "filho de Deus": o rosto erguido para a luz (≥ 15% da altura da cabeça, medido no desenho: K5)
    _luzGrupo = { ks: ['filha'], a: 11.2, b: 12.64, min: 40 };
  } else if (t < 15.16) {
    // ——— 07 · "e é mesmo". aí ele já corta:": João de perto; em "mesmo" (12,96) ACENA com a cabeça (sim, duas vezes) e fala; em "corta" (14,53) ergue o rosto, sério ———
    _cena = '07 mesmo'; _foco = ['joao']; _alt = 0.40; quarto();
    closeA(PQ, 12.68, 15.16, -12, -8, 3.3, 3.1, 1.36, 34);
    const kq = 0.28 * (ease(t, 12.95, 13.12) * (1 - ease(t, 13.14, 13.32)) + ease(t, 13.36, 13.53) * (1 - ease(t, 13.55, 13.74)));
    P_('joao', ...PQ, joao({ e: t < 14.4 ? fC(12.72, 13.84) : fC(14.53, 15.12), look: 0, queixo: kq, ergue: 0.25 * ease(t, 14.4, 14.75) }));
    _falam.push('joao'); penaNoTinteiro(); lamparina();
  } else if (t < 17.56) {
    // ——— 08 · "por isso o mundo não reconhece a gente",": a mulher da comunidade estende a palma para o rapaz "de fora", a3 (o gesto de "você", até perto dele: K6) ———
    //      [164 r1] SÓ os dois, de perto (≥ 30% da altura): a palma de a1 CHEGA no rapaz; em "não" (16,08) ele ergue a PALMA à frente do peito (o "não" aprovado, NAO_D:
    //      regra 3) e em "reconhece" VIRA A CABEÇA para o outro lado, de PERFIL (regras 131/175); ela fica TRISTE (olhos e boca de tristeza, o rosto para ele: regra 21)
    _cena = '08 nao reconhece'; _foco = ['a1', 'a3']; _alt = 0.30; rua();
    const al = [RX, 1.1, 0.3]; camMove(t, 15.16, 17.56, pos(al, 3, 5.2, -0.5), pos(al, 1, 5.0, -0.5), al, al, 40);   // câmera baixa: as cabeças contra o céu (regra 139)
    const kg = ease(t, 15.3, 15.75), kn = ease(t, 16.08, 16.33) * (1 - ease(t, 16.5, 16.78));   // a palma no "não"; depois de virar de perfil ela desce
    P_('a1', ...NREC.a1, { e: t < 16.75 ? 'alegre' : 'falaTriste', look: 0.35, cabeca: 3, ...reta(SOLTO_O, OFERECE, kg), ...(kg > 0.5 ? { concha: 'd' } : {}) });
    P_('a3', ...NREC.a3, { e: t < 16.05 ? 'serenoN' : 'perplexo', ...vira164(t, 16.32), ...nao164(kn) });   // [r2] gira 15,90–16,32; perfil em "reconhece" (16,32)
    _deFora = { fora: ['a3'], dentro: ['a1'] }; _palma164 = { k: 'a1', a: 15.75, b: 17.5 };
  } else if (t < 19.64) {
    // ——— 09 · "e alguém fica tipo: 'pera, por quê?',": o RAPAZ da comunidade de perto; em "pera" (18,64) abre as mãos (palmas para cima) e pergunta, a cabeça inclinada ———
    _cena = '09 pergunta'; _foco = ['servo']; _alt = 0.40; rua();
    ESC.servo = 0.9;
    closeA(SERVO_P, 17.56, 19.64, 6, 3, 3.1, 2.9, 1.15, 34, -0.35);
    const ka = ease(t, 18.3, 19.0);   // as mãos abrem devagar (0,7 s): de perto, mais rápido a mão saltava > 5% por quadro (regra 2)
    P_('servo', ...SERVO_P, { e: t < 18.55 ? 'serenoN' : fala(t, 18.64, 19.92, 'falaConfuso', 'confuso'), look: 0, cabeca: 5 * ka, ...abreConcha(ka) });
    _falam.push('servo');
  } else if (t < 20.69) {
    // ——— 10 · "e ele:": João responde, de perto, do outro lado ———
    _cena = '10 e ele'; _foco = ['joao']; _alt = 0.40; quarto();
    closeA(PQ, 19.64, 20.69, 14, 11, 3.4, 3.3, 1.3, 34);
    P_('joao', ...PQ, joao({ e: fC(19.96, 20.66), look: 0, ergue: 0.2 }));
    _falam.push('joao'); penaNoTinteiro(); lamparina();
  } else if (t < 23.10) {
    // ——— 11 · "'porque não reconheceu ele primeiro'.": JESUS na rua (o homem de turbante da comunidade atrás, à esquerda dele) estende a palma para o MESMO rapaz "de fora" do 08 (a3) ———
    //      [164 r1] de perto (Jesus e o rapaz ≥ 30% da altura; a2 atrás, à esquerda de Jesus, longe do gesto): em "não" (21,04) o rapaz ergue a PALMA à frente do peito
    //      e em "reconheceu" VIRA A CABEÇA de PERFIL para o outro lado; Jesus continua com a mão estendida (o convite fica), sereno
    _cena = '11 jesus'; _foco = ['jesus', 'a3']; _alt = 0.30; rua();
    const al = [(JNR.jesus[0] + JNR.a3[0]) / 2 - 0.3, 1.1, 0.3]; camMove(t, 20.69, 23.10, pos(al, -5, 6.6, -0.5), pos(al, -3, 6.4, -0.5), al, al, 40);
    const kg = ease(t, 20.75, 21.2), kn = ease(t, 21.04, 21.29) * (1 - ease(t, 21.46, 21.74));
    grp(JNR, { jesus: { e: t < 21.6 ? 'alegre' : 'serenoN', look: 0.5, ...reta(SOLTO_O, OFERECE, kg), ...(kg > 0.5 ? { concha: 'd' } : {}) }, a2: { e: 'serenoN', look: 0.4 },
      a3: { e: t < 21.0 ? 'serenoN' : 'perplexo', ...vira164(t, 21.28), ...nao164(kn) } });   // [r2] gira 20,86–21,28; perfil em "reconheceu" (21,28)
    _deFora = { fora: ['a3'], dentro: ['jesus', 'a2'] }; _palma164 = { k: 'jesus', a: 21.2, b: 23.05 };
  } else if (t < 25.30) {
    // ——— 12 · "e o mais doido é que, segundo ele,": João volta a ESCREVER; em "doido" (23,60) balança a cabeça devagar, maravilhado ———
    _cena = '12 segundo'; _foco = ['joao']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.12, PQ[1]], 23.10, 25.30, 6, 3, 3.6, 3.45, 1.2, 40);
    const kn = ease(t, 23.5, 23.8) * (1 - ease(t, 24.5, 24.8));
    P_('joao', ...PQ, joao({ e: t < 23.55 ? 'serenoN' : 'perplexo', look: 0.5, queixo: 0.25, nega: 9 * Math.sin((t - 23.5) * 5.2) * kn, ...escrevePose(t, 7) }));
    penaNaMao(); lamparina();
  } else if (t < 27.64) {
    // ——— 13 · "'agora a gente já é filho de deus',": a FAMÍLIA da comunidade (o pai, a mãe e a menina) na rua; em "agora" (25,39) a coluna do Pai desce atrás deles
    //      e eles ERGUEM o rosto, sorrindo ———
    _cena = '13 ja filho'; _foco = ['a1', 'filha', 'am1']; _alt = 0.30; rua(); _luzPlano = true;
    ESC.filha = 0.72;
    const al = [RX - 0.05, 1.25, 0.25]; camMove(t, 25.30, 27.64, pos(al, 4, 6.3, -1.0), pos(al, 2, 6.1, -1.0), al, al, 44);   // a câmera BAIXA (regra 139)
    const ku = ease(t, 25.6, 26.05);
    grp(FAM, { isaias: { e: 'calmo', look: 0.2 }, a1: up(0.4, ku), filha: up(0, ku), am1: up(-0.4, ku) });
    luzNoGrupo(['a1', 'filha', 'am1'], ease(t, 25.39, 26.5), 'filha'); _luzGrupo = { ks: ['a1', 'filha', 'am1'], a: 26.5, b: 27.6, min: 40 };   // [164 r1] a coluna do Pai atrás da família, a poça sob os pés
    _grupo = { nome: 'a gente', ks: ['a1', 'filha', 'am1'], n: 3 };
  } else if (t < 31.18) {
    // ——— 14 · "só que 'ainda nem apareceu direito o que a gente vai ser'.": o CREPÚSCULO, as primeiras estrelas; a MENINA sozinha ERGUE o rosto para o céu, curiosa,
    //      a cabeça inclinada (o que ela vai ser ainda não se vê) ———
    _cena = '14 ainda'; _foco = ['filha']; _alt = 0.40; rua('crepusculo164');
    ESC.filha = 0.72;
    const al = [FILHA_P[0] - 0.05, 0.95, FILHA_P[1]]; camMove(t, 27.64, 31.18, pos(al, -6, 2.9, -0.3), pos(al, -9, 2.75, -0.3), al, al, 44);
    const ku = ease(t, 27.7, 28.1), kc = ease(t, 28.85, 29.3);
    P_('filha', ...FILHA_P, { e: t < 28.9 ? 'alegre' : 'perplexo', look: -0.45, cabeca: -5 + 9 * kc, ergue: ku });
    estrelas113(t, 1);
  } else if (t < 33.07) {
    // ——— 15 · "ele solta assim, bem direto:": João de perto, do outro lado; fala olhando para nós ———
    _cena = '15 direto'; _foco = ['joao']; _alt = 0.40; quarto();
    closeA(PQ, 31.18, 33.07, -20, -17, 3.5, 3.35, 1.25, 34);
    P_('joao', ...PQ, joao({ e: fC(31.24, 33.04), look: 0, ergue: 0.25 * ease(t, 32.0, 32.35) }));
    _falam.push('joao'); penaNoTinteiro(); lamparina();
  } else if (t < 34.52) {
    // ——— 16 · "'quando ele se manifestar,": três da comunidade; a COLUNA do Pai desce atrás deles até "manifestar" (33,88) e eles ERGUEM o rosto ———
    _cena = '16 manifesta'; _foco = ['d1', 'cana', 'isaias']; _alt = 0.30; rua(); _luzPlano = true;
    const al = [RX, 1.25, 0.1]; camMove(t, 33.07, 34.52, pos(al, 4, 6.4, -0.75), pos(al, 3, 6.2, -0.75), al, al, 44);
    const ku = ease(t, 33.95, 34.35);
    grp(LOU, { d1: up(0.3, ku), cana: up(0, ku), isaias: up(-0.3, ku) });
    luzNoGrupo(['d1', 'cana', 'isaias'], ease(t, 33.3, 34.45), 'cana'); _luzGrupo = { ks: ['d1', 'cana', 'isaias'], a: 34.3, b: 34.5, min: 40 };   // [164 r1] a coluna desce de "se" a "manifestar" (devagar: sem salto de brilho)
    _grupo = { nome: 'comunidade', ks: ['d1', 'cana', 'isaias'], n: 3 };
  } else if (t < 36.37) {
    // ——— 17 · "a gente vai ser parecido com ele,": dois deles mais de perto, na luz; em "parecido" (35,24) os DOIS abrem as mãos do MESMO jeito e a luz os envolve
    //      por trás (o contraluz atrás dos ombros: ficam parecidos com a luz) ———
    _cena = '17 parecido'; _foco = ['d1', 'cana']; _alt = 0.30; rua(); _luzPlano = true;
    const al = [(PAR164.d1[0] + PAR164.cana[0]) / 2, 1.5, 0]; camMove(t, 34.52, 36.37, pos(al, -10, 5.3, -0.6), pos(al, -8, 5.0, -0.6), al, al, 44);   // câmera baixa: as cabeças acima da muralha (regra 139)
    const ka = ease(t, 35.05, 35.5), kc = ease(t, 35.0, 35.6);
    P_('d1', ...PAR164.d1, { ...up(0.3, 1, 1), ...reta(SOLTO_O, CONCHA_B, ka) });
    P_('cana', ...PAR164.cana, { ...up(0, 1, 1), ...reta(SOLTO_O, CONCHA_B, ka) });
    luzNoGrupo(['d1', 'cana'], 1, 'cana');   // [164 r2 · regra 61] a COLUNA do 16 continua acesa atrás de cana no 17 (no corte 16→17 a luz não some do céu)
    _contraK = Math.max(0.6, kc); _contraQuem = ['d1', 'cana'];   // [164 r1] a luz do 16 continua atrás deles (sem coluna: o contraluz) e CRESCE em "parecido"
    _luzGrupo = { ks: ['d1', 'cana'], a: 35.6, b: 36.33, min: 40 };
    _grupo = { nome: 'a gente', ks: ['d1', 'cana'], n: 2 };
  } else if (t < 38.70) {
    // ——— 18 · "porque vai ver ele como ele é'.": a mulher de perto, as mãos ainda abertas; em "ver" (37,04) ela ERGUE MAIS o rosto e os olhos para a luz que vem do alto,
    //      maravilhada. Nenhum rosto de Deus: só a luz, de fora do quadro ———
    _cena = '18 ver'; _foco = ['cana']; _alt = 0.40; rua(); _luzPlano = true;
    closeA(PAR164.cana, 36.37, 38.70, -8, -5, 3.2, 3.0, 1.4, 40, -0.3);
    const kv = ease(t, 36.6, 37.0);   // a virada para a luz termina NA palavra "ver" (37,04)
    // [164 r1 · regra 71] a CABEÇA se ergue para a luz do ALTO (no 17 ela já estava um pouco erguida, 26 px): o rosto sobe mais 34 px do desenho e a cabeça inclina
    //   um pouco; as pupilas no centro. K5 mede o rosto no desenho (≥ 15% da altura da cabeça)
    P_('cana', ...PAR164.cana, { e: 'alegre', look: 0, ergue: lerp(1, 2.3, kv), cima: 0.25, cabeca: -5 * kv, ...CONCHA_B });
    _contraK = 1; _contraQuem = ['cana'];
    _olhaLuz = { k: 'cana', a: 37.04, b: 38.64, min: 0.15 }; _luzGrupo = { ks: ['cana'], a: 36.4, b: 38.64, min: 40 };
  } else if (t < 41.72) {
    // ——— 19 · "e aí fecha com aquele puxão de realidade:": João escrevendo; em "fecha" (39,04) leva a PENA ao tinteiro, VIRA para nós e a mão vai ao PEITO ———
    _cena = '19 fecha'; _foco = ['joao']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.12, PQ[1]], 38.70, 41.72, -8, -5, 4.0, 3.5, 1.3, 34);
    const kf = ease(t, 39.3, 39.7);
    const Pm = { ...(t < 39.0 ? escrevePose(t, 7) : t < 39.5 ? rumoTinteiro(t, 39.0, 39.42, 7) : voltaDoTinteiro(t, 39.5, 40.1)), ...peitoE(t, 40.0) };
    P_('joao', ...PQ, joao({ e: t < 39.75 ? 'serenoN' : fC(39.75, 41.68), look: 0.5 * (1 - kf), queixo: 0.25 * (1 - kf), ergue: 0.3 * peitoK113(t, 40.0), ...Pm }));
    penaEntra(ease(t, 39.40, 39.54));
    _falam.push('joao'); lamparina();
  } else if (t < 43.36) {
    // ——— 20 · "quem segura essa esperança": o CREPÚSCULO; o VELHO da comunidade, de perto, SEGURA a LAMPARINA acesa com as duas mãos, à frente do corpo, os braços quase
    //      retos; em "segura" (41,92) ele ergue o rosto para o alto, sereno ———
    _cena = '20 esperanca'; _foco = ['anc1']; _alt = 0.40; rua('crepusculo164');
    closeA(ESP, 41.72, 43.36, 8, 6, 2.7, 2.55, 1.25, 38, -0.1);
    const ks = 1, ku = ease(t, 41.85, 42.3);
    P_('anc1', ...ESP, { e: 'alegre', look: 0, ergue: 1.6 * ku, cima: 0.2 * ku, ...lampaPose(ks) });   // [164 r1] o rosto erguido de verdade (42 px do desenho)
    lampadaNasMaos('anc1');
  } else if (t < 46.22) {
    // ——— 21 · "'vai se purificando', porque ele é puro": a FONTE da praça; o homem põe a mão em CONCHA no fio d'água (a água enche a palma e transborda: regra 98) e LAVA;
    //      em "puro" (45,44) a luz clara o envolve por trás e ele ERGUE o rosto, em paz ———
    _cena = '21 purifica'; _foco = ['d3']; _alt = 0.40; amb('praca'); _ceuLugar = 'praca'; FONTE.visible = true; _luzPlano = true;
    const al = [D3F[0] + 0.12, 1.15, D3F[1]]; camMove(t, 43.36, 46.22, pos(al, 10, 4.35, 0.15), pos(al, 9, 4.2, 0.15), al, al, 36);
    poe('d3', ...D3F);
    const kc = ease(t, 43.4, 43.75), ku = ease(t, 45.25, 45.7);
    const S = V3(BICO.x, 0.9, BICO.z), [su, sv] = uvVis('d3', S), FIO = JATO_D(su, sv);
    P_('d3', ...D3F, { e: 'alegre', look: 0.45 * ease(t, 43.4, 43.7) * (1 - ku), queixo: 0.2 * (1 - ku), ergue: 0.5 * ku, ...reta(SOLTO_O, FIO, kc), ...(kc > 0.5 ? { concha: 'd' } : {}) });
    const kk = ease(t, 43.62, 43.82);
    if (kc > 0.95) jatoNaMao('d3', 1, t, kk); else jatoAte(V3(BICO.x, PIA_H, BICO.z), t, true);
    _fonte = true; _agua164 = { k: 'd3', a: 43.84, b: 44.88 };   // "purificando": a água chega à concha
    _contraK = ku; _contraQuem = ['d3'];
    _inteiros = [['fio d\'água', [JATO_M]]];
  } else {
    // ——— 22 · "e isso mexe com tudo por dentro.": João de perto, a mão no PEITO, um sorriso pequeno, os olhos em nós ———
    _cena = '22 dentro'; _foco = ['joao']; _alt = 0.40; quarto();
    closeA(PQ, 46.22, DUR, 14, 10, 3.2, 3.0, 1.25, 34);
    const kp = ease(t, 46.35, 46.95);
    P_('joao', ...PQ, joao({ e: t < 46.6 ? 'serenoN' : 'alegre', cabeca: 3, ergue: 0.3 * kp, ...peitoE(t, 46.35) }));
    penaNoTinteiro(); lamparina();
  }
  // [164 · W11] a luz atrás de quem a recebe, POSTA depois do P_ do quadro (regra 198)
  if (_contraK > 0.01) for (const k of [].concat(_contraQuem)) if (cards[k] && cards[k].m.visible) contraluz(k, _contraK);
  _contra164 = { k: _contraK, quem: [].concat(_contraQuem) };
  if (_olhaLuz) _olhaLuz.ergue = (_pose[_olhaLuz.k] || {}).ergue || 0;
