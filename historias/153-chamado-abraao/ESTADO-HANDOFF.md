# ESTADO-HANDOFF: v154 (153-chamado-abraao, Gn 12,1-9)

## SESSÃO 3: correções da revisão 1 (texto em revisoes/r1/REVISAO-r1.md). CONCLUÍDA, sem commit
- main.js final: `3a4ebfca196274c356765287d2abf1b9`.
- Bloqueante 1, o turbante: novo ramo `D.turbantePano` no toon2.js DESTA história.
  - As voltas do pano cruzam em V na testa. A borda de baixo é ondulada, com traço fino. Não há nó nem disco na frente.
  - O elenco tem `turbante` e `turbantePano` com a mesma cor (#efe2c4), para a AUDIT continuar medindo o topo e os pixels da peça.
- Bloqueante 2, o plano 16: a câmera recuou (A_D16R 7,9 → 7,78) e foi centrada (meio + 0,11). Medido: ALTAR1 com 8,2 → 7,5% de margem e PILHA1 com 8,2 → 7,5%.
  - Nova regra A9 (p_audit153.js, `margemObj`): a caixa projetada das peças visíveis de ALTAR1, ALTAR2, PILHA1 e PILHA2 fica a ≥ 5% de TODAS as bordas.
  - Casos: altarBorda, altarBordaLimite (4,9%), pilhaBorda e altar2Borda.
  - A regra nova também pegou o plano 20 (o altar a −0,1…−2,1%). O 20 foi refeito:
    - câmera de outro ângulo (yaw −24 → −20, contra −5 do 19), mais aberta (A_D20 8,1), e Abrão 0,14 m à direita da última pedra;
    - altar com 18,3% de margem, Abrão com 33–34% de altura e o corte 19 → 20 sem jump cut.
- Não bloqueantes feitos:
  - dipsSintetico exige `[30]`;
  - Ló entrou no `_foco` do 13v (29–31%);
  - a luz já está inteira no 1º quadro do 15 (o = ease 38,2–38,5).
- Não bloqueantes NÃO feitos:
  - o 2º altar no fundo do 18 (o altar passaria a aparecer em mais um plano, com a regra A9 e as regras de borda e cenário; risco);
  - a correção da checagem 199 para a região da cabeça (mexe numa regra herdada, que vale para todos os cartões).
- Cadeia:
  - audit 1/30: 0 erros;
  - testes.sh: 146 casos, 0 "NÃO FALHOU";
  - render 61,30 s / 61,28 s;
  - decode OK;
  - med: máximo 190,2, variação máxima 26,8 em 0,5 s;
  - dips: [];
  - ceu: 0 faixas cinza.
- Folhas: `scratchpad/v154/folha2/folhaA.jpg` (a cada 3 s), `folhaB.jpg` (os cortes) e `close16_3.jpg` (o turbante em close).


## SESSÃO 2 (retomada): os 4 erros de pose corrigidos e a cadeia inteira rodada (CONCLUÍDA, sem commit)
- main.js final: `20093524b1bf7013fd8ad39ccaba152d` (montar.py; node --check OK). Os testes e a auditoria desta versão estão em `scratchpad/v154/t/a9.txt` e `testes2.txt`.
- Correções (sem afrouxar nada da AUDIT):
  1. **16 e 19 (altar)**: a pedra é carregada BAIXA com os braços quase RETOS (`pedraEm`: `sobe = 0`) e as mãos usam o ramo de FORA fixo (`maosBaixo` com `ikOut`, o mesmo do SOLTO_O). A rocha da pilha baixou (centro 0,22, topo 0,54): a pedra em cima dela fica na altura do alto do altar (0,68). Motivo: medido no cartão, com as mãos fora da linha dos ombros, qualquer dobra do cotovelo entre v 560 e 680 cai em C1 ("<") ou em MÃO NO QUADRIL; só o braço esticado (v ≥ 688) passa.
  2. **18 (tenda)**: ESTACA_TOPO foi para `(TENDA_C.x − 0,89, 0,72, TENDA_C.z + 0,85)`, no alcance do braço RETO, à direita e baixo (a mão em u 528, v 649). A estaca tem a altura do topo. A volta para o SOLTO_O fica sem "<".
  3. **20 (invoca)**: palma para a luz (arco SOLTO→ABRE_P, 50,15–50,6), depois a mão até a pedra pelo `misturaPose` até o braço esticado W, e de W até a pedra girando os ÂNGULOS (51,95–52,4). Ela solta em 53,6–54,1. O ponto de toque fica 6 cm para o lado do corpo, no alto da pedra (o cotovelo a ~22 px do ombro).
  4. **Casos de teste**: 12 casos herdados davam "NÃO FALHOU" (brilho, fatia, maosDadas, surge, bordaV10, borda04, cabeloMao, arestaPorta, luzDois, maoAlta, maoSalta135 e luzFraca153Limite) e foram refeitos em ESPECIAIS do gerar_teste153.py ou nas faixas do testes.sh. Foram acrescentados os casos A4/A5 altarDesceLimite, pedraMuito, pedraMuito19, pedraLonge19 e cordaMuito.
- Cadeia sobre 20093524…:
  - audit.mjs (passo 1/30): 24 planos e 0 erros ("OK: nenhum nomeado cortado ou bloqueado").
  - testes.sh: 142 casos e 0 "NÃO FALHOU".
  - render.sh, com a trava: `video/v154/150_chamado-de-abraao_cartoon.mp4`, vídeo de 61,30 s e áudio de 61,28 s.
  - Decode do ffmpeg: OK.
  - med (cópia ajustada `scratchpad/v154/med.mjs`): máximo 190,4 e variação máxima 25,5 em 0,5 s (perto de 17,6–18,0).
  - dips: [].
  - ceu: 0 faixas cinza (o menor max−min do azul é 72,6).
- Folhas de contato: `scratchpad/v154/folha/folhaA.jpg` (a cada 3 s), `folhaB.jpg` (os cortes) e `folhaC.jpg` (16, 18, 19 e 20).
- Fica para o revisor: 5 planos com a altura em 26–27%, contra o mínimo de 25% (11, 12, 17, 18 e 21); Sarai está com 26% no 02.

## (SESSÃO 1, histórico)

A sessão parou num ponto seguro, a pedido do coordenador. Não houve commit.

## Estado do main.js
- md5: `57dd4ffcc2e7a1ddc458d4a45e6c4cfa`. Montado por `partes/montar.py`, com 3537 linhas e `node --check` OK.
- As fontes são as partes em `partes/`: p_*153.js, p_audit153.js, p_teste153.js, p_teste153_proprios.js, gerar_teste153.py e testes.sh. Para remontar, rode `python3 partes/montar.py`.
- Áudio: `audio/batepapo/150_chamado-de-abraao.mp3` (60,48 s). A saída prevista é `video/v154/150_chamado-de-abraao_cartoon.mp4`. Ainda NÃO foi renderizado.

## Planos (todos os 23 estão escritos em p_render153.js)
| # | Tempo (s) | O que se vê |
|---|---|---|
| 01 | 0–2,44 | Close de Abrão em Harã |
| 02 | 2,44–5,86 | A família e os bens |
| 03 | 5,86–7,94 | A luz entra pela borda e Abrão faz 'surprised' |
| 04 | 7,94–10,23 | "sai": olha para o lado |
| 05 | 10,23–12,43 | A luz vai até a terra longe (TERRA05) |
| 06 | 12,43–14,87 | Bênção: luzBorda e a palma direita |
| 07 | 14,87–18,06 | "pera": perplexo |
| 08 | 18,06–21,93 | A partida |
| 09 | 21,93–23,01 | Saindo de Harã |
| 10 | 23,01–23,92 | A estrada |
| 10b | 23,92–26,14 | Os servos com os sacos |
| 11 | 26,14–28,12 | Caravana |
| 12 | 28,12–31,08 | Siquém, carvalho |
| 13 | 31,08–33,22 | Os cananeus |
| 13v | 33,22–36,53 | Abrão vê os cananeus |
| 14 | 36,53–38,51 | Luz pela borda esquerda |
| 15 | 38,51–41,27 | "dou": a luz corre pelo chão até os pés |
| 16 | 41,27–44,19 | 1º altar: pega a pedra da pilha e pousa |
| 17 | 44,19–46,72 | Caravana nas montanhas |
| 18 | 46,72–49,11 | Puxa a corda, a tenda sobe e ele amarra numa ESTACA (nova) |
| 19 | 49,11–50,11 | 2º altar: já com a pedra na mão, pousa em "altar" |
| 20 | 50,11–54,43 | Invoca: palma direita para a luz e depois a mão no altar |
| 21 | 54,43–57,86 | Caravana no Neguebe |
| 22 | 57,86–61,28 | Close final, "confiando" |

## Números crus da auditoria (step 1/30)
- Auditoria completa anterior, `logs_handoff/a6.txt`: TOTAL 178. Feita antes das correções desta sessão.
- Faixa 22,4–25,5, `logs_handoff/r1.txt`: TOTAL 1. É só o "PLANO CURTO", artefato de cortar a faixa no meio do plano. A ARESTA do 09 e a mão do sv1 no 10b sumiram.
- Faixa 41,0–55,0, `logs_handoff/r2.txt`: TOTAL 92. Já sumiram:
  - os saltos de expressão nos cortes 15→16 e 16→17;
  - a mão que salta no 18;
  - a mão erguida que caía no corte 18→19;
  - o JUMP CUT 19→20;
  - os PUNHOS EM W do 20;
  - a POSE que saltava no corte 20→21;
  - a PEDRA SOLTA.
- Ainda FALTA resolver em r2:
  1. **41,67+ (16)**: COTOVELO PARA DENTRO "<", com 55–64 px. Vem de `maosBaixo`, que usa ikBaixo nas mãos da pedra e escolhe o ramo com o cotovelo para dentro. Saída sugerida: escolher, nos dois ramos de ikRamo, o que não é "<" nem tem o cotovelo para fora mais de 45 px. Também dá para segurar a pedra mais perto do corpo.
  2. **47,83 (18)**: "<" de 34 px no braço direito, quando volta da estaca para SOLTO (arco 47,7–47,95). Aproximar ESTACA_TOPO do corpo ou trocar o arco por uma reta com ikBaixo.
  3. **49,40+ (19)**: "<" de 99 px no braço esquerdo ao erguer a pedra. O cotovelo vai para o meio do peito. A causa é a mesma do item 1.
  4. **52,43+ (20)**: MÃO NO QUADRIL na mão direita (abrao1) a caminho do topo do altar (km 52,0–52,55). O caminho cruza v 585–700 com o cotovelo para fora. Levar a mão por cima, ou abaixar a pose antes de pousar.
- A faixa 0–22 estava limpa em a6. Depois disso mudaram só loH z −2,4, a FILA de sv1 e a cor da faixa de sv1; é preciso conferir de novo na auditoria completa.

## Decisões tomadas (para pôr na lista honesta do relatório)
- **ESQ_JAN neutralizado**: a janela "carregando o esquife" herdada da 135 estava presa ao tempo da narração da 135.
- **Casos de teste herdados descartados**, porque os objetos não existem nesta história: padiola, notícia, temor, torres, muralha, portão, Jesus, mercador.
- **06**: era a coluna de luz e passou a ser a luz pela borda (luzBorda). A poça na areia clara lia como DISCO.
- **Caravanas (11, 17, 21)**: a câmera acompanha a 0,85 da velocidade. A partida aparece só no 08. Na estrada só a família; os servos aparecem só no 10b.
- **Turbante de Abrão** em #f2ead8 e #d8c8a8: o nó marrom lia como botão.
- **Faixa do sv1** trocada de #5a3420 para #3a5a7a. A faixa sombreada (108,65,36) ficava a ≤10 da cor do cabelo #6a3a1a, e a regra 199 lia a faixa como cabelo perto da mão. Pode ser questionada como "recolorir para escapar". A prova está no log desta sessão: os pixels de "cabelo" estavam em v 632, a cintura.
- **Pedra que anda menor**, com escala 1,05×0,7×1,0, e a 9ª pedra do altar igual. PEDRA_W passou para 0,24 e a pilha ficou mais alta (topo 0,62).
- **19 reescrito**: Abrão já está atrás do altar com a pedra nas mãos, baixa. Ele ergue e pousa em 49,81. A PILHA2 não aparece mais.
- **20**: o braço aberto virou só a palma direita para a luz (PALMA_DA, a mesma do 06). Com as duas palmas, havia conflito entre B2b e D1. A mão no altar volta a SOLTO entre 53,6 e 54,1.
- **18**: ESTACA nova (ESTACA_TOPO). Depois de amarrar (47,65), `_tenda.mao` vira null e a A5 só checa enquanto a mão segura a corda. O caso cordaLonge do testes.sh precisa ter o tempo antes de 47,65; CONFERIR.
- **Tempos**: T19 = [49.1, 49.4, 49.62, 49.81]; cordaMao e kt passaram a ease(46.97, 47.45).

## O que falta
1. Corrigir os 4 itens acima e rodar a auditoria completa: `node audit.mjs historias/153-chamado-abraao 0.0333`, até 0 erros. Leva cerca de 10 min; rode em segundo plano.
2. `partes/testes.sh` (≈136 casos) até 0 "NÃO FALHOU". Calibrar:
   - os casos de limite (COSTAS_LIM, JC78_DX, POSE_U, SALTA_U, que ficam em gerar_teste153.py);
   - as strings esperadas;
   - cordaLonge e tendaSolta, por causa da estaca;
   - pedraLonge/altarDesce no 19 novo.
3. Render com a trava: `sh render.sh historias/153-chamado-abraao <mp3> video/v154/150_chamado-de-abraao_cartoon.mp4`.
4. Depois: decode; med (`logs_handoff/med.mjs`, com amostras até 60,3), dips e ceu; folha de contato (`partes/fotos.sh`); o teste do estranho e o relatório final.

## Logs e ferramentas copiados (em logs_handoff/)
- a6.txt, r1.txt e r2.txt: as auditorias.
- med.mjs: a cópia ajustada.
- ev.mjs: depuração. Uso: `node ev.mjs <dir> "<expr>" t...`; abre com ?teste=dbg.
- vis2.js
