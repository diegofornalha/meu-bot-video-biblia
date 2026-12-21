# v160 — Mateus 22,34-40 (o maior mandamento) — estado para quem retomar

Atualizado: 21/12 14:45 — FIM: cadeia inteira refeita e conferida (audit 0, render 14:14, testes 0 "NÃO FALHOU", med/dips/ceu OK, folha olhada). md5 main.js = do render = 0e9ffdc4dce31674f82fdee00d9ae8f5. Vídeo: video/v160/156_mateus-22-34-40_cartoon.mp4 (14:14). Pronto para a revisão r2.

## Feito (pelo construtor anterior)
- Rodada 1 de correções: ~/.cache/videos-biblia-chat/v160/edit_r1.py (doutor na ponta direita do grupo nos planos 04/05, para não trocar de lugar no corte 05→06) e edit_r1b.py (regra TL "troca de lugar no corte com a câmera igual" na AUDIT própria p_audit157.js + montar.py + casos trocaLugar/trocaLugarLimite/trocaLugarDentro no testes.sh).
- Backup antes da r1: ~/.cache/videos-biblia-chat/v160/bak_r1/
- Render r1: 13:29 (video/v160/156_mateus-22-34-40_cartoon.mp4 e out/video.mp4). Logs: v160/*_r1.txt.

## Dúvida encontrada
- main.js com data 13:34 (md5 0e9ffdc4dce31674f82fdee00d9ae8f5), DEPOIS do render 13:29: o montar.py foi rodado de novo após o render (o audit-teste.mjs não escreve main.js). Não há como provar que o mp4 é deste main.js -> refazer a cadeia inteira.

## Falta: nada do construtor; próxima etapa é o revisor (r2)
- montar.py -> audit 1/30 -> render.sh -> decode -> testes.sh (cópia) -> med/dips/ceu -> folha de contato -> teste do estranho.

## Logs desta retomada
- ~/.cache/videos-biblia-chat/v160/*_r2.txt

## Etapa 1 — cadeia refeita (14:09–14:14)
- montar.py: main.js md5 0e9ffdc4dce31674f82fdee00d9ae8f5 (o montar é determinístico: dá o mesmo md5 de 13:34; partes sem mudança desde 13:27).
- audit.mjs passo 1/30: 0 erros (v160/audit_r2.txt; idêntico ao audit_r1.txt).
- render.sh 14:13–14:14: 1356 quadros, video 45,20 s / áudio 45,19 s, exit 0; md5 do main.js depois do render = o mesmo (v160/render_r2.txt). out/video.mp4 tem o mesmo tamanho em bytes (21059939) do render de 13:29.
- decode completo ffmpeg: sem erro (v160/decode_r2.txt).
- testes.sh numa cópia (v160/testes_copia_r2.sh): rodando -> v160/testes_r2.txt
- testes.sh (cópia) 14:14–14:20: 118 casos que precisam falhar + 2 que precisam dar 0; 0 "NÃO FALHOU"; trocaLugarDentro 0, naoCinto6 0 (v160/testes_r2.txt). md5 do main.js no fim = o mesmo.
- med.mjs (vídeo de 45,2 s < 51 s, sem cópia ajustada): 1356 quadros, brilho máx 131,7, maior variação 20,5 em 0,5 s (≤ 30), "OK" (v160/med_r2.txt).
- dips.mjs: out 1356 [] e v160 1356 [] (v160/dips_r2.txt). ceu.mjs: faixas cinza 0, branco estourado 0, franja 0 quadros (v160/ceu_r2.txt).
- Folhas: v160/folha_r2/folha_a3s.jpg, folha_c1.jpg, folha_c2.jpg (cortes em 53 90 177 281 411 486 570 629 768 825 879 945 1011 1143 1251). Conferência visual: em andamento.

## Etapa 3 — conferência visual (14:30–14:45) — FIM
- Folhas olhadas: v160/folha_r2/folha_a3s.jpg (a cada 3 s), folha_k1.jpg e folha_k2.jpg (os 15 cortes, quadro antes/depois), folha_z1..z4.jpg (quadros cheios de 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16).
- Bloqueante da r1 (reconstruído de edit_r1.py/edit_r1b.py e r1/jc_04_05.jpg): o DOUTOR trocava de lugar no corte 05 → 06 com a câmera quase igual (Δ 14°): era o do meio do grupo e pulava para a direita (57,8% da largura, medido pelo caso trocaLugar). Resolvido: doutor na ponta direita em 04/05 (x ~0,68 NDC no fim do 05 → ~0,72 no 1º quadro do 06); regra TL na AUDIT com casos no limite (15,00% falha, 14,99% não acusa). Conferido na folha k1 (quadros 410/411).
- Avisos de 21/12 conferidos: sem turbante (delete ELENCO.sac.turbante; nenhum turbante2), _alt 0,25–0,40 em todos os planos (nenhum baixado), luz de Deus = coluna clara sem disco + poça dourada sob a galera (09/12/14), sem troca de lugar nos 15 cortes.
- Pode ser questionado: mão do doutor no peito no 16 (mão redonda alta, perto do ombro); 04 → 05 parece um "empurrão" de câmera (tamanho +23%, mesmo lado); 03 "sem resposta" com os saduceus pequenos (31%) e rosto pouco marcado; 07/10/13/15 repetem o mesmo plano a dois.
- Servidor http meu (porta 8377) desligado.

# RODADA 3 (construtor r3, 21/12) — corrigindo o bloqueante da r2c (jump cut 04→05)
- Início: main.js md5 0e9ffdc4dce31674f82fdee00d9ae8f5 (v160/md5_inicio_r3.txt). Backup: ~/.cache/videos-biblia-chat/v160/bak_r3/ (main.js, partes/, ESTADO, mp4 da r2).
- Plano: o 05 vira OUTRO plano (câmera 3/4 pela direita, Δ ângulo ≥ 30° e o doutor ≥ ×1,5 do fim do 04), os verbos ficam (04 ouvem/se juntam; 05 fala/aponta "mandam"/assente "pra testar"); o 06 com folga no tamanho; os casos TL refeitos (a câmera da r2 reproduzida só no teste) + casos no limite dos portões (ângulo 15° e tamanho 1/3).
- [r3 · etapa 1, feito] Tentativa "05 em 3/4 pela direita" (v160/r3/edit_r3_tentativa_3q4.py) DESCARTADA: com 3 pessoas o 3/4 junta as cabeças (vão −52 px), corta o doutor na borda e, com 0,85 m entre eles, ×1,5 não cabe na largura; a regra 130 mede o jump cut no personagem, então só girar o fundo não resolve. Arquivos restaurados do bak_r3.
- [r3 · etapa 2, feito] SOLUÇÃO (v160/r3/edit_r3b.py + 2 ajustes inline): o 04 e o 05 da r2 viraram UM plano '04 fariseus' (5,9–13,7) com a aproximação ANIMADA (regra 78): câmera fixa até 8,75 (ouvem 6,7–7,15; o passo de "se juntam" 8,10–8,75), aproximação 8,75→9,35 (a mesma câmera de chegada do 05 da r2), giro lento 9,35→13,7 (o do 05 da r2); rosto/olhar do fim do passo para o diálogo animado 9,35–9,85 (VOLTA04q). _alt 0,25 até 9,35 e 0,30 depois (o mesmo da r2). CORTES sem 9,35 (montar.py). Nuvens: decididas pelo caminho inteiro da câmera do 04 (_nuv04r3). 06: câmera d 10,8→10,4 (CAM06q), partida do doutor x 3,1→3,0: os dois a 26% (eram 25,0%).
- [r3] Casos TL refeitos no corte 04→06 + novos no limite dos portões: trocaLugarAngulo (Δ 14,99°), trocaLugarAnguloLimite (o maior Δ < 15°: log 15.00°), trocaLugarTamanho (o maior Δ < 1/3: log 33.33%) — os três falham; trocaLugarDentro 0 (v160/r3/testes_sub_r3.txt). Mensagem da TL com 2 casas.
- md5 main.js depois das edições: ver v160/md5_antes_render_r3.txt. Falta: cadeia inteira (v160/cadeia_r3.sh → *_r3.txt), folhas em v160/folha_r3/.
- [r3 · etapa 3, FIM 15:50] Cadeia inteira sobre o main.js final md5 7b7ff7bc8c29d27cf9e779450c8a6483 (igual antes do audit, depois do render e no fim dos testes): audit 1/30 0 erros (v160/audit_r3.txt, 15 planos); painel "render" e "conferencias" marcados; render 15:40–15:41 (1356 quadros, vídeo 45,20 s / áudio 45,19 s, exit 0; v160/render_r3.txt); decode exit 0 (decode_r3.txt); testes.sh (cópia v160/testes_copia_r3.sh) 121 que precisam falhar + 2 que precisam 0: 0 "NÃO FALHOU", trocaLugarDentro 0, naoCinto6 0 (testes_r3.txt); med: máx 131,7, maior variação 20,6 em 0,5 s, OK; dips [] []; céu: faixas cinza 0, branco 0, franja 0.
- Cortes no mp4 (cortes_r3.txt): 14 (o de 281 sumiu); dentro da aproximação a maior diferença entre quadros é 2,0 (quadro 274). Retratos dos cortes: v160/sonda_cortes_r3.txt. Rosto/olhar no ex-corte: v160/pose_0405_r3.txt (sem salto).
- Folhas: v160/folha_r3/folha_a3s.jpg, folha_k1.jpg, folha_k2.jpg, folha_aprox04.jpg (a aproximação 255→410), folha_j0406.jpg (corte 410/411), folha_excorte_280_281.jpg.
- Fica para o revisor: o corte 04→06 é o mesmo 05→06 da r2 (Δ 14°, o doutor no mesmo x, −20% de tamanho, os companheiros saem do quadro); os trios 02/03/04 não foram mexidos.
