  // ═════════ [175] os PLANOS nos tempos de 176_anunciacao-anjo-maria.mp3 (tempos do _timestamps.json). Cada plano mostra o VERBO do trecho; em cada corte a mesma
  //   pessoa tem as mãos no mesmo lugar e a mesma família de expressão (regra 81). O anjo é o cartão de luz com as asas de pena (asas()). ═════════
  const anjoAsas = (ab = 0.5, f = 0) => { if (cards.gabriel.m.visible) asas('gabriel', t, { aberta: ab, fase: f, vel: 2.4, amp: 4 }); };
  if (t < 1.52) {
    // ——— 01 · "Maria tá lá em Nazaré,": a ESTRADA da aldeia; Maria de pé, sorrindo, olha em volta (a câmera chega devagar) ———
    _cena = '01 nazare'; _foco = ['maria']; _alt = 0.25;
    amb('estrada');
    const M = [GX - 1.0, 0.6];
    cc(t, 0, 1.52, [M[0], 1.0, M[1]], 15, 12, 5.0, 4.7, 6, 6, 38);
    elenco({ maria: M }, { maria: { e: 'alegre', look: lerp(-0.3, 0.25, ease(t, 0.2, 1.2)) } });
  } else if (t < 4.28) {
    // ——— 02 · "virgem e prometida em casamento com José,": na estrada, JOSÉ (à direita) estende a palma para cima para Maria em "prometida" (2,32);
    //      ela sorri e põe a mão no peito em "José" (3,52); as mãos voltam para baixo no fim (o 03 começa com elas baixas) ———
    _cena = '02 jose'; _foco = ['maria', 'jose']; _alt = 0.25;
    amb('estrada');
    ccFit(t, 1.52, 4.28, [GX, 1.0, L02.maria[1]], 0, 0, 10, 38, Object.values(L02), 0.86, 0.92, 0.88);
    const kj = ease(t, 2.0, 2.35) * (1 - ease(t, 3.8, 4.2)), km = ease(t, 3.12, 3.52) * (1 - ease(t, 3.8, 4.2));   // [r2] a mão ao peito em 0,40 s (era 0,30/0,35 s: andava 94 px num quadro, Q10); o início
    //   entre dois quadros (3,12): o 1º quadro do gesto anda quase nada (com 3,10 o 1º passo já vinha grande e lia como salto na diferença quadro a quadro)
    elenco(L02, { maria: { e: 'alegre', look: 0.45, cabeca: 4, ...peitoA(km) }, jose: { e: 'alegre', look: -0.45, cabeca: -4, ...reta(SOLTO_O, PALMA_GE, kj) } });
  } else if (t < 6.98) {
    // ——— 03 · "vivendo a vida dela bem normal.": a estrada; Maria ATRAVESSA da esquerda para a direita levando nas duas mãos, baixo, à frente das coxas, um PANO de
    //      linho branco dobrado (o plano 01 aprovado da 170 com o pano de 026/170 no lugar do cesto castanho, que sumia contra o manto azul: regra 55; câmera FIXA) ———
    _cena = '03 vida'; _foco = ['maria']; _alt = 0.25;
    amb('estrada');
    const al = [GX - 0.78, 1.0, ME[1]];
    camAt(pos(al, 0, 7.8, 0.55), al, 36);
    const xm = lerp(GX - 1.55, GX - 0.05, clamp((t - 4.28) / 2.7));   // 0,56 m/s (regra 10)
    P_('maria', xm, ME[1], { e: 'alegre', look: 0.35, ...passo(t, 6.0), ...PANO_M, pano: true });
  } else if (t < 9.45) {
    // ——— 04 · "aí do nada o anjo Gabriel entra onde ela tá e": a sala (câmera FIXA), os dois grandes no quadro; uma LUZ acende à direita de Maria e o ANJO CRESCE dentro
    //      dela (7,0–7,6: surge por escala, regra 14); em "entra" (8,40) ele VEM na direção dela; Maria VIRA a cabeça para ele (7,1–7,55), perplexa ———
    _cena = '04 entra'; _foco = ['maria', 'gabriel']; _alt = 0.35; _fora = false;
    amb('casaDia');
    ccFit(t, 6.98, 9.45, [(MA[0] + GA0[0]) / 2, 1.0, (MA[1] + GA0[1]) / 2], -12, -12, 18, 20, [MA, GA0], 0.94, 1.0, 1.0, { hw: 0.55 });   // [r2b · regra 87, Q11] de 12° pela ESQUERDA e de 18° de cima
    //   (era 0° e 14°): a janela clara (no alto à esquerda, x −190..165 no r2) sai do quadro enquanto a luz do anjo acende e cresce (o anjo aparece 0,15 m mais perto dela: GA0)   // as asas meio recolhidas (aberta −0,3: ±0,52 m) no 04   // câmera FIXA (k0 = k1)
    const ka = ease(t, 7.0, 7.6), pg = tt => [lerp(GA0[0], GA[0], ease(tt, 8.4, 9.2)), GA0[1], yAnjo(ease(tt, 7.0, 7.6))], G = pg(t);
    ESC.gabriel = escAnjo(ka);
    const ko = ease(t, 7.1, 7.5);
    _olhar = { k: 'maria', a: 7.1, b: 7.55, lado: 1 };
    sala({ maria: [...MA, 0], gabriel: G }, { maria: { ...rostoTroca175(t, 7.1, 7.5, 'alegre', 'perplexo'), look: lerp(-0.1, 0.6, ko), cabeca: 6 * ko }, gabriel: { ...GB } }, (k, tt) => k === 'gabriel' ? pg(tt) : null);
    anjoAsas(-0.3);
    luzAnjo(G[0], G[1], ease(t, 6.98, 7.15) * (1 - ease(t, 8.6, 9.3)), yPeito(ka), 0.05 + 0.25 * ka);
    if (t < 7.6) _foco = ['maria'];   // o anjo entra no _foco quando termina de crescer (7,60), antes de "anjo Gabriel" (7,68: CITA) — como os anjos de 151
  } else if (t < 13.32) {
    // ——— 05 · "manda: 'alegra-te, agraciada; o Senhor é contigo'": o ANJO de perto FALA, com a palma para cima estendida para Maria (fora do quadro, à esquerda),
    //      de "manda" (9,52) até "contigo" ———
    _cena = '05 alegrate'; _foco = ['gabriel']; _alt = 0.40; _fora = false;
    amb('casaDia');
    cc(t, 9.45, 13.32, [GA[0] - 0.1, 1.05, GA[1]], 12, 10, 4.1, 4.0, 14, 14, 38);
    const kp = ease(t, 9.5, 9.85) * (1 - ease(t, 12.85, 13.25));
    ESC.gabriel = 1;
    sala({ maria: [...MA, 0], gabriel: [...GA, 0] }, { maria: { e: 'perplexo', look: 0.6, cabeca: 6 }, gabriel: { ...GB, ...reta(SOLTO_O, PALMA_GE, kp) } });
    anjoAsas(0.2);
  } else if (t < 16.90) {
    // ——— 06 · "e ela fica bem mexida, tentando entender que papo é esse.": Maria de perto, perplexa; a mão esquerda no PEITO em "mexida" (14,28) e a cabeça
    //      inclina para o outro lado em "entender" (15,16) ———
    _cena = '06 mexida'; _foco = ['maria']; _alt = 0.40; _fora = false;
    amb('casaDia');
    cc(t, 13.32, 16.90, [MA[0], 1.3, MA[1]], -6, -10, 2.6, 2.45, 12, 12, 38);
    const km = ease(t, 13.92, 14.32), kc = ease(t, 15.0, 15.5);   // [r2] a mão ao peito em 0,40 s (era 0,35 s: a mão andava 80,6 px num quadro, Q10). O giro do antebraço (gesto() aprovado) ainda dá um
    //   pico de diferença quadro a quadro no começo do gesto: é movimento de 4–5 quadros (29, 68, 69, 43, 12 px), não troca de pose (testado 0,40–0,50 s em 5 fases)
    sala({ maria: [...MA, 0] }, { maria: { e: 'perplexo', look: lerp(0.6, 0.35, kc), cabeca: lerp(6, -6, kc), ...peitoA(km) } });
  } else if (t < 19.86) {
    // ——— 07 · "e ele já emenda: 'Maria, não temas…'": os dois; o anjo estende a palma para ela em "emenda" (17,36); em "não temas" (18,80–19,84) a mão dela
    //      desce do peito e o rosto se acalma (sorri) ———
    _cena = '07 naoTemas'; _foco = ['maria', 'gabriel']; _alt = 0.35; _fora = false;
    amb('casaDia');
    ccFit(t, 16.90, 19.86, [(MA[0] + GA[0]) / 2, 1.0, (MA[1] + GA[1]) / 2], 10, 10, 15, 34, [MA, GA], 0.92, 1.0, 0.97, { hw: 0.6 });   // [r1] de 10° pela direita: o anjo sai de trás do ombro dela e a palma dele fica à vista
    const kp = ease(t, 17.36, 17.7) * (1 - ease(t, 19.4, 19.8)), kc = ease(t, 19.1, 19.5);
    ESC.gabriel = 1;
    sala({ maria: [...MA, 0], gabriel: [...GA, 0] }, { maria: { ...rostoTroca175(t, 19.1, 19.5, 'perplexo', 'alegre'), look: 0.6, cabeca: lerp(-6, 6, ease(t, 16.95, 17.4)), ...peitoA(1 - kc) }, gabriel: { ...GB, ...reta(SOLTO_O, PALMA_GE, kp) } });
    anjoAsas(0.2);
  } else if (t < 22.33) {
    // ——— 08 · "tu encontraste graça diante de Deus;": Maria de perto; em "graça" (20,64) a LUZ de Deus cresce ATRÁS dela (contraluz, nunca disco nem sobre a cabeça)
    //      e ela ergue o rosto, sorrindo; em "Deus" (21,60) junta as mãos diante do peito ———
    _cena = '08 graca'; _foco = ['maria']; _alt = 0.40; _fora = false;
    amb('casaDia');
    cc(t, 19.86, 22.33, [MA[0], 1.3, MA[1]], -21, -21, 2.8, 2.75, 14, 14, 38);   // [r2 · regra 87] a câmera pela ESQUERDA dela (era 8 → 6, 2,65 → 2,6 m): a janela clara
    //   fica FORA do quadro (a quina da sala a ≥ 4,0% e a portinhola a ≥ 5,2% do contorno da cabeça: regra 109; tools_r2/arestas.mjs) enquanto a luz de Deus cresce atrás dela (com a janela no canto, a luz lia "sol entrando pela janela")
    const kg = ease(t, 20.4, 21.0), kj = ease(t, 21.1, 21.55);
    sala({ maria: [...MA, 0] }, { maria: { e: 'alegre', look: lerp(0.6, 0, kg), cabeca: lerp(6, 0, kg), ergue: 0.5 * kg, ...juntasK(kj) } });
    contraluz175('maria', kg);
  } else if (t < 26.98) {
    // ——— 09 · "tu vai conceber e dar à luz um filho, e o nome dele vai ser Jesus".": a VISÃO (moldura dourada, o tom da lembrança: regra 59): Maria com o BEBÊ no
    //      colo, olhando para ele com ternura; em "Jesus" (26,0) uma luz suave cresce atrás dos dois ———
    _cena = '09 filho'; _foco = ['maria']; _alt = 0.40; _fora = false;
    amb('memoriaSala'); MOLDURA.visible = true; _precisaMoldura = true;
    cc(t, 22.33, 26.98, [MV[0], 1.1, MV[1]], 4, 0, 3.5, 3.4, 12, 12, 38);
    sala({ maria: [...MV, 0] }, { maria: { ...SOLTO_O, ...COLO175, obede: true, e: 'ternura', cabeca: -6, look: 0 } });
    contraluz175('maria', lerp(0.5, 1, ease(t, 25.6, 26.3)));   // a luz suave da visão desde o 1º quadro, que cresce em "Jesus"
  } else if (t < 32.02) {
    // ——— 10 · "Gabriel ainda solta que esse filho 'vai ser grande, chamado Filho do Altíssimo',": o ANJO de perto ABRE os braços em "grande" (29,44) e aponta o braço
    //      direito na diagonal, para o alto, em "Altíssimo" (30,96) ———
    _cena = '10 grande'; _foco = ['gabriel']; _alt = 0.40; _fora = false;
    amb('casaDia');
    cc(t, 26.98, 32.02, [GA[0], 1.05, GA[1]], 10, 12, 4.3, 4.2, 13, 13, 38);
    // [r2] os braços vão do SOLTO ao GRANDE, do GRANDE direto ao ALTO e do ALTO de volta ao SOLTO, sempre pela mão (reta): no r1 o ALTO partia do SOLTO quando o GRANDE
    //   ainda estava em 0,98 e os dois braços caíam num quadro (30,567 s: revisor; a Q10 agora acusa isso)
    const kg = ease(t, 29.05, 29.45), ka = ease(t, 30.55, 30.95), kv = ease(t, 31.5, 31.95);
    const armsG = kv > 0 ? reta(ALTO_G, SOLTO_O, kv) : ka > 0 ? reta(GRANDE_G, ALTO_G, ka) : reta(SOLTO_O, GRANDE_G, kg);
    ESC.gabriel = 1;
    sala({ maria: [...MA, 0], gabriel: [...GA, 0] }, { maria: { e: 'alegre', look: 0.6, cabeca: 6, ...ORA2 }, gabriel: { ...GB, ...armsG } });
    anjoAsas(-0.3);
  } else if (t < 36.50) {
    // ——— 11 · "que Deus vai dar a ele o trono de Davi e que 'o reino não vai ter fim'.": a VISÃO de novo: um FIO DE LUZ desce da borda de cima e CHEGA ao bebê em "dar"
    //      (32,56); a luz acende atrás dos dois e o fio continua descendo, sem parar, até o fim ("o reino não vai ter fim") ———
    _cena = '11 trono'; _foco = ['maria']; _alt = 0.40; _fora = false;
    amb('memoriaSala'); MOLDURA.visible = true; _precisaMoldura = true;
    cc(t, 32.02, 36.50, [MV[0], 1.1, MV[1]], -4, -2, 3.5, 3.4, 12, 12, 38);
    sala({ maria: [...MV, 0] }, { maria: { ...SOLTO_O, ...COLO175, obede: true, e: 'ternura', cabeca: -6, look: 0 } });
    fioBebe(t, clamp((t - 32.1) / 0.46), 1);   // o fio continua descendo até o fim do plano ("o reino não vai ter fim": a luz não para de chegar)
    contraluz175('maria', ease(t, 32.5, 33.1));
  } else if (t < 41.60) {
    // ——— 12 · "Maria olha praquilo e pergunta na lata: 'como vai ser isso, se eu não conheço homem?'": Maria de perto VIRA a cabeça e os olhos para o anjo
    //      (à direita, fora do quadro) em "olha" (36,88) e abre as duas palmas para cima em "pergunta" (37,84); fala a pergunta ———
    _cena = '12 pergunta'; _foco = ['maria']; _alt = 0.40; _fora = false;
    amb('casaDia');
    cc(t, 36.50, 41.60, [MA[0], 1.3, MA[1]], -14, -12, 2.6, 2.5, 12, 12, 38);
    const ko = ease(t, 36.85, 37.25), kq = ease(t, 37.5, 37.85) * (1 - ease(t, 41.0, 41.5));
    _olhar = { k: 'maria', a: 36.85, b: 37.3, lado: 1 };
    // [r2 · orquestrador, ponto 4] a pergunta ("como vai ser isso…?") com o rosto PERPLEXO (sobrancelhas erguidas e simétricas, a boca falaN: regra 11), não sorrindo;
    //   a troca alegre → perplexo cai no VÃO entre "praquilo" (até 37,12) e "e" (37,24), nunca no meio de uma palavra; a fala mantém os mesmos olhos (fala())
    //   [r3 · bloqueante 2] a troca é ANIMADA (rostoTroca175: a boca do sorriso fecha até a linha em 36,85–37,25, junto com o giro da cabeça, ko); no r2b era num quadro (37,200)
    //   [r3 · bloqueante 1] os braços: juntasK → retaSuave175 (parte dos ângulos do SOLTO; o reta() puro trocava o ramo do cotovelo num quadro, 37,533)
    sala({ maria: [...MA, 0] }, { maria: { ...(t < 39.2 ? rostoTroca175(t, 36.85, 37.25, 'alegre', 'perplexo') : { e: fala(t, 39.2, 40.95, 'falaPerplexo', 'perplexo') }), look: 0.6 * ko, cabeca: 6 * ko, ...(kq > 0 ? retaSuave175(SOLTO_O, PERG2, kq) : juntasK(1 - ease(t, 36.9, 37.45))) } });
    _falam.push('maria');
  } else if (t < 42.95) {
    // ——— 13a · "e ele: 'o Espírito Santo…'": o ANJO de perto fala com a palma estendida para Maria (fora do quadro, à esquerda) ———
    _cena = '13a ele'; _foco = ['gabriel']; _alt = 0.40; _fora = false;
    amb('casaDia');
    cc(t, 41.60, 42.95, [GA[0] - 0.1, 1.05, GA[1]], 14, 12, 3.9, 3.85, 14, 14, 38);
    const kp = ease(t, 41.7, 42.05) * (1 - ease(t, 42.5, 42.9));
    ESC.gabriel = 1;
    sala({ maria: [...MA, 0], gabriel: [...GA, 0] }, { maria: { e: 'perplexo', look: 0.6, cabeca: 6 }, gabriel: { ...GB, ...reta(SOLTO_O, PALMA_GE, kp) } });
    anjoAsas(0.2);
  } else if (t < 46.52) {
    // ——— 13b · "'…vem sobre ti, o poder do Altíssimo te cobre…'": Maria grande no quadro; em "vem sobre ti" (43,36) a COLUNA de luz de Deus desce SOBRE ela (de fora do
    //      quadro até a poça nos pés dela); ela ergue o rosto e junta as mãos; em "te cobre" (45,72) a luz se ALARGA ———
    _cena = '13b cobre'; _foco = ['maria']; _alt = 0.30; _fora = false;
    amb('casaDia');
    cc(t, 42.95, 46.52, [MA[0], 0.95, MA[1]], -24, -22, 4.7, 4.55, 12, 12, 38);   // [r2b · regra 87, Q11] pela ESQUERDA dela, como 08/17/19 (era −8 → −6,
    //   4,3 → 4,15 m, 10°): a janela clara (x até 268–292, y até 331–341 no r2, com a coluna descendo) fica FORA do quadro (o vidro termina em x −74 a −50); a coluna fica
    //   no meio dela na tela (colunaMaria: o eixo na linha da câmera) e as bordas da coluna larga ("te cobre") a ≥ 17,7% da borda do quadro; Maria 51–53% da altura
    const kl = ease(t, 43.1, 43.6), ks = ease(t, 45.55, 46.1), kj = ease(t, 44.1, 44.55);
    sala({ maria: [...MA, 0] }, { maria: { ...rostoTroca175(t, 43.1, 43.6, 'perplexo', 'alegre'), look: lerp(0.6, 0.2, kl), cabeca: lerp(6, 0, kl), ergue: 0.45 * kl, ...juntasK(kj) } });
    colunaMaria(1.9 * kl, 1 + 0.35 * ks);   // [r1] a coluna 1,9× mais forte (no r0 ela mal aparecia acima da cabeça dela)
  } else if (t < 50.18) {
    // ——— 14 · "e, ó, Isabel, tua prima, também tá grávida na velhice;": a VISÃO de Isabel (moldura dourada, na estrada): a prima idosa (as rugas de 044) com a BARRIGA de
    //      grávida (o p.barriga aprovado de 019) sorri e pousa as duas mãos nela em "também tá grávida" (48,48–49,28), olhando para ela com ternura ———
    _cena = '14 isabel'; _foco = ['isabel']; _alt = 0.30;
    amb('memoriaFora'); MOLDURA.visible = true; _precisaMoldura = true;
    cc(t, 46.52, 50.18, [IS[0], 1.0, IS[1]], -8, -4, 3.6, 3.4, 8, 8, 38);
    // [r2] a cabeça INCLINA para a barriga em 0,3 s (48,30–48,60) e fica assim até o corte; a cara é a 'ternura' (olhando a barriga, sorriso fechado) o plano INTEIRO:
    //   nenhuma troca de expressão (no r1 a cabeça e a cara trocavam num quadro em 48,95 e voltavam num quadro em 49,75; uma troca alegre → ternura em 48,45 ainda dava
    //   um pico de 34 na diferença quadro a quadro)
    const kb = ease(t, 47.95, 48.4), kt = ease(t, 48.3, 48.6);
    elenco({ isabel: IS }, { isabel: { e: 'ternura', look: 0, cabeca: -6 * kt, ...barrigaK(kb), barriga: true } });
  } else if (t < 52.36) {
    // ——— 15 · "pra Deus nada é impossível".": o anjo de perto ERGUE as duas palmas abertas em "impossível" (51,36); as asas erguidas (cabem no quadro) ———
    _cena = '15 impossivel'; _foco = ['gabriel']; _alt = 0.40; _fora = false;
    amb('casaDia');
    cc(t, 50.18, 52.36, [GA[0], 1.05, GA[1]], 8, 10, 3.7, 3.6, 14, 14, 38);
    const kl = ease(t, 50.95, 51.4) * (1 - ease(t, 51.9, 52.3));
    ESC.gabriel = 1;
    sala({ gabriel: [...GA, 0] }, { gabriel: { ...GB, ...reta(SOLTO_O, LOUVA_G, kl) } });
    anjoAsas(-1);
  } else if (t < 55.46) {
    // ——— 16 · "Maria respira fundo e só diz:": Maria de perto; em "respira fundo" (52,72) fecha os olhos e o peito sobe e desce (o corpo sobe 1,5 cm e volta);
    //      abre os olhos e junta as mãos diante do peito em "diz" (54,56) ———
    _cena = '16 respira'; _foco = ['maria']; _alt = 0.40; _fora = false;
    amb('casaDia');
    cc(t, 52.36, 55.46, [MA[0], 1.3, MA[1]], 2, 0, 2.7, 2.62, 12, 12, 38);
    // [r2 · orquestrador, ponto 5] os olhos FECHAM e ABREM animados (p.palp: as pálpebras descem em 0,30 s, 52,75–53,05, e sobem em 0,30 s, 53,60–53,90); a cara é a
    //   'ternura' (olhar para baixo, sorriso fechado) o plano inteiro: no r1 o 'reverente' ligava e desligava num quadro (52,83 e 53,90)
    const kr = t > 52.75 && t < 53.95 ? Math.sin(Math.PI * (t - 52.75) / 1.2) : 0, kj = ease(t, 54.2, 54.6), kf = ease(t, 52.75, 53.05) * (1 - ease(t, 53.6, 53.9));
    sala({ maria: [...MA, 0.015 * kr] }, { maria: { e: 'ternura', palp: kf, look: 0, ergue: 0.25 * kr, ...juntasK(kj) } });
  } else if (t < 60.05) {
    // ——— 17 · "'eis aqui a serva do Senhor; cumpra-se em mim conforme a tua palavra',": Maria fala; junta as mãos diante do peito em "serva" (56,36); em "cumpra-se"
    //      (57,60) a LUZ de Deus cresce atrás dela e fica (as mãos postas desde o "diz" do 16) ———
    _cena = '17 serva'; _foco = ['maria']; _alt = 0.40; _fora = false;
    amb('casaDia');
    cc(t, 55.46, 60.05, [MA[0], 1.2, MA[1]], -22, -20, 3.2, 3.1, 12, 12, 38);   // [r2 · regra 87, bloqueante 3] a câmera pela ESQUERDA dela (era 14 → 12): a janela clara
    //   (luminância 241, logo acima da cabeça) fica FORA do quadro (quina ≥ 4,1%, portinhola ≥ 4,1% da cabeça: regra 109) no "cumpra-se"; a luz de Deus é a única luz que cresce
    sala({ maria: [...MA, 0] }, { maria: { e: fA(55.5, 59.95), look: 0.3, cabeca: 3, ...ORA2 } });
    _falam.push('maria');
    contraluz175('maria', ease(t, 57.5, 58.2));
  } else if (t < 61.64) {
    // ——— 18 · "e aí o anjo sai,": o anjo VAI para a DIREITA (câmera FIXA, ≥ 1/3 da largura: regra 38), as asas recolhidas; a luz em que ele some acende ———
    _cena = '18 sai'; _foco = ['gabriel']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [(GA[0] + GA1[0]) / 2, 1.0, GA[1]];
    camAt(pos(al, 3, 4.5, 0.25), al, 38);   // [r2b · regra 87, Q11] de 3° pela direita (era 10°): a janela clara (x −305..64) sai do quadro (o vidro termina em x −64) enquanto a luz em que ele some acende
    const kw = ease(t, 60.3, 61.5), xg = lerp(GA[0], GA1[0], kw);
    ESC.gabriel = 1;
    sala({ gabriel: [xg, GA[1], 0] }, { gabriel: { ...GB } }, (k, tt) => k === 'gabriel' ? [lerp(GA[0], GA1[0], ease(tt, 60.3, 61.5)), GA[1], 0] : null);
    anjoAsas(-1);
    luzAnjo(xg, GA[1], 0.8 * ease(t, 60.9, 61.6));   // a luz em que ele some acende enquanto ele vai (atrás do cartão, na altura do peito)
    _partida = { gabriel: proj(xg, 1.0, GA[1])[0] }; _dirKey = 'gabriel';
  } else {
    // ——— 19 · "deixando aquele silêncio que muda tudo.": Maria sozinha, de perto, serena, as mãos postas, a luz de Deus ainda atrás dela; ela olha para onde o anjo
    //      estava e depois para a frente ———
    _cena = '19 silencio'; _foco = ['maria']; _alt = 0.40; _fora = false;
    amb('casaDia');
    cc(t, 61.64, DUR, [MA[0], 1.15, MA[1]], -22, -20, 3.1, 2.95, 10, 10, 38);   // [r2 · regra 87] pela ESQUERDA dela (era 8 → 4): a janela fora do quadro com a luz atrás dela
    //   (quina ≥ 3,8%, portinhola ≥ 3,2% da cabeça: regra 109)
    sala({ maria: [...MA, 0] }, { maria: { e: 'alegre', look: lerp(0.6, 0, ease(t, 62.6, 63.2)), cabeca: lerp(6, 0, ease(t, 62.6, 63.2)), ...ORA2 } });
    contraluz175('maria', 1 - 0.4 * ease(t, 63.0, 64.0));
  }
