// ═════════ [181] posições, tempos, poses e marcas próprias (poses JÁ aprovadas: as palmas de 139/148/152, as mãos postas abaixo da barba de 108, o braço que aponta de 139) ═════════
// a PARÁBOLA de 148 tinha João como figura da história contada (só dentro da moldura): AQUI João é o protagonista, fora dela; o PROFETA antigo (sabio) é quem vive só na moldura
{ const i = PARABOLA.indexOf('joao'); if (i >= 0) PARABOLA.splice(i, 1); PARABOLA.push('sabio'); }
Object.assign(SEED, { joao: 61, jesus: 37, sabio: 43, povo1: 67, povo2: 71, fiel: 73, vizinha: 79, moco: 83, homem: 89, falador: 97 });
// ——— os AMBIENTES: o deserto ('seco' da base), o rio ('campo' de 152), a profecia antiga na lembrança dourada ('lembra' + moldura)
const DES_NEVOA = [70, 165];   // o deserto: a névoa fecha antes da borda do chão (150 m)
// ——— o DESERTO (DSX): João ao lado do caminho; a caminhada; o clamor
const JD = [DSX - 1.2, 2.0];                                   // 01/04/26: João na beira do caminho (o caminho reto passa a 0,75 m dele; o torto, longe)
const JD02 = [[DSX - 5.0, 12.0], [DSX - 3.75, 12.0]];          // 02: anda da esquerda para a direita (câmera fixa)
const JD03 = [DSX + 6.65, -1.4], PV03 = { povo2: [DSX + 5.93, 1.6], fiel: [DSX + 7.37, 1.6] };   // (João ao fundo NO VÃO entre os dois: o rosto dele longe dos cartões da frente)   // 03: João clama ao fundo; os dois comentam na frente
const CAM04 = [[DSX - 1.4, 3.1, 8.0], [DSX + 0.3, 0.0, -9.0]];   // 04: a câmera atrás e acima de João, olhando o caminho para o fundo
const JESUS05 = [[DSX, -10.8], [DSX, -9.0]], CAM05 = [[DSX + 2.6, 1.35, -2.0], [DSX, 1.0, -9.6]];   // 05: Jesus chega pela estrada reta
const SAB06 = [DSX + 40, -40];                                  // 06: o profeta (na lembrança)
const J07 = [[DSX, -13.95], [DSX, -15.1]], JE07 = [[DSX, -12.8], [DSX, -13.95]], AL07 = [DSX, 1.0, -13.95];   // (anda 1,15 m: ≥ 0,5 m/s)   // (de lado: o mensageiro na frente, Jesus 1,65 m atrás, os dois inteiros)   // 07: o mensageiro NA FRENTE, Jesus atrás pela mesma estrada
// ——— o JORDÃO (MAR): a margem de areia (z > BEIRA_Z) e a água (z < BEIRA_Z)
const RIO_NEVOA = [70, 195];
const PROF = { joao: -0.72, povo: -0.72, mergulho: -0.18 };    // a profundidade (y do cartão) de quem está na água; o mergulho desce mais 0,30 m (os olhos ficam acima: AG)
const J08 = [[MAR - 1.2, 0.8], [MAR - 0.6, 0.8]], POVO08 = { homem: [MAR + 0.3, -1.6], vizinha: [MAR + 1.1, -1.6] };   // (os dois mais ao fundo, junto da água, a 0,8 m um do outro: as cabeças separadas)   // 08: João chega pela esquerda; os que estavam na beira
const J09 = [MAR - 0.4, -3.05], B09 = [MAR + 0.35, -2.8], CAM09 = [-20, 5.6, 0.55], COSTAS09 = [172, 520], PROF_J09 = -0.85, LEAN09 = 4;   // (as cabeças separadas na tela; João mais fundo e um pouco atrás: a mão dele alcança as COSTAS do homem — u 172, v 520 — também no mergulho)       // 09: João e o homem na água
const J10 = [MAR - 1.0, 0.3], POVO10 = { homem: [MAR + 0.0, 0.45], vizinha: [MAR + 1.0, 0.3] };   // (três de frente, a 1 m: inteiros e as cabeças separadas)                  // 10: João prega na beira; os mesmos três ouvem
// 11: o POVO pela estrada (câmera de lado em +x, andam para −z = para a DIREITA da tela): os dois da frente (perto, ≥ 25%) e os outros mais longe, cada cabeça no seu vão
//   [dz a partir do líder, x] — o líder anda MULT11_D m (≥ 1/3 da largura a ≥ 0,5 m/s)
//   os dois da FRENTE na estrada (perto, ≥ 25%), a 0,9 m (as cabeças separadas); o TERCEIRO na fileira de trás, mais longe e ACIMA na tela (a câmera ALTA, 5 m, olha para baixo: o corpo dele não cobre nem é coberto),
//   no VÃO entre os torsos dos dois da frente; ele anda MAIS DEPRESSA na mesma razão da distância (a paralaxe): fica no vão o plano inteiro (regra 105)
const MULT11 = { povo1: [0.0, 0.4], povo2: [0.8, 0.4] }, MULT11_TRAS = { k: 'fiel', x: -9.5, dz: 0.4 };
const MULT11_Z = [-12.3, -13.4], MULT11_X = DSX, AL11 = [DSX - 3.2, 0.6, -12.45], CAM11 = [DSX + 7.8, 5.0, -12.45];
const J12 = [MAR + 0.95, -0.4], CHEGA12 = { povo1: [[MAR - 0.5, 0.4], [MAR + 0.05, 0.4]], povo2: [[MAR - 1.3, 0.4], [MAR - 0.75, 0.4]] };   // 12: João na beira à direita, os primeiros chegam
const J13 = [MAR - 0.55, -3.0], H13 = [[MAR + 0.45, -1.25], [MAR + 0.25, -2.85]], CAM13 = [-24, 7.6, 0.6];   // 13: o homem confessa na beira e ENTRA na água
const J14 = [MAR - 0.2, 0.2];                                    // 14: o close de João na beira
const J15 = [MAR - 0.6, 0.6], CAMELO15 = [MAR + 0.0, -0.3];     // 15: João e o camelo atrás dele (de perfil, a cabeça à direita)
const J16 = [MAR - 0.3, -0.2], PEDRA16 = V3(MAR + 0.22, 0, 2.6);  // 16: a pedra dos gafanhotos perto da câmera, João atrás
const J17 = [MAR - 0.1, 0.3], ROCHA17 = V3(MAR + 0.42, 0, 0.55), PEGA17 = [37.85, 38.2, 38.55, 38.9, 39.25, 39.5];   // 17: o favo em cima da pedra alta à direita de João; a mão vai, PEGA, ergue ao peito, DEVOLVE à pedra e volta (regra 102: pegar começa e termina no plano)
const J18 = [MAR - 1.0, 0.3], OUVE18 = { homem: [MAR + 0.0, 0.45], vizinha: [MAR + 1.0, 0.3] };   // 18: "manda direto" aos que ouvem
const J19 = [MAR - 2.0, -0.1], JESUS19 = [[MAR + 2.75, -1.4], [MAR + 1.9, -1.4]], CAM19 = [[MAR - 7.5, 1.35, -0.5], [MAR + 3.0, 1.0, -0.5]];   // (de lado: a água à esquerda; Jesus à ESQUERDA de João na tela, longe da mão que aponta)   // 19: câmera de lado (a água à esquerda); Jesus vem pela margem ao longe
const J20 = [MAR - 0.3, 0.2];                                    // 20/21: João se curva
const SAND21 = V3(MAR + 0.1, 0, 2.3);                            // 21: as sandálias na pedra, perto da câmera
const J22 = [MAR - 0.3, 0.2];
const J23 = [MAR - 0.2, -3.0], V23 = { povo2: [MAR + 0.68, -3.3], fiel: [MAR - 1.05, -3.3] };   // 23: "eu batizo vocês com água"
const JESUS24 = [MAR + 0.85, -0.7], P24 = [MAR - 0.75, -1.1], LUZ24_O = 5.4;   // 24: Jesus e o homem na BEIRA (areia), 1,6 m entre eles: a coluna atrás DELE, Jesus fora do cone (regra 80); LUZ24_O: a força da coluna (a CIL_H da base é suave: 1 → +16 de luminância; 3,9 → ≥ 40 sobre a mata verde da outra margem, regra 42)
const J25 = [MAR - 1.2, 0.3], POVO25 = { povo1: [MAR - 0.4, 0.3], povo2: [MAR + 0.4, 0.3], homem: [MAR + 1.2, 0.3] };   // (a 0,85 m: as cabeças separadas)   // 25: a espera, todos olhando para a direita
const CAM26 = [[DSX - 1.6, 1.5, 6.4], [DSX - 1.6, 3.4, 8.6]], ALVO26 = [[DSX - 0.6, 0.9, -4.0], [DSX - 0.4, 0.6, -6.0]];   // 26: a estrada reta, a câmera sobe e recua
// ——— os TEMPOS das ações (do tempos_181.json)
const ANDA02 = [2.25, 3.55];                                     // 02: "vida simples" (2,32): anda
const ABRE03 = [4.4, 4.85], FALA03_181 = [4.88, 6.85], COMENTA03 = [5.6, 6.8];   // 03: abre os braços antes de "voz" (4,88), clama; "comentada" (5,60): os dois comentam
const CAMINHO04 = [7.4, 8.45], GESTO04 = [7.05, 7.4];            // 04: "começa a preparar o caminho" (7,40–8,60): o caminho endireita; o braço já estendido
const ANDA05 = [8.65, 10.4];                                     // 05: "chegada de jesus" (8,72–9,84): Jesus anda até parar
const FALA06 = [10.85, 13.9];                                    // 06: o profeta fala
const ANDA07 = [14.1, 16.25];                                    // 07: "tô mandando meu mensageiro na frente" (14,19–16,14)
const ANDA08_181 = [16.45, 17.5], OLHA08_181 = [17.0, 17.5];             // 08: "joão aparece" (16,80–17,12)
const MAO09 = [19.85, 20.25], MERGULHO09 = [20.4, 20.9, 21.3];  // 09: "batizar" (20,52): a mão nas costas, desce e sobe
const FALA10 = [21.87, 24.6], PEITO10 = [22.3, 22.75];           // 10: "pregar arrependimento" (21,92–23,20); o ouvinte leva as mãos postas
const ANDA11 = [24.9, 27.05];                                    // 11: "vai em peso" (26,76–27,60)
const ANDA12_181 = [27.6, 28.6];                                     // 12: "até ele no jordão" (27,60–28,80)
const CONF13 = [28.92, 29.9], ENTRA13 = [29.95, 31.2];           // 13: "confessando tudo" (28,92–29,90) e "entrando na água" (30,08–31,08)
const FAVO17 = [37.85, 38.15];                                   // 17: o favo já na mão no começo do plano; a gota desce em "mel" (38,00)
const FALA18_181 = [39.6, 40.4];                                    // 18: "manda direto"
const APONTA19 = [40.7, 41.1], VEM19 = [41.25, 42.85];            // 19: "depois de mim" (40,69): aponta para trás; "vem" (41,52): Jesus vem
const CURVA20 = [43.55, 44.4];                                   // 20: "nem sou digno de abaixar" (43,81–45,16): se curva (devagar: 0,85 s)
const CONCHA23 = [49.3, 49.8], DERRAMA23 = [50.3, 51.0];        // 23: a mão em concha com água ("batizo" 49,52); a água cai ("água" 50,60)
const LUZ24 = [52.3, 53.0], PALMA24 = [51.5, 51.9];              // 24: "espírito santo" (52,48–53,60): a coluna desce; Jesus estende a palma ("ele vai" 51,44)
const OLHA25 = [54.5, 55.2];                                     // 25: todos olham para longe
const ABRE26 = [59.0, 59.5];                                     // 26: "abrindo a estrada" (59,12–60,32)
// [181] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _caminho181 = null, _agua181 = null, _entra181 = null, _luz181 = null, _mao181 = null, _favo181 = false;
// as poses (todas já aprovadas)
const FALA_PE181 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };   // a palma esquerda para cima (139/152)
const FALA_PD181 = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
const LONGE_D181 = { ...SOLTO_O, ...ikBaixo(1, 545, 505), concha: 'd' };   // a palma estendida para longe (152)
const LONGE_E181 = { ...SOLTO_O, ...ikBaixo(-1, 55, 505), concha: 'e' };
const ABRE181 = { ...SOLTO_O, ...ikBaixo(-1, 100, 525), ...ikBaixo(1, 500, 525), concha: true };   // braços ABERTOS, palmas para cima, à altura do peito (v ≤ 530: não é 'dar de ombros', D2)
const ORA181 = { ...ikRamo(-1, 290, 540, -1), ...ikRamo(1, 310, 540, 1), ora: true };            // mãos postas ABAIXO da ponta da barba (ORA_B de 108)
const ORA_CURVA181 = { ...ikRamo(-1, 290, 570, -1), ...ikRamo(1, 310, 570, 1), ora: true };     // (curvado: o queixo desce 26 u e a barba junto; as mãos postas descem 30 u e ficam a ≥ 3% dela)
const CONCHA181 = { ...SOLTO_O, ...ikFora(1, 505, 480), concha: 'd' };   // a MÃO DIREITA em concha, palma para cima, estendida ao lado (a CONCHA_N aprovada, um pouco mais alta: a água cai de mais alto); uma mão só (nem "dar de ombros")
const SEGURA_FAVO181 = { ...SOLTO_O, ...ikBaixo(1, 470, 548) };   // o favo mostrado ao lado do peito (v ≤ 552), o cotovelo BAIXO junto da barriga (nem braço em T, nem "<", nem mão na cintura), longe da barba

// [181] a COLUNA do Espírito (24) ATRÁS de quem recebe: a colunaSobre da base põe o eixo a 0,45 m atrás, menos que o raio da CIL_H (0,8 m) — a face da frente do cilindro passava
//   NA FRENTE do cartão e, com a força LUZ24_O, lavava a pessoa de luz (regra 13). Aqui o eixo fica a COL24_D m atrás (a coluna inteira atrás do cartão); a poça continua nos pés dele
//   (regra 61) e encosta na base da coluna na tela (regra 103)
const COL24_D = 1.0;
function colunaAtras181(k, o) { const P = cards[k].m.position, b = atras(V3(P.x, 0, P.z), COL24_D); CIL_H.G.position.set(b.x, 4.5, b.z); POCA_H.position.set(P.x, 0.045, P.z + 0.1); luzSobre(CIL_H, POCA_H, o); _perdao = { C: CIL_H, quem: k, outro: null }; }

const COR24 = ['#ffc830', '#fff0b8'];
