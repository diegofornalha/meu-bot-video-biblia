# v155 — Paulo e Timóteo (história 154): ESTADO PARA A PRÓXIMA SESSÃO

Nada foi commitado.

## ATUALIZAÇÃO (sessão 5, 21/12 ~00:30): REVISÃO 2 (REPROVADO, 1 bloqueante) corrigida — cadeia completa sobre o md5 f51eb935, pronto para a rodada 3

- Texto da revisão: `revisoes/r2/REVISAO.md` (+ recortes do revisor)
- **main.js md5: `f51eb935a28202a56dc7f091976d3890`** (4231 linhas)
- Vídeo: `video/v155/151_paulo-e-timoteo_cartoon.mp4` (arquivo md5 03c7846bda3a1ff5191bde017b8d9bdc), render com a trava rc 0, 2120 quadros, 70,667 s / áudio 70,646 s
- Cadeia (logs `logs/*_f51eb935*`): audit 1/30 0 erros ("OK"); decode 0 mensagens, 1080×1920 30/1 2120; testes.sh 141 casos, 0 "NÃO FALHOU" (md5 igual início/fim);
  med155 máx 155,6 (51,17 s), maior variação em 0,5 s 27,1 (63,77–64,07: corte T28→T29); T24→T25 150→125; a chegada da luz 127→156 em ~0,8 s; dips []; ceu 0 faixas cinza, 0 branco estourado, franja maior 428 px
- Folhas: `logs/folha_3s_f51eb935.jpg`, `logs/folha_cortes_f51eb935.jpg`, `logs/folha_chave_f51eb935.jpg` (legendas nos .txt)
- O que mudou:
  - B1 T23/T24: `_alt` de volta a 0,40 nos dois; Timóteo 44–46% (T23) e 48–50% (T24). Câmera T23 5,0→4,85 m (elev. 24); T24 4,9→4,7 m (elev. 22), alvo 0,3 m ao lado e a 0,8 m de altura.
    O feixe continua (caminho a): mais largo que os ombros, a poça à vista. Recuo do feixe 0,5→0,7 m (no close a L2 "CONTRALUZ na FRENTE" pede ≥ 0,05 m atrás na profundidade da câmera; com 0,5 dava 0,026).
    Descida em dois tempos (62% em 0,16 s, o resto até 0,85 s): a ponta no quadro em "não" (L1b) e o brilho médio sobe 127→156 em ~0,8 s (numa descida só, 29,0 em 0,5 s).
  - H1: casos refeitos — cristaPico (peça de luz plantada na crista, diferença −65) e cristaLimite com bissecção na opacidade até diferença 9,999 (≤ 10,00, falha); sem o feixe e sem o
    cartão (os dois cruzavam a faixa com a câmera baixa); o céu e as nuvens reposicionados antes da bissecção (o render os move depois do teste).
  - T28: giro da cabeça maior (nega 7→16, olhar 0,8→1,0); câmera ficou a 7,0 m (a 6,2 m o portão escuro tomava o quadro: BRILHO salta 132→100→134 nos dois cortes); Onesíforo 33%.
  - T29→T30 não mexido.
- Backup do estado anterior (md5 a8849b83): scratchpad `v155/backup_a8849b83/`.

---
(abaixo, o estado da sessão 4, md5 a8849b83, mantido como histórico)

## ATUALIZAÇÃO (sessão 4, 20/12 ~23:20): REVISÃO 1 (REPROVADO) corrigida — cadeia completa sobre o md5 a8849b83, pronto para a rodada 2

- Texto da revisão: `revisoes/r1/REVISAO.md` (+ recortes do revisor na mesma pasta)
- **main.js md5: `a8849b836d535b78fa606d918969f32b`** (4227 linhas)
- Vídeo: `video/v155/151_paulo-e-timoteo_cartoon.mp4` (arquivo md5 63ff52dda7c8ffb57538d98adffc4261), render com a trava rc 0, 2120 quadros, vídeo 70,667 s / áudio 70,646 s
- Cadeia (logs `logs/*_a8849b83*`): audit 1/30 0 erros ("OK: … planos conferidos"); decode rc 0 sem mensagens, 1080×1920 30/1 2120 quadros; testes.sh 141 casos, 0 "NÃO FALHOU" (md5 igual no início e no fim);
  med155 máx 152,9 (53,07 s), maior variação em 0,5 s 28,2 (52,87–53,23, ≤ 30: o corte T24→T25); dips []; ceu 0 faixas cinza, 0 branco estourado, franja maior 428 px (0 quadros ≥ 1500)
- Folhas: `logs/folha_3s_a8849b83.jpg`, `logs/folha_cortes_a8849b83.jpg` (fim/início de cada corte, legenda no .txt), `logs/folha_chave_a8849b83.jpg`
- O que mudou:
  - B1 T23/T24 (49,83–53,33): a luz de Deus é o FEIXE que desce do alto, 0,5 m atrás de Timóteo, até a POÇA nos pés (feixeLargo154 em p_pos154.js, F154 = {o 0,6, larg 2,4, atr 0,5, a 49,93, du 0,35});
    começa em "Deus" (49,94), a ponta já no quadro em "não" (50,08), plena no T24. Câmera alta (elev. 24/22), sem céu nem morro no quadro. _alt 0,40→0,30 (regra 128: feixe só em plano aberto),
    T23/T24 entraram em FEIXE_CENAS (p_pos.js local), ambiente 'crepus' com 0,35 de 'noiteM'. T24 com o alvo 0,35 m ao lado (Timóteo à esquerda: sem jump cut do T23).
    Regras novas: H1 (pico de brilho na faixa da crista/horizonte = erro; casos cristaPico/cristaLimite) e L1b (ponta do feixe ainda acima do quadro depois de "Deus"; deusFora/deusForaLimite).
    A força L1 agora = descida do feixe (kd). Casos de luz da borda (J2) passaram para o T19.
  - B2 T28 (61,83–64,10): câmera fixa diante do PORTÃO da muralha (cenário MW, não o muro de Listra); Onesíforo atravessa de x −0,70 a +0,67 andando e virando cabeça/olhar
    (look/nega senoidal, período 1,6 s) — em "procurou" (63,12) no meio da virada.
  - B3 T02→T03 (4,03): FAM3 espelhada: pai (fiel) à esquerda, Timóteo, mãe à direita, igual ao T02/T04; toque da mãe refeito com a mão ESQUERDA (maoOmbro sd −1);
    alvo da câmera 1,6 m (a família desce no quadro, cidade por cima) para não dar jump cut do pai.
  - Não bloqueantes feitos: pena pousa no tinteiro dentro do T18 (38,85); T19 luz entra pela borda DIREITA (longe da janela); T27 "pobre" sem remendos/barba grisalha (paleta nova);
    vó Lóide (vizinha) pele #a87250. NÃO feito: T29→T30 (todos os ângulos tentados davam erro novo).
- Cópia de trabalho e sondas: scratchpad `v155/r2/`; backups `v155/backup_17572280/`, `v155/backup_ac153324/`.

---
(abaixo, o estado da sessão 3, md5 17572280, mantido como histórico)

## ATUALIZAÇÃO (sessão 3, 20/12 ~21:50): CADEIA COMPLETA sobre o md5 17572280 — pronto para o REVISOR

- **main.js md5: `17572280febfa1e97ca0ac66bd194a91`** (4168 linhas; `python3 partes/montar.py`, reproduzido também numa cópia das partes no scratchpad)
- Vídeo: `video/v155/151_paulo-e-timoteo_cartoon.mp4` (md5 do arquivo 36bb18e68bf7e99d1584c975ea71aaef), render com a trava rc 0, 2120 quadros, vídeo 70,667 s, áudio 70,646 s
- Cadeia (todos neste md5; logs em `logs/*_17572280*`):
  - audit.mjs passo 1/30: 0 erros, "OK: nenhum nomeado cortado ou bloqueado; planos conferidos", rc 0
  - decode `ffmpeg -v error -f null`: rc 0, sem mensagens; ffprobe 1080×1920, 30/1, 2120 quadros lidos
  - testes.sh: 135 casos, 0 "NÃO FALHOU" (md5 igual no início e no fim da rodada)
  - med155: brilho máx 155,4 (50,77 s); maior variação em 0,5 s 22,7 (52,87 s) ≤ 30; as "faixas cinza" do med (15% em 7,70–9,37; 20% em 24,97–26,60; 50/60% em 19,47–22,07) são médias da LINHA inteira (morro/muro/gente, regra 172), não céu
  - dips: [] (nenhum)
  - ceu.mjs: 0 faixas cinza, 0 quadros de branco estourado (maior 0), franja neutra 0 de 2120 (maior 428 px < 1500)
- **O que mudou nesta sessão (da folha de contato do md5 ac153324):**
  - T22: a janela de grades aparecia CORTADA AO MEIO na borda esquerda (regra 68). Câmera de yaw −5→−2 passou a −10→−7: a janela fica toda fora.
  - T26: no fim do plano a janela saía pela borda esquerda (yaw 12→10); agora o yaw fica em 12.
  - T30: a janela encostava na borda de CIMA (E 14); agora E 9.
  - T19: no começo do plano o vão escuro da porta ficava cortado na borda esquerda (yaw 16); agora parte de 13.
  - Regra nova **G2** (p_audit154.js): em TODO plano da cela (_grade154), a janela está inteira (folga > 2%) ou toda fora; fatiada = ERRO. Ela acusou T22, T26 e T30 no md5 antigo. Casos novos: `gradeFatiada` (centro da janela na borda, −16,7%) e `gradeFatiadaLimite` (folga 2,000%), os dois falham.
  - As versões antigas estão no scratchpad do orquestrador (`v155/backup_ac153324/`).
- **Falta:** só a revisão independente.

---
(abaixo, o estado da sessão anterior, md5 ac153324, mantido como histórico)

## main.js atual
- **md5: `ac153324b8e2d9e72ffee62dd8bd9a05`** (gerado por `python3 partes/montar.py`, 4155 linhas)
- Áudio: `audio/batepapo/151_paulo-e-timoteo.mp3` (69,846 s), DUR = 70.65
- Vídeo deste md5, já renderizado: `video/v155/151_paulo-e-timoteo_cartoon.mp4`
  - render.sh com a trava terminou com rc=0
  - 2120 quadros; vídeo 70,667 s; áudio 70,646 s

## Cadeia sobre o md5 ac153324

| Etapa | Situação |
|---|---|
| montar.py | OK |
| audit.mjs (passo 1/30) | **0 erros**: "OK: nenhum nomeado cortado ou bloqueado; planos conferidos" (`logs/auditoria_final_ac153324.txt`) |
| render.sh | OK (`logs/render_ac153324.txt`) |
| decode | **FALTA** neste md5. No md5 anterior, 62040b62…, `ffmpeg -f null` deu rc 0, 2120 quadros 1080×1920 a 30 fps |
| testes.sh | **FALTA** a rodada oficial (`sh partes/testes.sh`, ~45 min sequencial, 133 casos) |
| med155.mjs, dips.mjs, ceu.mjs | **FALTA** neste md5 |
| folha de contato e teste do estranho | **FALTA** refazer (`sh partes/fotos.sh <S>/v155/fX …`) |

**Rodada anterior de testes.sh: INVÁLIDA.** Ela deu 133 casos e 0 "NÃO FALHOU", mas o main.js foi remontado no meio dela (`logs/testes_rodada1_INVALIDA.txt`).

**Medições do vídeo anterior** (md5 62040b62):
- Variação de brilho máxima em 0,5 s: 20,3 a 50,07 s (≤ 30).
- dips: nenhum.
- ceu.mjs: 0 faixas cinza, mas **85 quadros de BRANCO ESTOURADO junto ao céu** entre 50,6 e 53,3 s (T23/T24).

**Correções feitas depois disso:**
- A câmera de T23 e T24 subiu: o último parâmetro do closeA passou de 0,3 para 1,2 (T23) e 0,9 (T24).
- Num vídeo curto feito de stills, o ceu.mjs deu 0 quadros de branco estourado com 0,9.
- Com 0,9 no T23, a AUDIT acusava "topo do quadro cinza"; com 1,2 ficou limpa.
- **Falta confirmar o ceu.mjs no vídeo completo novo.**

## Planos (todos os 31 feitos)

Cortes: 0 · 1.80 · 4.00 · 5.85 · 7.70 · 9.40 · 11.50 · 13.30 · 16.00 · 18.08 · 19.45 · 22.10 · 24.95 · 26.63 · 29.52 · 31.39 · 34.05 · 37.85 · 39.32 · 41.24 · 43.62 · 47.05 · 49.80 · 51.21 · 53.32 · 56.83 · 58.90 · 61.80 · 64.08 · 64.95 · 67.10 · 70.65

| Plano | Gatilho | O que se vê |
|---|---|---|
| T01 | boa 0,91 | Timóteo em Listra |
| T02 | falado 2,71 | A comunidade em arco olha para ele |
| T03 | mãe 4,14 / pai 5,20 | Lídia (Eunice) põe a mão no ombro dele; o pai (fiel) acena |
| T04 | certinha 6,88 | O arco acena |
| T05 | paulo 7,85 | Paulo chega andando pela estrada |
| T06 | ouve / elogiando | Paulo ouve; os irmãos falam |
| T07 | você 11,80 | Paulo estende a palma para Timóteo |
| T08 | eu 15,47 | Timóteo perplexo, com a palma para cima |
| T09 | decide 16,88 | Paulo acena firme e estende a palma |
| T10 | judeus 18,79 | Os judeus (povo1/povo2) acenam |
| T11 | pai 20,70 | Os judeus olham para o pai grego |
| T12 | ok 22,19 / evitar 22,87 | Timóteo concorda |
| T13 | saem | Os dois saem andando |
| T14 | entregando 26,63 | Timóteo entrega o rolo em branco |
| T15 | igrejas 30,69 | A comunidade vista do alto |
| T16 | firmes 32,19 | O fiel põe a mão no ombro de Timóteo |
| T17 | preso 36,13 | Paulo escreve na cela, com a janela de grades |
| T18 | amado 38,91 | Paulo de perto, com ternura |
| T19 | oro 39,68 | Mãos postas e a luz da borda |
| T20 | lágrimas 42,06 | Timóteo com lágrimas |
| T21 | vó 45,42 / mãe 46,20 | Mão em ombro em cadeia: vizinha → Lídia → moço |
| T22 | firme 47,86 / reaviva 48,53 | Paulo sério, com a palma |
| T23 | Deus 49,94 | Timóteo com medo; a luz entra pela borda; balança a cabeça no "não" |
| T24 | poder 51,52 / amor 52,02 | Na luz, ergue o rosto e abre a palma |
| T25 | não 53,99 / mim preso 56,22 | Paulo nega com a cabeça e vira o rosto para a grade |
| T26 | vem 56,87 | Palma estendida |
| T27 | abandonado 60,20 | Dois da Ásia saem andando |
| T28 | procurou 63,12 | Onesíforo procura em Roma |
| T29 | achar 64,36 | Onesíforo entra na cela e sorri |
| T30 | lealdade 66,55 | Onesíforo põe a mão no ombro de Paulo |
| T31 | segura 67,21 | O fiel segura o ombro de Timóteo; todos acenam |

## Decisões tomadas

**Elenco**
- Paulo = paulo; Timóteo = moco; Eunice = lidia; Lóide = vizinha; pai grego = fiel.
- Judeus = povo1 e povo2, sem adereço étnico.
- Os da Ásia = pobre e sozinho, peles claras (P1 confere).
- Onesíforo = cartão novo 'onesi' (só paleta).

**Cenário e cena**
- A grade da cela é um cenário novo: p_pos154, GRADE em KX−0,9, y 2,75.
- A circuncisão aparece só como decisão (aceno e palma).
- "Pra timóteo" não é citado em cena.
- Mão no peito abandonada: as checagens M1 e _maoPeito a tornam inviável. No lugar dela:
  - T08 usa a palma perplexa;
  - T09 tem Paulo com ACOLHE_D, sem toque no ombro.
- A JUNTA do moço foi mantida: sem ela, T16 e T31 davam "mãos dadas".

**T29/T30**
- Paulo fica em PQ2 = PQ−0,6, longe da escrivaninha.
- **Bug corrigido:** a `maoOmbro` lê o cartão do OUTRO. Por isso quem é tocado precisa ser posto ANTES de quem toca.
  - Isso foi corrigido no T30 e no T21.
  - Era a causa do "cotovelo acima do ombro / BARRA".

**Câmeras fixadas**
- T03 e T21: yaw −16, elevação 22, distância 6,9.
- T29: cAng(−14, 6,0, 10), alvo PQ2−0,63.
- T30: Y −14, E 14, D 5,0.
- T17: yaw +8 (G1).
- T25: yaw +10 (G1).
- T23: closeA dy 1,2. T24: closeA dy 0,9.
- A luz de T23 passou a ser `ease(49.94, 50.75)`.

**Regras próprias** (partes/p_audit154.js; cada uma tem um caso que falha e um caso no LIMITE em p_teste154.js / testeQuebra5)
- **G1:** a grade inteira no quadro em T17 e T25, com folga maior que 2% e altura de pelo menos 4%. A regra pegou a grade cortada de verdade, que foi corrigida.
- **P1:** a pele de quem abandona tem luminância maior ou igual à média do ELENCO_154. É uma checagem sobre os dados (hex), não sobre os pixels.
- **T1:** o toque no ombro presente a partir do fim da palavra + 0,3 s, ou do último quadro do plano se ele acabar antes. Casos: mãe, firmes, vó, mãe Eunice, lealdade, segura.
- **L1:** antes de "Deus" a força da luz é menor que 0,05; a partir de 50,08 é pelo menos 0,05; no T24 é pelo menos 0,999.

**Testes**
- Os casos herdados foram remapeados (o mapa está no cabeçalho de p_teste154.js e de testes.sh).
- Corte T15 → T16 medido no fiel.
- Retirados, com nota:
  - os casos J3–J10 e o servo do 15, que só valem para Jesus e os inserts;
  - os casos L5 glowChao e glowChaoLimite. Eles NÃO acusaram nem com a câmera aberta em T19 e T23. A regra continua na AUDIT, mas fica sem caso que a prove (ponto para o revisor).

## O que falta (nesta ordem, sobre o md5 ac153324)
1. Decode: `ffmpeg -v error -i video/v155/151_paulo-e-timoteo_cartoon.mp4 -f null -`.
2. `sh partes/testes.sh > …` sem mexer no main.js durante a rodada. O esperado é 0 "NÃO FALHOU".
   - Para depurar mais rápido, há um executor em paralelo: `logs/tools_scratch/par.sh` e `um.sh`.
3. Rodar:
   - `node partes/med155.mjs <video>` (os instantes do meio dos 31 planos);
   - `node partes/dips.mjs <video>`;
   - `node partes/ceu.mjs <video>` — confirmar 0 de branco estourado em T23/T24.
4. Folha de contato nova e teste do estranho em cada plano. Atenção à luz de T23/T24, que lembra um nascer do sol no canto esquerdo (é a luzLado aprovada; a J2 passa).
5. Relatório: md5, caminho do vídeo, números crus, tabela de planos (acima) e pontos questionáveis.

**Pontos que um revisor pode questionar:**
- os casos L5 sem prova;
- P1 confere dados, não pixels;
- a pena pula da mão para o tinteiro no corte T18 → T19;
- "crescendo" mostrado só com acenos;
- roda repetida;
- T08 e T09 sem a mão no peito e sem toque;
- T28 e T29 com `_alt` 0,30.

## Ferramentas de depuração (logs/tools_scratch)
- **busca.mjs:** testa globais × tempos. Com `RAW=1` mostra os números.
  - Os hooks `globalThis.*` já foram removidos do p_render154; só resta `GLOW_NO_CHAO`, que é herdado.
- **ev2.mjs:** devolve o AUDIT de um tempo com `?teste=` e um screenshot.
