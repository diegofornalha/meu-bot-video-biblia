# v177 — ESTADO-HANDOFF — 173-ezequiel34-pastor

Áudio: audio/batepapo/173_profecia-de-ezequiel-34-11-12-15-17.mp3 (61,76 s; DUR 62,56)
Saída: video/v177/173_profecia-de-ezequiel-34-11-12-15-17_cartoon.mp4
Base: 146-ezequiel18-caminho (aprovada v147; partes/base107.js + partes de 142/132/127/122/115/110). Peças novas: p_head173, p_tempos173, p_pos173, p_render173,
p_audit173 (regras OV1/AN1/AN2/LZ1/RB1/DT1/CR1/EM1/PE1/JL1 + K16 portada de 171), p_teste173. Scratch: ~/.cache/videos-biblia-chat/v177/ (tools/: sonda, ev, cam.py, busca.py, mapa.py).

## Feito
- Planos 01–26 (cortes em pausas do silencedetect), CITA (Ezequiel em todo "ele"), luz do Senhor no mesmo lugar do pasto (LUZ_Q), rios de luz que tocam as ovelhas.
- Câmeras de vista A/B calculadas (Ezequiel ≥ 28%, bicho do verbo ≥ 10%, coluna a ≥ 15% da borda).
- [19:40, construtor 2] audit_3 (106 erros: BICHO NA CABEÇA no 08) corrigida SEM afrouxar:
  - `fundo()` (p_render173) decidia quem fica no plano com o intervalo do _camSpec, que em câmera FIXA é só o 1º quadro calculado (e muda com a fatia de cada worker:
    regra 198). Agora usa TODOS os quadros do plano, de corte a corte (regra 165).
  - Com isso o 08 ficou com 2 bichos em "rebanho" (RB1): três ovelhas (ov4, ov8, ov9) ganharam caminho próprio, em faixas separadas (≥ 0,8 m), chegando em volta da luz
    sem passar por nenhuma cabeça (sondado quadro a quadro com tools/cand.sh).
  - Trocas de direção num quadro só (aviso 21/12) viraram giro animado: o fim do 08 (o giro final), o 03 (k > 0 ? dir : ry) e a perdida no 10 (q > 0 ? …).
  - audit_5.txt (main.js d74f6bd644dae255670ab0b12469f3e1): 0 erros, "OK: nenhum nomeado cortado ou bloqueado".

- [20:10] 1º render (d74f6bd…) conferido: decode 0 erros, 1877 quadros; med OK (brilho máx 141,4, var 0,5 s máx 19,1); dips []; ceu 0 faixas/0 linhas cinza.
  A folha mostrou no 24 a poça da ponta do rio FATIADA na borda direita e as duas ovelhas empilhadas (B ~70% atrás de A).
  - Regra NOVA GC1 (p_audit173): o glowCortado146 só olhava POCA_H/A/C; agora os RIOS e as POÇAS DOS PÉS de 173 também (núcleo fatiado na borda = ERRO).
    Casos: pesCortado (falha, 1 px fora) e pesCortadoLimite (0,1 px dentro, não acusa) em testes.sh.
  - 24: A (QX+1,3, −0,6), B (QX+2,9, −3,8) (caixa de B coberta 27%), ponta do rio (QX+1,85, −0,4): GC1 e JL1 ok.
  - audit_6.txt sobre main.js f01bd7f4c53cb6ec33ed8d72bc919e8b: 0 erros.

- [20:45] testes_3 (f01bd7f…): 3 "NÃO FALHOU" (virilha, virilhaJuntas, luzFraca) — casos nunca rodados antes nesta história:
  - virilha/virilhaJuntas: a janela do testes.sh começava em 10,05 (meio quadro fora da grade): só 3/1 quadros forçados. Agora 10,0 (4 e 2 quadros = o limite exato).
  - luzFraca: a L1 (luz que se vê enquanto o Senhor fala) só ligava no 01 e no 11. Agora liga em TODA fala entre aspas (6 falas) quando a luz está no plano
    (FALAS173 em p_render173). Ganho medido 135–220 (≥ 40) em 06/10/11/13/14/16/17/18/20/21/24/25.
  - Plano 24: mantida a ponta do rio em (QX+1,85, −0,4): o rio passa entre as duas e toca as duas (o focinho de B e a frente de A). Testei rio curto (só B tocada)
    e outras câmeras; nada coube melhor no quadro vertical sem quebrar OV1/AN1.

- [21:20] testes_4 (bb4ec5c…): 2 "NÃO FALHOU" (faixaSalta, encosta), e um "ok" falso:
  - CR1 (CURATIVO SALTA) NUNCA comparava quadros: a gravação `_faixaAnt173[f] = …` estava DENTRO do comentário da linha (regra 112). Corrigido em p_audit173;
    faixaSalta/faixaLimite passam a começar em 38,7 (na grade de quadros).
  - encosta: o caso quebrava a página (`P0 = …` sem const: ReferenceError) e por isso o encostaLimite dava "ok" sem conferir nada. Corrigido; e a gorda do caso
    passa a ser posta do lado em que não cai sobre OUTRA pequena (antes caía sobre a ferida e o limite acusava). encosta: 1,0 px (falha); encostaLimite: 0.
  - naochk.sh (scratch/tools): todos os 16 casos 'nao' terminam sem erro de JS.

- [21:50, construtor 3] audit_8 (0bc1e2e98257a6791b96d5514c2cfc64): 0 erros, "OK: nenhum nomeado cortado ou bloqueado". testes_5 (mesmo md5): 148 linhas, 0 "NÃO FALHOU"
  (virilha 4 q, virilhaJuntas 2 q, luzFraca, faixaSalta 0,1131, encosta 1,0 px, pesCortado acusam; faixaLimite, encostaLimite, pesCortadoLimite não acusam). Render 4 iniciado (scratch/render4.log).

- [00:30, maestro] render4 (0bc1e2e…, 21:40): 1877 quadros, 62,57 s; decode 0 erros; med máx 141,4 / var 0,5 s 19,1; dips []; ceu 0 faixas/0 linhas cinza.

## Falta
- revisão independente r1 (scratch rev177/r1/).

## Bloqueantes abertos
- nenhum declarado.
