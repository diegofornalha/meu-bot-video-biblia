# v175

História 191-dez-leprosos-3d · Lucas 17,11-19 (os dez leprosos; só um volta para agradecer) · áudio audio/batepapo/171_dez-leprosos-lucas-17.mp3 (67,04 s; DUR 67,92)
Formato: `cena.js` + `lib/mundo3d.js` (cenário 3D, cartões 2D). Saída: video/v175/171_dez-leprosos-lucas-17_cartoon.mp4
Scratch: ~/.cache/videos-biblia-chat/v175/ — partes/ (o cena.js em 5 pedaços; `partes/build.sh` monta e dá o md5), probe.mjs (AUDIT de um tempo + cabeças),
mede.mjs (rosto × fundo, sombra, profundidade, cantos), cortes.mjs (tabela CORTE/LEVANTA), pj.py (projeção para planejar câmeras).
ATENÇÃO: edite as partes no scratch e rode partes/build.sh (ele sobrescreve o cena.js da pasta).

## Feito
- [x] leitura: brief_comum, avisos_revisoes, REGRAS-CURTAS, CENARIO-3D, CONTRATO, modelo 182 inteiro, 183 (aprovado) para extras/teste
- [x] pasta com index.html (modelo/) e _timestamps.json
- [x] cena.js: 27 planos, 3 lugares próprios: ERMO (encosta, abrigo de pedra seca com pano, povoado longe), ESTRADA (caminho de terra, oliveiras em socalcos,
      muretas), ENTRADA DO POVOADO (muro com portão em arco e torres, casas, poço, figueira, lajeado diante do portão, barranco de pedras em 4 degraus)
- [x] os dez em 4 fileiras desencontradas (3-2-3-2); cura = rampa de cor (túnica/pano cinza → cor limpa) + manchas da roupa somem + brilho atrás do peito + facho atrás da fila
- [x] regras próprias (extras): CONTA (10 legíveis em cada "dez"), CABECAS (vão ≥1%), CHAO (cantos/meio de baixo no chão), CORTE (regra 192), OCLU, LEVANTA (regra 63)
- [x] audit passo 0,1: TOTAL 0 (versão anterior ao último rearranjo dos planos 17-24)

- [x] (2º construtor) audit passo padrão 1/30 no md5 91861276…: OK, TOTAL 0 (aud_final.txt)
- [x] teste LEVANTA corrigido para o limite exato (a cabeça sobe 14,9%; antes 14,5% porque o 1º quadro do plano já começa a subir); medido no vídeo: 20,0%
- [x] --teste: conta (9 < 10 na palavra "dez") · cabecas (0,99%) · chao · corte (9,3–9,8% < 10%) · oclu · levanta (14,9%): TODOS FALHAM (testes.txt)

- [x] md5 final do cena.js: 5bd57179fdda5cead8c48e76355d65b3 (só o caso de teste LEVANTA mudou desde 91861276…)
- [x] audit passo padrão 1/30 no md5 final: OK, TOTAL 0 (aud_final2.txt)
- [x] render: video/v175/171_dez-leprosos-lucas-17_cartoon.mp4 (67,87 s, 1080×1920, 30 fps); decode completo sem erro; med.mjs: 0 ✗ ("OK: brilho e céu dentro das regras 15/23")
- [x] folhas: ~/.cache/videos-biblia-chat/v175/folha-planos.jpg (meio de cada plano) e folha-1s.jpg; mede_meios.txt: cantos de baixo com textura (≥22) em todos os planos, céu 0 na parte de baixo, sombra dos cartões 0,6–10,6%

## Pontos que um revisor pode questionar
- planos 01/02: rosto do samaritano com luminância parecida com a do chão atrás (132 × 139 / 132 × 131); o capuz claro e o contorno separam a cabeça
- planos 03/04/09/15/26: sombra dos cartões pequena (0,6–1,3% do quadro), sol alto atrás
- plano 13: alt mínimo 25% (passa no audit, mas encosta no mínimo)
- "os nove" não aparecem no 21 (só a lembrança dos dez no 20 e o samaritano sozinho aos pés)

## Falta
- revisão independente

## Correções rodada 2 (3º construtor, 22/12 a partir das 13:47)
Estado encontrado: cena.js f573dced… (partes/ = r4 + dbg fora); mp4 de 09:26 VELHO (cena 5bd57179…). r4/aud2.txt = TOTAL 245 (plano 21, passo a 0,50 m/s).
Diferenças r4/partes_antes_r4 → partes: chão do ermo (#8e7c50→#4c4029) e da aldeia (#a08e5e→#86764d) mais escuros; sombraLonga (sombra comprida de cada
cartão no chão plano); facho próprio da cura (coluna aditiva atrás da última fileira + poça); 05+06 fundidos; 15 refeito (de trás e de cima, parada);
21 refeito (os nove longe, subindo a encosta; o samaritano tirado do 21); climaDe (sol do lugar). Backup antes desta rodada: r5/partes_antes_r5/.

Bloqueantes reconstruídos (rev175/r1 + r2/r3/r4) e o que foi feito:
1. Corte 05→06 com os dez no mesmo lugar e tamanho (desloca 9,3–9,8% < 10%, regra 192) e o 06 com sam/lp6 fatiados na borda (margem 0,30%, mão de lp6 a <5%):
   05 e 06 viraram UM plano (câmera lenta sobre o grupo; "gritando" acontece dentro dele). [r4]
2. Plano 05: contornos de cabeças a 0,05% (lp3-lp7, lp6-lp9) < 1% (regra 195): degraus do barranco de 0,6 m; CABECAS mede o contorno desenhado. [r2/r4]
3. Plano 14: rosto de lp3 59% coberto por lp8 e cabeças encostadas (regras 189/195): os outros só entram se ficam inteiros e sem cobrir (quem()). [r4]
4. Plano 15 (meia-volta): cabeças dos nove sobrepostas, rostos 90–100% cobertos: câmera de trás e de cima, parada; os outros já saíram pela direita. [r3/r4]
5. Rosto confundido com o fundo (01/02 sam 135×139; 05 lp2/lp4/lp9 Δlum ≈ 1): chão escurecido, túnica/pano doentes escuros. [r4] Faltava: 02, 14, 15, lp9.
6. Sombra dos cartões pequena (0,6–1,3% do quadro em 03/04/09/15/26): sombraLonga + sol de trás. [r4]
7. Facho/luz da cura (o cone do mundo3d ficava atrás da encosta e somava 3 níveis): facho próprio, contínuo do alto até a poça atrás da fila. [r4]
8. Plano 21 "cadê os nove": os nove não apareciam (regra 113/179): os nove lá longe subindo a encosta (CONTA "nove"). Ficou o passo a 0,50 m/s
   (TOTAL 245). [r4 + esta rodada]
9. Margens: 04 jesus a 0,87% da borda, 12/13/20 lp1/sam além da borda (−0,3% a −2,7%) na conta do revisor. [r2/r4: câmeras CAM.c1x]

### Rodada 2 — andamento (atualizar a cada etapa)
- [x] tirados os ganchos de debug window.__C01/__C02/__C15/__C21/__NV21 do cena.js (só constantes); dbg21.js e dbg21b.js ficam SÓ no scratch (build_dbg*.sh)
- [x] ACHADO NOVO (bloqueante 10): no 21 da r4, 7 dos "nove" estavam ATRÁS do morro (r5/vis.mjs: 0 px na tela; r5/ocl.mjs: rosto coberto) e o CONTA
      passava porque legivel() não via o cenário. Corrigido: (a) legivel() agora exige o rosto livre do cenário (rostoCoberto) + teste novo `tapado`
      (pedra entre a câmera e o rosto de lp9 na palavra "nove": CONTA 8 < 9, falha); (b) o 21 refeito: os nove, no presente, seguem pela estrada
      (posEstr, 0,6 m/s, câmera que acompanha como 11–13, CAM.c21 = [0, 0, 0, 30, 34, 2,95]); o lugar do samaritano na 1ª fileira fica vazio.
      CORTE 20→21: 13,1–14,0% (≥ 10%). Passo: 0,6 m/s (≥ 0,5). Os nove com 18–38 mil px cada na tela (vis.mjs).
- [x] bloqueante 8 (passo parado 0,50 m/s no 21) some junto: os nove andam de verdade na estrada.
- [x] rosto × fundo (r5/rosto.mjs: mediana da pele sem tinta × mediana do anel 1,5–2,1 r em volta da cabeça, quadro da página):
      02: câmera nova atrás e à esquerda dele, o POVOADO lá longe agora no quadro, à direita (antes fora: x 3141 px); ele vira o rosto para lá (look −0,2 → 0,7)
          → Δlum 78. 14 e 15: chão da estrada mais escuro (#8e8a54 → #6a6840, como a r4 fez no ermo e na aldeia; regra 42/CENARIO 4: "escureça o fundo")
          → Δ 47/49 (antes 17/16). (Tentei câmeras do oeste no 14/15: punham os outros nove atrás dele, cabeças encostadas — descartado.)
      Grupo: lp9 (pele escura) estava na última fileira contra o morro do mesmo tom (Δ 0–3 no 05/10): formação trocada lp9↔lp5 e lp4↔lp2 (FORM; a
      FORM_R1 do teste cabecas não mudou) → menor Δ agora 21 (lp4 no 12, durante a luz da cura), o resto ≥ 26; solos ≥ 47.
- [x] audit passo 1/30 no md5 3dd8b947…: OK, TOTAL 0 (r5/aud3.txt)
- [x] testes (r5/testes.txt, md5 3dd8b947…): os 9 casos FALHAM como devem (o do CORTE falha com TOTAL 118, mas o grep não pegou a mensagem)
- [x] render 14:50 no md5 3dd8b947… (67,87 s, 2038 quadros); decode sem erro; med em r5/med.txt; folha r5/folha-1s.jpg (maestro)
- [x] revisão independente rodada 2: REPROVADO (relatório inteiro em ~/.cache/videos-biblia-chat/v175/rev175/r2/RELATORIO.md)

## Correções rodada 3 (bloqueantes do revisor, r2; scratch r6/)
1. [x] jump cuts 10→11 (30,33), 11→12 (33,70), 12→13 (35,13): regra 78/130/192. DECISÃO do maestro: 11+12+13 viram um plano contínuo; 10→11 muda ângulo e tamanho de verdade; CORTE compara pessoas mesmo quando o lugar muda.
   FEITO (r6): 11+12+13 = um plano só ("11 andando ficam limpos", câmera linear yaw 0→−12, largura 2,69→3,2 m). 10→11: 14° de yaw e 19° de pitch de diferença, Δtam 16,7–18,8%. CORTE compara as mesmas pessoas em qualquer lugar (ANTES[i]); a janela dele passou de 1/30−1e-6 para 1/30+1e-3, porque um corte entre dois quadros (14→15) nunca era relatado.
2. [x] testes `corte` e `cabecas1` falham pelo motivo errado (regra 140): precisam emitir CORTE 9,9% e CABEÇAS 0,99%.
   FEITO (r6): corte (14→15) e corte2 novo (10→11) emitem "desloca 9.9%"; cabecas1 emite "0.99%". r6/testes.sh exige a mensagem própria de cada um dos 10 casos.
3. [x] os nove somem em 1 quadro (37,80→37,83) e o samaritano fica só até 41,33 (regra 113): alguns dos nove, inteiros, indo embora no 14/15, ao menos no 15.
   FEITO (r6): lp4, lp2 e lp3 inteiros indo embora nos planos 14 e 15 (FILA2/FILA3). Caminho da estrada mais escuro para o rosto do samaritano ler nos 14/15.
4. [x] braço em T (regra 132/176): sam no 16 (43,0), jesus no 08, 23, 25. DECISÃO do maestro: pose própria no cena.js; NÃO mexer em lib/poses.js (é de todas as histórias).
   FEITO (r6): poses próprias no cena.js (FALA_D, VAI_D, OLHA_D, GLORIA) e DUAS no lugar da concha da biblioteca nos 11, 14, 15 e na entrada do 17 (a concha abria os cotovelos na altura do ombro: visto no quadro).
Não bloqueantes a fazer se couber: poça de luz invisível; gesto igual dos curados; samaritano virado para Jesus aos pés; 20→21 com ângulo diferente; pés/joelhos com vão até a sombra; capuz em cone.

### Rodada 3: conclusão (construtor), md5 FINAL 9580852133bd80d3fd60eb7c8aac47b9
- [x] audit passo 1/30 completo: OK, nenhum ✗ (r6/audit_final.txt, 16:56)
- [x] 10 casos --teste, cada um com a mensagem própria (r6/testes_final.txt, 16:57)
- [x] render 17:02, mp4 md5 a09c76729a78146332534e3214e68c1a, 67,87 s, 2036 quadros; decode sem erro; med OK (r6/med.txt)
- [x] folha e os dois lados dos cortes vistos (r6/img/f2.jpg, cortes.jpg, s16.jpg, g2.jpg, g4.jpg)
- Não bloqueantes feitos: poça de luz retirada; quatro gestos diferentes na cura, com transição; samaritano se inclina e olha para Jesus no 17; 20→21 com 18° de yaw e Δtam ~18%; queixo menor no 17/18.
- PENDENTE: vãos pés/joelhos × sombra (43,40; 47,33; 54,80; 59,90) não tratados; capuz ainda com pontinha no 14.
- [x] revisão independente rodada 3: REPROVADO por 1 bloqueante (rev175/r3/RELATORIO.md); os 4 da r2 estão resolvidos

## Correções rodada 4 (scratch r7/)
1. [x] corte 16→17 (43,40 s): mãos no alto no último quadro do 16 e no peito no 1º do 17 (regras 192/81). Abrir o 17 em GLORIA e descer até DUAS entre 43,40 e ~43,75, antes de "joga" (43,84), ou descer no fim do 16; + regra própria que compara as mãos nos dois lados de cada corte da mesma pessoa, com caso --teste.
   FEITO (r7): descida no FIM DO 16 (43,00–43,365), de GLORIA até DUAS (desceMaos em 03_planos.js); o `ergue` volta a 0 junto; o 17 não mudou. Não abri o 17 em GLORIA: a ponta da mão ficava a ~1,8% da borda direita.
   Medido no corte: antes 264 px (mão) / 176 px (cotovelo) do cartão, agora 0 / 0; maior passo da mão na descida 42 px por quadro (r7/mede_antes.txt e mede_depois.txt).
   Regra MAOS em 04_audit.js (limite 60 px, mão e cotovelo, em todo corte) e caso --teste maos (60,6 px).
   md5 do cena.js: 02ddfbb09630ce2b1d0ed9e88373f9a7
Depois: audit, testes, render, decode, med, revisão curta rodada 4.
- [x] (maestro) cena.js 02ddfbb0…: audit 1/30 OK sem ✗ (r7/audit_final.txt); 11 testes falham com a mensagem própria (r7/testes_final.txt); render 18:02, mp4 md5 b9ad376d63f11955d6c950be048e49de; decode sem erro; med OK (r7/med.txt)
- [x] revisão independente rodada 4: APROVADO, sem bloqueantes (rev175/r4/RELATORIO.md)
