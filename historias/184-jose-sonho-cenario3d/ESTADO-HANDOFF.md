# v187

História 184-jose-sonho-cenario3d · Mateus 1,18-25 (José, o sonho do anjo, recebe Maria) · áudio 183_jose-sonho-do-anjo.mp3 (71,38 s de fala; DUR 72,18)
Formato: `cena.js` + `lib/mundo3d.js` (cenário 3D, cartões 2D). Saída: video/v187/183_jose-sonho-do-anjo_cartoon.mp4
Scratch: ~/.cache/videos-biblia-chat/v187/ (partes/ = o cena.js em 4 pedaços; tools/ = sonda, medir, resumo, ceu)

## Feito
- [x] leitura: brief_comum, avisos, CENARIO-3D, CONTRATO, REGRAS-CURTAS, modelo 182, mundo3d/audit-page/cast
- [x] pasta com index.html do modelo e o _timestamps.json
- [x] cena.js: 28 planos, 5 lugares novos (ruela de Nazaré com a oficina e o pátio de Maria, manhã e noite; oficina por dentro; quarto de José; visão dourada do sonho; morro do profeta)
- [x] 9 regras próprias em extras (LUZ, ARESTA, FACHO, PULO, CORTE, LEVANTA, SONO, ABERTO, BARRIGA), cada uma com caso em teste()
- [x] audit passo 0,1: TOTAL 0

## r1 (construtor chat)
- [x] audit passo padrao TOTAL 0 (cena.js md5 9c966ec7); ajustes: bebe/barriga com bracos mais abertos, mao de Maria e Jose no plano 26 com tempos separados, anjo(.12) sem maos dadas com Jose, povo sem concha, facho --teste agora por bisseção (1,01 meia-largura)
- [x] --teste das 9 regras: todas falham no limite
- [x] render (sh tools/render.sh): video/v187/183_jose-sonho-do-anjo_cartoon.mp4, 72,93 s, 2188 quadros, decode ffmpeg sem erro; med.mjs OK (maior variacao 25,6 em 0,5 s)
- [x] conferencia por pixels (scratch v187/tools/pix.py): sombra no chao, rosto x fundo, profundidade (ver relatorio)
- pendente para revisor: rosto x fundo em luma baixo em 1 (Jose), 12, 25; sombra de chao fraca em 14 e 21 (poca de luz clareia o chao)

## Falta (antigo)
- audit passo padrão (rodando), --teste de cada regra, render, decode, med, folha

## Bloqueantes abertos
- (nenhum conhecido)

## r2 (construtor chat) - cena.js md5 d7972ed19069dec7e9d6558f3ac34c96
- [x] OCLU nova (9 pontos do rosto atras de peca opaca) + --teste oclu; poco movido de x 1,4 para 3,1; caixote e vaso de primeiro plano no plano 7
- [x] CORTE com replay (ANT.err); --teste corte falha so por CORTE (0,499 m); plano 23 com camera nova (1,5 m e 25 graus do 22)
- [x] rosto x fundo: exposicao do mundo por plano (EXPF), VISAO13, plano 16 com brilho no corpo e p3/p4 trocados; minimo 8 em GL so no anjo recem-nascido (escala .12)
- [x] audit padrao e --tudo OK; 11 --teste falham; render 2188 quadros (o render escreve 2165 no log, o mp4 tem 2188), med OK max 26,6
