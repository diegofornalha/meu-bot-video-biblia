// ═════════ [175] AUDIT própria (Q1–Q8): cada regra com um caso que PRECISA falhar e a CONTRAPROVA no limite exato (regra 140; partes/testes.sh) ═════════
const Q9_LIM = 40, Q9_U = 215, Q9_V = 480, Q9_CHEIA = 0.95;
const Q3_PAL = [[20.64, 'maria', 'graça'], [43.36, 'maria', 'vem sobre ti'], [57.60, 'maria', 'cumpra-se']], Q3_ON = 0.05, Q4_U = 130, Q4_V = 430, Q7_T = 32.56, Q7_LIM = 0.025;
function auditoria175(res, vis) {
  // (Q1 · regras 20/79/186, de 092/145) o ANJO com as DUAS asas de pena à vista e, quando está no _foco, TODAS as pontas das asas dentro do quadro
  for (const k of ANJOS) { if (!cards[k].m.visible) continue; if (ASAS[k].some(a => !visivel(a.m))) { res.caixas.push(`ANJO ${k} sem as asas (lê fantasma: regra 79) [175 Q1]`); continue; }
    if (_foco.includes(k)) { const qs = pontasAsas(k).map(P => proj(P.x, P.y, P.z)), fq = qs.filter(q => q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1);
      if (fq.length) res.caixas.push(`ANJO ${k}: ${fq.length} ponta(s) de asa fora do quadro (${fq.map(q => `x ${q[0].toFixed(3)} y ${q[1].toFixed(3)}`).join('; ')}) [175 Q1]`); } }
  // (Q2 · regras 20/79) o ANJO é silhueta de LUZ, sem rosto e SEM as orelhas do cartão
  for (const [k] of vis) { const po = _pose[k] || {}; if (po.luz && !po.semOrelhas) res.caixas.push(`ANJO ${k} com as orelhas do cartão (regra 79) [175 Q2]`); }
  // (Q3 · regras 32/61/158) o VERBO DA LUZ acontece NA palavra: de 0,30 s a 0,60 s depois de "graça" (20,64), "vem sobre ti" (43,36) e "cumpra-se" (57,60) a luz de Deus
  //   (coluna ou contraluz) está ACESA em quem recebe (opacidade > 0,05, o mesmo corte de "apagada" da AUDIT herdada) — a luz que chega depois da palavra não ilustra a frase
  for (const [w, k, pal] of Q3_PAL) if (_t >= w + 0.30 && _t < w + 0.60 && !(_luz175 && _luz175.k === k && _luz175.o > Q3_ON))
    res.caixas.push(`LUZ DE DEUS apagada em ${k} ${(_t - w).toFixed(2)} s depois de "${pal}" (opacidade ${_luz175 && _luz175.k === k ? _luz175.o.toFixed(3) : 0} ≤ ${Q3_ON}) [175 Q3]`);
  // (Q4 · "anjo sem auréola", regras 13/116) nenhum BRILHO (pools q, p, b) com o meio na CABEÇA do anjo (no cartão dele: |u − 300| ≤ 130 e 60 ≤ v ≤ 430)
  for (const k of ANJOS) { if (!cards[k].m.visible) continue; let ach = null;
    for (const tp of ['q', 'p', 'b']) for (const m of POOLS[tp] || []) { if (ach || !m.visible || m.material.opacity < 0.05) continue; const [u, v] = uvVis(k, m.position); if (Math.abs(u - 300) <= Q4_U && v >= 60 && v <= Q4_V) ach = [u, v]; }
    if (ach) res.caixas.push(`BRILHO na cabeça do anjo ${k} (u ${ach[0].toFixed(1)}, v ${ach[1].toFixed(1)}: lê auréola) [175 Q4]`); }
  // (Q5 · regras 21/47) MARIA e ISABEL sem nada de sensual: nenhuma expressão proibida (bico, olhar de canto, sobrancelha assimétrica: CARINHO_PROIBIDO)
  for (const k of ['maria', 'isabel']) if (cards[k].m.visible && CARINHO_PROIBIDO.includes((_pose[k] || {}).e)) res.caixas.push(`${k.toUpperCase()} com a expressão '${_pose[k].e}' (proibida: lição 047) [175 Q5]`);
  // (Q6 · regra 59) o BEBÊ é o FUTURO anunciado: só aparece DENTRO da visão (moldura dourada à vista); bebê no colo sem a moldura vira fato literal
  for (const [k] of vis) if ((_pose[k] || {}).obede && !MOLDURA.visible) res.caixas.push(`BEBÊ fora da visão: ${k} com o bebê e sem a moldura dourada (regra 59) [175 Q6]`);
  // (Q7 · regras 32/93/97) "Deus vai DAR a ele": na palavra "dar" (32,56) e nos 0,3 s seguintes a ponta do FIO de luz está NO bebê (a ≤ 2,5% da largura, a distância de
  //   \"encostar\" da regra 93)
  if (_t >= Q7_T && _t < Q7_T + 0.3) { const f = _fio175; if (!f || !f.ponta || !visivel(f.ponta)) res.caixas.push('FIO DE LUZ não chegou ao bebê na palavra "dar" [175 Q7]');
    else { const a = proj(f.ponta.position.x, f.ponta.position.y, f.ponta.position.z), B = bebeW(), b = proj(B.x, B.y, B.z), d = Math.hypot((a[0] - b[0]) / 2, (a[1] - b[1]) / 2 * H / W);
      if (d > Q7_LIM) res.caixas.push(`FIO DE LUZ a ${(d * 100).toFixed(2)}% da largura do bebê na palavra "dar" (> 2,5%) [175 Q7]`); } }
  // (Q8 · regras 61/103) a COLUNA de Deus termina numa POÇA que ENCOSTA em quem recebe: com a coluna acesa, a poça está à vista e o pé de quem recebe (o ponto do cartão
  //   no chão) fica DENTRO da elipse da poça
  if (_perdao && _perdao.C.G.visible && _perdao.C.o > 0.05) { const P = _perdao.C.poca, m = cards[_perdao.quem].m.position;
    if (!P || !P.visible) res.caixas.push(`COLUNA de luz sem a POÇA no chão [175 Q8]`);
    else { const rx = 0.75 * P.scale.x, rz = 0.75 * P.scale.y, e = Math.hypot((m.x - P.position.x) / rx, (m.z - P.position.z) / rz);
      if (e > 1) res.caixas.push(`POÇA de luz longe dos pés de ${_perdao.quem} (${e.toFixed(3)} raios > 1) [175 Q8]`); } }
  // (Q11 · regra 87; revisor/orquestrador da v180, rodadas 1–2) LUZ DE DEUS e LUZ PRÁTICA nunca no mesmo quadro: com qualquer luz divina ACESA (o contraluz ou a coluna
  //   de quem recebe, _luz175; a luz em que o anjo surge e some, _luzAnjo175; o fio da visão, _fio175), nenhum pedaço do VIDRO claro da janela da sala (a malha
  //   '#fff2c8', as 8 quinas da caixa projetadas) dentro do quadro. Sem som, a janela clara no quadro faz a luz que cresce ler "sol entrando pela janela".
  //   Quina atrás da câmera com outra na frente conta como DENTRO (regra 187: não se decide o lado projetando ponto atrás da câmera); todas atrás = fora
  const luzQ11 = (_luz175 && _luz175.o > 0.01) ? 'luz de Deus em ' + _luz175.k : _luzAnjo175 > 0.01 ? 'luz do anjo' : _fio175 ? 'fio de luz da visão' : null;
  if (luzQ11 && !JANELA175) res.caixas.push('JANELA da sala não achada: a Q11 não tem o que medir [175 Q11]');
  if (luzQ11 && JANELA175 && visivel(JANELA175)) { const q = janelaTela175(), xs = q.map(p => p[0]), ys = q.map(p => p[1]), fr = q.filter(p => p[2] < 1).length;
    const dentro = fr > 0 && (fr < q.length || (Math.max(...xs) > -1 && Math.min(...xs) < 1 && Math.max(...ys) > -1 && Math.min(...ys) < 1));
    if (dentro) res.caixas.push(`JANELA clara no quadro com a ${luzQ11} acesa (vidro em x ${Math.min(...xs).toFixed(3)}..${Math.max(...xs).toFixed(3)}, y ${Math.min(...ys).toFixed(3)}..${Math.max(...ys).toFixed(3)}: regra 87) [175 Q11]`); }
}
// [r2b] a malha do VIDRO claro da janela da sala (MeshBasic '#fff2c8' em KX + 1,05, criada em base170) e as 8 quinas dela em NDC (x, y, z: z ≥ 1 = atrás da câmera)
const JANELA175 = scene.children.find(m => m.isMesh && m.material && m.material.isMeshBasicMaterial && m.material.color.getHexString() === 'fff2c8' && Math.abs(m.position.x - (KX + 1.05)) < 0.01 && Math.abs(m.position.y - JAN_Y) < 0.01) || null;
function janelaTela175() { JANELA175.updateMatrixWorld(true); if (!JANELA175.geometry.boundingBox) JANELA175.geometry.computeBoundingBox(); const b = JANELA175.geometry.boundingBox, out = [];
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const P = V3(x, y, z).applyMatrix4(JANELA175.matrixWorld); out.push(proj(P.x, P.y, P.z)); }
  return out; }
// (Q9 · regra 42) o CONTRALUZ de Deus se VÊ: medido no quadro RENDERIZADO, ao lado dos ombros de quem recebe (dois quadrados de 20 px nos pontos do cartão u = 300 ± 215,
//   v = 480, logo fora do véu e dos ombros), a luminância COM os brilhos menos a mesma SEM eles (o render "_semBrilho" que a AUDIT já faz) é ≥ 40 com a luz acesa por
//   inteiro (opacidade ≥ 0,95) num close (_alt ≥ 0,35). A conta é feita em window.AUDIT (as duas leituras de pixels)
let _q9px = [];   // os pontos medidos (px da tela, y de cima para baixo), para conferir a mesma medida no MP4 (tools/q9mp4)
function luzLados175(k) { const gl = R.getContext(); let s = 0, n = 0; _q9px = [];
  for (const sd of [-1, 1]) { const P = poseCartao(k, 300 + sd * Q9_U, Q9_V), q = proj(P.x, P.y, P.z), px = Math.round((q[0] + 1) / 2 * W), py = Math.round((q[1] + 1) / 2 * H), h = 10;
    if (q[2] >= 1 || px - h < 0 || px + h >= W || py - h < 0 || py + h >= H) continue; const b = new Uint8Array(4 * 4 * h * h); gl.readPixels(px - h, py - h, 2 * h, 2 * h, gl.RGBA, gl.UNSIGNED_BYTE, b); _q9px.push([px, H - py]);
    for (let i = 0; i < b.length; i += 4) { s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; n++; } }
  return n ? s / n : null; }
const q9Ativa = () => _luz175 && cards[_luz175.k].m.visible && _luz175.o >= Q9_CHEIA && _alt >= 0.35;
// (Q10 · regra 2 e aviso de 21/12 "nada de troca de pose ou de cabeça num quadro só"; revisor da v180, rodada 1) nada SALTA num quadro DENTRO do plano. A "POSE
//   salta" herdada só olha os CORTES; esta compara dois quadros SEGUIDOS (1/30 s) do MESMO plano, para cada cartão visível:
//   · a MÃO anda > 80 px do cartão num quadro (o mesmo limite da POSE salta no corte, regra 81; o r1 tinha 2 braços caindo ~180 px em 30,567 s);
//   · a CABEÇA inclina > 3° num quadro (a inclinação usada nos planos é 6°: metade dela num quadro já é uma troca de cabeça; a mais rápida animada aqui é ~1,3°/quadro);
//   · os OLHOS abrem ou fecham mais da METADE num quadro (abertura = 1 − palp; as expressões de olhos fechados, FECHA, = 0). A piscada curta (p.blink, a do filtro das
//     palavras-chave) não entra: ela é o piscar normal, não uma troca de expressão.
//   Sem estado escondido: guarda o quadro anterior e só compara quando ele é do mesmo plano e está a 1/30 s (como a checaCor herdada)
// [r3 · revisor da v180, rodada 2, bloqueante 1] a MÃO sozinha não vê o braço saltar (plano 12, 37,533 s: a mão andou 3,6 px e o COTOVELO 41,3 px, as mangas mudaram num quadro,
//   71 mil pixels): a regra nova olha o COTOVELO de cada braço: anda mais que a mão + Q10_COT px num quadro = o cotovelo trocou de ramo (a IK resolveu a mesma mão por outro lado) ou um braço
//   salta. Medido no vídeo inteiro (tools_r3/razao.js, razao_antes_r3.txt): o maior (cotovelo − mão) por quadro nos movimentos de verdade é 5,6 px (o anjo do 10), o defeito deu 37,7 px; limite 15.
//   E o limite da mão baixou de 80 para 75 px (o maior movimento de mão de verdade, o gesto ao peito do 02/06, é 72,3 px; as contraprovas passam a 74,9 / acusam 75,1).
// (Q12 · regra 2 e aviso de 21/12; revisor da v180, rodada 2b, bloqueante 2) a EXPRESSÃO não troca num quadro DENTRO do plano. A Q10 só via os olhos abrindo/fechando
//   (abertura); uma troca entre duas expressões de olhos abertos (alegre → perplexo: a boca aberta do sorriso vira a linha reta) passava. Entre dois quadros SEGUIDOS do
//   MESMO plano, para cada cartão visível:
//   · _pose.e muda sem a troca animada (p.rosto) = ERRO. Única exceção: o par da FALA (fala(): 'falaX' ↔ OLHOS_FALA['falaX'], os mesmos olhos, só a boca abre e
//     fecha) com o cartão em _falam E o quadro que mostra a boca de fala DENTRO da janela de fala(t, a, b) daquela expressão (_falaAtiva175): um quadro de 'fala' solto fora da fala acusa;
//   · com p.rosto = { a, b, k } (a troca animada, toon2 faceMix175), a posição no caminho a → b (a = 0, b = 1, k no meio) anda mais da METADE num quadro (> Q12_K = 0,5,
//     o mesmo critério dos olhos da Q10) = ERRO; expressão fora do par da troca = ERRO.
//   Os defeitos reais do r2b (04 7,300; 07 19,200; 12 37,200; 13b 43,200) e a ponte de quadros de fala do 1º construtor da r3 PRECISAM acusar (testes.sh)
const Q12_K = 0.5;
const _rostoPos175 = (s, A, B) => s.rosto ? (s.rosto.a === A && s.rosto.b === B ? s.rosto.k : s.rosto.a === B && s.rosto.b === A ? 1 - s.rosto.k : null) : s.e === A ? 0 : s.e === B ? 1 : null;
const _rostoTxt175 = s => s.rosto ? `${s.rosto.a}→${s.rosto.b} ${s.rosto.k.toFixed(2)}` : s.e;
function checaRosto175(r, k, a, b) {
  if (a.rosto || b.rosto) { const R = b.rosto || a.rosto, pa = _rostoPos175(a, R.a, R.b), pb = _rostoPos175(b, R.a, R.b);
    if (pa === null || pb === null) r.caixas.push(`EXPRESSÃO de ${k} salta num quadro DENTRO do plano ${_cena}: ${_rostoTxt175(a)} → ${_rostoTxt175(b)} (fora do par da troca animada: regra 2) [175 Q12]`);
    else if (Math.abs(pb - pa) > Q12_K) r.caixas.push(`EXPRESSÃO de ${k} troca ${Math.abs(pb - pa).toFixed(2)} num quadro DENTRO do plano ${_cena}: ${_rostoTxt175(a)} → ${_rostoTxt175(b)} (> ${Q12_K}: regra 2) [175 Q12]`);
    return; }
  if (a.e === b.e) return;
  const fx = OLHOS_FALA[a.e] === b.e ? a.e : OLHOS_FALA[b.e] === a.e ? b.e : null;
  const fq = fx && (a.e === fx ? a : b); if (fq && fq.fala && fq.fj.includes(fx)) return;   // a boca da fala no quadro que a mostra, DENTRO da janela da fala (o 1º e o último quadro da fala entram)
  r.caixas.push(`EXPRESSÃO de ${k} troca num quadro DENTRO do plano ${_cena}: ${a.e} → ${b.e}${fx ? ' (boca de fala fora da fala)' : ''} (regra 2: a troca é animada ou cai no corte) [175 Q12]`); }
const Q10_MAO = 75, Q10_COT = 15, Q10_CAB = 3, Q10_OLHO = 0.5; let _q10 = null;
function snapQ10() { const o = {}; for (const [k, c] of Object.entries(cards)) { if (!c.m.visible || !_pose[k]) continue; const po = _pose[k];
    o[k] = { maos: po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null, cots: po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).cot) : null, cab: po.cabeca || 0, olho: FECHA.includes(po.e) ? 0 : 1 - Math.min(1, po.palp || 0),
      e: po.e, rosto: po.rosto ? { ...po.rosto } : null, fala: _falam.includes(k), fj: [..._falaAtiva175] }; } return o; }   // [r3] e/rosto/fala: Q12
function checaSalto175(r, t) { const s = snapQ10(), A = _q10, c12Skip = new Set(Object.entries(cards).filter(([k]) => ELENCO[k] && ELENCO[k].luz).map(([k]) => k));   // a figura de luz não tem rosto
  if (A && A.cena === _cena && t - A.t > 0.001 && t - A.t < 0.05) for (const [k, b] of Object.entries(s)) { const a = A.s[k]; if (!a) continue;
    if (a.maos && b.maos) for (const i of [0, 1]) { const d = Math.hypot(b.maos[i][0] - a.maos[i][0], b.maos[i][1] - a.maos[i][1]);
      if (d > Q10_MAO) r.caixas.push(`POSE salta DENTRO do plano ${_cena}: mão ${i ? 'direita' : 'esquerda'} de ${k} anda ${d.toFixed(1)} px num quadro (> ${Q10_MAO}: regra 2) [175 Q10]`); }
    if (a.cots && b.cots) for (const i of [0, 1]) { const dc = Math.hypot(b.cots[i][0] - a.cots[i][0], b.cots[i][1] - a.cots[i][1]), dm = Math.hypot(b.maos[i][0] - a.maos[i][0], b.maos[i][1] - a.maos[i][1]);
      if (dc - dm > Q10_COT) r.caixas.push(`COTOVELO salta DENTRO do plano ${_cena}: o cotovelo ${i ? 'direito' : 'esquerdo'} de ${k} anda ${dc.toFixed(1)} px num quadro e a mão só ${dm.toFixed(1)} (a diferença ${(dc - dm).toFixed(1)} > ${Q10_COT}: o braço troca de ramo, regra 2) [175 Q10]`); }
    if (Math.abs(b.cab - a.cab) > Q10_CAB) r.caixas.push(`CABEÇA de ${k} salta ${Math.abs(b.cab - a.cab).toFixed(2)}° num quadro DENTRO do plano ${_cena} (> ${Q10_CAB}°: regra 2) [175 Q10]`);
    if (!c12Skip.has(k)) checaRosto175(r, k, a, b);   // [r3] Q12
    if (Math.abs(b.olho - a.olho) > Q10_OLHO) r.caixas.push(`OLHOS de ${k} ${b.olho < a.olho ? 'fecham' : 'abrem'} num quadro DENTRO do plano ${_cena} (abertura ${a.olho.toFixed(2)} → ${b.olho.toFixed(2)} > ${Q10_OLHO}: regra 2) [175 Q10]`); }
  if (!A || Math.abs(t - A.t) > 0.001) _q10 = { t, cena: _cena, s }; }
