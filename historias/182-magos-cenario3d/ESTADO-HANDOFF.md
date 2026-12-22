# v188 — A visita dos magos (áudio 184), piloto do cenário em 3D

## Situação (22/12/2026)

- O vídeo está construído e renderizado: `video/v188/184_visita-dos-magos_cartoon.mp4` (feito pelo terminal, como piloto do estilo).
- O visual em 3D foi aprovado pela pessoa. Falta fechar: corrigir a cena dos presentes, passar pelo REVISOR independente e fazer o commit.
- Não refazer do zero. Mexer só no que a auditoria e o revisor apontarem.

## Bloqueante conhecido: a entrega dos presentes (≈ 53 a 58 s)

1. No plano visto de cima (≈ 55 s), a Maria sentada fica inclinada e solta do assento: reenquadrar ou baixar a câmera para ela ficar assentada, de frente.
2. No plano dos baús (≈ 56 a 57 s), os magos saem cortados na borda do quadro (o Melquior pela metade): pessoas inteiras no quadro, ou só os baús em primeiro plano sem ninguém pela metade.

## O que falta

1. Corrigir os dois pontos acima no `cena.js`.
2. Conferências do guia `video-biblia/CENARIO-3D.md` (seção "Conferência") e render.
3. REVISOR independente até o APROVADO.
4. `pronto.sh checar v188 182-magos-cenario3d <scratch>`, olhar a folha, `pronto.sh commit v188 "<título>"`.

## Cuidado

Esta pasta é o modelo do estilo 3D: outras conversas leem este `cena.js` como exemplo. Não mudar a estrutura dele, só as cenas apontadas.

## Andamento da correção (construtor, 22/12/2026)

- Correção FEITA no `cena.js` (md5 6d68ab6ab22c492f0be18b140a4491c2): só os planos 17 a 19, `mariaSala`, o banco, a mira do `luzSala` e a posição dos baús. Backup do anterior em `~/.cache/videos-biblia-chat/v188/cena.js.orig`.
  - 17 e 18: os três reis param e se ajoelham no mesmo lugar (const `REIS`); a Maria senta num banco mais largo que a túnica, perto do centro do quadro.
  - 19: só os baús, sem ninguém no quadro; cada tesouro inteiro na sua palavra.
- Auditoria FEITA (passo padrão, contra a de antes): total 3221 → 2365 avisos. 17: 502 → 102 (MESA da maria); 18: 314 → 163 (MESA 49, mãos JUNTAS da oração 38 em cada rei); 19: 305 → 0; 20: 0; os demais planos iguais.
- Folha de 51 a 61 s olhada antes do render. Render iniciado; mp4 anterior guardado em `~/.cache/videos-biblia-chat/v188/antigo.mp4`.
- Render FEITO: `video/v188/184_visita-dos-magos_cartoon.mp4`, md5 5a5a28f898c564cf8b9f02eb18c3273c, 67,9 s (áudio 67,1 s + 0,8 s de respiro do render.sh; igual ao anterior).
- Conferências FEITAS: decode completo sem erro, `med.mjs` OK, cortes 126→138, 137→121 e 133→118 de brilho, quadros do mp4 final olhados de 51 a 61 s e nos cortes. Falta o REVISOR independente.

## Rodada 1 do REVISOR: REPROVADO (22/12, 17:16)

O texto completo do laudo se perdeu (a conversa foi interrompida); ficou o resumo do maestro no etapas.json. O cena.js ainda é o reprovado (igual a `v188/cena.js.r1`): NADA da rodada 1 foi corrigido.

1. Planos 17 a 19: os baús não têm dono e aparecem do nada (nos planos 17 e 18 o grupo `tes` está escondido; no 19 os três baús surgem sozinhos, sem nenhum mago ligado a eles).
2. Plano 10 (em segredo): o Baltasar some.

## Rodada 2, em andamento (17:36)

- As correções da rodada 1 já estão escritas em `~/.cache/videos-biblia-chat/v188/mudancas.py` (aplicadas por `aplica.py` sobre `cena.js.r1`) e testadas na cópia `v188/w/182w/cena.js`. O `cena.js` da história AINDA é o reprovado.
- Medidor de visibilidade: `v188/vis.mjs`. Último resultado da auditoria parcial do plano 10: `v188/r2/a1.log` (86 avisos, mãos do Baltasar e do Herodes juntas).
- Falta: fechar o plano 10, conferir 17 a 19, auditoria inteira, copiar para a história, render, conferências, REVISOR.

## Rodada 2: correção no cena.js (construtor r2, 22/12)

- `cena.js` da história = md5 bb4fc325cebb37be40cee9cdc7813bed (gerado por `v188/aplica.py` com `v188/mudancas.py` sobre `cena.js.r1`). mp4 da rodada 1 guardado em `v188/r2/mp4.r1.mp4`.
- Plano 10: os três magos em escada (x -1,0 / -0,58 / -0,11) e o Herodes mais ao fundo (1,1; -1,65). Trecho com 0 avisos.
- 17: cada mago entra com o SEU baú nas mãos (ouro Melquior, incenso Gaspar, mirra Baltasar). 18: ajoelham, pousam o baú no chão e juntam as mãos. 19: os mesmos baús se abrem diante dos donos; a câmera e a luz vão ao baú da palavra; parada, ninguém cortado.
- Regras próprias em `extras` e casos que precisam falhar: `baltasar`, `bausSemDono`, `bauLonge`, `bauTapa`, `bauSalta`, `bauCortado`.
- Auditoria do trecho 51,33 a 60,33: 17 = 102 (MESA, igual à r1), 18 = 49 (MESA; era 163), 19 = 0.
- Rodando: auditoria inteira (`v188/r2/audit2t.log`) e testes (`v188/r2/t_*.log`). Depois: render, decode, med, folha, REVISOR.
- Regra do salto dos baús corrigida (a auditoria mede cada quadro duas vezes e ela nunca falhava); `cena.js` final = md5 bb4fc325cebb37be40cee9cdc7813bed.
- Auditoria inteira FEITA (`v188/r2/audit2t.log`): total 2365 → 2037; 10: 214 → 0; 18: 163 → 49 (só MESA); 17: 102 (MESA); 19: 0; os demais iguais. Os 6 casos de teste falham como devem.
- Render na fila da trava; saída no mesmo arquivo de `video/v188/`. Registro em `v188/r2/render.log`.
- RENDER FEITO (22/12, 18:05, rc=0): `video/v188/184_visita-dos-magos_cartoon.mp4`, md5 0d3728b82b818398c686135e4f491c5f, 2037 quadros, 67,9 s, 1080x1920, com áudio.
- CONFERÊNCIAS FEITAS: decode completo rc=0 com 0 linhas de erro; `med.mjs` rc=0, sem ✗ (brilho máx. 161,6; maior variação em 0,5 s 27,2 em 38,2 s, fora dos planos mexidos).
- Folha em `v188/r2/folha_mp4.png`, pedido de olhar em `olhos/pedidos/v188.md` (ainda sem resposta). FALTA: REVISOR da rodada 2.

## Rodada 2 do REVISOR: APROVADO (22/12)

- Parecer completo: `~/.cache/videos-biblia-chat/v188/rev/r2/PARECER.md`. Vale para cena.js md5 bb4fc325… e mp4 md5 0d3728b8….
- Bloqueantes: nenhum. Os dois da rodada 1 (baús sem dono, Baltasar some) e os pedidos A e B estão resolvidos, por medição do revisor e pelo laudo visual de `olhos/v188.md` (18:12).
- Auditoria: TOTAL 2037 (era 2365), não é zero. Nos planos mexidos só resta MESA da Maria (falso positivo); o resto é herdado e igual à r1.
- Não bloqueantes principais: no 18 o baú desce sem as mãos nas alças (vão visível de 0,1 a 0,17 s) e a checagem de pega não cobre; no 16 os magos estão sem os baús; no 10 os turbantes se encostam (regra 195, que a auditoria não mede).
