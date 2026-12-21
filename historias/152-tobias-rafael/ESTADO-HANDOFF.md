# v153 · Tobias e Rafael: estado (2026-12-21, construtor, depois da revisão r1)

- Áudio: `audio/batepapo/149_jovem-tobias-anjo-rafael.mp3` (86,34 s). DUR = 87.14.
- main.js final: md5 `ec4bb86c336ebbadd3a4fa732cfd68ed` (montar.py). Sem commit.
- Vídeo: `video/v153/149_jovem-tobias-anjo-rafael_cartoon.mp4` (renderizado sobre esse md5 com a trava).
- Revisão r1 (REPROVADO, 4 bloqueantes): `revisoes/r1/REVISAO-r1.md`.

## Cadeia sobre o main.js final (ec4bb86c…)
- `audit_i30` 1/30: **0 erros** (`logs153/aud12.txt`); objeto-chave 17b 19 %, 24 (trouxinha no braseiro) 14 %.
- `testes.sh`: 110 casos, **0 "NÃO FALHOU"**, naoCinto6 = 0 (`logs153/testes6.txt`).
- render com a trava rc=0 (`logs153/render6.txt`): vídeo 87,166667 s / áudio 87,139002 s, 1080×1920 30 fps; decode ffmpeg rc=0.
- med: n 2615, brilho máx 164,7 (36,00 s) (`logs153/med5.txt`; pontos médios 36,48 e 39,40 no lugar de 37,25/40,17 porque 17b engoliu o 18).
- dips: `v153 2615 []` (`logs153/dips5.txt`).
- ceu (`logs153/ceu5.txt`): céu 2615/2615, faixas cinza 0, menor max−min azul 57,2; AVISOS: branco estourado 275 quadros (máx. 251 px em 36,70: espuma da margem do rio); franja neutra 154 quadros, máx. 3352 px em 31,20 [734,862,338] (degradê areia→névoa→céu no 14, 31,03–31,17), 32,00, 35,00 [714,892], 48,00 (nuvem, 1590 px). A borda dura cinza-clara da névoa sumiu (cor da névoa agora em sRGB = cor real do horizonte), mas o contador ainda pega o degradê.
- Folha de contato (a cada 3 s + cortes): `scratchpad/v153/folha7_g0..g3.png`.

## O que mudou na r1
- **39 "some" (bloqueante 1):** `luzRafael39` — a luz envolve Rafael, cresce e fica mais forte enquanto ele encolhe e sobe (`SOBE39`), alonga-se (raz ≥ 1,65, não disco) e só apaga no 40 (`FICA40`) no lugar vazio. Parede CASA_J com textura desfocada (o brilho aditivo fazia borda dura nas manchas). Regra **L39** (p_audit152): contraste de luminância com/sem a luz ao lado do corpo ≥ `LUZ39_MIN` 40, e "ENFRAQUECE" se cair > 3 de um quadro ao outro. Casos: luz39Fraca (falha), luz39Limite (+39,8 falha no limite), luz39Cai (falha).
- **17/17b "separar coração, fígado e fel" (bloqueante 2):** peixe sobre uma pedra chata (`PEDRA152`), Tobias em pé segura uma folha (`FOLHA152`) na direita; a esquerda tira coração/fígado/fel de cima do peixe (sem corte, sem sangue) para a folha (`SEPARA17B`, objeto ≥ 10 %); a folha fecha numa trouxinha (`TROUXA`) que ele leva no 19 e que está no braseiro no 24 e 28. O antigo plano 18 foi fundido no 17b (CORTES: …35.95, 37.00, 41.80…; sai 38.55).
- **16 "agarra e puxa" (bloqueante 3):** as duas mãos por IK nos pontos de pega do peixe (`PEGA16`) a partir de 34,21, corpo inclina 8° para trás (`LEAN16`) no "puxa", o peixe é posto a partir das mãos e solto na pedra. Regra **PM**: as duas mãos desenhadas a ≤ 3 % dos pontos de pega de 34,21 até `SOLTA16`; "PEIXE ANDA SOZINHO" se o peixe se mover > 0,5 cm/quadro sem as duas mãos. Casos: peixeUmaMao / peixeUmaMaoLimite (3,01 %), peixeSozinho / peixeSozinhoLimite (0,51 cm).
- **Névoa do rio (bloqueante 4):** `RIO_NEVOA` com `setRGB(…, SRGBColorSpace)` (o céu escreve cor linear sem converter; a névoa ficava cinza-clara). Peixe recolorido `#7a9fd0` (o cinza neutro ao lado da água contava como franja).
- Não bloqueantes: 40 `_maoPeito` desde 83,0 = fim da chegada (`PEITO40`); 32 com bandeirolas sem letras (`FESTAO`) e convidado `povo1` de verde com cabelo/barba escuros (não lê como Tobit), câmera `CAM32`; 31 com janela de noite e estrelas (`JANELA152`); trouxinha verde com duas pontas e nervura (não limão).

## Pontos que um revisor pode questionar
- ceu ainda conta franja neutra 154 quadros (degradê suave no 14 e no 17, nuvem em 48) e branco estourado 275 (espuma).
- 38: a coluna de luz continua fraca sobre o muro claro (não mexida nesta rodada).
- Parede CASA_J desfocada lê um pouco "borrada" de perto.
- A folha aparece na pedra no 16 e na mão no 17 (atravessa o corte).
- As partes saem de cima do peixe sob a mão (sem abrir o peixe, por regra de conteúdo).
- 17b é um plano longo (4,8 s) por ter absorvido o 18.
- 39: contraste medido 51 → 86 (acima de 40, mas a rampa de opacidade é curta); no 40 a luz que apaga fica perto da borda do quadro.
