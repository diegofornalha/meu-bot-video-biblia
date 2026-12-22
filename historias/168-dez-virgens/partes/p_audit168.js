// ═════════ [168] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um no LIMITE EXATO que não pode acusar: partes/testes.sh) ═════════
const OB_BORDA168 = 0.9, TP_ANG168 = 15, TP_ALT168 = 0.15, TP_POS168 = 0.10, LP_MAO = 0.025, PT_MAO = 0.03, QN_LUM = 90, QN_N = 5, CT_ALT = 0.03, SO_QUEIXO = 0.3, PD_MAX = 0.06, AP_MIN_PRUD = 0.7;
let _tp168 = null, _portaAnt168 = null;
// [168 r2 · V1d] a tabela de DESTAQUE do vídeo inteiro (montada UMA vez, antes do 1º quadro auditado: window.AUDIT no fim do main.js): em cada plano (CORTES), em 3 quadros
//   (o 1º, o do meio e o último), a altura na tela de cada moça visível; destaque = a moça de MAIOR altura no plano + as moças do _foco
let _dest168 = null;
function destaque168() { const C = [...CORTES, DUR], out = [];
  for (let i = 0; i < C.length - 1; i++) { const a = C[i], b = C[i + 1], fa = Math.ceil(a * 30 - 1e-6), fb = Math.ceil(b * 30 - 1e-6) - 1, ts = [...new Set([fa, Math.round((fa + fb) / 2), fb])].map(f => f / 30);
    const alt = {}, foco = new Set(); let cena = null;
    for (const t of ts) { render(t); cena = _cena;
      for (const k of MOCAS) { if (!cards[k] || !cards[k].m.visible) continue; const P = cards[k].m.position, T = topoCartao(k), qp = proj(P.x, P.y, P.z), qt = proj(T.x, T.y, T.z); if (qp[2] >= 1 || Math.abs(qp[0]) > 1) continue;
        alt[k] = Math.max(alt[k] || 0, (qt[1] - qp[1]) / 2); if (_foco.includes(k)) foco.add(k); } }
    const top = Object.entries(alt).sort((x, y) => y[1] - x[1])[0], ks = new Set(foco); if (top) ks.add(top[0]);
    out.push({ cena, a, b, ks: [...ks], alt }); }
  return out; }
const lumPele168 = k => { const c = new THREE.Color(ELENCO[k].pele); c.convertLinearToSRGB(); return 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); };
const tpFoto168 = () => { const d = cam.getWorldDirection(V3(0, 0, 0)), ks = {};
  for (const k of _foco) { if (!cards[k] || !cards[k].m.visible) continue; const P = cards[k].m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z);
    ks[k] = { alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1] }; }
  return { t: _t, cena: _cena, cy: Math.atan2(d.x, d.z) * 180 / Math.PI, ks }; };
// a caixa de tela (px, y do alto) de um objeto 3D
function caixaPx168(o) { o.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(o), ps = []; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const q = proj(x, y, z); ps.push([(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]); }
  return { x0: Math.min(...ps.map(p => p[0])), x1: Math.max(...ps.map(p => p[0])), y0: Math.min(...ps.map(p => p[1])), y1: Math.max(...ps.map(p => p[1])) }; }
const dCaixa168 = (c, p) => Math.hypot(Math.max(c.x0 - p[0], 0, p[0] - c.x1), Math.max(c.y0 - p[1], 0, p[1] - c.y1)) / W;
const SPx168 = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
function auditoria168(res, vis) {
  const vk = vis.map(([k]) => k);
  // (V1 · conteúdo) as imprudentes NUNCA são as de pele mais escura: com moças das duas metades no quadro, a menor luminância de pele entre as imprudentes visíveis
  //   é ≥ a menor entre as prudentes visíveis, e a MÉDIA das cinco imprudentes do elenco é ≥ a das cinco prudentes (empate passa)
  { const vi = vk.filter(k => IMPR.includes(k)), vp = vk.filter(k => PRUD.includes(k)), med = ks => ks.reduce((a, k) => a + lumPele168(k), 0) / ks.length;
    if (vi.length && vp.length && Math.min(...vi.map(lumPele168)) < Math.min(...vp.map(lumPele168))) res.caixas.push(`PELE: a moça mais escura do quadro é imprudente (${Math.min(...vi.map(lumPele168)).toFixed(2)} < ${Math.min(...vp.map(lumPele168)).toFixed(2)}): a diferença é só o óleo (V1)`);
    if (med(IMPR) < med(PRUD)) res.caixas.push(`PELE: as imprudentes são, em média, mais escuras (${med(IMPR).toFixed(2)} < ${med(PRUD).toFixed(2)}: V1)`); }
  // (V1d · conteúdo, r2) DESTAQUE por metade no VÍDEO INTEIRO (a V1 de cima só vê as duas metades no MESMO quadro): com a tabela _dest168, a menor luminância de pele entre as
  //   imprudentes em destaque é ≥ a menor entre as prudentes em destaque, e a MÉDIA (uma entrada por moça e por plano) das imprudentes em destaque é ≥ a das prudentes
  //   (empate passa). Acusa em todo quadro dos planos que têm imprudente em destaque
  if (_dest168) { const pl = _dest168.find(p => _t >= p.a - 1e-6 && _t < p.b - 1e-6);
    if (pl && pl.ks.some(k => IMPR.includes(k))) { const ent = _dest168.flatMap(p => p.ks), I = ent.filter(k => IMPR.includes(k)), Pp = ent.filter(k => PRUD.includes(k)), med = ks => ks.reduce((a, k) => a + lumPele168(k), 0) / ks.length, mn = ks => Math.min(...ks.map(lumPele168));
      if (I.length && Pp.length) { if (mn(I) < mn(Pp)) res.caixas.push(`PELE DESTAQUE: a imprudente em destaque mais escura (${mn(I).toFixed(3)}: ${[...new Set(I.filter(k => lumPele168(k) === mn(I)))].join(',')}) é mais escura que a prudente em destaque mais escura (${mn(Pp).toFixed(3)}) no vídeo (V1d)`);
        if (med(I) < med(Pp)) res.caixas.push(`PELE DESTAQUE: a média das imprudentes em destaque (${med(I).toFixed(3)}, ${I.length} moça-plano) < a das prudentes (${med(Pp).toFixed(3)}, ${Pp.length}) no vídeo (V1d)`); } } }
  // (PA · regras 6/52, r2) quem está no _foco tem o ROSTO à vista: rosto atrás da parede da casa da festa (fora do vão da porta) = ERRO. (A amostra de COR do rosto pula o rosto
  //   atrás da parede, como já pulava o que está atrás de outro cartão: parede não é tingimento; por isso quem está no _foco nunca pode estar atrás dela)
  for (const k of _foco) if (cards[k] && cards[k].m.visible && atrasDaParede168(rostoCartao(k))) res.caixas.push(`ROSTO de ${k} (no _foco) atrás da PAREDE da casa (PA)`);
  // (LP · regras 16/46/93) cada LÂMPADA acesa ou apagada está NA MÃO: a mão (ou as duas, quando segura no meio) a ≤ 2,5% da largura da caixa projetada dela;
  //   a chama é a GOTA contornada (a geometria CHAMA_G com o contorno), nunca o cone liso; a lâmpada é de uma moça ou de um amigo do noivo (nunca do noivo)
  for (const L of _lampas168) { if (!visivel(L.G) || !_pose[L.k] || !_pose[L.k].arms) continue; const c = caixaPx168(L.G);
    for (const sd of L.sd === 0 ? [-1, 1] : [L.sd]) { const m = SPx168(poseCartao(L.k, ...bracoPos(_pose[L.k].arms, sd).mao)), d = dCaixa168(c, m);
      if (d > LP_MAO) { res.caixas.push(`LÂMPADA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${L.k} a ${(d * 100).toFixed(2)}% dela (> 2,5%: lâmpada solta, LP)`); break; } }
    const F = L.G.userData.F; if (F.visible && (F.geometry !== CHAMA_G || !F.children.some(o => o.material === inkMat))) res.caixas.push(`LÂMPADA de ${L.k} com a chama SEM a gota contornada (cone liso lê como chapéu: regra 46, LP)`);
    if (L.k === 'noivo') res.caixas.push('LÂMPADA na mão do noivo (ele é o que chega, não o que espera: LP)'); }
  // (AP · a parábola) a chama que se APAGA é só das imprudentes: lâmpada de prudente sempre com a chama ≥ 0,7; lâmpada de imprudente com a chama < 0,5 só entre
  //   "insensatas" (28,93) e a volta (47,65)
  for (const L of _lampas168) { if (!visivel(L.G)) continue;
    if (PRUD.includes(L.k) && L.s < AP_MIN_PRUD) res.caixas.push(`APAGA: a lâmpada da PRUDENTE ${L.k} com a chama ${L.s.toFixed(3)} < 0,7 (AP)`);
    if (IMPR.includes(L.k) && L.s < 0.5 && (_t < 28.93 || _t >= 47.65)) res.caixas.push(`APAGA: a lâmpada de ${L.k} fraca/apagada fora do trecho "pânico → volta" (${L.s.toFixed(2)}: AP)`); }
  // (OL · a parábola) o POTINHO é só das prudentes e está NA MÃO esquerda delas (≤ 2,5%); toda prudente visível com a lâmpada tem o potinho à vista (o óleo não some)
  for (const P of _potes168) { if (!visivel(P.G)) continue; if (!PRUD.includes(P.k)) res.caixas.push(`POTINHO na mão de ${P.k} (o óleo de reserva é só das prudentes: OL)`);
    const d = dCaixa168(caixaPx168(P.G), SPx168(poseCartao(P.k, ...bracoPos(_pose[P.k].arms, P.sd).mao))); if (d > LP_MAO) res.caixas.push(`POTINHO: a mão de ${P.k} a ${(d * 100).toFixed(2)}% dele (> 2,5%: OL)`); }
  for (const L of _lampas168) if (PRUD.includes(L.k) && visivel(L.G) && !_potes168.some(P => P.k === L.k && visivel(P.G))) { res.caixas.push(`POTINHO SOME: a prudente ${L.k} com a lâmpada e sem o potinho (OL)`); break; }
  // (PT · regras 16/24/164) a PORTA da festa: (a) ela só GIRA com uma mão na folha (a mão a ≤ 3% da largura do ponto de contato na folha, _porta168.folha, na tela) e (b) ninguém fica no raio da folha
  //   (do lado de dentro, a < largura + 10 cm da dobradiça, dentro do arco que ela varre); entre dois quadros seguidos do MESMO plano, a folha que gira sem _porta168.movendo = ERRO
  { const th = PORTA_F.rotation.y, f = Math.round(_t * 30);
    //   (a AUDIT renderiza cada quadro 2 vezes: guarda o quadro ANTERIOR distinto, para a 2ª conta, a que vale, também comparar com ele)
    if (!_portaAnt168 || _portaAnt168.f !== f) _portaAnt168 = { f, cena: _cena, th, ant: _portaAnt168 && _portaAnt168.f === f - 1 ? { f: _portaAnt168.f, cena: _portaAnt168.cena, th: _portaAnt168.th } : null };
    const A = _portaAnt168.ant;
    if (A && A.cena === _cena && Math.abs(A.th - th) > 1e-4 && !(_porta168 && _porta168.movendo)) res.caixas.push(`PORTA gira sem mão (${A.th.toFixed(3)} → ${th.toFixed(3)}: PT)`);
    if (_porta168 && _porta168.movendo) { const d = dTela(_porta168.mao, _porta168.folha); if (d > PT_MAO) res.caixas.push(`PORTA se move com a mão de ${_porta168.k} a ${(d * 100).toFixed(2)}% do ponto da folha (> 3%: PT)`); }
    //   [168 r2] com a folha PARADA (aberta), o raio proibido é onde a folha ESTÁ (o ângulo dela ± 0,2 rad); com a folha GIRANDO, o arco todo que ela varre (0 → th)
    const R = DW8 * 0.96 + 0.1, mov = !!(_porta168 && _porta168.movendo), thMax = _porta168 ? Math.max(_porta168.th, th) : th;
    if (thMax > 0.01) for (const k of vk) { const P = cards[k].m.position, dx = P.x - HINGE_F.x, dz = HINGE_F.z - P.z, d = Math.hypot(dx, dz), a = Math.atan2(dz, dx);
      if (d < R && dz > 0 && (mov ? a <= thMax + 0.02 : Math.abs(a - th) <= 0.2)) { res.caixas.push(`${k} no raio da FOLHA da porta (d ${d.toFixed(2)} < ${R.toFixed(2)}, ângulo ${a.toFixed(2)} ≤ ${thMax.toFixed(2)}: regra 24, PT)`); break; } } }
  // (QN · de 151) a NOITE se lê: num plano de rua à noite, o alto do céu com luminância sRGB ≤ 90 e ≥ 5 estrelas VISTAS (no quadro e sem nada na frente)
  if (_noite168) { const c = skyMat.uniforms.top.value.clone().convertLinearToSRGB(), l = 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b);
    if (l > QN_LUM) res.caixas.push(`NOITE: o alto do céu com luminância ${l.toFixed(4)} > 90 (não lê como noite: QN)`);
    const n = ESTR113.filter(m => m.visible && vistoAte(m.position)).length; if (n < QN_N) res.caixas.push(`NOITE: só ${n} estrelas à vista (< 5: QN)`); }
  // (CT · regras 134/179) a CONTAGEM ("dez", "cinco") NA palavra: cada uma visível, inteira no quadro, com ≥ 3% da altura e a cabeça desenhada SEM sobrepor a de outra
  if (_conta168 && _t >= _conta168.a && _t <= _conta168.b) { const cs = [];
    for (const k of _conta168.ks) { if (!cards[k] || !visivel(cards[k].m)) { res.caixas.push(`CONTAGEM: ${k} fora do quadro na palavra (CT)`); continue; }
      const T = SPx168(topoCartao(k)), Pp = SPx168(cards[k].m.position), h = (Pp[1] - T[1]) / H, l = SPx168(poseCartao(k, 150, 280)), r = SPx168(poseCartao(k, 450, 280));
      if (h < CT_ALT) res.caixas.push(`CONTAGEM: ${k} com ${(h * 100).toFixed(2)}% da altura (< 3%: CT)`);
      if (T[1] < 0 || Pp[1] > H || l[0] < 0 || r[0] > W) res.caixas.push(`CONTAGEM: ${k} cortada pela borda na palavra (CT)`);
      cs.push([k, Math.min(l[0], r[0]), Math.max(l[0], r[0]), T[1], SPx168(poseCartao(k, 300, 430))[1]]); }
    for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) { const a = cs[i], b = cs[j]; if (a[1] < b[2] && b[1] < a[2] && a[3] < b[4] && b[3] < a[4]) { res.caixas.push(`CONTAGEM: as cabeças de ${a[0]} e ${b[0]} se sobrepõem na palavra (CT)`); i = cs.length; break; } } }
  // (SO · conteúdo) SONO, nunca embriaguez: ninguém com 'tonto' ou 'tired' (lê como bêbado); quem DORME ('sleep') tem a cabeça BAIXA (queixo ≥ 0,3) e o corpo reto (|lean| ≤ 3°)
  for (const k of vk) { const po = _pose[k] || {};
    if (po.e === 'tonto' || po.e === 'tired') { res.caixas.push(`SONO: ${k} com cara '${po.e}' (lê como embriaguez: SO)`); break; }
    if (po.e === 'sleep' && ((po.queixo || 0) < SO_QUEIXO || Math.abs(po.lean || 0) > 3)) { res.caixas.push(`SONO: ${k} dormindo com o queixo ${(po.queixo || 0).toFixed(4)} < 0,3 ou o corpo torto (${(po.lean || 0).toFixed(1)}°: SO)`); break; } }
  // (NB · conteúdo) o NOIVO é um homem comum: nenhum brilho (contraluz/glow) atrás ou em volta da cabeça dele, nenhuma coluna de luz acesa
  if (vk.includes('noivo')) { const T = topoCartao('noivo'); if (['p', 'q', 'b'].some(tp => POOLS[tp].some(m => m.visible && m.material.opacity > 0.05 && m.position.distanceTo(T) < 0.55))) res.caixas.push('NOIVO com brilho em volta da cabeça (auréola: ele é um homem comum, NB)');
    if (CILS.some(C => C.G.visible && C.o > 0.05)) res.caixas.push('NOIVO com coluna de luz (NB)'); }
  // (PD · regras 58/131) "DÁ UM POUCO DO TEU ÓLEO": a lâmpada estendida por quem pede chega em QUEM ela pede: de todos os outros cartões, o mais perto da lâmpada (na tela) é
  //   _pede168.para e a lâmpada fica a ≤ 6% da largura do corpo dela
  if (_pede168 && _t >= _pede168.a && _t <= _pede168.b) { const L = _lampas168.find(x => x.k === _pede168.quem); if (L) { const c = caixaPx168(L.G), m = [(c.x0 + c.x1) / 2, (c.y0 + c.y1) / 2]; let best = { k: null, d: 1e9 };
    for (const k of vk) { if (k === _pede168.quem) continue; const ps = [[170, 430], [430, 430], [170, 980], [430, 980]].map(([u, v]) => SPx168(poseCartao(k, u, v)));
      const cc = { x0: Math.min(...ps.map(p => p[0])), x1: Math.max(...ps.map(p => p[0])), y0: Math.min(...ps.map(p => p[1])), y1: Math.max(...ps.map(p => p[1])) }, d = dCaixa168(cc, m); if (d < best.d) best = { k, d }; }
    if (best.k !== _pede168.para) res.caixas.push(`PEDIDO: a lâmpada de ${_pede168.quem} chega em ${best.k}, não em ${_pede168.para} (PD)`);
    else if (best.d > PD_MAX) res.caixas.push(`PEDIDO: a lâmpada de ${_pede168.quem} a ${(best.d * 100).toFixed(2)}% de ${_pede168.para} (> 6%: PD)`); } }
  // (OB · de 159) o objeto do verbo (_obj) a ≥ 5% das bordas
  if (_obj && typeof _obj[1] !== 'function') { const c = caixaTela(_obj[1]); if (c && !c.atras && (c.x0 < -OB_BORDA168 || c.x1 > OB_BORDA168 || c.y0 < -OB_BORDA168 || c.y1 > OB_BORDA168)) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} a menos de 5% da borda (x ${c.x0.toFixed(4)}…${c.x1.toFixed(4)}, y ${c.y0.toFixed(3)}…${c.y1.toFixed(3)}: regras 8/65, OB)`); }
  // (TP · de 159) TELEPORTE no corte: o mesmo nomeado, com o mesmo ângulo de câmera (< 15°) e o mesmo tamanho (< 15%), mudando > 10% de lugar = ERRO
  { const A = _tp168; if (A && Math.abs(_t - A.t) <= 0.001 && A.cena === _cena) { if (A.err) res.caixas.push(...A.err); }
    else { const B = tpFoto168(), err = [];
      if (A && A.cena !== _cena && _t - A.t > 0 && _t - A.t < 0.05) { const dAng = Math.abs(((B.cy - A.cy + 540) % 360) - 180);
        for (const k of Object.keys(B.ks)) { const a = A.ks[k], b = B.ks[k]; if (!a) continue; const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, a.alt, b.alt), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
          if (dAng < TP_ANG168 && dAlt < TP_ALT168 && dPos > TP_POS168) err.push(`TELEPORTE de ${k} no corte ${A.cena} → ${B.cena} (Δ ângulo ${dAng.toFixed(1)}° < 15°, Δ tamanho ${(dAlt * 100).toFixed(1)}% < 15%, muda ${(dPos * 100).toFixed(2)}% > 10% de lugar: TP)`); } }
      B.err = err; res.caixas.push(...err); _tp168 = B; } }
}
