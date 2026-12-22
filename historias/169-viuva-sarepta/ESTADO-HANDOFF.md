# v170
História: 1 Reis 17 — Elias e a viúva de Sarepta. Áudio: audio/batepapo/166_viuva-de-sarepta-elias.mp3 (+_timestamps.json).
Saída: video/v170/166_viuva-de-sarepta-elias_cartoon.mp4 (74,97 s, 1080×1920, 30 fps, 2249 quadros; md5 b9043eedff1267a214699df9e58df9fe — rodada 2)

## Rodada 2 (21/12, construtor do chat) — PRONTA PARA REVISÃO
- Bloqueante da rodada 1 (plano 22: pisca roxo-laranja-roxo) refeito: o 22 agora vai de 59,95 a 61,95 (cortes 21→22 e 22→23 movidos; o pão já está na chapa desde 59,15; "a panela" começa em 61,97).
  Rampas só de tons claros (AMB novos em montar.py): dia parado 59,95–60,30 → azul-claro (60,47) → creme (60,62) → DOURADO CLARO parado 60,80–61,15 → creme da manhã (61,32) → azul-claro da manhã (61,47) → dia parado 61,65–61,95. Sem lilás/magenta; o dourado renderiza (247,196,111) na faixa de cima (antes laranja 226,128,54).
  Medição (r2/faixa22.mjs, cópia do revisor): ~/.cache/videos-biblia-chat/v170/r2/faixa22.txt. Brilho do quadro 166 → 184 → 174 → 186 → 166; maior variação em 0,5 s no vídeo continua 26,9 @54,73 (fora do 22).
  Rosto da viúva no 22 (bochechas, AUDIT): (201,149,107) → no máximo (201,146,103) = 3,7%; no corte 22→23 0%.
- main.js md5 fb9475f0156648e26539d9a468d8f6bc; audit 1/30: 0 erros (r2/audit_final.txt); testes.sh 141 casos, 0 "NÃO FALHOU" (r2/testes.txt); decode OK; dips []; ceu 0 faixas cinza (menor max−min no azul 19,0 com lum 241 em 61,47); tools/med.mjs OK.
- Folhas: r2/folha_v170.jpg (1 quadro por plano), r2/folha22.jpg (o 22 a 10 qps).
- Não feitos (não bloqueantes da rodada 1): continuidade 10→11 (pote escondido no 10, botija no 11 por corte de borda) e corte 04→05 — ver o relatório.

## Estado anterior (rodada 1)
- main.js md5 8a1a000e3c02d35b109ed6285212b696 (python3 partes/montar.py reproduz).
- audit.mjs (video-biblia/tools, passo 1/30): 27 planos, 0 erros ("OK: nenhum nomeado cortado ou bloqueado"). Saída: ~/.cache/videos-biblia-chat/v170/audit_final.txt
- testes.sh: 141 casos, 0 "NÃO FALHOU" (~/.cache/videos-biblia-chat/v170/testes_final.txt).
- render.sh OK; decode completo OK; dips [] ; ceu: 0 faixas cinza (azul min max−min 78,2); med (cópia med170.mjs, até 74 s): brilho máx 178,9, maior variação 0,5 s = 26,9 @54,73 (corte 19→20); tools/med.mjs: OK.
- Folha: ~/.cache/videos-biblia-chat/v170/folha_v170.jpg (1 quadro por plano) e sheet_v170.png (1/3 s).

## O que mudou nesta rodada (sobre o construtor anterior)
- 03/12/14/16/19/23: enquadramento: todo objeto do banco a ≥ 8% da borda (botija estava a 2,4–5,6%); no 16 botija e tigela saem do quadro inteiras.
- 06/07: a palma de Elias se abre no fim do 06 (close, caminho viaFora: sai para fora e depois sobe) e fica aberta no 07 (a mão passava a 2,8% do cabelo comprido); 06 um pouco mais aberto (palma a ≥ 8% da borda).
- 15: close mais aberto (salto de brilho 15→16: 133→163 virou 143→163).
- 21: câmera mais perto (pão 10% → 11%); mãos 20 px abaixo do pão (cotovelo abria 45 px: mão no quadril).
- 22: ciclo do céu dia → tarde dourada → dia (cor do rosto no corte 22→23 era 16%).
- 24/25: corte movido de 66,49 para 66,65; a viúva pega, despeja NA palavra "azeite", devolve a botija e solta as mãos antes do corte; 25 começa com as mãos soltas (pose saltava 91 px; mão no quadril).
- 25/26/27: o pão da viúva (e o de Elias no 25) na mão ESQUERDA (PAO_E); 25 câmera 7,0 e menino mais à frente (estava 24% < 25%); 27 câmera a −16° (mão na cabeça do menino, cabeças a 10 px).
- Testes: janelas do azeite ajustadas ao novo tempo; novos casos jumpCut78Limite (14,90%) e propCortado; dips sintético no scratch novo.

## Falta
- Revisão independente.

## Revisão rodada 1 (maestro, 21/12): REPROVADO
1. Plano 22 (60,40–61,85 s): céu passa azul → lilás/magenta (lum 125, mais escuro) → laranja de pôr do sol (~0,3 s) → volta ao contrário. Fere regras 15 e 23, lê como clarão/incêndio. Feito para passar na regra 194 (comentário em p_render169.js:222). Pedido: rampas só de tons claros (azul → azul-claro → creme → dourado e volta por creme/azul-claro), cada estado ≥0,3–0,4 s, volta que não seja o pôr do sol invertido; rosto ≤15% no plano e no corte 22→23; brilho ≤30 em 0,5 s; medir de novo quadro a quadro.
Relatório do revisor: ~/.cache/videos-biblia-chat/rev170/r1/
