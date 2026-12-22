# v163

História 189-zaqueu-cenario3d · Lucas 19,1-10 (Jesus e Zaqueu em Jericó) · áudio 159_encontro-jesus-zaqueu.mp3 (65,57 s; DUR 65,58)
Formato: `cena.js` + `lib/mundo3d.js` (cenário 3D, cartões 2D). Saída: video/v163/159_encontro-jesus-zaqueu_cartoon.mp4
Scratch: ~/.cache/videos-biblia-chat/v163/ (probe.mjs = cartões na tela + caixas da auditoria; regras.mjs = folgas reais das regras próprias;
mede.mjs = brilho, rosto×fundo, sombra dos cartões, profundidade; cam.py/busca.py = pré-triagem de câmeras; aud_final4.txt; teste_*.txt; med2.txt)

## Etapa atual: conferencias (r1 corrigida, pronto para a revisão independente) — cena.js md5 2c8911e1771c7df23d9ecf559ce5c442 (ver "5º construtor"; a lista abaixo é da versão r0/r1)
- [x] 22 planos pelas palavras-gatilho; 3 lugares novos: POSTO de impostos na porta de Jericó (mesa, moedas, balança, baú, toldo);
      RUA de Jericó com a multidão e a FIGUEIRA-BRAVA (sicômoro: tronco grosso, galho baixo onde ele pisa, galho de cima onde a mão segura, copa à direita);
      CASA de Zaqueu (frente na rua com portão em arco; pátio a céu aberto com mesa baixa comprida, bancos, porta da despensa, bacia, escada)
- [x] regras próprias (extras) e testes que FALHAM no limite: arestaCabeca 0,00% e arestaLimite 1,99% (regra < 2%); copaCabeca 2,200 raios (regra ≤ 2,2);
      pesSoltos 4,0 cm (regra ≥ 4 cm); levantaPouco 14,90% (regra < 15%); colunaBorda 14,90% (regra < 15%)
- [x] folgas reais no vídeo (regras.mjs): aresta ≥ 2,42% (plano 02); copa ≥ 3,18 raios; pé no galho 0 cm; "se levanta" 19,8%; coluna de luz ≥ 20,3% da borda
- [x] auditoria passo 1/30: TOTAL 0 (aud_final4.txt)
- [x] render (render.sh, trava): 1080x1920, 30 fps, 1991 quadros, 66,37 s; áudio AAC 66,35 s (−16,3 dB médio; o mp3 tem −16,2 dB); decode ffmpeg sem erro
- [x] med.mjs: OK (brilho máx 127,8; maior variação 22,8 em 0,5 s; sem céu cinza); quadros isolados escuros (queda > 3 contra os 2 vizinhos): 0
- [x] folha de contato: folha_v163.jpg (23 quadros, um por plano) e sheet_v163.png (1 a cada 3 s)
- [ ] teste do estranho: NÃO foi possível olhar as imagens (a sessão do construtor não vê arquivos do Mac); só números. O revisor precisa olhar a folha e o vídeo.

## Pontos fracos conhecidos (para o revisor)
- rosto × fundo (mede.mjs, meio do plano): plano 02 Zaqueu 152 contra fundo 151 (p95 193); plano 13 p4 126 contra 132 (p95 185). Nos outros o rosto é mais claro.
- sombra dos cartões no chão: plano 15 (close à mesa) 0%; planos 07–10 (câmera baixa, pés fora do quadro ou no galho) 0,01–0,11%.
- profundidade "perto" = 0 nos planos 03 e 06–09 (sem objeto a menos de 4 m da câmera); pátio sem "longe" (muro alto).
- margens de altura: vários planos com o foco a 26–29% para o mínimo de 25% (03, 04, 05, 06, 08, 09, 22).
- regra 156 (plano final com todos os figurantes do lugar): o plano 22 mostra só Zaqueu e Jesus (a pobre e o homem ficam fora do quadro vertical).
- "e jesus responde" (plano 18): Jesus se vira e sorri; a fala começa no plano 19.

## Revisão r1
Veredito: **REPROVADO** (revisor independente; parecer completo em ~/.cache/videos-biblia-chat/v163/rev/r1/PARECER.md). Passaram: md5, decode, audit (OK), os 6 `--teste` falham,
med OK, sincronia e áudio, sem turbante2, luz de Deus, lugares próprios.
Bloqueantes:
1. Plano 04, 12,867 s ("nada"): a cabeça de Zaqueu salta 53,8 px num quadro (pulo/dx/look/expressão por limiar `t < P('nada')`). Rampa ≥ 0,3 s; expressão fora de ±0,3 s.
2. Cabeças encostadas/sobrepostas no contorno desenhado (regras 195/189): plano 03 (d1×d2 ~20–25%, d2×p3 ~30–37%, Jesus×d1 vão 0), 13 (p1×p4 ~11%), 21 (p2×p4 ~10%, p1×p2 ~3%), 04 (Zaqueu×p4/p2 vão 0). Vão ≥ 1% e regra 195 em `extras` com teste que falha.
3. Rosto = fundo (guia 3D regra 4): plano 02 Zaqueu 152×151, diferença de cor 6 (fundo p90 189); plano 13 p4 133×134, diferença de cor 14. Fundo mais calmo/escuro atrás da cabeça.
4. Figueira cortada: plano 06, palavra "figueira" (18,38–18,82): a copa fica quase toda fora do quadro (folhagem 1,8–2,2% da tela; 07 0,6%; 09 0,02%). A árvore inteira na palavra (regra 182).
5. Regra 156: o plano final (22) só tem Zaqueu e Jesus; p3/p5 fora do quadro e p1/p2/p4 ausentes. Todos os figurantes do pátio no plano final.

## Correção r1 (construtor, 22/12) — em andamento
Base: cena.js d1a9d7c5981adefbcc75362e69f080c5 (cópia em ~/.cache/videos-biblia-chat/v163/cena_r1_antes.js). Scratch: ~/.cache/videos-biblia-chat/v163/r1c/
(geo.mjs = projeção dos cartões sem navegador; otim22/cam21/cam03/tree06 = busca de câmera e lugares; pr.mjs = sonda no navegador).
- [ ] 1. plano 04 "nada": rampa de 0,45 s (pulo, dx, olhar) + expressão depois de 'nada'+0,35 s; trocas por limiar nos planos 01, 06, 11, 12, 15–19 (olhar, mão, passo, expressão)
- [ ] 2. cabeças (03, 04, 13, 21) + regra 195 em extras com teste no limite
- [ ] 3. rosto × fundo (02, 13)
- [ ] 4. figueira inteira no 06 na palavra
- [ ] 5. plano final 22 com todos do pátio

### 2º construtor (22/12, desde 11:15) — continua daqui
Cópia do cena.js que recebi: r1c/cena_b615.js (md5 b615d0a0…). Patches: r1c/patch3.py, patch4.py (+ ajustes no 13). Medidas com r1c/cab2.mjs (contorno desenhado) e r1c/fundo2.mjs (rosto × fundo).
- [x] 1. plano 04 "nada": já estava no b615 (rampa 0,45 s; expressão em F('nada')+0,35). Trocas por limiar dos outros planos também já estavam.
- [x] 2 (parcial). plano 03: multidão ao lado de Jesus (d1 +0,9/−0,9; d2 −0,85/−1,9; p3 +0,35/−3,0) e câmera que acompanha o passo → vão mín. 7,2%.
      plano 04: ESP p2 [−0,85, −1,9], p4 [0,65, −1,9] → vão mín. 4,8%. plano 13: p4 em GX−3,7/5,2, câmera [GX−4,81,1,8,8,83]→[GX−2,37,1,0,4,11] fov 63 → vão 5,4%, os 3 no quadro; plano 14: p2 em GX−1,5 → vão 8,9%.
      FALTA: 21 e 22 (roda final) e a regra 195 em extras.
- [x] 3. plano 02: câmera [2,6,1,1,1,2]→[−1,5,0,92,−1,3] → rosto 154 × fundo 116–122 (dif. cor 56–66; p90 144–186). plano 13: casinha na sombra no vão ao lado da casa (x −6,95) → p4 133 × 99 (p90 124, dif. cor 61).
- [ ] 4. figueira (06): copa nova compacta em teste (r1c/tree06b.mjs, t06p_*.txt).
- [ ] 5. plano 22 com os 7 (r1c/s22d.mjs).

### 3º construtor (22/12, desde 12:30) — continua daqui
Recebi o cena.js 2aeaf266… (o 2º construtor já tinha a regra 195 em extras, os testes cabecasEncostadas/cabecasLimite e o rodaFinal com os 7, mas 03/21/22 ainda tinham vão 0). Backup: r1c/n/cena_antes3.js. Ferramentas novas em r1c/n/: opt3.mjs (otimizador no motor real, contorno desenhado das cabeças, mesma conta da regra 195), tree06h.mjs/cam08.mjs/copaScan.mjs (figueira), fol.mjs (fração de folhagem).
- [x] 2. cabeças: plano 03 (p3 em +1,53/−3,19: vão ≥ 4%), 21 (câmera [4,5, 3,98, 1,11]→[1,45, 0,8, 0,54] fov 50,4; vão mín. 1,41%), 22 (7 no quadro; vão mín. 1,4%); regra 195 já em extras com testes cabecasEncostadas (03) e cabecasLimite (13).
- [x] 5. plano 22: p1, p2, p3, p4, p5 + Zaqueu + Jesus no quadro (câmera [4,47, 3,4, 1,27]→[0,92, 0,31, 0,49] fov 50,2), todos os pares com vão ≥ 1%.
- [x] 4. figueira (plano 06): copa nova baixa e compacta (5 tufos, x 6,1–7,3, topo 5,0), galhos encurtados; câmera [4,41, 2,27, 3,7]→[5,8, 2,48, −2,73] fov 50,8 com a árvore inteira em 18,38–18,82 s e Zaqueu 26–28%; plano 08 com câmera de frente (copa a ≥ 2,9 raios da cabeça). Folhagem na tela: 06 1,8→8,0%, 07 0,5→2,1%, 08 4,9→4,1%, 09 0→0.
- [ ] conferências finais (testes, auditoria, mede/cab2/fundo2, render, folha) em andamento.

### 4º construtor (22/12) — continua daqui
Recebi o cena.js 23461ba36a85b4c24b20245ad5a9a4ef (13:41; mais novo que os testes de r1d de 13:22–13:29, cuja auditoria deu TOTAL 877).
Backup: ~/.cache/videos-biblia-chat/v163/r1e/cena_inicio.js. Scratch: ~/.cache/videos-biblia-chat/v163/r1e/.
Últimas mexidas do 3º (vs r1c/n/cena_antes_arvore.js): copa da figueira compacta (5 tufos), câmeras 06/08/13/21 novas, p2/p4 do 02 mais para trás,
o povo do 13/14 em x −6,47/−5,48/−4,67, sem a planta no vaso (−4,4, 0,9) do pátio; o gancho window.OVR (medição) ficou no G().
- [ ] auditoria do cena.js recebido (r1e/aud1.txt) — em andamento
- [x] auditoria do cena.js recebido (r1e/aud1.txt, 14:13): TOTAL 595 — a última mexida do 3º ficou pela metade:
      11 cabeças Zaqueu × Jesus (vão 0, a máscara do contorno desenhado sobrepõe até 26% no fim do passo); 13 mãos p1×p2 a 6,3% (34,97 s);
      14 p1 cortado (x −1,31) e p1×p2 sobrepostos (a câmera antiga com o povo nas posições novas); 21 Zaqueu 38% e p5 25% meio escondidos atrás de p4;
      22 passa no audit, mas Zaqueu com alt 25,2% (no limite) e p2×p5 encostados na máscara (cab2). Bons: 03 (vão ≥ 2,99%), 04 (≥ 4,81%), 06, 13 (vão 1,49%).
- [ ] correções em ~/.cache/videos-biblia-chat/v163/r1e/h/ (cópia de trabalho; audit por trecho):
      11: câmera [4,3, 1,6, 3,1]→[4,55, 1,66, −1,11] e Zaqueu termina o passo em (5,0, −0,8) → sem vão < 3%, sem aresta (audit 11 OK)
      13: o começo do arco do cochicho junto do corpo (ARCO_C [415,565],[468,450]...) → mãos OK (audit 13 OK)
      14: câmera de frente [−5,5, 1,5, 10,6]→[−5,5, 1,2, 4,87] fov 50: os três inteiros (p4 −0,95…p2 0,87), p1 31%, p2 32% (mín. 30%), sem vão < 3%
      21/22: otimizador r1e/opt21.mjs (posições do povo no fim + as duas câmeras) em andamento

### 5º construtor (22/12, desde 15:14) — continua daqui
Recebi o cena.js 23461ba3… (audit 595) e a cópia r1e/h/cena.js 1ddb6cda… (11, 13, 14 corrigidos). Scratch: ~/.cache/videos-biblia-chat/v163/r1f/
(opt5.mjs = busca por geometria com as máscaras do contorno da regra 195, mascara5.mjs = tira as máscaras do motor, ver.mjs = mede um plano no motor: AUDIT, vãos, % visível de cada corpo e cabeça, rosto × fundo).
- [x] 21/22: disposição NOVA (vale nos dois planos, ninguém troca de lugar): p1 [-0,31, 1,1], p2 [1,68, 1,09], p4 [0,71, 0,84] junto do muro; p5 [-1,58, -2,2], p3 [-0,84, -1,62] na frente da mesa.
      As duas câmeras ficam no lado −z (o mesmo dos planos 18–20): cabeças contra o muro na sombra. rodaFinal(t, OLHA21 | OLHA22) muda só o olhar.
      21: [2,68, 2,32, -3,15]→[0,36, 1,78, 2,5] fov 60,1: p1 28%, p2 32%, p4 31%, Zaqueu inteiro na frente do p1 (rosto do p1 livre), menor vão 2,04%; Jesus, p3 e p5 fora do quadro.
      22: [-2,91, 4,49, -5,1]→[0,48, -0,56, 0,84] fov 34,7: Zaqueu 26,0%, Jesus 34,8%, 7 cabeças 100% livres, menor vão 1,99% (jesus × p1).
- [x] ganchos de medição (camAtX/CAMOVR e window.OVR) tirados do cena.js. Versões em r1f/: cena_hist_recebida_2346.js, cena_com_ganchos.js, cena_v5a.js (= história)
- [x] ajuste no 06: a ponta do galho baixo saía 18% para fora do quadro (x −1,18); encurtada até [4,14, 2,07, −1,46] (x −0,96). cena.js 2c8911e1… = r1f/cena_v5b.js (a auditoria recomeçou com ele)
- [x] os 8 testes falham (r1f/teste_*.txt): arestaCabeca 0,00%, arestaLimite 1,99%, cabecasEncostadas 0,00%, cabecasLimite 0,99%, levantaPouco 14,90%, colunaBorda 14,90%, pesSoltos 4,0 cm, copaCabeca 2,200 raios
- [x] auditoria completa 1/30: OK, 0 quadros com problema nos 22 planos (r1f/aud_final.txt, cena.js 2c8911e1…)
- [x] render 16:59 (r1f/render3.log): 1080x1920, 30 fps, 1991 quadros, 66,37 s; AAC 66,35 s, −16,3 dB (mp3 −16,2); mp4 md5 b116e927…; decode sem erro; med.mjs OK (r1f/med3.txt)
- [x] folhas novas: sheet_v163.png (do mp4, 1 a cada 3 s) e folha_v163.jpg (28 tempos, todos os planos). As antigas e o mp4 reprovado estão em r1f/.
- [x] 5 bloqueios da r1, medidos no cena.js final:
      1. 04: maior salto da cabeça de Zaqueu entre quadros 9,7 px (era 53,8)
      2. menor vão de cabeças (cab2): 03 3,40%; 04 ≥ 6,11%; 13 1,49%; 21 2,04%; 22 2,11%; sobreposição 0
      3. rosto × fundo (fundo2): 02 Zaqueu 154×115, dif. de cor 69 (era 6); 13 p4 133×110, dif. 43 (era 14)
      4. 06: copa e galho baixo dentro do quadro (x −0,96…0,82, topo 0,92)
      5. 22: os 7 no quadro, Zaqueu 26,0% (mín. 25%)
- Pontos fracos: 13 p1×p2 só 1,49%; 22 Zaqueu a 26,0% e na esquerda do quadro (x até −0,97); 22 rosto do p3 94 × fundo 112 (o único mais escuro que o fundo); 21 corpo do p1 63% à vista (rosto livre).
      Ninguém olhou as folhas ainda: este construtor só tinha medidas, não via imagens.
Etapa: conferencias — pronto para a revisão independente (nada aprovado, nenhum commit do vídeo).

## Revisão r2 — REPROVADO (3 bloqueantes)
Parecer completo: ~/.cache/videos-biblia-chat/v163/rev/r2/PARECER.md (cena.js 2c8911e1…, mp4 b116e927…). Os bloqueantes 1 a 4 da r1 estão resolvidos; o 5 foi cumprido em número e criou o item 1 abaixo.
- [ ] 1. 22 (60,17–66,37 s): cabeças empilhadas em coluna (olhos/v163.md). Recomendado: 21 com os três do lado de fora (frente da casa, como em 13/14) e 22 só com Zaqueu, Jesus, p3 e p5, em leque, câmera mais baixa. Alternativa: os sete em leque. Não tirar os três só do 22 (regras 156 e 113).
- [ ] 2. 02 (3,67–5,27 s): o poste do toldo cobre 25–27% do rosto de p2 (foco); regra 74, máximo 15%. Deixar 0%, com o poste a ≥ 2% da cabeça e sem perder o fundo escuro atrás de Zaqueu.
- [ ] 3. 20 (54,73–57,30 s): a mão estendida de Jesus sai 19 px pela borda esquerda; ponta dos dedos a ≥ 5% (≥ 75 px para dentro), sem mexer no TU_E da lib.
Na r3: conferir estes três e os planos mexidos (02, 20, 21, 22).

### Construtor r3 (22/12, desde 17:36)
Scratch: ~/.cache/videos-biblia-chat/v163/r3/ (cena.partida.js = 2c8911e1…; p1.py + p2.py geram h/cena.js a partir dela; pior.mjs = pior folga em todos os quadros de um plano). p3.py ajusta só o alcance da regra (7) e comentários. cena.js final (18:21): b4de2e898cedfb443e44c938dfaac020
- [x] 21/22: no 21 os três que murmuravam ficam do lado de FORA, diante do portão (como em 13/14); no 22 só Zaqueu, Jesus, p3 e p5, em leque, câmera a 1,3 m (era 4,49). Vãos entre cabeças: p3–Zaqueu 3,44%, Zaqueu–p5 3,28%, p5–Jesus 3,85%; alturas Zaqueu 25,88%, p5 25,32%, p3 24,96%, Jesus 32,88%.
      p3 fica do lado de Zaqueu (como no 17); p5 passou para trás, entre Zaqueu e Jesus; Jesus 17 cm para a esquerda dele em relação a 19/20 (BJF).
- [x] 02: caminho de p2 e p4 mudado; rosto de p2 0% coberto nos 48 quadros, poste a 2,07% da cabeça, p4–p2 2,41%; fundo de Zaqueu igual (148 × 114).
- [x] 20: alvo da câmera +0,10 m; ponta dos dedos a 7,29% da borda nos 77 quadros (era 19 px para fora).
- [x] regras novas em extras: (7) rosto coberto pelo cenário > 15% (teste rostoPoste), (8) dedos da mão estendida do foco < 5% da borda (teste dedosBorda).
      EXCEÇÃO da (7), para o revisor decidir: não vale para Zaqueu enquanto sobe (06) ou desce (11) pelo tronco. Sem ela, a auditoria acusava 12 quadros no 06: 18,17–18,37 s (7 quadros) e 18,70–18,83 s (5), rosto até 83% atrás de dois galhos; no 11, até 73%, 2 a 4 quadros por galho. O desenho de 06 e 11 não mudou: já era assim na r2.
- [x] auditoria completa 1/30 com a cena.js final: 0 problemas (r3/audit_full2.log); os 10 casos de teste falham como devem (rostoPoste em 21%, por causa da grade grossa; dedosBorda em 5,00%).
- [x] render 18:23 da cena.js final: mp4 7a0128c712f67cc7cb79108791e8e644 (mesmo md5 do render das 18:14: só mudou a regra, não o desenho). Decode sem erro, 1991 quadros, 66,37 s, áudio com atraso 0,0 ms em 10/30/55 s, brilho OK (med.mjs). Folhas novas sheet_v163.png e folha_v163.jpg (18:23).
- Deixado como estava: cotovelos do 12, sobrancelha em 17,5 s e 46–51 s, fresta pé/galho em 21–29 s.
- Para o revisor olhar: 21 e 22 (57,33–65,60 s, mais o respiro final) são câmera e poses paradas, só com piscadas, como na r2; com menos gente no 22, as piscadas caíram de 10 para 2 (63,3 e 64,5 s).
- [ ] falta: olhar dos olhos no mp4 final (pedido feito; só viram a prévia de 180 px por quadro) e revisão independente. Sem commit.

## Revisão r3 — APROVADO
Revisor independente, 22/12. cena.js b4de2e898cedfb443e44c938dfaac020, mp4 7a0128c712f67cc7cb79108791e8e644. Parecer: `~/.cache/videos-biblia-chat/v163/rev/r3/PARECER.md`. Sem bloqueantes; sem commit do revisor.
- Os 3 bloqueantes da r2 estão resolvidos em todos os quadros medidos: 22 com quatro lado a lado e rostos 0% cobertos; 02 com o rosto de p2 0% coberto; 20 com os dedos a 7,04% da borda.
- Sem regressão em 01, 02, 03, 19, 20, 21 e 22; 03–18 idênticos à r2. Auditoria OK, 10 testes falham como devem, som com atraso 0,00 ms. Olhos no mp4 final: defeitos vistos, nenhum.
- Galho na frente do rosto no 06 e no 11 (16 quadros): passagem natural, não bloqueia. Plano 22 parado: não bloqueia.
- Se a cena for reaberta (não bloqueante): trocar a exceção `NO_TRONCO` por aviso com tempo e %, ou por limite de duração com teste que falha; câmera lenta e mais piscadas no 22. O resto está no parecer.
