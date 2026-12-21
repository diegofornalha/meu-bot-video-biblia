# 159 · Daniel 1 — o banquete do rei (vídeo v156)

Estado: RODADA 1 corrigida (reprovação em `revisoes/r1/REVISAO-r1.md`), aguardando o REVISOR. Nada foi commitado.

- Áudio: `audio/batepapo/152_daniel-banquete-rei.mp3` (101,59 s). Os tempos: `partes/corrigir_tempos.py` (no JSON as palavras dos primeiros 29,4 s estavam todas em 29,98; até "hananias," vêm do whisper medium, daí em diante do JSON; recorte por silencedetect) → `partes/tempos_159.json`, `partes/gerar_keys.py` → `keys.js`.
- Base: a 150-bom-ladrao (v151) aprovada; partes copiadas (a 150 intacta). Montagem: `python3 partes/montar.py` → `main.js`.
- Partes próprias: `p_head159.js`, `p_elenco159.js`, `p_lugares159.js` (planície com tendas, tesouro, adereços desenhados: vaso, bandeja, tigela, copos, jarro, tábuas lisas, rolos fechados, mesas), `p_pos159.js`, `p_reset159.js`, `p_render159.js` (42 planos: 40 cenas + 23b e 29b), `p_audit159.js` (PJ, CT, VN, TR, CP, RB, TU2, OB, TP, TS), `p_teste159.js` (herdados remapeados + os [159]).
- Saída: `video/v156/152_daniel-banquete-rei_cartoon.mp4`.

## Cadeia (sobre o main.js final)
montar.py → `node audit.mjs historias/159-daniel-banquete` (1/30: 0 erros) → render.sh → decode ffmpeg sem erro → `sh partes/testes.sh` → med (cópia ajustada até 102 s em scratchpad/v156/med159.mjs), dips.mjs, ceu.mjs.

## Decisões de conteúdo
- Cerco sem violência: só tendas listradas surgem em volta da muralha; nenhum soldado, nenhuma arma (regra CT).
- "Utensílios do templo": [r1] o próprio rei anda levando o vaso de ouro pela alça (sem servo: com ele, rei + servo + vaso não cabiam no quadro andando 1/3 da largura); no tesouro, só prateleiras de ouro e baús, nenhum ídolo, nenhuma letra (regra TS).
- Deus só como luz: a coluna larga de peças alongadas desce atrás dos quatro e a poça no chão (PZ herdada; nada de disco/sol/auréola).
- Vinho sem embriaguez (VN); legumes/robustos sem exagero (RB: ninguém muda de tamanho; [r1] o outro em 29b com rosto sério neutro 'serenoN'; 'tired' entrou em VN_E).
- Pele: babilônios e judeus com a mesma variedade (PJ); Aspenaz e o mago2 foram clareados/escurecidos para ficar dentro de ±10 entre os grupos.
- O rei não sorri (E9 herdada: 'rei' nunca na família alegre).

## Rodada 1 (o que mudou)
- B1 objeto do verbo: 09 com `_obj` (tábuas e rolos, mesa 'aula' ao lado do mago1); 19 reenquadrado (jarro dentro). Regra OB nova em todos os planos: `_obj` a ≥ 5% da borda (OB_BORDA 0,9); casos objBorda / objBordaLimite (0,9000).
- B2 teleporte: 07→08 e 29a→29b viraram planos a dois de tamanho diferente; 03 abriu para 10,6 m (04 a 7,0 m); 26 do outro lado (yaw −10 contra 14 do 25); 29b a 5,5 m (30 a 6,9 m). jovem1 de manto cinza-carvão (#4a4a50) e jovem2 creme (a mostarda tinha a cor do pão). Regra TP nova (Δ ângulo < 15°, Δ tamanho < 15%, mesmo nomeado muda > 10% = ERRO); casos teleporte / teleporteLimite (10,00%).
- B3 29b: jovem1 'serenoN'; VN_E inclui 'tired'; caso vinhoCansado.
- Não bloqueantes: mago2 'perplexo' no 38; o servo saiu do 04 (o rei leva o vaso). NÃO feitos: a coluna/poça do 31 (a poça 8,0×2,6 é o que dá o contraste PZ ≥ 40; mexer arrisca o 31→32 de brilho) e o reforço de "dez dias"/"no lugar de".

## Se continuar
Os casos de teste rodam com `sh partes/testes.sh` (cada linha precisa acusar; "naoCinto6" precisa 0).

## Números da última cadeia (rodada 1)
- md5 main.js: a3e9107a6341eae8c2d932a3e1d19bcb (4652 linhas)
- audit.mjs 1/30: 0 quadros com problema (scratchpad/v156/audit_r1d.txt)
- render: 3048 quadros; mp4 101,60 s (vídeo) / 101,59 s (áudio); decode ffmpeg sem erro
- testes.sh: 143 casos, todos acusam (0 "NÃO FALHOU"); naoCinto6 = 0 (scratchpad/v156/testes_r1d.txt)
- med: máx. variação 28,0 em 0,5 s (80,27 s, corte 31 → 32); brilho máx. 145,3 (78,73 s)
- dips: nenhum; ceu: faixas cinza 0, branco estourado 0, franja 0
- folha de contato: scratchpad/v156/f5/folha.jpg
