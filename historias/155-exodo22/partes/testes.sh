# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os herdados de 128/133/137/139/148 REMAPEADOS para os planos
#   da 155 (o corpo sozinho: o RICO no 13; o corte com a MESMA pessoa: [rev 3] 17 → 18, o jovem, 40,22 s (o 12 e o 13 viraram um plano só); a luz atrás de alguém: a viúva no 16 e no 11; o "não" de cabeça: o jovem no 19;
#   dois lado a lado: o estrangeiro e o jovem no 06; a moldura: o 05; a copa: povo1 no 02); os [155] no fim (cada regra nova com o caso no LIMITE EXATO). Retirados por falta de
#   cena: AL (apontar longe), E9 (Jesus), o "não acreditaram" de 148, e as regras de 148 (VA/NV/AR/LZ/GR) — sem vinha, família nem Reino nesta história
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/155-exodo22 $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 27.0 27.4 cortado
citado 0 0.6 citado
antebracoX 27.0 27.4 EM X
bracosX 27.0 27.4 BRAÇOS EM X
quadril 27.0 27.6 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 27.0 27.4 fala(
brilho 26.8 27.6 brilho
brilhoCorte 9.0 9.5 BRILHO salta
cabecaFora 27.0 27.4 cabeça fora
fatia 27.0 27.5 FATIA
cabecas 27.0 27.5 CABEÇAS DESENHADAS
translucido 27.0 27.5 TRANSLÚCIDO
tinge 26.8 27.4 COR DO ROSTO de rico
tingeCorte 40.0 40.4 COR DO ROSTO de jovem
jumpCut 40.0 40.4 JUMP CUT
exprCorte 40.0 40.4 EXPRESSÃO
olhosCorte 40.0 40.4 OLHOS de jovem
olhoCorte 40.0 40.4 OLHO DESENHADO de jovem
poseSalta 39.8 40.4 ERGUIDA cai
maoBarba 27.0 27.4 própria cabeça
maoBarbaAberto 27.0 27.5 de rico a 3.0% do contorno
maoMeio 27.0 27.7 no meio
brilhoLonge 35.0 35.4 longe dele
sentado 27.0 27.4 SENTADO
ajoelhadoFora 27.0 27.4 AJOELHADO fora
luzFrente 35.0 35.4 LUZ NA FRENTE
raiva 27.0 27.4 raiva
figuraLuz 27.0 27.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 27.0 27.4 apontado
poseSalta61 39.8 40.4 ERGUIDA cai
jumpCut14 40.0 40.4 JUMP CUT
jumpCutAngulo 40.0 40.4 mesmo ângulo
jumpCutAnguloLimite 40.0 40.4 mesmo ângulo
arestaCenario 27.0 27.4 ARESTA de cenário
arestaDentro 27.0 27.4 ARESTA de cenário vertical
arestaMeioEscondida 27.0 27.4 ARESTA de cenário vertical
arestaHorizontal 27.0 27.4 ARESTA de cenário horizontal
poseSaltaBaixa 39.8 40.4 POSE salta
lamparina 27.0 27.4 LAMPARINA
maoPeito 27.0 27.4 MÃO NO PEITO de rico
maoPeitoLimite 27.0 27.4 MÃO NO PEITO de rico
bracoMenor 27.0 27.4 BRAÇO em "<"
bracoMenorLimite 27.0 27.4 BRAÇO em "<"
copaCabeca 3.0 3.4 COPA de arbusto atrás da cabeça de povo1
copaCabecaLimite 3.0 3.4 COPA de arbusto atrás da cabeça de povo1
maoSalta 26.9 27.3 SALTA
maoSaltaLimite 26.9 27.3 SALTA
bracosW 27.0 27.4 BRAÇOS EM W
bracosWLimite 27.0 27.4 BRAÇOS EM W
punhosW 27.0 27.4 PUNHOS ALTOS EM W
punhosWLimite 26.9 27.2 PUNHOS ALTOS EM W
punhosJuntos 27.0 27.4 PUNHOS JUNTOS
punhosJuntosLimite 27.0 27.4 PUNHOS JUNTOS
darOmbros 27.0 27.4 palma para cima no QUADRIL
darOmbrosLimite 27.0 27.4 palma para cima no QUADRIL
darOmbros2Limite 27.0 27.4 DUAS palmas
maosDadas 15.0 15.4 de mãos dadas
glowChao 23.9 24.1 GLOW CORTADO NO CHÃO
glowChaoLimite 23.9 24.1 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 44.35 45.0 PALMA DO NÃO no CINTO: jovem
naoCintoLimite 44.2 45.0 PALMA DO NÃO no CINTO: jovem com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 43.0 43.4 GLOW COM BORDA DURA
glowDuroLimite 43.0 43.4 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 44.0 44.4 RAIVA no rosto de jovem
peleServo 27.0 27.4 PELE de servo fora da faixa
peleServoLimite 27.0 27.4 PELE de servo fora da faixa (-30.
naoOi 44.35 44.55 PALMA "OI": a palma de pé de jovem
naoOiLimite 44.35 44.55 PALMA "OI": a palma de pé de jovem 30.0
naoSemNega 44.3 45.35 NÃO sem a negação de cabeça: jovem (nega máx. 0.00
naoNegaLimite 44.3 45.35 NÃO sem a negação de cabeça: jovem (nega máx. 7.99
naoTrocaLimite 44.3 45.35 , 1 trocas de lado
naoErguida 44.3 45.35 NÃO com a mão direita de jovem ERGUIDA (v 500.0
naoErguidaLimite 44.3 45.35 NÃO com a mão direita de jovem ERGUIDA (v 559.9
jesusMoldura 12.5 12.9 jesus DENTRO da moldura
lideraFrente 0.5 0.9 LIDERAR: povo1
lideraLimite 0.5 0.9 LIDERAR: povo1 não fica ATRÁS de Moisés no passo (4.99%
acolheSemPalma 9.27 11.73 ACOLHE: a palma de jovem
acolheLimite 9.27 11.73 ACOLHE: estr só anda 9.99%
clamaErgueLimite 22.45 22.78 CLAMAR: viuva sem o rosto erguido (ergue 0.2499
clamaSemOra 22.45 22.78 CLAMAR: viuva sem as mãos postas
clamaJaErguido 21.68 21.75 CLAMAR: viuva já começa com o rosto erguido
colunaAlta 8.6 9.0 COLUNA de luz não encosta no chão
colunaAltaLimite 8.6 9.0 COLUNA de luz não encosta no chão (base a 0.1001
colunaDentro 8.6 9.0 COLUNA de luz nasce DENTRO do quadro
colunaDentroLimite 8.6 9.0 COLUNA de luz nasce DENTRO do quadro (topo em 0.99
colunaFrente 8.6 9.0 COLUNA de luz na FRENTE de moises
colunaSemPoca 8.6 9.0 COLUNA de luz sem a POÇA
luzForaPoca 8.6 9.0 LUZ: moises fora da poça
luzForaPocaLimite 8.6 9.0 LUZ: moises fora da poça de luz que o toca (1.0001
luzOutro 8.6 9.0 LUZ em povo1, que não a recebe
iraSemNuvem 31.0 31.4 IRA: a nuvem escura não está no quadro
iraLonge 31.0 31.4 IRA: a nuvem longe do rico
iraLimite 31.0 31.4 IRA: a nuvem longe do rico
iraOutro 31.0 31.4 IRA: viuva no quadro da nuvem
iraEscondida 31.0 31.4 IRA: a nuvem escondida
outroSemNuvem 35.0 35.4 OUTRO LADO: a nuvem do rico não está
outroLimite 35.0 35.4 OUTRO LADO: a nuvem não fica do lado de lá
devolveTarde 50.2 50.72 DEVOLVE: o manto ainda com jovem
devolveLimite 50.2 50.3 DEVOLVE: o manto ainda com jovem
devolveSemSol 49.0 49.4 DEVOLVE: o manto volta fora do pôr do sol
catreSentado 52.0 52.4 CATRE: não deitou (tronco -1.3999
catreDescoberto 52.2 52.6 CATRE: o manto não cobre o corpo até o peito (cob 0.9899
catreAcordado 53.85 54.2 CATRE: não dorme
catreJaDeitado 50.75 51.0 CATRE: ele já começa deitado
mantoPequeno 46.0 46.4 MANTO pequeno
mantoLimite 46.0 46.4 MANTO pequeno: 5.99%
peleRico 21.0 21.4 PELE de rico fora da faixa
peleRicoLimite 21.0 21.4 PELE de rico fora da faixa (-30.
cruzaSorri 21.0 21.4 BRAÇOS CRUZADOS com sorriso ou olhos fechados em rico
cruzaOutro 21.0 21.4 BRAÇOS CRUZADOS em viuva
luzMenteFraca 35.0 35.4 LUZ atrás de viuva fraca
luzMenteLimite 35.0 35.4 LUZ atrás de viuva fraca: só +39.
pocaFraca 24.0 24.2 POÇA de luz fraca na frente dos pés
pocaFracaLimite 24.0 24.2 só +39.
iraPequena 24.65 24.8 IRA: a nuvem só cobre
iraAreaLimite 24.65 24.8 IRA: a nuvem só cobre 14.9
iraCortada 24.65 24.8 IRA: a nuvem CORTADA
iraCortadaLimite 24.65 24.8 IRA: a nuvem CORTADA pela borda (-0.01%
iraTardeLimite 24.6 24.8 IRA: a nuvem só cobre 0.00%
casaPequena 27.0 27.2 CASA DO RICO pequena
casaAreaLimite 27.0 27.2 CASA DO RICO pequena: 14.9
casaCortada 33.0 33.2 CASA DO RICO cortada
casaBordaLimite 33.0 33.2 CASA DO RICO cortada ou a 4.99%
casaNaRua 35.0 35.2 CASA DO RICO no quadro de viuva
avessoParado 33.5 33.7 AVESSO: a ponta do toldo
avessoLimite 33.5 33.7 AVESSO: a ponta do toldo da casa do rico só se move 14.9
chuvaFraca 27.0 27.2 CHUVA sem contraste
chuvaFracaLimite 27.0 27.2 CHUVA sem contraste: +39.
chuvaCabeca 27.0 27.2 CHUVA sobre a cabeça de rico
chuvaCabecaLimite 27.0 27.2 CHUVA sobre a cabeça de rico
L
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro); o manto com o jovem só ANTES do limite (devolveAntes) NÃO pode acusar
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/155-exodo22 naoCinto6 44.2 45.0 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/155-exodo22 devolveAntes 49.9 50.72 2>&1 | grep -c "DEVOLVE: o manto ainda"); echo "devolveAntes (precisa 0) => $r"
# [155 rev 1] sem a nuvem só ANTES de "ira" (iraAntes) NÃO pode acusar
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/155-exodo22 iraAntes 24.3 24.67 2>&1 | grep -c "IRA: a nuvem"); echo "iraAntes (precisa 0) => $r"
