// ═════════ [174] LUGARES e ADEREÇOS próprios. Só peças JÁ aprovadas do motor: o MONTE de 165 (o topo plano de capim, onde fica o TRONO), a PLANÍCIE de 159 (as LEMBRANÇAS
//   do que cada um fez: o pão, o copo d'água, o viajante — sem as tendas da Babilônia), o TRONO de ouro de 100/101/122/139 (as mesmas caixas, as mesmas cores), a OVELHA
//   de 043/070/115/161 (lã em nuvem, cara escura, orelhas de lado). ÚNICO acréscimo de desenho (regra 191, olhado de perto): o BODE, montado com as MESMAS peças 3D da
//   ovelha (esferas, cilindros e o contorno do motor): corpo LISO (sem a lã em nuvem), CHIFRES curvos para trás, BARBICHA, orelhas caídas e o rabinho em pé — a silhueta
//   de perfil diz "bode" sem cor nenhuma. A pelagem do bode é CLARA (creme), a da ovelha branca: nenhum lado marcado por cor escura (regra CB) ═════════
// ——— o TRONO no fundo do topo do monte (no FUNDO do topo, bem atrás das nações: visto do alto, o Rei fica ACIMA das cabeças delas na tela, nunca atrás de uma): as MESMAS peças do trono
//   de 100/101/122/139 (o pedestal de pedra clara, o assento de OURO com a almofada ROXA, os braços de ouro, caixas com o contorno do motor), virado para a frente (+z),
//   nas medidas de quem SENTA nele: o assento RASO (0,25 m) e BAIXO (a almofada a 0,41 m: a altura do colo do cartão sentado), os braços a 0,60 m. O ENCOSTO é ALTO e
//   ESTREITO como o espaldar de um trono: um pano ROXO (a cor da almofada, escuro: nunca uma placa clara ou dourada atrás da cabeça, nada de auréola — regras 13/28/116)
//   entre dois PILARES de ouro, com a travessa de ouro bem ACIMA da cabeça (as arestas longe dela: regras 109/139) ———
const THR = [MTX, -8.3];
const TRONO174 = new THREE.Group(); scene.add(TRONO174); TRONO174.position.set(THR[0], 0, THR[1]); TRONO174.visible = false;
const THR_PED = 0.11, THR_ASS = 0.41, THR_BRACO = 0.60, THR_ENC = 2.4, THR_PROF = 0.25, THR_LARG = 2.6;   // o topo do pedestal, da almofada, dos braços e do espaldar; a profundidade e a largura
const THR_PARTES = {};
{ const ouro = toon('#e0b040'), roxo = toon('#5a2e86');
  THR_PARTES.base = add(TRONO174, new THREE.Mesh(box(1.3, THR_PED, 0.8), toon('#c8a878')), 0, THR_PED / 2, 0.12, 0.02);   // o PEDESTAL baixo (os pés do Rei pousam nele, na frente do assento)
  THR_PARTES.corpo = add(TRONO174, new THREE.Mesh(box(0.95, THR_ASS - 0.05 - THR_PED, THR_PROF), ouro), 0, (THR_PED + THR_ASS - 0.05) / 2, 0, 0.02);
  THR_PARTES.assento = add(TRONO174, new THREE.Mesh(box(0.86, 0.05, THR_PROF - 0.02), toon('#6a3a9a')), 0, THR_ASS - 0.025, 0.0, 0.012);   // a ALMOFADA roxa
  THR_PARTES.bracos = [-1, 1].map(s => add(TRONO174, new THREE.Mesh(box(0.11, THR_BRACO - THR_PED, THR_PROF), ouro), s * 0.48, (THR_PED + THR_BRACO) / 2, 0, 0.012));
  const zE = -THR_PROF / 2 - 0.05;
  THR_PARTES.encosto = add(TRONO174, new THREE.Mesh(box(THR_LARG - 0.2, THR_ENC - THR_PED - 0.1, 0.06), roxo), 0, (THR_PED + THR_ENC - 0.1) / 2, zE, 0.02);   // o pano roxo do espaldar
  THR_PARTES.pilares = [-1, 1].map(s => add(TRONO174, new THREE.Mesh(box(0.1, THR_ENC - THR_PED, 0.1), ouro), s * (THR_LARG / 2 - 0.05), (THR_PED + THR_ENC) / 2, zE, 0.012));
  THR_PARTES.travessa = add(TRONO174, new THREE.Mesh(box(THR_LARG, 0.1, 0.1), ouro), 0, THR_ENC - 0.05, zE, 0.012); }
const REI_P = [THR[0], THR[1] + THR_PROF / 2 + 0.02];   // o cartão do Rei: rente à frente do assento, os pés no pedestal
// ——— a OVELHA aprovada (a mesma função de 161: copiada, sem mudança de desenho) ———
const SOMBRA174 = new THREE.MeshBasicMaterial({ color: '#1a1420', transparent: true, opacity: 0.22, depthWrite: false });
function ovelha174(la = '#fbf8f0', cara = '#3a3036') {
  const G = new THREE.Group(); scene.add(G); G.visible = false;
  const L = toon(la), C = toon(cara);
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), SOMBRA174); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.6, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  const tufos = [[0, .56, 0, .3], [-.24, .58, .1, .24], [.22, .6, -.08, .24], [-.08, .76, 0, .25], [.14, .74, .1, .22], [-.3, .54, -.1, .22], [.28, .55, .12, .2], [0, .52, -.16, .22], [-.04, .5, .16, .22]];
  tufos.forEach(([dx, dy, dz, r]) => add(corpo, new THREE.Mesh(nuvem(r), L), dx, dy, dz, 0.018));
  const pernas = [];
  for (const [dx, dz] of [[-.22, .12], [-.22, -.12], [.22, .12], [.22, -.12]]) { const p = new THREE.Group(); p.position.set(dx, 0.38, dz); G.add(p);
    add(p, new THREE.Mesh(cil(.045, .04, .34, 7), C), 0, -0.17, 0, 0.012); add(p, new THREE.Mesh(cil(.05, .055, .06, 8), toon('#1e1820')), 0, -0.34, 0, 0.008); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.36, 0.74, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.15, 14, 10), C), 0.08, 0, 0, 0.014).scale.set(1.25, 1.05, .95);
  add(Hd, new THREE.Mesh(nuvem(.11), L), -0.02, 0.14, 0, 0.012);
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), C), 0.0, 0.04, s * 0.19, 0.012); o.scale.set(0.05, 0.035, 0.11); o.rotation.x = s * 0.35;
    add(Hd, new THREE.Mesh(esfera(.048, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.16, 0.04, s * 0.085, 0.008);
    add(Hd, new THREE.Mesh(esfera(.028, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.195, 0.04, s * 0.1, 0);
    add(Hd, new THREE.Mesh(esfera(.009, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.215, 0.055, s * 0.105, 0);
  }
  add(Hd, new THREE.Mesh(esfera(.03, 8, 6), toon('#c8a8a8')), 0.255, -0.06, 0, 0).scale.set(0.6, 0.5, 1.4);
  const rabo = add(G, new THREE.Mesh(nuvem(.08), L), -0.4, 0.62, 0, 0.01);
  return { G, H: Hd, pernas, corpo, rabo, sombra, tipo: 'ovelha', cores: [la, cara] };
}
// ——— o BODE: as MESMAS peças (esfera, cilindro, contorno 0,018/0,012), no tamanho da ovelha: o corpo é UMA esfera alongada LISA (sem tufos), as pernas mais finas e
//   compridas, a cabeça mais estreita com a BARBICHA (cone para baixo), os dois CHIFRES (cones curvados para trás), as orelhas CAÍDAS e o rabinho EM PÉ ———
function bode174(pelo = '#f8f0dc', cara = '#e6d4b4', chifre = '#b89a6a') {   // [rev 1] CB (só o corpo): o pelo a ≥ 241 de luminância (antes #efe2c8 = 227, 21 abaixo da lã da ovelha: a pelagem do bode MARCADA pela cor escura); o bode se lê pelos chifres e pela barbicha
  const G = new THREE.Group(); scene.add(G); G.visible = false;
  const Pm = toon(pelo), Cm = toon(cara), Hm = toon(chifre);
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), SOMBRA174); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.55, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  add(corpo, new THREE.Mesh(esfera(.3, 16, 12), Pm), 0, 0.6, 0, 0.018).scale.set(1.45, 0.78, 0.72);
  add(corpo, new THREE.Mesh(esfera(.12, 12, 8), Pm), 0.3, 0.72, 0, 0.012).scale.set(1.1, 1.3, 0.9);   // o pescoço
  const pernas = [];
  for (const [dx, dz] of [[-.25, .1], [-.25, -.1], [.25, .1], [.25, -.1]]) { const p = new THREE.Group(); p.position.set(dx, 0.44, dz); G.add(p);
    add(p, new THREE.Mesh(cil(.036, .03, .4, 7), Pm), 0, -0.2, 0, 0.012); add(p, new THREE.Mesh(cil(.04, .045, .05, 8), toon('#6a5a48')), 0, -0.405, 0, 0.008); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.4, 0.86, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.12, 14, 10), Cm), 0.08, 0, 0, 0.014).scale.set(1.45, 0.95, 0.8);
  add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.13, 8), Cm), 0.17, -0.15, 0, 0.01).rotation.z = Math.PI;   // a BARBICHA (a ponta para baixo)
  for (const s of [-1, 1]) {
    const ch = new THREE.Group(); ch.position.set(-0.02, 0.09, s * 0.05); ch.rotation.set(s * 0.15, 0, 0.75); Hd.add(ch);   // o CHIFRE: dois cones em arco para trás
    add(ch, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 8), Hm), 0, 0.06, 0, 0.01);
    const c2 = add(ch, new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.1, 8), Hm), -0.03, 0.15, 0, 0.008); c2.rotation.z = 0.6;
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), Cm), -0.02, -0.02, s * 0.13, 0.012); o.scale.set(0.045, 0.1, 0.03); o.rotation.x = s * 0.5;   // a orelha CAÍDA
    add(Hd, new THREE.Mesh(esfera(.04, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.13, 0.04, s * 0.07, 0.008);
    add(Hd, new THREE.Mesh(esfera(.024, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.16, 0.04, s * 0.08, 0);
    add(Hd, new THREE.Mesh(esfera(.008, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.177, 0.052, s * 0.085, 0);
  }
  add(Hd, new THREE.Mesh(esfera(.025, 8, 6), toon('#c8a8a8')), 0.25, -0.04, 0, 0).scale.set(0.6, 0.5, 1.3);
  const rabo = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 8), Pm), -0.44, 0.72, 0, 0.01); rabo.rotation.z = 0.5;   // o rabinho EM PÉ
  return { G, H: Hd, pernas, corpo, rabo, sombra, tipo: 'bode', cores: [pelo, cara] };
}
// o bicho no chão (função PURA de t, regra 198): x, z, ry (0 = de perfil olhando +x), y (o chão), s (escala), walk (fase do passo; undefined = parado)
function bicho174(a, x, z, ry, t, { s = 0.85, y = 0, walk, cab = 0 } = {}) {
  a.G.visible = true; a.G.position.set(x, y, z); a.G.rotation.set(0, ry, 0); a.G.scale.setScalar(s); a.sombra.visible = true;
  a.pernas.forEach((p, i) => { p.rotation.z = walk === undefined ? 0 : 0.45 * Math.sin(walk + (i % 2 ? 0 : Math.PI) + (i < 2 ? 0 : Math.PI)); });
  const h0 = a.tipo === 'bode' ? 0.86 : 0.74; a.H.position.y = h0 - 0.16 * cab; a.H.rotation.set(0, 0, -0.8 * cab + Math.sin(t * 1.3 + x) * 0.04);
  a.G.updateMatrixWorld(true); }
// o REBANHO: 5 ovelhas e 5 bodes, MISTURADOS em três fileiras (em cada fileira os bodes à ESQUERDA das ovelhas: ninguém atravessa ninguém quando o rebanho se separa)
const OVELHAS174 = Array.from({ length: 5 }, () => ovelha174());
const BODES174 = Array.from({ length: 5 }, () => bode174());
const BICHOS174 = [...OVELHAS174, ...BODES174];
// [174 · regras 109/126] a MURALHA da cidade de 159 (cidade(JX, JZ): o muro, as ameias, as torres e a porta) NUNCA aparece em 174: a planície das lembranças é só capim
//   e os morros ao fundo (a aresta do muro cortava as cabeças no 10/11/12/16/20/21). Escondida em TODO quadro (p_reset174); atrás dela só os morros (z −150)
const CIDADE174 = scene.children.filter(o => o.isMesh && Math.abs(o.position.x - JX) < 26 && Math.abs(o.position.z - JZ) < 3 && o.position.y > 0.5);
