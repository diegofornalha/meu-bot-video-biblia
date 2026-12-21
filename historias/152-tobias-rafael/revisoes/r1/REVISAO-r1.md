# v153 · revisão r1 (revisor independente): REPROVADO, 4 bloqueantes

Os números técnicos e o conteúdo passaram. Os recortes estão em scratchpad/rev153/r1/ (s39.jpg, peixe.jpg, hi16.jpg, hi17.jpg, franja.png, festa.jpg, cortes_*.jpg, cada3s_*.jpg).

## BLOQUEANTES

1. Plano 39, "some" (80,45–81,55 s): Rafael vira um bonequinho.
   - Nos quadros 2426–2446 (80,9–81,5 s) ele aparece minúsculo, opaco e já sem luz. A luz encolhe com ele e some antes dele.
   - O brilho atrás dele fica só +15 a +19 acima do muro (186 contra 167); a regra 42 pede ≥40.
   - Um estranho vê "um homenzinho lá longe". Isso fere a regra 14.
   - Correção: a luz envolve Rafael e fica mais forte enquanto ele encolhe, com contraste ≥40 (escureça o fundo atrás dele, ou use céu ou sombra). Ele nunca aparece pequeno sem luz em volta, e a luz só se apaga depois que ele sumiu. Crie uma regra com um caso que falha e um no limite.

2. Plano 17, "separar coração, fígado e fel" (35,95–38,55 s): o verbo não aparece.
   - Só se vê o peixe inteiro e um frasquinho verde com ~3% da altura. Nada é separado. Por isso a bolinha verde do 28 fica sem origem.
   - Correção: um insert ou close em que as partes saem do peixe, sem corte e sem sangue, para a mão ou uma trouxinha, com ≥10% da altura entre 37,06 e 38,33 s (regras 8, 27 e 107). Use o mesmo objeto depois, no braseiro do 24 e do 28.

3. Plano 16, "agarra e puxa pra margem" (34,15–35,95 s): não se vê agarrar nem puxar.
   - Tobias fica parado, de braços caídos, e o peixe desliza flutuando ao lado dele (quadros 1030–1075). A checagem maoPeixe passa, mas na imagem ninguém puxa nada.
   - Correção: as duas mãos visíveis no peixe em "agarra" (34,21 s); corpo inclinado para trás ou um passo para a margem em "puxa" (34,70 s); o peixe levado PELAS mãos (regra 16). Faça a auditoria medir isso no desenho, com um caso que falha.

4. Planos 17 e 14: a névoa do horizonte (`RIO_NEVOA`) vira uma faixa cinza-clara de borda dura.
   - No 17, em 36,37 s, a placa tem um degrau perto de x ≈ 120 px; no 14 (31,1 s) aparece como tira fina. O ceu acusa 121 quadros, até 3244 px. Não é falso positivo.
   - Correção: a névoa se funde com o céu, sem borda nem degrau, ou o enquadramento a esconde. Depois rode o ceu de novo.

## NÃO BLOQUEANTES (faça se der sem risco)
- Plano 40: use `_maoPeito desde: 83.0`, não 83.5 (regra 168).
- Plano 32 (festa): dê algum sinal de festa e menos céu vazio. O velho de barba grisalha e túnica roxa parece o Tobit; troque o cartão.
- Plano 31: "naquela noite" não lê como noite.
- Plano 38: a coluna fica fraca sobre o muro; confira a continuidade até a poça.
- Plano 24: a trouxinha parece um limão; resolve junto com o bloqueante 2.

Não afrouxe nada. Rode a cadeia inteira sobre o main.js final, faça a folha de contato e o teste do estranho, atualize o ESTADO-HANDOFF.md e reporte como antes.
