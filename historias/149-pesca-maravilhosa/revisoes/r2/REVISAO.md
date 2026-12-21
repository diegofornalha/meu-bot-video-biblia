O v150 foi REPROVADO na rodada 2. Os dois bloqueantes da r1 estão resolvidos, mas as correções criaram duas regressões. O revisor aceitou a mudança na regra 105 como correção legítima. Os recortes estão em /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/rev150/r2/folhas/ (z04.png, z06.png, p03b_seq.jpg). Copie este texto para revisoes/r2/.

BLOQUEANTES:

1. Plano 04 (10,47–11,53 s): a popa do barco encosta na barba e no cabelo de Jesus.
   - Quadros 314, 330 e 344: a borda da popa, marrom-escura, toca o contorno da barba e do cabelo atrás do ombro direito (y≈1065–1150). As duas cores são quase iguais e não há vão entre elas.
   - Sem som, a barba parece escorrer pela madeira. Fere as regras 132 e 174. É um close, com Jesus a 62–65% da altura.
   - Correção: afaste a popa do contorno desenhado da barba e do cabelo, com vão ≥3% da largura (barco mais à direita ou ao fundo, ou Jesus mais à esquerda).
   - Na AUDIT: aresta de cenário a menos de 3% do contorno da cabeça ou da barba num close é ERRO. Crie um caso que falha na posição atual e um no limite.

2. Plano 06b (16,43–18,33 s): a fileira de trás parece de pé na cabeça da fileira da frente.
   - Quadros 492, 520 e 548: os pés da figurante de rosa ficam cerca de 10 px (≈0,5% da altura) acima do véu de a1. Os pés do figurante de azul se sobrepõem ~5 px ao topo da cabeça do velho. Parece um totem. Fere as regras 186 e 117.
   - Correção: ponha a 2ª fileira nos vãos entre as cabeças da frente, ou mais longe, com os pés a ≥3–5% da altura acima do topo de qualquer cabeça da frente.
   - Na AUDIT, uma checagem para isso valendo para todos os cartões, com um caso que falha nas posições atuais. A isenção da regra 105 com só 1% de folga aceitaria exatamente esse defeito, então a nova checagem é necessária.
   - Confira também o 03b, onde a fileira de trás fica ~5% acima das cabeças.

NÃO BLOQUEANTES (faça se der sem risco):
- 03b: os 4 do fundo andam numa fileira perfeita, como bonecos numa prateleira. Varie as alturas e os espaços. No fim do plano, Jesus, o velho e a1 ficam ombro a ombro sorrindo para a câmera, mais pose de foto do que aperto. Dê a Jesus uma reação e, se der, um recuo maior.
- 04: "olha os barcos" segue fraco; resolva junto com o bloqueante 1, deixando mais do barco à vista.
- Unidade do figMeio: 0,019 em coordenadas de tela é ≈0,95% da altura, não 1,9%. Corrija o texto do handoff.

Não afrouxe nada. Rode a cadeia inteira sobre o main.js final, faça a folha de contato e o teste do estranho, atualize o ESTADO-HANDOFF.md e reporte como antes.
