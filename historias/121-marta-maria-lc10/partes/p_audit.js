// ═════════ [121] AUDIT das regras MAIS NOVAS que a 096 (regra 144: a auditoria vem das histórias mais recentes — 101/104/105/107/110/119) ═════════
let _meio = {};
// a família da expressão no corte (regra 81, de 100/101/104)
const FAMILIA = e => ({ angry: 'raiva', bravo: 'raiva', grita: 'raiva', firme: 'raiva', falaFirme: 'raiva', focus: 'raiva', falaFocus: 'raiva', corajoso: 'raiva', falaCorajoso: 'raiva',
  sad: 'triste', falaTriste: 'triste', medo: 'triste', falaMedo: 'triste', chora: 'triste', falaChora: 'triste', angustia: 'triste', falaAngustia: 'triste', tired: 'triste',
  alegre: 'alegre', falaAlegre: 'alegre', happy: 'alegre', serenoSorri: 'alegre', ternura: 'alegre', ri: 'alegre', choque: 'choque', falaChoque: 'choque', surprised: 'choque',
  perplexo: 'duvida', confuso: 'duvida', falaConfuso: 'duvida', sorrisoFalso: 'trama', disfarca: 'trama' })[e] || 'neutro';
// (regra 109) as ARESTAS VERTICAIS do cenário: [x, z, y0, y1, nome, sx, sz] — sx/sz ≠ 0: quina de caixa (só conta se uma face vizinha olha para a câmera);
//   0/0: aresta sempre à vista (quina de dentro da sala, batente, moldura)
const ARESTAS121 = [], CAIXAS121 = [];   // (as casas também ESCONDEM arestas: a quina de uma casa de trás atrás da casa da frente não está na tela)
{ const caixa = (x, z, w, h, d, nome) => { CAIXAS121.push(new THREE.Box3(V3(x - w / 2 + 0.02, 0, z - d / 2 + 0.02), V3(x + w / 2 - 0.02, h + 0.18, z + d / 2 - 0.02))); for (const sx of [-1, 1]) for (const sz of [-1, 1]) ARESTAS121.push([x + sx * w / 2, z + sz * d / 2, 0, h + 0.2, nome, sx, sz]); };
  // a aldeia (as mesmas casas do bloco ALDEIA de 096)
  caixa(AX - 4.6, -4.8, 3.0, 2.8, 2.6, 'casa'); caixa(AX + 4.8, -5.2, 3.0, 3.0, 2.6, 'casa'); caixa(AX - 1.0, -7.8, 3.2, 3.3, 2.6, 'casa'); caixa(AX + 2.2, -9.0, 3.0, 3.6, 2.6, 'casa');
  caixa(PORTA_M.x, -3.9, 4.0, 3.0, 2.8, 'casa de Marta');
  for (const s of [-1, 1]) ARESTAS121.push([PORTA_M.x + s * 0.575, -2.47, 0, 2.2, 'batente da porta de Marta', 0, 0]);
  // a sala: as quinas do fundo, o batente da porta escura e a moldura da janela
  for (const s of [-1, 1]) ARESTAS121.push([KX + s * 4.05, -2.45, 0, 6.5, 'quina da sala', 0, 0]);
  for (const s of [-1, 1]) ARESTAS121.push([KX + 1.05 + s * 0.52, -2.38, JAN_Y - 0.41, JAN_Y + 0.41, 'moldura da janela', 0, 0]); }   // (a porta do fundo da sala saiu)
function auditoria121(res, vis) {
  const vk = vis.map(([k]) => k);
  // (W12 · de 101/104, regra 197) MÃO no MEIO do caminho (entre o cinto, v 610, e 2/3 até o queixo, v 490) com o COTOVELO PARA FORA (≥ 45 px além da mão e ≥ 40 px além
  //   da linha do ombro) por mais de 0,2 s (6 quadros) = ERRO; mãos postas (ora) e figuras de luz ficam fora
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.ora || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), id = k + sd, A = _meio[id], dentro = b.mao[1] > 490 && b.mao[1] < 610 && sd * (b.cot[0] - b.mao[0]) >= 45 && sd * (b.cot[0] - OMBRO[sd]) >= 40;
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0, err = n > 6 ? `MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} no meio (v ${b.mao[1].toFixed(0)}, abaixo de 2/3 do cinto ao queixo) com o cotovelo para fora por ${n} quadros (regra 197)` : null;
      if (err) res.caixas.push(err); _meio[id] = { t: _t, cena: _cena, n, err }; } }
  // (W13 · de 104/105, regra 199) MÃO a menos de 3% da largura do contorno DESENHADO da própria cabeça (com a barba e o cabelo comprido): coçar a barba / "oi".
  //   Medida entre a PONTA DE CIMA da mão desenhada (punho 19 px; concha 26 px; palma aberta 64 px × palmasK) e a elipse da cabeça do cartão, em pixels da TELA
  //   [121] só quem tem BARBA (Jesus, d1, d3): a regra 199 é a da barba ("coçar a barba"); a mão no peito das irmãs, logo abaixo do véu, é a pose aprovada
  //   (regras 82/183: ≥ 2/3 do cinto ao queixo) e a medida do véu (u ± 196) a acusaria em todo close
  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D || !D.barba) continue;
    const top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
    const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;   // pixels da tela por pixel do cartão
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, rTop = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 26 : 19;
      const rn = Math.hypot((u - 300 - (po.nega || 0)) / ax, (v - rTop - cv) / ay), d = (rn - 1) * Math.min(ax, ay) * esc;
      if (d < 0.03 * W) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do contorno da própria cabeça/barba (< 3%: regra 199)`); break; } } }
  // (R1 · de 107/110, regras 109/120) ARESTA vertical do cenário sobre a cabeça: a aresta à vista, ATRÁS do cartão, cruzando na tela a altura do topo da cabeça a menos de 2% da
  //   largura do contorno DESENHADO da cabeça (cabecaTela: com véu, cabelo e barba) = fio de marionete / chapéu
  for (const [ex, ez, y0, y1, nome, sx, sz] of ARESTAS121) { if (sx || sz) { const fx = sx * (cam.position.x - ex) > 0, fz = sz * (cam.position.z - ez) > 0; if (!fx && !fz) continue; }
    const qa = proj(ex, y0, ez), qb = proj(ex, y1, ez); if (qa[2] >= 1 || qb[2] >= 1) continue;
    for (const [k] of vis) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), E = cabecaTela(k); if (qt[2] >= 1 || !E) continue;
      if (cam.position.distanceTo(V3(ex, T.y, ez)) < cam.position.distanceTo(T)) continue;   // (só a aresta ATRÁS da cabeça)
      const ya = Math.min(qa[1], qb[1]), yb = Math.max(qa[1], qb[1]); if (qt[1] <= ya || qt[1] >= yb) continue;
      { const yE = y0 + (y1 - y0) * (qt[1] - qa[1]) / (qb[1] - qa[1]), Pe = V3(ex, yE, ez), dE = cam.position.distanceTo(Pe), ray = new THREE.Ray(cam.position.clone(), Pe.clone().sub(cam.position).normalize()), hit = V3();
        if (CAIXAS121.some(b => ray.intersectBox(b, hit) && cam.position.distanceTo(hit) < dE - 0.05)) continue; }   // (a aresta escondida atrás de outra casa não está na tela)
      const xe = qa[0] + (qb[0] - qa[0]) * (qt[1] - qa[1]) / (qb[1] - qa[1]); if (Math.abs(xe) > 1 || Math.abs(E.q[0]) > 1) continue;   /* só o que está NA TELA */
      const gap = Math.abs((xe + 1) / 2 * W - E.px[0]) - E.ax;
      if (gap < 0.02 * W) { res.caixas.push(`ARESTA (${nome}) sobre a cabeça de ${k}: a ${(gap / W * 100).toFixed(1)}% do contorno (< 2%: regra 109)`); break; } } }
}
