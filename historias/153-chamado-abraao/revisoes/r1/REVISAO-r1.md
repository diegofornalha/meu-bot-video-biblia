# v154: revisão 1 (revisor independente): REPROVADO, com 2 bloqueantes

O revisor confirmou os números do construtor e aceitou os casos de teste reescritos.
Recortes e folhas: scratchpad/rev154/r1/
- k/turb.png, k/jc1920.png, k/e16.png, k/t20.png
- folha3s.jpg, cortes1..4.jpg, chave.jpg

## BLOQUEANTES

1. O turbante de Abrão lê como capacete de mineiro com lanterna (regra 107, teste do estranho).
   - Onde ver: k/turb.png (16,3 s) e k/jc1920.png (49,9–50,2 s).
   - O que se vê: cúpula branca com listras horizontais e aba escura, e na frente um disco claro de contorno grosso. É o nó `turbante2 #d8c8a8`, desenhado por `ell(…,9)` no toon2.js.
   - Em todos os planos, sobretudo nos closes 01, 03, 07, 14, 20 e 22. Nos planos 16 e 19, empilhando pedras, lê como "operário de capacete numa obra".
   - A troca de cor para o nó não ler como botão criou essa outra leitura (regra 162).
   - Correção: tire o disco contornado da frente do turbante de Abrão. Pode ser o nó numa cor saturada sem contorno grosso, uma ponta de pano caindo de lado, ou a cúpula sem a linha de aba. Mude só o toon2.js da SUA história. Refaça o teste do estranho num close em quadro cheio.

2. Plano 16: o altar fica cortado pela borda direita em todo o plano, inclusive na palavra "altar" (regras 8 e 65).
   - Onde ver: k/e16.png (41,3 / 42,0 / 42,95 / 43,5 / 44,15 s). A pedra de baixo, à direita, chega à borda.
   - A rocha da pilha fica a ~2% da borda esquerda, abaixo dos 5% da regra 122.
   - Correção: reenquadre o 16 (mais fov ou câmera recuada, mantendo ≥30% e o centro entre a pilha e o altar). O altar fica inteiro e a ≥5% das bordas do 1º ao último quadro.
   - Acrescente à auditoria uma checagem de borda para ALTAR1, ALTAR2 e PILHA, com um caso que falha e um no limite exato.

## NÃO BLOQUEANTES (faça se der sem risco)
- No 19 o altar surge quase pronto, sem ligação com o 18 (regra 169). Se der, mostre o 2º altar no fundo do 18.
- Corte 19→20: mesmo ângulo e fundo, com zoom de ~33%. Mude o ângulo.
- testes.sh: o `dipsSintetico` conta qualquer saída de erro como falha detectada. Faça-o exigir `[30]`. A recoloração da faixa do sv1 deveria virar uma correção da checagem 199 (limitar a busca à região da cabeça), com caso de teste.
- Ponha Ló no `_foco` do 13v, porque ele gesticula (regra 193).
- Corte 14→15: faça a luz entrar já no 1º quadro do 15.

Não afrouxe nada. Rode a cadeia inteira sobre o main.js final, faça a folha de contato e o teste do estranho, atualize o ESTADO-HANDOFF.md e reporte como antes.
