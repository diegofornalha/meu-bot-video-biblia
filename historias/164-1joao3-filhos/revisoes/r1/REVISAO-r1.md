O v165 foi REPROVADO na rodada 1 pelo revisor independente, com 3 bloqueantes. Ele confirmou os seus números técnicos e aceitou as regras herdadas que você removeu. Corrija os bloqueantes abaixo e rode a cadeia inteira de novo.
- Recortes e folhas: /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/rev165/r1/ (full/P08.png, Z08.png, P11.png, A.png, P1805.png, E18.png, W21.png; sheet3s.png; cortes_1..3.png).
- Copie este texto para revisoes/r1/ dentro da história.

BLOQUEANTES:

1. Planos 08 (15,16–17,56) e 11 (20,69–23,10): "não reconhece" não aparece, e o 08 cria risco de leitura por cor de pele.
   - No 08 a palma de a1 termina sobre a manga de a2 (homem de turbante, pele #8a5a3e, a mais escura do elenco), não no "homem" de fora.
   - Quem reage é a mulher, aborrecida, por volta de 17,0–17,5 s. O de fora não nega nem se vira: fica de frente e só mexe as pupilas.
   - Teste do estranho: "a mulher oferece a mão ao homem negro de turbante e fica aborrecida". O K1 passa porque olha os dados, não o gesto.
   - No 11 acontece o mesmo: Jesus estende a palma e o homem continua de frente.
   - Correção:
     - No 08, a palma de a1 chega perto do homem, sem a2 no caminho nem como destinatário aparente (tire a2 do meio ou troque de lugar).
     - Nos dois planos, o homem vira a cabeça claramente, de perfil ou 3/4 (regras 131/175), e nega com a palma à frente do peito (regra 3), dentro do plano.
     - Quem oferece e o homem ficam com ≥30% da altura.
     - Depois da recusa, a1 fica triste com boca falaN, nunca olhar de canto (regra 21).
     - Crie uma regra de auditoria que confira o destino da palma (perto de quem está em `_deFora.fora`), com um caso que falha e outro no limite.

2. Planos 05 (8,60–10,36), 13 (25,30–27,64) e 16 (33,07–34,52): a luz de Deus lê como raios de sol num dia azul e não toca ninguém.
   - Os 10% de cima são uma faixa laranja-branca na largura inteira: (255,191,80) → (255,242,212) → (246,246,240). Com os raios de borda dura vindos do canto de cima à esquerda, lê como sol fora do quadro.
   - Os raios terminam na muralha, atrás do grupo. O chão em volta das pessoas fica uniforme entre 153 e 170, sem brilho atrás de ninguém (regras 61 e 91).
   - No 05 o grupo está pequeno (`_alt` 0,25) e ninguém ergue o rosto de forma visível.
   - Correção:
     - A luz cai sobre o grupo, com brilho e poça atrás dos cartões, encostando neles.
     - Tire ou troque a faixa branco-alaranjada do alto. A luz divina precisa de forma ou cor que a distinga da luz do dia (regra 87).
     - Meça o resultado no render.

3. Plano 18 (36,37–38,70), "ver como ele é": o rosto não se ergue na tela.
   - O K5 passa só nos dados (`ergue` de 0,55 para 1, mínimo 0,9). Na tela a diferença é de poucos pixels, e ela olha para a câmera, não para a luz.
   - Correção:
     - Cabeça claramente inclinada para a fonte (regra 71).
     - Meça no desenho o deslocamento do rosto em pixels.
     - Crie um caso que falha com o `ergue` atual.

NÃO BLOQUEANTES (faça se der sem risco):
- 03: "olha e não entende" está fraco; dê a eles algo para olhar na tela.
- 21: o jato parece um tubo de vidro azul (44–46 s); use borda ondulada ou translúcida.
- 20: a chama é um cone liso, perto de "chapéu" (regra 46), e o ancião não olha para cima.
- João, planos 19 e 22: a mão no peito deve ser palma deitada, não punho (regra 183).
- O quarto "à noite" lê como dia: não clareie para mascarar o corte 06→07, que está em 29,4; meça de novo se mexer nos brilhos.
- 06: as ameias ficam a ~4% acima da cabeça da menina, com pouca folga.

Não afrouxe nada. Rode a cadeia inteira sobre o main.js final, faça a folha de contato e o teste do estranho, atualize o ESTADO-HANDOFF.md e reporte como antes.
