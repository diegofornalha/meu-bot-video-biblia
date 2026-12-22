# v162 — estado do trabalho (história 160-mao-seca, áudio 158_cura-homem-mao-seca)

## Feito
- (21/12 tarde) Retomada. main.js ad20a770… = remontagem sem mudança (montar.py regenera o mesmo md5); o mp4 de 03:36 já era desse md5.
- Folha de contato do mp4 antigo olhada (scratch v162/c2: pag_pl_*.jpg, fr/strip_*.jpg; servidor http 127.0.0.1:8762 do scratch c2, pid em c2/http.pid).
- Defeitos achados e corrigidos (rodada r2; partes antigas em v162/bk/partes_antes_r2/):
  1. BANCO: o contorno da ponta de cada trecho (vão de 2 cm) desenhava um "pauzinho" preto em pé junto das pessoas (02, 04, 05, 07, 11, 14, 15) → trechos encostados e sem contorno (p_lugares160).
  2. COLUNA de luz do 18 não tocava a mão (ponta visível ~70 px acima) e tinha "contas" (peças a 0,8 da altura) → 5 peças a 0,5 da altura, a ponta visível (alfa 0,25) na mão (p_render160).
     A AUDIT LM passou a medir a ponta DESENHADA (alfa 0,25 da peça mais baixa, regra 188) em vez do alvo declarado; o teste luzLongeLimite usa a mesma medida.
  3. GOTAS do 18 surgiam e sumiam num quadro (os saltos de 45,9–46,7 s do saltos.txt) e uma passava rente à bochecha → crescem/encolhem, convergem e chegam à mão; do lado do rosto só 0,15 m.
- Saltos que NÃO são defeito: 5,40 (início do gesto da mão seca subindo), 39,87 e 47,37 (troca de expressão padrão do motor, `troca`/e: t<T).

- r2 ajustes depois do 1º render de teste (17:14): a coluna ainda parava ~75 px acima e ~38 px à direita da mão (o atras() é horizontal) → coluna e gotas atrás da mão NO RAIO da câmera;
  a ponta medida passou a ser o alfa 0,5 (a 0,25 a luz some na parede clara); as gotas TODAS do lado de fora (longe do rosto) e atrás da coluna (à frente dela o
  brilho somado estourava o amarelo da gota: GLOW COM BORDA DURA 12–23 em 46,27–46,7). main.js e36bad76a04f38b1b8b1bbe0500ddb17.
- Cadeia: c2/ferr/cadeia.sh <logs> (audit → render → decode → testes → med162/dips/ceu/saltos). Rodando em v162/logs4.

- Cadeia final (logs em ~/.cache/videos-biblia-chat/v162/logs4), main.js e36bad76a04f38b1b8b1bbe0500ddb17:
  audit 1/30 "OK: nenhum nomeado cortado ou bloqueado" (0 erros) · render 1795 quadros, vídeo 59,87 s / áudio 59,84 s · decode rc 0, 0 bytes de erro ·
  testes.sh 126 casos, 0 "NÃO FALHOU" · med162 max 174,7 @55,00, var 0,5 s máx 25,4 · dips [] · ceu 0 faixas cinza · saltos: só movimento (5,40 gesto; 46,17–46,33 a
  frente da coluna descendo; 39,87 e 47,37 troca de expressão).
- mp4: ~/Desktop/vídeos/video/v162/158_cura-homem-mao-seca_cartoon.mp4 (21/12 17:23, md5 6487aa0568a74d7d4b08ddb94ba31842).
- Folha nova olhada (c2/pag_p2_*.jpg, fr/m_*.jpg): pauzinhos do banco sumiram; a coluna toca a mão; gotas longe do rosto. Sonda: SA 34,8–35,7% (≥ 33,3), LM 0, glowBorda máx 10,4 (< 12).

## Falta
- Revisão independente (REVISOR). Nada de commit.

## Pode ser questionado
- A mão (objeto do verbo) é pequena no 18 (~3% da altura): o abrir da mão se lê pelo rosto e pela luz mais que pela mão.
- A cauda fraca da coluna passa uns 0,3 m abaixo da mão (até o banco).
- Trocas de expressão num quadro (padrão do motor; sem piscada porque toda palavra é chave).
- 07 "o homem vai": anda mais para a câmera que de lado; sala vazia no plano (o povo aparece no 08).

## Rodada 3 (21/12 noite) — REPROVADO r2 (rev162/r2/VEREDITO.md): 1) a cura não aparece (mão ~3%); 2) 07 sala vazia, anda para a câmera; 3) 21 saem de frente, sem porta
- Backup: v162/bk/partes_antes_r3/ (partes), bk/main_e36b.js, bk/toon2_e36b.js. Scratch desta rodada: v162/r3 (sondas) e v162/logs5 (cadeia).
- Plano: INSERTS 2D desenhados (regras 127/177) no 02 ("mão ressequida") e no 18 ("a mão tá restaurada … como a outra"); 07 com câmera fixa aberta e travessia lateral; 21 de perfil até a porta.

### Rodada 3 — retomada por outro construtor (21/12 19:35)
- Estado encontrado: main.js 0da17d8d… (montar.py regenera o mesmo md5). p_ins160.js (os inserts 02b/18b) pronto no desenho, com ganchos TESTE, mas a AUDIT do insert (p_audit160) e os casos (testes.sh) AINDA NÃO foram escritos; as regras AB/DU/LM antigas deixaram de valer (o 18 foi partido em 18a/18b/19).
- Sonda do main.js 0da1 (v162/r4/p1_*.txt): 07 com o homem e Jesus INVISÍVEIS (visiveisPlano tira quem fatia); 21 com o far2 começando FORA do quadro (x 1,12–1,80) e BRILHO 136 → 174 no corte 21 → 22 (> 30).
- Busca de câmera do 07 com os lugares de hoje (v162/r5/busca07m/n/o.py, modelo do r3/ferr/busca07.py): NENHUMA câmera põe Jesus + o homem (≥ 25%, travessia ≥ 1/3) + ≥ 1 fariseu + ≥ 1 do povo inteiros. Conta: o homem precisa andar ≥ 1,38 m de lado a 25% de altura (o quadro tem 4,05 m de largura ali) e Jesus está 1,6 m à esquerda do meio → não cabe. Scratch desta retomada: v162/r5.
- (20:40) FEITO nas partes (backups das versões de antes em v162/r5/*.js):
  - p_ins160: mãos a escala 1,22 (antes 1,45: a ABERTA ia de x −41 a 471, cortada) e mais juntas (E 368, D 712; a sã do 02b em [712,1500]); ganchos no LIMITE EXATO medidos no desenho (rascunho INS_SCR): insPequenaLimite, secaInsRazaoLimite, insBordaLimite, luzLongeLimite (3,01%), luzDentroLimite (topo 0,001), duasTamLimite (1,0301).
  - p_audit160: IN/IS/LZ/AB/DU do INSERT (medido nas caixas desenhadas de _ins160), AL (o rosto se alegra no 19), TR (travessia do 07 ≥ 1/3 + Jesus e os fariseus inteiros no quadro).
  - p_teste160 (+ _proprio): ganchos abreRosto (no 19), travPouco/travLimite/travSozinho.
  - 07: M160 = SG − 0,9 (antes − 0,4: o "meio" mais perto de Jesus — sem isso não cabe, ver acima); S07 = [SG + 0,01, −0,78]; câmera fixa CAM07_AL [SG − 0,88, 1, 0], yaw 30, dist 9, +3,2, fov 36. Sonda: o homem de x .66 → −.10 (37,95% da largura), altura 28–29%; Jesus [−.959, −.375], far1/far2 inteiros no fundo; o POVO fica FORA (inteiro, à direita). Audit 19,4–22,1 / 28,9–31,5 / 41,9–46,6 / 49,4–50,6 / 57,8–59,9: OK.
- Falta: 21 (busca em v162/r5/busca21*.py), testes.sh (nomes/janelas novos), cadeia.
- (20:45) 21 refeito: câmera fixa de frente para a PORTA (CAM21_AL [SG − 5,7, 1, −0,5], yaw 85, dist 8, +0,4, fov 33: o vão claro na metade esquerda, o montante do fundo em x ≈ 0,07); os fariseus partem de S21 (2,5 / 2,2 m no caminho da porta), viram de PERFIL (vira21 de 164) em 53,35 / 53,9 e andam a 1,9 m/s (passo na mesma razão) em linha reta PELO VÃO; o far1 sai pela borda esquerda dentro do vão (deixa o _foco em 53,96), o far2 anda 39% da largura e termina no vão. Busca: v162/r5/ev21*.js (página real).
- BRILHO: com o salão de 139 o 21 de frente para a porta fica ~145 e o pátio (22) ~174 (salto ≥ 30). Solução: AMB.salao160 = salão × 1,12 (hi/ki) em TODOS os planos da sala (nada escurecido; mesma luz em todo o lugar). Sonda (v162/r5/evbr3.js): sala 141–161; 21 fim 150,2 → 22 174,4 (24,2); 22 fim 171,9 → 23 156,2.
- 11 e 23: com o meio em SG − 0,9 a câmera (yaw −45/−50) ficava DENTRO da parede da esquerda → yaw −38/−36 e −42/−39 (câmera em x ≈ SG − 5,8).
- povo1 (ancião): manto #6a5a86 → #8a5a3c (só o manto; regra 194).
- AUDIT nova PO (porta à vista) e PF (perfil ao andar) + casos portaFora/portaLimite/perfilNao; SA passou a medir do lugar de partida S21 também no caso-limite (saemLimite agora no far2).
- testes.sh: casos novos/alterados (ver a lista); rodando os novos em v162/r5/testes_novos.txt.
- (22:05) 1ª cadeia (logs5, main b61d…) PAROU na AUDIT (974 quadros): 02a mão SALTA 5,9–6,4% (corrigido: QLEVA02 [4,2; 5,3]); inserts com _foco ['seco'] = "seco invisível" + CITADO (corrigido como nos inserts aprovados 147/119: _foco [] e _alt 0 SÓ nos planos 2D, a mão medida no desenho por IN/IS/LZ/AB/DU e a nova CI — CITA_INS160 [5,50–6,42] e [46,73–46,94], tiradas da CITA dos cartões em montar.py, caso citaIns); 18a faíscas com borda dura (força 0,85 → 0,45); 19 mãos no meio com cotovelo para fora (QDUAS19 v 515 → 488); 07 e 21: ver abaixo.
- ATENÇÃO: o ferramentas/audit-teste.mjs com janela curta NÃO mostrou erros que a AUDIT inteira mostra (07/21). Para conferir um plano use a sonda v162/r5/evcx.js (node r5/pq2.mjs r5/evcx.js t1,t2,…: devolve AU.caixas do quadro).
- 07: erros em TODO o plano com a câmera de 20:40 (mão dos fariseus na cabeça de Jesus, cabeças far1/far2 a 9 px, juntas do banco atrás da cabeça do homem, far2 meio escondido atrás do homem). Grade com a AUDIT real: v162/r5/ev07grid*.js. Banco em 1 trecho só dá erro P2 ("banco em primeiro plano") → voltou aos trechos.
- 21: grade v162/r5/ev21grid.js / ev21det.js (melhor: 3 ARESTAS; brilho final ~143 → o corte para o 22 (174) fica no limite).

### Rodada 3 — 4ª retomada (22/12 madrugada) — scratch v162/r6 (ferramentas em r6/ferr, backup das partes de antes em r6/bk_partes)
- Estado encontrado: main.js daf0fee3… (montar.py regenera o mesmo); a AUDIT inteira (r6/audit0.txt, do construtor anterior) com 345 quadros: o 07 escuro (CAM07 yaw 40 punha a câmera FORA da parede da direita: brilho 29), 21 (cabeças far1/far2 a −70 px, arestas da porta), 02 (W12, 7 quadros), 18 (faíscas G2 12,2–14,4).
- FEITO nas partes (r6/ferr/ed1.py, ed2.py, ed3.py):
  - 07 DIVIDIDO (decisão do orquestrador): 07a 19,62–20,68 ("e o homem vai", câmera fixa a 3°, Jesus inteiro à esquerda; o homem atravessa 1,5 m de lado = 40% da largura, ≥ 27% de altura, pára com as pernas juntas em 20,59) e 07b 20,68–22,0 ("fica ali exposto", câmera fixa a 23°: o homem parado no meio, Jesus e os DOIS fariseus inteiros, todos olhando para ele: olha07 decide o lado NA TELA). Corte novo 20,68 = fim do silêncio 20,49–20,68. CORTES e ACOES (21,04 → 20,59) em montar.py.
  - LUG160: far1 −4,4 → −5,3 e far2 −3,4 → −4,3 (mesmo z −2,6): no 07b a cabeça do far2 ficava atrás da de Jesus (busca r6/ferr/s07b*.js).
  - TR (p_audit160): com de = null (07b) só confere quem tem de estar inteiro (ks); casos travSozinho (07a: Jesus fora) e travSozinhoB (07b: far2 fora); travPouco/travLimite agora em 20,6–20,68.
  - 02a: QLEVA02 em dois tempos (QLEVA02_M 5,05): W12 passou (antes 7 quadros). 18a: faíscas 0,11/0,45 → 0,14/0,34 (G2 passou).
  - 21 parametrizado (S21/D21/SAI21_X/CAM21); busca em andamento: r6/ferr/s21.js (run21.sh), câmera de FRENTE para a porta, os fariseus ANDAM na frente do vão claro (a porta atrás deles o tempo todo: nenhuma aresta de batente cruza a cabeça) e o far1 sai pela borda esquerda.
- (4ª retomada, cont.) AUDIT inteira com o 07 novo e os fariseus mudados (r6/audit1.txt): 0 erros fora do 21 (01, 03, 07a, 07b, 10, 12, 16 limpos).
- 21 — por que a porta não pode ficar ATRÁS do caminho: a A13 (regra 109) conta qualquer aresta de bloco ATRÁS do cartão a < 4% da cabeça; quem anda de dentro da sala até o vão
  cruza a linha do batente na tela ANTES de passar o plano da parede (o batente fica atrás dele) → erro em ~4–6 quadros por pessoa, em qualquer câmera de dentro (contas em r6/ferr: s21*.js).
  Saída adotada: a câmera de FRENTE para a porta (15°, 10 m, fov 22: o vão ocupa ~86% da largura), os dois começam NA FRENTE do vão (a porta atrás deles o tempo todo, cada
  cabeça dentro do vão a ≥ 4% dos batentes), o far1 sai PELA porta e, lá fora, some atrás da parede de perto (não é mais desenhado quando está todo escondido: SAI21_X.fora),
  o far2 anda de lado ≥ 1/3 pela frente do vão. Caminhos em polilinha W21 (p_pos160), _partida pelo LUGAR (regra 198). Busca dos tempos/velocidades: r6/ferr/s21d.js.
- BRILHO 21→22: o 21 fica ~142 no começo e ~156 no fim (o vão claro; os mantos escuros dos dois no meio); o 22 (pátio) ~174. CAM22 parametrizada (p_pos160) para enquadrar
  (buscas r6/ferr/s22*.js).
- (22/12 00:55, 5ª retomada) 21 fechado na busca s21f (grid G/H/I em r6/ferr): P21 ang15 fov28, CAM21.L l -0.5, far1 l1s .1 l1e .5, far2 l2s -1.2 e2 [.35,.5], T1 53.3 v1 1.9, T2 53.45 v2 1.0, borda 53.93 (ap.py aplica).

### Rodada 3 — 6ª retomada (22/12 ~02:00–, construtor do orquestrador) — scratch v162/r7, logs em v162/logs7
- 1) main.js 65f0c20d… (montar.py regenera o mesmo). AUDIT inteira (logs7/audit.txt): 69 quadros (ARESTA 2,2% do montante-trim x 4993,5 z 1,6 junto à cabeça do far2 em 52,13–54).
- ACHADO: far2 em P21_W(0.6,-1.2) (o que a busca s21f validou, amostra de 0,1 s) fica DENTRO do montante-trim (caixa x 4993,27–4993,81; o cartão em x 4993,77) → uma faixa escura de ~14 px na frente do rosto (COR DO ROSTO 41–44% em quadros soltos). Com P21_W(1.0,…) (valor que estava no arquivo) o montante fica atrás e a AUDIT acusa ARESTA 2,2%. Ou seja a busca s21f amostrada a 0,1 s não vale; usar passo de 1/30 s.
- COR DO ROSTO far1/far2 em 52,83 e 53,0–53,13: vira21 dava look/gira (cabeça girando para o perfil) e a bochecha medida caía fora; agora look:0, gira:0 no pf21 (p_render160 L223): só a troca para perfil (estreita) como na 164. backup: r7/p_render160.antes_r7.js.
- Em andamento: busca de câmera/caminhos do 21 com a AUDIT real a cada quadro (r7/si.js, run4.sh).
- (22/12 ~04:10) 21 FECHADO com a AUDIT inteira a 1/30 s = 0 erros. Causa raiz: a porta de 2 m deixava só 0,55 da largura livre entre o montante (esquerda na tela, arestas x 4993,27–4993,81) e a borda direita do quadro; o far2 tinha de cruzar as arestas (ARESTA regra 109 ~15 quadros) ou ficar < 1/3 de largura (SA). Solução: o VÃO da porta alargado só para o lado z− (SG_EX = 1,4 m em p_lugares160: montante da direita, verga, parede, piso de fora e CASAS_A; o montante da esquerda e SG_PZ/SG_PW ficam: o 16, que vê a porta, mantém o brilho 156→130,7 de antes) + câmera do 21 mais à direita (P21 ang 15, fov 32, CAM21.L l 0,0) + caminhos: far1 [(0,6; 0,5), (−0,9; 1,6), (−0,9; 4,6)], far2 [(1,0; −0,4), (0,35; 1,4)], T1 53,3 v1 1,9, T2 53,45 v2 1,0, borda 53,93 (busca r7/si4.js, passo de 1/30 s). SA far2 0,401.
- backups desta retomada: r7/p_pos160.antes_r7a.js / antes_r7b.js, r7/p_lugares160.antes_r7.js, r7/p_render160.antes_r7.js.

## Rodada 4 (22/12 ~05:00) — corrige o ÚNICO bloqueante do r3 (BRANCO ESTOURADO no 18b, 46,57–46,70 s) — scratch v162/r8, logs v162/logs8
- Causa (reproduzida, r8/antes: ceu do mp4 antigo 1 quadro; 540×960 lum≥250 neutro: 1000/3287/4352/3243/1713 px em 46,57/46,60/46,63/46,67/46,70): luzIns160 (0,62) + brilhoMaoIns160 (0,34) + faiscasIns160 (0,9) em 'lighter' sobre a parede creme somavam > 255.
- Correção SÓ em partes/p_ins160.js (backups r8/p_ins160.js, r8/p_ins160.antes_plato.js): as três peças deixam o 'lighter' e se compõem em 'source-over' (a cor da luz (255,246,222) NÃO mudou; o teto da luz passa a ser a lum da própria cor, 246 < 250, e as peças não se somam); coluna: pico 0,62 → 0,95 e patamar plano de 34% a 66% da largura (gradiente [0,0],[.2,.55],[.34,1],[.66,1],[.8,.55],[1,0]) para o miolo continuar claro. Geometria, tempos, ponta, topo, kd e áudio INTACTOS; nada do resto do plano foi tocado.
- Luz do 18b (parede lum 201 = x .02–.10; miolo = x .28–.38, y .05–.30, 540×960, lum Rec.709): ANTES miolo 238,7–242,6 (+37–41 sobre a parede; px de branco ≥250: 779–4352); DEPOIS (mp4 final) miolo 239,0–239,3 (+37,6–37,9 sobre a parede), pico 246–250, 0 px neutros ≥250 (1 px em 46,80/47,0 = brilho de pele da mão). Sobre o fundo REAL embaixo da coluna (a manga verde, lum 159,5) o miolo vai de 159,5 para 239 (+80). A versão com pico de 0,95 SEM patamar deu miolo 220 (+19 sobre a parede): descartada.
- Cadeia (main.js ee52a4a6acf71a6e7591f2fc2f00cd37; mp4 a536eb8c304e25738fe2c667dec0edc6, 25116224 bytes): audit.mjs 1/30 OK (0 erros); render 1795 quadros; decode rc 0 / 0 bytes; testes.sh 146 linhas, 0 "NÃO FALHOU" (luzLongeLimite 3,01%, luzDentroLimite topo 0,001, abreAntesLimite kd 0,998, insBordaLimite 4,999% seguem falhando no valor exato); med max 173,3 @56,67, variação 0,5 s máx 25,7 (limite 30); dips []; ceu: faixas cinza 0, FRANJA 0, quadros com branco estourado 0 (antes 1; maior 0); saltos 357 linhas.
- Não bloqueantes: o 16 ficou como estava (corte 15→16 queda de 26, 4 do limite 30; mexer na câmera do 16 foi deixado de fora de propósito); AMB.salao160 ×1,12, 07b e 21 inalterados.
