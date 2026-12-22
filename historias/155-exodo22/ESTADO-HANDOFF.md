# v158 — Êxodo 22,20-26 (estrangeiro, viúva, órfão, pobre, penhor do manto)

Atualizado: 21/12 15:35 (construtor que retomou). Sem commit (a história não está no git).

## Estado atual (pronto para revisão)
- main.js md5 4e78cb0b1e97ca41fbb4a451e500b4a8 = md5 do render (retomada/final/md5_render.txt).
- Vídeo: ~/Desktop/vídeos/video/v158/154_livro-do-exodo-22-20-26_cartoon.mp4 (21/12 15:28; 1080×1920, 30 fps, 1829 quadros, 60,97 s; áudio 60,96 s).
- Relatórios em ~/.cache/videos-biblia-chat/v158/retomada/final: audit OK (0 erros, passo 1/30); decode 0 erros; testes.sh 113 casos, 0 "NÃO FALHOU",
  naoCinto6 = 0 e devolveAntes = 0; med (video-biblia/tools) e med155 (cópia para 60,96 s): brilho máx 168,6 @57,17, maior variação em 0,5 s 24,2;
  dips []; céu: 0 faixas cinza, 0 branco estourado, franja 0 quadros; saltos: 1 pico (22,63 s = a boca da viúva fecha no fim da fala triste, normal).
- Folha de contato nova (3 quadros por plano, do mp4 novo): retomada/final/folha_contato.jpg (+ folha/).

## O que mudou nesta retomada
- Os picos do saltos.txt em 22,33–22,43 s (plano 10) eram as MÃOS POSTAS passando do alvo: o gesto() de 077 gira o antebraço até v 535, para ~0,3 s e no fim
  CAI até v 565 em ~0,1 s. O mesmo no 24 (pobre) e no 25 (pobre baixa as mãos).
- partes/p_pos155.js: gestoOra155() = o mesmo caminho por dentro (cotovelo parado em v 570, o antebraço gira em volta dele), mas o giro termina na altura do ALVO
  (v 565) e leva 60% do gesto (q1 0,6): a subida dura ~0,33–0,4 s, só sobe, sem cruzar o meio. partes/p_render155.js usa gestoOra155(ORA155, …) nos planos 10, 24, 25.
- Backup do main.js e das partes anteriores: ~/.cache/videos-biblia-chat/v158/retomada/backup.

## Pendências / o que um revisor pode questionar
- 14 "agir com espada": nenhuma espada na tela (Moisés fala na luz) — escolha de conteúdo (sem violência); o verbo "agir" não aparece literalmente.
- 15 "casas viram do avesso": mostrado como nuvem/chuva sobre a casa do rico e ele virando o rosto; a casa não "vira".
- 12/13 "ira vai acender": nuvem escura + chuva (sem fogo); conferir se a nuvem lê como "ira" e não só como tempo ruim.
- O flag ora: true liga com kc > 0,15 (herdado de 148): desliga as checagens X/W12/M1/punhos de mãos juntas; nesse instante as mãos já estão juntas e altas (v ≈ 630→565).
- Planos de Moisés (03/07/14/23): fundo todo de capim, sem horizonte; a luz é um feixe amarelo vindo de fora do quadro (sem disco).

## Rodada 1 (reprovada) — CORRIGIDA (21/12 ~17:40, construtor r1fix)
- Scratch: ~/.cache/videos-biblia-chat/v158/r1fix (backup das partes e do main.js antigo 4e78cb0b… em r1fix/backup; patch/aplica1.py reaplica TUDO sobre o backup:
  pos_add.js, r12_13.js, r15.js, audit_add.js, teste_add.js). Relatórios finais em r1fix/final.
- B1 — CASA DO RICO (p_pos155.js, bloco [155 rev 1]): x = AX − 6,4, face em z −0,6 (fora do quadro de todos os outros planos; a oliveira da esquerda foi de AX − 9,5
  para AX − 12,5 em montar.py). Reboco ROSA-CORAL claro #ffe6da (branco puro dava franja neutra no ceu.mjs), rodapé de pedra, empena + abas de telha vermelha
  (cumeeira 2,9 m), porta de tábuas FECHADA à esquerda com TOLDO listrado vermelho/creme, janela com peitoril à direita, meio liso atrás do rico.
  O rico (RI) fica 5 m à frente do meio da fachada nos planos 12/13/15; no 09 ele continua na rua da viúva (RI9).
  12 "ira": câmera de frente a 2,2 m; a NUVEM (TEMP, NUV_SY 1,9, z RHZ − 9) entra desde o corte (24,25–24,62) e em "ira" (24,68) cobre ≥ 15% medida no pixel,
     inteira; ela chega cinza-escura e ESCURECE até o tom aprovado entre 24,7 e 25,3 ("a ira vai acender": emissiveIntensity 0,35 + 4,0 → 0,35).
  13 "pesada": câmera pela DIREITA e do ALTO (NB3); CHUVA155 (risquinhos azuis #3e5a96 com contorno) só nas faixas da porta e da janela; toldo balança.
     Do alto o céu sai do quadro: a nuvem não é desenhada no 13 (os casos IR herdados passaram para o 15).
  15 "avesso": casa INTEIRA, de frente; em "viram do avesso" (32,92–33,4) o VENTO VIRA o TOLDO para cima (ponta ≥ 15% da altura, medido) e ele tremula.
- AUDIT nova (p_audit155.js, auditoria155r1): IR2 (área/borda da nuvem no pixel, 12), IR3 (nuvem declarada tem pixel na tela), CS (área da casa ≥ 15%, inteira a ≥ 5%
  no 15, nunca no quadro de outro cartão — pixel), AV (ponta do toldo ≥ 15% da altura), CH (contraste da chuva à vista ≥ 40, chuva fora do círculo da cabeça),
  PX (poça da coluna155 ≥ 40 no pixel à frente dos pés de cada um). Casos (falha + limite exato) em p_teste155_proprios.js + testes.sh.
- NB1: luz do 11 desce 23,2–23,75 e a poça pousa 23,7–23,95 (o plano vai a 24,25): LZ/L1/PX rodam no 11.
- NB2: luzMenteFraca/Limite de volta (16, viúva) + pocaFraca/Limite (11) para a medida de pixel nova; poça com miolo mais claro (todas) e maior no 11/16 (POCA_VO) e no 25.
- NB4: ORA155 em v 530 (subida monotônica pelo gestoOra155). NB5: túnica do órfão #b5532c (era #e2a040).
- NB3: 12→13 resolvido (Δ ângulo 32°, de baixo/de frente → do alto/pela direita). 01→02 NÃO mexido: a tentativa (02 pelo outro lado) trouxe tronco/copa atrás
  das cabeças e povo2 cortado; voltou ao aprovado.
- NB6: não mexido (o catre já ocupa ~88% da largura; aproximar o cortaria).
- Testes herdados reajustados ao 13 novo (gerar_teste155.py): lente 40 nos cortes 12→13, jumpCut14 com k 0,862 (14%), fatia a partir do eixo da câmera,
  maoSalta no limite medido contra a câmera do quadro anterior.
- ESTADO FINAL (pronto para a revisão 2): main.js md5 5ee5ffd034b9184c62fc47fcdf6efea4 = md5 do render. Vídeo 21/12 17:39 (1080×1920, 30 fps, 1829 quadros,
  60,967 s; áudio 60,96 s). Relatórios em ~/.cache/videos-biblia-chat/v158/r1fix/final: audit 1/30 OK (0 erros); testes.sh 133 casos + 3 "precisa 0", 0 "NÃO FALHOU";
  decode 0 erros; med/med155 brilho máx 169,2, maior variação em 0,5 s 28,9 (24,17: o corte 11 → 12); dips []; céu 0 faixas cinza, franja 0 quadros; saltos 1 pico (22,63,
  a boca da viúva, o mesmo de antes). Folha de contato: final/folha_contato.jpg; medidas da casa/nuvem/toldo/chuva/poça: final/medidas_probe.txt.
- Perto do limiar (o revisor pode olhar): brilho do corte 11→12 28,9 (≤ 30); rico no 12 com 35,9–36,8% (_alt 0,35); nuvem no 12 com 16,1% (≥ 15%) e 3,6% da borda;
  chuva do 13 com mediana +45,9 (≥ 40); casa no 13 com 15,4–17,6% (≥ 15%); casa no 15 a 6,1–6,6% da borda (≥ 5%); toldo 16,7% (≥ 15%); rico no 15 com 26,5–26,9% (≥ 25%).

## Rodada 2 (reprovada: o corte 11 → 12 segurado pela nuvem CLAREADA) — EM CORREÇÃO (21/12, construtor r2fix)
- Scratch: ~/.cache/videos-biblia-chat/v158/r2fix. Backup das partes, do main.js (5ee5ffd0…), do handoff e do vídeo da rodada 2 em r2fix/backup.
  patch/aplica2.py + patch/trocas.py reaplicam TUDO sobre r2fix/backup/partes (depois: python3 partes/gerar_teste155.py; python3 partes/montar.py). Cópia de trabalho: r2fix/h.
- Etapa 1 (feita): NUV_CLARO/CARREGA12 fora (a nuvem no tom aprovado 0,35 desde o 1º quadro) e o emissive #6a4a40 da parede fora. Medida sem nada mais (stills do motor,
  108×192, janela de 15 quadros): 37,1 em 24,20 (11 = 167, 12 = 141 → 130) — igual à do revisor.
- Etapa 2 (em curso): o corte pela CÂMERA — 11 mais de lado e de baixo (a coluna ocupa menos: 167 → 149), 12 mais perto e mais baixo com a nuvem maior; 13 de cima
  e de frente (NB2), 15 mais perto e mais aberto (NB3), toldo 1,3 m (NB3), chuva na casa inteira e na frente (NB1).
- 18:40 (construtor r2fix, retomada): conferido no código — o main.js 17444cf7cbc13e13b7f1f9a238f90a71 sai IGUAL de patch/aplica2.py sobre r2fix/backup/partes
  (+ gerar_teste155.py + montar.py; cópia em r2fix/r3/rep) e tem a Etapa 2 inteira: 11 em camF(..., -38, -40, 6.0, 5.85, -0.6); 12 em (0, 1, 4.7, 4.55, 0.38, 47) com
  NUV12 [0, 0.60, 0.90] e NUV12_SY 1,75; 13 com A13 [RI x, 1.0, RI z − 2], Y13 [2, 1], D13 [6.0, 5.9], DY13 2,3, FOV13 50; 15 com A15 y 1,4, D15 [8.0, 7.85],
  DY15 1,02, FOV15 47; TOLDO_P 1,3; CH155 de RHX − 2,35 a RHX + 2,35 e z de RHZ + 0,3 a + 3,2 (90 pingos; o pingo cujo caminho passa perto de uma cabeça na tela
  não é desenhado). Sem NUV_CLARO/CARREGA12/emissive #6a4a40 (grep vazio); nuvemTom só no reset (0,35).
  O testes_h.txt de 18:29 tinha 2 "NÃO FALHOU" (chuvaFraca/Limite): a troca do caso (sem o contorno) entrou às 18:30 e ainda não rodou — roda agora na cadeia final.
  Medida do corte 11 → 12 com a nuvem no tom final (stills do motor, 23,60–25,40, 108×192, janela de 15 quadros): 23,4 em 24,10 (11 = 149–150; 12 = 137 → 126).
  Nuvem em "ira" (24,68): iraArea 18,12% (pixel), borda 3,46%; nuvem.py 18,0%; lum da nuvem 72 (66,70,91) em 24,67 e 71 em 25,40 (tom constante).
  Tentativas no 13 com a casa INTEIRA a ≥ 5% (r3/v/A–G: lente 53–64, D 5,4–7,2, altura 1,6–2,3): nenhuma dá casa a ≥ 5% da borda com o rico ≥ 30% com folga
  (melhor: F, rico 30,0% e casa a 4,7%) → o 13 fica como está (casa de frente, telhado com a cumeeira inteira, só as pontas lisas da parede/beiral aparadas).
- 18:50 cadeia sobre 17444cf… (r2fix/r3/final_17444cf): audit 1/30 OK 0 erros; testes.sh 0 "NÃO FALHOU" (chuvaFraca +6,7 e chuvaFracaLimite +39,7 agora acusam);
  render 18:47; decode 0; med/med155 máx 169,2, maior variação 25,8 @ 56,93 (não é o corte); dips []; MAS ceu.mjs: 15 faixas cinza em 24,60–25,07, faixa 25%,
  max−min 22–25, lum 65–68 = a BASE ESCURA da nuvem do 12 (com 90% da largura ela enchia a faixa inteira; antes da rua esfriar, 24,9–25,9, ela sai cinza-azulada).
- 19:00 correção do céu pela COMPOSIÇÃO (patch/trocas.py, linha do NUV12; o tom da nuvem continua 0,35, nada recolorido): NUV12 [0, 0.585, 0.86], NUV12_SY 1,95
  (era [0, 0.60, 0.90], 1,75). Variantes medidas (r3/v/J…S): esta dá nuvem 17,33% em "ira" (17,07% em 25,9), borda 2,77%, céu na faixa 25% max−min 30–32,
  corte 11 → 12 nos stills 22,7 @ 24,07 (11 = 149–150; 12 = 137 → 127). Novo main.js fa20c3a165b68566a8fb88d3ae70e3f2 (aplica2.py + gerar_teste155 + montar).
  Rodando a cadeia inteira de novo (r2fix/r3/final). O vídeo de 18:47 (17444cf…) fica superado.

## Rodada 3 (reprovada: jump cut 12 → 13 e corredor seco na chuva do 13/15) — CORRIGIDA (21/12, construtor r3fix)
- Scratch: ~/.cache/videos-biblia-chat/v158/r3fix. Backup das partes, do main.js (fa20c3a165b68566a8fb88d3ae70e3f2) e do handoff da r3 em r3fix/backup.
  patch/aplica3.py (+ bloco12.js, chuva.js, chuvafn.js, gerar_add.py) reaplica TUDO sobre r3fix/backup/partes: `python3 r3fix/patch/aplica3.py <história>`; depois
  `python3 partes/gerar_teste155.py; python3 partes/montar.py`.
- B1 (escolha: o MOVIMENTO CONTÍNUO, a decisão do maestro): o 12 e o 13 viram UM plano '12 ira' (24,25–28,53), sem o corte de 26,00 (CORTES em montar.py). Até 26,00 a câmera é a do 12
  da r3 (a nuvem em "ira" igual); de 26,00 a 28,53 uma grua suave (sm) até o enquadramento do FIM do 13 da r3 (A13, yaw 1, D 5,9, DY 2,3, lente 50). A nuvem fica parada no céu
  (posta com a câmera de 26,00) e sai por cima; IR declarada enquanto o meio dela está no quadro. _alt 0,35 até 26,00 e 0,30 depois (os mesmos da r3). Os testes herdados de CORTE com a
  mesma pessoa (11 casos) passam do 12 → 13 para o 17 → 18 (o jovem, 40,22 s); os do corpo sozinho (rico) ficam no '12' (27,x).
- B2: chuva155 não esconde mais pingo inteiro: recorta por pingo e por quadro só o trecho dentro do círculo da cabeça (raio da CH + 0,6% da largura), com um pingo-gêmeo para o pedaço
  de baixo; a chuva nasce a 6,2 m (acima do quadro) e vai de RHZ + 0,3 até 0,6 m à FRENTE do rico (300 pingos). CH da auditoria mede o risco inteiro (segmento na tela).
- Etapa 1 (em curso): patch escrito; falta rodar aplica3 → gerar → montar → audit, medir, ajustar K14_3/JC_DD3 dos testes de corte, render e cadeia.
- Etapa 2 (21/12 ~20:40): ajustes medidos (sondas em r3fix/ferr: probe.mjs, ev_*.txt). A grua até o 13 da r3 fazia a ARESTA do rodapé e o chão cruzarem a cabeça do rico
  (regra 109) → o movimento virou um DOLLY de 0,4 m no mesmo eixo (26,00–28,53): rico 41% → 45%, a cabeça sempre contra o meio liso da parede, a nuvem inteira no alto.
  IR2 (≥ 15%) vale até 26,00 ("ira"/"acender"); depois a IR de presença (nuvem à vista, perto do rico). A chuva começa em 26,00, nasce na linha do telhado acima de cada pingo
  (empena/abas + 0,1 m), 100 pingos de RHZ + 0,3 a RHZ + 2,4; o recorte junto da cabeça soma o círculo da CH, a caixa do VÃO ESCURO (+2,5% L) e a elipse de cima da A13 (+5,5% L),
  e a caixa do pedaço na tela fica a ≥ 2% da caixa da cabeça (os pingos escuros entram na A13/VÃO). A CH da cabeça roda com QUALQUER pingo na tela; o contraste a partir de 26,55.
  Testes de corte no 17 → 18: K14_3 0,862 (14%), JC_DD3 −0,22 (deslocamento 12%). Sondas: 12 e 15 sem erro, chuva med 66–80 (n 59–91).
- Etapa 3: a cadeia sobre d8e8aa30… deu audit com 15 quadros de BRILHO no corte 12 → 14 (112 → 142 = 30, o dolly para a FRENTE escurecia o fim do 12; o 14 é aprovado,
  não se mexe nele). Sondado (r3fix/ferr/ev_lum.txt, var.sh): parada 113,6; para trás 0,6 m 116,2 (rico 36,8%, nuvem inteira); para trás 1,2 m 118,1 (rico < 35%);
  baixar o alvo cortava a nuvem. Escolhido: dolly para TRÁS 0,6 m (DOL12 = −0,6). Testes da d8e8aa30 até peleServo: 0 "NÃO FALHOU" (parcial em r3fix/final_d8e8aa30_parcial).
- Etapa 4 (feita, 21/12 20:50): cadeia inteira sobre 1745ade629f5c5b604192c1e9f70400f em r3fix/final_1745ade6: audit 0 erros; testes 0 "NÃO FALHOU"; render 20:36;
  decode 0; med/med155 máx 169,2, maior variação 26,0–26,1 @ 28,30 (o corte 12 → 14); dips []; céu 0 faixas cinza; saltos 1 pico (22,63, o mesmo). Versão VÁLIDA de reserva
  (patch: r3fix/patch/*_v1.*). Mapa da chuva só com pingos ATRÁS do rico: halo seco pequeno junto da cabeça (a caixa do VÃO/A13).
- Etapa 5 (em curso): + 16 pingos NA FRENTE e dos lados do rico (z RI + 0,15 a RI + 1,1, mais finos, nascendo a 4,5 m, acima do quadro), com só o círculo da CH recortado
  (o VÃO/A13 não valem na frente do cartão, como na auditoria) — "chuva sobre o rico". Sonda a 1/30 de 26,0 a 33,98: 0 erros; casa mín. 15,32% (30,73); chuva med 61–78;
  rico 12 ≥ 36,8%; brilho do fim do 12 115,5 (14 = 141,7). main.js 81bc8d834b010e1f4efc403304abe690.
- ESTADO FINAL (pronto para a revisão 4): main.js 81bc8d834b010e1f4efc403304abe690 = md5 do render (r3fix/final/md5_render.txt e md5_depois_render.txt).
  Vídeo 21/12 21:07 (1080×1920, 30 fps, 1829 quadros, 60,967 s; áudio 60,96 s). Relatórios em ~/.cache/videos-biblia-chat/v158/r3fix/final: audit 1/30 OK (0 erros, 24 planos:
  o 12 vai de 24,27 a 28,53); testes.sh 135 casos, 0 "NÃO FALHOU" (naoCinto6/devolveAntes/iraAntes = 0); decode 0 erros; med/med155 brilho máx 169,2, maior variação em 0,5 s
  27,3 @ 28,10 (a janela do corte 12 → 14: fim do 12 ~115, o 14 ~142); dips []; céu 0 faixas cinza, 0 estourado, franja 0 quadros (maior 762 px); saltos: 1 pico (22,63, a
  boca da viúva, o mesmo de sempre); cortes reais com diferença ≥ 14,6 (o 21,73 e o 37,23 são o artefato do quadro depois do corte, como na r3).
  Medidas: nuvem em "ira" 17,3% (IR2, igual à r3: o 12 até 26,00 é o mesmo), borda 2,7%; câmera 26,00–28,53: posição (793,68; 2,04; 8,95) → (793,69; 2,09; 9,55), direção
  constante (−0,017; −0,083; −0,996), lente 47, pico 0,36 m/s; rico 41,4% (26,0) → 36,8% (28,5); casa no 12 20–28%; chuva no 12 e no 15: 116 pingos (100 atrás do rico, 16 na
  frente), desenhados 102–110 depois de chegar, recortados junto da cabeça 8–16, escondidos inteiros 5–14 (4–12%, só dentro da zona da cabeça), contraste med 61–78;
  casa no 15 mín. 15,32% (30,73), borda 5,98–6,58%. Sondas: r3fix/ferr (probe.mjs, probe2.mjs, ev_*.txt), r3fix/ferr/chuva_stats_v2.txt, r3fix/ferr/v2_probe.txt.
