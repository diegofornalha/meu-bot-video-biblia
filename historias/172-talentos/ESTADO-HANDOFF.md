# v174 — Mateus 25,14-30 (talentos) · história 172-talentos

## Feito
- Partes novas: p_head172, p_lugares172 (moedas do talento 0,10 m, saquinho, buraco), p_pos172 (salão de 139 com a mesa atrás à direita, praça e vinha de 144, câmeras em CAM172), p_insert172 (7 inserts 2D de mãos e moedas: distribui 5/2/1, punhado 5, +5, +2, enterra, contas 5+5, contas 2+2, dez), p_reset172, p_render172 (27 planos), p_audit172 (IC, IM, IS, IB, P7, SN, TV, OF, HR, MT, MO/MB, TL de 157), p_teste172 (herdados remapeados + próprios), testes.sh, montar.py.
- Construtor 1 (até 19:10): main.js f9814824bd5ffe482402529619956544 → audit 0 erros, testes2 0 "NÃO FALHOU", render 19:09 (mp4 925df968…), med OK.
- Construtor 2 (chat, 21/12 ~19:25): conferido que as partes = main.js de 19:00 (montar.py dá o mesmo md5; não havia edição pela metade). Achados e correções:
  1. [regra 198] 1º quadro do plano 02 (4,00 s) saía com a câmera do 01 e os servos por cima: camS com alvo móvel (CAM172['02'], 13 valores) usava camAt(...,false) e deixava o _camSpec do 01; visiveisPlano/nuvensDoPlano restauravam a câmera velha. Agora a câmera do plano é função do tempo registrada em _camSpec. Conferido com historico.mjs (scratch): 31 quadros (início de cada plano + fatias de worker) com diferença 0 entre render seguido, repetido e vindo de longe.
  2. [regra 2 / aviso "cabeça pulando"] plano 22: look/cabeca do senhor trocavam por limiar (kb > 0.5) → agora lerp em kb.
  3. plano 02: o olhar "capacidade" saltava 0,45→0,35 em 10,4 s (seno) → cosseno, começa em 0,45.
  4. insert 11 (enterra): o y das mãos entrava com (osc ? 1 : 0) (14 px num quadro) → mesmo envelope do x.
  5. [regras 134/179] insert 24 "dez" (68,52): a manga do senhor cobria 2 das 5 moedas da pilha da direita (ouro.mjs no MP4: 8 à vista na palavra). A mão e a concha do de cinco passam pelo VÃO entre as pilhas (x 540).
  6. AUDIT nova (p_audit172, IC): moeda contada COBERTA por mão/dedo/manga desenhada por cima (folgaMaoI172 mede o desenho de maoI172; folga < 0 = ERRO). Casos: contaCoberta (caminho antigo, precisa falhar), contaCobertaLimite (folga −0,01 px, precisa falhar), contaCobertaDentro (+0,01 px, precisa passar).
  7. A regra nova achou mais 4 palavras com mão sobre as moedas contadas: "dá cinco" 12,62 (senhor), "mais cinco" 21,06 (comerciante), "dois" 22,29 (de dois), "cinco" 36,06/37,17 e "dois" 45,53/46,65 (mesa). As mãos agora saem de cima das pilhas antes da palavra (no de cinco o pouso 0,1 s mais cedo: 35,75/36,75). folga mínima medida ≥ 9 px em todas as palavras.

## Cadeia sobre o main.js final 6264d285d747a0212ae3c04f20e78c46 (21/12 19:35–19:55)
- audit.mjs passo 1/30: 0 erros (audit12.txt; saída idêntica à audit7 do construtor 1).
- testes.sh: 104 casos, 0 "NÃO FALHOU"; os 3 de dentro do limite (naoCinto6, trocaLugarDentro, contaCobertaDentro) passam (testes4.txt).
- render.sh 19:45 → video/v174/170_mateus-25-14-30_cartoon.mp4 (md5 593ce6d33626b7cec826ec69616aba27), 1080×1920, 30 fps, vídeo 76,90 s (2307 quadros), áudio 76,88 s.
- decode completo: 0 linhas de erro. med174: brilho máx 162,7 (17,73 s), maior variação em 0,5 s 20,8 (18,20 s), céu sem faixa cinza → OK. dips: []. ceu: 0 faixas cinza, 0 branco estourado, franja neutra 0 quadros acima do limite.
- historico.mjs (regra 198): 31 quadros, pior diferença 0. saltos.mjs: o maior salto fora de corte é 4,6% de px (12,73: a mão do senhor subindo no insert; 18,7–19,4: o de cinco andando depressa); nenhum quadro isolado.
- ouro.mjs no MP4 em cada palavra de número: 5 / 5+2 / 5+2+1 / 5 / 5+5 / 2 / 2+2 / 5 / 5+5 / 2 (+10) / 2+2 (+10) / "dez" 10+4+1 — todas as moedas contadas inteiras (≥ 2,9% da altura no detector).
- folha de contato: scratch sheet_v174.png (a cada 3 s + 1º quadro de cada plano).

## Falta
- revisão independente.

## Bloqueantes abertos
- (nenhum conhecido)

## md5
- main.js 6264d285d747a0212ae3c04f20e78c46
- mp4 593ce6d33626b7cec826ec69616aba27

## Rodada 2 (construtor chat r2, 21/12 ~20:30) — REPROVADO na r1 (rev174/r1/PARECER.md); em andamento
Antes: main.js 6264d285…, mp4 593ce6d3… (cópias das partes em ~/.cache/videos-biblia-chat/v174/r2/antes/). Scratch: ~/.cache/videos-biblia-chat/v174/r2/.
1. [B1] tempos: gerar_keys.py lê o JSON OFICIAL (audio/batepapo/170_mateus-25-14-30_timestamps.json); tempos_172.json/corrigir_tempos.py só como histórico. CITA, ACOES, CORTES (montar.py) e
   CONTA172 nos tempos oficiais; a janela da IC começa IC_ANTES = 0,1 s antes da palavra (a vogal de "dois" começa 0,1 s antes do JSON). Pousos refeitos: 04 (cinco 12,18–12,36,
   dois 13,20–13,38, um 14,45–14,62), 08 (comerciante 20,66), 09 (23,47/23,85), 14 (35,65/36,65), 16 (45,15/46,25); sorriso do 15 em 39,28; ACERTA12, OLHA01, SERVOS02, BANCO23.
2. [B2] plano 3D novo 08b (21,90–23,25, close do de dois no mercado, as 2 moedas na palma em "dois" 22,32, a palma estendida em "faz igual" 22,64) entre os inserts 08 e 09;
   o insert 09 agora é 23,25–24,75 (o de dois pousa 23,47, o comerciante 23,85).
3. [B3] o "tirar" virou parte do insert 24 (65,85–68,95, sem corte até o "dar"): a moeda inteira (3,75% da altura) na palma do de um em "tirar" 66,08, a mão do senhor logo acima,
   passagem palma → dedos 66,18–66,42 (interpolada), a mão a ergue e a leva pelo vão até a concha do de cinco (68,05). O 3D 23 ficou curto (64,95–65,85: "render. ele manda",
   o senhor começa a estender a mão); o 22 vai até 64,95. Moeda 3D: naFrente172 (à frente do PLANO de cada cartão; o naFrente de base media até o pé e a moeda ficava atrás
   do desenho da mão). AUDIT nova: MA (moeda atrás do desenho de cartão, folga em m, com casos que falham, limite −0,0005 e dentro +0,0005, e a colocação antiga),
   VB (o verbo "tirar": ≥ 3% e inteira no início da palavra, limite ±0,01 px), TV no insert (folga ≤ 3% da largura, ±0,01 px), IC_ANTES (contaAntes / contaAntesFora).
4. não bloqueantes: o de um entra no 18 já com medo (sem a troca sad → medo em 53,00); "entra pela porta" do 18 = resolvido (o de um já está no quadro desde o 1º quadro do 18, atrás e à esquerda, e se aproxima; aceito pelo revisor r2); "dez" com 15 moedas na tela (10 do de cinco agrupadas 5+5 e inteiras, 4 do de dois, a recém-entregue) = aceito pelo revisor r2.
- Resultado r2: main.js 5e02979104404788073bfe229d31a47f, mp4 ea6cf7e7619d2dfe3823da23b10bf68e. REPROVADO (rev174/r2/PARECER.md) com 1 bloqueante: insert 24, "talento"/"desse"/"dar" com a moeda coberta pelos dedos (fatia de 59×24 px, 23% do disco).

## Rodada 3 (construtor chat r3, 22/12) — em andamento
Antes: main.js 5e029791…, mp4 ea6cf7e7…; cópia das partes em ~/.cache/videos-biblia-chat/v174/r3/antes/ (conferida: md5 iguais às partes atuais, nenhuma edição pela metade). Scratch: ~/.cache/videos-biblia-chat/v174/r3/.
1. [B1 r2 · regra 182] insert 24 refeito (p_insert172, ramo 'dez'): a mão do senhor chega acima da moeda (65,85–66,00) e ESPERA longe do disco até 66,95 (folga IC ≥ 5,1 px de 65,98 a 66,95:
   a moeda inteira em "tirar" e em "talento" + 2 quadros); desce e PEGA PELA BORDA em 67,0667 (quadro 2012); a moeda vai presa na ponta dos dedos, centro 110 px abaixo da palma
   (PEGA_I172: as pontas dos dedos encostam no aro de tinta, o ouro todo à vista), sobe pelo vão até o meio das pilhas do de cinco (y 910 em "dar"), e pousa na concha do de cinco
   ENTRE AS PILHAS DELE (540, 1000; moeda em 960) em 68,0333 (quadro 2041); a concha chega em 67,98. A mão do de um sai em concha (sem a troca concha → aberta num quadro).
   O senhor sobe pelo vão antes de "dez" (y 426 em 68,52). Picos ≤ 48 px/quadro (IS 54).
2. [não bloqueante] a concha do de cinco não chega mais no pixel da palma do de um: origem (540,1470) → destino (540,1000), 470 px; a moeda vai de y 1430 a 960.
3. [não bloqueante, regra 72] plano 18: o senhor fica 'alegre' o plano inteiro (sem troca por limiar em 52,85); todas as palavras de 52,40 a 54,32 são chave, não há janela de ±0,3 s
   livre no plano; ele só volta no 20, já 'serenoN' (o 19 é o close do de um).
4. AUDIT nova (p_audit172): VN (NOME172 "talento" 66,56–66,88: ≥ 3% e INTEIRA, folgaMaoI172 ≥ 0, de t0 − 0,1 até t1 + 2 quadros) e VT (VT172 de 66,40 ao pouso 2041/30: o ouro à
   vista ≥ 50% do disco e ≥ 3% da altura em todo quadro; vistaMoedaI172, grade 0,25 px, coberto = folgaMaoI172 do ponto < 0, a mesma medida conservadora). Casos: talentoVelho
   (a colocação da r2 reconstruída), talentoPequenaLimite (2,999%), talentoCobertoLimite/Dentro (folga −0,01/+0,01 px), darVelho (r2: 17,36% e 1,198%), darMetadeLimite/Dentro
   e darAltLimite/Dentro (0,01 px além/aquém do degrau da medida, bissecção). Casos antigos ajustados à nova passagem: tiraLonge/tiraLimite/tiraDentro no quadro antes da pega
   (67,02–67,05); contaCobertaLimite/Dentro partem da altura do pouso (y 850; em "dez" a mão já está no alto e nunca chegaria às pilhas). ACOES: 66,43/66,7/67,8/68,05 → 67,07/67,98/68,03.
5. main.js de trabalho db227b15… (audit1: 0 ✗; testes1: 3 "NÃO FALHOU" = tiraLonge/tiraLimite/contaCobertaLimite, janelas da passagem antiga → corrigidos no item 4).
   main.js 57be4a51… (audit2 0 ✗, testes2 0 "NÃO FALHOU", render 688bc667…): na conferência a concha do de cinco chegava 0,05 s antes do pouso (regra 97 pede ~0,3 s) →
6. [regra 97] a concha do de cinco sai mais cedo (66,95) e passa pelo vão LOGO ATRÁS da moeda que sobe: chega a (540, 1000) em 67,82; o pouso foi para 68,1333 (quadro 2044,
   0,31 s depois; "quem tem"); o senhor sobe 68,20–68,60 (y 606 em 68,42 e 452 em 68,53: acima das pilhas em "dez"). A mão do de um sai 67,067–67,40. VT172 e os casos vão até 2044/30.
   (um comentário colado na linha apagou a mão do de cinco numa versão intermediária, 7548ebaf…/6182730e…: visto no estado, corrigido antes da cadeia final.)

## Cadeia final r3 sobre main.js 881868ac9080e50b977442dce819519c (22/12 00:00–00:20)
- montar.py → 4486 linhas. audit.mjs passo 1/30 (r3/audit3.txt): 0 "✗", "OK: nenhum nomeado cortado ou bloqueado; planos conferidos".
- testes.sh (r3/testes3.txt): 129 linhas = 119 casos que precisam falhar + 10 "precisa PASSAR"; 0 "NÃO FALHOU"; os 10 de dentro passam. Novos: talentoVelho (folga −34,78 px),
  talentoPequenaLimite (2,999%), talentoCobertoLimite (−0,01 px), darVelho (17,36% do disco e 1,198% da altura), darMetadeLimite (49,99%), darAltLimite (2,995%);
  talentoCobertoDentro, darMetadeDentro, darAltDentro passam.
- render.sh → video/v174/170_mateus-25-14-30_cartoon.mp4 md5 93f1cfa5f45f236bb940b47f48d517c0; 1080×1920, 30 fps, 2307 quadros, vídeo 76,90 s, áudio 76,88 s.
- decode completo: saída 0, 0 linhas. med174: brilho máx 162,7 (17,70 s), maior variação em 0,5 s 20,8 (18,20 s), OK 15/23. dips: []. ceu: 0 faixas cinza, 0 branco
  estourado, franja máx 380 px (19,33 s), 0 quadros acima.
- cortes (r3/dif_final.txt): 26 quadros com > 20% de px mudando, todos nos cortes da tabela; maior fora de corte 5,33% (19,27, o de cinco andando: igual à r2); insert 24
  máx 3,56% (67,17); plano 18 máx 2,61% (52,97: o giro da cabeça e o passo do de um; sem a troca de rosto de 52,85).
- moeda tirada no MP4, quadro a quadro de 65,90 a 68,40 (r3/moeda24px_final.txt, ouro em componentes, disco = mediana das 14 da mesa = 3230 px): mínimo 99,0% do disco e
  63 px (3,28%); em "tirar" e "talento" 100% / 64 px (3,33%) em todos os quadros; "desse" 99,3–100% / 3,33%; "dar" 99,8–99,9% / 3,33%. (r2: 23% e 1,25% de 66,70 até a entrega.)
- palavras-número nos tempos oficiais (r3/numeros_final.txt, discos.mjs): cinco 5 · dois 7 (5+2) · um 8 · cinco 5 · cinco 10 · dois 2 · dois 4 · um 1 · cinco 5 · cinco 10 ·
  dois 12 · dois 14 · insert 24 15 inteiros em 66,08/66,56/66,96/67,64/68,42/68,52/68,93 — iguais à r2 fora do insert 24.
- estado do insert 24 (r3/estado24b.txt, saltos24): maior passo por quadro 4,49% da largura (a mão do de um, 67,23); a moeda a 50 px do ponto de pega (IM 54); folga IC da
  mão do senhor ≥ 5,15 px até 66,93; menor folga das 10 contadas ao senhor no caminho 14,8 px.
- folhas: r3/folha_3s.png (a cada 3 s), r3/folha_cortes.png (1º e último quadro de cada plano), r3/insert24_palavras.png, r3/plano18.png.

## Falta
- revisão independente (r3).

## md5 (r3)
- main.js 881868ac9080e50b977442dce819519c
- mp4 93f1cfa5f45f236bb940b47f48d517c0
