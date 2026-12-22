# v171

História 190-fariseu-publicano-3d · Lucas 18,9-14 (o fariseu e o publicano) · áudio audio/batepapo/167_fariseu-e-publicano-lucas-18.mp3 (52,88 s; DUR 53,76)
Formato: `cena.js` + `lib/mundo3d.js` (cenário 3D, cartões 2D). Saída: video/v171/167_fariseu-e-publicano-lucas-18_cartoon.mp4
Scratch: ~/.cache/videos-biblia-chat/v171/ (pj.py/opt.py = projeção e busca de câmera; mede.mjs = AUDIT por plano; olha.mjs + olha.py = quadros PNG,
rosto×fundo, sombra, mapa ASCII; prof.mjs = profundidade; bracos.mjs = simulação dos caminhos dos braços; dips.py = regra 198; quem.mjs = o que há num ponto da tela)

## Tempos da narração
Conferidos com whisper-cli (medium, pt; scratch/whisper_medium.json): o JSON original bate com o whisper em toda a narração, inclusive no começo
(jesus 0,08 × 0,10; "aí" 5,28 × 5,18; "dois" 6,96 × 6,76; diferenças ≤ 0,3 s). NÃO estavam quebrados: usado o JSON original sem mudança.

## Etapa atual: conferencias (md5 do cena.js cb5470c49a5e76bfcdfd92a510261b7b)
- [x] cena.js com 22 planos e 3 lugares novos: ENCOSTA do monte das Oliveiras (fim de tarde: laje alta + degrau, mureta de pedra seca, oliveiras,
      Jerusalém pequena na névoa), ESCADARIA do sul do templo (15 degraus, muro de silhares, portas de Hulda, pórtico no alto) e PÁTIO do templo
      (colunata à esquerda, muro com beiral e sombra larga à direita, porta de Nicanor com meia-lua de degraus e folhas de bronze, santuário ao
      fundo, trombetas de oferta). Parábola no tom dourado com moldura (regra 59). Primeiro plano próprio de cada plano (pedras/capim; jarros/banco).
- [x] regras próprias em extras, cada uma com teste que FALHA no limite: PELE (orgulhoso nunca mais escuro que o humilde; teste peleLimite: fariseu
      0,11 de luminância abaixo do publicano), ARESTA (regra 109, < 2%; teste arestaLimite: coluna a 1,99%), LEVANTADO (regra 63, ≥ 15%; teste
      levantaLimite: 14,95%), MOEDAS (regra 32, dentro da boca da trombeta; teste moedaFora: raio + 1 mm = 17,1 cm > 17,0 cm). scratch/teste_*.txt
- [x] auditoria passo 1/30 (scratch/aud7.txt): exit 0, "OK: nenhum nomeado cortado ou bloqueado; planos conferidos", nenhum ✗.
- [x] render (tools/render.sh): 1080×1920, 30 fps, 1611 quadros, 53,70 s, AAC 53,68 s, decode sem erro. out/video.mp4 e o mp4 final mais novos que o cena.js.
- [x] med.mjs (scratch/med3.txt): OK, sem ✗; brilho máx 145,6; maior variação em 0,5 s = 27,4 (corte 07→08, 17,4 s). dips.py: 0 quedas isoladas.
- [x] folha: scratch/folha_v171.jpg (23 quadros). Medidas por quadro em scratch/olha_final.txt.
- [ ] teste do estranho com os olhos: o construtor NÃO conseguiu ver imagens (a sessão não abre arquivos do Mac); só números e mapa ASCII. Fica para o revisor.

## Planos (tempo, gatilho, lugar, o que se vê, alt pedido → medido no 1º quadro)
01 0,00–1,60 "Jesus … pessoal" · encosta · Jesus fala com a palma para cima; org1 no alto da laje (mão no alto do peito, queixo erguido), o pobre e a mulher embaixo · .25 → .27
02 1,60–5,28 "certo / olhando de cima" · encosta, câmera baixa · org1 e org2 no alto da laje (queixo erguido, braços cruzados/mão no peito) olham para baixo para o pobre · .25 → .30
03 5,28–6,96 "história" · encosta · close de Jesus abrindo as palmas · .40 → .58
04 6,96–9,16 "sobem / templo / orar" · escadaria (moldura) · fariseu na frente e publicano atrás subindo os degraus · .25 → .27
05a 9,16–10,04 "fariseu" · pátio · o fariseu entra de queixo erguido · .40 → .47
05b 10,04–11,24 "publicano" · pátio · o publicano para perto da entrada e baixa a cabeça · .40 → .51
06 11,24–14,76 "fica em pé, seguro de si" · pátio, câmera baixa · para diante da porta de Nicanor, mão no peito, queixo sobe · .40 → .46
07 14,76–17,72 "Deus, valeu … o resto" · pátio · braços abertos de palmas para cima, depois a palma para o lado · .40 → .62
08 17,72–20,60 "ladrão, injusto, adúltero" · pátio · a palma e o olhar dele para a mulher que ora ao fundo · .40 → .59
09 20,60–22,32 "esse publicano aí" · pátio, teleobjetiva · fariseu na frente gesticula para o publicano lá atrás, na sombra · .25 → .55/.27
10 22,32–26,24 "jejuo … dou dízimo" · pátio · mão no peito; pega moedas da bolsa e as deixa cair na trombeta de bronze · .38 → .42
11 26,24–28,84 "fica lá atrás" · pátio · o publicano sozinho na sombra do beiral · .30 → .32
12 28,84–30,32 "nem levanta os olhos" · pátio · close, cabeça baixa · .40 → .58
13 30,32–32,20 "bate no peito" · pátio, câmera baixa de lado · a mão bate no peito · .40 → .44
14 32,20–36,12 "misericórdia … pecador" · pátio · close, mão no peito, fala de cabeça baixa · .40 → .66
15 36,12–37,95 "Jesus vira e crava" · encosta · Jesus vira o olhar para os ouvintes e estende a palma · .40 → .50
16 37,95–40,88 "sai daqui justificado / esse publicano" · pátio · anda para a saída e a coluna de luz desce sobre ele (eixo 0,55 m atrás) · .30 → .30
17 40,88–41,96 "não o outro" · pátio · o fariseu de braços cruzados, queixo erguido, sem luz · .40 → .55
18 41,96–44,52 "se exalta cai" · encosta · org1 desce da laje e baixa a cabeça · .30 → .38
19 44,52–47,03 "se humilha é levantado" · encosta · o pobre sobe o degrau e a laje; o topo da cabeça sobe 16,5% da tela · .40 → .57/.48
20 47,03–50,12 "silêncio" · encosta, do lado · Jesus, org1 embaixo e o pobre no alto, quietos · .25 → .28
21 50,12–53,76 "comparação / oração" · encosta · org1 junta as mãos e ora; o pobre ao lado · .30 → .39

## Bloqueantes abertos
- nenhum conhecido pelas ferramentas. Ver "o que um revisor pode questionar" no relatório do construtor (jejuo sem imagem literal, primeiro plano
  fraco em 04/08/09/14/20/21, rosto do pobre mais escuro que o céu atrás, org2 sai depois do plano 02, céu laranja da parábola, imagens não vistas).

## Rodada 2 (construtor r2, 22/12) — PRONTA PARA REVISÃO · md5 do cena.js 2e1718866cbf58ebd7999107e69489c3
r1 reprovado (rev171/r1/relatorio.md, 4 bloqueantes). Cópia do cena.js da r1: scratch/v171/r2/cena_r1.js. Ferramentas e saídas da r2: scratch/v171/r2/.
### Bloqueantes da r1
1. Ouvintes que somem: TODOS os da encosta são desenhados em TODO plano da encosta, no seu lugar (função ouvintes()); as câmeras 01, 02, 03,
   15, 18, 19, 20, 21 foram escolhidas (r2/lay.mjs + opt3.mjs) com a regra: foco inteiro e com a altura mínima; cada um dos outros inteiro dentro
   ou inteiro fora (nada de fatia); cabeças separadas; ninguém tapando o foco; troncos longe das cabeças. Lugares: Jesus (-0,95; -0,35), org1 na
   laje (0,95; -0,55), org2 na laje (2,3; -0,8), o pobre (0,05; 0,45), a mulher p1 (-1,4; -1,3, atrás e à esquerda de Jesus). No 18 os DOIS
   orgulhosos descem (org1 pelo degrau, org2 por um 2º degrau novo, x 1,75..2,65) e ficam embaixo (2,0; 0,9) e (2,7; 0,4). O 20 é o plano final
   do lugar com os CINCO inteiros (Jesus 27%, org1 37%, pobre 31%, org2 e p1 dentro). Dentro/fora por plano (heads.json): 01 todos menos org2
   (fora à direita, x 1,32); 02 org1, org2, pobre (Jesus e p1 fora); 03 e 15 Jesus + p1 atrás (os outros fora à direita); 18 org1 e org2;
   19 só o pobre; 20 todos; 21 org1, org2, pobre. Auditoria sem FATIA, sem figurante coberto, sem mãos dadas, sem ARESTA.
2. Trocas de expressão: passa() troca de olhos abertos, com 'serenoN' (sem sobrancelha) no meio e sem piscada forçada (r2/expr.txt):
   16: triste → serenoN 38,97 → alegre 39,40; 18: sorrisoFalso/firme → serenoN 42,67 (fora das janelas) → abatido 44,13.
3. Gesto "tu": TU_D2 = ikFora(1, 586, 560), TU_E2 = ikFora(-1, 14, 560): o caminho do gesto() sobe com o cotovelo parado (35 px do ombro) e
   vai a v 535; a mão só passa de v 552 já a 286 px do meio (a conta Q pede < 200); no fim, 25 px acima da faixa do quadril (r2/caminho_tu.txt,
   quadro a quadro de 0,20 a 0,80 s; tira em r2/tira_tu_01.jpg). Plano 09: a câmera gira 0,35° para a mão ficar a ≥ 5% da borda.
4. Rosto do pobre no 19: câmera nova (−0,51; 2,03; 6,47 → 0,52; 1,66; 0,20; fov 31,5) e Jerusalém termina em x 21 (a muralha e as torres
   saíam atrás da cabeça); a oliveira de (5; −5,4) foi para (9; −6). Rosto 139 × fundo: 170/180/14 (44,63), 174/195/17 (levantado 45,83),
   176/202/21 (fim) — mediana/p90/desvio; na r1 era 200/204/46. Subida do topo da cabeça 16,46% (S.sobe).
### Outros pedidos
- plano 10 alt .40 (medido 42%); 08 a palma e o olhar vão para um GRUPO que ora (f1 em (−6; −7,2), f2 em (−4,4; −6,6)); 13 com três batidas
  (a mão sai ~50 px do peito e volta em 30,90 / 31,40 / 31,93 s; r2/tira_bate_13.jpg); 04 com dois vasos no canto de baixo (6,0 e 6,9 m).
- regra própria ARESTA: só conta cabeças DENTRO do quadro (agora quem está fora do quadro também é desenhado no seu lugar).
### Conferência (md5 2e1718866cbf58ebd7999107e69489c3)
- audit 1/30: exit 0, 0 ✗, "OK: nenhum nomeado cortado ou bloqueado" (r2/a2_audit.txt).
- testes (exit 1 nos quatro): peleLimite 160,05 < 160,16; arestaLimite 1,99%; levantaLimite 14,95%; moedaFora 17,1 > 17,0 cm (r2/a2_t_*.txt).
- render 1080×1920, 30 fps, 1611 quadros, 53,70 s, AAC 53,68 s; decode exit 0 (1611 lidos); med.mjs OK, brilho máx 145,6 (39,23 s), maior
  variação 26,5 (corte 07→08); dips 0 quedas. Folha: scratch/v171/folha_v171_r2.jpg (62 quadros). Medidas: r2/c_tabela.txt, r2/anel_final.txt.
- imagens NÃO vistas com os olhos (a sessão não abre arquivos do Mac).
Revisão r2: REPROVADO (3 bloqueantes) — rev171/r2/relatorio.md

## Rodada 3 (construtor r3, 22/12) — PRONTA PARA REVISÃO · md5 do cena.js 918b9c7b66ded20067811fc9f8b4a00c
r2 reprovado (rev171/r2/relatorio.md, 3 bloqueantes). Cópia do cena.js da r2: ~/.cache/videos-biblia-chat/v171/r3/cena_r2.js (md5 2e1718866cbf58ebd7999107e69489c3).
Ferramentas e saídas da r3: ~/.cache/videos-biblia-chat/v171/r3/ (ascii.mjs = mapa ASCII por raios; grid.mjs/sondalib.js = raios no centro/lados/topo/tronco/cintura de cada cabeça e anel 1,3–2 raios; scan19.mjs e scan20.mjs = varredura de câmeras
com o AUDIT; traj.mjs = topo da cabeça quadro a quadro; anel.py = anel no próprio mp4; patch18.py, patch19.py, patchExpr.py).
### Bloqueante 1 · plano 20 (47,03–50,13 s)
- Causa: a copa da oliveira de (6,6; 2,2) ficava entre a câmera e o org2; a da oliveira de (−12; −12) ficava atrás do cabelo do pobre. Essas duas árvores só aparecem no 20 (conferido por rumo/fov em todos os planos da encosta):
  (6,6; 2,2) → (11,5; 4,5) e (−12; −12) → (−14; 9) (as duas ficam fora do quadro de todos os planos; as outras quatro oliveiras não mudaram).
- Câmera nova do 20: (8,33; 4,20; 6,45) → (0,50; 1,60; −0,59), fov 29,0 (era (8,76; 3,66; 5,30) → (0,64; 1,60; −0,59), fov 29,4): escolhida em scan20.mjs (AUDIT sem erro, os cinco inteiros, Jesus xmin ≥ −0,95).
- Raios da câmera (grid.mjs, 48,0 s): centro, esquerda, direita, topo, tronco e cintura de CADA um dos cinco (Jesus, org1, org2, pobre, p1): o primeiro objeto atingido é o próprio cartão em todos os pontos ("livre", nada do cenário na frente).
  org2: rosto 182 (era 123, atrás da copa), fundo pedras da mureta. Pobre: fundo 178/185/7 (mediana/p90/desvio; era 57/156/59), anel de 1,3 a 2 raios: 70 raios no chão calmo ao longe e 2 no céu, 0 copa, 0 oliveira.
  No mp4: anel do pobre média 173, desvio 20,7 (anel.py; os pixels escuros do anel são o próprio cabelo/capuz do cartão).
- p1 separada do org1: cabeças a 172 px na horizontal (eram 7 px) e 365 px na vertical; p1 não é mais tapada pelo org1 (a auditoria acusava "FIGURANTE p1 meio escondido atrás de org1 (41%)" com uma câmera só girada; com esta câmera não acusa).
  Alt no 20: Jesus 26%, org1 34%, pobre 30%, mínimo pedido .25 (nada baixado).
### Bloqueante 2 · plano 19, fim (46,53–47,03 s)
- Em vez de mexer em Jerusalém (que precisa ler na névoa nos planos 01, 02, 03, 15, 18 e 21), a câmera do 19 olha mais para a direita da cidade: (−2,60; 2,03; 5,20) → (0,50; 1,66; 0,20), fov 30,0 (era (−0,51; 2,03; 6,47) → (0,52; 1,66; 0,20), fov 31,5). Jerusalém não mudou.
  Fundo da cabeça: só a colina distante e o céu. A varredura (scan19.mjs) exige: AUDIT sem erro nos 4 tempos do plano; só o pobre dentro; Jesus, org1, org2 e p1 TOTALMENTE fora (mãos e pontas dos cartões também, sem fatia); muralha, torres e monte do templo fora do quadro à esquerda; nenhuma copa de oliveira a menos de 2,6 raios da cabeça.
- Raios no anel de 1,3 / 1,65 / 2,0 raios de cabeça (grid.mjs), de 46,53 a 47,00 s (a cabeça está parada): 58 raios na colina (Plane #b09880) e 14 no céu, de 72; NENHUM em muralha, torre, casa, monte do templo ou copa. Mapa ASCII (ascii.mjs): sem nenhum "C" (cidade) no quadro.
  Rosto 139 × fundo 201/204/25 (mediana/p90/desvio; o desvio vem da linha diagonal da colina contra o céu, não de borda vertical). Cartão não clareado.
- Começo do 19 (44,55–45,40 s): fundo capim/colina 182/190/9 (era 171/180/14), calmo, rosto 139. O topo da cabeça sobe de 0,008 a 0,388 (ndc) = 19,0% da altura da tela (≥ 15%; S.sobe/LEVANTADO).
- Planos com cidade (01, 02, 03, 15, 18, 21): câmeras e Jerusalém intactas (a cidade lê atrás das cabeças em 01/15/18/21: raios do anel com muralha/torres).
### Bloqueante 3 · plano 18 e degraus
- Causa: hBanco(x, z) com degrau de 0,3 m suavizado em só 0,1 m de chão (≈ 1–2 quadros). Agora a ALTURA DOS PÉS é função do TEMPO: yDesce(D, t) soma, para cada degrau do caminho, 0,3 m com ease em DESCE_S = 0,40 s. Descida: começa quando o pé chega à borda (o pé nunca fica abaixo do degrau);
  subida: termina quando o pé chega em cima. degraus(pts, t0, dur) acha os degraus do caminho (descidas e subidas) automaticamente; G() aceita a altura do chão (yc) para a sombra de contato continuar no chão.
- Org2 também ganha a descida em KD2 (0,9 s em vez de 1,0 s) para chegar embaixo antes do corte.
- Medido quadro a quadro (traj.mjs, 30 fps, projeção da cena, mudança do topo da cabeça entre quadros, em % da altura da tela): plano 18 (41,97–44,52 s): org1 máx 0,75% (era 5,5% em 43,567 s), org2 máx 0,89% (era 4,8% em 43,80 s);
  plano 19 (44,53–47,03 s): pobre máx 1,37% (os dois degraus dele sobem em 0,4 s cada, 45,37–45,77 e 45,88–46,28 s). Os saltos do primeiro quadro de cada plano são cortes.
### Não bloqueantes (barato e sem risco)
- 16: serenoN em P('justificado') − 0,36 = 38,28 s e alegre em F('justificado') + 0,33 = 39,77 s (janela da palavra: 38,34–39,74 s): as duas trocas FORA da janela de ±0,3 s.
- 18: abatido em F('cai') + 0,37 = 44,85 s (janela de "cai": 43,62–44,78 s; o plano acaba em 44,52 s, então no 18 não aparece rosto abatido; no 19 e no 20 os dois orgulhosos já estão abatidos).
- 19: troca triste → alegre do pobre em F('levantado') + 0,45 = 46,77 s (era +0,35, 0,05 s depois da janela; agora 0,15 s).
### Conferência (md5 918b9c7b66ded20067811fc9f8b4a00c)
- audit 1/30 (r3/a3.txt): exit 0, 0 ✗, "OK: nenhum nomeado cortado ou bloqueado; planos conferidos".
- testes (exit 1 nos quatro, r3/a3_t_*.txt): peleLimite 160,05 < 160,16; arestaLimite 1,99%; levantaLimite 14,95%; moedaFora 17,1 > 17,0 cm. Nada afrouxado, nenhuma isenção, nenhum alt baixado.
- render (tools/render.sh): 1080×1920, 30 fps, 1611 quadros, 53,70 s, AAC 53,68 s; decode exit 0 (1611 lidos); mp4 13:08 mais novo que o cena.js 13:04 (r3/c_render.txt, c_probe.txt, c_decode.txt).
- med.mjs: OK, brilho máx 145,6 (39,23 s), maior variação em 0,5 s 26,5 (corte 07→08, 17,5 s); dips 0 quedas (r3/c_med.txt, c_dips.txt). Folha: r3/folha_v171_r3.jpg (54 quadros, um por segundo).
- imagens NÃO vistas com os olhos (a sessão não abre arquivos do Mac): tudo é medida, raio da câmera, mapa ASCII e pixels do mp4.
Revisão r3: REPROVADO (2 bloqueantes) — rev171/r3/relatorio.md

## Rodada 4 (construtor r4, 22/12)
r3 reprovado (rev171/r3/relatorio.md, 2 bloqueantes: copa/fundo atrás da cabeça do pobre no meio do 19; pés do pobre atrás da cabeça do org1 no 20).
- Um construtor r4 anterior foi cortado no meio e deixou o cena.js alterado (md5 e49f6945…, cópia em ~/.cache/videos-biblia-chat/v171/r4/cena_inicio_r4.js). Diff contra a r3 (918b9c7b…): oliveira (10,5; −9) → (24; −8); p1 (−1,4; −1,3) → (−1,9; −0,85); fim do org1 (2,0; 0,9) → (1,6; 1,18). As duas últimas mexem em 01/02/03/15/18/21 e não estavam conferidas: DESCARTADO. Recomecei da r3 (cena_r3.js) e mexo só no 19 e no 20.
- Ferramentas e saídas da r4: ~/.cache/videos-biblia-chat/v171/r4/ (olivas.mjs = em que planos cada oliveira entra; ring.mjs = anéis de raios 1,0–2,0 + rosto×fundo por quadro; quem.mjs = mapa ASCII; scan19b.mjs/scan20.mjs = varredura de câmeras).
- [em andamento] Bloqueante 1: a copa sai (oliveira (10,5; −9) → (22; −21), só entra no 19, longe da cabeça). Raios (ring19_a.txt): 0 copa em 44,53–47,00. MAS o rosto × fundo continua 141–155 em 46,00–46,33: o fundo escuro é o CÉU azul (L≈140), não só a copa. Falta a câmera do 19 pôr a cabeça contra a colina nesse trecho.
- [x] Bloqueante 1 (19), no código: oliveira (10,5; −9) → (22; −21) (olivas.mjs: só entra no quadro do 19, longe da cabeça; não entra em 01/02/03/15/18/20/21) e câmera do 19 (−2,60; 2,03; 5,20) fov 30 → (−2,80; 2,03; 5,80) fov 27 (mesmo alvo), escolhida em scan19b.mjs (AUDIT sem erro em 44,6/45,5/46,5/46,9; os outros 4 100% fora; cidade fora; rosto×fundo ≥ 30). ring19_c.txt (câmera no arquivo, 44,53–47,00 a cada quadro): 0 raios em copa, 0 em tronco, rosto 139 × fundo 181–202 (diferença mínima 42; em 45,5–46,5: 46–63). Na r3 o fundo de 46,00–46,33 era 141–155 também SEM a copa: era o céu azul alto (L≈140) atrás da cabeça.
- (retomada, 15h20) cena.js 16a0f57b… (org1 em (-0,1; -0,25), quebrava 18/19/21) guardado em r4/cena_16a0f57b.js e DESFEITO: o fim do org1 voltou a (2,0; 0,9). A câmera (-8,01; 5,40; -2,07) de scan20b_4 não serve: rosto do pobre 139 × fundo 132 (grid20_a.txt), exigido >= 30. Agora: busca analítica curta de câmera do 20 (busca20.mjs), depois AUDIT + raios.
- [x] Bloqueante 2 (20), no código (cena.js 1b7ec5944d3098989b2228de0e304d5b): câmera do 20 nova `[[5,53; 6,11; 17,04],[1,225; 1,35; −0,30],19,8]` (só o 20 usa) e, SÓ no 20, lugares próprios para Jesus (0,53; 0,73) e para a mulher p1 (−0,885; −2,21) (`DEP`, passado a `ouvintes(t,'depois',[],DEP)`). Pobre, org1 e org2 ficam onde estavam; o 21 continua com EN. Jesus e p1 estão fora do quadro no 18, no 19 e no 21, então a troca de lugar não aparece no corte.
  Primeiro plano do 20 com lista própria (IT_20, até 16 m da câmera): pedra no canto de baixo à esquerda; `perto()` ganhou dMax (padrão 7, os outros planos iguais).
  Medido em 47,1/48,6/50,1 s: AUDIT limpo; pé do pobre × cabeça do org1 278 px = 3,34 raios na horizontal (≥ 2,4); rosto do pobre 139 × fundo 172 (33); alt Jesus 0,261, org1 0,268, pobre 0,2508; 72/72 raios do anel do pobre no capim (0 copa).
  Tapado (tapa.mjs, pixels opacos): Jesus, org1 e org2 0%; pobre 5,9% (ombro de Jesus; os dois pés e a sombra aparecem no mapa quadro.mjs); p1 10,9% (ombro de Jesus). Nenhum cenário na frente de ninguém. Cabeças de Jesus e p1 não se tocam (261 px entre centros, raios 81+69).
- [em andamento] conferência completa (r4/a4.txt, r4/a4_t_*.txt, r4/c_*.txt).
- [x] auditoria completa 1/30 (r4/a4.txt): exit 0, 0 ✗. Quatro testes próprios: exit 1 nos quatro (r4/a4_t_*.txt).
- [em andamento] render + decode + med + dips + folha (r4/cadeia.sh → r4/c_*.txt, fim em r4/cadeia.fim).
- [x] render (tools/render.sh, r4/c_render.txt): 1080×1920, 30 fps, 1611 quadros, 53,70 s, AAC 53,68 s; decode exit 0 (1611 lidos); mp4 16:15 mais novo que o cena.js 16:03.
- [x] med.mjs OK (r4/c_med.txt); dips 0 quedas (r4/c_dips.txt); folha r4/folha_v171_r4.jpg (54 quadros).
- [x] anel do 19 com o cena.js final (r4/ring19_final.txt, 75 quadros, 44,53–47,00 s): 0 raios em copa, rosto 139 × fundo 181–202, diferença 42–63.
- [x] só o 19 e o 20 mudaram: mp4 r3 × r4 idênticos nos planos 01–17 (PSNR infinito nos 1260 quadros); 18 e 21 com o mesmo md5 dos pixels da cena em 42/43/43,6/44,4 e 50,2/51,6/53,5 s (r4/h_r3.txt × h_r4.txt).
- Para o revisor olhar: no 20 o ombro de Jesus cobre 5,9% do pobre (11% da faixa dos pés) e 10,9% da p1 (25% da faixa dos pés); Jesus e p1 estão em lugares diferentes dos planos abertos anteriores (a troca acontece fora do quadro); alt do pobre 0,2508, no limite de 0,25; tronco de oliveira ao lado da cabeça da p1 (figurante; a regra ARESTA passa).
- imagens NÃO vistas com os olhos (a sessão não abre arquivos do Mac): tudo é medida, raio da câmera, mapa ASCII e pixels.

PRONTA PARA REVISÃO · md5 do cena.js 1b7ec5944d3098989b2228de0e304d5b
Revisão r4: REPROVADO (5 bloqueantes) — rev171/r4/relatorio.md

## Rodada 5 (construtor r5)
r4 reprovada com 5 bloqueantes (rev171/r4/relatorio.md). Rascunhos em ~/.cache/videos-biblia-chat/v171/r5/ (cena_r4.js = ponto de partida).
- Etapa 1 (medir): silhuetas desenhadas dos cartões em masc.json, projeção em geo.mjs (repete os vãos do revisor: 01/03/15 Jesus × p1 = 0; 18 org1/org2 34; 20 org1/org2 33).
- Etapa 2 (lugares): Jesus fica no lugar de sempre; procura de UM lugar para a p1 válido do 01 ao 21 (lug.mjs). O DEP sai.
- Etapa 3 (código, retomada): em cena.js entraram as correções dos 5 itens. 09: `moldura(true)` fora do comentário. 04: câmera nova e os dois lado a lado. 08: f1/f2 separados. Jesus num lugar só do 01 ao 21; p1 em (-1,65; -1,1) do 01 ao 15 e em (-1,8; 0,1) do 18 ao 21 (EN2); DEP saiu. Câmeras novas em 01, 02, 03, 15 e 20; 18, 19 e 21 iguais. Regra CABEÇAS nos extras, com os testes `cabecasLimite` e `cabecasR4`.
- Etapa 4 (código, cena.js 91ccaec1…): valores finais de 02 (câmera nova + Jesus de braços abaixados, fora do quadro por 127 px), 03, 15 (p1 inteira, também pela caixa do cartão) e 08 (f1/f2 longe das colunas e da moldura; também em GT). Vãos na página real (v1.mjs): 01 18,4 · 02 42,0 · 03 34,5 · 04 46,5 · 08 17,7 · 15 30,1 · 20 26,6 px (mínimo exigido 10,8).
- [x] tapa.mjs em 01, 02, 03, 04, 08, 09, 15 e 20: caixas vazias, ninguém cobre rosto de ninguém; no 09 com moldura o fariseu perde 0,3% (sombra da moldura) e o publicano nada; no 20 os pés do pobre 0% cobertos.
- [x] anéis (r5/ring19.txt, 75 quadros): 19 com 0 copa, 0 tronco, rosto × fundo 42 a 63. No 20: 0 copa e 0 tronco nos anéis dos cinco (até 2 raios de cabeça); rosto × fundo pobre 19, p1 27, Jesus 47, org1 60, org2 63 (na r4 pobre 33, p1 5).
- [x] auditoria completa 1/30 (r5/aud2.txt): "OK: nenhum nomeado cortado ou bloqueado", 0 ✗.
- [x] primeira passada (cena.js 91ccaec1): 6 testes exit 1, render e conferência ok. A comparação com a r4 mostrou no 19 a SOMBRA da p1 (no lugar novo) entrando no canto de baixo, ao lado do pobre. Corrigido: no 19 a p1 (686 px fora do quadro) não é desenhada; a sombra saiu (px.mjs em 44,6/46/46,9). cena.js 910c7fc4.
- [x] segunda passada, com o cena.js final: auditoria completa 1/30 exit 0, 0 ✗ (r5/aud3.txt); 6 testes próprios exit 1, cada um pela mensagem certa (r5/a6_t_*.txt); render 1080×1920, 30 fps, 1611 quadros, 53,70 s, AAC 53,68 s; decode exit 0; med OK; 0 quedas; folha r5/folha_v171_r5.jpg; mp4 18:26:01, mais novo que o cena.js (18:25:04).
- [x] comparação r4 × r5 por plano (r5/psnr.txt, MSE máximo): mudaram só 01, 02, 03, 04, 08, 09, 15 e 20; nos outros o MSE fica entre 0 e 1,2 (no 19, 1,06: só uma sombra pequena que saiu da borda esquerda, y 1400–1440).
- [x] anel do 19 com o cena.js final: 75 quadros, 0 copa, 0 tronco, rosto × fundo 42 a 63.
- Para o revisor olhar: no 20 o rosto do pobre (139) contra o fundo (121) tem diferença 19 (na r4 era 33); sem copa nem tronco atrás. No 01 a p1 tem altura 0,263 (mínimo 0,25). No 08 o vão f1/f2 é 17,7 px.
- imagens NÃO vistas com os olhos: tudo é medida, projeção e pixels.

PRONTA PARA REVISÃO · md5 do cena.js 910c7fc46236f967f8b5a1785702b3bf
Revisão r5: APROVADO (0 bloqueantes; os 5 da r4 resolvidos; 8 não bloqueantes) — rev171/r5/relatorio.md
