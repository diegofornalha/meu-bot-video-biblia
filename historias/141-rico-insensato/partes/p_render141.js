  // ——— [141] ajudantes do quadro (só câmera, adereços e poses já aprovadas: nenhum recurso novo de desenho, regra 191) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
              // a fala séria de olhos ABERTOS (129/133): o mesmo olho no plano parado e na fala
  // [141] a palma para CIMA só se abre perto do fim do caminho (k ≥ 0,8, a mão já acima de v 600): no meio do caminho ela passa pelo quadril e leria "dar de ombros" (D2)
  const vaiC = (P, k) => { const o = vai(P, k); if (k < 0.8) delete o.concha; return o; };
  const fAl = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);   // aceno suave (sobe e volta)
  // a MULTIDÃO em fileiras atrás de Jesus, à direita (a disposição aprovada de 099/101/105; todos olham para ele); quem ficaria fatiado na borda em QUALQUER quadro do plano sai do plano inteiro (grupo(): regras 26/165)
  const multidao = (p = {}, base = {}, fora = [], conta = false) => { const LL = Object.fromEntries(Object.entries(ARCO).filter(([k]) => !fora.includes(k))), v = grp(LL, { ...olhaPara(LL, JP[0]), ...p }, base); fora.forEach(k => v.add(k)); if (conta) _grupo = { nome: 'multidão', ks: MULT141.filter(k => v.has(k)), n: v.size, cabecas: true }; return v; };   // o GRUPO (G2) conta nos planos abertos da multidão (01/07/20)
  const praca = () => { amb('praca'); };
  const parabola = (a = 'campoL') => { amb(a); parab(); trigoPe(true); };   // [rev 4] o trigo em pé do 08 em todos os planos da parábola (regra 181)
  // [rev 1] o HALO atrás do rico que acompanha o feixe (o mesmo kh de feixeSobre: nasce quando a ponta passa o topo da cabeça — nunca antes, HALO ANTES)
  const haloFeixe = (k, kc = 1, la = 0.6) => { if (!_feixe) return; const u = clamp((topoCartao(k).y - _feixe.ponta) / 1.2, 0, 1); const kh = u * u * (3 - 2 * u); luzAtras(k, la * kh); contraluzDe(k, kh * kc); };   // (+ o contraluz de 133, aprovado, atrás do corpo)
  // [rev 1] o feixeSobre de 108 (o MESMO código: desce em 1 s, a poça pousa depois, o halo nasce quando a ponta passa a cabeça) com a força FEIXE_O141: contra o céu da NOITE
  //   (azul-escuro) a força 0,72 de 108 (afinada para o céu de dia) deixava a ponta acinzentada; as checagens de cor do eixo/bordas (sem cor, cinza, estourada) seguem as mesmas
  const FEIXE_O141 = 0.6;
  const feixeSobre141 = (k, a, X, Z, o = FEIXE_O141) => { const kd = ease(t, a, a + 1.0), kp = ease(t, a + 0.95, a + 1.35); feixeDesce(k, o, kd); if (_feixe) _feixe.tPoca = a + 1.4;
    POCA_H.position.set(X, 0.045, Z + 0.1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp;
    const u = _feixe ? clamp((topoCartao(k).y - _feixe.ponta) / 1.2, 0, 1) : 0, kh = u * u * (3 - 2 * u); brilha(k, 0.6 * kh); luzAtras(k, 0.6 * kh); };
  const lookJ = x => clamp((x - JP[0]) * 0.4, -0.6, 0.6);
  // [rev 1 · regra 3] a negação de cabeça de 139 (aprovada: 15 rad/s, a amplitude sobe e desce)
  const negaC = (t, a, b, amp = 13) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
  // [rev 1 · G1] o CARTÃO de k girado 'ang' graus (o corpo vira) para o ponto A (x, z): o sentido que aproxima a frente dele de A
  const giraPara = (k, A, ang) => { const m = cards[k].m, a0 = yawDe(m), d = [A[0] - m.position.x, A[1] - m.position.z], dot = a => Math.sin(a) * d[0] + Math.cos(a) * d[1], r = ang * Math.PI / 180;
    _giro141[k] = (dot(a0 + r) >= dot(a0 - r) ? 1 : -1) * r; };

  if (t < 4.40) {
    // ——— 01 · "jesus tá ali ensinando de boa, e a multidão tá naquele clima de ouvir e absorver,": a PRAÇA de dia, aberta e um pouco do alto; JESUS ensina com a palma
    //      para cima, a MULTIDÃO em fileiras atrás dele, à direita, todos olhando para ele (a câmera chega devagar) ———
    _cena = '01 ensina'; _foco = ['jesus']; _alt = 0.20; _fora = true; _mult = true;
    praca();
    const A0 = CAMW(-0.1, 0.25, 0.05), A1 = CAMW(-0.1, 0);
    camMove(t, 0, 4.40, A0[0], A1[0], A0[1], A1[1], 40);
    P_('jesus', ...JP, { e: fN(0.6, 4.1), look: 0.15, ...vaiC(FALA_J, ease(t, 0.5, 1.0)) }); _falam.push('jesus');
    multidao({}, { e: 'serenoN' }, [], true);
  } else if (t < 7.50) {
    // ——— 02 · "quando do nada um cara corta tudo por causa de herança.": mais perto, pela direita: Jesus, o HOMEM e o IRMÃO; em "corta" (5,48) o homem ergue a palma
    //      para Jesus (interrompe) e Jesus se vira para ele; o irmão, de lado, desvia o rosto em "herança" (6,84) ———
    _cena = '02 corta'; _foco = ['jesus', 'homem']; _alt = 0.25; _fora = true;
    praca();
    const al = [JP[0] + 0.45, 1.0, JP[1] - 0.7];
    camMove(t, 4.40, 7.50, cAng(al, 3, 6.2, 28), cAng(al, 2, 5.9, 28), al, al, 40);
    const kh = ease(t, 5.25, 5.7), kj = ease(t, 5.55, 6.0), ki = ease(t, 6.7, 7.1);
    P_('jesus', ...JP, { e: 'serenoN', look: lerp(-0.1, 0.45, kj), cabeca: 4 * kj, ...vaiC(FALA_J, 1 - kj) });
    multidao({ homem: { e: 'serenoN', look: -0.45, cabeca: -3, ...vaiC(MOSTRA_E, kh) },
      irmao: { e: ki > 0.5 ? 'sad' : 'serenoN', look: lerp(-0.4, 0.45, ki), cabeca: 5 * ki, queixo: 0.2 * ki } }, { e: 'serenoN' });   // (o homem e o irmão no MESMO grupo: quem ficaria meio escondido atrás deles sai do plano, regra 105)
  } else if (t < 11.10) {
    // ——— 03 · "ele chega e manda: 'mestre, fala pro meu irmão dividir comigo',": o HOMEM de perto, com o IRMÃO à direita (emburrado, o rosto virado para fora, os braços
    //      soltos: nada de briga); fala com Jesus (à esquerda, fora do quadro) e, em "irmão" (9,82), mostra o irmão com a palma DIREITA para cima ———
    _cena = '03 irmao'; _foco = ['homem', 'irmao']; _alt = 0.35; _fora = true;   // (0,35 ≥ o da base, 0,25 no verbo: a 40% os dois cartões ocupam o quadro inteiro e a palma do homem encosta na mão do irmão)
    praca();
    const al = [(ARCO.homem[0] + ARCO.irmao[0]) / 2, 1.2, (ARCO.homem[1] + ARCO.irmao[1]) / 2];
    camMove(t, 7.50, 11.10, cAng(al, -10, 5.80, 24), cAng(al, -9, 5.65, 24), al, al, 38);
    const kE = 1 - ease(t, 9.45, 9.85), kD = ease(t, 9.6, 10.05);
    const pH = { e: fN(8.2, 10.9), look: lerp(-0.45, 0.45, ease(t, 9.6, 9.95)), cabeca: lerp(-3, 3, ease(t, 9.6, 9.95)), ...SOLTO_O,
      armL: vaiC(MOSTRA_E, kE).armL, bendL: vaiC(MOSTRA_E, kE).bendL, armR: vaiC(MOSTRA_D, kD).armR, bendR: vaiC(MOSTRA_D, kD).bendR, concha: kE > 0.85 ? 'e' : kD > 0.85 ? 'd' : null }; _falam.push('homem');
    if (t >= 10.05) _aponta = { k: 'homem', alvo: 'irmao', side: 1, desde: 10.05 };
    multidao({ homem: pH, irmao: { e: 'sad', look: 0.5, cabeca: 5, queixo: 0.2 } }, { e: 'serenoN' });
  } else if (t < 15.30) {
    // ——— 04 · "e jesus fica tipo: 'pera… quem me colocou de juiz entre vocês?'": JESUS de perto, SERENO (olhos abertos, nada de pálpebra a meio); olha para o homem
    //      (à direita) e abre a palma DIREITA para cima, para ele, em "pera" (12,31), falando ———
    _cena = '04 juiz'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    praca();
    { const al = [JP[0], 1.35, JP[1]]; camMove(t, 11.10, 15.30, cAng(al, -12, 3.4, 24), cAng(al, -10, 3.25, 24), al, al, 34); }
    P_('jesus', ...JP, { e: fN(12.31, 14.9), look: 0.45, cabeca: 4, ...vaiC(FALA_J, ease(t, 12.1, 12.55)) }); _falam.push('jesus');
    // (a multidão fica atrás e à direita, FORA deste close de cima: o fundo é o chão da praça)
  } else if (t < 18.10) {
    // ——— 05 · "aí ele vira pra geral e solta, bem seco:": mais aberto: Jesus na frente e o POVO nas fileiras atrás, à direita; em "vira" (15,95) a cabeça e as pupilas
    //      giram do homem (perto, à direita) para o povo (mais ao fundo), a palma desce; em "seco" (17,64) o rosto fica SÉRIO (sem sorriso, sem raiva) ———
    _cena = '05 vira'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    praca();
    const al = [JP[0] + 0.45, 0.9, JP[1] - 1.6];
    camMove(t, 15.30, 18.10, cAng(al, 8, 7.4, 32), cAng(al, 7, 7.1, 32), al, al, 40);
    const kv = ease(t, 15.9, 16.45), POVO = [(ARCO.povo1[0] + ARCO.povo2[0]) / 2, ARCO.d2[1]];
    P_('jesus', ...JP, { e: 'serenoN', look: lerp(0.45, 0.2, kv), cabeca: lerp(4, 0, kv), ...vaiC(FALA_J, 1 - ease(t, 15.85, 16.35)) });
    giraPara('jesus', POVO, 22 * kv); _giroD141 = { k: 'jesus', a: 15.9, b: 16.45, alvo: POVO };   // [rev 1] o CORPO (o cartão) gira 22° para o povo em "vira" (G1: ≥ 15°)
    multidao({}, { e: 'serenoN' });
  } else if (t < 22.05) {
    // ——— 06 · "'cuidado com a ganância; a vida não é a soma do que você tem.'": JESUS de perto, SÉRIO e firme (olhos abertos, boca falaN, sem raiva), as mãos quietas;
    //      em "não é a soma" (20,22–20,89) a CABEÇA balança (o "não" de 139) ———
    _cena = '06 cuidado'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    praca();
    { const al = [JP[0], 1.35, JP[1]]; camMove(t, 18.10, 22.05, cAng(al, -6, 3.1, 22), cAng(al, -5, 3.0, 22), al, al, 34); }
    P_('jesus', ...JP, { e: fN(18.27, 21.81), look: 0.15, cabeca: 2, nega: negaC(t, 20.15, 21.3), ...SOLTO_O }); _falam.push('jesus');
    _nao141 = { k: 'jesus', a: 20.15, b: 21.3 };   // [rev 1 · regra 3] o "não" é a CABEÇA que balança em "não é a soma" (a de 139, NG), as mãos quietas embaixo (sem palma de pé, sem aceno)
    // (a multidão fica atrás e à direita, FORA deste close de cima: o fundo é o chão da praça)
  } else if (t < 24.35) {
    // ——— 07 · "e pra deixar bem claro, ele puxa a história": a praça aberta, pela direita; Jesus abre a palma ESQUERDA para cima, para o povo,
    //      contando (em "puxa", 23,56) ———
    _cena = '07 historia'; _foco = ['jesus']; _alt = 0.20; _fora = true; _mult = true;
    praca();
    const A0 = CAMW(-0.15, 0.2, 0.05), A1 = CAMW(-0.15, -0.05);
    camMove(t, 22.05, 24.35, A0[0], A1[0], A0[1], A1[1], 40);
    const kf = ease(t, 23.3, 23.75);
    const A = vaiC(FALA_J, kf);
    P_('jesus', ...JP, { e: fN(22.19, 24.3), look: 0.3, cabeca: 3, ...A }); _falam.push('jesus');
    multidao({}, { e: 'serenoN' }, [], true);
  } else if (t < 26.10) {
    // ——— 08 · "de um rico que colhe demais e pensa:": [moldura] PERTO (o rico ≥ 40%), de tarde no dourado da lembrança, num canto do campo com TRIGO EM PÉ: o rico olha o
    //      trigo, se ABAIXA (o corpo inclinado), pega pela amarração um feixe em pé no meio do trigo (em "colhe", 25,01), PUXA-o para cima (o feixe sai do trigo), se
    //      endireita com ele na mão e, em "pensa" (25,68), fica perplexo (a pilha fica fora deste quadro: ele a leva no 09) ———
    _cena = '08 colhe'; _foco = ['rico']; _alt = 0.40; _fora = true;
    parabola(); CEL_G.visible = false;   // (o celeiro grande ainda não existe: regra 169)
    const al = [RW[0] - 0.45, 1.6, RW[1] + 0.2];
    camMove(t, 24.35, 26.10, pos(al, 182, 5.3, -0.9), pos(al, 181, 5.1, -0.9), al, al, 40);   // (a câmera BAIXA: o horizonte abaixo da cabeça, o céu atrás dela)
    poe('rico', ...RW);
    const T = COL_T, kb = ease(t, T[0], T[1]), ku = ease(t, T[1], T[2]), kh = ease(t, T[2], T[3]);
    const Hup = FC_P0.clone().add(COL_UP);   // a mão no fim do PUXÃO
    const ln = t < T[1] ? COL_L[0] * kb : t < T[2] ? lerp(COL_L[0], COL_L[1], ku) : COL_L[1] * (1 - kh);
    const GRAB = alcancaD(FC_P0, COL_L[0]), UP = alcancaD(FC_P0.clone().lerp(Hup, ku), ln), UPF = alcancaD(Hup, COL_L[1]);
    const A = t < T[1] ? reta(SOLTO_O, GRAB, kb) : t < T[2] ? UP : reta(UPF, COL_HOLD, kh);
    P_('rico', ...RW, { e: t < 25.68 ? 'serenoN' : 'perplexo', look: t < T[2] ? 0.45 : lerp(0.45, 0.2, kh), cabeca: 3, ...A, lean: ln });
    if (t < T[1]) feixeEm41(FC_P0);
    else { const H = maoW('rico', 1), G = cartaoW('rico', cam.position.toArray(), ...bracoPos(_angPad(GRAB), 1).mao, COL_L[0]); feixeEm41(FC_P0.clone().add(raioProf(H, FC_P0).sub(raioProf(G, FC_P0)))); segura('feixe', 'rico', 1, H); }   // (o feixe acompanha a mão desde a pega: pego pela palha, um palmo acima da amarração)
    _obj = ['o feixe colhido', [FEIXE_C]]; _objMin = 0.10;
    _colhe141 = { lean: t >= T[1] - 0.02 && t <= T[1] + 0.02 ? ln : null, sobe: t >= T[2] ? new THREE.Box3().setFromObject(FEIXE_C, true).min.y : null };
  } else if (t < 28.40) {
    // ——— 09 · "'o que eu faço, não cabe em lugar nenhum',": [moldura] junto da PILHA, pela direita: o rico chega com o feixe na mão (a mesma pose do fim do 08: regra 81),
    //      se abaixa um pouco e o PÕE em pé ao lado da pilha (26,35–26,85: a pilha cresce), solta e fica PERPLEXO, de mãos soltas, olhando a pilha (o olhar, não a mão no
    //      queixo); o feixe fica onde ele o pôs (regra 169) ———
    _cena = '09 naocabe'; _foco = ['rico']; _alt = 0.40; _fora = true;
    parabola(); CEL_G.visible = false;
    const al = AL09();
    camMove(t, 26.10, 28.40, CAM09[0](), CAM09[1](), al, al, 38);
    sacosEm(PILHA_B, PILHA9, L); feixesEm(PILHA_B);
    poe('rico', ...RS);
    const F = poeFeixe(), kd = ease(t, PUT_T[0], PUT_T[1]), kv = ease(t, PUT_T[1], PUT_T[2]);
    const A = t < PUT_T[1] ? reta(COL_HOLD, F.pose, kd) : reta(F.pose, CARREGA, kv), ln = PUT_L * (t < PUT_T[1] ? kd : 1 - kv);
    P_('rico', ...RS, { e: 'perplexo', look: 0.45, cabeca: 4, ...A, lean: ln });
    if (t < PUT_T[1]) { const H = maoW('rico', 1); feixeEm41(raioProf(H, atras(H, 0.05)).add(V3(0, COL_DY, 0))); segura('feixe', 'rico', 1, H); }
    else feixeEm41(atras(F.H, 0.05).add(V3(0, COL_DY, 0)));
    _duvida = { ks: ['rico'], desde: 26.2 };
  } else if (t < 29.70) {
    // ——— 10 · "aí ele: 'já sei,": [moldura] o rico diante do celeiro PEQUENO (o único que existe); em "já sei" (29,19: o tempo conferido no áudio) o rosto se abre
    //      (perplexo → neutro → alegre: regra 72); a mão ESQUERDA espalmada vai à fachada, na quina, e o corpo se inclina (29,30–29,65); na pausa (29,65–29,82) o corte para
    //      o 10b com a mão na parede (regra 81) ———
    _cena = '10 derrubo'; _foco = ['rico']; _alt = 0.30; _fora = true;
    parabola(); CEL_G.visible = false;
    const al = [RA[0] - 0.8, 1.1, RA[1] - 0.3], al2 = [RA[0] - 0.4, 1.1, RA[1] - 0.3];
    camMove(t, 28.40, 29.70, cAng(al, 7, 7.8, 21), cAng(al2, 0, 6.6, 21), al, al2, 36);   // [rev 5] fecha no fim (o 10b abre: sem jump cut)
    celeiroTomba(0); poe('rico', ...R10);
    const kc = ease(t, EMP_T[0], EMP_T[1]), ln = EMP_LEAN * kc;
    if (t >= EMP_T[1]) _empurra141 = { k: 'rico', maos: [[-1, empW(EMP_L)]] };   // (EP: a mão NA fachada enquanto empurra)
    const A = t < EMP_T[1] ? reta(SOLTO_O, empurraPose(empW(EMP_L), EMP_LEAN), kc) : empurraPose(empW(EMP_L), EMP_LEAN);
    P_('rico', ...R10, { e: t < 28.95 ? 'perplexo' : t < 29.19 ? 'serenoN' : fAl(29.19, 29.65), look: lerp(0, -0.5, kc), cabeca: -4 * kc, ...A, lean: ln }); if (t >= 29.19) _falam.push('rico');   // [rev 5] o rosto se abre em "já sei" (29,19), não antes
  } else if (t < 30.75) {
    // ——— 10b · "derrubo meus celeiros'": [moldura] mais aberto, a fachada em três quartos: o celeiro pequeno TOMBA DE LADO NA TELA (o pivô, a aresta de baixo da parede
    //      esquerda, sempre no chão). Em "derrubo" (29,82–30,08) a mão esquerda fica NA fachada e o rico a ACOMPANHA (passos curtos) até o celeiro passar do ponto de
    //      equilíbrio (30,05); dali ele cai sozinho e deita no chão (30,25); o rico se endireita, dá uns passos até ele e, em "celeiros", mostra com a palma o celeiro caído
    //      (30,50). [rev 5] o rico ≥ 25% (plano de verbo) e o celeiro ≥ 15% o plano inteiro; o alvo da câmera na altura do corpo ———
    _cena = '10b tomba'; _foco = ['rico']; _alt = 0.25; _fora = true;
    parabola(); CEL_G.visible = false;
    if (t < CAM10B.T[1]) camMove(t, CAM10B.T[0], CAM10B.T[1], camH(CAM10B.a, CAM10B.yaw, CAM10B.D[0], CAM10B.y), camH(CAM10B.b, CAM10B.yaw, CAM10B.D[1], CAM10B.y), CAM10B.a, CAM10B.b, 36);
    else camMove(t, CAM10B.T[1], 30.75, camH(CAM10B.b, CAM10B.yaw, CAM10B.D[1], CAM10B.y), camH(CAM10B.c, CAM10B.yaw, CAM10B.Dc, CAM10B.y), CAM10B.b, CAM10B.c, 36);
    const k = derrK(t).k, tc = Math.min(t, EMP_T[2]), kp = derrK(tc).k;
    celeiroTomba(kp); const Wc = empW(EMP_L); celeiroTomba(k); celeiroAmassa(ease(t, DERR_T[1][1] - 0.05, DERR_T[1][1] + 0.10));   // [rev 5 · regra 107] o telhado amassa no baque (sem a seta "<")
      // (depois de 29,95 a mão fica onde a parede estava ao passar do equilíbrio)
    const dx = ricoDx(t), ln = empLean(kp) * (1 - ease(t, DERR_T[1][1], DERR_T[1][1] + 0.3));
    const km = ease(t, EMP_T[2] + 0.03, DERR_T[1][1] + 0.2);   // [rev 5] solta a parede e a mão desce para a palma do "celeiros" (sem ficar no ar onde a parede estava)
    if (t <= EMP_T[2]) _empurra141 = { k: 'rico', maos: [[-1, Wc]] };
    poe('rico', R10[0] - dx, R10[1]);
    const EMP = empurraPose(Wc, empLean(kp));
    const A = km <= 0 ? EMP : reta(EMP, LONGE_E, km);
    const anda = t > DERR_T[0][0] && t < PASSO2[1] ? passo(t, 9) : {};
    P_('rico', R10[0] - dx, R10[1], { e: t < DERR_VERBO[0] ? 'alegre' : t < DERR_T[1][1] + 0.05 ? fN(29.82, 30.72) : fAl(29.82, 30.72), look: -0.5, cabeca: -4, ...A, lean: ln, ...anda }); _falam.push('rico');
    if (t >= 30.50) _mostra141 = { k: 'rico', sd: -1, alvo: portaW(CEL_P), nome: 'o celeiro pequeno', desde: 30.50 };
    _transf = { nome: 'o celeiro pequeno', objs: [CEL_P], P0: TOPO_P(0), P: TOPO_P(k), naPalavra: t >= DERR_VERBO[0] && t <= DERR_VERBO[1], fim: t > 30.75 - 1.5 / 30 };   // (regra 29: o bloco do motor)
  } else if (t < 32.25) {
    // ——— 11 · "'e faço outros maiores.'": [moldura] o outro lado: o celeiro GRANDE SOBE NA TELA atrás à direita (regra 169: as paredes em três etapas em "faço"–"maiores",
    //      depois o telhado); o rosto e a palma passam para ele e, em "maiores" (31,49), a palma DIREITA o mostra ———
    _cena = '11 maiores'; _foco = ['rico']; _alt = 0.30; _fora = true;
    parabola('campoM');
    const al = [RA[0] + 0.6, 1.3, RA[1]];   // pela esquerda: atrás da cabeça, as tábuas do celeiro grande (longe da porta e do canto da casa)
    camMove(t, 30.75, 32.25, cAng(al, -26, 7.7, 21), cAng(al, -24, 7.4, 21), al, al, 36);
    { const o = obraK(t); celeiroObra(CEL_G, o.h, o.tel); }
    const ke = 1 - ease(t, 30.75, 31.1), kd = ease(t, 31.05, 31.5);
    P_('rico', ...RA, { e: fAl(30.79, 31.98), look: lerp(-0.5, 0.5, ease(t, 30.8, 31.2)), cabeca: lerp(-4, 4, ease(t, 30.8, 31.2)), ...SOLTO_O,
      armL: vaiC(LONGE_E, ke).armL, bendL: vaiC(LONGE_E, ke).bendL, armR: vaiC(LONGE_D, kd).armR, bendR: vaiC(LONGE_D, kd).bendR, concha: ke > 0.85 ? 'e' : kd > 0.85 ? 'd' : null }); _falam.push('rico');
    if (t >= 31.5) _mostra141 = { k: 'rico', sd: 1, alvo: portaW(CEL_G), nome: 'o celeiro grande', desde: 31.5 };
  } else if (t < 37.00) {
    // ——— 12 · "o cara vai se convencendo sozinho: 'agora sim, tenho pra muitos anos…'": [moldura] diante do celeiro GRANDE, pronto, com a porta CHEIA de sacos; o rico
    //      satisfeito, acena com a cabeça em "agora sim" (34,21) e mostra o celeiro com a palma direita em "tenho" (35,15) ———
    _cena = '12 anos'; _foco = ['rico']; _alt = 0.35; _fora = true;
    parabola();
    const al = [RG41[0] + 0.6, 1.25, RG41[1]];   // mais perto, pela direita: a pilha na porta fica ATRÁS dele, à direita; atrás da cabeça, as tábuas do celeiro (longe da porta)
    camMove(t, 32.25, 37.00, pos(al, 4, 6.0, 0.35), pos(al, 3, 5.8, 0.35), al, al, 38);
    sacosEm(PORTA_SACOS(), PILHA6, L);
    const km = Math.max(1 - ease(t, 32.9, 33.35), ease(t, 34.9, 35.35) * (1 - ease(t, 36.5, 36.95)));   // a palma direita (que vem do plano 11) desce, volta em "tenho" e desce no fim
    P_('rico', ...RG41, { e: fAl(34.21, 36.52), look: 0.3, cabeca: 3, aceno: pulsoAc(t, [34.25, 35.6], 5, 0.45), ...vaiC(MOSTRA_D, km) }); if (t >= 34.21) _falam.push('rico');
    _obj = ['os sacos no celeiro', SACOS.slice(0, 6).map(A => A.m)]; _objMin = 0.10;
  } else if (t < 41.60) {
    // ——— 13 · "'vou descansar, comer, beber e curtir', como se isso garantisse tudo.": [moldura] a MESA farta diante da casa, no fim da tarde dourado; o rico EM PÉ AO LADO
    //      dela, de corpo inteiro, sorridente (aqui o sorriso é o papel), com um PÃO na mão esquerda: em "comer" (38,23) leva o pão à BOCA (o caminho de 107) e baixa; acena
    //      com a cabeça em "curtir" (39,21); nada de taça, nada de bebedeira ———
    _cena = '13 mesa'; _foco = ['rico']; _alt = 0.40; _fora = true;
    parab(); amb('campoL', 'noiteL', 0.2 * ease(t, 40.6, 41.55));   // "como se isso garantisse tudo": a tarde COMEÇA a cair (até o meio do caminho; a noite inteira vem no corte, a pele nunca muda > 15%)
    MESA_G.visible = true;
    const al = [(M41.x - M41_W / 2 + RM[0] + 0.3) / 2, 1.0, RM[1]];   // [rev 1] a MESA INTEIRA e o rico de corpo inteiro (a mesa cortada pela borda era CENÁRIO FATIADO)
    camMove(t, 37.00, 41.60, pos(al, 12, 6.1, 0.35), pos(al, 10, 5.95, 0.35), al, al, 38);
    const ida = t < 38.45, kb = ida ? ease(t, 37.70, 38.06) : 1 - ease(t, 38.52, 38.85), k2 = ida ? lin(t, 38.06, 3 / 30) : 1 - lin(t, 38.45, 3 / 30);   // (107: entra e sai da boca em 3 quadros; em 2 a mão saltava 5%)
    P_('rico', ...RM, { e: fAl(37.19, 39.67), look: -0.2, aceno: pulsoAc(t, [39.25], 5, 0.45), queixo: 0.3 * k2, ...paoBoca(kb, k2), paoMao: 'e' }); _falam.push('rico'); segura('pão', 'rico', -1, maoW('rico', -1));
    _mesa141 = { k: 'rico' }; _come141 = { k: 'rico', sd: -1, palavra: 38.23 };
  } else if (t < 43.65) {
    // ——— 14 · "aí deus entra na cena e corta:": [moldura] mais aberto: a CASA (a porta, a JANELA acesa), a mesa e o rico; o céu escurece para a NOITE (azul, nunca cinza) e,
    //      em "entra" (42,20), a LUZ de Deus DESCE de fora do quadro SOBRE o rico (o feixe aprovado de 108/118/123/128, atrás do desenho) e chega em "corta" (43,24); o rico
    //      para de sorrir, ergue o rosto e os olhos para ela e se assusta (medo de olhos abertos, nada de raiva) ———
    _cena = '14 deus'; _foco = ['rico']; _alt = 0.25; _fora = true;
    parabola('noiteL'); NUVENS.forEach(g => g.visible = false);   // [rev 1 · como em 087] no céu da NOITE nenhuma nuvem (atrás da cabeça liam fumaça)   // a NOITE já no corte (a luz não muda dentro do plano: a cor da pele fica a mesma)
    MESA_G.visible = true;
    const al = [RN[0] - 0.6, 1.5, RN[1] + 0.2];   // a câmera NIVELADA (o feixe sobe na vertical da tela, atrás do desenho): a mesa inteira, o rico e a casa atrás
    camMove(t, 41.60, 43.65, pos(al, 6, 9.0, 0), pos(al, 5, 8.7, 0), al, al, 40);
    feixeSobre141('rico', 42.21, ...RN, 0.45);   // (14: a parede clara atrás pede o feixe mais fraco, senão o eixo estoura em branco)
    haloFeixe('rico', ease(t, 43.08, 43.28), 0.6, 0.3); _feixe141 = { k: 'rico', olha: 43.2 };   // [rev 3] o halo mais fraco (0,3 / 0,6): na parede creme ele fazia uma mancha oval   // (o contraluz só junto com a poça: antes dela o pé do glow cortava o chão)
    const ko = ease(t, 42.5, 42.9);
    P_('rico', ...RN, { e: t < 42.45 ? 'alegre' : t < 43.15 ? 'serenoN' : 'medo', look: 0, cima: ko, ergue: 0.15 * ko, ...paoBoca(0), paoMao: 'e' }); segura('pão', 'rico', -1, maoW('rico', -1));
  } else if (t < 46.15) {
    // ——— 15 · "'insensato! hoje mesmo vão pedir tua vida;'": [moldura] o rico de perto, de NOITE, ASSUSTADO (medo de olhos abertos), o rosto e os olhos erguidos para a LUZ
    //      que está SOBRE ele (o feixe, atrás do desenho, e o halo: visível o plano inteiro) ———
    _cena = '15 insensato'; _foco = ['rico']; _alt = 0.30; _fora = true;   // [rev 1] plano médio de corpo inteiro (≥ 0,25 dos planos de verbo)
    parabola('noiteL'); NUVENS.forEach(g => g.visible = false);   // [rev 1 · como em 087] no céu da NOITE nenhuma nuvem (atrás da cabeça liam fumaça)
    MESA_G.visible = true;
    const al = [RN[0], 1.3, RN[1]];   // [rev 1] a câmera a 1,3 m: o horizonte passa na altura dos OMBROS — o halo dos ombros fica sobre o campo (colado ao céu estourava em branco: ceu.mjs); mais perto, NIVELADA (o feixe na vertical, atrás do desenho), de LADO (pela direita): a mesa fica ATRÁS dele e o fundo é o céu da noite
    camMove(t, 43.65, 46.15, pos(al, 75, 7.2, 0), pos(al, 74, 7.0, 0), al, al, 40);   // [rev 1] a 7 m (o rico a 32% da altura): mais perto, o quadro ficava 31 de luminância acima do 16 (BRILHO salta no corte)
    feixeSobre141('rico', 40.0, ...RN); haloFeixe('rico');   // (15 — mais forte, o halo nos ombros, colado ao céu, estourava em branco: ceu.mjs)
    _feixe141 = { k: 'rico', olha: 43.65 };
    P_('rico', ...RN, { e: 'medo', look: 0, cima: 1, ergue: 0.15, ...paoBoca(0), paoMao: 'e' }); segura('pão', 'rico', -1, maoW('rico', -1));
  } else if (t < 48.55) {
    // ——— 16 · "e o que você juntou vai ficar pra quem?": [moldura] de NOITE, o celeiro GRANDE com a porta cheia de sacos, e NINGUÉM; a câmera chega devagar ———
    _cena = '16 praquem'; _foco = []; _alt = 0; _fora = true;
    parabola('noiteL'); NUVENS.forEach(g => g.visible = false);   // [rev 1 · como em 087] no céu da NOITE nenhuma nuvem (atrás da cabeça liam fumaça)
    const P = PORTA_SACOS(), al = [P.x, 1.5, P.z];
    camMove(t, 46.15, 48.55, pos(al, -8, 9.0, 0.8), pos(al, -6, 8.2, 0.7), al, al, 40);
    sacosEm(P, PILHA6, L);
    _obj = ['os sacos no celeiro', SACOS.slice(0, 6).map(A => A.m)]; _objMin = 0.10; _celeiro141 = { vazio: true };
  } else if (t < 51.00) {
    // ——— 17 · "e fica esse silêncio pesado no ar:": [moldura] aberto, de NOITE: o rico SOZINHO diante do celeiro cheio, calado, o rosto baixo e virado; atrás, a CASA (porta
    //      e janela) — a luz da janela se APAGA em "silêncio" (49,39–50,0) ———
    _cena = '17 silencio'; _foco = ['rico']; _alt = 0.22; _fora = true;
    parabola('noiteL'); NUVENS.forEach(g => g.visible = false);   // [rev 1 · como em 087] no céu da NOITE nenhuma nuvem (atrás da cabeça liam fumaça)
    const al = AL17;
    const alv = [al[0], 2.05, al[2]];
    camMove(t, 48.55, 51.00, pos(al, YAW17 - 1, 8.6, -0.6), pos(al, YAW17 + 1, 8.2, -0.6), alv, alv, 40);
    sacosEm(PORTA_SACOS(), PILHA6, L);
    const kj = ease(t, 49.45, 50.0);
    JANELA.material.color.set(mixc('#ffcf70', '#3a2a20', kj)); _janela141 = kj <= 0.05 ? { acesa: true } : kj >= 0.95 ? { acesa: false } : null;   // (nos 0,5 s do apagar a janela está a meio: J1 confere os dois estados firmes)
    P_('rico', ...R17, { e: 'sad', look: 0.45, cabeca: 4, queixo: 0.3 });
    _quieto141 = { k: 'rico', longe: 1, desde: 48.7 };
  } else if (t < 52.25) {
    // ——— 18 · "juntar só pra si…": de volta à PRAÇA (sem moldura), de dia: JESUS de perto, de baixo, com o CÉU atrás (o brilho casa com a noite da parábola: regra 15,
    //      pelo enquadramento, sem escurecer o cenário), sereno, falando com a palma direita para cima, para o povo (à direita) ———
    _cena = '18 juntar'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    praca();
    const al = [JP[0], 1.4, JP[1]], alv = [JP[0], 1.75, JP[1]];
    camMove(t, 51.00, 52.25, pos(al, -3, 4.00, -1.0), pos(al, -4, 3.90, -1.0), alv, alv, 38);   // [rev 3] 8° mais à direita: a porta escura da praça sai do quadro pela direita (estava cortada na borda de baixo: regras 68/107); o 19 vem 23° mais à direita
    P_('jesus', ...JP, { e: fN(51.1, 54.27), look: 0.3, cabeca: 2, ...vaiC(FALA_J, 1) }); _falam.push('jesus');
  } else if (t < 53.85) {
    // ——— 19 · "…é uma segurança que some": mais aberto, pela direita (31° de giro sobre o 18): Jesus de corpo inteiro diante da parede da praça, sereno, falando ———
    _cena = '19 seguranca'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    praca();
    const al = [JP[0], 1.3, JP[1]], alv = [JP[0], 1.75, JP[1]];
    camMove(t, 52.25, 53.85, pos(al, 20, 5.0, -0.3), pos(al, 19, 4.8, -0.3), alv, alv, 40);   // [rev 1] 31° de giro sobre o 18 (a 14° o corte lia mecânico)
    P_('jesus', ...JP, { e: fN(51.1, 54.27), look: 0.3, cabeca: 2, ...vaiC(FALA_J, 1) }); _falam.push('jesus');
    multidao({}, { e: 'serenoN' });
  } else {
    // ——— 20 · "…na mesma noite.": a praça aberta, do alto: JESUS sereno, com a MULTIDÃO nas fileiras atrás dele, ouvindo; a câmera chega devagar ———
    _cena = '20 noite'; _foco = ['jesus']; _alt = 0.20; _fora = true; _mult = true;
    praca();
    const A0 = CAMW(-0.1, 0.2, 0.05), A1 = CAMW(-0.1, -0.1);
    camMove(t, 53.85, DUR, A0[0], A1[0], A0[1], A1[1], 40);
    P_('jesus', ...JP, { e: fN(51.1, 54.27), look: 0.3, cabeca: 2, ...vaiC(FALA_J, 1) }); _falam.push('jesus');
    multidao({}, { e: 'serenoN' }, [], true);
  }
  if (t >= 30.75) { celeiroTomba(1); CEL_P.visible = false; _derr141 = null; CELP_CASA[3] = -1; }   // [rev 2/3 · regra 169] derrubado no 10 (fora do quadro do 11 em diante: conferido nas fotos)
