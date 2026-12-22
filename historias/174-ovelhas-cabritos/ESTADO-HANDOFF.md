# v178 — Mateus 25,31-46 (o Filho do Homem no trono: ovelhas e bodes) · história 174-ovelhas-cabritos

Áudio: audio/batepapo/174_mateus-25-31-46.mp3 (66,64 s) + _timestamps.json. Saída: video/v178/174_mateus-25-31-46_cartoon.mp4. Scratch: ~/.cache/videos-biblia-chat/v178/.
Base: 165-bem-aventurancas (APROVADA) — partes copiadas, pasta de origem intacta.

## Feito (construtor 2, chat, 21/12)
- Partes 174 (p_head/elenco/lugares/pos/reset/render/audit174, keys, tempos, montar.py) do construtor 1 conferidas e corrigidas:
  - muralha da cidade de 159 escondida em todo quadro (CIDADE174: a aresta dela cortava cabeças na planície);
  - câmeras das duplas do lado de DENTRO (o Rei fora do quadro do lado dele; antes o Rei caía dentro do quadro sem ser desenhado e as duplas olhavam para o lado errado);
  - o de FORA de cada dupla 0,5 m à frente (cabeças separadas); 04 fov 39 (≥ 25%); 06 rebanho mais junto (REB_X 0,8) e fov 42;
  - "herdem o Reino" (08) e "vida eterna" (28): o contraluz aprovado de 150 cresce atrás dos dois (a coluna de 165 enchia o quadro: 141 de brilho contra 93 do Rei de perto, regra 15);
  - "a mim" (17): o Rei tem na palma o MESMO pão do velho (a mão no peito não cabe no cartão de barba longa: regra 199 × M1); "não fizeram a mim" (26): a mesma palma VAZIA do pequenino;
  - 27 refeito: o Rei de frente, a palma vazia do 26 vai ao gesto de dividir do 05a (o geral antigo dava cabeças abaixo de 60% e fatias);
  - 12/20/21 com câmera PARADA (partida); 12 o viajante anda 1,05 m; 28/29 as duplas andam 1,2 m juntas (partida ≥ 1/3);
  - 10: a mão sobe antes (PAO_T0 23,15: concha na palavra); 16 sem o pão (a borda do pão cortava o contraluz); 20 o colega triste (regra 81); 22 o pai sai da mão do copo pelo alvo.
- audit.mjs passo 1/30: 0 erros.

- Depois da 1ª rodada de render/conferências: 02 com a câmera em dy 2,4 (o ceu.mjs acusava BRANCO ESTOURADO das asas de luz contra o céu em 2 quadros, 63/60 px ≥ 60);
  03 mais aberto (d 5,0, dy 3,0: o corte 02 → 03 ficava em 29–30 de brilho); 24 de 3/4 pela esquerda (o corte 24 → 25 ficava em 29).
- testes.sh/p_teste174 REMAPEADOS (o corpo sozinho = o velho no 25; o corte = o pai 22 → 23; a luz = o velho no 16; dois lado a lado = fiel e vizinha no 13; o "você" = o
  vizinho no 12; OL = o Rei no 07; E9 = o Rei no 09/27; R1 = o colega no 19; OB = o rebanho no 06; FP = o pai atrás do colega no 04) + os próprios TR/SP/CB/ND/AF/VE,
  cada um com o caso que falha e o caso no LIMITE. Retirados por falta de cena: VC, PZ/paraíso, DE, PR, as bem-aventuranças (menos a tigela), CS, SE, AP.
- Ferramentas no scratch: tools/um.sh (um caso), tools/probe.mjs, tools/glow.js (borda dura por peça), tools/branco.py (o branco estourado do ceu.mjs num still).
- partes/med178.mjs: a cópia ajustada do med.mjs (os CORTES da 174).

## Cadeia final (main.js md5 6616f333aa5b1131257b2a58ace46ff7)
- audit.mjs passo 1/30: 0 erros (scratch audit5.log).
- render.sh: video/v178/174_mateus-25-31-46_cartoon.mp4 (md5 e578754028e526cecd7db42399b44dfe), vídeo 67,467 s / áudio 67,44 s, 1080×1920, 30 fps, 2024 quadros.
- decode completo (ffmpeg -f null): 0 bytes de erro.
- testes.sh: 165 casos, 0 "NÃO FALHOU"; naoCinto6 = 0 (scratch testes3.log).
- partes/med178.mjs: OK, brilho máx 130,3, maior variação em 0,5 s 27,6 (11,13 s), céu cinza 0.
- dips.mjs: [] (nenhum quadro escuro isolado). ceu.mjs: faixas cinza 0, branco estourado ≥ 60 px 0 (maior 44), franja neutra 0 (maior 432 px < 1500).
- folha de contato: ~/.cache/videos-biblia-chat/v178/folha_v178.jpg (30 quadros, um por plano, na palavra do verbo).

## Falta
- revisão independente (o revisor olha a folha e o vídeo).

## Bloqueantes
- (nenhum)

## RODADA 2 (construtor 4, 22/12) — em andamento
- 196 sem isenção: sentado196 (p_audit174.js, S196_ELEV 35 / S196_GIRO 45 = SP_PERFIL), montar.py sem nome; casos s196Frente/s196Baixa/s196GiroLimite/s196ElevLimite no testes.sh + p_teste174.js (backup c4 em scratch r2/bak/*.c4.*).
- Trono: THR_LARG 3.0, THR_ENC 3.4, encosto desce até o pedestal (as arestas do encosto cruzavam a cabeça em 3/4: A13). 04/05b: câmeras ALTAS (H 8) com o trono acima do quadro (CAM04_174/CAM05B_174) + NAC_KX 1.38 (alinhamento lateral). Câmera 04 e 05b: ver p_pos174.js.
- CB: pelo do bode #f8f0dc (corpo, não média com cara); cbPeleLimite em -10,0005 (busca por canais hex).
- 06: CAM06 d 6.6 fov 46 (rebanho ≥5% da borda).
- Ferramentas novas: tools/pcx.mjs, varre.sh, cam04.sh, cam06.sh (scratch v178).
- Falta: audit8.log 0 erros, render, decode, testes, med, dips, ceu, folha r2, marcar etapas.

## RODADA 2 (construtor 5) — marcos
- audit12 (main a1c9a26a...): 1 erro só: JUMP CUT 26→27 (11% < 15%). Corrigido: 27 d 2,3/2,25 (mais perto que o 26) em p_render174.js ~364. Re-auditar (audit13.log), depois render/decode/testes/med/dips/ceu/folha.
- audit17: 0 ERROS (OK). 27 final: câmera dy 3,1 (p_pos174 CAM174['27']) + d 3,8/3,7 (p_render174 ~364) (jump cut 26→27 ≥15% e 196 elev ≥35°; altura 40% no limite do plano). Próximo: render (render.sh), decode, testes, med, dips, ceu, folha r2.
- render3 + decode3 (0 B) + med3 (brilho máx 130,3; var máx 28,5@55,6) + dips3 [] + ceu3 (0 faixas cinza, branco 49 px) FEITOS sobre main 9888d7a8 (video md5 1aa1eb1a...). testes4.log: 4 "NÃO FALHOU" (fpPes, fpLimite, spBodeLimite, cbPeleLimite) por padrões velhos/câmera alta do 04: corrigidos (testes.sh padrões cbPeleLimite -10.0005 e spBodeLimite "(0.0000 px"; p_teste174 fp: pai 2 m à esquerda do colega z 2,0, limite 4.9950%). main.js remontado (só código de teste mudou) -> re-rodar testes (testes5.log), RE-RENDER (render4.log) para o md5 final, repetir decode/med/dips/ceu, folhas.
- Tabela 196 (elev/giro graus, antes=r2/bak, depois=atual): 03 29/26,6 -> 42,8/50,6; 05a 35,7/6,1 -> 38,9/50,1; 06 16,3/0,2 -> 38,5/50,0; 07 36,7/12,1 -> 39,9/50,1; 09 36,5/27,9 -> 39,7/49,9; 15 36,8/15,8 -> 40,0/49,8; 17 36,5/2,9 -> 39,7/49,8; 18 34,3/24,0 -> 38,7/50,0; 24 36,7/27,9 -> 39,9/49,9; 26 36,5/26,0 -> 39,7/50,0; 27 27,5/3,8 -> 39,2/49,8; 04 e 05b (antes: Rei sentado 13,1/0 e 13,3/0 de frente, atrás das duplas): agora Rei FORA do quadro (câmera alta, trono acima).
- main.js md5 691209bb (comentários do pão 16 corrigidos); render4 (main 9b...) = mp4 md5 acima; render5 em andamento (render5.log) = final. testes5.log rodando.

## RODADA 2 — CADEIA FINAL (construtor 6, 22/12)
- main.js md5 691209bbea2e4c491167902aaf5d78f8 (03:39) < render5 (mp4 03:48): vídeo corresponde ao main atual.
- mp4: ~/Desktop/vídeos/video/v178/174_mateus-25-31-46_cartoon.mp4 md5 1aa1eb1a63595de238320e0979c3da9c (67,467 s vídeo / 67,44 s áudio, 2023 frames; render determinístico, igual ao render3/4).
- decode completo (ffmpeg -f null): 0 B (decode6.log). med5.log: 2024 quadros, brilho máx 130,3@4,30 s, variação máx 28,5@55,6 s. dips5.log: []. ceu5.log: faixas cinza 0, branco estourado máx 49 px (<60), franja neutra 0 quadros >= 1500 px (maior 424).
- testes5.log: 0 "NÃO FALHOU"; naoCinto6 = 0 (os ✗ de veSorri/afRosto/afLuz são os casos de falha esperados).
- audit17: 0 erros. Folha nova (30 quadros, um por plano): ~/.cache/videos-biblia-chat/v178/folha_v178_r2.jpg.
- Bloqueantes: nenhum. Falta: revisão independente.
