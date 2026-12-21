O v166 foi REPROVADO na rodada 1, com 3 bloqueantes. O revisor confirmou todos os seus números, aceitou a correção do prLimite, a coluna mais estreita do 18 e os testes removidos. Recortes em /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/rev166/r1/ (k/c01.png e outros). Copie este texto para revisoes/r1/ na história.

BLOQUEANTES:

1. Plano 01 (0–2,93 s): um figurante fica "em pé na cabeça" de Jesus (regras 186 e 117).
   - No recorte a 1,5 s (k/c01.png), os pés do homem de azul da fileira de trás encostam no contorno do topo da cabeça de Jesus, durante o plano inteiro.
   - Correção: tire o figurante da vertical de Jesus (para o lado, ou mais alto com um vão claro). Aproveite e adense a fileira para "multidão colada" (hoje são 6).
   - Crie uma regra na auditoria: pés de quem está mais longe a menos de 5% da altura acima do topo de qualquer cabeça mais perto é erro, para todos os cartões. Faça um caso que falha e um no limite exato.

2. Plano 21 (41,40–42,90 s): "insultarem" lê como acolhida, e quem rejeita tem a cara dos bem-aventurados.
   - Em 42,6 s o colega estende a palma para cima na direção de João, com rosto neutro e sorridente, e o pai sorri. Sem som, lê como "vem cá".
   - Os figurinos repetem os dos bem-aventurados: o colega (turbante, verde #4a7a4a) é quase igual ao moço puro de coração (18/31) e ao manso (11/14); o pai (grisalho, roxo #6a5a86) é idêntico ao pobre povo1 (09) e ao s1 (17). A mesma dupla volta no 23.
   - Correção:
     - Dê ao colega e ao pai figurinos que não repitam nenhum bem-aventurado, com a pele na mesma faixa.
     - Use um gesto de rejeição legível e sem contato: braços cruzados com cenho fechado (regra 90), virar as costas, ou balançar a cabeça com a boca fechada.
     - Nenhuma palma para cima.

3. A mesma "palma para cima de lado" serve para sentidos opostos (regras 142, 173 e 107). Ela aparece em 07, 09 "pobre" (17,5 s), 13 "consola", 14 "herdar" (25,5 s) e 21 "insulta".
   - Correções:
     - 09: as duas mãos em concha (regra 85), com a cabeça baixa e humilde.
     - 14: antebraço na diagonal apontando os morros que aparecem no quadro, na linha ombro→alvo (regra 173). A `_apontaLonge` passa na auditoria, mas no render o gesto é o de "você". Faça a auditoria medir a direção do antebraço no desenho, com um caso que falha.
     - 21: palma para cima fica só para fala e consolo, nunca para rejeição.

NÃO BLOQUEANTES (faça se der, sem risco):
- 18 "ver a Deus": erga a cabeça na palavra "ver".
- 17: o pão sai da mão do fiel e chega ao outro (regra 32).
- 19: centralize o brilho atrás de f2 (regra 80).
- 11, 18 e 31: mão no peito mais baixa, sobre o coração.
- 21→22: a direção de tela de João se inverte; mantenha o lado.
- Higiene: o comentário de p_elenco165.js diz "servo", mas o código tem 'misael'; os testes pelePerde e peleBab ainda falam de magos e babilônios.

Não afrouxe nada. Rode a cadeia inteira sobre o main.js final, faça a folha de contato e o teste do estranho, atualize o ESTADO-HANDOFF.md e reporte como antes.
