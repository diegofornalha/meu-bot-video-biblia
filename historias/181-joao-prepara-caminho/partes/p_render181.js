  // ——— [181] ajudantes do quadro (só câmera, adereços e poses já aprovadas) ———
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');          // a fala séria (129/133/137/139/148/152)
  const umB = (P, k, sd) => { const A = vai(P, k), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; return { [n[0]]: A[n[0]], [n[1]]: A[n[1]], ...(k > 0.85 && P.concha ? { concha: P.concha } : {}) }; };
  const doisB = (P, k) => { const { concha, ora, ...Q } = P; return { ...gesto(Q, k), ...(k > 0.995 && concha ? { concha } : {}), ...(k > 0.15 && ora ? { ora: true } : {}) }; };   // (o caminho APROVADO das mãos postas de 148/152: gesto() ergue o antebraço primeiro — nunca passa pelo quadril, regras 4/82/96)   // (as palmas para cima só com as mãos JÁ no alvo: no caminho elas passam abaixo de v 530, D2)
  const linA = (T, A, B) => { const k = clamp((t - T[0]) / (T[1] - T[0])); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), t > T[0] && t < T[1]]; };
  const deserto = (k = 0) => { amb('campo'); scene.fog.near = DES_NEVOA[0]; scene.fog.far = DES_NEVOA[1]; scene.fog.color.set('#f2d9a8'); caminho(k); pedrasCaminho(k); };   // [rev 1 do revisor · regra 23] a BRUMA do deserto é CREME-DOURADA saturada (max−min 72): o chão longe esmaece na cor da areia quente, nunca passa por cinza (com a névoa azul-clara a mistura areia→azul dava a emenda b2bdb9, max−min 8–11, entre o céu e as dunas)   // (o céu 'campo' de 152: horizonte AZUL-claro — o 'seco' dava uma faixa creme-cinza neutra colada às dunas, ceu.mjs FRANJA NEUTRA; a névoa na cor que o céu MOSTRA no horizonte, como no rio)
  const rio = (semBruma = false) => { amb('campo'); scene.fog.near = semBruma ? 900 : RIO_NEVOA[0]; scene.fog.far = semBruma ? 2000 : RIO_NEVOA[1]; { const h = new THREE.Color(AMB.campo.hor); scene.fog.color.setRGB(h.r, h.g, h.b, THREE.SRGBColorSpace); } RIO_M.material.map.offset.x = (t * 0.035) % 1; };   // [rev 2 · regra 23] semBruma (13 e 22: o rio visto de través, o fim do chão a ~130 m): sem névoa, a borda areia/duna → céu é uma emenda direta; com a névoa azul-clara o fim do chão passava por cinza (186,184,165) entre os dois
  const lembraD = () => { amb('lembra'); parab(); scene.fog.near = DES_NEVOA[0]; scene.fog.far = DES_NEVOA[1]; caminho(0); pedrasCaminho(0); };
  // quem está NA ÁGUA: o cartão desce até a profundidade y (a água esconde o resto); _agua181 guarda quem está na água para a AUDIT AG (os olhos acima dela)
  const naAgua = (k, x, z, p, y) => { P_(k, x, z, p, y); (_agua181 ||= []).push(k); };

  if (t < 2.20) {
    // ——— 01 · "joão batista tá lá no deserto,": JOÃO de pé no DESERTO (a túnica de pelo, o cinto de couro), sereno; ao fundo o caminho torto entre as dunas; a câmera chega perto ———
    _cena = '01 deserto'; _foco = ['joao']; _alt = 0.40; _fora = true;
    deserto(0);
    { const al = [JD[0], 1.05, JD[1]]; camMove(t, 0, 2.20, pos(al, 10, 6.2, 0.15), pos(al, 7, 5.3, 0.1), al, al, 36); }
    P_('joao', ...JD, { e: 'serenoN', look: 0.1, ...SOLTO_O });
  } else if (t < 3.62) {
    // ——— 02 · "vida simples,": câmera FIXA; João ANDA sozinho pela areia, da esquerda para a direita (≥ 1/3 da largura) ———
    _cena = '02 simples'; _foco = ['joao']; _alt = 0.28; _fora = true;
    deserto(0);
    { const al = [(JD02[0][0] + JD02[1][0]) / 2, 0.95, JD02[0][1]]; camAt(pos(al, 0, 8.0, 0.2), al, 36); }
    const [x, z, anda] = linA(ANDA02, ...JD02);
    P_('joao', x, z, { e: 'serenoN', look: 0.4, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    _partida = { joao: proj(x, 1.0, z)[0] };
  } else if (t < 6.88) {
    // ——— 03 · "e do nada vira a voz mais comentada do momento": João CLAMA de braços abertos (palmas para cima) ao fundo; na frente, dois do povo olham para ele e COMENTAM
    //      um com o outro (as cabeças viram uma para a outra, a boca fala) ———
    _cena = '03 voz'; _foco = ['joao', 'povo2', 'fiel']; _alt = 0.25; _fora = true;
    deserto(0);
    { const al = [DSX + 6.65, 1.0, 1.6]; camAt(pos(al, 0, 6.9, 0.3), al, 36); }
    const ka = ease(t, ...ABRE03) * (1 - ease(t, 6.3, 6.8));   // (o braço desce antes do corte: no 04 ele começa caído, regra 81)
    P_('joao', ...JD03, { e: t < FALA03_181[0] ? 'serenoN' : fN(FALA03_181[0], 6.4), look: 0.0, ...SOLTO_O, ...umB(LONGE_D181, ka, 1) });   // (CLAMA: o braço direito estendido para longe, a palma para cima, a boca aberta — um braço só: nem "W" nem "dar de ombros")
    const kv = ease(t, ...COMENTA03);
    P_('povo2', ...PV03.povo2, { e: t > 5.62 && t < 6.25 ? fala(t, 5.62, 6.25, 'falaN', 'serenoN') : 'serenoN', look: lerp(-0.45, 0.45, kv), cabeca: lerp(-2, 2, kv), ...SOLTO_O });
    P_('fiel', ...PV03.fiel, { e: t > 6.12 && t < 6.75 ? fala(t, 6.12, 6.75, 'falaN', 'serenoN') : 'serenoN', look: -0.45, cabeca: -2 * kv, ...SOLTO_O });
    _grupo = { nome: 'o povo comenta', ks: ['povo2', 'fiel'], n: 2, cabecas: true };
  } else if (t < 8.62) {
    // ——— 04 · "porque ele começa a preparar o caminho": de trás e de cima de João, o CAMINHO torto e cheio de pedras vai para o fundo; com o braço estendido de João ele
    //      se ENDIREITA e as pedras rolam para fora dele (Is 40,3) ———
    _cena = '04 caminho'; _foco = ['joao']; _alt = 0.25; _fora = true;
    const kc = ease(t, ...CAMINHO04);
    deserto(kc);
    camAt(CAM04[0], CAM04[1], 40);
    const kg = ease(t, ...GESTO04);
    P_('joao', ...JD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(LONGE_D181, kg, 1) });
    if (kg > 0.85) _apontaLonge = { k: 'joao', sd: 1, dir: 1 };
    _caminho181 = { k: kc };
  } else if (t < 10.55) {
    // ——— 05 · "pra chegada de jesus cristo.": a estrada agora RETA e limpa; JESUS chega andando por ela e para ———
    _cena = '05 chegada'; _foco = ['jesus']; _alt = 0.25; _fora = true;
    deserto(1);
    camAt(CAM05[0], CAM05[1], 36);
    const [x, z, anda] = linA(ANDA05, ...JESUS05);
    P_('jesus', x, z, { e: 'serenoN', look: 0, ...SOLTO_O, ...(anda ? passo(t, 6.2) : {}) });
  } else if (t < 14.05) {
    // ——— 06 · "o papo já vem com aquele clima de profecia antiga, sabe:": a LEMBRANÇA (moldura dourada, regra 59): o PROFETA ancião no deserto fala, a palma para cima,
    //      o rosto um pouco erguido (sem rolo, sem letra) ———
    _cena = '06 profecia'; _foco = ['sabio']; _alt = 0.40; _fora = true;
    lembraD();
    { const al = [SAB06[0], 1.1, SAB06[1]]; camMove(t, 10.55, 14.05, pos(al, -8, 4.6, 0.0), pos(al, -5, 4.3, 0.0), al, al, 36); }
    const kp = ease(t, 11.0, 11.45) * (1 - ease(t, 13.45, 13.95));
    P_('sabio', ...SAB06, { e: t < FALA06[0] ? 'serenoN' : fN(FALA06[0], FALA06[1]), look: 0.2, ...SOLTO_O, ...umB(FALA_PD181, kp, 1) });
  } else if (t < 16.30) {
    // ——— 07 · "'tô mandando meu mensageiro na frente',": a estrada reta do deserto de lado; o MENSAGEIRO (João) anda NA FRENTE e, atrás dele, Jesus vem pela mesma estrada ———
    _cena = '07 mensageiro'; _foco = ['joao']; _alt = 0.28; _fora = true;
    deserto(1);
    camAt(pos(AL07, 90, 9.1, 0.25), AL07, 36);
    const [x, z, anda] = linA(ANDA07, ...J07), [xj, zj, andaJ] = linA(ANDA07, ...JE07);
    P_('joao', x, z, { e: 'serenoN', look: -0.4, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    P_('jesus', xj, zj, { e: 'serenoN', look: -0.4, ...SOLTO_O, ...(andaJ ? passo(t, 6.5, 1.1) : {}) });
  } else if (t < 19.70) {
    // ——— 08 · "e aí joão aparece cumprindo isso bem na prática.": o JORDÃO no deserto; João chega andando pela esquerda até a beira; os três que estavam ali viram para ele ———
    _cena = '08 aparece'; _foco = ['joao']; _alt = 0.25; _fora = true;   // (os dois da beira são figurantes ao fundo, menores: só João é citado)
    rio();
    { const al = [MAR - 0.05, 1.0, 0.3]; camAt(pos(al, 0, 9.4, 0.2), al, 36); }
    const [x, z, anda] = linA(ANDA08_181, ...J08), kv = ease(t, ...OLHA08_181);
    P_('joao', x, z, { e: 'serenoN', look: 0.4, ...SOLTO_O, ...(anda ? passo(t, 6.5) : {}) });
    for (const k of ['homem', 'vizinha']) P_(k, ...POVO08[k], { e: t < 17.6 ? 'serenoN' : 'surprised', look: lerp(0.2, -0.45, kv), cabeca: lerp(0, -2, kv), ...SOLTO_O });
    _grupo = { nome: 'os da beira', ks: ['homem', 'vizinha'], n: 2, cabecas: true };
  } else if (t < 21.72) {
    // ——— 09 · "ele começa a batizar no deserto": João e um homem NA ÁGUA (até o peito); a mão direita de João pousa no ombro dele (regra 18) e o homem MERGULHA até os
    //      ombros, inclinado para LONGE de João (regras 110/115), e volta; os olhos SEMPRE acima da água; o respingo em volta ———
    _cena = '09 batiza'; _foco = ['joao', 'fiel']; _alt = 0.25; _fora = true;
    rio();
    { const al = [(J09[0] + B09[0]) / 2 + 0.1, 0.45, -3.05]; camAt(pos(al, ...CAM09), al, 36); }
    const [a, b, c] = MERGULHO09, km = t < b ? ease(t, a, b) : 1 - ease(t, b, c), kl = ease(t, a - 0.2, a + 0.2) * (1 - ease(t, c, c + 0.3));
    naAgua('fiel', ...B09, { e: km > 0.2 ? 'reverente' : 'serenoN', look: -0.2, lean: LEAN09 * kl, ...ORA181 }, PROF.povo + PROF.mergulho * km);
    const km0 = ease(t, ...MAO09), Cst = poseCartao('fiel', ...COSTAS09);
    naAgua('joao', ...J09, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O }, PROF_J09);   // (o cartão de João posto ANTES de mirar a mão: o alvo no desenho dele, regra 198)
    const kmao = km0 * (1 - ease(t, MERGULHO09[2], MERGULHO09[2] + 0.38));   // (a mão volta ao lado do corpo antes do corte: no 10 ela começa caída, regra 81)
    naAgua('joao', ...J09, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(kmao > 0 ? umB({ ...SOLTO_O, ...maoNoB('joao', 1, Cst) }, kmao, 1) : {}) }, PROF_J09);
    _agua181 = ['fiel', 'joao'];
    respingo(V3(B09[0], 0, B09[1]), t - b + 0.1, 1.2);
    _grupo = { nome: 'o batismo', ks: ['joao', 'fiel'], n: 2, cabecas: true };
  } else if (t < 24.70) {
    // ——— 10 · "e a pregar arrependimento pra perdão dos pecados,": João na beira FALA, a palma para cima, aos três; a vizinha baixa o rosto e junta as mãos (o arrependimento) ———
    _cena = '10 prega'; _foco = ['joao', 'homem', 'vizinha']; _alt = 0.25; _fora = true;
    rio();
    { const al = [MAR, 1.0, 0.35]; camMove(t, 21.72, 24.70, pos(al, 5, 8.9, 0.25), pos(al, 2, 8.7, 0.25), al, al, 36); }
    const kp = ease(t, 22.0, 22.4) * (1 - ease(t, 24.1, 24.6));
    P_('joao', ...J10, { e: t < FALA10[0] ? 'serenoN' : fN(FALA10[0], FALA10[1]), look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(FALA_PD181, kp, 1) });
    const kq = ease(t, ...PEITO10);
    P_('homem', ...POVO10.homem, { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O });
    P_('vizinha', ...POVO10.vizinha, { e: kq > 0.5 ? 'abatido' : 'serenoN', look: -0.3, queixo: 0.35 * kq, cabeca: -2, ...SOLTO_O });   // (o arrependimento no ROSTO: baixa a cabeça, as sobrancelhas tristes)
    _grupo = { nome: 'os que ouvem', ks: ['homem', 'vizinha'], n: 2, cabecas: true };
  } else if (t < 27.55) {
    // ——— 11 · "e o povo da judeia e de jerusalém vai em peso até ele": JERUSALÉM ao fundo (a muralha); o POVO em fila pela estrada anda para a direita (câmera fixa) ———
    _cena = '11 povo'; _foco = ['povo1', 'povo2']; _alt = 0.25; _fora = true;
    deserto(1);
    camAt(CAM11, AL11, 36);
    const ka = clamp((t - ANDA11[0]) / (ANDA11[1] - ANDA11[0])), anda = t > ANDA11[0] && t < ANDA11[1], zL = lerp(MULT11_Z[0], MULT11_Z[1], ka);
    let i = 0; for (const [k, [ddz, dx]] of Object.entries(MULT11)) { P_(k, MULT11_X + dx, zL + ddz, { e: 'serenoN', look: -0.4, ...SOLTO_O, ...(anda ? passo(t, 6.8, i * 0.9) : {}) }); i++; }
    { const f = cam.getWorldDirection(V3(0, 0, 0)), prof = x => V3(x, 1.0, AL11[2]).sub(cam.position).dot(f), kp = prof(MULT11_X + MULT11_TRAS.x) / prof(MULT11_X + MULT11.povo1[1]);   // (a razão das distâncias: a paralaxe)
      P_(MULT11_TRAS.k, MULT11_X + MULT11_TRAS.x, AL11[2] + kp * (zL + MULT11_TRAS.dz - AL11[2]), { e: 'serenoN', look: -0.4, ...SOLTO_O, ...(anda ? passo(t, 6.8 * 1.25, 0.5) : {}) }); }
    _partida = { povo1: proj(MULT11_X + MULT11.povo1[1], 1.0, zL)[0] };
    _grupo = { nome: 'o povo', ks: ['povo1', 'povo2', MULT11_TRAS.k], n: 3, cabecas: true };
  } else if (t < 28.82) {
    // ——— 12 · "até ele no jordão,": a beira do JORDÃO; João de pé à direita; os primeiros do povo chegam pela esquerda e param diante dele ———
    _cena = '12 jordao'; _foco = ['joao', 'povo1', 'povo2']; _alt = 0.25; _fora = true;
    rio();
    { const al = [MAR - 0.2, 1.0, 0.0]; camAt(pos(al, -4, 9.0, 0.2), al, 36); }
    P_('joao', ...J12, { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O });
    for (const k of ['povo1', 'povo2']) { const [x, z, anda] = linA(ANDA12_181, ...CHEGA12[k]); P_(k, x, z, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...(anda ? passo(t, 6.8, k === 'povo2' ? 1 : 0) : {}) }); }
    _grupo = { nome: 'o povo que chega', ks: ['povo1', 'povo2'], n: 2, cabecas: true };
  } else if (t < 31.30) {
    // ——— 13 · "confessando tudo e entrando na água.": na beira, o HOMEM fala com o rosto baixo e as mãos postas (confessa); depois ENTRA na água até João, que espera nela ———
    _cena = '13 confessa'; _foco = ['joao', 'homem']; _alt = 0.25; _fora = true;
    rio(true);
    { const al = [MAR - 0.05, 0.6, -2.0]; camAt(pos(al, ...CAM13), al, 36); }
    naAgua('joao', ...J13, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O }, PROF.joao);
    const ke = ease(t, ...ENTRA13), [x, z, anda] = linA(ENTRA13, ...H13), fundo = Math.max(0, Math.min(1, (BEIRA_Z - z) / (BEIRA_Z - H13[1][1]))), kq = ease(t, 28.82, 29.5) * (1 - ease(t, 29.62, 30.3));
    const ph = { e: t > CONF13[0] && t < CONF13[1] ? fN(CONF13[0], CONF13[1]) : 'serenoN', look: -0.45, cabeca: -2, queixo: 0.35 * kq, ...SOLTO_O, ...doisB(ORA_CURVA181, kq), ...(anda ? passo(t, 6.0) : {}) };
    if (z < BEIRA_Z) naAgua('homem', x, z, ph, PROF.povo * fundo); else P_('homem', x, z, ph);
    _entra181 = { k: 'homem', y: PROF.povo * fundo, z, fim: t >= ENTRA13[1] };
    if (anda && z < BEIRA_Z) respingo(V3(x, 0, z), ((t - ENTRA13[0]) * 2) % 0.7, 0.9);
    _grupo = { nome: 'quem confessa', ks: ['joao', 'homem'], n: 2, cabecas: true };
  } else if (t < 33.60) {
    // ——— 14 · "e joão tá com aquela figura marcante:": o CLOSE de João na beira (o rosto, a barba longa, a túnica de pelo), sereno; a câmera chega devagar ———
    _cena = '14 figura'; _foco = ['joao']; _alt = 0.45; _fora = true;
    rio();
    { const al = [J14[0], 1.15, J14[1]]; camMove(t, 31.30, 33.60, pos(al, 12, 4.7, 0.0), pos(al, 9, 4.4, 0.0), al, al, 36); }
    P_('joao', ...J14, { e: 'serenoN', look: 0.1, ...SOLTO_O });
  } else if (t < 36.38) {
    // ——— 15 · "roupa de pelos de camelo, cinto de couro,": João de corpo inteiro e, atrás dele, o CAMELO de perfil (inteiro na palavra): a túnica é da cor e do pelo dele ———
    _cena = '15 camelo'; _foco = ['joao']; _alt = 0.30; _fora = true;
    rio();
    { const al = [MAR + 0.3, 1.15, 0.2]; camMove(t, 33.60, 36.38, pos(al, 4, 8.4, 0.1), pos(al, 2, 8.1, 0.1), al, al, 36); }
    CAMELO.visible = true; CAMELO.position.set(CAMELO15[0], 0, CAMELO15[1]); CAMELO.rotation.set(0, 0, 0); CAMELO.updateMatrixWorld(true);
    P_('joao', ...J15, { e: 'serenoN', look: 0.2, ...SOLTO_O });
    _obj = ['o camelo', [CAMELO]]; _objMin = 0.10;
  } else if (t < 37.80) {
    // ——— 16 · "e vivendo de gafanhotos": na pedra perto da câmera, três GAFANHOTOS de perfil pulam; João, atrás, olha para eles ———
    _cena = '16 gafanhotos'; _foco = ['joao']; _alt = 0.25; _fora = true;
    rio();
    { const al = [MAR + 0.05, 0.75, 1.2]; camAt(pos(al, 3, 4.2, 0.35), al, 36); }
    PEDRA_G.visible = true; PEDRA_G.scale.set(0.3, 0.12, 0.22); PEDRA_G.position.set(PEDRA16.x, 0.06, PEDRA16.z); PEDRA_G.updateMatrixWorld(true);
    GAFANHOTOS.forEach((G, i) => { const fase = (t * 0.9 + i * 0.37) % 1, pula = fase > 0.7 ? Math.sin(Math.PI * (fase - 0.7) / 0.3) : 0, dx = [-0.15, 0.0, 0.15][i];
      G.visible = true; G.scale.setScalar(GAF_S); G.position.set(PEDRA16.x + dx + 0.03 * Math.sin(t * 1.3 + i), 0.175 + 0.1 * pula, PEDRA16.z + [0.03, -0.04, 0.04][i]); G.rotation.set(0, i === 1 ? Math.PI : 0, 0); G.updateMatrixWorld(true); });
    P_('joao', ...J16, { e: t < 36.75 ? 'serenoN' : 'alegre', look: 0.2, ...SOLTO_O });
    _obj = ['os gafanhotos', GAFANHOTOS]; _objMin = 0.10;
  } else if (t < 39.55) {
    // ——— 17 · "e mel do campo.": o FAVO de mel em cima de uma pedra alta, à direita de João; a mão direita VAI até ele, PEGA e ERGUE à altura do peito (abaixo da barba;
    //      regra 102: pegar começa e termina no plano); a gota de mel desce; duas abelhas voam em volta; ele sorri ———
    _cena = '17 mel'; _foco = ['joao']; _alt = 0.45; _fora = true;
    rio();
    { const al = [J17[0] + 0.22, 1.0, J17[1]]; camAt(pos(al, 10, 4.0, 0.0), al, 36); }
    PEDRA_G.visible = true; PEDRA_G.scale.set(0.26, 0.46, 0.24); PEDRA_G.position.set(ROCHA17.x, 0.42, ROCHA17.z); PEDRA_G.updateMatrixWorld(true);
    const FAVO_PEDRA = V3(ROCHA17.x, 0.88 + FAVO_H / 2, ROCHA17.z + 0.05), [p0, p1, p2, p3, p4, p5] = PEGA17, kv = ease(t, p0, p1), ke = ease(t, p1, p2), kd = ease(t, p3, p4), kr = ease(t, p4, p5);
    const alvoM = FAVO_PEDRA.clone().add(V3(0, -FAVO_H / 2 + 0.03, 0.04));   // (a mão encosta na borda de baixo do favo)
    P_('joao', ...J17, { e: 'alegre', look: 0.3, cabeca: 2, ...SOLTO_O });   // (a pose de base: o alvo da mão depende do cartão já posto)
    const Ppega = { ...SOLTO_O, ...maoNoB('joao', 1, alvoM) }, Pfim = SEGURA_FAVO181;
    const Pk = t < p1 ? umB(Ppega, kv, 1) : t < p3 ? { ...SOLTO_O, ...reta(Ppega, Pfim, ke) } : t < p4 ? { ...SOLTO_O, ...reta(Pfim, Ppega, kd) } : umB(Ppega, 1 - kr, 1);
    const naMao = t >= p1 && t < p4, kOlha = ke * (1 - kd);
    P_('joao', ...J17, { e: 'alegre', look: lerp(0.3, 0.1, kOlha), cabeca: lerp(2, 0, kOlha), ...SOLTO_O, ...Pk });
    { const Hm = maoW('joao', 1); FAVO.visible = true; if (!naMao) FAVO.position.copy(FAVO_PEDRA); else { FAVO.position.copy(Hm).add(V3(0, FAVO_H / 2 - 0.03, -0.04)); }
      FAVO.quaternion.copy(cam.quaternion); FAVO.updateMatrixWorld(true);
      if (naMao) { segura('favo', 'joao', 1, Hm, '#e8a820'); _favo181 = true; }
      const kg = clamp((t - 37.95) / 0.9) * (1 - ease(t, p3, p3 + 0.2)); GOTA_MEL.visible = kg > 0.01; GOTA_MEL.position.copy(FAVO.position).add(V3(0.08, -FAVO_H / 2 - 0.02 - 0.05 * kg * kg, 0.01)); GOTA_MEL.scale.set(1, 1 + 0.8 * kg, 1); GOTA_MEL.updateMatrixWorld(true);
      ABELHAS.forEach((A, i) => { const an = t * (2.2 + 0.4 * i) + i * 2.4; A.visible = true; A.position.copy(FAVO.position).add(V3(0.3 * Math.cos(an) * (i ? -1 : 1), 0.18 + 0.05 * Math.sin(an * 1.7), 0.15 * Math.sin(an))); A.userData.asas.forEach(w => w.rotation.x = 0.6 * Math.sin(t * 60)); A.updateMatrixWorld(true); }); }
    _obj = ['o favo de mel', [FAVO]]; _objMin = 0.10;
  } else if (t < 40.50) {
    // ——— 18 · "aí ele manda direto:": João, firme e calmo, vira para os dois que ouvem e fala (a palma direita para cima, para eles) ———
    _cena = '18 manda'; _foco = ['joao', 'homem', 'vizinha']; _alt = 0.25; _fora = true;
    rio();
    { const al = [MAR, 1.0, 0.35]; camAt(pos(al, -12, 8.6, 0.2), al, 36); }
    const kp = ease(t, 39.62, 39.98) * (1 - ease(t, 40.12, 40.47));   // (a palma esquerda fala)
    P_('joao', ...J18, { e: t < FALA18_181[0] ? 'alegre' : fN(FALA18_181[0], FALA18_181[1]), look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(FALA_PE181, kp, -1) });
    for (const k of ['homem', 'vizinha']) P_(k, ...OUVE18[k], { e: 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O });
    _grupo = { nome: 'os que ouvem', ks: ['homem', 'vizinha'], n: 2, cabecas: true };
  } else if (t < 43.50) {
    // ——— 19 · "'depois de mim vem alguém mais forte do que eu;'": de lado (a água à esquerda), João perto APONTA para trás, ao longo da margem; lá longe JESUS VEM andando ———
    _cena = '19 depois'; _foco = ['joao', 'jesus']; _alt = 0.25; _fora = true;
    rio();
    camAt(CAM19[0], CAM19[1], 36);
    const ka = ease(t, ...APONTA19) * (1 - ease(t, 42.9, 43.4));
    P_('joao', ...J19, { e: t < 40.69 ? 'serenoN' : fN(40.69, 43.3), look: -0.45, cabeca: -2, ...SOLTO_O, ...umB(LONGE_E181, ka, -1) });
    if (ka > 0.85) _apontaLonge = { k: 'joao', sd: -1, dir: -1 };
    const [x, z, anda] = linA(VEM19, ...JESUS19);
    P_('jesus', x, z, { e: 'serenoN', look: 0.3, ...SOLTO_O, ...(anda ? passo(t, 6.0) : {}) });
  } else if (t < 45.40) {
    // ——— 20 · "eu nem sou digno de abaixar": João se CURVA (o queixo desce, a cabeça inclina, os olhos para baixo): a humildade ———
    _cena = '20 digno'; _foco = ['joao']; _alt = 0.45; _fora = true;
    rio();
    { const al = [J20[0], 1.2, J20[1]]; camMove(t, 43.50, 45.40, pos(al, -14, 3.6, 0.1), pos(al, -11, 3.4, 0.1), al, al, 36); }
    const kc = ease(t, ...CURVA20);
    P_('joao', ...J20, { e: t < 43.68 ? 'serenoN' : fN(43.68, 45.3), look: 0, queixo: 0.45 * kc, cabeca: -3 * kc, ...SOLTO_O });   // (a humildade na CABEÇA que se curva e no olhar baixo; os braços quietos ao lado do corpo)
  } else if (t < 47.00) {
    // ——— 21 · "e mexer na sandália dele": perto da câmera, as SANDÁLIAS (as correias) sobre a pedra; atrás, João continua curvado, olha para elas e NÃO as toca ———
    _cena = '21 sandalia'; _foco = ['joao']; _alt = 0.25; _fora = true;
    rio();
    { const al = [MAR, 0.7, 1.2]; camAt(pos(al, 4, 3.6, 0.55), al, 36); }
    PEDRA_G.visible = true; PEDRA_G.scale.set(0.42, 0.16, 0.3); PEDRA_G.position.set(SAND21.x, 0.08, SAND21.z); PEDRA_G.updateMatrixWorld(true);
    SANDALIAS.forEach((G, i) => { G.visible = true; G.scale.setScalar(1.25); G.position.set(SAND21.x + (i ? 0.1 : -0.1), 0.2, SAND21.z); G.rotation.set(0, (i ? -0.25 : 0.25), 0); G.updateMatrixWorld(true); });
    P_('joao', ...J20, { e: fN(45.28, 46.7), look: 0.05, queixo: 0.45, cabeca: -3, ...SOLTO_O });
    _obj = ['as sandálias', SANDALIAS]; _objMin = 0.10;
  } else if (t < 49.15) {
    // ——— 22 · "e completa, bem sem enfeite:": João (de novo ereto) fala simples e direto, a palma esquerda para cima ———
    _cena = '22 completa'; _foco = ['joao']; _alt = 0.40; _fora = true;
    rio(true);
    { const al = [J22[0], 1.15, J22[1]]; camMove(t, 47.00, 49.15, pos(al, 16, 4.6, 0.0), pos(al, 13, 4.3, 0.0), al, al, 36); }
    const kq = 1 - ease(t, 47.05, 47.6);   // (a cabeça se ERGUE e ele fala direto; os braços quietos, como no 21 e no começo do 23 — regra 81)
    P_('joao', ...J22, { e: t < 47.2 ? 'serenoN' : fN(47.2, 48.9), look: 0.2, queixo: 0.45 * kq, cabeca: -3 * kq, ...SOLTO_O });
  } else if (t < 51.05) {
    // ——— 23 · "'eu batizo vocês com água,'": João NA ÁGUA ergue as mãos em CONCHA cheias de água e ela CAI de volta no rio (as gotas descem); dois do povo na água ao lado ———
    _cena = '23 agua'; _foco = ['joao', 'povo2', 'fiel']; _alt = 0.25; _fora = true;
    rio();
    { const al = [J23[0] - 0.1, 0.6, -3.2]; camAt(pos(al, 6, 8.0, 0.45), al, 36); }
    const kc = ease(t, ...CONCHA23);
    naAgua('joao', ...J23, { e: t < 49.32 ? 'serenoN' : fN(49.32, 50.9), look: 0, ...SOLTO_O, ...umB(CONCHA181, kc, 1) }, PROF.joao);   // (só o braço DIREITO sobe à concha: a mão anda em linha reta até o alvo, regra 5)
    for (const k of ['povo2', 'fiel']) naAgua(k, ...V23[k], { e: 'serenoN', look: k === 'povo2' ? -0.45 : 0.45, cabeca: k === 'povo2' ? -2 : 2, ...SOLTO_O }, PROF.povo);
    if (kc > 0.9) { const C = frente(maoW('joao', 1), 0.05); for (let i = 0; i < 9; i++) { const a = ((t - DERRAMA23[0]) * 1.6 + i / 9) % 1; if (t < DERRAMA23[0] - 0.02 || a < 0) continue; gota(V3(C.x + 0.03 * Math.sin(i * 2.1), C.y - 0.03 - a * (C.y - AGUA_Y), C.z), 1.4); }
      if (t > DERRAMA23[0]) respingo(V3(C.x, 0, C.z), (t - DERRAMA23[0]) % 0.7, 0.7); }
    _grupo = { nome: 'vocês', ks: ['povo2', 'fiel'], n: 2, cabecas: true };
  } else if (t < 53.85) {
    // ——— 24 · "'mas ele vai batizar com o espírito santo'": JESUS na beira estende a palma para o homem ao lado; em "espírito santo" a COLUNA de luz desce de fora do quadro
    //      ATRÁS do homem até a poça a seus pés (o Espírito só como luz: nunca disco, sol, auréola ou pomba); ele ergue o rosto, maravilhado ———
    _cena = '24 espirito'; _foco = ['jesus', 'povo1']; _alt = 0.25; _fora = true;
    rio();
    { const al = [(JESUS24[0] + P24[0]) / 2 + 0.05, 0.8, -0.9]; camAt(pos(al, 4, 7.4, 2.35), al, 36); }   // (de cima: atrás e acima da cabeça de quem recebe fica a MATA VERDE da outra margem, mais escura e lisa — a coluna se lê nela, regras 42/91/170)   // (baixa: a coluna sobe contra o CÉU, de cor uniforme — as checagens de cor da coluna, regra 170)
    const kp = ease(t, ...PALMA24), kl = ease(t, ...LUZ24);
    P_('jesus', ...JESUS24, { e: t > 51.44 && t < 51.9 ? 'serenoN' : 'serenoN', look: -0.45, cabeca: -2, ...SOLTO_O, ...umB(FALA_PE181, kp, -1) });
    P_('povo1', ...P24, { e: kl > 0.3 ? 'surprised' : 'serenoN', look: 0.2, cima: 0.6 * kl, ...SOLTO_O });
    CIL_H.G.children[0].material.uniforms.cor.value.set(COR24[0]); CIL_H.G.children[1].material.uniforms.cor.value.set(COR24[1]);   // [rev 1 do revisor · regra 170] a coluna sobre céu AZUL em dourado SATURADO (não creme: o creme somado ao azul dava verde-acinzentado, max−min 12–30)
    if (kl > 0.01) colunaAtras181('povo1', LUZ24_O * kl);   // (a coluna contínua de fora do quadro, ATRÁS dele, até a poça a seus pés: regras 28/103/194)
    _luz181 = { k: 'povo1', kl };
  } else if (t < 58.00) {
    // ——— 25 · "fica no ar essa sensação de que algo grande tá prestes a começar,": na beira, João e o povo olham juntos para longe (a direita), quietos; a câmera chega devagar ———
    _cena = '25 espera'; _foco = ['joao', 'povo1', 'povo2', 'homem']; _alt = 0.25; _fora = true;
    rio();
    { const al = [MAR, 1.0, 0.3]; camMove(t, 53.85, 58.00, pos(al, -4, 9.7, 0.3), pos(al, -3, 9.4, 0.25), al, al, 36); }
    const kv = ease(t, ...OLHA25);
    P_('joao', ...J25, { e: 'serenoN', look: lerp(0.1, 0.45, kv), cabeca: 2 * kv, ...SOLTO_O });
    for (const k of ['povo1', 'povo2', 'homem']) P_(k, ...POVO25[k], { e: k === 'povo1' && t < 54.4 ? 'surprised' : 'serenoN', cima: k === 'povo1' ? 0.6 * (1 - ease(t, 53.95, 54.35)) : 0, look: lerp(-0.2, 0.45, kv), cabeca: 2 * kv, ...SOLTO_O });   // (povo1 chega do 24 com o rosto de espanto e erguido: volta ao sereno DENTRO do plano, regra 81)
    _grupo = { nome: 'o povo que espera', ks: ['povo1', 'povo2', 'homem'], n: 3, cabecas: true };
  } else {
    // ——— 26 · "e joão só tá abrindo a estrada.": a ESTRADA reta do deserto até o horizonte; João na beira dela ABRE o braço ao longo do caminho; a câmera sobe e recua ———
    _cena = '26 estrada'; _foco = ['joao']; _alt = 0.25; _fora = true;
    deserto(1);
    camMove(t, 58.00, DUR, CAM26[0], CAM26[1], ALVO26[0], ALVO26[1], 38);
    const ka = ease(t, ...ABRE26);
    P_('joao', ...JD, { e: 'serenoN', look: 0.45, cabeca: 2, ...SOLTO_O, ...umB(LONGE_D181, ka, 1) });
    if (ka > 0.85) _apontaLonge = { k: 'joao', sd: 1, dir: 1 };
  }
