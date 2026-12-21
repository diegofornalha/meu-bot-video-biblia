# 164-1joao3-filhos (v165, 1 João 3,1-3) — estado após a revisão r2

Base: 113-romanos9 (v114). Áudio audio/batepapo/161_1jo-3-1-3.mp3 (48,40 s), DUR 49.2.
Textos das revisões: revisoes/r1/REVISAO-r1.md e revisoes/r2/REVISAO-r2.md.

## Cadeia final r2 (main.js md5 195cb8d321e13517b4f371b4b32bf19a)
- montar.py → main.js
- audit.mjs 1/30: 0 erros ("OK: nenhum nomeado cortado ou bloqueado; planos conferidos"; objetos OK; olhos OK)
- render.sh rc=0: 1476 quadros, vídeo 49.200 s, áudio 49.200 s, 1080×1920 30 fps
- saída: /Users/meu-box/Desktop/vídeos/video/v165/161_1jo-3-1-3_cartoon.mp4 (md5 243b258450be22bde45f2dbdf5bb284f)
- decode ffmpeg: rc 0, sem erros
- testes.sh: 99 casos, 0 "NÃO FALHOU"; 10 casos de limite exato que não acusam (peleIgual, agua24, lampa101, lampaMao24, olhaLimite, palma49, vira80, vira9q,
  luzFracaOk, ceuRampa25)
- med: brilho máximo 162,5 (36,03 s, o 17 com a coluna); maior variação em 0,5 s = 21,6 (27,2–27,5 s). No corte 17→18 o brilho vai de 162 para 141.
  O med.mjs quebra no fim porque amostra t = 51 s, mais longo que o vídeo; rodei uma cópia no scratchpad que só pula esse t.
- dips: [] | ceu: céu medido em 1476 de 1476 quadros; azul com menor max−min 52,7; dourado com 115,7; faixas cinza 0; linhas cinza 0

## O que mudou na r2
1. **A virada frente→perfil de a3 (08 e 11) é animada** (bloqueante da r2, regras 2/191). O toon2 ganhou dois parâmetros:
   - p.gira (0→1): os traços do rosto andam +80 no desenho, as pupilas vão para a direita (look −0,55 → 0,9) e as orelhas entram para trás da cabeça;
   - p.estreita (0→1→0): a cabeça estreita na horizontal até 58% em volta de u 300.
   - vira164(t, T0): gira em T0 − 0,42 … T0; estreita sobe em 4 quadros antes de T0 e desce em 4 depois; a troca para p.perfil acontece em T0, com a cabeça estreita.
     T0 = 16,32 ("reconhece") no 08 e 21,28 ("reconheceu") no 11.
   - Medido: 08 com gira > 0,05 em 11 quadros de frente antes da troca (15,967–16,300), estreita 0,936 / 0,972 nos dois quadros da troca;
     11 com estreita 0,972 / 0,936.
   - Piscada: a3 sem piscar em 15,6–16,77 e 20,7–21,87; pertoChave verdadeiro em todos esses quadros.
   - Conferido quadro a quadro no mp4: scratchpad/v165/vira_r2/vira.jpg.
2. **K8 (nova)**: troca frente↔perfil entre dois quadros seguidos do mesmo plano. Exige:
   - cabeça estreita ≥ 0,80 nos dois quadros;
   - rosto de frente já girado (gira ≥ 0,90);
   - na ida, ≥ 9 quadros (0,3 s) de giro antes da troca.
   Casos: viraSeca (o estado da r1), vira79 e vira8q falham; vira80 e vira9q (limites exatos) não acusam.
3. **COR DO ROSTO (montar.py)** na virada: a amostra segue o desenho, como já fazia no perfil.
   - A bochecha de onde o rosto sai anda com os traços (−105 + 80·gira).
   - A do outro lado vai para a pele logo abaixo do olho daquele lado (u 40 + 80·gira, 30 abaixo), porque o olho passa por cima do ponto antigo.
   - As duas encolhem com a estreita.
   - Sem gira/estreita a amostra é a de antes. Limite inalterado (15%).
4. **Não bloqueantes feitos**:
   - 17: a coluna do 16 continua acesa atrás de cana (luzNoGrupo com o = 1), sem quebra no corte 16→17.
   - Perfil do homem (sem cílios): sem bochecha rosada, nuca curta (até a orelha) e uma orelha.
     Antes o perfil sem barba era o desenho da mulher de 072 e podia ler como moça.

## O que mudou na r1 (continua valendo)
1. **08/11 "não reconhece"**: no 08 ficam só a1 e o rapaz de fora (a3, sem barba). No 11 ficam Jesus e a3, com a2 (comunidade) atrás, à esquerda de Jesus,
   longe do gesto. O de fora tem pele mais clara que a1 e igual à faixa de pele dos outros de fora (K1 passa nos dados).
   A palma oferecida (OFERECE: ikBaixo(1, 490, 560), a mão mais estendida que o VOCE) chega nele: K6 mede 3,2% no 08 e 4,1% no 11, com limite de 5%.
   Na palavra "não" ele ergue a PALMA à frente do peito (u 400, v 515, cotovelo baixo e para dentro, dedos até 0,85).
   Na palavra "reconhece" ele VIRA A CABEÇA DE PERFIL (p.perfil = o desenho aprovado iCabeca de 072/147/156, portado sem mudar o traço) e a palma desce.
   Depois disso a1 fica com 'falaTriste' (olhos tristes e boca falaN), o rosto voltado para ele.
   - Por que a3 e não o homem barbado: o naoP (v 582) deixa a mão no meio com o cotovelo para fora (regra 197). Qualquer palma no peito de um barbado,
     vista de longe, encosta na barba (B3).
2. **05/13/16 a luz**: saíram os feixes de canto e a faixa branco-alaranjada do alto (GLORIA_M/RAIOS). R4 agora acusa se eles voltarem.
   - No lugar entrou uma COLUNA de luz (CIL_G, r 0,6) que desce de fora do quadro atrás do do meio (_perdao.quem = o do meio, como no colunaSobre).
     Ela vem com a POÇA sob os pés de todos e o CONTRALUZ atrás de cada um.
   - K7 mede no render o brilho ganho ao lado da cabeça de cada um (com luz contra o mesmo quadro sem luz), contando o lado mais fraco:
     05 = 55,6 / 108,3 / 55,9; 13 = 54,3 / 93,0 / 55,9; 16 = 56,1 / 102,8 / 55,9; 06 = 57,3; 17 = 57,3 / 57,5; 18 = 59,8. O mínimo é 40.
   - Os grupos estão maiores (_alt 0,30, câmera baixa, as cabeças contra o céu).
   - Os rostos se erguem com ergue 1,8: o rosto sobe 47 px no desenho, 16,7% da cabeça (antes 26 px).
   - Nos closes (06, 17, 18) a luz é só o contraluz (regra 128).
   - A passagem da coluna e do contraluz no passe sem brilho também some (antes a coluna ficava nos dois passes). Assim a regra de rosto
     clareado por efeito passa a medir a coluna também.
3. **18 "ver como ele é"**: ergue vai de 1 a 2,3 em "ver". K5 agora mede no desenho quanto o rosto sobe, em fração da altura da cabeça, com mínimo de 15%:
   36,5 s = 9,3% (antes da palavra), 37,5 s = 21,0%. O estado do r1 (ergue 1, cabeca −9) dá 8,5% e falha (caso olhaR1). Pupilas no centro, cima 0,25.
4. Fora dos bloqueantes:
   - 20: a chama em gota laranja saturada com contorno; o ancião ergue o rosto (ergue 1,6).
   - 03, 21 (jato), 19/22 (mão no peito) e as ameias do 06: não mexi (ver abaixo).

## Regras próprias e casos (p_audit.js / p_teste.js / partes/testes.sh)
- K1 pele (peleEscura e foraBravo falham; peleIgual não acusa)
- K3 água (aguaPia e agua26 falham; agua24 não acusa)
- K4 lamparina (lampa99 e lampaMao26 falham; lampa101 e lampaMao24 não acusam)
- K5 [r1] o rosto erguido medido no desenho, com mínimo de 15%: olhaR1 e olhaBaixo (14,9%) falham; olhaLimite (15,0%) não acusa.
  Contraluz 0,49 falha (olhaSemLuz).
- K6 [r1] a palma chega em quem é de fora: o cartão mais perto da concha tem de ser de _deFora.fora e ficar a ≤ 5% (corpo + mãos dele).
  palmaMeio (a2 no caminho) e palma51 falham; palma49 não acusa.
- K7 [r1] a luz encosta: em cada um que recebe, o lado mais fraco ganha ≥ 40 de luminância.
  luzLonge (luz a 2,5 m, sem contraluz) falha; luzFraca (×0,70: 38,6–39,3) falha; luzFracaOk (×0,74) não acusa.
- K8 [r2] troca frente↔perfil sem transição (viraSeca, vira79, vira8q falham; vira80 e vira9q não acusam)
- R4 [r1] glória de feixes/faixa acesa = ERRO (gloriaVolta falha). Os casos da glória antiga (gloriaDisco, gloriaFraca, gloriaEstoura, emenda*, ceu13) saíram
  junto com R15, R15b e R21: a glória não existe mais nesta história.
- montar.py [r1]:
  - _pose guarda p.perfil.
  - A COR DO ROSTO (v96) amostra, na cabeça de perfil, a pele do rosto de perfil. A amostra da cabeça de frente caía no cabelo da nuca e marcava 41%.
    A regra continua a mesma: mede pele e acusa > 15%.

## Planos (r2)
| # | tempo | gatilho | o que se vê |
|---|---|---|---|
| 01 | 0–2.28 | escrevendo | João escreve à mesa, noite |
| 02 | 2.28–4.52 | segurar | ancião põe a mão no ombro do jovem triste |
| 03 | 4.52–7.26 | olha… não entende | três de fora (homem, a3, merc) viram a cabeça, perplexos, negam |
| 04 | 7.26–8.60 | chega | João: pena no tinteiro, vira e fala |
| 05 | 8.60–10.36 | amor do Pai | a coluna de luz desce atrás dos três, poça e contraluz; eles erguem o rosto |
| 06 | 10.36–12.68 | chamado de filho (título) | menina sozinha, contraluz cresce, ergue o rosto, abre as mãos |
| 07 | 12.68–15.16 | é mesmo / corta | João acena, ergue o queixo |
| 08 | 15.16–17.56 | o mundo não reconhece | a1 oferece a palma ao rapaz de fora; em "não" palma à frente do peito; 15,90–16,32 o rosto gira e a cabeça estreita, perfil em "reconhece"; ela fica triste |
| 09 | 17.56–19.64 | pera, por quê? | servo, palmas abertas, confuso |
| 10 | 19.64–20.69 | e ele | João fala |
| 11 | 20.69–23.10 | não reconheceu ele | Jesus oferece a palma ao mesmo rapaz; palma do "não"; 20,86–21,28 gira, perfil em "reconheceu"; a2 atrás de Jesus |
| 12 | 23.10–25.30 | segundo ele | João escreve, balança a cabeça |
| 13 | 25.30–27.64 | já é filho | coluna atrás da família, menina à frente, rostos erguidos |
| 14 | 27.64–31.18 | ainda nem apareceu | menina no crepúsculo, estrelas |
| 15 | 31.18–33.07 | bem direto | João fala |
| 16 | 33.07–34.52 | manifestar | a coluna desce atrás dos três (de "se" a "manifestar"); erguem o rosto |
| 17 | 34.52–36.37 | parecido com ele | a coluna do 16 continua atrás de cana; os dois abrem as mãos igual, contraluz |
| 18 | 36.37–38.70 | ver como ele é | close; em "ver" a cabeça se ergue (9% → 21% da cabeça) |
| 19 | 38.70–41.72 | fecha | João pena no tinteiro, mão no peito |
| 20 | 41.72–43.36 | segura essa esperança | ancião com a lamparina (chama em gota), rosto erguido |
| 21 | 43.36–46.22 | purificando / puro | mão em concha no jato, transborda; contraluz em "puro" |
| 22 | 46.22–49.2 | por dentro | João, mão no peito, sorriso |

## O que um revisor pode questionar
- **Perfil:** é um recurso que esta história não tinha (regra 191). É o desenho de 072/147/156; no homem sem barba mudei três coisas:
  sem bochecha rosada, nuca curta e uma orelha. O corpo continua de frente.
- **Virada:** é um truque 2D (traços deslizando e a cabeça estreitando), não um giro 3D. No quadro da troca o perfil aparece estreito (58%) e abre em
  4 quadros. A virada começa antes da palavra "não" (15,90) e termina em "reconhece" (16,32).
- **K8:** é uma regra de pose (lê p.gira e p.estreita), não mede o desenho. O limite de 9 quadros e o de 0,80 são meus; o real é 11 quadros e ≥ 0,936.
- **COR DO ROSTO:** a amostra foi movida de novo (ver "O que mudou na r2", item 3). Sem isso ela caía no olho e no céu da cabeça estreita
  (até 87% de mudança).
- **17→18:** a coluna agora some no corte 17→18. O 18 é um close, com só o contraluz (regra 128); o brilho cai de 162 para 141.
- **Quem é "de fora" no 08/11:** agora é a3, que também está no 03. O homem barbado ficou só no 03.
- **Palma do "não":** fica no lado da mão (u 400) com o cotovelo para dentro. Não é exatamente o NAO_D (u 334, v 489): este encostava no queixo (W13b)
  com a câmera do 11.
- **Coluna:** fica atrás do do meio. Os dos lados recebem a luz pela poça e pelo contraluz, não pelo cilindro (a regra "LUZ DIVINA sobre a cabeça" não deixa
  a coluna atrás de mais de um). No alto do quadro o miolo da coluna é quase branco sobre o azul.
- **Erguer o rosto:** usa ergue acima de 1 (1,8 e 2,3), o mesmo recurso com mais amplitude. Os olhos sobem até perto da borda do véu de cana.
- **K6:** a medida é uma caixa (tronco mais mãos), não o contorno desenhado. O limite de 5% é meu (o encostar, < 3% do contorno, a regra geral já barra).
- **K7:** mede só dois pontos ao lado da cabeça (u 300 ± 170, v 385).
- **13:** a menina está bem à frente (z 1,5) para ficar ≥ 30% da altura.
- **Não feitos:**
  - 03 (dar algo para eles olharem);
  - 21 (borda do jato);
  - 19/22: a mão no peito continua o punho redondo do cartão, porque o toon2 não tem palma deitada e um desenho novo contraria a regra 191;
  - ameias do 06 (ainda ~4% acima da cabeça, passa nos 3%).
- **Tempos do áudio:** conferidos com silencedetect; whisper não foi rodado.
