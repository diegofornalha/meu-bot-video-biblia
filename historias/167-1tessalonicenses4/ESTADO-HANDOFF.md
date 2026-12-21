# v168 (1 Ts 4,13-18): estado do construtor — r3 (depois da revisão r2 REPROVADO), cadeia completa

## r3: correção do bloqueante da r2 (plano 16, a cabeça do avô no catre encostava na da filha)
- **Posições do 16:** a filha (cartão, de pé atrás da padiola) foi de x RX + 0,50 (r2) para RX + 0,75, z −0,35 (25 cm para o lado dos PÉS da padiola; PAD16 = (RX, −0,243, 0) e a câmera não mudaram). Feito no fim da r2 pelo construtor anterior (partes/p_pos.js, 07:44), sem render; conferido e renderizado na r3.
- **Vão medido durante TODO o sentar (41,30–44,26 s, quadro a quadro):** elipse R6C mínimo 36,0 px = 3,33% da largura (43,37 s em diante, sentado; deitado ≈ 388 px). Vão REAL entre os pixels desenhados (máscara de cada um = o que muda quando ele é escondido; cabeça do avô = os pixels dele dentro de 1,35× a elipse): mínimo 26,8 px = 2,48% (do contorno da cabeça do avô ao cabelo/ombro da filha). No mp4 final, quadro 1317 (43,90 s), linha y 900: tinta do avô até x ≈ 658, fundo claro (lum ~195–214) de x 662 a 694, tinta da filha a partir de x ≈ 698.
- **Mãos (regra 185):** mão da filha a ≥ 77,4 px (7,2%) da cabeça do avô; mãos do avô a ≥ 253,6 px da cabeça da filha.
- **AUDIT:** R6C (a cabeça desenhada no catre na R6: vão ≥ 1% até qualquer cartão visível, todo quadro) — do fim da r2. **R6M (nova, r3):** a regra 185 com a cabeça do catre nos dois sentidos (mão de qualquer cartão a ≥ 3% da cabeça do avô; mão do avô no catre a ≥ 3% da cabeça de qualquer cartão; pontos de mão iguais aos da V9). O rosto coberto (regra 189/Q5) já cai na R6C: o rosto fica dentro da elipse.
- **Casos (partes/p_teste.js + testes.sh):** catreCab (filha no lugar da r2: vão −37,7 px, falha), catreVao099 (10,7 px, falha), catreVao100 (10,8 px, passa); catreMao (filha no lugar da r2: mão a 22,9 px, falha), catreMao299 (32,3 px, falha), catreMao300 (passa); catreMaoAvo (cabeça da filha sobre a mão do avô: −138,5 px, falha), catreMaoAvo299 (32,3 px, falha), catreMaoAvo300 (passa). As linhas de catreCab/catreVao099/catreVao100 agora procuram a mensagem da R6C ('CABEÇAS DESENHADAS de velho (no catre)'), não só '(no catre)'.
- testes.sh: os mktemp de dips/ceu agora vão para ~/.cache/videos-biblia-chat/v168/r3 (antes, para o rascunho do construtor anterior).
- **Não feito (não bloqueante):** o segundo morto que senta (plural "os mortos"). O catre é um único CAMA2D com um único _cama, e A1/R6C/R6M são presos a ele; um segundo catre seria recurso novo no meio da correção (regra 191).

## Cadeia final r3 (main.js a2bc27bb0f18703cb47e3c3b807a33be, 3639 linhas, node --check OK, sem window.DBG; scratch ~/.cache/videos-biblia-chat/v168/r3)
- **audit.mjs 1/30:** 0 erros ("OK: nenhum nomeado cortado ou bloqueado; planos conferidos", 0 linhas ✗). Objeto-chave: 02 banco 13%, 16 padiola 34%. (r3/audit.txt)
- **render.sh:** rc=0, 1920 quadros. Vídeo 64,000 s, áudio 64,000 s. (r3/render.txt; main md5 no render = r3/render.md5)
- **Saída:** /Users/meu-box/Desktop/vídeos/video/v168/164_primeira-carta-de-sao-paulo-aos-tessalonicenses-4-13-18_cartoon.mp4 (md5 f58bd01a75dce8a4675405c33a3685af, 14:54).
- **Decode ffmpeg:** rc 0, 0 bytes de erro.
- **testes.sh:** 130 casos, 0 "NÃO FALHOU" (r3/testes.txt).
- **med (r3/med_v168.mjs, cópia da do construtor anterior):** máximo 166,3 (42,93 s, luz no 16). Maior variação em 0,5 s = 25,8 (43,80–44,23 s; r2: 25,2 em 53,60).
- **dips:** []. **ceu:** 1920/1920; azul menor max−min 57,9; dourado 81,8; faixas cinza 0; linhas cinza 0.
- **Folhas:** r3/folha16/folha16.jpg (42,5–44,3 s a cada 0,15 s), r3/cortes/cortes.jpg (quadros 1237–1240 e 1326–1329: cortes 15→16 e 16→17), r3/folha16/f1317.png. Medidas por pixel acima (não vistas a olho nesta sessão).

---
# (estado da r2, abaixo)

Base: 164-1joao3-filhos (v165: K4–K8) e as regras OB/TP de 159-daniel-banquete. A padiola vem de 135-viuva-naim (partes/p_padiola.js, com ELENCO.velho).
Áudio: audio/batepapo/164_primeira-carta-de-sao-paulo-aos-tessalonicenses-4-13-18.mp3 (63,20 s). DUR 64.0. Tempos tirados do JSON e conferidos com silencedetect. Sem whisper.

## Cadeia final (main.js md5 bfb50c598ca468302434ec65be0a77f0, 3581 linhas, node --check OK, sem window.DBG)
- **audit.mjs 1/30:** 0 erros ("OK: nenhum nomeado cortado ou bloqueado; planos conferidos"). Objeto-chave: 02 banco 13%, 16 padiola 34%. Arquivo: scratchpad/v168/audit9.txt.
- **render.sh:** rc=0, 1920 quadros. Vídeo 64,000 s, áudio 64,000 s, 1080×1920, 30 fps.
- **Saída:** /Users/meu-box/Desktop/vídeos/video/v168/164_primeira-carta-de-sao-paulo-aos-tessalonicenses-4-13-18_cartoon.mp4 (md5 46ec43429576cba357f064cd66583c34).
- **Decode ffmpeg:** rc 0, 0 bytes de erro.
- **testes.sh:** 121 casos, 0 "NÃO FALHOU". Os 19 casos de limite exato não acusam. Arquivo: scratchpad/v168/testes3.txt.
- **med (scratchpad/v168/med_v168.mjs):** máximo 166,1 (42,97 s, luz no 16). Maior variação em 0,5 s = 25,2 (53,60 s).
- **dips:** [].
- **ceu:** 1920/1920 quadros. Azul com menor max−min 57,9. Dourado 81,7. Faixas cinza 0. Linhas cinza 0.

## Correções da r1
1. **C1, troca de pessoa no corte (regra nova).**
   - 18 só com a1 e cana, a ±0,72 m. No 19 o avô fica no meio, num lugar que estava vazio.
   - A regra vale quando o corte continua a cena: alguém aparece nos dois planos e a cabeça dele muda menos de 35% de tamanho. Nesse caso, a cabeça de um nomeado novo precisa de um vão ≥ 1% da largura até a de outro nomeado do quadro anterior.
   - Casos: trocaPessoa e trocaVao099 falham; trocaVao100 passa. trocaTam349 falha; trocaTam350 passa.
   - A C1 também corrigiu o 11→12: a câmera do 12 está inclinada para cima. E o 14→15: a câmera do 15 está inclinada para baixo.
2. **07, "Jesus morreu".**
   - Cruz vazia em silhueta, ao longe, no morro (como em 026).
   - Jesus aparece de olhos fechados ('reverente'). Em "ressuscitou" ele abre os olhos, ergue o rosto e abre as mãos.
3. **16, "os mortos ressuscitam".**
   - O avô está deitado na padiola (de 135), com câmera alta. A filha (ELENCO.filha) fica de pé atrás.
   - A luz chega só em 42,64. Ele abre os olhos e senta; a cabeça sobe 20,2% da tela.
   - Regra A1: olhos fechados e sem luz antes da palavra, olhos abertos durante ela, subida ≥ 15%.
   - Casos: acordaTarde, jaAcordado, luzCedo e acordaErg149 falham; acordaOk, luzNaPalavra e acordaErg150 passam.
4. **24, regra B1 (barra no toque).**
   - A mão no ombro de outro precisa ter o cotovelo ≥ 40 px abaixo do ombro.
   - Por que a regra 197 não pegava: a W12 da base só olha a mão entre o cinto e 2/3 até o queixo. A mão no ombro (v ~455) fica acima dessa faixa.
   - d4 está a 0,69 m. A 0,63 m as cabeças se sobrepunham (regras 188/193). O cotovelo fica 62 px abaixo do ombro.
   - Casos: barraToque (0,74 m, 15,5 px) e barra399 falham; barra400 passa.
   - A B1 também pegou o 05 (39,9 px): o anc2 chegou 1 cm mais perto e a mão foi 10 px mais para baixo no ombro.
5. **faixaMuro devolvido.** O caso roda no 03, sobre a cabeça do servo.
6. **Pose CONCHA "W" trocada por ABRE167 (p_pos.js).**
   - O cotovelo fica onde está no braço solto, e só o antebraço gira 57° para fora, com a palma para cima.
   - Usada no 15, na "voz". No 14 ("desce") os braços ficam soltos e só o rosto sobe: com a pose aberta, as mãos dos vizinhos se encostavam.
7. **Brilho no corte 16→17.** Paulo aparece um pouco mais aberto no 17 (closeA d 4,0/3,9).

## Planos
| # | Plano | Tempo (s) | Foco | Alt. mín. | Observação |
|---|---|---|---|---|---|
| 01 | escreve | 0–2,70 | paulo | .40 | |
| 02 | vazio | 2,70–5,60 | a1 + banco | .25 | |
| 03 | sem chão | 5,60–8,73 | anc2/servo/d1 | .25 | |
| 04 | chega | 8,73–13,43 | paulo | .40 | |
| 05 | consolo | 13,43–16,37 | a1+anc2 | .40 | título |
| 06 | e ele | 16,37–17,90 | paulo | | |
| 07 | ressuscitou | 17,90–19,77 | jesus | .40 | cruz vazia |
| 08 | trazer | 19,77–22,80 | jesus+velho | | |
| 09 | espera | 22,80–25,57 | a1 | | |
| 10 | corta | 25,57–28,47 | paulo | | |
| 11 | vivos | 28,47–31,33 | d1/servo/am1 | .30 | |
| 12 | não passa | 31,33–33,50 | servo/velho | .25 | |
| 13 | intensa | 33,50–36,07 | paulo | | |
| 14 | desce | 36,07–38,30 | a1/cana/servo | .25 | |
| 15 | voz | 38,30–41,30 | a1/cana | .30 | ABRE167 |
| 16 | acordam | 41,30–44,27 | filha + padiola do avô | .30 | |
| 17 | fala | 44,27–45,43 | paulo | | |
| 18 | nós vivos | 45,43–47,47 | a1/cana | .30 | |
| 19 | nuvem | 47,47–50,03 | a1/velho/cana | .25 | |
| 20 | encontro | 50,03–51,93 | a1 | | |
| 21 | todos | 51,93–53,93 | a1/velho/anc1/cana | | |
| 22 | fecha | 53,93–56,47 | paulo | | |
| 23 | consolem | 56,47–60,00 | anc2/servo | | |
| 24 | um ao outro | 60,00–64,03 | anc2/servo/d4 | .30 | |

## O que um revisor pode questionar
- **Alcance da C1.** Ela só vale quando o corte continua a cena (alguém nos dois planos com a cabeça mudando < 35%). Nos cortes para outra cena (p.ex. Paulo → rua), ou com o enquadramento claramente outro, a regra não vale. O 14→15 e o 19→20 trocam de enquadramento mais de 35%, mas mesmo assim o 15 foi inclinado.
- **Os casos C1** mexem no retrato do último quadro do 18, não na cena (as cabeças do 19 ficam ~250 px mais baixas).
- **d4 a 0,69 m** e não a 0,60–0,65 m, por causa do vão entre as cabeças (regras 188/193).
- **No 16 o avô só senta;** ele aparece de pé no 19. A filha do 16 é ELENCO.filha, não a1 (a1 estava alegre e de mãos abertas no 15, regra 81).
- **No 14 os três ficam de braços soltos** (sem concha). A pose de receber está só no 15.
- **A cruz do 07** é pequena, distante e vazia, sem corpo.
- **O 18 tem só duas vivas,** com contraluz sem coluna. LUZ_F [0,74, 0,75].
- Continuam valendo os pontos da r1: a nuvem não aparece no close 20; o miolo que desce não está em CILS; no 08 as mãos do avô ficam afastadas do corpo.
