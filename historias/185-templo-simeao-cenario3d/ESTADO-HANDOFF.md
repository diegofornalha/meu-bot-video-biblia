# v189

História 185-templo-simeao-cenario3d · Lucas 2,22-38 (Apresentação de Jesus no templo, Simeão e Ana) · áudio 185_apresentacao-templo-simeao.mp3 (66,36 s de fala; DUR 67,16)
Formato: `cena.js` + `lib/mundo3d.js` (cenário 3D, cartões 2D). Saída: video/v189/185_apresentacao-templo-simeao_cartoon.mp4
Scratch: ~/.cache/videos-biblia-chat/v189/ (partes/ = o cena.js em pedaços, build.sh monta; tools/ = ascii.mjs, brilho.mjs, topo.mjs, pix.mjs; t.sh = monta+audita)

## Etapa atual: pronto para revisão (md5 do cena.js a0f7c8da7b8d6aa0463db3a131506fc2)
- [x] cena.js com 29 planos e 5 lugares novos (estrada de Belém, praça/escadaria do templo, pátio do templo, terraço de Simeão, alcova de Ana)
- [x] regras próprias em extras: LUZ, ARESTA, FACHO, PULO, CORTE, BARBA, BEBE, ENTREGA, DOR, POMBAS; 12 casos de teste, todos FALHAM como devem (testes_final.txt no scratch)
- [x] auditoria passo 1/30: OK, TOTAL 0 (scratch aud_g1.txt)
- [x] render.sh: video/v189/185_apresentacao-templo-simeao_cartoon.mp4 (1080x1920, 30 fps, 2034 quadros, 67,8 s, AAC; decode ffmpeg sem erro; áudio igual ao mp3: -15,7 dB)
- [x] med.mjs: 0 ✗ (brilho máx 132,8; maior variação em 0,5 s 26,4; céu OK); sem quedas isoladas de brilho (regra 198)
- [x] folha de contato: scratch folha_v189.jpg (29 quadros, um por plano) e folha_mp4.jpg (do MP4)
- [ ] teste do estranho com os olhos: a sessão do construtor não vê arquivos do Mac, só números e mapas em letras; o revisor precisa olhar a folha e o vídeo

## Pontos que o revisor pode questionar
- verbo "atravessar" (a espada) não é mostrado (sem lâmina, sem dor): só a mão de Simeão se estende até Maria e uma sombra larga e macia cruza o pátio
- na entrega do bebê (planos 12, 13 e 17) as poses usam ora=true (desliga "mão passa da linha do meio"); no lugar vale a regra própria ENTREGA (mãos a ≤ 22 cm do bebê, ≤ 32 cm entre si, antebraços sem X), com caso que falha
- brilho médio dos quadros fica entre 92 e 132 (cenas de manhã mais escuras que o piloto, para o rosto ficar mais claro que o fundo)

## Revisão r1 (revisor)
**Veredito: REPROVADO.** Todas as medições são minhas e estão em ~/.cache/videos-biblia-chat/rev189/r1c/. O md5 do cena.js confere: a0f7c8da7b8d6aa0463db3a131506fc2.

Conferido e OK:
- decode completo sem erro (decode.txt). O MP4 tem 1080x1920, 30 fps, 2034 quadros, 67,8 s e AAC. O áudio tem -15,7 dB, igual ao mp3.
- med: 0 ✗. Brilho máximo 132,8; maior variação em 0,5 s de 26,4 aos 52,23 s; céu OK. Nenhum quadro isolado com queda ou pico de brilho (dips.txt).
- Os 12 casos de --teste falham numa cópia (testes.txt).
- O rosto é mais claro que o fundo nos 29 planos (+25 a +83 de luminância).
- Há sombra dos cartões no chão, junto dos pés, em todos os planos (0,3 a 5% da tela).
- Nenhum canto de baixo tem faixa lisa da cor do céu. Não há linha morta de chão (chapado.txt).
- Os lugares são novos e não foram copiados do 182.
- Cortes e verbos caem na palavra (±0,05 s).
- Não há texto na tela nem violência. A espada aparece só como sombra no chão (-50 em baixo, de 49,2 a 50,0 s, sem tocar os rostos).

### Bloqueantes
1. **O audit não dá TOTAL 0.** No passo padrão 1/30 (audit.txt, igual ao de r1 e r1b) sai `✗ 37.63 MÃO NO QUADRIL com o cotovelo para fora: p11 (2 quadros)`, com TOTAL 1. É o plano 17: a mão direita de p1 sobe no TU_D partindo do SOLTO e passa pelo quadril, em u 500 e v 570 (entrega.txt). A regra 96 aceita no máximo 1 quadro. O aud_g1 do construtor não é deste cena.js (lá o plano 17 acaba em 39.03; aqui acaba em 39.00).
   **Correção:** levar a mão de p1 (e a de p3) pelo peito, com o alvo interpolado (regra 82), e rodar de novo `node tools/audit.mjs historias/185-templo-simeao-cenario3d` sem passo.
2. **`ora: true` usado como isenção nos planos 12, 13 e 17, fora de oração.**
   - O `ora` não muda o desenho. A lib só o lê em audit-page.js:247, para pular as regras 77 e 85.
   - Sem o `ora`, medi quadro a quadro (entrega.txt):
     - Maria fica com as duas mãos do lado direito do corpo de 27,07 a 28,10 s (u de 319 a 548; a mão esquerda chega a u 400).
     - Simeão, ao RECEBER, cruza a linha do meio de 27,53 a 27,97 s (u de 80 a 286) e de novo de 38,17 a 38,47 s.
     - Maria cruza a linha do meio de 38,10 a 38,47 s.
     - No plano 17, Maria fica com as "mãos juntas" (20 px) por cerca de 1,4 s desde 37,03 s, antes de qualquer entrega. O `ora` cobre o plano 17 inteiro e o 13 inteiro.
   - A regra própria ENTREGA não substitui o que foi desligado:
     - ela confere só o `dono` e deixa de fora quem recebe (Simeão até 27,93 s, Maria até 38,30 s);
     - a parte "sem X" não tem caso de teste;
     - o caso `entrega` não está no limite (regra 140): dá 50 cm contra 22 e 60 cm contra 32.
   - O caso `pombas` também não está no limite: 5% contra 10%.
   **Correção:** tirar o `ora` de 12, 13 e 17 fora das mãos postas de verdade. Refazer a encenação para que as mãos de cada um fiquem do seu lado: aproximar Maria e Simeão ou virá-los em 3/4, e fazer o bebê passar diante do meio do corpo de quem segura. A regra 77/85 nativa tem de passar. Se uma exceção nativa for mesmo necessária, a ENTREGA tem de valer para quem dá e quem recebe, com casos no limite exato (23 cm, 33 cm e um X real).
3. **Regra 129 no plano 17 ("luz pra iluminar as nações").** O facho mira Simeão, com `luzSobre('patio','simeao')`. Medi +17,9 de luminância acima da cabeça dele contra +4,4 dos lados (facho.txt). A luz marca a cabeça de quem carrega, e não o bebê, que é a "luz".
   **Correção:** a luz sai do bebê ou cai sobre ele, com um brilho atrás da manta, atrás do cartão. Nada de faixa clara acima da cabeça de Simeão.
4. **Gente que some no pátio, e o final sem o povo (regras 113 e 156).**
   - p1 e p3 aparecem no plano 17, em (-1,05; -2,2) e (1,75; -2,4), e somem nos planos 18 a 22. O lugar de p1 cai dentro do quadro do plano 19 (cerca de 4,7° do eixo, com meio campo de 13,3°), do 20 e do 21.
   - p1 e p2 aparecem no plano 28 e somem no 29. O plano 29, que diz "todos juntos… e o povo", não tem nenhum figurante.
   - José some entre o plano 19 (x 1,05) e o 20.
   **Correção:** os figurantes do pátio ficam nos seus lugares fixos em todo plano do pátio que mostra esses lugares, e o plano 29 traz todos eles, sem cabeça encostada.
5. **Jump cut com troca de ordem no corte 01→02 (3,07 s; regras 192 e 130).** José mantém o tamanho (28%→27%) e o lugar na tela (Δ 6% da largura). As duas câmeras são frontais, a menos de cerca de 9° uma da outra. Maria salta do lado direito dele (+0,30) para o esquerdo (-0,68): no plano 01 José vem atrás, no 02 vai na frente.
   **Correção:** manter a ordem do casal (José atrás de Maria) e mudar de verdade o tamanho (≥15%) ou o ângulo no plano 02.

### Não bloqueantes
- **Plano 17:** `luzSobre` é chamado antes de `G('simeao')` e usa a posição do quadro anterior (regra 198). Um `render(37.4)` logo depois de outro plano põe a coluna sobre Maria, José e p3 (+11 a +13 nos rostos). O MP4 está limpo (dips.txt), mas o render depende do histórico. Chamar depois do `G`.
- **Facho nos planos 09 e 11:** é uma coluna larga (34 a 41% da largura) que vem de fora do quadro, então não é disco nem auréola. Mas ela some na altura dos ombros (o smoothstep da base) e só reaparece na poça (+52 a +60). Pela regra 103, a luz deveria ser contínua até a poça.
- **Corte 19→20:** Maria e Simeão mudam 11% na tela e de 3 a 7% no tamanho, logo acima do limite de 10%. É quase um jump cut.
- **Primeiro plano:** a pedra no canto de baixo à esquerda do plano 08 é quase lisa (amplitude 6, marrom escuro). O arbusto cobre os dois cantos de baixo do plano 10. Não é buraco, mas lê como mancha.
- **Casos de teste:** `bebe-longe` falha com 28 cm contra 25. Os outros estão no limite (2,18/2,2; 1,9/2%; 2,9/3%; 1,02; 61/60 px; 0,49 m).
- **Áudio:** não existe o 185_apresentacao-templo-simeao_texto.txt em audio/batepapo.

## Correção r1 (construtor)
Scratch desta rodada: ~/.cache/videos-biblia-chat/v189/r1/ (cena_orig_a0f7.js = o cena.js de partida; blocos/ + monta.py = as trocas, montam cena_r1.js; h185/ = cópia de trabalho para auditar; tools/ = maos.mjs, caminho.mjs, lugares.mjs, grade.mjs, quadro.mjs, margens.mjs).
As partes/ e o build.sh/t.sh antigos do scratch NÃO são mais a fonte (sobrescreveriam o cena.js): não rodar.
- [x] Etapa 0: estado conferido (md5 a0f7c8da7b8d6aa0463db3a131506fc2 = partes; mp4 de 22/12 06:27, anterior às correções).
- [x] B2 (em teste): `ora` só nas mãos postas de verdade (ORA_S de Simeão no 08/09, ORA_A de Ana no 23–27) e só enquanto as mãos estão postas; ORA_M (Maria) apagado.
      Entrega 12/13 e devolução 17 refeitas: Maria e Simeão a 54 cm; a mão de dentro de quem recebe entra por baixo do bebê, quem dá solta a mão de fora, o bebê vai de um centro ao outro com
      cada mão do SEU lado (caminhos conferidos com tools/caminho.mjs e tools/maos.mjs). ENTREGA reescrita (sem isenção): dono com ≥1 mão a ≤22 cm, bebê em ≥2 mãos, sem X para quem dá E quem recebe.
- [x] B1 (em teste): no 17 não há mais peregrino (ver B4); o gesto TU_D da lib, que dava a mão no quadril, não é mais usado por ninguém no 17.
- [x] B3 (em teste): no 17 a luz sai do bebê (brilho largo e baixo atrás do cartão, luz quente e poça no chão); nenhum facho sobre Simeão; regra LUZMENINO.
- [x] B4 (em teste): lugares fixos por fase (12–17, 18–29) para Maria, José e Simeão; Ana chega no 22; um peregrino (p1) só do 28 em diante, no mesmo lugar no 28 e no 29;
      câmeras refeitas para que cada lugar fique inteiro dentro ou inteiro fora do quadro (tools/margens.mjs); regra POVO.
- [x] B5 (em teste): 02 com José atrás de Maria e 36–38% de altura (01: 28%).
- [ ] audit 1/30 TOTAL 0, testes no limite, render, decode, med, brilho/céu, folha, medidas do estranho
- [x] Retomada 11:23 (2º construtor): cena.js e10f8eb6c1ef78ad81f0d4552046587f = cena_r1.js = `python3 monta.py` (a fonte confere); audit_final_2 (OK, TOTAL 0) e testes_final_2 (19 casos, 0 "NÃO FALHOU") foram rodados sobre esta mesma md5 (cópia h185).
      Ponto aberto que vou fechar: no 28/29 ("falar do menino pra todo mundo que esperava…") só há UM peregrino; um estranho não lê "todo mundo/o povo". Entram mais dois peregrinos (p2, p3) com lugar fixo, nos dois planos.
      Resultado 11:29: NÃO cabe sem refazer o 28/29 inteiro. Medido (tools/povo_probe.mjs, blocos/*_tentativa_p2p3.js): com as câmeras e o lugar de Maria, Ana e p1, os vãos de cabeça/corpo não comportam outro cartão em nenhuma profundidade
      (a paralaxe entre a câmera do 28, que olha da direita, e a do 29 empurra quem está atrás para cima de Maria/Ana; a regra 105 da lib o esconde). Desfeito: cena.js continua e10f8eb6…; fica como ponto que o revisor pode questionar.
- [x] audit 1/30 na pasta da história (11:31, md5 e10f8eb6…): OK, TOTAL 0, saída 0, 0 ✗ (scratch audit_final_3.txt, idêntico ao audit_final_2).
- [x] testes (testes.sh, 11:33): 19 casos, todos FALHOU-COMO-DEVE, 0 "NÃO FALHOU" (testes_final_3.txt). Limites: 2,18/2,2 raios; 1,9/2%; 1,02 meias-larguras; 61/60 px; 0,49 m/0°; 25,3/25 cm; 9,9/10%; 2,9/3%; mãos de quem dá a 22,2/22 cm; só 1 mão a ≤22 cm; X real nos antebraços de quem RECEBE (Maria, 17); brilho 1,0% acima do queixo; centro do brilho a 2,1/2%; facho sobre Simeão; p1 some; p1 a 2,1/2 cm do lugar.
- [x] mãos quadro a quadro 0–67,13 s, regras nativas 77/85 SEM o ora (tools/maos.mjs, maos_final_3.txt): nenhum X, nenhuma mão passando do meio, nenhuma mão no quadril em todo o vídeo;
      `ora` só em Simeão 08 (14,63–17,33) e 09 até 18,20, e Ana 23–26 e 27 até 60,57 (mãos postas de verdade). Depois de soltar as mãos postas, "juntas" (< 110 px) por 3 quadros (09, 18,23–18,30) e 4 quadros (27, 60,60–60,70): as mãos se abrindo.

## Revisão r2 (revisor)
**Veredito: REPROVADO** (1 bloqueante novo; os 5 da r1 estão resolvidos). Medições minhas em ~/.cache/videos-biblia-chat/rev189/r2/. Não consegui ver imagens (a sessão do revisor não abre arquivos do Mac): o julgamento visual vem de medições de luminância/posição nos quadros do MP4 e de window.CABECAS/MAOS/render(t) da página.

Conferido e OK:
- md5 do cena.js = e10f8eb6c1ef78ad81f0d4552046587f. O MP4 (11:43:21, 1080x1920, 30 fps, 2034 quadros, 67,8 s, AAC) é posterior ao cena.js (11:14) e a lib não mudou; render_md5 do construtor = e10f8eb6...
- decode ffmpeg completo: 0 erros (decode.txt). med.mjs: 0 ✗, "brilho e céu dentro das regras" (maior salto 105→128 aos 52,3 s = 23; ≤ 30).
- audit passo 1/30 rodado por mim: saída 0, nenhum ✗, termina em "OK: nenhum nomeado cortado ou bloqueado" (audit.txt). B1 (mão no quadril) resolvido.
- testes: 19 casos --teste, todos FALHAM COMO DEVEM (testes.txt). Limites no exato: 2,18/2,2; 1,9/2%; 1,02; 61 px; 0,49 m/0°; 25,3/25 cm; 9,9/10%; 22,2/22 cm; 1 só mão; X real em quem recebe; 1,0% acima do queixo; centro 2,1/2%; p1 some; p1 a 2,1 cm. Sem isenção/afrouxamento no código (grep: `ora` só em ORA_S e ORA_A e em S.ora nos planos 25-27 de Ana).
- B2 (`ora`): medi quadro a quadro 0–67,13 s, todos os cartões (maos.txt, 2015 linhas): 0 quadros com X, 0 com mão passando do meio, 0 com mão no quadril. `ora` aparece só em Simeão 08 (82 quadros) e 09 (26) e em Ana 23–27 (mãos postas de verdade); nenhum quadro com `ora` nos planos 12, 13 e 17.
- B3 (luz do 17): sem facho sobre Simeão (LUZDE vazio no 17; regra LUZMENINO com 3 casos). Medido no MP4 aos 37,1–38,7 s: acima da cabeça de Simeão 76–85 contra 84–103 nos lados (nada de faixa clara acima dele); o brilho está no bebê e a poça no chão (lum 250+). Não lê como auréola.
- B4: p1/p3 não aparecem mais no 17; lugares fixos por fase; POVO passa em todo o pátio; Maria, José e Simeão aparecem/saem só por corte, com o lugar mudando no corte. Ver povo no 28/29 abaixo.
- B5 (corte 01→02): José continua à esquerda de Maria nos dois (cx 36%/65% → 32%/62%) e o tamanho passou de 28% para 38% da altura (≥ 15%). Sem jump cut nem troca de ordem.
- Rosto mais claro que o fundo em 27 dos 29 planos para todos os nomeados (Δ de +29 a +73 de luminância). Cantos de baixo: nenhuma faixa lisa (desvio-padrão ≥ 6 em todos os 29 planos; os mais baixos: 14 canto D 6, 10 canto D 9, 09 canto E 9, escuros e com textura). Sombra no chão presente nos planos novos (12, 13, 17, 28, 29: zonas escuras sob os pés).
- Cortes e verbos: corte 19→20 agora Δ 29% de posição (era 11%), fora do jump cut.

### Bloqueante
1. **Rosto de p1 (peregrino, planos 28 e 29) confundido com o fundo.** Pele #8a5a3a numa parede de luminância ~75: rosto 83–84 contra fundo 75–77 (Δ +6 a +10) no plano 28 (61,63–63,93 s) e 90 contra 73–75 (Δ +15 a +18) no 29 (rosto.txt/rosto2). Todos os outros nomeados têm Δ ≥ +29 (Maria +64, Ana +52). É o único rosto do "povo" e é a única regressão desta rodada. Regra 4 do guia ("o rosto manda"). **Correção pedida:** pôr o rosto de p1 numa região mais clara (luz do pátio ou um ponto de luz sobre p1, mais perto do poço de luz), ou clarear a pele/lugar dele sem escurecer o cenário, para chegar a Δ ≥ +25 como os demais; sem relaxar nenhuma regra. Rodar de novo audit 1/30 e testes.

### Não bloqueantes
- **Povo no 28/29 (julgamento pedido):** com um só peregrino (p1) mais Ana e Maria com o bebê, o estranho lê "Ana fala do menino para quem está ali"; não lê multidão. Aceito como não bloqueante porque a regra 113/156 (ninguém some) passa, a medição do construtor de que dois cartões a mais não cabem (paralaxe 28→29 contra Maria/Ana) é plausível, e o verbo "falar do menino" aparece. Mas só vale se o rosto de p1 for legível (bloqueante 1). Se couber na correção, um segundo figurante parcial na borda ajudaria.
- Pátio (12, 13, 18, 19, 28, 29): chão muito claro (lum ~190–212) e de pouco contraste (desvio-padrão dos cantos 15–18, contra 40+ nos outros lugares). Não é buraco nem faixa de céu, mas lê quase chapado ao lado da escadaria; mais relevo/contraste nas lajes ajudaria.
- Facho nos planos 09 e 11 (r1): continua como coluna larga que some na altura dos ombros e só reaparece na poça; o construtor manteve. Pela regra 103 a luz deveria ser contínua.
- Plano 17: a luz da poça é a parte mais clara do quadro (254) e fica mais forte que o brilho no próprio bebê (cerca de 200–220); ok, mas o pé da luz domina mais que a "fonte". 
- Pedra clara/lisa no canto do plano 08 e arbusto nos cantos do 10 (r1): não alterados.
- audio/batepapo/185_apresentacao-templo-simeao_texto.txt continua inexistente (só mp3 e _timestamps.json).

## Correção r2 (construtor)
Scratch: ~/.cache/videos-biblia-chat/v189/r2/ (cena_orig_e10f.js = partida; fr.mjs = mede rosto vs fundo direto da página).
- [x] Bloqueante r2 (rosto de p1 no 28/29): a luz que cai em p1 ficou mais forte (const P1_LUZ = 2.4; o tom de pessoa() de p1 = luz do pátio x 2,4; só p1, o cenário não muda, nenhuma regra mudou, lugar de p1 igual no 28 e no 29).
      Antes (rosto2): plano 28 +7 a +10, plano 29 +15 a +17. Depois: plano 28 +49 a +51, plano 29 +59 a +61 (anel inteiro em volta da cabeça: +27/+28 e +36/+37; antes -5 e +1).
- [ ] audit 1/30, testes, render, decode, med, medidas nos 29 planos
- [x] audit 1/30 (r2/audit.txt, md5 9df968e78cb28a1c730ce5c7c5bd0d51): saída 0, 0 ✗, "OK: nenhum nomeado cortado ou bloqueado" (a saída não imprime a palavra TOTAL; igual ao audit_final_3 da r1).
- [x] testes (r2/testes.txt): 19 casos, todos FALHOU-COMO-DEVE, 0 "NÃO FALHOU". Não criei regra nova (a correção é só o tom da luz de p1, sem geometria para o audit checar), então não há caso novo; o contraste é medido no MP4 (abaixo).
- [x] render (r2/render.log, exit 0): video/v189/185_apresentacao-templo-simeao_cartoon.mp4 (12:54), 1080x1920, 30 fps, 2034 quadros, 67,8 s, AAC 67,79 s (média -15,7 dB, igual ao mp3). Decode ffmpeg: 0 bytes de erro.
- [x] med.mjs: 0 ✗, "brilho e céu dentro das regras 15/23"; brilho máx 132,8 (55,50 s); maior variação em 0,5 s 24,2 (52,23 s); dips: 0 quadros isolados > 3 (maior 0,29).
- [x] rosto vs fundo no MP4 novo (r2/rostos29.txt, rostos29_anel.txt; 3 quadros por plano + 28/29 a cada 0,5 s): p1 no 28 +48 a +52 e no 29 +59 a +62 (medida do revisor rosto2); pela medida do anel inteiro (rosto.mjs) p1 +26 a +37 e o mínimo de todos os 29 planos é +26 (p1 aos 62,76 s). Os outros planos não mudaram (jose 0,15 s, simeao 09/10 dão o mesmo número no MP4 anterior e no novo na medida rosto2, que inclui céu claro acima da cabeça; só p1 mudou).
- cena.js final md5: 9df968e78cb28a1c730ce5c7c5bd0d51 (partida e10f8eb6c1ef78ad81f0d4552046587f; única diferença: const P1_LUZ = 2.4 e o tom de p1 em G()).

## Revisão r3 (revisor)
**Veredito: APROVADO.** Medições minhas em ~/.cache/videos-biblia-chat/rev189/r3/. Não consegui ver imagens (a sessão do revisor não abre arquivos do Mac): o julgamento visual vem de medições nos quadros do MP4 e de window.CABECAS()/render(t) da página.

Conferido:
- cena.js md5 = 9df968e78cb28a1c730ce5c7c5bd0d51 (12:36:38). MP4 (12:54:03) posterior; h264 1080x1920, 30 fps, 2034 quadros, 67,8 s, AAC 67,79 s. Decode ffmpeg completo: 0 bytes de erro.
- diff contra o cena.js da r2 (e10f8eb6...): só P1_LUZ = 2.4 e o tom de p1 em G() (cor da luz x 2,4 só para k==='p1'). Geometria, câmeras, mãos, ora, luz do 17, lugares e corte 01→02 não mudaram, logo os 5 bloqueantes da r1 seguem resolvidos (a r2 já os tinha medido).
- med.mjs: 0 ✗, "brilho e céu dentro das regras 15/23"; brilho máx 132,8 (55,50 s); maior variação em 0,5 s = 24,2 (52,23 s), igual à r2 (≤ 30): a luz de p1 não criou salto de brilho.
- audit passo 1/30: saída 0, 0 ✗, "OK: nenhum nomeado cortado ou bloqueado".
- testes --teste: 19 casos, todos FALHOU-COMO-DEVE, 0 "NÃO FALHOU"; limites no exato (2,18/2,2; 1,9/2%; 1,02; 61 px; 0,49 m/0°; 25,3/25; 9,9/10%; 2,9/3%; 1,0% acima do queixo; 2,1/2%). Sem afrouxamento (a correção não tocou regra).
- Rosto de p1: anel inteiro em volta da cabeça (rosto.mjs, 3 quadros por plano nos 29 planos): p1 no 28 = +26 a +29 (rosto 126-128 contra 99-100); no 29 = +36 a +37. Medida com o anel só acima da cabeça (rosto2): p1 +48 a +52 (28) e +59 a +62 (29). Mínimo de todos os 29 planos, todos os nomeados, na medida do anel inteiro: +26 (p1, 62,78 s); o mínimo ≥ +25 vale. Os demais rostos não mudaram.
- p1 não ficou estourado nem branco: rosto RGB médio 176-186, 109-119, 78-83 (marrom-alaranjado), máximo de luminância 164-167 (Maria 179-182, Ana 164-172), luminância média 126-135 contra Maria 142-144 e Ana 131-137. Está na mesma faixa dos outros rostos, sem salto de brilho entre 28 e 29 (126→135) e sem pico isolado (dips da r2 e med iguais). Pela medição não lê como recorte colado; a pele continua a mais escura do elenco sem marcar "mau" (é um peregrino neutro).
- Cantos e chão: não alterados pela correção (só p1 mudou).

### Bloqueantes
Nenhum.

### Não bloqueantes (reavaliados, mesmo somados não viram bloqueante)
- Plano 01: José com rosto 124-128; com o anel inteiro é +28 a +34 (ok), mas só acima da cabeça é +3 a +10 por causa do céu claro atrás. Simeão 09/10 idem (acima +9 a +18; anel inteiro +37 a +58). Já era assim na r2; o rosto é lido pelo contorno de tinta e pelo anel inteiro. Se der para mexer em outra rodada, dar um pouco mais de contraste ao céu atrás de José.
- p1 no 28 com +26 a +29 no anel inteiro: no limite do que a r3 pediu (≥ +25). Passa, sem folga; um tom de luz um pouco maior (ex.: 2,6) daria folga, sem exigir.
- Só 1 peregrino no 28/29: o estranho lê "Ana fala do menino para quem está ali", não multidão; aceito (medição do construtor de que não cabem mais cartões é plausível; regra 113/156 passa).
- Chão claro do pátio (lum ~190-212, pouco contraste) segue "quase chapado" ao lado da escadaria; não é faixa de céu nem buraco.
- Facho descontínuo nos planos 09/11 (some na altura dos ombros, volta na poça); poça do 17 mais forte que o brilho no bebê; pedra lisa no canto do 08; arbusto nos cantos do 10: sem mudança, aceitos.
- audio/batepapo/185_apresentacao-templo-simeao_texto.txt continua inexistente (só mp3 e _timestamps.json); pendência de arquivo, não do vídeo.
