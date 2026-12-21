# v165 — revisão rodada 2 (REPROVADO, 1 bloqueante)
(texto recebido do coordenador; tira quadro a quadro do revisor: scratchpad/rev165/r2/full/T.png)

O v165 foi REPROVADO na rodada 2 com 1 bloqueante. Os três bloqueantes da r1 estão resolvidos, e o revisor aceitou a remoção das regras R15, R15b e R21.

BLOQUEANTE 1: nos planos 08 (por volta de 16,47 s) e 11 (por volta de 21,47 s), a cabeça de a3 pula de frente para perfil em um único quadro.
- Num quadro o rosto está de frente, com as duas orelhas. No seguinte, a cabeça já é outra.
- Isso fere a regra 2, que proíbe troca de pose por limiar e pede 0,3–0,5 s de transição animada. Também fere a regra 191: recurso novo tem que ser conferido em close quadro a quadro.

Correção:
- Anime a virada em 0,3–0,5 s antes de "reconhece" (16,32 e 21,28): pupilas e `cabeca` girando para a direita, e só então a troca para o perfil. Outra saída é estreitar a cabeça na horizontal por 3–4 quadros no momento da troca.
- Confira de novo o filtro de piscada (±0,3 s) no novo horário.
- Acrescente à auditoria uma regra que acuse troca frente↔perfil sem transição, com um caso que falha e um no limite exato.

Não bloqueantes (faça se der sem risco):
- Corte 16→17 (34,52 s): a coluna some de um plano para o outro com o céu à mostra. Mantenha a coluna no 17 ou feche mais o enquadramento (regra 61).
- a3 de perfil, com o cabelo em forma de capacete, pode ler como uma moça.

Não afrouxe nada. Rode a cadeia inteira sobre o main.js final, monte a folha de contato e faça o teste do estranho. Atualize o ESTADO-HANDOFF.md e reporte como antes.
