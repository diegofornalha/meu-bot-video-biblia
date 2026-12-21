# v167

Sabedoria 6,12-16, "sentada na tua porta" (história 166-sabedoria6, vídeo v167). Nada commitado.

## Estado: correção da revisão r1 FEITA, cadeia completa rodada, aguardando o REVISOR (r2)
- main.js md5 cf3bb5be492bcb155679000d2a088402 (montar.py não muda nada).
- mp4: video/v167/163_livro-da-sabedoria-6-12-16_cartoon.mp4, 21/12 14:44:53, md5 0610702d761f1b7712f1432e05826b17.
- Scratch: ~/.cache/videos-biblia-chat/v167/ (audit.txt, render.log, decode.txt, testes.txt, med.txt, cortes_med.txt, dips.txt, ceu.txt, folhas *.png).

## O que mudou na r1 (p_render166.js, p_audit166.js, p_teste166.js, p_pos166.js, testes.sh)
1. PEDRA (12): `um('buscador', …)` ANTES de `mS()` (as mãos lidas com o cartão já no lugar do 12). Regra PE nova: pedra fora da tela enquanto a segura = ERRO. Casos `pedraFora`/`pedraForaLimite` no 1º quadro do 12 (40,6667 s): acusam.
2. BRILHO do 13: poça em z 0,15 (0,4 m ATRÁS da vizinha, z 0,55). Regra MA nova (`mantoD166`: o manto não clareia > 12 com os brilhos, no mesmo quadro com e sem). No render real: manto +0 em 46,5–48,4 s. Casos `mantoLuz` (+15,9, a poça da r0 em z 0,9) e `mantoLuzLimite` (+12,0): acusam.
3. 12 sem rampa de dia: `amb166('noite166')` (11 noite → 12 noite → 13 anoitecer); comentários de 12/13 corrigidos. Corte 12→13 (quadro 1356, 45,20 s): 109,6 → 91,5 = 18,1 em 0,5 s (era 29,7).
Não bloqueantes: vaso do 01 dentro (câmera + borda MU também no 01); pedra cai 0,2 m à frente; contraluz do 15 quente e aparado entre cintura e olhos; mão do 11 ao lado da chama. NÃO feito: o 05 sem som.

## Números (main.js cf3bb5be…)
- audit 1/30: 0 ✗. render: 1608 quadros, vídeo 53,60 / áudio 53,60. decode: 0 linhas.
- testes.sh: 132 casos, 0 "NÃO FALHOU", naoCinto6 = 0.
- med: máx 133,3 (9,20 s); maior variação 0,5 s 21,3 (corte 04→05, 14,30 s); 12→13 18,1; 11→12 7,7.
- dips []. ceu: faixas cinza 0, branco estourado 0, franja neutra 0 de 1608.

## Para o revisor olhar
- 15: o contraluz ainda sai lavanda-claro sobre o céu azul (é a cor da chama a baixa opacidade somada ao azul), agora uma faixa atrás dos ombros até os olhos, nada acima da cabeça.
- 12: a pedra pousada fica à frente dos pés mas na tela encosta na barra dos pés.
- 11→12: a pedra não aparece no 11; surge no corte (já nas mãos no 1º quadro do 12).
- 05 ("chama") fraco sem som (não mexido).

## Bloqueantes abertos
Nenhum conhecido.
