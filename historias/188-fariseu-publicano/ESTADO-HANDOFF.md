# v157
## Rodada 6 — PRONTA PARA REVISÃO (B1 e B2 da revisão 5; olhos/v157.md itens 1 a 4; não bloqueante 1)
- **REVISÃO INDEPENDENTE r6: APROVADO** (22/12; mp4 a874278b…, cena.js 7e9d4949…; 0 bloqueantes, 6 não bloqueantes). Relatório: ~/.cache/videos-biblia-chat/rev157/r6/RELATORIO.md
- cena.js da r5: v157/cena_r5_original.js (md5 e1772aef…). cena.js NOVO (r6): md5 7e9d4949446e6a56752c0d3e1427066e (= r6/w/cena.js = r6/final/cena_render.js).
- Mudou: p1/p2 lado a lado em z -10,9 (os dois no 04, 06, 07, 08, 10 e 13); câmeras c04, c06, c07, c08, c10, c11, c13, c18; oliveira do meio à esquerda e menor; jarro (-1,8; 7,3) → (-4,4; 6,6); entrada do publicano no 18 (-0,86 → -0,72); regra extra (13) PAR / PÉS / PAR×CABEÇA + 7 testes.
- 30 testes em r6/w (md5 acima): todos falham pela regra certa (r6/testes_w_saida.txt).
- Auditoria completa (1/30, --tudo): exit 0, 0 erros, sobre esse cena.js (r6/final/auditoria.txt). Etapa marcada.
- Medidas (início/meio/fim): r6/medA1.txt, r6/medA2.txt (cabeças, jarros, par, banco), r6/chaoP.txt (chão sob os pés), r6/arv18.txt (oliveira × cabeça no 18).
- Render: LANÇADO (r6/render6.sh, PID em r6/render.pid, log em r6/final/render.log; acaba com "FIM rc=N").
- Render: OK, rc 0. mp4 md5 a874278b82ba1b362b65098ead952108, 2009 quadros, 66,967 s, AAC 66,960 s. Decode 0 erros, med OK 0 ✗ (máx 133,9; maior variação 23,8), isolados 0 (r6/final/conferencias.txt). Folhas em r6/final/ (folha_3s, 1s, cortes, mexidos), não olhadas. Pedido de olhar em olhos/pedidos/v157.md.
- Falta: revisão independente da rodada 6 (saída em rev157/r6/RELATORIO.md) e o commit.

## Rodada 5 — PRONTA PARA REVISÃO (B1 da revisão 4: o banco com a cesta sumia no 08 e voltava no 09)
- cena.js da rodada 4: v157/cena_r4_original.js (md5 00a4d61b…). cena.js NOVO (r5): md5 e1772aefb9bbe892fa6ddd8e686afe6d (= v157/r5/w/cena.js).
- Mudou: (1) 08: saiu `cesto.visible = false`; o banco fica visível, no mesmo lugar do 07 e do 09. (2) câmera c08 nova (x 2,12, z 16,8, lente 20,06): o banco fica à direita da cabeça do publicano, a 12,6–13,0% da largura.
  (3) câmera c07 0,6 m à esquerda e POVO p1 (-2,05, -8,9), p2 (-1,35, -9,4): os dois cabem no 07 e no 08 sem ficar sobre cabeça nenhuma. (4) regra extra (12) BANCO (07, 08 e 09) + testes bancoSome08, bancoLadoLimite, bancoBordaLimite.
- Feito: auditoria passo 1/30 --tudo: exit 0, 0 erros (r5/final/auditoria.txt). 23 testes: todos FALHAM pela regra certa, 0 "NÃO FALHOU" (r5/testes5.sh, r5/testes_saida.txt).
- Render: 1080x1920 30 fps, rc 0, vídeo 66,967 s, AAC 66,960 s, sobre o cena.js e1772aef… (r5/final/cena_render.js, r5/final/render.log).
- Mp4: md5 2dc99ac4ebe7bdd9409da226d8ea931f, 2009 quadros. Decode completo 0 erros. med.mjs OK, 0 ✗ (brilho máx 128,7; maior variação 22,1). Isolados 0. (r5/final/conferencias.txt, probe.txt, med.txt, dips.txt)
- Medidas do 08 (início/meio/fim): banco a 12,98/12,79/12,61% de lado da cabeça do publicano, inteiro na moldura; alt fariseu 0,254 e publicano 0,342.
- Folhas (NÃO olhadas com olhos) em r5/final/: folha_3s, folha_1s, folha_cortes, folha_07_08_09.
- Para o revisor olhar: p2 aparece sozinho no 04, 06 e 10 (p1 não cabe inteiro); p1/p2 seguem fora do 13; c07 mudou de lugar; fariseu do 08 perto do mínimo (0,254 ≥ 0,25).
- Falta: revisão independente (e olhar as folhas).
- Etapas marcadas com `node video-biblia/serie.mjs etapa` (só no arquivo local): o `pronto.sh etapa` faz commit e push, e o pedido da r5 é sem commit.

## Rodada 4 — PRONTA PARA REVISÃO (B1 de rev157/r3/RELATORIO.md: banco/cesta sobre a cabeça do publicano no plano 08)
- cena.js da rodada 3: v157/cena_r3_original.js (md5 f4a4a090…). cena.js NOVO (r4): md5 00a4d61bbee24bd2d73420bc20d2e1d8 (= v157/r4/cena_r4_p4.js = r4/final/cena_render.js).
- Mudou: (1) plano 08: `cesto.visible = false` (banco+cesta fora do quadro; desenhaP volta a mostrá-lo em todo quadro, o 10 e o 13 seguem iguais). c08 sem mudança.
  (2) regra (7b): mede também TOPO e BASE da caixa projetada das peças SOLTAS (caixa na tela ≤ 2× a largura da cabeça, SOLTA) e de quina reta
  (Icosahedron/Sphere fora: copas/pedras; REDONDA). Faixas da arquitetura que cruzam o quadro e copas não entram (a tentativa da 1ª metade da r4,
  r4/patch2.py, de medir tudo, puxava câmeras de 03/13/17/21 e a oliveira do 18 e quebrava ROSTO×FUNDO; descartada).
  (3) testes novos: bancoCabeca08 (c08 + banco da r3: falha -1,74…-0,24%) e pecaTopoLimite (banco sobe a partir de y 1,5 até 1,990%: falha) — r4/testes4.sh.
- Auditoria passo 1/30 --tudo: 0 erros, "OK: nenhum nomeado cortado..." (r4/aud_final.txt). 20 testes: todos FALHAM pela regra certa (r4/testes_saida.txt, r4/testes/).
- Render 1080x1920 30 fps, 2009 quadros, 66,967 s, AAC 66,96 s (r4/final/render.log, probe.txt). Decode completo 0 erros. med.mjs OK sem ✗. Isolados 0.
- Pixel 08 (x 360–700, y 860–1020; 21,3/22,2/23,2 s): sem o bloco escuro do banco; o fundo é a parede (média 65, desvio ~6, igual à do 06).
- Folhas (não olhadas com olhos) em r4/final/: folha_3s, folha_1s, folha_cortes, folha_08 (21,2–23,3), folha_jejuo10, folha_13.
- Não feito (d): plano 02 (mover o pobre à esquerda bate na regra (7b); para a frente não o afasta de j1 na tela) e 22 (alt já 0,262 ≥ 0,25).
- Etapas marcadas: auditoria, render, conferencias. Falta: revisão independente.


História 188-fariseu-publicano (Lucas 18,9-14) · áudio 153_fariseu-e-publicano.mp3 (66,16 s) · Cartoon 3D (cena.js + lib/mundo3d.js)
Saída: ~/Desktop/vídeos/video/v157/153_fariseu-e-publicano_cartoon.mp4 · Scratch: ~/.cache/videos-biblia-chat/v157/r3/

## Rodada 3 — PRONTA PARA REVISÃO (correção dos 2 bloqueantes de rev157/r2/RELATORIO.md)
- cena.js da rodada 2: v157/cena_r2_original.js (md5 206a2395…). cena.js NOVO (rodada 3): md5 f4a4a090b28f652a178c2b78560571a7 (= r3/cena_r3.js).
- Mudou: (1) plano 10: fariseu ≥ 40% (câmera C10), cesta num banco encostado nele, a mão esquerda desce, encosta na cesta e a EMPURRA (≥ 15% da largura na tela) com a cabeça virando; sem palmaLado; regra extra (11) EMPURRA (3 testes). (2) plano 13: câmera C13 saiu do eixo publicano→banco (x 0,2→−0,5); regra (7b) PEÇA×CABEÇA mede TODAS as malhas do lugar no render (raio) + testes bancoCabeca (câmera/banco da r2: falha) e pecaLimite. Ajustes de câmera/posição que a regra nova pediu: c08 (mais alta, alvo y 1,7), c11, c21/c22, cofre x 1,2, XF21 2,2, casa do caminho +0,8 m, pobre −2,9. Sondas removidas; batida do 15 com largura de mão real (85 un. = 156 px); lajes do átrio de baixo maiores (metros 10); 'sad' no fim do 15.
- Auditoria passo 1/30: 0 erros (r3/aud_w1.txt). 18 testes das extras: todos FALHAM no limite (r3/testes_w_saida.txt).
- Render 1080x1920, 30 fps, 2009 quadros, 66,97 s, AAC 66,96 s (r3/final/render.log, probe.txt). Decode completo: 0 erros. med.mjs: OK, sem ✗ (r3/final/med.txt). Quadros isolados (dips): 0. Etapas marcadas: auditoria, render, conferencias.
- Folhas (NÃO olhadas com olhos: o construtor não vê imagens do Mac) em r3/final/: folha_3s.jpg, folha_1s.jpg, folha_cortes.jpg, folha_jejuo10.jpg (plano 10, 26,05–28,8 s), folha_13_e_pisos.jpg (plano 13 e pisos 16/44 s).
- Falta: revisão independente (e olhar as folhas).
