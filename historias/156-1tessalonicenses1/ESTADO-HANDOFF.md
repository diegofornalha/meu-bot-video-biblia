# v159

1 Tessalonicenses 1,5c-10 (áudio 155). História 156-1tessalonicenses1.

## Feito
- Construtor terminou: main.js md5 6611e948ac3b5ce3c6e72abb9eac2007, mp4 em video/v159/ (21/12 03:28, 81,23 s, 2437 quadros).
- Recheque do construtor (21/12 13:21, mesmo md5): audit 1/30 exit 0, decode limpo, testes.sh 0 "NÃO FALHOU", dips [], ceu sem faixas cinza/estouro, saltos dentro dos planos 0.
- Revisor r1 (rev159/r1) foi interrompido no meio (conversa antiga parada pelo dono, 21/12 ~14:07) sem parecer.

## Agora (21/12, conversa própria do v159)
- Revisor r1 novo, em ~/.cache/videos-biblia-chat/rev159/r1b/.
- revisor r1b (14:25): md5 6611e9… conferido; decode limpo (exit 0, 2437 q, 81,23 s); audit 1/30 exit 0 (ídolo 10%); testes.sh e med/dips/ceu rodando; folhas em andamento.
- revisor r1b (parecer): REPROVADO, 4 bloqueantes (S21 largar/virar não se lê; luz do S26/S27 lê nascer do sol; turbante do moço com nó em disco; salto de braços do povo1 em 58,45). Parecer em ~/.cache/videos-biblia-chat/rev159/r1b/PARECER.md. testes 0 NÃO FALHOU, audit exit 0, dips [], ceu ok.

## Falta
- Parecer do revisor; se REPROVADO, correção pelo construtor e nova rodada.
- No APROVADO: pronto.sh checar, folha, pronto.sh commit.

## Bloqueantes abertos (r1b REPROVADO; parecer em ~/.cache/videos-biblia-chat/rev159/r1b/PARECER.md)
1. S21 56,80-61,05: largar/virar lê ao contrário (ídolos no centro como altar, palma aberta para eles, ninguém se vira para a luz). Ídolos de lado/no chão, costas a eles, virada visível, luz do lado oposto, palma para a luz, ídolo com folga acima de 10%.
2. S26/S27 66,66-70,8: luz de Jesus lê como sol nascendo (canto e horizonte estourando 245-248). Estender a checagem de pico na crista ao S26/S27 (caso falha + limite) e baixar a fonte para trás dos ombros.
3. Turbante do moço com nó em disco contornado (toon2.js ~l.1123) em S04,S11,S12,S13(close),S24,S29,S30. Tirar o nó.
4. S21 58,43->58,47: braços do ancião saltam ~28 px num quadro (troca de trecho em t=58,45). Braços contínuos.

## Correção r1 (construtor r1fix2, 21/12 tarde; scratch ~/.cache/videos-biblia-chat/v159/r1fix2/)
- O construtor anterior (r1fix) parou no meio (S21 refeito sem casos de teste e sem render). Backup do estado dele em r1fix2/bak0/.
- [feito] bloqueante 3: moço sem turbante (p_elenco156.js). toon2.js intacto (cópia local, não link).
- [feito] bloqueante 1: S21 — ídolos 0,655 m na mão esquerda, caem no chão à esquerda em "largam", ficam de pé (largados) em "os ídolos" e TOMBAM em 58,45; os dois olham os ídolos caídos, viram a cabeça para a direita em "viram" e ANDAM para a luz (velocidade constante), palma direita aberta (ACOLHE_D/peito) em "vivo". Câmera 5,3→6,1 m. sonda S21: 0 erros. I4 na auditoria (ídolos do lado oposto à luz, look ≥ 0,3, mãos ≥ 5% dos ídolos) com casos e limites.
- [feito] bloqueante 4: S21 num trecho só (idolos21); mãos quadro a quadro sem salto (maior passo isolado nenhum; máx 15 px/quadro na tela no meio do gesto da palma, vizinhos iguais).
- [feito] bloqueante 2: luz de Jesus do S26/S27 = luzOmbro156 (a luz da borda com o topo das peças em 2× a altura do ombro: o pico na altura dos ombros). H1 estendida ao S26/S27: faixa 114–139 contra pico 248–250. Casos jesusSol, cristaPico26/27, cristaLimite26/27.
- 1ª cadeia (md5 88b816c2…, 15:34–15:40): audit 0 erros, decode limpo, testes 158 casos 0 NÃO FALHOU, dips [], med máx 146,7 / var 23,1. Depois: o arranque da caminhada do S21 suavizado (velocidade 0,55 → ~1,2 → 0,55 m/s em seno; antes saltava de 0 a ~1 m/s num quadro).
- 2ª cadeia (FINAL) sobre md5 9248942628a4d236877cba06d0f9a181 (15:41–15:48): audit 1/30 exit 0, 0 ✗, ídolo 12%; render 2437 q, 81,233 s → video/v159/155_…_cartoon.mp4 (21/12 15:44, md5 do mp4 9c620d894034c6256d7b5113d3b3e5c0); decode exit 0 sem erro; testes.sh 158 casos, 0 NÃO FALHOU; dips []; med156 máx 146,7, maior var 0,5 s 23,1 (70,40); ceu 0 faixas cinza, 0 estouro.
- Folhas (r1fix2/folha_3s, folha_cortes, folha_s21, folha_s2627) geradas; conferidas por medição de pixel (o construtor não consegue ver imagens).
- Revisor r2: REPROVADO, 1 bloqueante (parecer em ~/.cache/videos-biblia-chat/rev159/r2/PARECER.md): a luz de Jesus no S26 redonda NA TELA (razão visível 1,37–1,53; a J2 media a peça antes do corte).
## Correção r2 (21/12 noite; backup do estado aprovado-na-r2 em r1fix2/bak_r2/)
- [feito] S26: câmera mais perto (4,7→4,55 m) com Jesus à ESQUERDA (o lado da luz); luzOmbro156 refeita (centro a 1,05 da borda, núcleo estreito + peça de cima e de baixo: faixa alta na borda, pico na altura do ombro, cada peça < 2,5:1 depois do corte, regra 41); a luz começa em "deus" (66,66).
- [feito] J2V nova (p_audit156): forma VISÍVEL medida no quadro renderizado (270×480, limiares 240/225/210/190/170, região conexa da borda, bordas interpoladas) ≥ 1,6 em todo quadro do S26/S27 com luz e no S21 com a luz plena. Casos j2vRedonda (o quadro da r2) e j2vLimite (1,5999).
- [feito] S21: a fase do passo segue o caminho andado (o pé não desliza).
- [rodando] cadeia final.
MD5 (main.js) = caa43dad2ae58b0f195c281771b11639 (render em andamento)
- revisor r2: REPROVADO, 1 bloqueante (luz de Jesus no S26 redonda na tela: J2 mede a peça antes do corte), parecer em rev159/r2/PARECER.md
- maestro (16:30): cadeia sobre caa43dad… terminou (render 16:15), mas testes.sh tem 3 "NÃO FALHOU": idoloNoS26, idoloNoS26Limite, cristaLimite27. Construtor retomado para corrigir sem afrouxar.
## Correção r2 — os 3 casos "NÃO FALHOU" (construtor r2fix, 21/12 ~16:45; scratch r1fix2/, backup do antes em r1fix2/bak_c3/, saídas da cadeia caa43 em r1fix2/cadeia3_caa43/)
- idoloNoS26/idoloNoS26Limite: o ídolo era posto em x −0,9 m do MUNDO; com a câmera nova do S26 (Jesus à esquerda) caía fora do quadro e o caso não testava nada. Agora posto 0,9 m à direita DA TELA de Jesus (vetor direito da câmera): falha com entra 25,597% e o limite com entra 0,050%. Regra I2 intacta.
- cristaLimite27 (e 26): a regra disparava (9,988–9,993 em todos os quadros), mas testes.sh exigia o texto literal "só 10.000", que só saía por sorte (medida de 8 bits). O padrão agora aceita a faixa [9,990; 10,000] que a bissecção do caso já declarava (read -r no laço). 26 → 9,997, 27 → 9,991. H1_D = 10 intacto.
- main.js remontado: md5 eb38f54d6cfeea66efc385bc17ec48df (só as 2 linhas do caso mudaram em relação a caa43…).
- [rodando] cadeia inteira (audit → render → decode → dips → med → ceu → testes) sobre eb38f54d…
- [feito] cadeia FINAL sobre md5 eb38f54d6cfeea66efc385bc17ec48df (16:33–16:40; saídas em r1fix2/cadeia4_eb38/): audit 1/30 exit 0, "OK", ídolo 12%; render 2437 q, 81,233 s → video/v159/155_…_cartoon.mp4 (21/12 16:36, md5 c4afce3e60a6a99ecb7f2c363cb7fb35); decode exit 0, 0 bytes de erro; testes.sh 160 casos, 0 NÃO FALHOU; dips []; med156 máx 141,4 (68,10), maior var 0,5 s 22,8 (70,40); ceu 0 faixas cinza, 0 estouro, franja 0.
- Luz do S26/S27 medida no mp4 final (r1fix2/forma_s2627_final.txt e forma_s2627_resumo.txt, cada quadro 66,40–70,90) e na página (r1fix2/s2627_pagina.txt): razão visível mínima no mp4: S26 2,00 em 66,966 (a luz entrando: região ≥210 de 2×4 células) e 3,11 com a luz já subindo (67,10); S27 2,30 com a luz plena e 2,21 no apagar (70,60); J2V na página: S26 3,12, S27 2,00 (70,60); 66,40–66,87 sem nada ≥170 na borda (a luz ainda não entrou; o pico 217–218 em x 19–48% é o quadro sem luz); o único "1,00" é 70,666 = 1 célula 4×4 px ≥170 no último quadro do apagar. Pico 255 em x 0% y 50–56%; H1: faixa da crista ≤162,7 (S26) e ≤138,9 (S27) contra 255 fora. Contraste da luz em Jesus 61,8–63,7 (S26) e 42,4–46,3 (S27).
## Falta
- Revisor r3 sobre eb38f54d… / mp4 de 16:36.
- revisor r3: APROVADO, 0 bloqueantes, parecer em rev159/r3/PARECER.md
