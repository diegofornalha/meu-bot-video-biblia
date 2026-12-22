# v182

História: Marcos 13,33-37 (vigiai, o porteiro). Áudio 178_marcos-13-33-37 (47,12 s; DUR 47,92). Reservada pela conversa do v182 (chat do app) em 22/12.
Saída: video/v182/178_marcos-13-33-37_cartoon.mp4. Scratch: ~/.cache/videos-biblia-chat/v182/ (tools/sonda.mjs, sonda2.mjs; f09.sh = remonta e audita só o plano 09; folha_r2.jpg = folha do MP4 da r2).
Base: 171-1tessalonicenses5 (v173 aprovado): partes/base110.js, p_pos.js, p_pos171.js, p_audit.js, p_audit171.js (K12–K16). Peças novas: p_pos177.js, p_render.js (20 planos), p_audit177.js (K17, K17b, K17c, K18–K21), p_teste.js, testes.sh.
Planos: 01 falando · 02 seguindo · 03 puxa · 04 olhem · 05 orem · 06 quando · 07 compara · 08 sai · 09 distribui · 10 porteiro · 11 volta · 12 horas (vão: meia-noite, galo, manhã) · 13 prever · 14 claro · 15 chegar · 16 dormindo · 17 fecha · 18 voces · 19 todos · 20 vigiem.

## Histórico
- Rodada 1 (23:53, main.js md5 fcb2927d...): REPROVADA pelo revisor (rev182/r1). Bloqueantes: (1) galo do 12 esticado 1,62x e pequeno (6,9% da altura); (2) d5 surgia no 05 e sumia no 18, d1/d4/d5 do 05 quase nos lugares de Jesus/d1/d4 do 01 (lia como troca de lugar); (3) plano 09 sem "cada um com seu trabalho" (a palma parada no 1º servo). Não bloqueantes: lamparina no eixo das cabeças (09, 10); sem sinal de noite no 09 e no 20.
- Rodada 2 (esta, construtor 2 terminou o que o 1º começou): correções abaixo. main.js md5 78a26266aa5fae0b610f1f6c0d857879 (montar.py; a cadeia inteira rodou sobre ESTE arquivo; MP4 03:16 é mais novo que o main.js 03:02).

## O que a r2 mudou
1. GALO (K17c, nova): pinturas da hora refeitas na proporção do pano (680x840 px = 2 px/cm, 3,4x4,2 m); galo desenhado 2D (silhueta de perfil, bico aberto, crista vermelha, mourão) s=1,15, ~75 cm. Medido: 11,3% da altura do quadro, esticão 0,995 (limite 1/1,05–1,05), folga do vão 11,7% (K17b ≥ 2%). Pixels do MP4 a 32,6 s: 20,0% escuros e 990 vermelhos na caixa do galo; vão a 31,3 s (56,85,163), a 33,5 s (175,213,232). Casos: galoAlt0999 falha / galoAlt1000 passa; galoEstica10501 falha / 10500 passa; galoR1 (o pano da r1) falha.
2. PESSOAL (K21, nova): d1, d4, d5 e Jesus no mesmo lugar do mundo (PESSOAL, JQ) nos planos 01, 05 e 18, tolerância 1 cm; d5 presente nos três. Câmera do 01/18 aberta (CAMP177) e a do 05 recentrada; cabeças separadas >= 1%, mãos >= 3%. Casos: pessoalSome01/05/18 e pessoalTroca (1,01 cm) falham; pessoal1cm passa. Gesto "você" do 01/18 (VOCE_G) um pouco mais baixo para ficar a >= 3% da barba/d1.
3. PLANO 09 (K20, nova): dono ao centro-esquerda, servo e d3; a palma vai ao 2º servo em "cada um" (22,40; >= 8% da largura do lugar da 1ª palma, para a direita); em "trabalho" (23,24–23,68) o servo pega a VASSOURA e d3 o CÂNTARO (desenhos 2D diferentes, d3 com mesinha), cada peça viaja >= 8% da largura até a mão (a mão a <= 2% da pega) e só chega na palavra. Casos: palmaParada/palma799, tarefaParada/tarefaPerc799, tarefaCedo/tarefaCedo800, tarefaIgual, tarefaMao201 falham; palma800, tarefaPerc800, tarefaCedo799, tarefaMao200 passam.
4. Não bloqueantes: lamparina deslocada para CAX+0,65 (fora do eixo das cabeças); janela de noite (azul com estrelas, sem lua) na parede do 09/10 e o vão da porta azul atrás do dono no 09; o 20 mais aberto, com o vão azul à esquerda de am1 (13,4% de pixels azul-noite a 46,8 s; 2,4% a 22,0 s; 6,8% a 26,0 s). Nada foi escurecido nem recolorido.
- Para o 09 não deixar mãos coladas nem batente sobre a cabeça, foram mudados lugares/câmera (CASA09, camMove do 09); o servo e d3 usam a mão direita (sd=1) para as peças.

## Números desta rodada (main.js 78a26266)
- audit.mjs 1/30 → ~/.cache/videos-biblia-chat/v182/audit_r2f.txt: "OK: nenhum nomeado cortado ou bloqueado; planos conferidos", 0 erros. Plano 18 passou a _alt = 0,25 (era 0,30): Jesus/d1/d4/d5 aparecem com 26–27% (o 01 já era 0,25). Não é isenção, mas é um número menor que o da r1: um revisor pode questionar.
- render.sh → video/v182/178_marcos-13-33-37_cartoon.mp4: vídeo 47,933 s / áudio 47,920 s, 1438 quadros 1080x1920 30 fps, 120 s (render_r2.log). decode ffmpeg: rc 0, 0 linhas (decode_r2.log).
- testes.sh → testes_r2.txt: 107 linhas, 0 "NÃO FALHOU" (59 linhas com falha esperada e os limites exatos "ok").
- med (vídeo < 51 s, original): brilho máx 146,2 @19,23 s; variação 0,5 s máx 28,8 @40,27–40,60 (corte 16 → 17) <= 30. dips []. ceu: faixas cinza 0, linhas cinza 0, 1438/1438 quadros medidos.
- Folha de contato: ~/.cache/videos-biblia-chat/v182/folha_r2.jpg (27 quadros do MP4). NÃO vista por imagem (o construtor não vê imagens do Mac): conferida só por números.

## Falta
- Revisão independente (REVISOR) da r2. Etapas marcadas: construindo, auditoria, render, conferencias (não revisao/aprovado). Nada de commit.
- Pontos que um revisor pode questionar: (a) 09 é um plano apertado (três figuras a 25–26% da altura, batente a ~2% da cabeça do dono em parte do plano, cântaro/vassoura pequenos); (b) o plano 18 com _alt 0,25; (c) mão direita no lugar da esquerda nas peças do 09; (d) o galo é uma silhueta pequena (11% da altura); (e) nada visto em imagem.
