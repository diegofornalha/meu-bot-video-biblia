# sh historias/180-batismo-jordao/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os herdados de 151 (aprovada)
#   REMAPEADOS para os planos da 180 (João sozinho de corpo inteiro no 01 = janelas da 151 −3,0 s; o corte com a MESMA pessoa dos dois lados: 09 → 10, João, 40,72 s; a palma do não
#   no 14 (Jesus); o glow duro no 06; o braço que aponta longe no 10 (João, esquerdo); a travessia no 12; a coluna de luz (FX) no 18; as mãos dadas no 13) + os casos [180] próprios
#   (EL, QA, BT, MA, PF, RV, PO, NA, PE), cada um com o caso grosseiro e o caso no LIMITE EXATO (regra 140). Rodam 3 em paralelo (só esta história). naoCinto6 (6 quadros) roda à parte e NÃO pode acusar.
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/180-batismo-jordao
S=/Users/meu-box/.cache/videos-biblia-chat/v185/testes_run; rm -rf "$S"; mkdir -p "$S"
cat > "$S/casos.txt" <<'L'
cortado 2.0 2.4 cortado
citado 0 0.6 citado
antebracoX 2.0 2.4 EM X
bracosX 2.0 2.4 BRAÇOS EM X
quadril 2.0 2.6 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 2.0 2.4 fala(
brilho 1.8 2.6 brilho
brilhoCorte 12.35 12.85 BRILHO salta
cabecaFora 2.0 2.4 cabeça fora
fatia 2.0 2.5 FATIA
cabecas 2.0 2.5 CABEÇAS DESENHADAS
translucido 2.0 2.5 TRANSLÚCIDO
tinge 2.0 2.6 COR DO ROSTO de joao
tingeCorte 40.37 40.87 COR DO ROSTO de joao
jumpCut 40.37 40.87 JUMP CUT
exprCorte 40.37 40.87 EXPRESSÃO
olhosCorte 40.37 40.87 OLHOS de joao
olhoCorte 40.37 40.87 OLHO DESENHADO de joao
poseSalta 40.27 40.87 ERGUIDA cai
maoBarba 2.0 2.4 própria cabeça
maoBarbaAberto 2.0 2.5 de joao a 3.0% do contorno
maoMeio 2.0 2.7 no meio
brilhoLonge 2.0 2.4 longe dele
sentado 2.0 2.4 SENTADO
ajoelhadoFora 2.0 2.4 AJOELHADO fora
luzFrente 2.0 2.4 LUZ NA FRENTE
raiva 2.0 2.4 raiva
figuraLuz 2.0 2.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 2.0 2.4 apontado
poseSalta61 40.27 40.87 ERGUIDA cai
jumpCut14 40.37 40.87 JUMP CUT
jumpCutAngulo 40.37 40.87 mesmo ângulo
jumpCutAnguloLimite 40.37 40.87 mesmo ângulo
arestaCenario 2.0 2.4 ARESTA de cenário
arestaDentro 2.0 2.4 ARESTA de cenário vertical
arestaMeioEscondida 2.0 2.4 ARESTA de cenário vertical
arestaHorizontal 2.0 2.4 ARESTA de cenário horizontal
poseSaltaBaixa 40.27 40.87 POSE salta
lamparina 2.0 2.4 LAMPARINA
maoPeito 2.0 2.4 MÃO NO PEITO de joao
maoPeitoLimite 2.0 2.4 MÃO NO PEITO de joao
bracoMenor 2.0 2.4 BRAÇO em "<"
bracoMenorLimite 2.0 2.4 BRAÇO em "<"
copaCabeca 2.0 2.4 COPA de figueira atrás da cabeça de joao
copaCabecaLimite 2.0 2.4 COPA de figueira atrás da cabeça de joao
maoSalta 1.97 2.3 SALTA
maoSaltaLimite 1.97 2.3 SALTA
bracosW 2.0 2.4 BRAÇOS EM W
bracosWLimite 2.0 2.4 BRAÇOS EM W
punhosW 2.0 2.4 PUNHOS ALTOS EM W
punhosWLimite 1.97 2.2 PUNHOS ALTOS EM W
punhosJuntos 2.0 2.4 PUNHOS JUNTOS
punhosJuntosLimite 2.0 2.4 PUNHOS JUNTOS
darOmbros 2.0 2.4 palma para cima no QUADRIL
darOmbrosLimite 2.0 2.4 palma para cima no QUADRIL
darOmbros2Limite 2.0 2.4 DUAS palmas
maosDadas 56.0 56.4 MÃOS DADAS NA ÁGUA
maosDadasLimite 56.0 56.4 MÃOS DADAS NA ÁGUA: jesus e joao a 7.99
maosDadasAlturaLimite 56.0 56.4 a mão a 0.750
glowChao 2.0 2.4 GLOW CORTADO NO CHÃO
glowChaoLimite 2.0 2.4 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 57.8 58.45 PALMA DO NÃO no CINTO: jesus
naoCintoLimite 57.8 58.45 PALMA DO NÃO no CINTO: jesus com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
naoOi 58.0 58.3 PALMA "OI": a palma de pé de jesus
naoOiLimite 58.0 58.3 PALMA "OI": a palma de pé de jesus 30.0
glowDuro 22.5 22.9 GLOW COM BORDA DURA
glowDuroLimite 22.5 22.9 GLOW COM BORDA DURA: a peça 'q' salta 12.
apontaAlto 41.8 42.2 APONTA: o braço de joao
apontaLimite 41.8 42.2 APONTA: o braço de joao a 3
apontaCotovelo 41.8 42.2 APONTA: o cotovelo de joao
apontaDedo 41.8 42.2 APONTA: joao sem a palma
apontaBorda 41.8 42.2 APONTA: a mão de joao a 2.00% da borda
apontaBordaLimite 41.8 42.2 APONTA: a mão de joao a 4.99% da borda
andaPouco 51.44 51.49 TRAVESSIA: jesus cruza só
andaLimite 51.44 51.49 TRAVESSIA: jesus cruza só 33.2
jesusSorri 58.0 58.4 EXPRESSÃO de jesus proibida
colunaLaranja 69.0 69.4 MARROM/CARAMELO
semPoca 69.3 69.6 sem a POÇA
feixeFora 69.0 69.4 FEIXE fora de jesus
feixeForaLimite 69.0 69.4 FEIXE fora de jesus
feixePega 69.0 69.4 FEIXE pega fiel
feixePegaLimite 69.0 69.4 FEIXE pega fiel
picoCabeca 69.0 69.2 PICO NA CABEÇA de jesus
picoCabecaLimite 69.0 69.2 PICO NA CABEÇA de jesus
picoPomba 69.0 69.2 PICO NA CABEÇA de jesus
picoPombaLimite 69.0 69.2 PICO NA CABEÇA de jesus: o feixe soma
aureolaAnel 69.0 69.2 AURÉOLA NO QUADRO de jesus
aureolaLimite 69.0 69.2 AURÉOLA NO QUADRO de jesus: o anel em volta da cabeça a lum
feixeCanal 69.0 69.2 LUZ ESTOURADA em canal colorido
feixeCanalLimite 69.0 69.2 LUZ ESTOURADA em canal colorido: 8 px
feixeEstoura 69.0 69.2 LUZ ESTOURADA em branco neutro
feixeEstouraLimite 69.0 69.2 LUZ ESTOURADA em branco neutro
feixeVinco 69.0 69.2 a borda parte em
feixeVincoLimite 69.0 69.2 a borda parte em 0.7
feixeEstreito 69.0 69.2 FEIXE COM VINCO: a borda sobe de 2% a 90% em só
feixeEstreitoLimite 69.0 69.2 FEIXE COM VINCO: a borda sobe de 2% a 90% em só 59 px
feixePartida 69.0 69.2 FEIXE COM VINCO: a luz somada começa na borda com inclinação
feixePartidaLimite 69.0 69.2 FEIXE COM VINCO: a luz somada começa na borda com inclinação 0.020
luzBorda 69.0 69.4 LUZ COM BORDA: a textura de um quad de luz tem alfa 0.1569 (40/255)
luzBordaLimite 69.0 69.4 LUZ COM BORDA: a textura de um quad de luz tem alfa 0.0039 (1/255) na borda
elencoFigura 9.0 9.4 ELENCO: o cartão de fiel
elencoLimite 9.0 9.4 ELENCO: o cartão de fiel no quadro
queixoAgua 20.4 20.46 QUEIXO NA ÁGUA: povo1
queixoAguaLimite 20.4 20.46 QUEIXO NA ÁGUA: povo1 com o ponto abaixo da barba 0.0000
batismoSemMao 20.4 20.46 BATISMO sem a mão de joão no ombro de povo1
batismoSemMaoLimite 20.4 20.46 BATISMO sem a mão de joão no ombro de povo1
batismoSemMaoJesus 62.26 62.38 BATISMO sem a mão de joão no ombro de jesus
batismoLean 20.4 20.46 povo1 inclina PARA joão
batismoLeanZero 20.4 20.46 povo1 inclina nada (lean 0)
batismoLeanLimite 20.4 20.46 povo1 inclina PARA joão
machadoMexe 37.5 37.8 MACHADO MEXE
machadoMexeLimite 37.5 37.8 MACHADO MEXE: o topo do cabo a 0.0100
machadoAr 37.5 37.8 MACHADO NO AR
machadoArLimite 37.5 37.8 MACHADO NO AR: a lâmina a 0.0800
peleEscura 9.0 9.4 PELE de fa1 fora da faixa
peleEscuraLimite 9.0 9.4 PELE de fa1 fora da faixa
peleClaraLimite 9.0 9.4 PELE de fa1 fora da faixa
raivaJoao 25.0 25.4 RAIVA: joao com
raivaChoque 28.0 28.4 RAIVA: fa1 com
raivaPanico 28.0 28.4 RAIVA: fa1 com
pombaCabeca 67.8 68.05 POMBA NA CABEÇA
pombaCabecaLimite 67.8 68.05 POMBA NA CABEÇA: a pomba a 2.000%
pombaFora 67.8 68.05 POMBA FORA DA LUZ
pombaForaLimite 67.8 68.05 POMBA FORA DA LUZ
pombaNaoDesce 67.8 68.05 POMBA NÃO DESCE: só 0.000%
pombaNaoDesceLimite 67.8 68.05 POMBA NÃO DESCE: só 15.000%
pombaQuadro 66.8 67.0 POMBA FORA DO QUADRO
pombaQuadroLimite 66.8 67.0 POMBA FORA DO QUADRO: o desenho dela a 5.000%
pombaQuadroLado 66.8 67.0 POMBA FORA DO QUADRO
pombaQuadroLadoLimite 66.8 67.0 POMBA FORA DO QUADRO: o desenho dela a 5.000%
nuvemCorta180 70.0 70.3 NUVEM180 cortada na borda
nuvemCorta180Limite 70.0 70.3 NUVEM180 cortada na borda
nuvemFechadaCorta180 63.9 64.2 NUVEM180 cortada na borda
nuvemFechadaCorta180Limite 63.9 64.2 NUVEM180 cortada na borda
nuvensCedo 63.9 64.2 NUVENS JÁ ABERTAS
nuvensCedoLimite 63.9 64.2 NUVENS JÁ ABERTAS antes de "abre": centros a 1.0000
nuvensFechadas 65.3 65.6 NUVENS NÃO ABREM
nuvensFechadasLimite 65.3 65.6 NUVENS NÃO ABREM: centros a 1.5000
palhaNaoVoa 46.8 47.2 PALHA NÃO VOA: 0 lascas
palhaDuas 46.8 47.2 PALHA NÃO VOA: 2 lascas
palhaPertoLimite 46.8 47.2 PALHA NÃO VOA: 12 lascas, a mais longe a 10.00% da largura
graosNenhum 46.8 47.2 GRÃOS NÃO CAEM: 0 grãos
graosTres 46.8 47.2 GRÃOS NÃO CAEM: 3 grãos
peneiraSolta 46.8 47.2 PENEIRA SOLTA
peneiraSoltaLimite 46.8 47.2 PENEIRA SOLTA: a mão
L
split -l 49 "$S/casos.txt" "$S/parte_"   # (macOS: o split BSD não tem -n l/3; 147 casos em 3 partes de 49)
for p in "$S"/parte_*; do
  ( while read n a b e; do r=$(perl -e 'alarm 1500; exec @ARGV' node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done < "$p" > "$p.out" ) &
done
wait
cat "$S"/parte_*.out
r=$(perl -e 'alarm 1500; exec @ARGV' node ferramentas/audit-teste.mjs $H naoCinto6 57.8 58.45 2>&1 | grep "PALMA DO NÃO no CINTO" | head -1 | cut -c1-120); echo "naoCinto6 (NÃO pode acusar) => ${r:-ok, não acusou}"
echo "total: $(cat "$S"/parte_*.out | wc -l) casos; NÃO FALHOU: $(cat "$S"/parte_*.out | grep -c 'NÃO FALHOU')"
