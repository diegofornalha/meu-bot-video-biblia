# v169
História 168-dez-virgens (Mt 25,1-13), áudio 165_mateus-25-1-13.mp3 (64,88 s). Retomado pelo construtor do chat em 21/12 (~17:46).
- Rascunho novo: ~/.cache/videos-biblia-chat/v169/ (bak/ = cópia do main.js 07:42 e das partes originais; ferr/ = buscas e medições); revisões: ~/.cache/videos-biblia-chat/rev169/
- Conferido: montar.py regenera o main.js 07:42 idêntico (md5 557137aa18d21fcaeffa639dd3bb4b7f); audit 1/30 desse estado = OK (8,5 min).
- Achado na leitura do código (regras 10/38/149): os planos 08 "saem" e 21 "saem correndo" tinham a CÂMERA ACOMPANHANDO as moças (deslocamento zero na tela) e nenhum
  _partida (a checagem da partida ficava desligada); o 25 "voltam" tinha i2 andando só ~24% da largura; o 23 "entra" não mostrava ninguém entrando (paravam diante da porta).
- Feito (r4, 18:00–18:50), tudo nas partes (montar.py regenera o main.js):
  * 08 "saem": câmera PARADA; i1 (foco, ~27%) anda 37% da largura e fica; i2/i4 saem pela borda da direita (_sai), i5/i3 (mais fundas, acima de i1 na tela) andam e ficam;
    _partida de todas; _grupo só até t0+0,2 e _conta168 na palavra "cinco" (como o 131 aprovado). Parâmetros: F8_168.
  * 21 "saem correndo": câmera PARADA; i3 e i1 correm para a ESQUERDA e saem pela borda (_sai/_partida); p1 FICA (foco, ~28%), a mão que apontava no fim do 20
    volta ao peito (regra 81). Runners sem pele mais escura que p1 (V1). F21_168.
  * 23 "entra": o noivo à ESQUERDA da porta chama; p1 vem da rua, cruza a soleira (~44,3–44,6) e segue para o fundo do salão, à vista pelo vão. Noivo 29%. C23_168.
  * 25 "voltam": câmera parada; i2 ENTRA pela borda da esquerda (_entra até 49,0) e anda 64% da largura (_partida); entra no foco quando inteira. i1 27,5%. C25_168.
  * 28: as duas com ~27,5% (antes 25%). C28_168.
  * 07: o potinho 25% maior em todos os planos (POTE_S = 1,25): 14% da altura no close (antes 11%).
  * testes.sh: +5 casos que PRECISAM falhar (partidaCurta, partidaCam, voltaCurta com o audit.mjs; saiFatia, entraTarde) — os 5 falham.
- testes.sh: as pastas temporárias passam a ser criadas no meu rascunho (antes iam para o rascunho do construtor anterior).
- Conferências (construtor do chat, 21/12 ~19:35–19:50), sobre o main.js md5 94d59f35acaf2d3cf505af72af2449ea (18:46:29):
  * montar.py regenera o MESMO md5 (conferido 19:36). audit_r4b (passo padrão 1/30) rodou 18:47:13–18:59:31, depois do main.js: OK, potinho 14%, porta 51%/46%.
  * testes_r4 (19:01–19:12): 0 "NÃO FALHOU". Render r4 19:01–19:06: video/v169/165_mateus-25-1-13_cartoon.mp4, 1970 quadros, vídeo 65,70 s, áudio 65,68 s.
  * decode completo: 0 linhas de erro (rc=0). med169: maior variação em 0,5 s = 12,9 (55,47 s); máx 88,1. dips: 0 quadros (1971 lidos). ceu: 0 faixas cinza, 0 linhas cinza; azul menor max−min 60,6, dourado 48,0.
  * folha de contato (3 s + cada corte): ~/.cache/videos-biblia-chat/v169/folha_r4/folha_{1,2,3}.png (NÃO olhada a olho: o construtor do chat não vê imagens do Mac).
  * posições na tela (ferr/estranho.out, e23.out): 08 i1 −0,52→+0,20 (36% da largura), i2/i4 saem pela direita; 21 i1/i3 saem pela esquerda, p1 fica em +0,55; 25 i2 −1,52→−0,31; 23 p1 anda PARA O FUNDO pelo vão (x tela 0,18→0,26; altura 27,7%→21,1%).
  * Pontos de juízo para o revisor (não são falha de checagem): 23 "entra" lê só pelo encolher (fundo), p1 fora do _foco e só UMA entra ("quem tá com tudo pronto" é plural) e o noivo fica do lado de fora; 22 "chega" curto (1,13 s).

## r2 (construtor do chat, 21/12 noite) — correção dos 6 bloqueantes da rodada 1 (VEREDITO rev169/r1, main.js r1 = 94d59f35…)
- Backup: ~/.cache/videos-biblia-chat/v169/bak/partes_r1/ (todas as partes r1), bak/main.js.r1, bak/ESTADO-HANDOFF.md.r1. Rascunho r2: ~/.cache/videos-biblia-chat/v169/r2/ (patch*.py, sondas aud.sh/p23.sh/pg.mjs, otimizadores opt*.tpl.js).
- EM ANDAMENTO (etapa construindo):
  * b4 pele/V1d: 04 com p3 no meio; 10/14 com p3 no meio (i2 na ponta); 05 foco i4; 16 i1+i5 (i1 à direita, como 15/17); 25 e 28 com i5 no lugar de i2.
    Nova checagem V1d (p_audit168.js): tabela de DESTAQUE do vídeo inteiro (_dest168, montada 1 vez antes do 1º quadro: wrapper de window.AUDIT no montar.py),
    min e MÉDIA da luminância de pele das imprudentes em destaque ≥ das prudentes. Testes: v1Destaque (posições da r1, acusa), v1DestUm (acusa), v1DestEmpate (não acusa).
  * b3: 05 e 06 em outros lugares/câmeras/arranjos (F5_168, F6_168 com REL) — ajuste por otimizador em curso.
  * b1: 23 refeito DE DENTRO (C23_168): p1, p5 e o noivo cruzam a soleira um de cada vez e vão para a direita (câmera parada, 146°: 33° do 24).
    Nova PA (rosto do _foco atrás da parede = ERRO) + a cor do rosto pula rosto atrás da parede (montar.py, corRostos). Testes pa001/pa000.
  * b2: 21 com quem corre no _foco (janelas fixas F21.foco) e ≥ 25% — otimizador em curso. b5: 08 (F8) — otimizador em curso.
  * b6: testes no limite: partida2q/partidaLim (08), volta2q/voltaLim (25), saiUlt/saiPenult e saiAntes/saiDesde (21), entra2q/entraLim (25), partidaCam 1 mm no último quadro.

## r2 (continuação, construtor do chat, 21/12 ~23:15) — rascunho ~/.cache/videos-biblia-chat/v169/r2c/
- Estado encontrado: main.js 4205da1a… (= r2b/main.js.2126, partes = r2b/partes_2126); audit_b (21:26–21:34) rc=0 OK. b2 (21: i1 31%/i3 30% no _foco com _sai), b3 (corte 04→05 29,7 e 05→06 19,6 de diferença de pixels, antes 7,7/6,5),
  b4 (V1d + destaque redistribuído), b5 (08: i5–i1 22% de folga lateral, antes 3,2%) e b6 (pares no limite) já estavam no main.js. Pendente: b1 (23) — o noivo só ficava 32% da largura À VISTA
  (rosto fora da parede) e o _grupo valia só 44,30–44,55. Em ajuste (r2c/o23b.tpl.js).
- [r2c] b1 (23) FEITO: o noivo vem mais cedo (t0 43,25) por uma linha 0,2 m mais longe da parede (z +0,6: sem encostar a cabeça na de p5 no vão) e segue mais para dentro ([-1,0, -1,6]);
  _foco com as janelas MEDIDAS (inteiro a 5% da borda, rosto à vista, ≥ 25%, sem erro da AUDIT nele): p1 43,095–44,553, p5 44,162–45,32, noivo 44,928–46,2; dois _grupo:
  'quem tá com tudo pronto' [p1,p5] 44,162–44,553 e 'entra com ele' [p5,noivo] 44,928–45,32. A _partida do 23 agora conta SÓ os quadros com o rosto À VISTA (fora da parede).
  Deslocamento na tela dentro do _foco: p1 51,6%, p5 50,9%, noivo 43,9% (antes 27,5%); à vista: 107% / 107% / 49% (antes noivo 32%). Altura mínima no _foco 29,3%.
- [r2c] main.js FINAL md5 71a7ac66dc600f87bf1a7ee797ac73ef (montar.py regenera o mesmo). Cópia das partes: r2c/partes_final.
  * audit (1/30) 23:43:10–23:54:10 rc=0 "OK: nenhum nomeado cortado ou bloqueado"; potinho 14%, porta 51%/46% (r2c/audit_c.txt).
  * testes.sh 23:43–23:57: 99 linhas, 0 "NÃO FALHOU" (r2c/testes_c.txt).
  * render 23:58:20–00:00:13 rc=0: video/v169/165_mateus-25-1-13_cartoon.mp4 (22/12 00:00, md5 1e5d0d75…), 1971 quadros, vídeo 65,70 s, áudio 65,68 s.
  * decode completo rc=0, 0 linhas de erro. med169: máx 91,8; maior variação em 0,5 s 15,6 (8,37 s). dips: []. ceu: 0 faixas/linhas cinza (azul 60,6, dourado 48,0).
  * difs (sonda do revisor) no mp4: 04→05 28,1 (r1 7,7), 05→06 17,7 (r1 6,5), 19→20 16,5 (r1 14,4); 0 picos fora dos cortes. Folha de contato: r2c/folha_c/folha_{1,2,3}.png (não olhada a olho).
