# v186

História 183-nicodemos-cenario3d · João 3,1-21 (Nicodemos vem de noite) · áudio 182_encontro-jesus-nicodemos.mp3 (64,88 s; DUR 65,68)
Formato: `cena.js` + `lib/mundo3d.js` (cenário 3D, cartões 2D). Saída: video/v186/182_encontro-jesus-nicodemos_cartoon.mp4
Scratch: ~/.cache/videos-biblia-chat/v186/ (mede.mjs = brilho, rosto×fundo, sombra dos cartões, profundidade; sombra.mjs; pj.py = projeção para desenhar planos; resumo.py = resumo da auditoria)

## Etapa atual: render (md5 do cena.js a4e9b53daefce15b979c475cae6db800)
- [x] leitura completa; pasta com index.html e _timestamps.json
- [x] cena.js com 23 planos e 4 lugares novos: pórtico do templo ao pôr do sol (por dentro, a parede na sombra atrás das cabeças),
      ruela em degraus à noite, terraço à noite (lamparina num banquinho que projeta sombra, bacia de água, parreira com varal, cidade e lua),
      lembrança dourada do deserto com moldura (Moisés ergue a haste com a serpente de bronze pela corda)
- [x] regras próprias em extras: (1) aresta vertical (coluna, poste, batente, haste, coluna de luz) a < 2% do topo da cabeça;
      (2) fonte de luz (lamparina, nicho, lua) a < 2,2 raios de cabeça do rosto. Testes: arestaCabeca, arestaLimite (1,75%), luzCabeca (2,1 raios)
- [x] auditoria passo 0,25: TOTAL 0 (última rodada por trechos); os 3 testes FALHAM como devem (arestaCabeca 0,0%; arestaLimite 1,7–1,8%; luzCabeca 2,10 raios)
- [x] auditoria passo 1/30: OK, TOTAL 0 (scratch/aud_final3.txt). Rodadas anteriores pegaram: mãos juntas no caminho do gesto (transições encurtadas para 0,3 s), mão no quadril (ESPANTO1 e LIVRE2 mais altos; Jesus leva a mão à água pelo gesto() e ela fica lá), ombro em T, passo parado no 1º quadro.
- [x] testes refeitos com o cena.js final: arestaCabeca 0,0% · arestaLimite 1,7–1,8% · luzCabeca 2,10 raios — os três FALHAM
- [x] render: out/video.mp4 (03:51) é mais novo que o cena.js (03:42, md5 a4e9b53d...) ; saída final video/v186/182_encontro-jesus-nicodemos_cartoon.mp4 (03:56) feita pelo render.sh: 1080x1920 30 fps, 1968 quadros, 65,6 s (áudio 64,8 + 0,8 de respiro), AAC presente (volume médio -24,2 dB, igual ao mp3). Decode ffmpeg sem erro.
- [x] med.mjs (scratch med6.txt): brilho máx 108,7; maior variação em 0,5 s = 25,7 (<=30); 0 quadros > 215. UNICO aviso: 'céu cinza' faixas 0-20% em 17,83-18,50 s (plano 06) e 44,0-45,0 s (plano 15): 83 quadros. Diagnostico: FALSO POSITIVO da máscara: o céu real é azul (8,14,112 a 15,20,128); o 'cinza' (~100,93,110) é o bloco do monte do templo (bloco 9x15 m, creme sob a luz da noite) atrás da cabeça, com borda dura e rim claro; a inundação da máscara vaza por essa borda nesses quadros. Nenhum céu cinza de verdade.
- [x] folha de contato: scratch/folha_v186.jpg (23 quadros, um por plano, node tools/folha.mjs --tempos ...)
- [ ] teste do estranho: NAO foi possível olhar as imagens (a sessão do construtor não vê arquivos do Mac); só números. O revisor precisa olhar a folha e o vídeo.

## Medidas (mede.mjs, meio de cada plano) — última rodada
- rosto sempre mais claro que o fundo atrás da cabeça (ex.: terraço 145–156 contra 33–82); g1 (pele escura) 98 contra 72
- sombra dos cartões no chão: terraço 3–11% da tela (Δ15–44), deserto ~23%, ruela 0,4–0,9% (gente pequena no plano aberto)

## Problemas / decisões
- regra 81: expressão igual nos dois lados do corte (N confuso em 07→08; Jesus calmo em 09→10; N muda para abatido DENTRO do plano 15, fora da janela da palavra 'sabe').
- regra 94: faixas sem textura no máximo 10% da altura (piso do terraço trocado para lajes).
- luz de lado na ruela deixava a sombra do cartão em fio (cartão de frente para a câmera): a lua vem de trás e alta.
- pórtico com duas fileiras de colunas punha coluna atrás de cabeça em qualquer enquadramento: ficou uma fileira e a cena foi para dentro do pórtico.

## Revisão independente, rodada 1 (22/12): REPROVADO (cena.js md5 a4e9b53d... conferido)
Refeito por mim (scratch rev/): decode OK (1080x1920, 30 fps, 65,6 s, AAC); audit 1/30 sem erro; os 3 testes FALHAM (arestaCabeca 0,0% · arestaLimite 1,7% · luzCabeca 2,10 raios); med.mjs: brilho máx 108,7, salto máx 25,7 (OK) MAS 6 linhas ✗ "céu cinza" (TOTAL: 83 problemas).
BLOQUEANTE 1 — med.mjs com ✗ (plano 06, 17,83-18,50 s; plano 15, 43,9-45,0 s). Diagnóstico confirmado: NÃO é céu. O céu real é azul-marinho (6,15,114 → 15,20,128; lum ~24-30, abaixo do limiar de "tinta" 45 da máscara, por isso nem entra nela). A máscara entra pelo topo do quadro pelo bloco do monte do templo (cinza-lilás ~100,93,110, spread 17), que ocupa ~30% da metade de cima (faixa 0-10%: 27-30% de pixels cinza) atrás da cabeça de Jesus (06) e de Nicodemos (15). O guia exige "med.mjs sem ✗" e não tem isenção: justificar não basta. Corrigir sem afrouxar (sem mexer no med, no limiar nem escurecer): tirar o bloco do topo do quadro nesses planos (câmera/foco para outro ponto da cidade) OU pôr o monte na névoa de verdade (fog mais denso / fn menor no clima NOITE do terraço, como pede a regra 2 "fundo atrás na névoa") e esquentar com a luz da cidade, até o rim duro sumir. Medir de novo: o plano 07 (t=20 s) tem 20% de cinza na metade de cima e o 44,3 s tem 32%: conferir também.
Não bloqueantes: sombra no chão pequena nos planos 03 (0,41% da tela) e 23 (0,82%); g1 no plano 23 com rosto 96 contra fundo 71 (p95 90), pouca folga; casos de teste a 1,75% (limite 2%) e 2,10 raios (limite 2,2): não exatamente no limite.
NÃO verificável: imagens (folha, quadros) — só medidas; teste do estranho, jump cut, olho, cenário fatiado e a leitura do cinza como "tijolo" ou "céu" a olho ficam sem confirmação visual. Etapa não alterada (já estava em revisao).

## Rodada 2 (correção do bloqueante do revisor: céu cinza do med.mjs, planos 06/07/15)
- Causa: bloco do monte do templo (46x12x30 + templo 15 m de altura) atrás da cabeça no terraço, borda dura, cinza-lilás ~100,93,110, que a máscara de céu confundia. Fotos antes: cena_pre_fix.js no scratch.
- Correção no cena.js (md5 agora d5078e46ee2152d7a4ebd37801320560): (a) NOITE_T = NOITE com fn 12 / ff 85 (monte e cidade na névoa) em todos os planos do terraço; (b) monte baixo (altura 8 em vez de 12) e templo mais baixo (5 em vez de 15; ouro e 3 brilhos do templo acompanham), ficam no horizonte da cidade. Câmeras e enquadramentos NÃO mudaram. med.mjs/limiar intocados.
- Bloco de borda dura acima das cabeças (topo do quadro): plano 06 de 44% para 12%, 07 de 28% para 11%, 15 de 46% para 21%.
- [x] auditoria passo 1/30: TOTAL 0 (aud_fix1.txt, 0 ✗). Os 3 testes continuam FALHANDO: arestaCabeca 0,0% · arestaLimite 1,7% · luzCabeca 2,10 raios.
- [x] re-render (render.sh, 93 s) -> video/v186/182_encontro-jesus-nicodemos_cartoon.mp4: 1080x1920, 65,6 s, áudio 65,6 s, decode sem erro.
- [x] med.mjs (med7.txt): OK, sem ✗. Brilho máx 108,7; maior variação 26,1 em 0,5 s (<=30).
- [x] folha de contato refeita: scratch/folha_v186.jpg. Teste do estranho: o construtor não vê imagens, fica para o revisor olhar.

## Revisão independente, rodada 2 (22/12): APROVADO (cena.js md5 d5078e46... conferido; diff contra cena_pre_fix.js = só NOITE_T, monte 12->8, templo 15->5, ouro/brilhos mais baixos)
Refeito por mim (scratch rev/r2/): decode ffmpeg sem erro (h264 1080x1920 30 fps 1968 quadros 65,6 s, AAC 65,6 s); audit 1/30: OK, exit 0, 0 ✗; os 3 testes FALHAM (arestaCabeca 0,0% · arestaLimite 1,7-1,8% · luzCabeca 2,10 raios; 112/112/81 quadros); med.mjs no mp4: "OK: brilho e céu dentro das regras 15/23", brilho máx 108,7, maior salto 26,1 em 0,5 s (<=30), 0 ✗ (as 6 linhas de céu cinza sumiram).
Céu cinza: faixa 0-10% do topo agora 0,0% de pixel cinza em 17,2/17,9/18,3/20,5/44,0/44,3/44,9 s (antes 27-30%). Causa real do verde: o céu é azul-marinho (8,14,112 -> 19,22,131); atrás das cabeças fica a névoa lisa (42,51,112, lum 54, spread 70: azul, não cinza) e não há mais bloco de borda dura no topo. Nada de limiar/med/câmera tocado (diff conferido). Obs.: a máscara do med.mjs nem pega este céu (lum<45) - o ✓ vem de o bloco ter saído, não de a máscara medir o céu; conferi por fora com cinza_area.mjs.
Brilho/rosto×fundo (mede.mjs, meio de cada plano): rosto sempre mais claro que o fundo (terraço 145-156 contra 32-62, p95 <=100); plano 01 160/57 (p95 126), 02 165/115 (p95 136), 23 g1 96/71 (p95 90). Sombra no chão em todos os planos (Δ15-50 de luminância; 0,4% a 24% da tela). Profundidade em todos (perto 14-128, meio 135-532, longe/céu >0 nos planos 03-22; 01/02 interior do pórtico e 23 sem longe, como antes).
Regressão da correção: névoa NOITE_T deixa 14-15% do quadro na cor lisa da névoa (planos 04, 06, 07, 14, 16, 19, 21, 22; linhas >50% névoa <=17,7% da altura, regra 94 pede <35%), cidade/monte ainda aparecem nas faixas de baixo; sem contorno de tinta no cenário (nenhum outline em cena.js); lugares port/rua/ter/des são próprios (o deserto é de pedra/tendas/haste, não as dunas do 182).
Não bloqueantes (já eram da rodada 1): sombra pequena em 03 (0,41% da tela) e 23 (0,82%); g1 no 23 com pouca folga (96 contra p95 90); casos de teste a 1,75% (limite 2%) e 2,10 raios (limite 2,2) não estão exatamente no limite; o fundo liso da névoa atrás das cabeças nos planos 06/07/16 é calmo demais? (só a olho dá para dizer).
NÃO verificável: imagens (folha_v186.jpg e quadros ficam no Mac e eu não baixo nada); só medidas e miniatura em texto (ASCII) dos planos 06 e 15, onde a cabeça aparece sobre névoa lisa e céu, sem bloco duro. Teste do estranho, jump cut, olho, cenário fatiado, leitura do monte/templo baixos a olho e sincronia fina ficam sem confirmação visual. pronto.sh commit NÃO rodado.
