  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  const casa = () => { _fora = false; MESA_G.visible = false; MESA_LG.visible = false; CASA171.visible = true; MESINHA177.visible = false; amb('casa177'); };   // a casa do dono à noite (a de 171, x = −2500), um pouco mais clara que a de 171 (regra 15: o corte para a rua de dia)
  _ceuLugar = 'cafar';
  const rua = (a = 'cafar') => { amb(a); _ceuLugar = a; };
  const nega171 = (t0, a, b, amp = 7) => amp * Math.sin((t - t0) * 9) * ease(t, a, a + 0.25) * (1 - ease(t, b - 0.3, b));
  const aceno = (a) => 0.28 * (ease(t, a, a + 0.17) * (1 - ease(t, a + 0.19, a + 0.37)) + ease(t, a + 0.41, a + 0.58) * (1 - ease(t, a + 0.6, a + 0.79)));   // o "sim" com a cabeça (de 164)
  // o gesto de "você" (regra 58): a palma para cima, estendida para o lado, o cotovelo baixo (de 107/108/164/171); VOCE_E = o mesmo com a mão ESQUERDA
  const VOCE = { ...SOLTO_O, ...ikBaixo(1, 445, 575), concha: 'd' };
  const VOCE_E = { ...SOLTO_O, ...ikBaixo(-1, 155, 575), concha: 'e' };
  const VOCE_G = { ...SOLTO_O, ...ikBaixo(1, 462, 592), concha: 'd' };   // [177 r2] o mesmo gesto para os planos ABERTOS (01 e 18): a palma um pouco mais para fora e mais baixa, a ≥ 3% da barba (regra 199) com o corpo pequeno
  const voce = (k, E = VOCE) => ({ ...reta(SOLTO_O, E, k), ...(k > 0.5 ? { concha: E.concha } : {}) });
  if (t < 2.12) {
    // ——— 01 · "jesus tá ali falando com o pessoal,": a RUA de dia; JESUS (à esquerda) FALA com três discípulos, a palma aberta para eles; eles o escutam, sorrindo ———
    _cena = '01 falando'; _foco = ['jesus', 'd1', 'd4', 'd5']; _alt = 0.25; rua();
    const al = CAMP177.al; camMove(t, 0, 2.12, pos(al, CAMP177.y0, CAMP177.d0, CAMP177.dy), pos(al, CAMP177.y1, CAMP177.d1, CAMP177.dy), al, al, 44);
    const kv = ease(t, 0.7, 1.1);
    grp(JES01, { jesus: { e: fA(0.08, 2.04), look: 0.6, ...voce(kv, VOCE_G) }, d1: { e: 'alegre', look: -0.5 }, d4: { e: 'alegre', look: -0.55 }, d5: { e: 'alegre', look: -0.6 } });
    _falam.push('jesus');
    _grupo = { nome: 'pessoal', ks: ['d1', 'd4', 'd5'], n: 3 };
  } else if (t < 3.48) {
    // ——— 02 · "e a vida tá seguindo,": a mesma rua; um homem PASSA andando da esquerda para a direita (câmera parada, ≥ 1/3 da largura: regra 10), tranquilo (o 02 de 171) ———
    _cena = '02 seguindo'; _foco = [PASSA02.k]; _alt = 0.25; rua();
    const al = [RX, 1.0, PASSA02.z]; camAt(pos(al, 0, 6.7, -0.35), al, 40);
    const q = clamp((t - 2.12) / 1.36), x = lerp(PASSA02.x0, PASSA02.x1, q);
    P_(PASSA02.k, x, PASSA02.z, { e: 'alegre', look: 0.6, ...passo(t, 7.5) });
    _partida = { [PASSA02.k]: proj(x, 1.0, PASSA02.z)[0] }; _dirKey = 'segue';
  } else if (t < 7.04) {
    // ——— 03 · "só que ele já puxa um alerta bem direto. ele solta:": Jesus de perto; em "puxa" (4,12) fica sério e ESTENDE a palma para nós (o alerta) e fala, sereno ———
    _cena = '03 puxa'; _foco = ['jesus']; _alt = 0.40; rua();
    closeA(JQ, 3.48, 7.04, -10, -7, 3.5, 3.3, 1.25, 34);
    const kv = ease(t, 4.0, 4.4);
    P_('jesus', ...JQ, { e: t < 4.1 ? 'alegre' : fC(4.12, 6.96), look: 0, ergue: 0.2 * kv, ...voce(kv) });
    _falam.push('jesus');
  } else if (t < 8.42) {
    // ——— 04 · "'olhem, vigiem": um discípulo de perto; em "olhem" (7,12) VIRA a cabeça e os olhos para a rua (à direita), e em "vigiem" (7,76) ergue o rosto, atento,
    //      de olhos bem abertos ———
    _cena = '04 olhem'; _foco = ['d4']; _alt = 0.40; rua();
    closeA(DISC04, 7.04, 8.42, 8, 6, 3.2, 3.05, 1.25, 36, -0.05);
    const kl = ease(t, 7.12, 7.5), ku = ease(t, 7.76, 8.1);
    P_('d4', ...DISC04, { e: 'serenoN', blink: false, look: lerp(0, 0.8, kl), cabeca: 7 * kl, ergue: 0.3 * ku });
    _olhar = { k: 'd4', lado: 1, a: 7.12, b: 7.55 };
    _vigia = { k: 'd4', a: 7.76, b: 8.42 };
  } else if (t < 11.86) {
    // ——— 05 · "e orem, porque vocês não sabem quando vai ser o tempo": os três discípulos; em "orem" (8,64) JUNTAM as mãos na frente do peito, baixam a cabeça e
    //      fecham os olhos: oram, tranquilos ———
    _cena = '05 orem'; _foco = ['d1', 'd4', 'd5']; _alt = 0.30; rua();
    const al = [RX + 1.15, 1.15, -0.15]; camMove(t, 8.42, 11.86, pos(al, 8, 6.7, -0.75), pos(al, 5, 6.45, -0.75), al, al, 44);
    const kj = ease(t, 8.46, 8.86), kq = 0.35 * ease(t, 8.6, 9.0), kl = ease(t, 8.42, 8.8), e = t < 8.9 || t > 10.5 ? 'serenoN' : 'sereno';   // olhos fechados só 1,6 s (a AUDIT acusa olhos fechados > 2 s); depois continuam orando de cabeça baixa
    grp(ORA05, { d1: { e, look: 0, queixo: kq, ...JUNTA(kj) }, d4: { e, look: 0.8 * (1 - kl), cabeca: 7 * (1 - kl), ergue: 0.3 * (1 - kl), queixo: kq, ...JUNTA(kj) }, d5: { e, look: 0, queixo: kq, ...JUNTA(kj) } });
    _ora177 = { ks: ['d1', 'd4', 'd5'], ate: 9.0 };
    _grupo = { nome: 'vocês', ks: ['d1', 'd4', 'd5'], n: 3 };
  } else if (t < 15.98) {
    // ——— 06 · "e fica no ar aquela sensação de 'ok, mas quando?'.": um homem na rua; em "no ar" (12,20) ERGUE o rosto para o céu e, em "quando" (15,04), ABRE as mãos
    //      (palmas para cima) e balança a cabeça devagar: ninguém sabe a hora (perplexo, nunca bravo; o 04 de 171) ———
    _cena = '06 quando'; _foco = ['homem']; _alt = 0.40; rua();
    closeA(HOMEM06, 11.86, 15.98, -6, -3, 3.4, 3.2, 1.25, 38, -0.45);
    const ku = ease(t, 12.1, 12.5), ka = ease(t, 14.85, 15.45);
    P_('homem', ...HOMEM06, { e: t < 12.0 ? 'serenoN' : 'perplexo', look: 0, ergue: 1.2 * ku * (1 - 0.6 * ka), cima: 0.2 * ku * (1 - ka), nega: nega171(15.1, 15.1, 15.98, 6), ...abreConcha(ka) });
  } else if (t < 17.08) {
    // ——— 07 · "aí ele compara com um": Jesus de perto; em "compara" (16,40) abre a palma para o lado e fala ———
    _cena = '07 compara'; _foco = ['jesus']; _alt = 0.40; rua();
    closeA(JQ, 15.98, 17.08, 12, 10, 3.4, 3.3, 1.25, 34);
    const kv = ease(t, 16.2, 16.6);
    P_('jesus', ...JQ, { e: fC(16.05, 17.04), look: 0.2, ...voce(kv) });
    _falam.push('jesus');
  } else if (t < 19.50) {
    // ——— 08 · "homem que sai pra fora da própria terra,": a rua (câmera FIXA); o DONO, com o cajado de viagem, SAI andando da ESQUERDA para a DIREITA (≥ 1/3 da largura:
    //      regras 10/38/51) ———
    _cena = '08 sai'; _foco = ['merc']; _alt = 0.25; rua(); _dirKey = 'sai';
    const al = [RX - 0.6, 0.95, SAI08.z]; camAt(pos(al, 0, 9.6, 0.45), al, 36);
    const q = clamp((t - 17.08) / 2.45), x = lerp(SAI08.x0, SAI08.x1, q);   // anda até o corte (nada de passo parado)
    P_('merc', x, SAI08.z, { e: 'serenoN', look: 0.35, cajado: true, ...passo(t, 6.2) });
    _partida = { merc: proj(x, 1.0, SAI08.z)[0] };
  } else if (t < 24.52) {
    // ——— 09 · "deixa a casa e distribui autoridade pros servos, cada um com seu trabalho certinho.": a CASA (à noite, a lamparina acesa); o dono, já com o cajado de
    //      viagem, ESTENDE a palma para o primeiro servo em "distribui" (20,59), que acena que sim, e depois para o segundo em "cada um" (22,40), que acena também ———
    _cena = '09 distribui'; _foco = ['merc', 'servo', 'd3']; _alt = 0.25; casa(); MESINHA177.visible = true;
    const al = [CAX + 0.2, 1.25, -1.3]; camMove(t, 19.50, 24.52, pos(al, 0, 8.15, 0.3), pos(al, 0, 7.95, 0.3), al, al, 44);
    // [177 r2] a palma do dono vai ao 1º servo em \"distribui\" (20,59) e ao 2º em \"cada um\" (22,40); cada servo PEGA a sua peça (a vassoura, o cântaro) em \"trabalho\" (23,24)
    const kv = ease(t, 20.45, 20.85) * (1 - ease(t, 23.9, 24.4)), k2 = ease(t, 22.35, 22.75);
    const palma = { ...reta(SOLTO_O, reta(VOCE177, VOCE177_2, k2), kv), ...(kv > 0.5 ? { concha: 'd' } : {}) };
    const bS = braco177(TAR177[0], t), bD = braco177(TAR177[1], t);
    grp(CASA09, { merc: { e: fC(20.4, 24.3), look: lerp(0.45, 0.8, k2), cajado: true, ...palma }, servo: { e: 'alegre', look: -0.5, queixo: aceno(20.95), ...bS }, d3: { e: 'alegre', look: -0.6, queixo: aceno(22.9), ...bD } });
    objetos177(t, L);
    cortina(t, 0, 1); portaHora(1); lamparina171();   // [177 r2] o vão da porta (a meia-noite) aparece atrás do dono: sinal de NOITE no 09
    _falam.push('merc');
    _grupo = { nome: 'servos', ks: ['servo', 'd3'], n: 2 };
  } else if (t < 28.36) {
    // ——— 10 · "e ele ainda vira pro porteiro e manda na lata: 'fica de vigia'.": junto da PORTA; o dono VIRA a cabeça para o PORTEIRO em "vira" (25,09) e, em "manda"
    //      (25,92), estende a palma para ele e fala; em "vigia" (27,52) o porteiro acena que sim e olha para a porta ———
    _cena = '10 porteiro'; _foco = ['am1', 'merc']; _alt = 0.25; casa();
    const al = [CAX + 0.65, 1.2, -1.45]; camMove(t, 24.52, 28.36, pos(al, 2, 5.4, 0.3), pos(al, 0, 5.2, 0.3), al, al, 44);
    const kv = ease(t, 25.05, 25.45), km = ease(t, 25.85, 26.25) * (1 - ease(t, 27.7, 28.2)), kp = ease(t, 27.9, 28.3);
    grp(CASA10, { merc: { e: t < 28.05 ? fC(25.92, 28.0) : 'serenoN', look: lerp(0.2, -0.7, kv), cabeca: -7 * kv, cajado: true, ...voce(km, VOCE_E) },
      am1: { e: 'serenoN', blink: false, look: lerp(0.5, -0.6, kp), cabeca: -5 * kp, queixo: aceno(27.45) } });
    cortina(t, 0, 1); portaHora(1); lamparina171();
    _falam.push('merc');
    _olhar = { k: 'merc', lado: -1, a: 25.09, b: 25.5 };
    _vigia = { k: 'am1', a: 27.4, b: 28.36 };
  } else if (t < 30.82) {
    // ——— 11 · "porque o dono da casa pode voltar 'de tarde,": a mesma rua de 08 na TARDE (céu do crepúsculo); o dono VOLTA andando da DIREITA para a ESQUERDA ———
    _cena = '11 volta'; _foco = ['merc']; _alt = 0.25; rua('crepusculo'); _dirKey = 'volta';
    const al = [RX - 0.6, 0.95, VOLTA11.z]; camAt(pos(al, 0, 9.6, 0.45), al, 36);
    const q = clamp((t - 28.36) / 2.5), x = lerp(VOLTA11.x0, VOLTA11.x1, q);   // anda até o corte
    P_('merc', x, VOLTA11.z, { e: 'serenoN', look: -0.35, cajado: true, ...passo(t, 6.2) });
    _partida = { merc: proj(x, 1.0, VOLTA11.z)[0] };
    _hora177 = { pesos: { tarde: 1 } };
  } else if (t < 33.78) {
    // ——— 12 · "à meia-noite, no cantar do galo ou de manhã,": o PORTEIRO de pé junto da porta aberta (a cortina enrolada), ACORDADO, olhando para fora; pelo vão
    //      a hora passa NA palavra: a MEIA-NOITE (estrelas), o GALO cantando na madrugada (32,40), a MANHÃ (33,20) ———
    _cena = '12 horas'; _foco = ['am1']; _alt = 0.30; casa();
    const al = [CAX - 0.4, 1.15, -2.0]; camMove(t, 30.82, 33.78, pos(al, 4, 6.0, 0.25), pos(al, 2, 5.8, 0.25), al, al, 44);
    P_('am1', ...PORT12, { e: 'serenoN', blink: false, look: -0.6, cabeca: -5, ergue: 0.2 * ease(t, 32.3, 32.7) });
    cortina(t, 0, 1); portaHora(faseHora(t)); lamparina171();
    _vigia = { k: 'am1', a: 30.82, b: 33.78 }; _galo177 = true;
  } else if (t < 35.52) {
    // ——— 13 · "e ninguém tem como prever.": o porteiro de perto; volta o rosto para nós, ABRE as mãos (palmas para cima) e balança a cabeça devagar: ninguém sabe a hora;
    //      continua acordado, de olhos abertos ———
    _cena = '13 prever'; _foco = ['am1']; _alt = 0.40; casa();
    closeA(PORT12, 33.78, 35.52, -10, -8, 3.5, 3.35, 1.3, 36, -0.05);
    const kl = ease(t, 33.85, 34.25), ka = ease(t, 34.25, 35.05);
    P_('am1', ...PORT12, { e: t < 33.9 ? 'serenoN' : 'perplexo', blink: false, look: -0.6 * (1 - kl), cabeca: -5 * (1 - kl), ergue: 0.2 * (1 - kl), nega: nega171(34.4, 34.4, 35.5, 6), ...abreConcha(ka) });
    cortina(t, 0, 1); portaHora(3); lamparina171();
    _vigia = { k: 'am1', a: 33.78, b: 35.52 };
  } else if (t < 37.22) {
    // ——— 14 · "e jesus fala bem claro:": Jesus de perto, estende a palma para nós e fala, sereno ———
    _cena = '14 claro'; _foco = ['jesus']; _alt = 0.40; rua();
    closeA(JQ, 35.52, 37.22, -14, -11, 3.4, 3.25, 1.25, 34);
    const kv = ease(t, 35.9, 36.3);
    P_('jesus', ...JQ, { e: fC(35.6, 37.2), look: 0, ...voce(kv) });
    _falam.push('jesus');
  } else if (t < 38.92) {
    // ——— 15 · "'pra ele não chegar de repente": a CASA à noite, de dentro; a porta (a cortina enrolada) e a meia-noite lá fora; em "chegar" (37,84) o DONO, com o cajado
    //      de viagem, ENTRA pelo vão da porta, de repente, e dá dois passos para dentro da sala (sereno: é o dono que volta) ———
    _cena = '15 chegar'; _foco = ['merc']; _alt = 0.30; casa();
    const al = [PQ171.x, 1.1, -2.2]; camAt(pos(al, 0, 4.8, 0.2), al, 44);
    const q = clamp((t - 37.6) / 1.0), z = lerp(CHEGA15.z0, CHEGA15.z1, q);   // 0,7 m/s constante (o passo nunca fica parado)
    P_('merc', CHEGA15.x, z, { e: 'serenoN', look: 0, cajado: true, ...(q > 0 && q < 1 ? passo(t, 6.2) : {}) });
    cortina(t, 0, 1); portaHora(1); lamparina171();
  } else if (t < 40.62) {
    // ——— 16 · "e achar vocês dormindo'.": do ALTO (câmera ≥ 35°): um servo DORME no catre (o desenho aprovado de 110/171, de olhos fechados); o dono, de pé junto do pé
    //      do catre, em "achar" (38,96) baixa os olhos para ele, surpreso e triste (nada de raiva; não encosta nele: K18) ———
    _cena = '16 dormindo'; _foco = ['merc']; _alt = 0.25; casa(); _deitado = true;
    CAMA_P.copy(CATRE15);
    const al = [CAX + 0.99, 0.6, 0.1]; camAt(pos(al, 10, 6.6, 3.6), al, 46);
    catre({ th: -1.47, quem: 'd3', p: { e: 'sleep', blink: false, look: 0, ...SOLTO_O } }, L);
    const kv = ease(t, 38.95, 39.35);
    P_('merc', ...ACHA16, { e: t < 39.0 ? 'serenoN' : 'perplexo', look: -0.6 * kv, cabeca: -5 * kv, queixo: 0.25 * kv, cajado: true });
    cortina(t, 0, 1); lamparina171();
    _inteiros = [['catre', [CAMA2D.m]]]; _catre171 = { min: 0.15 };
    _chega177 = { k: 'merc' };
  } else if (t < 43.06) {
    // ——— 17 · "no fim, ele fecha sem enrolar:": Jesus de perto; em "fecha" (41,60) acena que sim, firme e sereno, e estende a palma ———
    _cena = '17 fecha'; _foco = ['jesus']; _alt = 0.40; rua();
    closeA(JQ, 40.62, 43.06, 10, 7, 3.3, 3.15, 1.25, 34);
    const kv = ease(t, 41.5, 41.9) * (1 - ease(t, 42.5, 43.0));
    P_('jesus', ...JQ, { e: fC(41.0, 43.0), look: 0, queixo: aceno(41.6), ...voce(kv) });
    _falam.push('jesus');
  } else if (t < 44.44) {
    // ——— 18 · "'o que eu digo pra vocês,": Jesus com dois discípulos; em "vocês" (43,72) estende a palma para eles ———
    _cena = '18 voces'; _foco = ['jesus', 'd1', 'd4', 'd5']; _alt = 0.25; rua();
    const al = CAMP177.al; camMove(t, 43.06, 44.44, pos(al, CAMP177.y1, CAMP177.d1, CAMP177.dy), pos(al, CAMP177.y1 + 1, CAMP177.d1, CAMP177.dy), al, al, 44);   // r2: sem aproximar (Jesus, na ponta esquerda, sai do quadro se a câmera chega mais perto)
    const kv = ease(t, 43.45, 43.85) * (1 - ease(t, 43.95, 44.38));   // a mão volta para baixo antes do corte (regra 81: o 19 começa com ela solta)
    grp(JES17, { jesus: { e: fC(43.07, 44.40), look: 0.6, ...voce(kv, VOCE_G) }, d1: { e: 'alegre', look: -0.5 }, d4: { e: 'alegre', look: -0.55 }, d5: { e: 'alegre', look: -0.6 } });
    _falam.push('jesus');
    _grupo = { nome: 'vocês', ks: ['d1', 'd4', 'd5'], n: 3 };
  } else if (t < 46.20) {
    // ——— 19 · "eu digo pra todo mundo:": Jesus na frente, virado para MAIS GENTE da rua (três outros, além dos discípulos); em "todo mundo" (45,12) Jesus ABRE as duas mãos (palmas para cima) para todos ———
    _cena = '19 todos'; _foco = ['jesus', 'a1', 'am2', 'a3']; _alt = 0.25; rua();
    const al = [RX + 0.3, 1.15, 0.0]; camMove(t, 44.44, 46.20, pos(al, -6, 8.15, -0.75), pos(al, -5, 7.95, -0.75), al, al, 44);
    const ka = ease(t, 44.9, 45.3), TODOS_M = { ...SOLTO_O, ...ikBaixo(-1, 175, 610), ...ikBaixo(1, 450, 610), concha: true };   // as duas palmas para cima, abertas para os lados e BAIXAS (longe da barba e do cabelo: regra 199)
    grp(TODOS18, { jesus: { e: fC(44.48, 46.16), look: -0.5, ...reta(SOLTO_O, TODOS_M, ka), ...(ka > 0.5 ? { concha: true } : {}) },
      a1: { e: 'alegre', look: 0.6 }, am2: { e: 'alegre', look: 0.55 }, a3: { e: 'alegre', look: 0.5 } });
    _falam.push('jesus');
    _grupo = { nome: 'todo mundo', ks: ['a1', 'am2', 'a3'], n: 3 };
  } else {
    // ——— 20 · "vigiem'.": o PORTEIRO de perto, junto da porta, na noite; em "vigiem" (46,24) VIRA a cabeça e os olhos para a porta, atento, de olhos bem abertos ———
    _cena = '20 vigiem'; _foco = ['am1']; _alt = 0.40; casa();
    const al = [PORT12[0] - 0.36, 1.25, -1.7]; camMove(t, 46.20, DUR, pos(al, -8, 4.7, 0.25), pos(al, -6, 4.55, 0.25), al, al, 40);   // [177 r2] plano mais aberto: o vão da porta (a noite azul) aparece à esquerda dele, para onde ele olha
    const kv = ease(t, 46.25, 46.65);
    P_('am1', ...PORT12, { e: 'serenoN', blink: false, look: lerp(-0.2, -0.9, kv), cabeca: -7 * kv });
    cortina(t, 0, 1); portaHora(1); lamparina171();
    _olhar = { k: 'am1', lado: -1, a: 46.24, b: 46.7 };
    _vigia = { k: 'am1', a: 46.20, b: DUR };
  }
