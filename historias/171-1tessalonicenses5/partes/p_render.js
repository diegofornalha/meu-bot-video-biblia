  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  const quarto = () => { _fora = false; MESA_G.visible = false; amb('quarto164'); };   // o quarto de Paulo À NOITE (paredes altas: nada de céu, regra 89)
  const casa = () => { _fora = false; MESA_G.visible = false; MESA_LG.visible = false; CASA171.visible = true; amb('casa171'); };   // [171] a casa da família à noite (x = −2500)
  _ceuLugar = 'cafar';
  const rua = (a = 'cafar') => { amb(a); _ceuLugar = a; };
  const up = (lk, ku, amp = 1.8) => ({ e: 'alegre', look: lerp(lk, 0, ku), ergue: amp * ku, cima: 0.25 * ku });   // [164 r1 · regra 71] o rosto erguido para a luz do alto
  const nega171 = (t0, a, b, amp = 7) => amp * Math.sin((t - t0) * 9) * ease(t, a, a + 0.25) * (1 - ease(t, b - 0.3, b));
  const aceno = (a) => 0.28 * (ease(t, a, a + 0.17) * (1 - ease(t, a + 0.19, a + 0.37)) + ease(t, a + 0.41, a + 0.58) * (1 - ease(t, a + 0.6, a + 0.79)));   // o "sim" com a cabeça (de 164)
  // o gesto de "você" (regra 58): a palma da DIREITA para cima, estendida para o lado, o cotovelo baixo (de 107/108/164)
  const VOCE = { ...SOLTO_O, ...ikBaixo(1, 445, 575), concha: 'd' };
  let _contraK = 0, _contraQuem = 'paulo';
  if (t < 2.70) {
    // ——— 01 · "paulo tá ali escrevendo pros tessalonicenses,": o QUARTO à noite, a lamparina acesa; PAULO de pé na escrivaninha ESCREVE com a PENA (traços curtos
    //      na folha em branco), os olhos na folha; a câmera se aproxima ———
    _cena = '01 escreve'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.05, PQ[1]], 0, 2.70, -14, -10, 4.5, 4.25, 1.1, 34);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.5, queixo: 0.3, ...escrevePose(t) }); penaNaMao(); lamparina();
  } else if (t < 4.06) {
    // ——— 02 · "e a vida tá seguindo,": a RUA de dia; um homem PASSA andando da esquerda para a direita (câmera parada, ≥ 1/3 da largura: regra 10), tranquilo ———
    _cena = '02 seguindo'; _foco = [ANDA02.k]; _alt = 0.25; rua();
    const al = [RX, 1.0, ANDA02.z]; camAt(pos(al, 0, 6.7, -0.35), al, 40);
    const q = clamp((t - 2.70) / 1.36), x = lerp(ANDA02.x0, ANDA02.x1, q);
    P_(ANDA02.k, x, ANDA02.z, { e: 'alegre', look: 0.6, ...passo(t, 7.5) });
    _partida = { [ANDA02.k]: proj(x, 1.0, ANDA02.z)[0] }; _dirKey = 'segue';
  } else if (t < 6.52) {
    // ——— 03 · "mas ele puxa o assunto do 'dia do senhor'": Paulo PARA de escrever em "puxa" (4,52): a pena vai ao tinteiro, ele ergue o rosto, VIRA para nós e fala ———
    _cena = '03 puxa'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.12, PQ[1]], 4.06, 6.52, 8, 5, 4.0, 3.6, 1.3, 34);
    const Pm = t < 4.45 ? escrevePose(t) : t < 5.0 ? rumoTinteiro(t, 4.45, 4.87) : voltaDoTinteiro(t, 5.0, 5.6);
    P_('paulo', ...PQ, { e: t < 5.05 ? 'serenoN' : fC(5.05, 6.5), look: 0.5 * (1 - ease(t, 4.55, 4.95)), queixo: 0.3 * (1 - ease(t, 4.55, 4.95)), ...Pm });
    penaEntra(ease(t, 4.85, 4.99));
    _falam.push('paulo'); lamparina();
  } else if (t < 8.32) {
    // ——— 04 · "que ninguém controla.": um homem na rua ERGUE o rosto para o céu em "ninguém" (6,72) e, em "controla" (7,28), ABRE as mãos (palmas para cima) e balança
    //      a cabeça devagar: perplexo, ninguém sabe a hora (nunca bravo) ———
    _cena = '04 ninguem'; _foco = ['homem']; _alt = 0.40; rua();
    closeA(HOMEM04, 6.52, 8.32, -6, -3, 3.4, 3.2, 1.25, 38, -0.45);
    const ku = ease(t, 6.65, 7.05), ka = ease(t, 7.15, 7.85);
    P_('homem', ...HOMEM04, { e: t < 6.7 ? 'serenoN' : 'perplexo', look: 0, ergue: 1.2 * ku * (1 - 0.6 * ka), cima: 0.2 * ku * (1 - ka), nega: nega171(7.3, 7.3, 8.3, 6), ...abreConcha(ka) });
  } else if (t < 12.04) {
    // ——— 05 · "ele já corta: 'sobre tempos e datas, nem precisa eu explicar,": Paulo escreve; em "corta" (8,64) ERGUE a pena da folha (para de escrever), leva a pena ao
    //      tinteiro e fala para nós; em "nem precisa" (10,88) balança a cabeça devagar ("nem precisa"), sorrindo ———
    _cena = '05 corta'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.1, PQ[1]], 8.32, 12.04, -11, -8, 4.1, 3.6, 1.3, 34);
    const Pm = t < 8.62 ? escrevePose(t, 7) : t < 9.15 ? rumoTinteiro(t, 8.62, 9.04, 7) : voltaDoTinteiro(t, 9.15, 9.75);
    P_('paulo', ...PQ, { e: t < 9.2 ? 'serenoN' : fC(9.2, 12.0), look: 0.5 * (1 - ease(t, 8.7, 9.1)), queixo: 0.25 * (1 - ease(t, 8.7, 9.1)), nega: nega171(10.9, 10.9, 11.9, 6), ...Pm });
    penaEntra(ease(t, 9.05, 9.115));
    _falam.push('paulo'); lamparina();
  } else if (t < 13.16) {
    // ——— 06 · "vocês já sabem",": três da comunidade na rua, juntos; em "sabem" (12,56) ACENAM com a cabeça (sim), sorrindo ———
    _cena = '06 sabem'; _foco = ['d1', 'cana', 'isaias']; _alt = 0.30; rua();
    const al = [RX, 1.2, 0.05]; camMove(t, 12.04, 13.16, pos(al, 8, 6.3, -0.55), pos(al, 6, 6.1, -0.55), al, al, 44);
    const kq = aceno(12.5);
    grp(SAB06, { d1: { e: 'alegre', look: 0.2, queixo: kq }, cana: { e: 'alegre', look: 0, queixo: kq }, isaias: { e: 'alegre', look: -0.2, queixo: kq } });
    _grupo = { nome: 'vocês', ks: ['d1', 'cana', 'isaias'], n: 3 };
  } else if (t < 16.52) {
    // ——— 07 · "porque isso chega do nada, 'como ladrão de noite'.": a CASA à noite; o dono, à mesa, olha o pão sossegado; em "chega" (13,60) o VENTO abre a CORTINA da
    //      porta de repente (ninguém na porta: o ladrão é só a IDEIA), a noite azul aparece no vão e o luar entra no chão; em "ladrão" (14,96) ele VIRA a cabeça para a porta,
    //      assustado (olhos de choque, boca em O), desprevenido ———
    _cena = '07 ladrao'; _foco = ['d3']; _alt = 0.30; casa();
    const al = [CAX - 0.55, 1.1, -1.6]; camMove(t, 13.16, 16.52, pos(al, -17, 6.7, 0.3), pos(al, -15, 6.4, 0.3), al, al, 44);
    const kc = ease(t, 13.6, 14.3), kv = ease(t, 14.9, 15.3);
    P_('d3', ...CASA07, { e: t < 15.0 ? 'alegre' : 'choque', look: lerp(0.35, -0.6, kv), queixo: 0.25 * (1 - kv), cabeca: -6 * kv });
    cortina(t, kc); lamparina171();
    _olhar = { k: 'd3', lado: -1, a: 14.9, b: 15.35 };
  } else if (t < 18.90) {
    // ——— 08 · "aí ele solta a fofoca do clima geral:": Paulo de perto, do outro lado; em "solta" (17,04) ABRE a palma para nós (o "você", palma para cima) e fala, sorrindo ———
    _cena = '08 solta'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA(PQ, 16.52, 18.90, 14, 11, 3.4, 3.25, 1.3, 34);
    const kv = ease(t, 16.9, 17.4);
    P_('paulo', ...PQ, { e: fA(16.84, 18.88), look: 0, cabeca: 4 * kv, ...reta(SOLTO_O, VOCE, kv), ...(kv > 0.5 ? { concha: 'd' } : {}) });
    _falam.push('paulo'); penaNoTinteiro(); lamparina();
  } else if (t < 21.40) {
    // ——— 09 · "quando o povo tiver falando 'paz e segurança',": três na rua da feira, conversando à vontade (o dono da banca, à esquerda, fala e abre a palma);
    //      em "paz" (20,16) todos sorriem, tranquilos ———
    _cena = '09 paz'; _foco = ['d2', 'merc', 'd4']; _alt = 0.30; rua();
    const al = [BAX + 2.74, 1.2, -0.05]; camMove(t, 18.90, 21.40, pos(al, -10, 6.3, -0.55), pos(al, -9, 6.2, -0.55), al, al, 44);
    toldo(t, 0);
    const kv = ease(t, 19.5, 20.0) * (1 - ease(t, 20.85, 21.3));   // a mão volta para baixo antes do corte (regra 81: o 10 começa com ela solta)
    grp(PAZ09, { d2: { e: 'alegre', look: -0.4 }, merc: { e: fA(19.68, 21.36), look: 0.3, ...reta(SOLTO_O, VOCE, kv), ...(kv > 0.5 ? { concha: 'd' } : {}) }, d4: { e: 'alegre', look: -0.4 } });
    _falam.push('merc');
    _grupo = { nome: 'povo', ks: ['d2', 'merc', 'd4'], n: 3 };
  } else if (t < 25.00) {
    // ——— 10 · "é bem nessa hora que vem 'uma destruição repentina',": a banca de mais perto; em "vem" (22,64) o vento levanta poeira e sacode o toldo; em "destruição"
    //      (23,20) o TOLDO DESABA sobre o balcão e os vasos tombam (ninguém debaixo dele: K10); o dono, ao lado, se assusta (choque) e recua o corpo ———
    _cena = '10 destruicao'; _foco = ['merc']; _alt = 0.30; rua();
    const al = [BAX + 0.95, 1.1, -0.3]; camMove(t, 21.40, 25.00, pos(al, 22.6, 6.95, -0.45), pos(al, 22, 6.85, -0.45), al, al, 44);   // [171 r2b] a banca (estreita) INTEIRA à esquerda e o dono à direita (~/.cache/videos-biblia-chat/v173/r2b/b10r5.py)
    const kd = ease(t, 23.2, 23.62), ks = ease(t, 23.25, 23.6), sac = t > 22.6 && t < 23.25 ? 0.03 * Math.sin(t * 40) * ease(t, 22.6, 22.75) : 0;
    toldo(t, kd); TOLDO.rotation.z = sac; TOLDO.updateMatrixWorld(true);
    const ch = t < 23.28 ? 'alegre' : 'choque';
    grp(PAZ09, { d2: { e: ch, look: -0.6 * ks, lean: -5 * ks }, merc: { e: ch, look: -0.6 * ks, lean: -4 * ks }, d4: { e: ch, look: -0.6 * ks } });
    if (t > 22.62) for (let i = 0; i < 4; i++) { const f = ((t - 22.62) * 0.9 + i / 4) % 1; fumo(BAX + (-1.2 + 2.6 * f) * BANCA_F, 0.25 + 0.2 * Math.sin(i * 2 + t), BAZ + 0.9, 0.45, 0.35 * Math.sin(Math.PI * f) * ease(t, 22.62, 22.9) * (1 - ease(t, 24.3, 24.9)), '#efe2c4'); }
    if (t > 23.5) for (let i = 0; i < 5; i++) { const a = t - 23.5 - i * 0.05; if (a > 0) fumo(BAX + (-0.8 + 0.4 * i) * BANCA_F, B_H + 0.25 + 0.5 * a, BAZ + 0.35, 0.35 + 0.4 * a, 0.5 * Math.max(0, 1 - a / 1.2), '#f2e6cc'); }
    _transf = { nome: 'a banca (o toldo dela desaba)', objs: [BANCA171], P0: TOLDO_F0.clone(), P: frenteToldo(), naPalavra: t >= 23.62 && t < 24.0, fim: t >= 24.0 };   // regra 29: ≥ 15% do quadro na palavra e a borda da frente desce ≥ 15% da altura
  } else if (t < 28.76) {
    // ——— 11 · "igual dor de parto em grávida, que pega e não dá pra escapar.": uma GRÁVIDA na rua, serena; em "grávida" (26,08) as mãos descem para a BARRIGA
    //      (por baixo, a segurar); em "pega" (26,84) ela PARA, surpresa (olhos de choque, boca em O: sem dor pesada); em "escapar" (27,92) respira, serena: é a hora ———
    _cena = '11 gravida'; _foco = ['a1']; _alt = 0.40; rua();
    closeA(GRAV11, 25.00, 28.76, 10, 7, 3.6, 3.4, 1.15, 38, -0.1);
    const km = ease(t, 26.0, 26.5), kq = aceno(27.95) * 0.7;
    // [171 r2] as mãos POUSAM na barriga com os cotovelos dobrados junto do corpo (a esquerda em cima, a direita por baixo; antes desciam com os braços retos);
    //   em "dor de parto" (25,28) o rosto fica PREOCUPADO ('perplexo': sobrancelhas erguidas, boca fechada e reta, sem sorriso; nada de dor pesada, K11; 'firme' conta como raiva)
    //   [171 r2b] (a AUDIT Q acusou a1-1: com a mão em 258,612 o cotovelo esquerdo ficava 63 px para fora do ombro = mão no quadril, regras 4/82/197)
    //   as mãos ficam NA FRENTE e no MEIO da barriga (esquerda 295,625 em cima; direita 315,668 por baixo), cotovelos junto do corpo (27 e 5 px para fora do ombro);
    //   o caminho tem 2 trechos: primeiro as mãos deslizam para dentro rente ao pé da barriga (v≈688, braço quase esticado: o cotovelo não abre), depois sobem
    //   para a pose final (em linha reta, o cotovelo nunca passa de 36 px para fora, que é o da mão caída). ~/.cache/videos-biblia-chat/v173/r2b/sim11.mjs
    const MB0 = { ...SOLTO_O, ...ikBaixo(-1, 250, 688), ...ikBaixo(1, 350, 688) }, MB = { ...SOLTO_O, ...ikBaixo(-1, 295, 625), ...ikBaixo(1, 315, 668) };
    const km1 = ease(t, 26.0, 26.28), km2 = ease(t, 26.28, 26.6), MBt = km2 > 0 ? reta(MB0, MB, km2) : reta(SOLTO_O, MB0, km1);
    P_('a1', ...GRAV11, { e: t < 25.25 ? 'serenoN' : t < 26.84 ? 'perplexo' : t < 27.9 ? 'choque' : 'serenoN', look: 0, barriga: true, queixo: 0.15 * km * (1 - ease(t, 26.84, 27.14)) + kq, ...MBt });   // [171 r3] o queixo volta em 0,3 s (era um limiar em 26,84: a cabeça subia 14 px num quadro, K16)
    _gravida = { k: 'a1', a: 26.84, b: 28.7 };
  } else if (t < 30.66) {
    // ——— 12 · "só que ele vira pra eles e manda:": Paulo escreve; em "vira" (29,20) a pena vai ao tinteiro e ele VIRA a cabeça e os olhos para nós (para eles) e fala ———
    _cena = '12 vira'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA([PQ[0] + 0.12, PQ[1]], 28.76, 30.66, -8, -5, 4.0, 3.6, 1.3, 34);
    const kf = ease(t, 29.2, 29.6);
    const Pm = t < 28.80 ? escrevePose(t, 7) : t < 29.27 ? rumoTinteiro(t, 28.80, 29.14, 7) : voltaDoTinteiro(t, 29.27, 29.85);
    P_('paulo', ...PQ, { e: t < 29.9 ? 'serenoN' : fC(29.9, 30.64), look: lerp(0.5, -0.6, kf), queixo: 0.25 * (1 - kf), cabeca: -5 * kf, ...Pm });   // vira para ELES, à esquerda dele
    penaEntra(ease(t, 29.15, 29.215));
    _falam.push('paulo'); lamparina();
    _olhar = { k: 'paulo', lado: -1, a: 29.2, b: 29.65 };
  } else if (t < 34.58) {
    // ——— 13 · "'mas vocês não tão nas trevas pra esse dia pegar vocês desprevenidos',": a FAMÍLIA na casa, de pé, ACORDADA, na luz da lamparina (a sala não está escura);
    //      (a lamparina na prateleira da parede acima deles); em "pegar" (32,80) ninguém se assusta: eles se olham e voltam o rosto para nós, sorrindo (prontos) ———
    _cena = '13 trevas'; _foco = ['am1', 'cana', 'filha']; _alt = 0.28; casa();
    ESC.filha = 0.72;
    const al = [CAX + 1.34, 1.25, -0.5]; camMove(t, 30.66, 34.58, pos(al, 4, 6.3, 0.3), pos(al, 3, 6.15, 0.3), al, al, 44);   // [171 r2] a câmera na altura dos olhos (1,55 m; era 0,25 m, de baixo) e junto da família: a verga e o batente longe da cabeça de am1 (K14)
    const kv = ease(t, 32.8, 33.2), kn = ease(t, 33.6, 34.0);
    grp(FAM13, { am1: { e: 'alegre', look: lerp(0, 0.5, kv) * (1 - kn) }, cana: { e: 'alegre', look: lerp(0, -0.5, kv) * (1 - kn) }, filha: { e: 'alegre', look: lerp(0, -0.5, kv) * (1 - kn) } });
    cortina(t, 0); lamparina171(1.2);
    _grupo = { nome: 'vocês', ks: ['am1', 'cana', 'filha'], n: 3 };
  } else if (t < 37.30) {
    // ——— 14 · "e emenda que eles são 'filhos da luz,": três da comunidade na rua; a COLUNA de luz desce de fora do quadro ATRÁS deles (a poça sob os pés, o contraluz)
    //      de "são" (35,56) a "luz" (36,32) e eles ERGUEM o rosto para ela, sorrindo (o 05 de 164) ———
    _cena = '14 filhos luz'; _foco = ['cana', 'd5', 'am2']; _alt = 0.30; rua(); _luzPlano = true;
    const al = [RX, 1.25, 0.1]; camMove(t, 34.58, 37.30, pos(al, -6, 6.4, -0.75), pos(al, -4, 6.2, -0.75), al, al, 44);
    const ku = ease(t, 35.7, 36.2);
    grp(LUZ14, { cana: up(0.3, ku), d5: up(0, ku), am2: up(-0.3, ku) });
    luzNoGrupo(['cana', 'd5', 'am2'], ease(t, 35.3, 36.35), 'd5'); _luzGrupo = { ks: ['cana', 'd5', 'am2'], a: 36.35, b: 37.27, min: 40 };
    _grupo = { nome: 'eles', ks: ['cana', 'd5', 'am2'], n: 3 };
  } else if (t < 39.00) {
    // ——— 15 · "filhos do dia', não da noite.": a MENINA de perto, de dia; a luz a envolve por trás (o contraluz atrás dos ombros: num close não vai coluna, regra 128);
    //      ela ERGUE o rosto e abre as mãos (receber), sorrindo (o 06 de 164) ———
    _cena = '15 filhos dia'; _foco = ['filha']; _alt = 0.40; rua(); _luzPlano = true;
    ESC.filha = 0.72;
    const al = [FILHA15[0], 0.85, FILHA15[1]]; camMove(t, 37.30, 39.00, pos(al, -4, 3.7, -0.15), pos(al, -2, 3.45, -0.15), al, al, 44);
    const kl = ease(t, 37.3, 37.7), ku = ease(t, 37.35, 37.75);
    P_('filha', ...FILHA15, { e: 'alegre', ergue: 1.8 * ku, look: 0, cima: 0.25 * ku, ...reta(SOLTO_O, CONCHA_B, ease(t, 37.75, 38.2)) });
    _contraK = Math.max(0.6, kl); _contraQuem = ['filha'];
    _olhaLuz = { k: 'filha', a: 37.76, b: 38.96, min: 0.15 }; _luzGrupo = { ks: ['filha'], a: 37.76, b: 38.96, min: 40 };
  } else if (t < 42.00) {
    // ——— 16 · "e daí ele dá o recado direto, sem muita volta:": Paulo de perto; em "recado" (39,84) estende a palma para nós (o "você") e fala, firme e sereno ———
    _cena = '16 recado'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA(PQ, 39.00, 42.00, -20, -17, 3.5, 3.35, 1.25, 34);
    const kv = ease(t, 39.6, 40.1);
    P_('paulo', ...PQ, { e: fC(39.4, 41.98), look: 0, ergue: 0.2 * kv, ...reta(SOLTO_O, VOCE, kv), ...(kv > 0.5 ? { concha: 'd' } : {}) });
    _falam.push('paulo'); penaNoTinteiro(); lamparina();
  } else if (t < 44.18) {
    // ——— 17 · "'então não durmam como os outros;": a CASA à noite, do ALTO (câmera ≥ 35°): o avô DORME no catre (o desenho aprovado de 110, de olhos fechados);
    //      o rapaz, de pé junto da cortina, está ACORDADO, de olhos abertos, e olha a porta ———
    _cena = '17 durmam'; _foco = ['am1']; _alt = 0.25; casa(); _deitado = true;
    CAMA_P.copy(CATRE17);
    const al = [CAX + 0.75, 0.75, -0.4]; camMove(t, 42.00, 44.18, pos(al, 16, 5.55, 3.0), pos(al, 13, 5.4, 2.9), al, al, 46);
    catre({ th: -1.47, quem: 'velho', p: { e: 'sleep', blink: false, look: 0, ...SOLTO_O } }, L);
    const kl = ease(t, 43.2, 43.6);
    P_('am1', ...VIGIA17, { e: 'serenoN', look: lerp(0.45, -0.5, kl), cabeca: -3 * kl });
    cortina(t, 0); lamparina171();
    _inteiros = [['catre', [CAMA2D.m]]]; _catre171 = { min: 0.15 };
    _vigia = { k: 'am1', a: 42.0, b: 44.18 };
  } else if (t < 46.58) {
    // ——— 18 · "vigiem e sejam sóbrios'.": o rapaz de perto; em "vigiem" (44,24) VIRA a cabeça e os olhos para a porta, atento (olhos bem abertos); em "sóbrios" (45,40)
    //      volta o rosto para nós, de pé e firme, sereno e sorrindo (olhos claros: nada de cansaço ou de cambalear, K12) ———
    _cena = '18 vigiem'; _foco = ['am1']; _alt = 0.40; casa();
    closeA(VIGIA17, 44.18, 46.58, -16, -12, 3.1, 2.95, 1.3, 36, -0.05);
    const kv = ease(t, 44.2, 44.6), kb = ease(t, 45.2, 45.6);
    // [171 r2] em "vigiem" a cabeça VIRA de verdade para a porta (olhar −0,5 → −1,0, cabeça −8°); em "sóbrios" o rosto SÉRIO e firme (sereno de boca reta, sem sorriso;
    //   'firme' conta como raiva na AUDIT), o queixo um pouco erguido, voltado para nós
    P_('am1', ...VIGIA17, { e: 'serenoN', look: lerp(-0.5, -1.0, kv) * (1 - kb), cabeca: -8 * kv * (1 - kb), ergue: 0.3 * kb });
    cortina(t, 0); lamparina171();
    _vigia = { k: 'am1', a: 44.18, b: 46.58 };
  } else if (t < 49.80) {
    // ——— 19 · "no fim, fica essa sensação de alerta calmo:": a família de pé na sala, acordada, na luz da lamparina da parede; o rapaz olha a porta (à esquerda, atrás dele),
    //      a mãe olha para ele e depois para nós, serenos (alerta, mas em paz) ———
    _cena = '19 alerta'; _foco = ['am1', 'cana', 'filha']; _alt = 0.27; casa();
    ESC.filha = 0.72;
    const al = [CAX + 1.40, 1.25, -0.5]; camMove(t, 46.58, 49.80, pos(al, 2, 6.2, 0.3), pos(al, 1, 6.05, 0.3), al, al, 44);   // [171 r2] a câmera na altura dos olhos (1,55 m; era 0,95 m) e junto da família (K14)
    const kv = ease(t, 47.4, 47.8);
    grp(FAM13, { am1: { e: 'serenoN', look: -0.5 }, cana: { e: 'alegre', look: lerp(-0.5, 0.2, kv) }, filha: { e: 'alegre', look: -0.5, ergue: 0.3 } });   // [171 r2] o rapaz entra SÉRIO como saiu do 18 (regra 81: era 'alegre'): alerta, mas em paz
    cortina(t, 0); lamparina171(1.2);
    _vigia = { k: 'am1', a: 46.58, b: 49.80 };
    _grupo = { nome: 'família', ks: ['am1', 'cana', 'filha'], n: 3 };
  } else {
    // ——— 20 · "não é pra viver no escuro, é pra estar acordado por dentro.": Paulo de perto; em "não é" (49,84) balança a cabeça devagar; em "acordado" (51,92) a mão vai
    //      ao PEITO (abaixo da barba), os olhos abertos em nós, um sorriso pequeno ———
    _cena = '20 dentro'; _foco = ['paulo']; _alt = 0.40; quarto();
    closeA(PQ, 49.80, DUR, 10, 7, 3.25, 3.05, 1.25, 34);
    P_('paulo', ...PQ, { e: t < 51.7 ? fC(49.84, 51.4) : 'alegre', cabeca: 3, nega: nega171(49.9, 49.9, 51.2, 6), ergue: 0.3 * peitoK113(t, 51.5), ...peitoE(t, 51.5) });
    _falam.push('paulo'); penaNoTinteiro(); lamparina();
  }
  // [164 · W11] a luz atrás de quem a recebe, POSTA depois do P_ do quadro (regra 198)
  if (_contraK > 0.01) for (const k of [].concat(_contraQuem)) if (cards[k] && cards[k].m.visible) contraluz(k, _contraK);
  _contra164 = { k: _contraK, quem: [].concat(_contraQuem) };
  if (_olhaLuz) _olhaLuz.ergue = (_pose[_olhaLuz.k] || {}).ergue || 0;
