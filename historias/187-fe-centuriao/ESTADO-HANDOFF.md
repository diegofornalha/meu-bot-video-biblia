# v141

História 187-fe-centuriao · Mateus 8,5-13 / Lucas 7,1-10 (A fé do centurião) · áudio 137_a-fe-da-centuriao.mp3 (56,62 s; DUR 57,06)
Formato: cena.js + lib/mundo3d.js. Saída: video/v141/137_a-fe-da-centuriao_cartoon.mp4. Scratch: ~/.cache/videos-biblia-chat/v141/ (partes/ = o cena.js em 5 pedaços; iter.sh monta + audita; medir.mjs = brilho e rosto×fundo; ascii.mjs = o quadro em letras)
Aviso: no _timestamps.json as ~33 primeiras palavras (até "meu") estão comprimidas em 0,12 s e "servo" ocupa 0,12-4,9 s; a fala real da 1ª frase foi tirada do silencedetect do mp3 (pausas 1,64 / 4,10 / 5,92 / 7,85 / 9,82 / 13,33 s). Os planos 01-06 usam segundos literais; do "sofrendo" (índice 36, 11,82 s) em diante, só palavras (por índice).

## Construtor 2 (22/12): etapa atual = auditoria
- Os 6 "NAO FALHOU" eram de dois tipos:
  - teste mal lido (grupo, presenca, aberto): a regra falhava, mas o audit.mjs sem --tudo corta a lista em 6 itens e a mensagem ficava escondida; o testes.sh novo (scratch c2/testes.sh) usa --tudo.
  - regra quebrada (corte, posecorte): o AUDIT chama extras duas vezes no mesmo t e devolve a 2ª; a 1ª trocava o ANT pelo quadro atual e a 2ª não comparava nada. A regra nunca acusou nada, nem no vídeo. Agora ANT = sempre o último quadro de um t ANTERIOR (CUR guarda o atual).
  - regra que media o declarado (moldura): conferia a variável MOLD, não o desenho; o teste apagava o desenho e a regra não via (regra 188). Agora mede o grupo MOLDURA da lib (visível e diante da câmera).
  - posecorte agora tem dois casos: mão direita de Jesus a 60,5 px no corte (limite 60) e troca de expressão (posecortee).
- Edição direta no cena.js (o scratch partes/ ficou para trás; não use mais o iter.sh).
- Com o CORTE/POSECORTE funcionando, a auditoria achou 3 cortes errados (corrigidos): 04→05 servo sad→angústia (o 04 já é angústia); 13→14 centurião (o 14 começa triste no "fala" e passa à calma no "só", 21,9 s, fora da janela de "palavra"); 30→31 a mão do servo saltava 156 px (no 31 ele anda com as mãos abertas do fim do 30). O POSECORTE compara os olhos pelo OLHOS_FALA da lib (falaTriste e sad são o mesmo rosto; o fala() alterna os dois).
- AUDITORIA FEITA (cena.js md5 ddb48e957eb64963691560a28311ee4b): passo padrão 1/30, TOTAL 0 ("OK: nenhum nomeado cortado ou bloqueado"). 14 casos --teste, todos FALHA COMO DEVE (scratch c2/testes3.txt).
- [x] leitura dos documentos e do modelo 182 (e das 183/184 para as regras próprias)
- [x] pasta com index.html e _timestamps.json
- [x] cena.js: lugares novos RUA DE CAFARNAUM (villa do centurião com pórtico, casa grande de cal, casas de basalto, sinagoga, cais, lago com barcos e redes), PÁTIO (peristilo com tanque), QUARTO do servo, BANQUETE DO REINO (terraço com pérgula, mesa, lanternas, muro com portão)
- [x] 9 regras próprias em extras (LUZ, ARESTA, FACHO, PULO, CORTE, ABERTO, GRUPO, PARALISIA, PRESENCA), cada uma com caso em teste()
- [x] auditoria passo 0,5: poucos itens (ver abaixo)
- [ ] auditoria passo 1/30, --teste de cada regra, folha, render, med

## Falta
- audit 1/30 com TOTAL zero, testes, folha, render, med, md5

## Bloqueantes
- (nenhum conhecido)

## Render 1 (cena ddb48e95…): REPROVADO no med
- render ok (57,43 s), decode sem erro, mas med.mjs: 5 ✗ "céu cinza" nas faixas 0–20% do plano 01 (0–1,73 s): a névoa do DIA (#c9dcf0) deixava o céu, as colinas e o lago cinzentos com o exp .66 do plano.
- Correção: a névoa da RUA virou azul de beira de lago (#9ec4f4), em TODOS os planos da rua (regra 160: mesmo lugar e hora). Conferido direto na página com a máscara do med (scratch c2/ceu.mjs): 0–1% de pixels cinza nas faixas do plano 01 (antes 58–78%).
- Cadeia inteira de novo (c2/cadeia.sh c4).

## FINAL (construtor 2) — etapa: conferências feitas, aguardando revisor
- cena.js md5 a7377930a83f40ddc8259aafb71d96af
- audit passo padrão 1/30: TOTAL 0 ("OK: nenhum nomeado cortado ou bloqueado; planos conferidos") — c2/aud_c4.txt
- --teste: 14/14 FALHA COMO DEVE, 0 NAO FALHOU (luz, aresta, facho, pulo, corte, aberto, grupo, paralisia, presenca, moldura, luzdeus, posecorte, posecortee, barba) — c2/testes_c4.txt
- render: video/v141/137_a-fe-da-centuriao_cartoon.mp4 (h264 1080x1920 30 fps, 57,43 s; aac 57,42 s), md5 268765a974e426246ccf1561a9598a63
- decode completo (ffmpeg -v error -f null -): rc 0, nada no stderr
- med.mjs: 0 ✗ ("OK: brilho e céu dentro das regras 15/23"); brilho máx 113,6; maior variação em 0,5 s = 24,9 (41,13 s, corte 23→24)
- folha: ~/.cache/videos-biblia-chat/v141/c2/folha-final-1s.jpg (57 quadros); números por plano em c2/medir_c4.txt (rosto×fundo) e c2/faixas.txt (textura por faixa e cantos)

## Construtor 3 (22/12) — correção da rodada 1 do revisor — etapa atual: correção (em andamento)
Scratch: ~/.cache/videos-biblia-chat/v141/c3/ (e1/e2/e3.py = as edições; cortes.mjs = tamanho/posição de cada pessoa em cada corte; ver.mjs = mapa ASCII de um quadro da página + projeções; solve13/25.mjs = busca de câmera; testes.sh e cadeia.sh = cópias do c2 com os casos novos). Cópia do cena.js de partida: c3/cena_antes.js (a7377930…).
- [x] 1 primeiro plano: primeiroPlano() agora decide UMA vez por plano (lado, ponto no chão e escala), redesenhando todos os quadros do plano para medir câmera e cabeças; a peça fica PARADA no mundo (só a parallax da câmera a move) e só entra se estiver diante da câmera e longe das cabeças em todos os quadros.
- [x] 2 poça do plano 30: a poça virou uma malha 46×32 que se deita sobre o que está embaixo (lençol 0,485 na cama, chão fora, descida de 8 cm na beira); sempre visível, segue o servo sem salto (sem o "base" que descia de 0,48 a 0).
- [x] 3 jump cuts: 07 mais aberto (4,0→3,7), 08 mais perto (3,0→2,75), 09 mais aberto (5,2→4,9), 10 mais perto (4,0→3,7), 11 mais aberto (5,0→4,7), 29 mais aberto (4,5→4,35), 30 mais perto (3,15→3,3); 26+27 viraram um plano só ('26 vira e manda', órbita 166→178°). Regra JUMP CUT sem a isenção de 1 m/20°, em TODO corte e para todo cartão visível nos dois lados; casos novos jumpcut (tamanho 14,9%) e jumpcutx (posição 9,9%), no corte 09→10 (câmeras a 40° uma da outra).
- [x] 4 plano 13: câmera do lado do lago, atrás e à direita do centurião, olhando para a villa: ele à esquerda (alt 0,32→0,35), a porta e o pórtico à direita (porta x 0,18–0,44; pórtico 0,17–0,81; telhado do pórtico y 0,62); a mão (TU_DM) e o olhar para a porta. O pórtico da villa ficou mais estreito (colunas a 2,1 m da porta; o escudo foi para x0+3,3). Plano 02: órbita 168→172° (a villa sai inteira do quadro).
- [x] 5 plano 25: câmera mais perto e mais de frente, o trio mais junto (−2,6/−1,9/−1,2): alt mínima 0,30 (era 0,2503).
- [x] não bloqueantes: plano 01 com a exposição da RUA (0,98, era 0,66); quarto com outro arranjo (prateleira: 1 pote, 1 cesto, 2 panos dobrados; chão: barril e cesto no lugar dos 2 vasos); PARALISIA com 2 casos novos (paralisial: 2,01 cm; paralisiab: 0,00101 rad).

## Maestro (22/12 11:15): construtor 3 terminou a cadeia c3/cadeia_r3 (cena 93647c48…, mp4 70bc8052…): audit TOTAL 0, testes 18/18 FALHA COMO DEVE, render ok, decode ok, med 0 ✗. Aviso: c3/saltos_r3.txt = "1 saltos locais > 20 num quadro (fora de corte)", para o revisor julgar. Etapa: revisao (rodada 2).

## Revisor rodada 2 (r3, 22/12) — etapa: conferências objetivas
- md5 conferidos: cena 93647c48… e mp4 70bc8052… (iguais aos do handoff). ffprobe: h264 1080x1920 30fps 57,43 s; aac 57,42 s.
- decode completo: rc 0, 0 bytes. med.mjs: 0 ✗ (rev/r3/med.txt).
- aviso de salto (c3/saltos_r3.txt): quadro 1597 (53,23 s, plano 30 servo curado), bloco col3/lin5, -25; série em rev/r3/serie.mjs: queda 170→145 e recuperação gradual 149,158,165… (borda de figura em movimento, sem piscada nem retorno ao valor anterior).
- audit padrão e 18 testes: rodando em rev/r3/cadeia.sh (resultado em rev/r3/cadeia.txt).
- LIMITE: nesta sessão o revisor não tem como trazer imagens para olhar (sem ssh_download/Read remoto); a conferência visual é só por mapas ASCII/números.
- (r3) audit --tudo OK; 18/18 FALHA COMO DEVE, 0 NAO FALHOU; decode rc 0; med 0 x. SEM VEREDITO: sem ver imagens, a parte visual (a, c, e) não foi feita. Ver rev/r3/VEREDITO.md.

## Revisor visual rodada 2 (r3, 22/12)
APROVADO (visual, rodada 2, v141, mp4 md5 70bc8052...)

Bloqueantes: nenhum.

Os 5 da rodada 1:
1) Primeiro plano: so aparece no plano 13 (jarro grande no canto inferior direito) e no 23 (barril/cesto na quina esquerda); longe de cabecas e rostos, sem tapar ninguem.
2) Poca/cama do plano 30: sem poca estranha. Quadros 1595-1599 (53,17-53,30 s): o servo se ergue, as pernas descem pela beira da cama e o lencol acompanha, sem retorno. O "1 salto local" do 1597 e so o corpo em movimento (no 1596/1597 a barra da tunica aparece um instante como retangulo claro); dura 1-2 quadros e nao se nota a 30 fps. Aceito.
3) Jump cuts: 07->08, 08->09, 09->10, 10->11, 11->12, 26->28, 28->29, 29->30 vistos antes/depois (+-0,04 s); mudam tamanho e angulo de forma clara. Nenhum jump cut.
4) Plano 13: centuriao a esquerda, villa com porta e portico a direita, lago/ceu ao fundo; a mao aponta para a casa. Bom. (o escudo redondo fica logo acima/direita do elmo: nao toca, mas e o ponto mais perto da regra "nada junto da cabeca").
5) Plano 25: trio junto, de tamanho legivel (alt ok), rosto contra parede escura de tijolo, chao com sombra.

Nao bloqueantes:
- O muro de barro da rua e o fundo de quase todos os planos 06-23 e 26-28: pouca variedade de fundo, so muda o angulo.
- Plano 25: o salao iluminado nao aparece; so parede de tijolo e grama (dentro da moldura de lembranca, funciona como "de fora/trevas", mas e simples).
- Plano 31: coluna do portico logo atras da cabeca do servo (nao a cobre, contraste bom).
- Plano 21: janela em arco encostando no cabelo de Jesus.
- Sem facho de luz visivel nos planos 29/30 (so o brilho morno na cama).
Texto biblico: centuriao, servo paralitico, "nao sou digno", "diga uma palavra", banquete do Reino (24, moldura dourada) e os de fora (25), cura a distancia (29-30): tudo presente e coerente.

Quadros vistos: 1 por plano (30 planos, 400x712 em folhas 3x2, s1-s5.jpg); plano 24/25 grandes (big24.jpg); plano 30 quadros 1595-1599 (q1595.jpg) e 6 quadros do plano 30/31 (p30.jpg, end.jpg); 10 cortes antes/depois (cutsA.jpg, cutsB.jpg).
