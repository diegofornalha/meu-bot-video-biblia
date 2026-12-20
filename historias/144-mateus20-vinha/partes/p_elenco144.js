// [128] o POBRE com a juta mais ESCURA ('#76604a', era '#a48a62'): o pão partilhado (lum ~155) precisa de ≥ 40 de diferença da roupa de quem o recebe (regra 55)
// ——— [108] ELENCO: PAULO (o manto vinho de 071/076/103), o FIEL (o de 098/103: túnica azul-acinzentada, barba curta), a VIZINHA idosa e o MOÇO (de 098: a "galera" de Roma
//     com o fiel), o POBRE de roupa simples REMENDADA ("nudez": D.saco, a juta com remendos de 018) e os dois ANJOS (silhuetas de luz, sem rosto e sem orelhas, de 099/104) ———
const ELENCO = {
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  fiel: { pele: '#b07a52', manto: '#3f6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vizinha: { pele: '#c8946c', manto: '#8a4a3a', barra: '#e0c890', faixa: '#c8a060', cabelo: '#9a9488', estilo: 'longo', capuz: '#e2d4b4', rugas: true },
  moco: { pele: '#8a5a3a', manto: '#5a7a4a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#1e1612', estilo: 'curto', turbante: '#e8dcc0' },
  pobre: { pele: '#c8946c', manto: '#76604a', faixa: '#6a5034', cabelo: '#8a8478', estilo: 'curto', barba: '#a8a294', rugas: true, saco: true },
  // [118] o POVO de Paulo: dois figurantes comuns na mesma família de traço e roupa (o ANCIÃO de cabelo e barba grisalhos, SEM capuz: com capuz castanho, cinza ou creme a borda do feixe na linha dos ombros saía MARROM, CINZA ou CARAMELO; sem ele o rosto se acende como o do fiel — o desenho do pobre de 108 sem a juta
  //   remendada — e a MULHER de véu, o desenho da vizinha de 098/108 mais moça e sem rugas); nenhum adereço religioso ou étnico (nada de estereótipo)
  povo1: { pele: '#c08a62', manto: '#6a5a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#8a8478', estilo: 'curto', barba: '#8f8a80' },
  povo2: { pele: '#a87250', manto: '#4a7a7a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'longo', capuz: '#d8c8e0' },
  // [137] (os cartões da 137, sem uso aqui: a AUDIT e os testes herdados os conhecem) o SÁBIO (ancião sereno: cabelo e barba BRANCOS, o manto azul-ardósia), o HOMEM do rancor, o VIZINHO (turbante claro) e o CALUNIADOR (sem barba) — os quatro na
  //   MESMA faixa de pele (nenhuma cor marca quem erra); nenhum adereço religioso ou étnico
  sabio: { pele: '#d4a27a', manto: '#3f5a7a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#e4e0d8', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  homem: { pele: '#c08a62', manto: '#8a5a3a', barra: '#e8d8b0', faixa: '#5a4a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vizinho: { pele: '#bc8660', manto: '#3f7a6a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'curto', turbante: '#e8dcc0' },
  falador: { pele: '#c4906a', manto: '#7a6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#3a2a1e', estilo: 'curto' },
  // [144] JESUS e PEDRO (os cartões de 124/129/134: não entram nesta história; ficam no ELENCO porque a AUDIT herdada e os casos de teste os conhecem)
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  // [144] o DONO da vinha (um homem COMUM: túnica verde-oliva de lavrador, faixa de couro, barba curta — nada de coroa, manto real, auréola ou luz: não é Deus na tela),
  //   o ADMINISTRADOR (túnica azul-ardósia, turbante claro, a BOLSA das moedas) e os TRABALHADORES em quatro turmas, cada turma com TONS DE PELE MISTURADOS (claro, médio e
  //   escuro em TODAS: P6) — os PRIMEIROS (a1 claro, o que reclama; a2 escuro; a3 média, de véu), os das NOVE (b1, b2), do MEIO-DIA e das TRÊS (c1, c2) e os ÚLTIMOS, das
  //   CINCO (e1 médio, o que fala; e2 escuro; e3 claro). [144 · enquadramento 9:16] a3 e e3 ficaram FORA da tela (as turmas em DUPLAS: só a1/a2, b1/b2, c1/c2, e1/e2 aparecem;
  //   c2 é a trabalhadora de véu; o manto de e1 cor de AMORA, não verde: o verde-oliva é só do dono — e1 de verde, barbado, recebendo a moeda no 17/18, lia o DONO sendo pago). Os desenhos de 098/104/108/118/141 (túnicas, barbas, véus e turbantes comuns): nenhum adereço religioso ou étnico
  dono: { pele: '#c99a72', manto: '#5a6e3a', barra: '#e8d8b0', faixa: '#7a4a2a', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  adm: { pele: '#a87250', manto: '#3f5a7a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto' },   // [144 rev 1] SEM turbante: a cúpula listrada com aba e botão lia capacete de obra com lanterna
  a1: { pele: '#e2b48c', manto: '#8a5a3a', barra: '#e8d8b0', faixa: '#5a4a3a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  a2: { pele: '#8a5a3a', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#1e1612', estilo: 'curto' },
  a3: { pele: '#c8946c', manto: '#8a4a3a', barra: '#e0c890', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e2d4b4' },
  b1: { pele: '#b07a52', manto: '#6a5a86', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  b2: { pele: '#dcae86', manto: '#b0583a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#5a3a22', estilo: 'curto' },
  c1: { pele: '#94644a', manto: '#3d8a7a', faixa: '#f0dcb0', cabelo: '#1e1612', estilo: 'curto' },   // [144 rev 1] sem turbante (idem)
  c2: { pele: '#e2b98f', manto: '#7a6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#3a2a1e', estilo: 'longo', capuz: '#d8c8e0' },
  e1: { pele: '#c08a62', manto: '#8a4a5e', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  e2: { pele: '#7a4e32', manto: '#a8743a', barra: '#e8d8b0', faixa: '#5a4a3a', cabelo: '#1e1612', estilo: 'curto' },
  e3: { pele: '#e6bc94', manto: '#4a7a7a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#8a8478', estilo: 'curto', barba: '#8f8a80', rugas: true },
  anjo1: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },   // [rev 1] o anjo aprovado de 092 (luz branca, contorno dourado) + asas de pena
  anjo2: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
};
const DISC = [];
const HD = { jesus: 1.4, pedro: 1.4, dono: 2.4, adm: 2.2, a1: 2.4, a2: 2.0, a3: 2.0, b1: 2.0, b2: 2.0, c1: 2.0, c2: 2.0, e1: 2.4, e2: 2.0, e3: 2.0, sabio: 1.4, homem: 1.4, vizinho: 1.4, falador: 1.4, paulo: 1.4, fiel: 1.6, vizinha: 1.4, moco: 1.4, pobre: 1.4, povo1: 1.4, povo2: 1.4, anjo1: 1.4, anjo2: 1.4 };
// [regras 109/120] as quinas verticais das casas da rua de Roma (a praça de 099) e as TORRES da muralha entram na AUDIT da aresta sobre a cabeça
const CASAS_A = [...CASAS_P, ...MURALHA_A, [PORTA_J[0], PORTA_J[1] + 0.03, 0.9, 2.1, 0.05]];   // [rev 1] + o BATENTE da porta da rua de Roma (o vão escuro: aresta vertical, regra 109)
