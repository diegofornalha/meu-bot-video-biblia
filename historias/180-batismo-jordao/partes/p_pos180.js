// ═════════ [180] posições, tempos e ajudantes próprios (lugares, adereços e poses JÁ aprovados: regra 191; a pomba é o desenho de 003/020) ═════════
Object.assign(SEED, { joao: 41, fa1: 43, fa2: 47, sa1: 53, homem: 61, jesus: 37 });
// ——— os cortes (nas palavras-gatilho do _timestamps.json) ———
const CORTES180 = [0, 4.48, 8.08, 12.60, 17.72, 21.18, 24.20, 26.32, 30.04, 38.91, 40.72, 43.16, 48.16, 51.48, 56.71, 60.92, 63.72, 66.16, 68.08, 73.70, 77.52];   // 21 planos (08 = o fruto E o machado, um plano só com a câmera que desce)
// ——— o DESERTO (01–03): o de 151 (aprovado), sem o montinho de pedras ———
const JD = [DSX - 0.3, 0.55];                                // João no deserto
const OUV = { fiel: [DSX + 0.6, 0.85], vizinha: [DSX + 1.5, 0.6] };   // 02: os dois que comentam (à direita dele)
// ——— o JORDÃO ———
const JJ = [JX + 0.6, -0.85];                                // João NA ÁGUA (os pés a JY: a água na cintura), mais PERTO da câmera que quem ele batiza
const JB = [JX - 0.05, -1.35];                               // 05: quem é batizado (povo1, o ancião), à esquerda de João e 0,5 m mais LONGE da câmera (a câmera um pouco alta põe a cabeça dele mais ALTA na tela, longe da de João)
const JE = [JX - 0.05, -1.35], JE0 = [JX - 2.35, 1.55], JE12 = [JX - 0.95, 0.5];   // Jesus na água (no lugar do batismo); de onde ele chega andando (13) e onde pára (na beira da água)
const JE_RASO = [JE[0] - 0.55, -0.3];                         // [v185 rev 1] 15→16: Jesus SAI da água andando para o RASO, para a margem de cá e um pouco para longe de João (SAI15_T; "quando jesus sai da água"): no raso (os pés a −0,43 m em vez de −0,75) os ombros ficam bem acima da linha da água e a poça à vista da câmera baixa (16–20)
const JJ2 = [JX + 1.2, -0.85];                               // 16–20: João, depois do batismo, um passo para a direita (fora do cone da luz: regra 80; mais PERTO da câmera que a coluna)
const GALERA180 = ['fiel', 'povo2', 'moco', 'vizinha', 'homem', 'povo1'];
// ——— os tempos das ações (conferidos no _timestamps.json) ———
const ANDA04_T = [12.62, 15.6];          // 04: a galera chega (\"galera\" 12,80 … \"aparecer em peso\" 16,44–17,72)
const CONFESSA_T = [17.75, 18.2];        // 05: a mão no peito e a cabeça baixa (\"confessando\" 17,76)
const ENTRA_T = [18.3, 20.2];            // 05: (reservado) dois da galera entram na água
const MERGULHO05 = [19.95, 20.3, 20.4, 20.78];   // 05: o mergulho (desce, fica, sobe) em \"batizada\" (20,00–20,84)
const CORTA_T = [24.55, 24.95];          // 07a: a palma de João vai para eles (\"corta\" 24,84)
const VIBORA_T = [26.4, 26.8];           // 07b: eles recuam um passo, perplexos (\"víboras\" 26,32–27,20)
const FUGIR_T = [28.15, 28.55];          // 07b: eles se entreolham (\"fugir\" 28,29)
const FRUTO_T = [31.25, 31.7];           // 08: a palma de João vai para os figos (\"fruto\" 31,56)
const NAO08_T = [32.85, 33.6];           // 08: a cabeça balança o \"não\" (\"não vem com\" 32,88)
const NAO08_B = [32.4, 32.8];            // 08: a palma desce antes do \"não\"
const MACHADO08_T = [36.9, 37.35];       // 08: a palma de João vai para o machado (\"o machado\" 37,02–37,60); desce antes do corte
const MACHADO08_B = [38.3, 38.75];
const DESCE08_T = [35.4, 36.9];          // 08: a câmera DESCE dos figos para o pé da figueira (\"o negócio é sério\" 35,92–36,96)
const CONCHA09_T = [39.0, 39.45], DERRAMA09_T = [39.55, 40.3], CONCHA09_B = [40.15, 40.68];   // 10: a mão tira água do rio (\"batiza\" 39,44), a água escorre (\"com água\" 39,92–40,64) e a mão desce antes do corte
const LONGE10_T = [40.8, 41.25], LONGE10_B = [42.55, 42.95];   // 11: o braço aponta para LONGE, para a estrada (\"vem alguém depois dele\" 40,88–42,08); desce em \"muito maior\"
const MAIOR10_T = [42.1, 42.5];          // 11: a cabeça se curva (\"muito maior\" 42,12–43,12)
const ERGUE11_T = [43.25, 43.85];        // 12: a peneira sobe da água até o peito
const PENEIRA11_T = [46.25, 47.9];       // 12: ele sacode a peneira: os grãos caem e a palha voa (\"separando trigo de palha\" 46,32–48,08)
const ANDA12_T = [48.3, 51.2];           // 13: Jesus chega andando e entra na água (\"jesus chega\" 48,40–49,12 … \"batizado\" 51,44)
const ENTRA13_T = [51.5, 52.7];          // 14: Jesus avança na água até o lugar do batismo
const OLHA13_T = [51.6, 52.05];          // 14: João vira o rosto para ele
const NAO13_T = [52.1, 52.95];           // 14: \"resistindo\" (52,08): a cabeça balança
const PEITO13_T = [53.0, 53.35];         // 14: a mão no peito em \"eu\" (53,17)
const VOCE13_T = [54.45, 54.85];         // 14: a palma para Jesus em \"por você\" (54,56–55,28)
const DEIXA14_T = [57.45, 57.85];        // 15: a palma de Jesus para João (\"deixa\" 57,63)
const CEDE15_T = [61.2, 61.55];          // 16: João acena que sim (\"cede\" 61,36)
const OMBRO15_T = [61.4, 61.8];          // 16: a mão de João no ombro de Jesus
const MERGULHO15 = [61.85, 62.25, 62.4, 62.8];   // 16: Jesus desce na água e SAI (\"sai da água\" 62,88–63,68)
const ABRE16_T = [64.3, 65.1];           // 17: as nuvens se afastam (\"abre\" 64,52)
const LUZ16_180 = 65.0;                    // 17: a coluna de luz ACENDE sobre Jesus [v185 rev 1: era 64,45; agora depois que as nuvens já se afastaram ("abre" 64,52; ABRE16_T até 65,1): a luz vem do céu já aberto]
const POMBA17_T = [66.35, 67.75];        // 18: a pomba desce (\"desce como pomba\" 66,16–67,20; \"sobre ele\" 67,28–68,00)
// ——— marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198) ———
let _agua180 = [], _gotas180 = [], _pomba180 = null, _peneira180 = null, _machado180 = false, _figos180 = false, _abre180 = null, _mergulho180 = null, _vibora180 = null, _palha180 = null;
// a ALTURA do cartão de quem está na água: na margem (z ≥ 0,5) os pés no chão; descendo a rampa até JY em z ≤ −0,9
const yAgua = z => z >= RIO_Z[1] ? 0 : Math.max(JY, JY * (RIO_Z[1] - z) / 1.4);
// ——— as GOTAS que caem (posição função pura de t): de P0 (mundo), n gotas, a partir de t0, espalhadas em r; caem até a água ———
function gotas180(t, t0, P0, n, r = 0.12, dur = 0.9) { for (let i = 0; i < n; i++) { const m = GOTAS180[_gotas180.length]; if (!m) return; const ti = t - t0 - 0.06 * i; if (ti < 0 || ti > dur) continue;
    const x = P0.x + (rnd(i * 3.3) - 0.5) * r, z = P0.z + (rnd(i * 5.1) - 0.5) * r * 0.5, y = P0.y - 0.5 * 9.8 * ti * ti * 0.5 - 0.15 * ti;
    if (y < AGUA_Y) continue; m.visible = true; m.position.set(x, y, z); m.updateMatrixWorld(true); _gotas180.push(m); _parts.push(['gota', m]); } }
// os ANÉIS na água em volta de quem mergulha (abrem e somem em 1,2 s)
function aneis180(t, t0, P0) { ANEIS180.forEach((m, i) => { const u = (t - t0 - 0.3 * i) / 1.2; if (u < 0 || u > 1) { m.visible = false; return; } m.visible = true; m.position.set(P0.x, AGUA_Y + 0.006, P0.z); m.scale.setScalar(0.5 + 1.4 * u); m.material.opacity = 0.75 * (1 - u); m.updateMatrixWorld(true); }); }
// o mergulho: quanto o cartão desce (m) e o lean para LONGE de quem batiza (regra 115) — [a, b, c, d] desce de a a b, fica, sobe de c a d
const MERG_Y = 0.16, MERG_LEAN = 8;
const SAI15_T = [63.25, 64.3];           // [v185 rev 1] 15→16: Jesus anda de JE até JE_RASO (começa quando a mão de João já saiu do ombro; pára antes de as nuvens se abrirem)
const AFASTA15_T = [63.1, 63.65];        // 16: João dá um passo para a DIREITA (JJ → JJ2) depois de tirar a mão do ombro   // (o ponto abaixo da barba fica 9 cm acima da água no fundo do mergulho: QA)
const mergulho = (t, M) => ease(t, M[0], M[1]) * (1 - ease(t, M[2], M[3]));
// as NUVENS que se abrem: as duas metades no alto do quadro (NDC), afastando-se para os lados com k = 0..1; d = distância da câmera
function nuvens180(k, d = 70) { NUV180.forEach((G, i) => { const sx = (i ? 1 : -1) * (0.30 + 1.0 * k), dir = V3(sx, 0.78, 0.5).unproject(cam).sub(cam.position).normalize();
    G.visible = true; G.position.copy(cam.position).addScaledVector(dir, d); G.quaternion.copy(cam.quaternion); G.scale.setScalar(d / 26 * 0.75); G.updateMatrixWorld(true); }); _abre180 = { k }; }
// a POMBA em P (mundo), escala s, asas (bate 0..1)
function pomba180(P, s, bate, lado = 1) { POMBA180.visible = true; POMBA180.position.copy(P); POMBA180.scale.setScalar(s); POMBA180.quaternion.copy(cam.quaternion); POMBA180.updateMatrixWorld(true); desenhaPomba180(bate, lado); _pomba180 = { P: P.clone(), s, y0: arguments[4] }; }
// a PENEIRA nas mãos de João (o meio entre as duas mãos, na frente do cartão); sacode (dy) — chamar DEPOIS do P_ de João
function peneira180(k, dy = 0) { const a = maoW(k, -1), b = maoW(k, 1), M = a.clone().add(b).multiplyScalar(0.5); M.y += 0.02 + dy; const P = naFrente(M, [k]);
  PENEIRA180.visible = true; PENEIRA180.position.copy(P); PENEIRA180.quaternion.copy(cam.quaternion); PENEIRA180.rotateX(-0.9); PENEIRA180.scale.setScalar(a.distanceTo(b) / 2 / PENEIRA_R180);   // (o aro do TAMANHO da pegada: as mãos nas bordas) PENEIRA180.updateMatrixWorld(true);
  segura('peneira', k, -1, a, '#b8925a'); segura('peneira', k, 1, b, '#b8925a'); _peneira180 = { k, P: P.clone() }; return P; }
// os GRÃOS caem do fundo da peneira para a água e a PALHA voa para a DIREITA (o vento) — u = 0..1 no tempo do sacudir
function separa180(t, P, u) { if (u <= 0) return; const out = { graos: [], palha: [] };
  GRAOS180.forEach((m, i) => { const ti = ((u * 1.6 + rnd(i * 2.7)) % 1) * 0.55; const y = P.y - 0.09 - 0.5 * 9.8 * 0.12 * ti * ti;   // (grãos miúdos: caem devagar, à vista até a água, 0,13 m abaixo da peneira) if (y < AGUA_Y || u * 1.6 < rnd(i * 2.7) * 0.4) return;
    m.visible = true; m.position.set(P.x + (rnd(i * 4.1) - 0.5) * 0.3, y, P.z + (rnd(i * 6.3) - 0.5) * 0.1); m.updateMatrixWorld(true); out.graos.push(m); _parts.push(['grão', m]); });
  const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); Rt.y = 0; Rt.normalize();
  PALHA180.forEach((m, i) => { const ui = clamp(u * 1.4 - 0.4 * rnd(i * 3.9)); if (ui <= 0 || ui >= 1) return; const d = 0.15 + 1.6 * ui;
    m.visible = true; m.position.copy(P).addScaledVector(Rt, d).add(V3(0, 0.12 + 0.55 * ui + 0.08 * Math.sin(t * 6 + i), 0.05 * (rnd(i) - 0.5))); m.rotation.set(t * 3 + i, t * 2 + i * 0.7, t * 4 + i); m.updateMatrixWorld(true); out.palha.push(m); _parts.push(['palha', m]); });
  _palha180 = out; }
// ——— o céu do Jordão: o azul do deserto de 151 (o horizonte AZUL-claro, nunca creme-cinza: regras 33/54/67) ———
AMB.jordao180 = { top: '#3a7ed4', hor: '#b8d4f0', hs: '#fff2e0', hg: '#7a7050', hi: 1.25, kc: '#fff0d4', ki: 1.05, luz: '#fff6ea', fog: '#b8d4f0', nuv: '#ffffff' };
// a palma \"vocês\" de João para a ESQUERDA (o VOCE_E aprovado de 145: palma para cima, estendida) e para a DIREITA (TU_N de 070)
const VOCE_E180 = VOCE_E, VOCE_D180 = { ...SOLTO_O, ...ikBaixo(1, 522, 548), concha: 'd' };
// a PENEIRA segura no peito (regra 133: v ≈ 520, os cotovelos junto do corpo)
const PENEIRA_P180 = { ...SOLTO_O, ...ikBaixo(-1, 125, 545), ...ikBaixo(1, 475, 545) };   // [v185 r5] a joeira larga na frente do ventre, os cotovelos baixos e COLADOS ao corpo (regras 133/197: com as mãos no peito os cotovelos saem para fora)
const PENEIRA_B180 = { ...SOLTO_O, ...ikBaixo(-1, 140, 660), ...ikBaixo(1, 460, 660) };   // a peneira ainda baixa, na linha da água (o começo do 12)
// as mãos em CONCHA tirando água (de baixo, na linha da água, até o peito: abaixo da ponta da barba, regra 199)
const CONCHA_A180 = { ...SOLTO_O, ...ikBaixo(1, 385, 585), concha: 'd' }, CONCHA_C180 = { ...SOLTO_O, ...ikBaixo(1, 392, 548), concha: 'd' };   // UMA mão em concha (a direita, FORA da caixa do peito): na linha da água e na altura do peito, longe da barba
// ——— as câmeras e lugares de cada plano (buscadas pelo AUDIT: quem cita inteiro e ≥ _alt, nenhuma fatia, nenhuma cabeça encostada) ———
// 04: a galera (5) chega: FILEIRAS bem separadas em profundidade (como a multidão aprovada de 165: cada fileira sobe na tela com a câmera alta; os de trás nos VÃOS dos da
//   frente); os dois da FRENTE já estão no quadro e andam 0,62 m; os três de TRÁS ENTRAM pela borda esquerda (_entra) e param; longe de João (fora do quadro, à direita)
const GALERA04 = ['fiel', 'povo2', 'moco'];   // [v185 r5] três: a dupla da frente (já no quadro, andando DE FUNDO PARA A CÂMERA) e o terceiro, atrás, no vão entre eles (a regra 105 não deixa ninguém atrás de quem está no _foco)
const C04 = JX - 3.4, Z04 = 3.0;
const M04 = { fiel: [C04 - 0.65, Z04], povo2: [C04 + 0.65, Z04 - 0.05], moco: [C04, Z04 - 2.6] };
const D04 = { fiel: 1.3, povo2: 1.3, moco: 2.2 };   // quanto cada um anda (em z, para a câmera)
const T04 = { fiel: [12.62, 13.6], povo2: [12.62, 13.6], moco: [12.62, 15.0] };
const CAM04 = (() => { const al = [C04, 0.85, Z04 - 0.6]; return [pos(al, 0, 5.6, 3.2), al, 46]; })();   // (ALTA: as mãos de cada fileira ficam acima das cabeças da fileira da frente)
// 06: os fariseus e o saduceu CHEGAM da esquerda (fa2 na frente, já no quadro; fa1 e sa1 entram pela borda) e param a 0,85 m um do outro
const C06 = JX - 1.35, Z06 = 1.1;
const FAR = { sa1: [C06 - 0.85, Z06 + 0.1], fa1: [C06, Z06 - 0.1], fa2: [C06 + 0.85, Z06] };
const FAR0 = { sa1: [C06 - 2.45, Z06 + 0.1], fa1: [C06 - 1.5, Z06 - 0.1], fa2: [C06 - 0.4, Z06] };
const T06 = { sa1: [21.18, 22.35], fa1: [21.18, 22.4], fa2: [21.18, 22.4] };
const CAM06 = (() => { const al = [C06, 0.85, Z06]; return [pos(al, 0, 7.1, 0.9), al, 40]; })();
// 07b: os três na margem, de frente (João fora do quadro, à direita)
const AL07B = [C06, 0.85, Z06];
// 08: de DENTRO do rio olhando a margem de cá: João na frente (à esquerda) e a figueira INTEIRA na margem (à direita): primeiro os figos, depois a câmera desce para o pé
const CAM08 = { a: [[JX + 1.35, 1.6, -7.0], [JX + 1.35, 1.05, 0.6]], b: [[JX + 1.35, 0.8, -7.0], [JX + 1.35, 0.78, 0.6]] };   // [v185] 1,35 m à direita e 7,0 m de recuo: João INTEIRO (a mão não passa da borda) e a figueira INTEIRA (a regra 68 não a tira do plano)   // (olhando +z: na tela a figueira fica à ESQUERDA e João à DIREITA)
const POMBA_ALT = 0.30, POMBA_S180 = 0.6, POMBA_DESCE_M = 0.9;   // [v185 r3] a pomba (escala 0,6) desce 0,9 m ≈ 16–17% da altura do quadro no 17 (câmera aberta, d 6,7–6,5; o Jesus ≥ 30% da altura); começa a ~10% do topo, INTEIRA no quadro   // (a câmera NIVELADA: a coluna fica atrás do cartão mesmo com os pés na água)
// [v185 rev 1 · regras 139/28/91/128/160] 16–18: a câmera BAIXA, a 25 cm da água, NIVELADA (pitch 0: as medidas da coluna da base, que andam na vertical do mundo,
//   continuam valendo) e olhando RIO ACIMA (yaw ≈ −80°: para +x, um pouco para o lado da outra margem). Assim: (1) o horizonte é a linha da ÁGUA com o céu, ABAIXO dos
//   ombros de Jesus (≥ 5% da altura) e a ~22–28% do topo da cabeça (regra 139: a rodada 1 tinha a câmera na altura do peito, a margem de areia do outro lado e as colinas
//   a 1–4% do topo da cabeça, e a coluna + areia liam AURÉOLA); (2) atrás da cabeça e dos ombros fica só CÉU (a areia da outra margem e as colinas ficam fora do ângulo:
//   as colinas a ≥ 15° do eixo; a outra margem só como um fio na linha da água, longe); (3) João não é desenhado nesses planos (o _foco é só Jesus, como na rodada 1).
//   Cada plano: [alvo, [yaw0, d0, dy0], [yaw1, d1, dy1], fov] (a câmera em pos(alvo, yaw, d, dy), olhando o alvo; alvo e câmera na mesma altura = nivelada). Os tamanhos
//   mudam ≥ 20% de um plano para o outro (16 → 17 → 18: sem jump cut, regra 78)
const CAM_Y180 = AGUA_Y + 0.255;   // (0,30 m: a poça na água à vista, regra 128; os ombros de Jesus no raso ficam ~6% da altura acima da linha da água)
const CAM180 = { '16': [[JE_RASO[0], CAM_Y180, JE_RASO[1]], [-82, 6.4, 0], [-81, 5.0, 0], 44], '17': [[JE_RASO[0], CAM_Y180, JE_RASO[1]], [-84, 6.7, 0], [-84, 6.5, 0], 44], '18': [[JE_RASO[0], CAM_Y180, JE_RASO[1]], [-80, 5.0, 0], [-79, 4.85, 0], 44] };
const camPlano180 = (t, id, a, b) => { const [al, p0, p1, fov] = CAM180[id]; camMove(t, a, b, pos(al, ...p0), pos(al, ...p1), al, al, fov); };
// [v185 rev 1 · regras 28/103/128/13/41/42] a COLUNA do céu aberto (16–18), do pool 'p' (o degradê suave da 145), toda ATRÁS do cartão (FX180.atras) e mais larga que os
//   ombros (a largura das peças = FX180.larg da largura do quadro no z da coluna: regra 128); duas partes:
//   (1) a BASE (FX180.largB da largura do quadro): UMA peça com a ponta (alfa 0) em FX180.chao, abaixo da linha da água (nenhum degrau na água: GLOW CORTADO), alta o bastante para o miolo dela (alfa pleno)
//       ir da altura do rosto até FX180.folga ACIMA da borda de cima do quadro: dentro do quadro a base não tem borda de cima (nenhum ponto de origem visível: regras
//       28/103) e o rosto já fica na luz plena (regra 42: o halo ao lado da cabeça);
//   (2) a RAMPA: peças iguais (alongadas: FX180.ry × a largura, regra 13) de FX180.passo em FX180.passo, a 1ª com a ponta no TOPO DA CABEÇA, até a ponta de baixo sair por
//       cima do quadro, com o peso que faz a luz somada no eixo SUBIR da cabeça até a borda de cima (+FX180.a1 − FX180.a0 lá): a parte mais clara da coluna é a que sai
//       do quadro, pelo alto, e o céu mais fundo no alto não a faz morrer (a rodada 1 tinha o máximo a 11% do topo, onde a peça de baixo e a 1ª de cima se somavam, e a
//       borda de cima mais escura: lia fonte/sol); nenhum máximo junto da cabeça (auréola: PICO NA CABEÇA e AURÉOLA NO QUADRO da p_audit180)
const FX180 = { largB: 0.85, larg: 0.62, ry: 1.65, a0: 0.32, a1: 0.40, atras: 0.3, chao: 0.02, folga: 0.25, passo: 1 / 6 };   // (largB: a BASE mais larga, o halo ao lado do rosto já na luz dela, regra 42; a RAMPA mais estreita, longe das nuvens abertas nas bordas)
const profFx180 = s => { const u = Math.min(1, Math.max(0, (0.484 - Math.abs(s)) / 0.242)); return u * u * (3 - 2 * u); };   // o alfa do degradê suave ao longo do eixo de uma peça (s = distância ao centro / altura da peça)
function feixe180(k, kd) { if (kd <= 0.01) return; const F = FX180, P = atrasCam(poseCartao(k, 300, 470), k, F.atras), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), fw = cam.getWorldDirection(V3(0, 0, 0)), ms = [];
  const tg = Math.tan(cam.fov * Math.PI / 360), rel = P.clone().sub(cam.position), dep = rel.dot(fw), wm = F.larg * 2 * dep * tg * cam.aspect;
  const hChao = (F.chao - P.y) / U0.y, hTop = dep * tg - rel.dot(U0), hCab = topoCartao(k).clone().sub(P).dot(U0);   // (ao longo de U0, a partir de P: o chão da coluna, a borda de cima do quadro, o topo da cabeça)
  const peca = (h, sy, o, w = wm) => { const Q = P.clone().addScaledVector(U0, h), m = glowT('p', Q.x, Q.y, Q.z, w, o * kd, sy); if (m) { m.userData.feixe = 'largo'; ms.push(m); } };
  const wB = F.largB / F.larg * wm, syB = Math.max(F.ry * wB, (hTop + F.folga - hChao) / 0.726); peca(hChao + 0.484 * syB, syB, F.a0, wB);   // a BASE: a ponta no chão, o miolo até a folga acima do quadro
  const sy = F.ry * wm, ps = F.passo * sy, cs = []; for (let c = hCab + 0.484 * sy; c <= hTop + 0.484 * sy + ps + 1e-9; c += ps) cs.push(c);
  const den = cs.reduce((a, c) => a + profFx180((hTop - c) / sy), 0), w = den > 0 ? (F.a1 - F.a0) / den : 0;
  for (const c of cs) peca(c, sy, w);
  _feixe = { k, ms, P, U0, kd, ponta: F.chao }; }
// 19: o SILÊNCIO: de dentro do rio, olhando a margem de cá, à ESQUERDA de onde estão Jesus e João (eles ficam fora do quadro): a galera e os fariseus PARADOS na margem
//   em FILEIRAS bem separadas em profundidade (como a multidão aprovada de 165: a câmera alta, cada fileira sobe na tela, os de trás nos vãos), todos olhando para Jesus
const C19 = JX - 3.4, Z19 = 1.5;
const GALERA19 = ['fiel', 'povo2', 'moco'];   // [v185 r5] três: a dupla da frente e o terceiro atrás, no vão (a regra 105/195: ninguém atrás de quem está no _foco, nenhuma mão na cabeça do vizinho)
const M19 = { fiel: [C19 + 0.65, Z19], povo2: [C19 - 0.65, Z19 + 0.05], moco: [C19, Z19 + 2.6] };
const CAM19 = (() => { const al = [C19, 0.85, Z19 + 0.6]; return [pos(al, 180, 5.6, 3.2), pos(al, 180, 5.45, 3.15), al]; })();
// 12: Jesus chega andando pela margem (da esquerda) e pára na beira da água (JE12); câmera FIXA de frente
const CAM12 = (() => { const al = [JX - 1.65, 0.85, 0.9]; return [pos(al, 0, 6.6, 0.5), al, 40]; })();   // (João, na água à direita, fica INTEIRO fora do quadro)
// para onde olhar (pupilas) para ver o outro na tela: −0,55 esquerda, +0,55 direita (pelas posições do MUNDO deste quadro, nunca pelo cartão do quadro anterior: regra 198)
const lookPara = (A, Bp) => { const a = proj(A[0], 1.2, A[1])[0], b = proj(Bp[0], 0.6, Bp[1])[0]; return Math.abs(b - a) < 0.02 ? 0 : (b > a ? 0.55 : -0.55); };
// a CONTRALUZ atrás dos ombros (a mesma luz de luzAtras, aprovada: duas peças 'p' alongadas, atrás do cartão), para quem está NA ÁGUA: o centro mais alto (v 395) e as
//   peças mais baixas, para a borda de baixo do quad ficar ACIMA da linha da água (a água cortava o degradê: GLOW COM BORDA DURA)
function contraluz180(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 395), 0.15), Q = atras(poseCartao(k, 300, 405), 0.15), s = cards[k].m.scale.x;
  const h = Math.min(1.6 * s, 2 * (P.y - AGUA_Y - 0.03)), h2 = Math.min(1.75 * s, 2 * (Q.y - AGUA_Y - 0.03)), a = glowT('p', P.x, P.y, P.z, h / 1.65, 0.5 * o, h), b = glowT('p', Q.x, Q.y, Q.z, h2 / 1.62, 0.22 * o, h2);   // (a mesma razão alto/largo de luzAtras: nunca um disco)
  for (const m of [a, b]) if (m) m.userData.luzDe = k; _luzAtras.push(k); }
// ——— o CÉU QUE SE ABRE (16–20): o mesmo azul, mais FUNDO (a mesma família de cor: regra 23), e a luz da paisagem mais baixa — a coluna de luz se lê contra ele (regra 42)
//     sem estourar; a luz dos CARTÕES (luz) fica a mesma: a pele nunca muda de cor (regra 194). No 16 a troca é uma rampa de 1,2 s (regra 15) ———
AMB.ceuAberto180 = { top: '#2a5cb4', hor: '#7aa2dc', hs: '#d8e2f4', hg: '#5a5444', hi: 0.95, kc: '#fff0d4', ki: 0.8, luz: '#fff6ea', fog: '#7aa2dc', nuv: '#ffffff' };

// [v185 r5] a palma só vira PALMA PARA CIMA (concha) quando a mão já está erguida (v ≤ 590); a mão que sobe do lado do corpo ou volta para ele não é "dar de ombros"
const vaiC = (P, k) => { const o = reta(SOLTO_O, P, k); if (!o.concha) return o; const sds = P.concha === true ? [-1, 1] : [P.concha === 'e' ? -1 : 1];
  if (sds.some(sd => bracoPos({ ...SOLTO_O, ...o }, sd).mao[1] > 590)) delete o.concha; return o; };

// [v185 r5] a mão do ancião no peito: v 490 (≥ 2/3 do cinto ao queixo com a cabeça baixa, e a ≥ 3% do contorno da própria cabeça)
const PEITO_M180 = { ...SOLTO_O, ...ikBaixo(-1, 238, 488) };
// [v185 r5] mãos postas da confissão (o ancião): as duas mãos juntas na frente do peito, abaixo da barba (≥ 3% do contorno: R2)
const ORA_J180 = { ...ikRamo(-1, 283, 536, -1), ...ikRamo(1, 317, 536, 1), ora: true };   // as mãos postas de João (cabelo longo: o contorno desce até v 470): abaixo da barba, a ≥ 3%
const ORA_C180 = { ...ikRamo(-1, 280, 530, -1), ...ikRamo(1, 296, 530, 1), ora: true };   // [v185 rev 1] as duas mãos mais JUNTAS (16 em vez de 34) e para o lado de LÁ de João (u 280–296, na mesma altura v 530): com a mão de João no ombro dele (05) as mãos ficavam a 6,8% da largura uma da outra (MÃOS DADAS NA ÁGUA, regra 8)
// [v185 rev 1] as mãos de Jesus SOLTAS, debaixo da água, 21 unidades mais junto do corpo (u 200/400) no 13 e no 15: a palma de João que sobe em "por você" (13) e a mão que volta do ombro (15) passavam a 7,5–8,0% da mão dele (MÃOS DADAS NA ÁGUA)
const SOLTO_J180 = { ...SOLTO_O, ...ikBaixo(-1, 200, 690), ...ikBaixo(1, 400, 690) };
// [v185 r5] a concha de 09: a mão direita para o LADO, à altura do peito (u 480, v 530): o cotovelo fica baixo e colado ao corpo (nenhum \"<\", nenhum cotovelo para fora)
const CONCHA_L180 = { ...SOLTO_O, ...ikBaixo(1, 480, 530), concha: 'd' };
// a palma só é \"para cima\" (concha) acima do quadril: a mão que sobe ou desce junto do corpo não dá de ombros
const conchaAlta180 = (o, sd = 1) => { if (bracoPos({ ...SOLTO_O, ...o }, sd).mao[1] > 590) { const r = { ...o }; delete r.concha; return r; } return o; };
