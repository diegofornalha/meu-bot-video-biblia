# v150 — pesca maravilhosa (Lc 5,1-11) — estado para quem continuar

## r3 (pronto para a revisão independente, rodada 3)
- **main.js:** md5 404cbe3ee30ef628908930711f7f4318.
- **mp4:** md5 8280f0a345e3287b8be1f7ba8198b751, em video/v150/146_pesca-maravilhosa_cartoon.mp4 (01:57 de 21/12).
- **Cópias do r1 e do r2:** scratchpad/v150/r2/bak e scratchpad/v150/r3/bak.
- **Bateria sobre esse main.js:**
  - montar.py → audit.mjs 1/30: 0 erros.
  - render.sh com a trava → decode: 0 bytes de erro.
  - testes.sh: 104 casos, nenhum "NÃO FALHOU".
  - med150: brilho máximo 121,1, variação 19,2 em 0,5 s.
  - dips: [].
  - ceu: 0 faixas cinza.
- **Saídas:** scratchpad/v150/r3/ (audit.txt, testes.txt, med.txt, ceu.txt, folha.jpg e zz.png com os quadros 314/330/344/492/520/548).
- **Texto da revisão r2:** revisoes/r2/REVISAO.md, com os recortes z04.png, z06.png e p03b_seq.jpg.

### Bloqueantes do r2 → o que mudou
1. **04: a popa encostava na barba e no cabelo.**
   - Jesus foi para LX−2,2 e SH+0,6. A câmera está a yaw −14, d de 4,5 a 4,3 (constante AP04_149 em p_lugares.js).
   - Vão de 4,1–4,3% da largura entre a popa e o desenho da cabeça, do cabelo e da barba. Agora aparecem as tábuas da popa.
   - Nova AUDIT P12 (`vaoCenarioCabeca149`), só em close (_alt ≥ 0,35): mede o casco convexo de cada objeto de cenário atrás da pessoa contra o círculo da cabeça e contra os pixels do cabelo, da barba, do véu e do turbante (`pixelsCabelo`). Vão < 3% é ERRO.
   - Casos: `arestaBarba` (o 04 do r2, vão 0,3%) e `arestaBarbaLim` (vão 2,9% por bisseção).
2. **06b: a fileira de trás parecia de pé na cabeça da frente.**
   - am2, a3 e d5 foram para SH+8,9–9,2 e para os vãos em x (LX+2,15 e LX+3,25). Os pés ficam bem acima das cabeças da frente.
   - Nova AUDIT P13 (`pesNaCabeca149`), para todos os cartões: o cartão mais longe com os pés (u 200–400) sobre a faixa da cabeça (u 124–476) de um mais perto, a menos de 5% da altura acima do topo (ou já sobre a cabeça, até o queixo), é ERRO.
   - Casos: `peNaCabeca` (posições do r2: 0,0% e 1,5%) e `peNaCabecaLim` (4,9%).
   - No 03b a folga dos pés de trás até o topo das cabeças da frente é de 7,0–7,4% da altura.

### Não bloqueantes do r2
- **03b, feito:**
  - os 4 do fundo agora estão em profundidades e espaços variados (x −12,0/−13,0/−12,4/−13,6);
  - os de trás andam com o corpo inclinado para a frente (lean 3);
  - Jesus vira a cabeça e o olhar para o povo enquanto recua (cabeca −3, look −0,3→−0,6).
- **03b, limites:**
  - inclinar Jesus ou o velho tirava Jesus do quadro ou colava as cabeças (vão < 1%);
  - o recuo continua 0,23 m (a P8 exige que o povo feche ≥ 0,5 m e o quadro não tem largura);
  - Jesus, o velho e a1 continuam com o mesmo sorriso no fim.
- **04:** o barco aparece mais, mas ainda só a popa. A barba ficou longe.
- **Unidade do figMeio:** o caso põe os pés 0,019 em NDC acima do topo, ou seja ≈0,95% da altura (não 1,9%). A isenção da regra 105 é de +0,02 NDC (≈1% da altura).
- **Não feito, como antes:** 24 só com Simão seguindo, 21b só palmas, 11 lançamento, pesFora/foraSuperficie como regra morta.

## r2 → r1 (histórico)
- r2: B2T foi para LX−7 (P11, X de madeira) e o 03b foi refeito (P8b). A isenção da regra 105 foi aceita pelo revisor.
- Mudaram também o 10 (câmera do lado do lago) e o POVO2 com os seis.
