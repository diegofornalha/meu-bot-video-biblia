# v190

História 186-jesus-doze-anos-templo · Lucas 2,41-52 (Jesus aos doze anos no templo) · áudio 186_jesus-doze-anos-templo.mp3 (73,03 s; DUR 72,82)
Formato: cena.js + lib/mundo3d.js. Saída: video/v190/186_jesus-doze-anos-templo_cartoon.mp4. Scratch: ~/.cache/videos-biblia-chat/v190/ (tools/ = amostra, sonda, br, liso, chao2, testes.sh, aud.sh)
Aviso: no _timestamps.json as ~35 primeiras palavras ("todo ano ... percebe") estão comprimidas em 13,24-15,52 s; a fala real vai de 0 a 15,59 s. Os planos até 15,78 s usam segundos medidos no mp3. O JSON não foi alterado.

## Rodada 4 (bloqueante da revisão 3: sentados no ar na frente do banco) — PRONTA PARA REVISÃO
Partida: 8d38671c04b7c99f58a41826460ffdcd (cópia em scratch/cena_8d38671c.js). Parecer: ~/.cache/videos-biblia-chat/rev190/r3/parecer.md
- [início] lidos guia, modelo 182, brief, avisos, este handoff e o parecer r3. Plano: beira do assento a ≤ 5 cm do cartão (banco à frente, não os cartões para trás), câmeras dos planos 16–20 com giro pequeno para o cartão girado não entrar no banco (OBJETO), regra SENTA com testes no limite.
- [código feito] no cena.js:
  - banco: bloco(4.0, .44, .55, chanfro .02) com a FRENTE em z −2,045 (centro −2,32; antes frente −2,26 e chanfro 6 cm); pés laterais acompanham. Cartões sentados: Jesus ZJ = −2,00 (4,5 cm à frente da beira), mestres ZM = −2,015 (3 cm). Plano 21: Jesus em ZJ (antes −2,05, entraria no banco).
  - OBJETO resolvido pela câmera, sem afastar o assento: o cartão gira para a câmera e a borda (±0,2 m × escala) recua 0,2·sen(giro). Limite: Jesus < 14,8°, mestres < 8,6°. Câmeras: 16 de frente (yaw 0, fov 41, d 5,2→5,0; mestres em ±0,56 em vez de ±0,62, giro ±6°); 17 yaw 10→13 (antes 24→28); 18 yaw −13→−10 (antes −30→−26), 26° entre 17 e 18 (CORTE); 20 d 2,85→2,75 (ASSENTO no fim do plano).
  - 15 recomposto: Maria (−1,15) e José (−0,6, mãos juntas no peito, PALMAS_C) chegam pela esquerda, Jesus sentado à direita; câmera em x −0,6. Motivo: com o 16 de frente, o corte 15→16 seria jump cut (Jesus 27% → 26%); agora a posição de Jesus muda ~27% da largura.
  - regra SENTA nova em extras (lê a malha do banco: frente e topo da caixa): para cada sentado no pórtico, distância na tela entre a beira (x do cartão, topo, z da frente) e o mesmo ponto no plano do cartão ≤ 30 px. Vale em todos os planos do pórtico (mais estrito que "só nos closes").
  - testes novos: senta (banco da rodada 3, frente −2,26, no close 17) falha; senta_lim (banco recuado até 30,1 px) falha; senta_lim_ok (29,9 px) passa.
  - ASSENTO passou a ler a malha (não a constante antiga z −2,51).
  - não bloqueantes: cabeçalho da regra CORTE atualizado; portão `ANT.lugar === LUG` tirado. Acusou 27→28 (José, Jesus, Maria parecidos em tamanho e posição): 28 com outra ordem (José à frente à esquerda, Maria, Jesus à direita, z 0,85), câmera acompanhando a 0,5 m/s (1,2 m no plano) e alvo +0,12. 28→29 também passa (Jesus e José trocam de lado). Plano 16: Jesus 26–27% (antes 25,2–25,8); mestres a ±0,91–0,92 da largura (antes 0,97–0,99), 19 a ±0,92–0,94.
  - sonda própria: scratch/r4/senta.mjs (beira x quadril por cartão sentado; antes: r4/senta_r3.txt, depois: r4/senta_a.txt).
- [auditoria] cena.js dfc69d3f1e782cd23215140f57a49fe4, passo padrão 1/30: OK, exit 0, zero erros (scratch/audit_r4.txt). A 1ª versão (ad525a61…, scratch/audit_r4a.txt) acusou: m1/m2 cortados no 16 (fov 36), ASSENTO no fim do 20, jump cut 27→28 (portão tirado); depois 15 com Maria cortada e MÃOS Maria×José, 28 com Jesus/José cortados. Corrigidos como descrito acima.
- [testes] tools/testes.sh com 36 casos (33 de antes + senta, senta_lim, senta_lim_ok): todos como esperado, nenhum "NÃO FALHOU" (scratch/testes_r4.txt). Mensagens: senta → 103,7 px (26 cm, banco da rodada 3); senta_lim → 30,1 px (7,2 cm); senta_lim_ok passa com 29,9 px (scratch/r4/senta_msgs.txt).
- [render, conferências] md5 FINAL do cena.js: dfc69d3f1e782cd23215140f57a49fe4 (nada mudou depois da auditoria e dos testes).
  - vídeo: video/v190/186_jesus-doze-anos-templo_cartoon.mp4 (22/12 11:47, md5 6909b19e8639ec69c9b089de04f40ed4, 73,83 s, 2215 quadros; render 2185 quadros em 142 s, scratch/render_r4.log).
  - decode ffmpeg -xerror: exit 0, 2215 quadros h264 + aac (scratch/decode_r4.txt).
  - med.mjs: OK (brilho e céu 15/23), variação máx. 27,2 em 0,5 s (corte 14→15, 28,4 s), brilho máx. 143,1 (scratch/med_r4.txt).
  - pl.mjs (blocos 6x6 lisos, 40% de baixo) em 21 instantes dos planos 15–25: 0–13% (máx. 13% no 18 a 34,5 s; 11% no 17; 8% no 20); planos 16 e 19 (de frente) 0%; limite da regra 15% (scratch/pl_r4.txt).
  - chao2 (planos 15, 16, 17, 18, 19, 20): sombra de contato DENTRO do quadro e escurecendo em todos os cartões (média 32–49); rosto x fundo: Jesus dif 31–71 de luminância, m1 40–46, m2 15–17 (scratch/chao2_r4.txt).
  - SENTA, sonda senta.mjs sobre a cena (beira x quadril, px em 1080x1920; regra ≤ 30): 15 = 5,9; 16 = Jesus 7,8–8,2 e mestres 5,3–5,6; 17 = 18,4–19,6; 18 = 18,7–19,8; 19 = ~8; 20 = 17,3–17,8; 21 = 4,4 (scratch/r4/senta_final.txt). Antes (rodada 3): ~100 px no close 17. Folgas de 3–4,5 cm entre cartão e beira do banco.
  - folha: scratch/folha_r4_final.png (planos 15–20: 30, 32, 33,5, 34,5, 36,5 e 39 s) e folha_r4.jpg / folha_r4_portico.jpg gerados; NÃO foram olhados a olho (esta sessão não abre imagens do Mac): a conferência de "sentado no banco, não no ar" foi só por números (sonda de projeção). O revisor deve olhar os planos 16–20.
- O que pode ser questionado na rodada 4: (a) olho: ninguém viu a folha; os 17, 18 e 20 ficam em 17–20 px (≈4–5 cm de folga projetada com o cartão girado 10–13°), longe do limite de 30 mas maior que nos planos de frente; (b) plano 16 com Jesus 26–27% e mestres a ±0,91; m2 com rosto 122 contra tapete 107 (dif 15–17, contornado por capuz e barba); (c) corte 14→15 com 27,2 de variação (limite 30); (d) plano 28 recomposto e 15 recomposto (Maria e José chegando pela esquerda): a ordem mudou em relação ao plano anterior; (e) banco com frente em −2,045 (mais raso 21 cm que na rodada 3): conferir que o banco não parece pequeno; (f) a regra SENTA lê a malha do banco e vale no pórtico inteiro (mais estrita que o pedido).

## Rodada 3 (bloqueantes da revisão 2: saco no plano 29 e jump cut 22→23) — PRONTA PARA REVISÃO
Partida: 5457111c… (cópia em scratch/cena_5457111c.js). Parecer: ~/.cache/videos-biblia-chat/rev190/r2/parecer.md
Feito no código:
- saco do pátio de Nazaré sai de (2,6; −3,4) para (0,9; −3,7), fora do caminho de Jesus (x 2,9→3,7, z −3,4).
- regra nova OBJETO (regra 17): ponto do plano do cartão (±0,2 m × escala; 0,05–0,60 m acima do pé) dentro de malha fechada do lugar = ERRO (paridade de cruzamentos para cima e para baixo).
  Testes: objeto (saco de volta em 2,6; −3,4) falha; objeto_lim (caixa com a face 0,01 m dentro da coluna da borda) falha; objeto_lim_ok (0,01 m fora) passa.
- CORTE: tirado o portão "câmera < 1 m e < 20°". Agora: mesma pessoa com < 15% de tamanho e < 10% de posição = JUMP CUT, a menos que o ângulo visto do centro do foco mude ≥ 20°.
  Testes: jump (câmera do 23 de antes) falha; jump_lim (19,9°) falha; jump_lim_ok (20,1°) passa.
- 23 com câmera alta (~29° do 22, visto do trio); 11 com câmera a ~30° do 10.
- gestos no corte: Maria começa o 22 com a mão no peito (como termina o 21), estende no "você" e recolhe antes do corte; Jesus começa o 19 com a mão estendida (como termina o 18) e recolhe.
- não bloqueantes: janela escura na frente da casa atrás de pg1 (plano 33); pés no topo do tapete vermelho (YT = 0,244) nos planos 15–27; tendas do acampamento com forma (8 listras, mais baixas e largas) e cores próprias; losango do tapete escuro em tom médio.
- audit da 1ª versão (dd17848d…, scratch/audit_r3a.txt) acusou: OBJETO com seixos da estrada nos pés de José (planos 05 e 12) e o banco nos mestres sentados (16);
  plano 11 com Maria a 24%; o 23 novo (câmera alta) com Maria cortada na borda e 24–26% de altura; PULO da mão de Maria (64 px) ao recolher no 22.
  Correções: seixos fora da faixa onde se pisa (z −0,45 a 0,95); banco mais raso (frente em −2,26 em vez de −2,14); 11 mais perto no mesmo ângulo;
  22 e 23 viraram UM plano com movimento contínuo de câmera (o enquadramento do 22 até o do 23), Maria recolhe a mão em 0,7 s; o teste jump reproduz o corte de antes em 45,70 s.
- md5 FINAL do cena.js: 8d38671c04b7c99f58a41826460ffdcd
  - audit passo 1/30: OK, zero erros (scratch/audit_r3b.txt). Alturas: 11 = 29–32%; 16 = Jesus 25–26% (sem margem, já era assim); 22 (junto) = 26–29%.
  - testes.sh: 33 casos como esperado (scratch/testes_r3.txt). A janela dos testes corte/corte_ok mudou para o corte 21→22 (42,4–42,8 s), porque o 22→23 deixou de existir.
  - render: 2185 quadros em 94 s; vídeo video/v190/186_jesus-doze-anos-templo_cartoon.mp4 (22/12 10:37, md5 1f7c2e83e72905628666e5056f55622c).
  - decode ffmpeg -xerror: exit 0, 2215 quadros. med.mjs: OK, variação máx. 27,1 em 0,5 s (corte 14→15), brilho máx. 143,1.
  - pl.mjs (blocos lisos, 40% de baixo) nos planos do pórtico: 0–8%.
  - chao2: pg1 no plano 33 com a janela escura atrás (rosto 127 x fundo 65); trio no plano junto 22: 63–119 de diferença; nenhuma sombra de contato zerada.
- O que pode ser questionado: plano 16 com Jesus a 25–26% (no mínimo); o plano 22 agora dura 7,6 s com uma câmera só andando 0,9 m (não é jump cut, mas é longo);
  o teste jump reproduz o corte de antes marcando um corte artificial em 45,70 s dentro do plano junto; folhas e quadros ainda não foram olhados a olho.

## Rodada 2 (correção do bloqueante "chão liso nos closes do pórtico") — PRONTA PARA REVISÃO
md5 do cena.js final: 5457111c436b0cbf77aad9b048924c8f (o de partida, ad6794c2…, está em scratch/cena_ad6794c2.js)
Vídeo: video/v190/186_jesus-doze-anos-templo_cartoon.mp4 (22/12 09:43, md5 f9f27fd9e5098a888a35a42bbbd2aeb7, 73,83 s, 2215 quadros)

Conferido do construtor anterior (cena_bkp.js → ad6794c2): juntas largas e tapetes com padrão menor (ok); segundo muro com arco no pátio (ok); caminhada V=.55/câmera VC=.42 (ok).
Defeitos achados e corrigidos (medidos com tools/chao2.mjs: objeto atingido por raio, sombra de contato com/sem, rosto x fundo renderizado sem cartões):
- bases com rolos e 3 vasos em cima do estrado com y=0 (afundados 22 cm) e NA FRENTE dos pés do trio (22, 23, 25, 27): cobriam a sombra de contato de Maria, José e Jesus (0 px escurecidos). Tirados.
- plano 15: Maria e José com y=0 dentro do estrado: pés afundados e sombra escondida. Agora y=YP.
- Nazaré (29–33): sombra de contato embaixo da laje do pátio (0 px). Agora pisoN (topo da laje).
- tampa do estrado com a textura esticada (UV do cilindro = diâmetro): faixa lisa embaixo no plano 15. Agora lajes ~0,33 m e fiada de blocos na borda.
- rosto x fundo (Jesus sentado sobre o piso cor de pele, distRGB 11–30; templo com placa de bronze + brilho dourado atrás da cabeça; Nazaré 31/33 com o morro, 17–22):
  tapete vinho atrás do banco (estrado e piso), cortina vinho na parede do fundo do pórtico, véu azul-púrpura no portal do santuário (sem placa e sem brilho),
  câmeras de 31 e 33 na linha da porta escura da casa, plano 15 com a câmera 1,6 m acima do alvo. Azul na cortina/tapete deu "topo do quadro cinza" (mistura com a parede) → vinho.
  Luz do pórtico: exp .7 → 1.02 (sem isso o corte 14→15 passava de 30).
- CRESCE: o limite tinha sido subido a 0,0042 (afrouxado). Voltou a 0,004; teste no limite exato (salto 0,0041 falha, 0,0039 passa).
- CHAO: casos no limite exato (28/180 blocos lisos falha, 27/180 = 15,0% passa; canto com desvio 0,99 falha, 1,01 passa).

## Números (md5 5457111c…)
- audit passo 1/30: OK, nenhum erro (scratch/audit_r2b.txt). Alturas: 17/18/20 = 43–45%, 21 = 42–46%, 24 = 44–49%, 31 = 44–56%.
- testes.sh: 27 casos, todos como esperado (scratch/testes_r2.txt).
- render: 2185 quadros em 189 s; decode completo ffmpeg -xerror: exit 0, 2215 quadros de vídeo.
- med.mjs (lê todos os 2215 quadros; não tem mais os tempos fixos até 51 s, então não precisou de cópia): OK, variação máx. 27,3 em 0,5 s (corte 14→15 em 28,4 s), brilho máx. 144,1.
- pl.mjs do revisor (blocos 6x6 lisos no 40% de baixo) nos closes do pórtico: antes 35–48% (planos 15–20, 24) → agora 0–8%.
- cant.mjs do revisor: nenhum canto de baixo nem faixa de baixo lisa; só cantos de cima = céu (estrada, acampamento, Nazaré).
- sombra de contato (chao2): todos os cartões dos planos 15–27 escurecem o chão (média 25–45 níveis); rosto x fundo: Jesus 30–114 de diferença de luminância.
- folha: scratch/folha_portico_r2.jpg gerada; NÃO foi olhada a olho (esta sessão não vê imagens): conferido por sondas de raio, mapas e números.

## O que um revisor pode questionar
- m2 nos planos 16/19: rosto 122 contra o tapete vinho 109–113 (dif 10–13); o capuz claro e a barba escura contornam o rosto.
- pg1 no plano 33 contra a parede creme da casa (dif −6), contornado pela barba/cabelo escuros.
- corte 14→15 com 27,3 de variação (limite 30).
- o acampamento reaproveita a função de tenda e a fogueira do 182 (lugar diferente: terreno, oliveiras, 4 tendas, crepúsculo).
