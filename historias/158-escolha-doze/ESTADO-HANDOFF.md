# v161 · 158-escolha-doze (Lucas 6,12-16 — a escolha dos Doze) — estado do construtor

## 8º/9º construtor · correção da revisão r5 (22/12) — EM ANDAMENTO
Etapa 1 (estado real): main.js da história 0b6c9abc… (01:08) = 8º (TT endurecida: TT_ACIMA = TT_LAT = 1,0, caso novo totemAcima06); diff contra c3/bak8a: só p_audit158.js, p_teste158.js, testes.sh. Backup do estado ao assumir (9º): c3/bak8b/.
  AUDIT 1/30 com a TT nova sobre o main.js do 8º (c3/r8/base30.txt): 185 de 2163 quadros com TOTEM, só em 01 (hananias/fiel, fiel/vizinha, povo/homem, falador/homem, misael/falador) e 26 (judasI/andre, judasT/tiago). O 10b passa por pouco (João/Tiago |dx| = 1,007·ax, a 0,5 px).
Etapa 2 (buscas, c3/r8/): como a TT final é 1,0, as buscas rodam com folga (setup TT_LAT = TT_ACIMA = 1,1 ou 1,2: prob01g/prob26g/prob10g, opt.mjs com a AUDIT real como custo; o 01 inclui o 02 (3,9–5,2) porque o homem muda de lugar).
  01 e 26: achados com 0 erro a 1,1 (a folga de 10%); aplicados em p_pos158.js por c3/r8/patch8.py (GAL_8; DOZE26_8/GAL26_8/CAM26_8). main.js 1ff088bb…: AUDIT 1/30 com TT 1,0 = 0 erros em 2163 quadros; a 1,1 só o 10b (36 quadros). 10b em busca a 1,1 (c3/r8/prob10h.js: câmera com 7 graus de liberdade).
Etapa 3 (10º construtor, 22/12 ~05:00): 10b FORA do limite. Busca c3/r8/opt2.mjs + custo2.js (o custo do TOTEM agora é contínuo: folga = min(TT_LAT·ax − |dx|, pé abaixo do limite, pé acima do queixo)/15) sobre prob10h.js (câmera 7 gl + nove + três), semente = melhor do 9º com o ex/ez de Tiago deslocados (seed10n4 = ex −0,45, ez −0,12): custo 0 na iteração 129 (c3/r8/prob10n4.js.best.json). Aplicado em p_pos158.js por c3/r8/patch10.py (CAM10B_8, NOVE10_8, ESPERA10B_8; backup do estado antes em c3/bak10a/). AUDIT real com TT 1,1 (hx.mjs, vídeo inteiro 1/30): 0 erros em 2163 quadros. Folga mínima do totem no 10b (22,6 s): João/Tiago 1,14·ax, Tomé/Tiago 1,15·ax (antes 1,007). main.js novo 5b0295d4… (montar.py). Falta: audit 1/30 oficial, render, decode, testes, med/dips/ceu, difs, visall, folha.
Etapa 4 (10º, ~05:50): a 1ª busca parou no limiar (vão tome/judasI 10,75 px < 10,8 depois de arredondar a 3 casas): refeita com folga (vão dos doze ≥ 13 px no custo) = c3/r8/prob10p1.js.best.json; aplicada por patch10.py (prob10n4 depois prob10p1). main.js FINAL 6c91e0ee48fcaabe3c688348531e3a23 (cópia c3/main10_final.js). AUDIT 1/30 oficial (TT 1,0): OK, 0 erros (c3/audit10.txt; 10b: jesus 25%…). AUDIT com TT 1,1 no vídeo inteiro (hx, 2163 quadros): 0 erros. Totem no 10b (22,6 s): menor folga Tomé/Tiago 1,116·ax, Mateus/André 1,30, João/Tiago 1,34. Render iniciado (c3/render10.txt; espera a trava se ocupada).
Etapa 5 (10º, ~05:40): a cadeia sobre 6c91e0ee… (render d3da3499…, 0 NÃO FALHOU, 0 erros) acusou, no meu stress de folga, que o 26 estava a 4,1% da ARESTA (limite 4%): busca de novo (c3/r8/prob26q.js, ARESTA a 4,4% + TT 1,1; custo 0 na iteração 243) e aplicada com patch8.py 26. main.js FINAL ed46e0f9ac83e9a4c3d774c28c4895b2 (cópia c3/main10b_final.js): AUDIT TT 1,0 + ARESTA 4,4%: 0 erros em 2163; TT 1,1 + ARESTA 4,0%: 0. Cadeia refeita (logs c3/*10.txt; os de 6c91e0ee ficam em c3/*10a.txt). Resultados abaixo.
## 10º construtor · CADEIA FECHADA sobre main.js ed46e0f9ac83e9a4c3d774c28c4895b2 (22/12 ~05:30), pronto para a revisão r6
Nada commitado. montar.py refeito = mesmo md5 (cópia c3/main10b_final.js). Partes de antes: c3/bak10a/ (main.js 1ff088bb…).
- audit 1/30 (c3/audit10.txt, TT 1,0): OK, 0 erros; também 0 com TT 1,1 (hx, 2163 quadros) e 0 com a ARESTA a 4,4% (c3/r8/h). render (c3/render10.txt): 2162 quadros, 72,07/72,06 s → video/v161/157_escolha-dos-doze-apostolos_cartoon.mp4 md5 341d3888497bef775b5f9de8bc34f1eb. decode ffmpeg: 0 bytes, exit 0.
- testes.sh (c3/testes10.txt): 152 casos, 0 "NÃO FALHOU", naoCinto6 = 0. med158: máx 141,4 (66,97 s), maior variação em 0,5 s 19,4 (14,37 s); tools/med.mjs OK; dips []; ceu: céu medido 2045/2162, cinza 0, franja 0 (maior 564 px); difs: 28 cortes, 0 saltos isolados. visall (c3/visall10.txt, dump a cada 2 quadros): 0 amostras com alguém não desenhado no quadro. Folha: c3/folha8/folha8_0{1..4}.jpg (só mapas de cor/pixels, não vista a olho).
- Mudanças em relação à r5: 10b (CAM10B_8, NOVE10_8, ESPERA10B_8 — também mexe no 11 e no começo do 12), 01 e 26 (lugares/câmera do 26, GAL_8 do 01/02), TT endurecida a 1,0 (AUDIT). Menor folga do TOTEM por plano (razão a 1,0; c3/r8/ttall10.txt): 01 1,102; 02 1,646; 10b 1,116 (Tomé/Tiago 22,0 s); 26 1,121; demais ≥ 2,49. 10b: 12 contáveis (menor vão 13,0 px, limite 10,8; menor altura 5,8%), Jesus 25,4% (limite 25%), palma a ≥ 3,008% do cabelo desenhado (22,33 s), antebraço ≤ 24,2° do centro dos doze, palma a ≥ 10,8% de outro cartão.
- NÃO feito: densidade extra de figurantes no 01 (opcional).

## 7º construtor · fim da correção da revisão r4 (21–22/12) — CADEIA FECHADA, pronto para a revisão r5
Etapa: as partes da cópia (c3/r4/h) PASSADAS para a história (partes de antes em c3/bak7b: main.js 746ff458…); main.js 5decc60edb723cd7729a20e693d39122 (= o da cópia).
Ferramentas em c3/r4/s7/: hx.mjs (AUDIT real por quadro depois de um "setup" na página), opt.mjs/linha.mjs + custo.js (busca NA PÁGINA com a AUDIT real como custo),
prob01c/prob10/prob26.js, patch7.py, sol01/sol10/sol26.json. Estado ao começar (c3/r4/aud_c2.txt, cópia 2d144687…): 951 quadros com problema — 01 topo cinza (a câmera
12,8° do 6º), 02 MÃO na cabeça (lugares do 6º), 10b ARESTA (a borda da planície a 3,1–3,9% das cabeças dos nove) + cotovelo que troca de lado (22,23/23,00) + mão no quadril
(22,10–22,13), 12 cabeças de Pedro e André sem vão (−16 px), 26 TOTEM (544).
- 01: a câmera antiga (3,6 m, 9,1°, fov 36) NÃO comporta os doze figurantes sem TOTEM (a faixa atrás de Jesus é proibida pela E; quem fica entre ~1,4× e ~2,1× a distância de
  quem está na frente cai com os pés na cabeça dele). Câmera nova: 4,27 m, 7,6 m atrás de Jesus, 17,1° para baixo, fov 46,3 (céu no alto, topo não cinza); a galera em três
  profundidades (≈ 2,2 / 9–10 / 23–27 m atrás de Jesus). CAM01_8 ganhou o fov (camAt(...CAM01_8)).
- 10b: os nove e os três (ESPERA10B) ajustados e a câmera 9 cm mais alta (ARESTA ≥ 4%; o vão de Pedro/André no 12); a palma vai em ARCO em volta do ombro (o braço quase
  esticado até sair da faixa do quadril, o cotovelo sempre do mesmo lado: ikRamo s = 1), terminando em k = 0,85. A VIA do 6º saiu.
- 12: CAM_R4_8.c12dy (a altura do enq, 0,45 como antes) só virou parâmetro; YAW −20 como o 6º deixou.
- 26: câmera 4,11 m / −13,4° / fov 37,3 (CAM26_8 = [altura, inclinação, fov]) e lugares novos dos doze e da galera (DOZE26_8/GAL26_8).
- Testes herdados que o 25 e o 26 novos quebraram (e foram corrigidos nos CASOS, não na regra): brilhoCorte (o 25 virou close de Jesus com 95% da altura; escurecer só luz/céu não derrubava o brilho >30: agora o cartão escurece junto, 109→48 acusa) e dozeCoberto (o ponto fixo d 12, s 0,055 não cobria mais ninguém: agora 0,84 m na frente de Bartolomeu, o lugar novo).
- main.js FINAL f79724f1bc140819f95c8941777a1582 (montar.py refeito dá o mesmo; cópia em c3/main7_final.js). audit 1/30 sobre ele (c3/audit7.txt): OK, 0 erros. testes.sh 1ª rodada (c3/testes7.txt, antes dos 2 ajustes): 2 NÃO FALHOU (brilhoCorte, dozeCoberto) — refeitos abaixo.
- render (c3/render7.txt) iniciado 22/12 ~00:30 sobre o main.js final.
- CADEIA FECHADA sobre main.js f79724f1bc140819f95c8941777a1582 (montar.py refeito = igual). audit 1/30: 0 erros (c3/audit7.txt). render (c3/render7.txt): 2162 quadros, 72,07/72,06 s →
  video/v161/157_escolha-dos-doze-apostolos_cartoon.mp4 md5 b6e44778009d3e9adb7b70afcf695a9d. decode ffmpeg: 0 bytes, exit 0. testes.sh (c3/testes7.txt): 151 casos, 0 "NÃO FALHOU", naoCinto6 = 0.
  med158 (c3/med7.txt): brilho máx 141,4 (66,97 s), maior variação em 0,5 s 19,4 (14,37 s); tools/med.mjs OK; dips []; ceu: céu em 2045/2162, cinza 0, franja 0 (maior 564 px); difs: 28 cortes detectados, 0 saltos isolados.
  visall no vídeo inteiro (c3/visall7.txt, dump a cada 2 quadros, 2162 instantes): 0 amostras com alguém não desenhado no quadro. 10b (pr.mjs 1/30): palma a ≥ 3,178% do contorno desenhado (22,33 s), antebraço ≤ 24,05° do centro dos doze, palma a ≥ 7,7% de outro cartão. Folha: c3/folha7/folha7_0{1..4}.jpg (só por mapas de cor/amostra de pixels, não vista a olho).
- Cópia (c3/r4/s7/aud_h1.txt): audit 1/30 = "OK: nenhum nomeado cortado ou bloqueado; planos conferidos" (0 erros).

## 6º construtor · correção da revisão r4 (21/12) — EM ANDAMENTO
Etapa: correções em teste numa CÓPIA da história (~/.cache/videos-biblia-chat/v161/c3/r4/h, montar.py lá); as partes da história ainda são as do 5º (main.js 746ff458…, com as
regras TT/LG/MV-cabelo que ele começou). Cópia do estado que recebi em c3/bak7a/. Ferramentas em c3/r4/f/ (planos.mjs, visall4.mjs, s10r4.mjs, s26r4.mjs, s01r4.mjs, dump.mjs).
- B3 (lugares): lugar158 v2 (cada um no lugar que ocupa EM CADA plano, 01–30, os doze, Jesus e a galera); André na fila GX−0,75/1,05 (antes −0,45/0,45); câmeras de 12–19 e 25
  refeitas (CAM_R4_8). visall4 (vídeo inteiro, câmeras reais, grade 13×15): 0 amostras com alguém no quadro (antes 271). AUDIT de 12–30 sem erro de LUGAR.
- AUDIT (na cópia): TT (os DOIS pés do toon2 fora da faixa da cabeça da frente: |dx| ≥ ax e fora de [topo − 0,5·ay, queixo]; TT_ACIMA 0,5 = meia cabeça, como a meia
  largura; o caso medido no r4 — 0,36·ay — falha), LG (grade 5×6 do cartão, todos os planos, jesus + doze + galera), MV contra o contorno DESENHADO (cabelo por trás + cabeça
  superelipse + orelhas girados como o toon2; sem a folga de 20 u do 5º), MV-grupo (o antebraço a ≤ 30° do centro das cabeças dos doze, regra 173) e a AL de 139 ligada no 10b.
- 10b: busca c3/r4/f/s10r4.mjs (câmera, nove, três, alvo da palma) com as arestas das caixas de chão (regra 109) e a câmera do 12; os três passam a ESPERA10B durante o close do 10
  (fora do quadro). O caminho da palma vai por FORA (ESCOLHE10_8_VIA): a reta direta passava a 1,4–2,1% do cabelo na subida/descida.
- 01 e 26: buscas s01b.mjs / s26r4.mjs (TT). Em andamento.

## 5º construtor · correção da revisão r3 (21/12) — CADEIA FECHADA, pronto para a revisão r4
Etapa: conferências FEITAS sobre o main.js final (md5 276e9095d907e7e449269a2cb4b837a1; montar.py refeito dá o MESMO md5; cópia em c3/main6_final.js). Nada commitado. Logs c3/*6*.
- B1 (10 "do nada": Pedro some na borda): o lugar de ESPERA de Pedro saiu da borda. Novo ESPERA_8: Pedro (GX+0,069; 1,350), André (GX−0,698; 0,433), Tiago (GX−2,123; 1,018).
  O cartão INTEIRO de Pedro (u 60–540, v 129–975) fica em x ≤ −1,08 no 10 (20,30–21,95; a câmera do 10 é a de antes, Jesus 47–48%) e ≤ −1,41 no 11 (que voltou a ser
  centrado: o desvio de 0,2 m do r2 saiu). c3/ferr/visall.mjs (câmeras reais, c3/ferr/cams3.json): ninguém não desenhado no quadro de 08 a 18.
- B2 (10b: a palma na barra da túnica de Pedro): a palma agora é ESCOLHE10_8 = ikFora(−1, 100, 480) — erguida na diagonal para a esquerda, na altura do peito, no vão entre Jesus
  e Pedro, apontada para o grupo; o rosto sobe junto (ergue 0,08·palma). AUDIT nova MV (p_audit158): com _maoVerbo158 (o 10b inteiro, 21,95–23,15) o antebraço (5 pontos) e
  a palma (raio 70 u) a ≥ 3% da largura do contorno (u 110–490, v 120–990) de QUALQUER outro cartão; casos maoVerboToca (o alvo baixo u 40, v 450: 1,77%) e maoVerboLimite
  (Pedro trazido até 3,00%). Medido quadro a quadro (c3/ferr/mv10.mjs): menor 6,16% (Pedro, 22,40–22,86); 14,4% no repouso.
- Para caber tudo, a mesma busca (c3/ferr/s10x2.mjs) achou também o ângulo das câmeras de 08/09/12 (YAW_8: 08 −19,12°, 09 1,66°, 12 −7,03°; antes −6/13/−9) e, no 12,
  André anda DEPOIS de Pedro (PASSO12_8: Pedro 24,6–26,10, André 26,10–26,55, Tiago 24,6–25,52) — juntos as cabeças se cruzavam no meio do passo.
- audit 1/30 (c3/audit6.txt): 0 erros (10b: jesus[0.18,0.93] 26%; 08 jesus 26%, pedro 27–29%, andre 26–28%; 09 25–28%; 12 27–30%).
- render (c3/render6.txt): 2162 quadros, 72,07/72,06 s → video/v161 md5 5c589aedfbccb33acbf32ade77879208 (18:14). decode: 0 bytes, exit 0.
- testes.sh (c3/testes6.txt): 141 casos, 0 "NÃO FALHOU", naoCinto6 = 0.
- med158: máx 141,4 (66,97 s), maior variação em 0,5 s 19,4 (14,37 s); tools/med.mjs OK; dips []; ceu: céu medido 2126/2162, cinza 0, franja 0 (maior 564 px); difs: cortes nos
  tempos (21,97: 52,0; 23,17: 58,7), 0 saltos isolados. Sonda do 10b: 13 visíveis, 12 cabeças, menor vão 18,3 px (Filipe/Bartolomeu), menor altura 12,11%, Jesus 26,2%.
- Folha: c3/folha6/folha6_0{1..4}.jpg. Vista só por mapas de cor (ascii2): em 22,6 a palma fica no capim livre entre Jesus e Pedro.
- RISCOS: Jesus 26,2% no 10b (limite 25%) e a 3,5% da borda direita; 08 e 09 com ângulo bem diferente do r2 (−19° e 1,7°); a palma está na altura do peito de JESUS, que na tela
  cai na altura da cintura/peito de Pedro (não entre as cabeças de Pedro e André); MV usa um contorno retangular (maior que o desenho); folha não vista a olho.

## 5º construtor (21/12, correção da revisão r2) — CADEIA FECHADA, pronto para a revisão r3
Etapa: conferências FEITAS sobre o main.js final (md5 0dd7f8412a5348ae32e3cffede277f0c; montar.py refeito dá o MESMO md5). Nada commitado. Logs em ~/.cache/videos-biblia-chat/v161/c3/*5*.
- audit 1/30 (c3/audit5.txt): OK, 0 erros (10b: jesus[0.19,0.95] alt 27%; 11: jesus[-0.90,0.34] alt 66–68%). render (c3/render5.txt): 2162 quadros, vídeo 72,07 s / áudio 72,06 s
  → video/v161/157_escolha-dos-doze-apostolos_cartoon.mp4 md5 b8345800e5c7bfe81ac93b2287ab91d4 (17:34). decode ffmpeg: 0 bytes de erro, exit 0.
- testes.sh (c3/testes5.txt): 139 casos, 0 "NÃO FALHOU", naoCinto6 = 0 (novos: dozeOnze10, dozeVao10Limite).
- med (c3/med158.mjs → c3/med5.txt): brilho máx 141,4 (66,97 s), maior variação em 0,5 s 19,4 (14,37 s); tools/med.mjs: "OK: brilho e céu dentro das regras 15/23". dips: [].
  ceu: céu medido em 2126 de 2162 (os 36 do 10b não têm céu: câmera alta olhando o morro), faixas cinza 0, FRANJA 0 (maior 564 px em 13,87 s). difs (c3/difs5.txt): 30 cortes nos
  tempos (21,97: 51,7; 23,17: 59,1), 0 saltos isolados dentro de planos.
- Sonda do 10b (c3/ferr/sonda10.mjs) em 21,97/22,10/22,40/22,63/22,80/22,90/23,10: 13 cartões visíveis, os 12 com a cabeça medida, menor vão 21,8 px (Mateus/Tomé; limite 10,8),
  menor altura 10,37% (limite 3%), Jesus 26,6%, 0 erros.
- Folha de contato: c3/folha5/folha5_0{1..4}.jpg (a cada 3 s + os dois lados de cada corte + 22,2/22,5/22,75/22,95; quadros em c3/folha5/q/). Vista só por mapas de cor (ascii2).
Cópia das partes de antes em ~/.cache/videos-biblia-chat/v161/c3/bak5/ (main.js md5 6875e4fe…).
- Achado: com os três (Pedro, André, Tiago) na linha da fila (FILA − 0,2 m em x) NÃO existe câmera com Jesus ≥ 25% e os doze contáveis: as cabeças do cartão têm ~0,7 m e os três
  estão a 0,9–1,35 m em linha; de frente Jesus e os três não cabem (largura no plano de Jesus = 4,05 m com 25%); de qualquer outro ângulo as cabeças/mãos se encostam
  (c3/ferr/s10e–s10j.mjs: 0 soluções).
- B1 (plano 10): DIVIDIDO. 10 "do nada ele começa a" 20,30–21,95 (o close de antes, sem a palma); 10b "escolher doze," 21,95–23,15: câmera FIXA atrás e à direita de Jesus,
  no alto (CAM10B_8, fov 51,4), Jesus 27% à direita olhando para eles, a palma ABRE para eles 22,0–22,4 ("escolher" 22,10), aberta em "doze" (22,61–22,90), desce 22,86–23,13;
  os DOZE no mesmo quadro (os três nos lugares de espera, perplexos; os nove da fila morro abaixo na ordem da chamada, NOVE10_8), _doze158 ligado (DZ: 0 erro), _foco jesus,
  _alt 0,25 (plano novo de verbo; o 10 continua 0,40); o 11 começa em 23,15 com o alvo 0,2 m à direita (Pedro inteiro fora do close).
- Os três ESPERAM (08 → passo do "vem" no 12) em ESPERA_8 (Pedro 0,41 m, André 0,85 m e Tiago 0,47 m à frente/atrás do lugar na fila); no 12 cada um anda até a FILA no seu tempo
  (PASSO12_8, 0,62 m/s). Câmeras de 08/09/12 recalculadas pelo enq() (as mesmas regras). Busca: c3/ferr/s10u.mjs (recozimento: 10b + 08/09/12 com o enq portado), aplicada por
  c3/ferr/aplica10.py; conferência de quem não é desenhado e cairia no quadro: c3/ferr/visall.mjs (os nove fora de 08–18; os três fora do 11).
- Testes novos: dozeOnze10, dozeVao10Limite (bissecção: Tomé até Mateus, vão 10,80 px).
- NB1 (rampa na posição) NÃO feito: com a posição em rampa a velocidade cai abaixo de 0,5 m/s nas pontas enquanto a perna ainda anda, e a regra 10/53 do audit.mjs ("passo parado")
  acusa; resolver exigiria mexer na regra do motor (afrouxar). NB3 não feito.
- RISCOS para o revisor: (1) 10b com fov 51,4 e câmera alta (5,2 m), sem céu, ~20% de capim vazio embaixo; (2) Jesus a 26,6% (limite 25%) e a 2,5% da borda direita;
  (3) os três mudaram de lugar de espera no 08/09/12 (enquadramentos recalculados); (4) os nove aparecem pela 1ª vez no 10b fora da linha e só se alinham fora do quadro antes
  do 19; (5) no close do 10 ("do nada") o lugar de Pedro cai meio dentro da borda esquerda e ele não é desenhado — JÁ era assim na versão r2 (lugar antigo), não corrigido;
  (6) 11 com Jesus descentrado (x −0,90…0,34) para Pedro ficar fora; (7) a folha não foi vista a olho (só mapas de cor).

## 4º construtor (21/12, fim da cadeia da correção r1) — CADEIA FECHADA, pronto para a revisão r2
Etapa: conferências FEITAS sobre o main.js final (md5 6875e4feb355fd3ecdfd114e5273e1cc; montar.py refeito numa cópia dá o MESMO md5: partes = main.js). Nada commitado. Scratch: ~/.cache/videos-biblia-chat/v161/c3/.
- audit 1/30 (c3/audit.txt, 15:02–15:03, depois do main.js de 15:01:33): OK, 0 erros. render (c3/render.txt): 2162 quadros, vídeo 72,07 s / áudio 72,06 s → video/v161 (md5 ef8fc3a4d8ba8e51cb9a781bfb7ab78d, 15:07). testes.sh (c3/testes.txt, 15:07–15:10): 0 "NÃO FALHOU", naoCinto6 = 0.
- decode ffmpeg: 0 bytes de erro (exit 0). dips: []. ceu: 2162/2162 com céu medido, faixas cinza 0, branco estourado 0, FRANJA 0 de 2162 (maior 564 px em 13,87 s). med (c3/med158.mjs, cópia ajustada a 72 s): brilho máx 141,4 (66,97 s), maior variação em 0,5 s 19,4 (14,37 s). difs: 29 cortes nos tempos, 0 saltos isolados dentro de planos.
- Folha de contato: c3/folha/folha_parte_a{a,b,c,d}.jpg (a cada 3 s + os dois lados de cada corte; quadros em c3/folha/q/).

- med de tools/med.mjs também: "OK: brilho e céu dentro das regras 15/23". A med158 acusa a faixa 10–15% "cinza" em 0,00–3,87 s (plano 01): é a média da LINHA inteira (céu azul à esquerda + morro verde à direita, regra 172); o ceu.mjs, que mede só os pixels de céu, dá 0 faixas cinza e franja 0.
- Teste do estranho (sem ver a imagem: mapas de cor por quadro, c3/ascii.mjs): 01 = planície, morro verde, Jesus à frente e ~12 figurantes em três profundidades; 02 = Jesus e o homem, Jesus sai para a direita; 10 no "doze," (22,61) = SÓ Jesus de perto contra o céu; 26 no "doze" (57,99) = 3 grandes na frente + fileiras atrás na crista (DZ: 12 cabeças contáveis) e a galera pequena ao fundo.
- RISCOS para o revisor: (1) plano 10: "escolher doze," (22,61) mostra só Jesus — a regra 179 (a contagem vale NA palavra do número) pode ser cobrada também aqui; (2) a "galera enorme" do 01 são 12 figurantes, os do fundo pequenos; (3) o 26 corta 0,12 s antes de "doze" (57,87 → 57,99); (4) a galera do 26 fica a 32–40 m (bem pequena); (5) a folha de contato não foi vista a olho por este construtor (só medidas).

## 3º construtor (21/12, correção da revisão r1) — correções feitas (cadeia fechada pelo 4º)
Etapa: correções feitas nas partes (montar.py → main.js); faltam a cadeia inteira (audit 1/30, render, decode, testes, med/dips/ceu, folha). Nada commitado. Trabalho em ~/.cache/videos-biblia-chat/v161/c3/ (cópia das partes de antes em c3/bak).
- B2 (pose num quadro no passo): p_render158 `passoR(t, a, b, f, ph, lean)` — a amplitude da passada (sin(walk) = e·sin), o balanço e a inclinação de quem sobe saem de 0 e voltam a 0 com rampa suave (min(0,25 s, metade do trecho)); TODOS os passos (01, 02, 03, 08, 12, 17, 19–23 via chamado(), 29). AUDIT nova PS (p_audit158): passada ≤ 9 px/quadro, balanço ≤ 6 px, inclinação ≤ 1,5°; casos passoSemRampa, passoLimite (9,01), bobLimite (6,01), leanSalta, leanLimite (1,51).
- B3 (galera enorme no 01): 12 figurantes (MUITOS) seguindo Jesus, câmera fixa nova CAM01_8 (3,6 m, 9,1° p/ baixo), arranjo achado por busca (ferr/g01b.mjs) contra as regras de cabeça (R6), mão na cabeça (H3), rosto coberto, meio escondido (E), borda, 60%; o 02 com a MESMA câmera de antes (o homem no quadro, o resto inteiro fora). Sem os cartões das parábolas (servo/pai/f1/f2 ligam a moldura).
- B1 (os doze contáveis no 26): plano 26 refeito — câmera ao longo da crista (GX+28 → −x), os DOZE (3 na frente + 9 atrás, cada cabeça separada) e 9 da galera a 32–40 m, céu no alto. AUDIT nova DZ: os doze visíveis, cabeça inteira, altura ≥ 3%, vão entre cabeças ≥ 1%, rosto livre; casos dozeOnze, dozePequeno, dozePequenoLimite, dozeVaoLimite, dozeCoberto. O 10 NÃO mudou (só Jesus no "doze" de 22,61: ver a lista de riscos no relatório).
- Não bloqueante: piscada no último quadro do 30 tirada (blink false depois de 71,6 s). João no 29: não mexido.

## 2º construtor (histórico)
Estado (21/12, 2º construtor): conferências FEITAS sobre o main.js final (md5 1193b0f39227e7c4431a433f1a152d83): AUDIT 1/30 = 0 erros; render 13:3x (video/v161, md5 7f610bc68eb1af314346d3ede93da36e); decode 0 bytes de erro; testes.sh 127 casos + naoCinto6, 0 "NÃO FALHOU"; med (tools/med.mjs) OK; dips []; ceu: 0 faixas cinza, FRANJA 0 de 2162 (maior 580 px). Etapa: conferencias. Nada commitado. Logs e folhas em ~/.cache/videos-biblia-chat/v161/c2/.

Correções do 2º construtor:
- p_pos158.js: névoa de aurora158/manha158 e da tarde = '#c4d49c' (a de 123 "campos ao longe"): a azul-acinzentada deixava franja neutra colada ao céu (105 quadros acusando no ceu.mjs: fim do 07, fim do 10, 28 inteiro).
- p_render158.js (fim) + p_reset158.js: peça INTEIRA além da cúpula do céu (> 590 m da câmera) some no quadro e volta no seguinte (regra 198): as caixas de chão de 2000–2200 viravam retângulos chapados no horizonte do 03.
- p_lugares150.js (cópia desta história): sem a muralha da cidade de 150 (aparecia cortada na borda e lia como castelo ao lado de Jesus no 04–07/10).

- Áudio: `audio/batepapo/157_escolha-dos-doze-apostolos.mp3` (71,26 s). Tempos CONFERIDOS: `partes/corrigir_tempos.py` → `partes/tempos_158.json` → `partes/gerar_keys.py` → `keys.js` (do construtor anterior, mantidos).
- Base: 159-daniel-banquete (APROVADA, v156): partes p_*159 copiadas para cá (a 159 intacta); a montagem é a da 159 + as partes [158]. `python3 partes/montar.py` → `main.js`.
- Partes próprias: `p_head158.js`, `p_elenco158.js` (os onze apóstolos novos; Pedro e Jesus de 139), `p_lugares158.js` (a planície ao pé do monte, EX = 5600), `p_pos158.js`, `p_reset158.js`, `p_render158.js` (30 planos), `p_audit158.js` (JD, NM, TR, NT, SG), `p_teste158.js` (herdados remapeados + os [158]), `testes.sh`.
- Saída: `video/v161/157_escolha-dos-doze-apostolos_cartoon.mp4`.

## Decisões
- Deus nunca aparece: Jesus ORA (mãos postas ORA148, olhos fechados); a noite e o amanhecer só pelo céu (tarde → noiteL com estrelas só de brilho → aurora158 → manha158, a mesma família azul: regra 23).
- Os doze nomes: cada chamado dá UM passo à frente no próprio nome, sorri e olha para Jesus (fora do quadro, à direita); grupos 3/3/2/2/1 em planos separados.
- Judas: pele acima da mediana dos doze (JD), chamado igual aos outros; no "traidor" só o rosto sério que baixa e desvia (TR); nada de sombra, sorriso torto ou roupa escura.
- Estrelas: só o brilho (sem a esfera: a esfera branca com o brilho somado dava GLOW COM BORDA DURA de 130).
- Enquadramento dos planos de grupo por `enq()` (câmera fixa calculada só das posições: regra 198); a galera do 01 e o arranjo da fila foram achados por busca com 0 erro de AUDIT.

## Se continuar
`sh partes/testes.sh` (nenhum "NÃO FALHOU"; naoCinto6 = 0) → render.sh → med (cópia ajustada: vídeo de 72 s), dips, ceu → folha de contato.
