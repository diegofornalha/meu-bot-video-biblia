// ——— [161] ELENCO próprio (só cartões no traço aprovado: nenhum adereço novo de personagem, regra 191). JOÃO (o ancião de Patmos: cabelo e barba BRANCOS, rugas, o manto
//   azul-ardósia), os ANJOS de luz (anjo1 = o do selo; anjo2..anjo5 = os quatro), os quatro SERES VIVENTES (silhuetas de luz maiores, contorno cobre), os três SERVOS
//   assinalados, as TRIBOS (18 figurantes com mantos de cores distintas), a MULTIDÃO DE BRANCO (28: a MESMA veste branca; peles, cabelos, barbas e véus variados — ninguém
//   marcado: MV) e os quatro ANCIÃOS (de branco com barra dourada, cabelo e barba brancos, SEM coroa: regra 179). Peles da paleta do motor e mais dois tons escuros
//   (de todas as nações), espalhados entre todos os grupos.
const ANJOS161 = ['anjo2', 'anjo3', 'anjo4', 'anjo5'], SERES = ['ser1', 'ser2', 'ser3', 'ser4'], SERVOS = ['sv1', 'sv2', 'sv3'], ANCIAOS = ['an1', 'an2', 'an3', 'an4'];
const PELES161 = ['#5a3a28', '#e2b98f', '#8a5a3a', '#c99a72', '#6e4630', '#d9a87e', '#a87250', '#f0d0b4', '#b07a52', '#c08a62', '#7a4e34', '#d4a27a', '#bc8660', '#e8c0a0'];
const CABELO161 = ['#1e1612', '#2a1d16', '#4a3424', '#8a8478', '#1e1612', '#6a4a2a', '#2a1d16', '#c8b890', '#1e1612', '#3a2a1e', '#e4e0d8', '#2a1d16', '#5a3a22', '#1e1612'];
const TRIBOS = Array.from({ length: 18 }, (_, i) => 'tb' + (i + 1)), MULT161 = Array.from({ length: 28 }, (_, i) => 'm' + (i + 1));
Object.assign(ELENCO, {
  joaoap: { pele: '#d4a27a', manto: '#4f6a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#e4e0d8', estilo: 'longo', barba: '#e4e0d8', rugas: true },
  anjo3: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  anjo4: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  anjo5: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  sv1: { pele: '#8a5a3a', manto: '#6a7a4a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  sv2: { pele: '#e2b98f', manto: '#8a4a5a', barra: '#e0c890', faixa: '#c8a060', cabelo: '#4a3424', estilo: 'longo', capuz: '#d8c8a0' },
  sv3: { pele: '#b07a52', manto: '#4a6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto' },
});
for (const k of SERES) ELENCO[k] = { luz: true, luzHalo: false, luzContorno: '#9a5a2a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' };
// as TRIBOS: 12 cores de manto (uma por tribo, 18 pessoas), peles e cabelos variados; metade com véu
{ const MANTOS = ['#3f6a8a', '#8a4a3a', '#5a7a4a', '#6a5a86', '#a06a2a', '#4a7a7a', '#7a3a5a', '#5a5a8a', '#8a7a3a', '#3a5a4a', '#9a5a6a', '#4a4a6a'];
  TRIBOS.forEach((k, i) => { ELENCO[k] = { pele: PELES161[(i * 5 + 2) % PELES161.length], manto: MANTOS[i % 12], barra: '#e0cfa0', faixa: '#c89a50', cabelo: CABELO161[(i * 3 + 1) % CABELO161.length], estilo: i % 3 === 1 ? 'longo' : 'curto', ...(i % 4 === 1 ? { capuz: ['#d8c8a0', '#c8d0d8', '#e0d0c0'][i % 3] } : {}), ...(i % 3 === 0 ? { barba: CABELO161[(i * 3 + 1) % CABELO161.length] } : {}) }; }); }
// a MULTIDÃO DE BRANCO: a MESMA veste branca (três brancos quase iguais, como pano de verdade), a barra e a faixa creme-dourado claras; as peles da paleta inteira espalhadas
//   de modo que cada fileira e cada close tenham tons claros, médios e escuros (MV); véus brancos-creme em quem tem cabelo longo de 3 em 3; barbas de 4 em 4
const PELE_MULT = ['#c99a72', '#5a3a28', '#e8c0a0', '#8a5a3a', '#d4a27a', '#6e4630', '#f0d0b4', '#a87250', '#e2b98f', '#c08a62', '#7a4e34', '#5a3a28', '#d9a87e', '#b07a52',
  '#e8c0a0', '#8a5a3a', '#c99a72', '#6e4630', '#f0d0b4', '#a87250', '#bc8660', '#7a4e34', '#d4a27a', '#5a3a28', '#e2b98f', '#8a5a3a', '#c08a62', '#e8c0a0'];   // fileira a fileira: claro, médio e escuro alternados (MV)
MULT161.forEach((k, i) => { const longo = i % 3 === 2, cab = CABELO161[(i * 5 + 3) % CABELO161.length];
  ELENCO[k] = { pele: PELE_MULT[i], manto: ['#f6f2ea', '#f2eee4', '#f8f4ec'][i % 3], barra: '#e8dcb0', faixa: '#e0d0a0', cabelo: cab, estilo: longo ? 'longo' : (i % 7 === 4 ? 'careca' : 'curto'),
    ...(longo && i % 2 === 0 ? { capuz: '#ece6d8' } : {}), ...(i % 4 === 1 ? { barba: cab } : {}) }; });
// os ANCIÃOS: de branco com a barra DOURADA (o único sinal de que são anciãos), cabelo e barba brancos, rugas; peles variadas; SEM coroa
Object.assign(ELENCO, {
  an1: { pele: '#8a5a3a', manto: '#f4f0e6', barra: '#d8b048', faixa: '#d8b048', cabelo: '#e4e0d8', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  an2: { pele: '#e2b98f', manto: '#f4f0e6', barra: '#d8b048', faixa: '#d8b048', cabelo: '#e4e0d8', estilo: 'longo', barba: '#e4e0d8', rugas: true },
  an3: { pele: '#b07a52', manto: '#f4f0e6', barra: '#d8b048', faixa: '#d8b048', cabelo: '#e4e0d8', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  an4: { pele: '#6e4630', manto: '#f4f0e6', barra: '#d8b048', faixa: '#d8b048', cabelo: '#e4e0d8', estilo: 'curto', barba: '#e4e0d8', rugas: true },
});
// [161] quem LAVA a veste (29/30): ainda com a túnica parda da caminhada (a veste suja e a lavada se destacam dela: regra 55)
ELENCO.lv1 = { pele: '#c08a62', manto: '#6a5040', barra: '#a08860', faixa: '#8a7050', cabelo: '#2a1d16', estilo: 'curto' };   // (moço, sem barba: o pano no peito longe de barba, regra 199)
Object.assign(HD, { lv1: 2.0, joaoap: 2.4, anjo3: 1.4, anjo4: 1.4, anjo5: 1.4, sv1: 2.0, sv2: 2.0, sv3: 2.0, an1: 2.4, an2: 2.0, an3: 2.0, an4: 2.0 });
for (const k of SERES) HD[k] = 1.4;
for (const k of TRIBOS) HD[k] = 0.9;
MULT161.forEach((k, i) => { HD[k] = i < 14 ? 1.4 : 1.0; });
// [v164 r2 · bloqueante 6] as figuras de LUZ (o anjo do selo, os quatro anjos e os quatro seres) com VOLUME (toon2 drawLuz, D.luzVolume): marfim quente com o miolo claro e a
//   borda um tom abaixo — a cabeça de luz lê forma (silhueta de luz, sem rosto: regra 20), nunca um disco liso chapado que pareça sol ou auréola
for (const k of ['anjo1', 'anjo2', ...ANJOS161, ...SERES]) ELENCO[k] = { ...ELENCO[k], luzVolume: true };
// [v164 r3 · bloqueante 4] e com o VÉU de luz (toon2 drawLuz, D.luzVeu): a cabeça menor (≈ 124 px do cartão, era 300) e sem contorno circular fechado — o contorno desce do véu
//   para os ombros; o rosto é só brilho (regra 20). Nunca um disco/bola de luz que pareça sol nascendo nem boneco de cabeça de bola
for (const k of ['anjo1', 'anjo2', ...ANJOS161, ...SERES]) ELENCO[k] = { ...ELENCO[k], luzVeu: true };
