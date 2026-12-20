# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro que o contém). Os herdados de 128/133/137/139 REMAPEADOS para
#   os planos da 144 (o dono sozinho no 12, 28,45–30,45; o corte com a MESMA pessoa dos dois lados: 23 → 24, o dono, 53,6 s; a moeda no close 03; o QUIETO no 06; o pôr do
#   sol no 11; a queixa no 20); os [144] no fim (cada regra nova com o caso no LIMITE). Retirados por falta de cena: a LUZ que cresce (L1/L5), o "não" de cabeça (NG/OI),
#   e as regras próprias de 139 (manga, escolta, rolo, levantar, mesa)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/144-mateus20-vinha
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-190); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 29.0 29.4 cortado
citado 0 0.6 citado
antebracoX 29.0 29.4 EM X
bracosX 29.0 29.4 BRAÇOS EM X
quadril 29.0 29.6 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 29.0 29.4 fala(
brilho 29.1 29.8 brilho
brilhoCorte 7.8 8.3 BRILHO salta
cabecaFora 29.0 29.4 cabeça fora
fatia 29.0 29.5 FATIA
cabecas 29.0 29.5 CABEÇAS DESENHADAS
translucido 29.0 29.5 TRANSLÚCIDO
tinge 29.5 30.1 COR DO ROSTO de dono
tingeCorte 53.4 53.8 COR DO ROSTO de dono
jumpCut 53.4 53.8 JUMP CUT
exprCorte 53.4 53.8 EXPRESSÃO de dono salta no corte
olhosCorte 53.4 53.8 OLHOS de dono
olhoCorte 53.4 53.8 OLHO DESENHADO de dono
poseSalta 53.2 53.8 ERGUIDA cai
maoBarba 29.3 29.7 própria cabeça
maoBarbaAberto 29.0 29.5 de dono a 3.0% do contorno
maoMeio 29.0 29.7 no meio
brilhoLonge 29.0 29.4 longe dele
bordaObj 6.6 7.0 5% da borda
sentado 29.0 29.4 SENTADO
ajoelhadoFora 29.0 29.4 AJOELHADO fora
luzFrente 29.0 29.4 LUZ NA FRENTE
raiva 29.0 29.4 raiva
figuraLuz 29.0 29.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 29.0 29.4 apontado
poseSalta61 53.2 53.8 ERGUIDA cai
jumpCut14 53.4 53.8 JUMP CUT
jumpCutAngulo 53.4 53.8 mesmo ângulo
jumpCutAnguloLimite 53.4 53.8 mesmo ângulo
moedaCortada 6.6 7.0 OBJETO a moeda 0 a -
arestaCenario 29.0 29.4 ARESTA de cenário
arestaDentro 29.0 29.4 ARESTA de cenário vertical
arestaMeioEscondida 29.0 29.4 ARESTA de cenário vertical
arestaHorizontal 29.0 29.4 ARESTA de cenário horizontal
poseSaltaBaixa 53.2 53.8 POSE salta
lamparina 29.0 29.4 LAMPARINA
k3MoedaLimite 6.6 7.0 OBJETO a moeda 0 a 4.99%
maoPeito 29.0 29.4 MÃO NO PEITO de dono
maoPeitoLimite 29.0 29.4 MÃO NO PEITO de dono
bracoMenor 29.0 29.4 BRAÇO em "<"
bracoMenorLimite 29.0 29.4 BRAÇO em "<"
copaCabeca 29.0 29.4 COPA de arbusto atrás da cabeça de dono
copaCabecaLimite 29.0 29.4 COPA de arbusto atrás da cabeça de dono
maoSalta 29.2 29.6 SALTA
maoSaltaLimite 29.2 29.6 SALTA
bracosW 29.0 29.4 BRAÇOS EM W
bracosWLimite 29.0 29.4 BRAÇOS EM W
punhosW 29.0 29.4 PUNHOS ALTOS EM W
punhosWLimite 29.2 29.5 PUNHOS ALTOS EM W
punhosJuntos 29.0 29.4 PUNHOS JUNTOS
punhosJuntosLimite 29.0 29.4 PUNHOS JUNTOS
darOmbros 29.0 29.4 palma para cima no QUADRIL
darOmbrosLimite 29.0 29.4 palma para cima no QUADRIL
darOmbros2Limite 29.0 29.4 DUAS palmas
maosDadas 31.2 31.6 de mãos dadas
quietoFala 11.7 12.1 QUIETO: b1 fala
quietoMaoLimite 11.7 12.1 QUIETO: b1 com a mão erguida
quietoOlharLimite 11.7 12.1 QUIETO: b1 não desvia o olhar
quietoCabecaLimite 11.7 12.1 QUIETO: a cabeça de b1 não vira para longe
quietoQueixoLimite 11.7 12.1 QUIETO: b1 sem baixar o rosto (queixo 0.15
naoCinto 29.2 29.7 PALMA DO NÃO no CINTO: dono
naoCintoLimite 29.2 29.7 PALMA DO NÃO no CINTO: dono com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 29.0 29.4 GLOW COM BORDA DURA
glowDuroLimite 29.0 29.4 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaQueixa 46.0 46.4 RAIVA no rosto de a1
solCinza 27.0 27.4 PÔR DO SOL
solLimite 27.0 27.4 PÔR DO SOL sem cor quente: R − B 39
apertoLonge 9.0 9.4 APERTO SEM CONTATO: a mão de dono
apertoLimite 9.0 9.4 APERTO SEM CONTATO: a mão de dono a 3.01%
apertoAlto 9.0 9.4 APERTO fora do peito: a mão de dono em v 420
apertoAltoLimite 9.0 9.4 APERTO fora do peito: a mão de dono em v 489.9
mandaSemPalma 19.95 20.25 MANDA: dono sem a palma aberta
mandaPerto 19.95 20.25 MANDA: a mão de dono só
mandaPertoLimite 19.95 20.25 MANDA: a mão de dono só 119.9 unidades
mandaBaixa 19.95 20.25 MANDA: a mão de dono baixa (v 620
mandaBaixaLimite 19.95 20.25 MANDA: a mão de dono baixa (v 560.1
pagaLonge 40.9 41.3 PAGA LONGE DA MÃO: a mão de adm
pagaLimite 40.9 41.3 PAGA LONGE DA MÃO: a mão de adm a 3.01%
queixaPunho 46.0 46.4 QUEIXA: a1 sem a palma aberta
queixaAlta 46.0 46.4 QUEIXA: a palma de a1 fora do peito (v 430
queixaAltaLimite 46.0 46.4 QUEIXA: a palma de a1 fora do peito (v 489.9
queixaRiso 46.0 46.4 QUEIXA: o rosto de a1 lê alegre
queixaNeutra 46.0 46.4 QUEIXA: o rosto de a1 lê neutro
donoSorri 60.0 60.4 EXPRESSÃO do dono proibida ('serenoSorri'
donoFecha 60.0 60.4 EXPRESSÃO do dono proibida ('sereno'
donoAlegre 54.0 54.4 EXPRESSÃO do dono proibida ('alegre'
peleDupla 29.0 29.4 PELE: a dupla b1/b2 com a pele parecida (Δ 0.00
peleDuplaLimite 29.0 29.4 PELE: a dupla b1/b2 com a pele parecida (Δ 39.
peleQueixa 29.0 29.4 PELE de a1 (quem reclama) mais escura
peleQueixaLimite 29.0 29.4 PELE de a1 (quem reclama) mais escura que a média dos trabalhadores (-0.
horaErrada 29.0 29.4 HORA errada no plano 12 voces: 'nove'
horaSem 29.0 29.4 HORA: o plano 12 voces sem hora
horaCeu 29.0 29.4 HORA: o céu do plano 12 voces trocado
horaCeuLimite 29.0 29.4 HORA: o céu do plano 12 voces trocado depois da hora 'cinco' (Δ 0.010
moedaSolta 42.0 42.4 MOEDA SOLTA: a moeda de e1
moedaSoltaLimite 42.0 42.4 MOEDA SOLTA: a moeda de e1 a 2.001
paga2Longe 43.7 43.9 PAGA LONGE DA MÃO: a mão de adm
paga2Limite 43.7 43.9 PAGA LONGE DA MÃO: a mão de adm a 3.01%
filaLonge 37.6 38.0 FILA: a1 a
filaLimite 37.6 38.0 FILA: a1 a 1.301 m
filaCurtaLimite 37.6 38.0 FILA: a1 a 0.899 m
filaFora 37.6 38.0 FILA: a1 não está inteiro
filaOrdem 37.6 38.0 FILA fora de ordem
queixaPerplexo 46.0 46.4 QUEIXA: o rosto de a1 lê duvida
queixaPerto 46.0 46.4 QUEIXA: a palma de a1 só
queixaPertoLimite 46.0 46.4 QUEIXA: a palma de a1 só 119.9
apontaAlta 47.4 47.8 APONTA: a palma de a1 a
apontaHorizLimite 47.4 47.8 APONTA: a palma de a1 a 30.1
apontaLinhaLimite 47.4 47.8 APONTA: a mão de a1 a 30.1
grupoSemMoeda 62.0 62.4 GRUPO SEM MOEDA: e1 com a mão vazia
grupoPalmaFechada 62.0 62.4 GRUPO SEM MOEDA: e1 com a palma fechada
grupoMoedaLimite 62.0 62.4 GRUPO SEM MOEDA: a moeda mais perto de e1 a 2.001
L
# [rev · regra 140] o mesmo punho do LIMITE com 6 quadros: NÃO pode acusar a N2 (a conta não dobra)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H naoCinto6 29.2 29.7 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "CINTO" | cut -c1-170); echo "naoCinto6 (precisa PASSAR) => ${r:-passou (ok)}"
