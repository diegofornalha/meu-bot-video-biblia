# 165 · bem-aventuranças (Mt 5,1-12a) — vídeo v166 — ESTADO / HANDOFF

Áudio: `audio/batepapo/162_mt-5-1-12a.mp3` (64,48 s) · vídeo: `video/v166/162_mt-5-1-12a_cartoon.mp4`
Base: cópia de `159-daniel-banquete` (base104 + partes). Nada commitado.

## Versões
- main.js md5 `6e7142e168031603136368016addc709` (4958 linhas) — rodada r3b (r3 era `9cef63a2d0a8edabc306516f3261d5c5`, 4939 linhas; r2 era `14650bc3ac23a763be5f7f5e70c31f3f`, 4900 linhas)
- toon2.js md5 `7361d39884e77f069136295790dcefdc` (r3b: + p.tk no 'tristeBaixo'; r3 era `5fa7d9c2e72d6deadf3ab9cb0a89cd54`, + 'tristeBaixo'; r2 era `ca207bbc97c5fbad02f66a2b8f2c05f4`) (turbante sem o disco contornado na frente: nó pequeno saturado + ponta de pano caindo de lado — aviso do v154)
- vídeo md5 `fa993abea8aa3d5fca8f39fb6d4a3810` (1935 quadros, 64,5 s, h264 + aac) — rodada r3b (14:31). Antes, r3: `9b14f53f8ffa94229ab8d1cceee72d78`; re-renderizado às 14:17 do mesmo main.js: md5 idêntico (r2 era `43389693c1bb9762e14b36a2ba18eecb`)

## Cadeia (rodar de `motor/`, nesta ordem)
```
cd historias/165-bem-aventurancas && python3 partes/montar.py && cd ../..
sh historias/165-bem-aventurancas/partes/sonda.sh 0 65          # varredura rápida
perl -e 'alarm 900; exec @ARGV' node audit.mjs historias/165-bem-aventurancas   # 1/30
sh render.sh 165-bem-aventurancas <audio.mp3> <saida.mp4>        # trava própria
ffmpeg -v error -i <saida> -f null - | wc -l
node <scratch>/med166.mjs <saida> ; node historias/165-bem-aventurancas/partes/dips.mjs <saida> ; node historias/165-bem-aventurancas/partes/ceu.mjs <saida>
sh historias/165-bem-aventurancas/partes/testes.sh               # 147 linhas; 0 "NÃO FALHOU"; naoCinto6 = 0
```

## Números da última rodada
- audit.mjs: "OK: nenhum nomeado cortado ou bloqueado; planos conferidos", 0 ✗
- decode: 0 erros · 1935 quadros · 64,5 s
- sonda 0–65: 0 problemas
- med: máx 141,0 em 34,20 · maior variação em 0,5 s = 26,5 (corte 28→29, 54,83–55,13) ; corte 18→19 ≈ 26 (141 → 115)
- dips: []
- ceu: faixas cinza 0 · branco estourado 0 · franja neutra 0 de 1935
- testes.sh: [r3] 162 linhas de caso (+ tgClaro, tgClaroLimite, tgCentro, tgCentroLimite, tgTras, tgTrasLimite), 0 "NÃO FALHOU", naoCinto6 = 0 (r1: + fpPes, fpLimite, apAntebraco, apLimite; r2: baConcha → baTigela, + otAsas, otLimite, tgEscondida, tgPequena, tgLimite)

## Regras próprias (partes/p_audit165.js) — cada uma com caso que falha e caso no limite (p_teste165.js / testes.sh)
PE pele (rejeitam / pobre não mais de 10 abaixo dos outros) · PR perseguição sem contato (< 8% da largura) · BA o sinal de cada bem-aventurança
(concha, choro, mão no peito, aponta longe, balança ≥ 15°, saciado ≤ 1°) · CS consolo (sorriso só depois, amigo a ≤ 1,2 m) · PZ paz (começam de costas,
terminam look·dir ≥ 0,3, o pacificador no meio) · DE Deus só como luz (nenhum cartão não citado a |x| < 1,2 nos planos da coluna) · SE Jesus sentado (aj ≥ 0,99).

## Planos
| # | tempo (s) | gatilho | o que se vê |
|---|---|---|---|
| 01 | 0–2,92 | "multidão colada" | [r1] Jesus no pé do monte e 11 pessoas em 4 fileiras desencontradas atrás (câmera mais alta); ninguém com os pés sobre uma cabeça |
| 02 | 2,92–6,30 | vai-e-vem | três andando cruzados no capim |
| 03 | 6,30–7,40 | "ele vê" | Jesus de perto, olhar varre |
| 04 | 7,40–8,94 | "sobe" | Jesus sobe a encosta |
| 05 | 8,94–10,30 | "senta" | Jesus senta sobre os calcanhares |
| 06 | 10,30–12,62 | "os discípulos chegam" | Pedro e João andam até ele |
| 07 | 12,62–15,10 | "começa" | Jesus fala, palma aberta |
| 08 | 15,10–16,30 | — | Pedro e João perplexos → contentes |
| 09 | 16,30–18,70 | "pobre" | [r3] o velho (sem barba) AJOELHADO, câmera do alto (36°), com uma TIGELA DE MADEIRA VAZIA de 3/4 por cima entre as mãos, NA FRENTE do corpo (a elipse da borda inteira, as duas linhas de tinta; dentro madeira escura, o fundo mais escuro); em "pobre" (17,0–17,45) a cabeça baixa, as pupilas descem para a tigela e a boca fecha triste ('tristeBaixo'); a tigela inclina 0° → 7° para a câmera |
| 10 | 18,70–19,70 | "chora" | vizinha chorando |
| 11 | 19,70–20,94 | "manso" | vizinho deita a mão no peito |
| 12 | 20,94–23,30 | "fome de justiça" | homem triste diante da balança torta (22°) |
| 13 | 23,30–24,78 | "consolado" | amiga chega, vizinha vira e sorri |
| 14 | 24,78–25,74 | "herdar" | [r1] câmera na altura do ombro; o vizinho aponta o MORRO do quadro: cotovelo baixo, antebraço na diagonal subindo, palma aberta |
| 15 | 25,74–27,30 | "saciado" | a balança se acerta, homem sorri |
| 16 | 27,30–29,20 | "ele olha" | Jesus varre com o olhar |
| 17 | 29,20–30,45 | "misericordioso" | fiel dá pão a outro |
| 17b | 30,45–31,80 | "recebe" | fiel sozinho, luz cresce atrás dele |
| 18 | 31,80–34,25 | "puro de coração / ver a Deus" | moço mão no peito; coluna de luz desce atrás, poça pousa; [r2] em "ver" (33,25–33,7) o rosto sobe com ergue 1,0 (o máximo do motor; os traços sobem 26 px do cartão) e passa de serenoN a alegre |
| 19 | 34,25–37,20 | "faz paz / filho de Deus" | dois de costas um pro outro; o do meio abre a palma para cada um; viram e sorriem; luz atrás dele |
| 20 | 37,20–41,40 | "não passa pano" | Jesus balança a cabeça "não" |
| 21 | 41,40–42,88 | "insultarem" | [r1] João (triste) diante de dois com figurinos novos (ocre sem turbante; vinho, barba escura): um de BRAÇOS CRUZADOS, o outro BALANÇA a cabeça, bocas fechadas, sem sorriso, sem palma |
| 22 | 42,88–44,86 | "perseguirem" | João sai andando, ninguém vai atrás |
| 23 | 44,86–46,20 | "mentira" | a mesma dupla (figurinos novos) cochicha com sorriso torto |
| 24 | 46,20–48,60 | "bem-aventurados" | João, luz atrás cresce |
| 25 | 48,60–50,55 | silêncio | trio calado |
| 26 | 50,55–51,90 | "alegrem-se" | Jesus |
| 27 | 51,90–53,04 | "firmes" | os três discípulos |
| 28 | 53,04–55,30 | "céu" | coluna de luz sobre os três, poça |
| 29 | 55,30–59,90 | "sensação" | o trio de 25 de novo |
| 30 | 59,90–62,20 | "status" | Jesus balança a cabeça |
| 31 | 62,20–fim | "coração" | moço mão no peito e sorri (eco do 18) |

## Última mudança (desta rodada)
- Corte 18→19 dava 30,1 no MP4 (> 30). A coluna do 18 (uma pessoa) ficou mais estreita que a do 28 (três): `COL165.um = [-0.4, 0, 0.4]`
  em vez de `[-0.6, 0, 0.6]`, poça 2,0×1,0 em vez de 2,4×1,2. Não escureci fundo nem mudei cor; a luz local continua ≥ 40 acima do fundo (audit 0 ✗).
  Resultado: 26,2. (Tentativas recusadas: faixas ±0,3 dava GLOW COM BORDA DURA; poça 1,8×0,9 dava PARAÍSO fraca +34,7.)
- testes.sh: a frase esperada de `prLimite` era "colega a 7.999", mas o caso posiciona a 7,9950% (PR_MIN − 0,00005); corrigido para "colega a 7.99". O limite não mudou.

## Riscos (o que um revisor pode questionar)
- 01: a multidão é rala e fica atrás de Jesus ("colada" lê fraco). 02: o "caos" é só três andando.
- 09 "pobre" [r3]: a tigela é chapada (MeshBasic, sem luz) e fica 0,45 m à frente das mãos na linha da câmera: no mundo ela "flutua" à frente do colo (só se vê de outro ângulo, e a câmera do 09 não muda). As mãos ficam atrás das laterais da tigela. O povo1 ajoelha e perdeu a barba. Limites TG_ALT 8%, TG_BOCA 0,3, TG_ESC 40, OT_DV 60, OT_D 80 definidos por mim. 05 "senta": é ajoelhado sobre os calcanhares.
- 21: a rejeição é só gesto (aponta longe + cabeça + sorriso torto), pode ser ambígua.
- Luzes CL de 17b/24 perto dos limiares (G2 ~12, L1 ~40). Cortes 18→19 e 28→29 com variação ~26 (limite 30).
- s1 (quem recebe o pão) some no 17b (não desenhado).
- Os limites novos (CS_DIST 1,2 m, PR_MIN 8%, etc.) foram definidos por mim.
- p_teste165.js remapeado do 159; testes só do 159 (cerco, vinho, bandeja, nome, compara, robusto, tesouro, vinhoCansado) foram retirados.
- O turbante novo (sem disco) existe só no toon2.js desta história.

## Rodada r1 (revisão em revisoes/r1/REVISAO.md)
Bloqueantes:
1. 01 PÉS NA CABEÇA: a multidão refeita (PE01: 1,6 / 4 / 8,5 / 13 m, 11 pessoas + Jesus; câmera dy 2,0, d 5,0→4,85, yaw 90 fixo). Regra nova FP em p_audit165.js
   (fpGap165: pés de quem está mais longe a < 5% da altura acima do topo da cabeça de quem está mais perto, com cruzamento horizontal, TODOS os cartões; pés abaixo do topo também contam).
   Casos: fpPes (fiel logo atrás de Jesus: 1,69%) e fpLimite (bissecção: 4,9950%).
2. 21: colega SEM turbante, túnica ocre #a8782e; pai cabelo/barba escuros, túnica vinho #6e3448 (peles iguais, PE não muda). Colega de braços cruzados (o cruza de 148; CZ_KS += colega, regra 90),
   pai balança a cabeça; os dois de 'serenoN' (boca fechada). 'angry' e 'firme' foram recusados pela R1 (família da raiva). Sem palma para cima e sem _apontaLonge no 21.
3. 09: as duas mãos em concha (CONCHA2_165 = ikFora(-1, 221, 478) + ikFora(1, 379, 478), concha: true) DESDE o começo do plano; a cabeça baixa em "pobre" (queixo 0→0,4, 17,0–17,45).
   O povo1 perdeu a barba (com ela as mãos ficavam a < 3% da barba, W13). Toda transição de SOLTO para a concha nas duas mãos batia em Q/W12/W/P3/D2 (testei 12 caminhos), por isso a concha é o estado do plano.
   14: HERDA14 = ikBaixo(1, 583, 414) com a palma 'd'; câmera al 1,2 m, dy 0,2; alvo = topo do morro mais perto de (MTX, 168), na tela. Regra nova AP (apAng165, medida no desenho):
   alvo dentro do quadro (≥ 5% da borda), antebraço e linha ombro→mão a ≤ 30° da linha ombro→morro. Hoje: antebraço 11,9°, mão 20,9°. Casos: apAntebraco (o braço "você" de LONGE_D148: 53,49°) e apLimite (bissecção: 30,0001°).
   _apontaLonge e _aponta165 só com o gesto completo (kp > 0,999, = 25,3, a mesma palavra do BA).
Não bloqueantes: feito o 18 (ergue em "ver"); higiene (comentário servo→misael; nota da PJ de 159 em testes.sh e p_teste165.js). NÃO feitos: pão do 17 viajando, brilho do 19 centralizado,
mão no peito mais baixa (a M1 pede ≥ 2/3 do cinto ao queixo: mais baixa falha), direção de tela 21→22.
Testes ajustados porque o povo1 mudou: maoBarbaAberto usa o mesmo rTop da W13 (26 com concha), darOmbros solta a mão esquerda antes de pôr a palma.

## Rodada r2 (revisão em revisoes/r2/REVISAO.md; decisão do coordenador: opção D, a tigela)
- 09: TIG165 (p_lugares165.js): tigela torneada de madeira #d29a5c, boca = disco em gradiente (sem anéis: lia como rodela de tronco). O povo1 AJOELHA (ajoelhado 1, solas,
  _ajoelha = povo1, câmera 36° de cima) com MAOS_TIG09 = ikBaixo(-1, 215, 690) + ikBaixo(1, 385, 690): braços descendo, as mãos dos LADOS da tigela no colo.
  segura() das duas mãos (A1: pega ≤ 2,5%, contraste com o manto), _obj = tigela com _objMin = TG_ALT. A tigela tem 18% da altura do quadro (sonda).
  Caminhos que travaram (por isso ajoelhado): mãos SOB a tigela à altura do peito (u 290/310, v ~520) = "mãos JUNTAS no meio … (antebraços em X)" (a regra X só isenta obede/carta);
  mãos dos lados à altura do peito = 197/W12 (cotovelo ≥ 45 além da mão e ≥ 40 além do ombro) ou o X; M1 e P3 ficam isentos pelo objeto, a W e a 197 não.
- Regra nova TG (p_audit165.js, quando _tigela165): tigela visível e dentro do quadro (≥ 5% da borda), altura ≥ TG_ALT 8% do quadro, boca virada para a câmera
  (cos ≥ TG_BOCA 0,3), VAZIA (o material da boca é o vazio), nas DUAS mãos (_segura). BA "pobre" agora pede a tigela nas mãos (sinal 'tigela').
  Casos: tgEscondida, tgPequena (escala 0,4: 7,63%), tgLimite (bissecção: 7,9950%), baTigela.
- Regra nova OT (todos os cartões): cotovelo a < OT_DV 60 px abaixo do ombro com a mão a < OT_D 80 px do ombro = "BRAÇO EM T com a mão no ombro".
  Casos: otAsas (a concha de asas da r1: cotovelo 46,26 px, mão a 24 px) e otLimite (cotovelo 59,9999 px).
- 18: ergue 0,6 → 1,0. A mão no peito (PEITO165) subiu de v 485 para v 470 (com ergue 0,6 a M1/090 dava 0,66 < 2/3; com 1,0 e v 470 dá 0,68). v 462 batia na W13 (2,7% da cabeça).
- Testes ajustados porque o povo1 do 09 mudou: no 09, os casos que não são tg*/ot*/baTigela tiram a tigela antes (senão a isenção do objeto esconderia o erro); o "nenhum" da sonda
  não tira. ajoelhadoFora agora também zera _ajoelha (o povo1 ajoelha com pedido); cabecaFora com a câmera mais baixa e mais perto (o povo1 ajoelhado é mais baixo).

## Rodada r3 (revisão do coordenador: um bloqueante, a tigela do 09 lia como bola/pão/laranja)
- Causas: a tigela ficava 9 cm à frente do meio das mãos, ATRÁS do plano do cartão em metade dela (o cartão cortava a borda de trás: "meia-esfera colada na barriga");
  a boca era um disco em degradê CLARO no meio (volume convexo); o rosto era falaN (boca escura em "o", pupilas no centro).
- Tigela refeita (p_lugares165.js): exterior #d9a55a, borda (anel) #ecc88a com duas linhas de tinta (dentro e fora: a elipse inteira), parede de dentro #7a4a26,
  fundo #52301a (a sombra do fundo), tudo MeshBasic chapado (a cor do material = a cor na tela). Luminâncias: exterior 172,0 · parede 84,25 · fundo 55,66.
- Posição (p_render165.js): o meio da borda na linha câmera → meio das mãos, TIG09_RAIO 0,45 m mais perto da câmera; a escala põe os lados da borda sobre as mãos;
  as pegas do _segura agora são os DOIS LADOS DA BORDA (antes eram as próprias mãos). A borda de trás fica ~15 cm na frente do cartão. Inclinação TIG09_INC 0 → 0,12 rad (0° → 7°).
- Rosto: 'tristeBaixo' novo no toon2.js (olho branco com a pupila EMBAIXO do 'ternura' + sobrancelhas do 'sad' + boca fechada de cantos para baixo).
- TG: + interior (parede e fundo) ≥ TG_ESC 40 abaixo do exterior; + fundo não mais claro que a parede; + borda de trás (o pior de 72 pontos da borda) do lado da câmera do plano do
  cartão do dono (tgBordaTras165). Casos: tgClaro (0,0000), tgClaroLimite (39,9999), tgCentro, tgCentroLimite (0,0001 acima), tgTras (−20 mm), tgTrasLimite (−0,05 mm).
- Conferido em quadro cheio e em miniatura de 120 px de largura: lê "velho triste olhando para dentro de uma tigela vazia".

## Rodada r3 — conferência (sessão construtor-v166, 21/12 à tarde)
- Etapa 1 (estado): `python3 partes/montar.py` gera main.js md5 `9cef63a2d0a8edabc306516f3261d5c5` (4939 linhas), IGUAL ao main.js de 07:44 (nenhuma parte mais nova que ele).
  O mp4 de 07:47 (md5 `9b14f53f8ffa94229ab8d1cceee72d78`) saiu do render11 do construtor anterior, depois do main.js de 07:44. Mesmo assim a cadeia inteira roda de novo (abaixo).
- Etapa 2 (o bloqueante no mp4 de 07:47, quadros 16,4/17,0/17,3/17,6/18,2/18,6, cores MEDIDAS na tela; scripts em ~/.cache/videos-biblia-chat/v166/{tig,mapa,mini,runs,px}.mjs):
  ver a seção "Medidas do 09" no fim (preenchida depois do render novo).
- Etapa 3 (cadeia inteira sobre o main.js `9cef63a2…`, 14:14–14:20, logs em ~/.cache/videos-biblia-chat/v166/log_*.txt):
  montar.py 4939 linhas, md5 igual · sonda 0–65: 0 ✗ · audit.mjs (passo 1/30): 0 ✗, "OK: nenhum nomeado cortado ou bloqueado; planos conferidos", tigela 17% (09) ·
  render 1934 quadros + respiro → mp4 `9b14f53f8ffa94229ab8d1cceee72d78` (o MESMO md5 de 07:47) · decode 0 erros, 1935 quadros, 64,5 s ·
  med166: máx 141,0 em 34,20; maior variação em 0,5 s 26,5 (54,83, corte 28→29) · dips [] · ceu: faixas cinza 0, branco estourado 0, franja neutra 0 de 1935 ·
  testes.sh: 0 "NÃO FALHOU", naoCinto6 = 0, saída igual à t13 do construtor anterior.
  Regressão: a tabela de luminância do med (amostras a cada 6 quadros) só muda nas linhas 16 s e 18 s (o 09) em relação ao vídeo da r2 (med8); o resto é idêntico.

## Medidas do 09 no mp4 final (cores medidas na tela; a pele do povo1 sai (219,158,108) na tela, a túnica (108,84,114), o capim (133,133,55))
| t (s) | interior (px) | colunas com borda de TRÁS / da FRENTE (80% do meio) | borda | exterior | parede | fundo | rosto | túnica |
|---|---|---|---|---|---|---|---|---|
| 16,4 | 264×207 | 53/53 · 53/53 (espessura da borda de trás 8–17 px) | 204,3 | 172,4 | 84,2 | 56,6 | 170,9 | 92,0 |
| 17,0 | 253×217 | 51/51 · 51/51 (8–16) | 204,5 | 172,5 | 84,3 | 56,6 | 171,6 | 92,3 |
| 17,3 | 253×229 | 51/51 · 51/51 (7–14) | 204,4 | 172,3 | 84,2 | 56,6 | 171,1 | 92,4 |
| 17,6 | 277×231 | 56/56 · 56/56 (8–18) | 204,4 | 172,5 | 84,3 | 56,6 | 171,2 | 92,3 |
| 18,2 | 263×235 | 53/53 · 53/53 (8–17) | 204,5 | 172,5 | 84,3 | 56,6 | 171,1 | 92,5 |
| 18,6 | 263×235 | 53/53 · 53/53 (8–17) | 204,4 | 172,0 | 84,2 | 56,6 | 171,1 | 92,5 |
- Elipse da borda a 17,6: ~283 × 228 px (razão 0,80). Inclinação (probe no motor): 0° até 17,0 → 6,9° de 17,6 em diante (≤ 30°); o eixo da tigela fica 40° → 32° da linha da câmera
  (câmera 50° acima da tigela): 3/4 por cima, nem disco de frente nem perfil.
- Interior mais escuro que o exterior: parede 84 e fundo 57 contra exterior 172 (88 e 116 abaixo; TG_ESC pede 40). Fundo 28 abaixo da parede (a sombra). Borda (anel) 204.
- Tom: parede (122,73,38) e fundo (83,49,26) marrons, longe da pele (219,158,108) e da túnica roxa (108,84,114). O EXTERIOR (217,165,90) fica a ~20 de distância RGB da pele
  do rosto na tela (L 172 × 171): quase o mesmo tom. Na tela o exterior é só uma lasca de ~5 px sob a borda da frente (1000–2100 px), e as mãos (231,179,133) encostam na borda.
- Rosto: 16,4–17,0 'serenoN' (pupilas cheias, boca reta fechada); a partir de 17,033 (1 quadro depois de "pobre" 16,96) 'tristeBaixo': olho branco com a pupila
  colada EMBAIXO, sobrancelhas de pontas internas para cima, boca fechada em arco de cantos para baixo; a cabeça baixa (queixo 0→1 em 17,0–17,45: o cabelo aparece no topo).
- Miniatura de 120 px de largura (17,6): a tigela tem ~31×26 px: anel claro em cima e embaixo, interior marrom-escuro com o centro mais escuro, mãos nos dois lados;
  olhos brancos com a pupila embaixo ainda legíveis; a boca vira um traço de ~1 px.
- Transição 16,97–17,53 a 30 fps: o topo do interior sobe 1180 → 1170 px aos poucos, sem salto.
- Nada mudou nesta conferência (nenhuma parte editada): o bloqueante da r3 confere no mp4. Riscos que continuam abertos para o revisor:
  o EXTERIOR da tigela tem quase a cor da pele na tela (só uma lasca aparece); a troca serenoN → tristeBaixo é de um quadro (17,0 → 17,033), colada na palavra
  (a cabeça desce animada em 0,45 s); a borda de trás tem 7–18 px (≈ 1 px na miniatura); a tigela fica 0,45 m à frente das mãos na linha da câmera (flutua no mundo,
  não na tela); TG_ESC 40, TG_ALT 8%, TG_BOCA 0,3 e "fundo ≤ parede" foram definidos pelo construtor; o 18 ("ver") continua sutil (ergue já no máximo 1,0).

## Rodada r3b — correções pedidas pelo coordenador depois da conferência (sessão construtor-v166)
Pedido: (1) a troca serenoN → tristeBaixo era de UM quadro (17,0 → 17,033), colada na palavra (regra 72 e o aviso "nada de troca de cabeça num quadro só");
(2) o exterior da tigela (217,165,90) tinha quase a cor e o brilho da pele na tela (219,158,108); (3) se possível, a borda de trás legível na miniatura de 120 px.
Cópias das partes de antes em ~/.cache/videos-biblia-chat/v166/bak/r3conf/.
- (1) toon2.js: o 'tristeBaixo' ganhou p.tk 0..1 (variável _TK165 posta pelo drawRobed): tk 0 = olho branco com a pupila no CENTRO, sobrancelhas RETAS, boca reta fechada
  (a do serenoN); com tk subindo a pupila DESCE 12 px até colar embaixo, as pontas de dentro das sobrancelhas sobem 6 px (as de fora descem 6) e a boca fechada curva
  para baixo (pontas descem 11 px e abrem de 16 para 22,5). p_render165.js: o 09 inteiro é e:'tristeBaixo' com tk = kq (o mesmo ease da cabeça, 17,0–17,45).
  Nenhuma troca de expressão no plano (o 1º quadro do 09 já é o neutro do 'tristeBaixo'; o plano anterior é outra pessoa). A boca final agora é uma quadrática
  (antes o arco 200–340° de rx 24): mesmo desenho a olho, pontas na mesma altura.
- (2) p_lugares165.js: exterior #d9a55a → #a8693a (L 118,5), parede #7a4a26 → #6a3e1e (L 71,5; 47 abaixo do exterior), fundo #52301a → #4a2812 (L 47,7; 24 abaixo
  da parede). A A1 (objeto segurado ≥ 40 de luminância da roupa de quem segura) acusou 19 contra a túnica roxa #6a5a86 (L 100): entre a túnica (100) e a pele (167–192)
  não cabe nenhum tom a ≥ 40 dos dois. Por isso a túnica do povo1 ficou roxo ESCURO #43375e (L 63, mesmo matiz) em p_elenco165.js, em todos os planos dele (01 e 09).
  Exterior: 55 acima da túnica, 49,4 abaixo do tom de pele mais perto. Nada da cena foi escurecido; só a tigela e a túnica do povo1.
  Regra TG nova (p_audit165.js, tgPele165): o exterior ≥ TG_PELE 40 de luminância longe de TODOS os tons da pele desenhada de quem segura (a cor do elenco
  e as duas pontas do degradê do drawRobed: mix com #ffe8c0 a 0,25 e com #c98a7a a 0,45). O 40 é o da regra 55. Casos: tgPele (exterior = pele: 0,0000) e
  tgPeleLimite (bissecção: 39,9999). Hoje: 49,43.
- (3) A borda (anel) ficou mais larga: raio de dentro 0,148 → 0,134 m (TIG165_RI), a parede de dentro e a linha de tinta de dentro acompanham; o raio de fora não muda.
- Cadeia sobre o main.js `6e7142e1…` (logs em ~/.cache/videos-biblia-chat/v166/log_*.txt; os da conferência anterior em r1logs/):
  montar 4958 linhas · sonda 0–65: 0 ✗ · audit.mjs 1/30: 0 ✗, "OK: nenhum nomeado cortado ou bloqueado; planos conferidos", tigela 17% · render 1934 quadros →
  mp4 `fa993abea8aa3d5fca8f39fb6d4a3810` · decode 0 erros, 1935 quadros, 64,5 s · med166: máx 141,0 em 34,20; maior variação em 0,5 s 26,5 (54,83) · dips [] ·
  ceu: cinza 0, estourado 0, franja 0 de 1935 · testes.sh: 164 casos, 0 "NÃO FALHOU", naoCinto6 = 0 (tgPele 0,0000; tgPeleLimite 39,9999).
  Regressão: a tabela de luminância do med só muda nas linhas 16 s e 18 s (o 09: 122 → 120/121) e numa faixa de céu do 16 s (127,113,99 → 98); o 01 (onde o povo1
  também aparece, de túnica mais escura) fica igual no arredondamento.
- Medidas no mp4 r3b (cores na tela: exterior (168,105,60), parede (107,61,30), fundo (76,41,18), túnica (66,54,84), rosto (218,158,108), borda (237,200,142)):
| t (s) | borda de TRÁS / FRENTE (colunas do meio) | esp. borda de trás | borda | exterior | parede | fundo | rosto | túnica |
|---|---|---|---|---|---|---|---|---|
| 16,4 | 50/50 · 50/50 | 15–23 px | 204,4 | 118,3 | 72,1 | 48,6 | 170,1 | 58,4 |
| 17,0 | 50/50 · 50/50 | 14–23 | 204,4 | 118,5 | 72,1 | 48,6 | 170,5 | 58,5 |
| 17,3 | 50/50 · 50/50 | 10–22 | 204,4 | 118,3 | 72,0 | 48,6 | 170,2 | 58,5 |
| 17,6 | 51/51 · 51/51 | 7–23 | 204,5 | 118,5 | 72,1 | 48,6 | 170,6 | 58,6 |
| 18,2 | 51/51 · 51/51 | 11–23 | 204,5 | 118,6 | 72,1 | 48,6 | 170,2 | 58,6 |
| 18,6 | 51/51 · 51/51 | 12–22 | 204,4 | 118,3 | 72,0 | 48,6 | 170,1 | 58,5 |
  Na coluna do meio (x 540, 17,6) a borda de trás tem 18 px (antes 10); na miniatura de 120 px ela é um arco claro de 2 px, contínuo até a borda da frente.
  Exterior 48–52 abaixo do rosto, 60 acima da túnica; parede 46 e fundo 70 abaixo do exterior; fundo 23,5 abaixo da parede.
- Quadro a quadro 16,8–17,8 (30 fps): a pupila (centro da pupila na altura do olho branco, 0 = topo, 1 = fundo) fica 0,49–0,50 até 16,97 e sobe sem salto
  0,51 · 0,53 · 0,55 · 0,57 · 0,61 · 0,65 · 0,67 · 0,74 · 0,75 · 0,78 · 0,79 · 0,80 · 0,81 · 0,82 (17,0 → 17,43) e para em 0,82; a boca (altura das pontas − meio) vai de
  0 (reta, até 17,0) a ~+11 px (cantos para baixo) entre 17,07 e 17,4, coluna a coluna, sem salto; o topo do interior da tigela sobe 1182 → 1170 px aos poucos.
  Nenhum quadro do 09 troca de expressão.
- Admissões r3b: o TG_PELE 40 é o número da regra 55 (não inventado), mas medir só luminância (sem matiz) é escolha minha; o tom de pele "mais perto" vem dos tons
  declarados no drawRobed (não da tela; na tela o rosto mede 170 e as mãos ~192, ambos ≥ 48 longe do exterior). A túnica do povo1 mudou de cor em todo o vídeo
  (roxo #6a5a86 → roxo escuro #43375e) para caber na A1. A borda da tigela (237,200,142) continua perto da cor das MÃOS na tela (~231,179,133). O 'tristeBaixo'
  com tk é recurso novo de desenho (regra 191): conferido só no povo1 (o único que o usa). A boca final é uma quadrática no lugar do arco.
