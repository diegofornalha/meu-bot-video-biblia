# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). [159] Os herdados de 128/133/137/139/148/150
#   REMAPEADOS para os planos da 159 (DANIEL SOZINHO no 02, o corpo parado; o corte com a MESMA pessoa dos dois lados: 01 → 02, Daniel, 2,90 s; o contraluz e a luz
#   que cresce no 32; o glow duro e as mãos dadas no 24 (Daniel e o encarregado); a E9 no REI (06 e 34); a VC no 24; a OL no rei do 36; o "você" de Daniel no 25; o
#   PARAÍSO na coluna de Deus do 31); os [159] no fim (cada regra nova com o caso que falha e o caso no LIMITE EXATO). Retirados por falta de cena (além dos da 150):
#   a ZOMBARIA (ZB), o ACOLHIDO (AC) e o rosto indignado da VC (nenhum _vira150 desta história pede rosto) e o SOFRIMENTO SF (só mede o elenco da 150; aqui a RB) — as regras ficam na AUDIT, sem cena
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/159-daniel-banquete $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 4.4 4.8 cortado
citado 0 0.6 citado
antebracoX 4.4 4.8 EM X
bracosX 4.4 4.8 BRAÇOS EM X
quadril 4.4 5.0 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 4.4 4.8 fala(
brilho 4.2 5.0 brilho
brilhoCorte 7.15 7.6 BRILHO salta
cabecaFora 4.4 4.8 cabeça fora
fatia 4.4 4.9 FATIA
cabecas 4.4 4.9 CABEÇAS DESENHADAS
translucido 4.4 4.9 TRANSLÚCIDO
tinge 4.2 4.8 COR DO ROSTO de daniel
tingeCorte 2.7 3.1 COR DO ROSTO de daniel
jumpCut 2.7 3.1 JUMP CUT
exprCorte 2.7 3.1 EXPRESSÃO
olhosCorte 2.7 3.1 OLHOS de daniel
olhoCorte 2.7 3.1 OLHO DESENHADO de daniel
poseSalta 2.5 3.1 ERGUIDA cai
maoBarba 4.4 4.8 própria cabeça
maoBarbaAberto 4.4 4.9 de daniel a 3.0% do contorno
maoMeio 4.4 5.1 no meio
brilhoLonge 84.0 84.4 longe dele
sentado 4.4 4.8 SENTADO
ajoelhadoFora 4.4 4.8 AJOELHADO fora
luzFrente 84.0 84.4 LUZ NA FRENTE
raiva 4.4 4.8 raiva
figuraLuz 4.4 4.8 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 4.4 4.8 apontado
poseSalta61 2.5 3.1 ERGUIDA cai
jumpCut14 2.7 3.1 JUMP CUT
jumpCutAngulo 2.7 3.1 mesmo ângulo
jumpCutAnguloLimite 2.7 3.1 mesmo ângulo
arestaCenario 4.4 4.8 ARESTA de cenário
arestaDentro 4.4 4.8 ARESTA de cenário vertical
arestaMeioEscondida 4.4 4.8 ARESTA de cenário vertical
arestaHorizontal 4.4 4.8 ARESTA de cenário horizontal
poseSaltaBaixa 2.5 3.1 POSE salta
maoPeito 4.4 4.8 MÃO NO PEITO de daniel
maoPeitoLimite 4.4 4.8 MÃO NO PEITO de daniel
bracoMenor 4.4 4.8 BRAÇO em "<"
bracoMenorLimite 4.4 4.8 BRAÇO em "<"
copaCabeca 3.0 3.4 COPA de arbusto atrás da cabeça de daniel
copaCabecaLimite 3.0 3.4 COPA de arbusto atrás da cabeça de daniel
maoSalta 4.3 4.7 SALTA
maoSaltaLimite 4.3 4.7 SALTA
bracosW 4.4 4.8 BRAÇOS EM W
bracosWLimite 4.4 4.8 BRAÇOS EM W
punhosW 4.4 4.8 PUNHOS ALTOS EM W
punhosWLimite 4.3 4.6 PUNHOS ALTOS EM W
punhosJuntos 4.4 4.8 PUNHOS JUNTOS
punhosJuntosLimite 4.4 4.8 PUNHOS JUNTOS
darOmbros 4.4 4.8 palma para cima no QUADRIL
darOmbrosLimite 4.4 4.8 palma para cima no QUADRIL
darOmbros2Limite 4.4 4.8 DUAS palmas
maosDadas 59.6 60.0 de mãos dadas
glowChao 84.0 84.2 GLOW CORTADO NO CHÃO
glowChaoLimite 84.0 84.2 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 4.4 4.9 PALMA DO NÃO no CINTO: daniel
naoCintoLimite 4.25 4.9 PALMA DO NÃO no CINTO: daniel com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 59.0 59.4 GLOW COM BORDA DURA
glowDuroLimite 59.0 59.4 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 13.0 13.4 RAIVA no rosto de aspenaz
peleServo 4.4 4.8 PELE de servo fora da faixa
peleServoLimite 4.4 4.8 PELE de servo fora da faixa (-30.
jesusSorri 13.0 13.4 EXPRESSÃO de rei proibida
jesusCalmo 88.2 88.6 EXPRESSÃO de rei proibida
naoOi 4.4 4.6 PALMA "OI": a palma de pé de daniel
naoOiLimite 4.4 4.6 PALMA "OI": a palma de pé de daniel 30.0
cruzaOutro 4.4 4.8 BRAÇOS CRUZADOS em daniel
peleSac 3.0 3.4 PELE de sac fora da faixa
peleSacLimite 3.0 3.4 PELE de sac fora da faixa (-30.
grupoEscuro 3.0 3.4 PELE: os humildes
grupoEscuroLimite 3.0 3.4 PELE: os humildes 10.
grupoClaro 3.0 3.4 mais escuro que o grupo familia
grupoClaroLimite 3.0 3.4 mais escuro que o grupo familia
semSacEscuro 3.0 3.4 nenhum sacerdote abaixo
semSacEscuroLimite 3.0 3.4 nenhum sacerdote abaixo
semHumClaro 3.0 3.4 nenhum humilde acima
semHumClaroLimite 3.0 3.4 nenhum humilde acima
luzMenteFraca 84.0 84.4 LUZ atrás de daniel fraca
luzMenteLimite 84.0 84.4 LUZ atrás de daniel fraca
peleMau 4.4 4.6 PELE de mau fora da faixa
peleMauLimite 4.4 4.6 PELE de mau fora da faixa (-30.
viraNao 58.7 59.8 VIRA A CARA: daniel não vira para o alvo
viraLimite 58.7 59.8 VIRA A CARA: daniel não vira para o alvo (look·dir 0.299
viraJa 58.7 59.8 VIRA A CARA: daniel já começa olhando
viraJaLimite 58.7 59.8 VIRA A CARA: daniel já começa olhando para o lado do alvo (look·dir 0.001
olhaNao 92.3 93.12 OLHA: rei não vira para o alvo
olhaLimite 92.3 93.12 OLHA: rei não vira para o alvo (look·dir 0.299
olhaJaLimite 92.3 93.12 OLHA: rei já começa olhando para o lado do alvo (look·dir 0.001
tuDentro 62.2 62.4 VOCÊ: a palma de daniel não sai para o lado
tuLimite 62.2 62.4 VOCÊ: a palma de daniel não sai para o lado (o punho 29.99
tuSemConcha 62.2 62.4 VOCÊ: daniel sem a palma em concha
tuLado 62.2 62.4 VOCÊ: a palma de daniel vai para o lado OPOSTO
paraisoDisco 79.0 79.2 peça de luz REDONDA
paraisoCorpo 79.0 79.2 PARAÍSO: luz no corpo de daniel
paraisoFalta 79.0 79.2 coluna incompleta (11 de 12
paraisoAlta 79.0 79.2 não encosta no chão
paraisoAltaLimite 79.0 79.2 não encosta no chão (base a 0.100
paraisoDentro 79.0 79.2 nasce DENTRO do quadro
paraisoDentroLimite 79.0 79.2 nasce DENTRO do quadro (topo em 0.99
paraisoFora 79.0 79.2 daniel fora da parte cheia
paraisoForaLimite 79.0 79.2 daniel fora da parte cheia da luz (0.600
paraisoFraca 79.0 79.2 a luz fraca à frente
paraisoFracaLimite 79.0 79.2 a luz fraca à frente de
paraisoSemPoca 79.0 79.2 PARAÍSO: a poça não está no chão
mudaPouco 82.2 83.6 MUDA: a luz atrás de daniel cresce só
mudaLimite 82.2 83.6 MUDA: a luz atrás de daniel cresce só 7.
pelePerde 3.0 3.4 PELE: quem fica pior
pelePerdeLimite 3.0 3.4 PELE: quem fica pior (outros e magos) -10.
peleBab 3.0 3.4 PELE: babilônios e judeus
peleBabLimite 3.0 3.4 PELE: babilônios e judeus a -10.
cercoCartao 5.5 5.9 CERCO: o cartão de jovem1
cercoLado 7.15 7.33 CERCO: tendas de um lado só (0 à esquerda
cercoLadoLimite 7.15 7.33 CERCO: tendas de um lado só (1 à esquerda
cercoBaixa 7.15 7.33 CERCO: tenda ainda não está de pé
cercoBaixaLimite 7.15 7.33 CERCO: tenda ainda não está de pé
vinhoTonto 48.5 48.9 VINHO: rosto de embriaguez em daniel
bandejaAlta 74.0 74.4 VINHO: a bandeja com a taça sobe
bandejaLimite 74.0 74.4 VINHO: a bandeja com a taça sobe à linha dos ombros de guarda (v 455.0
nomeNaoOlha 39.6 40.2 NOME: hananias não olha para aspenaz
nomeOlhaLimite 39.6 40.2 NOME: hananias não olha para aspenaz (look·dir 0.299
nomeLado 39.6 40.2 NOME: a palma de aspenaz vai para o lado OPOSTO
nomeFora 39.6 40.2 NOME: hananias fora do quadro
comparaMeio 65.3 66.7 COMPARA: guarda não olha para os quatro no meio
comparaMeioLimite 65.3 66.7 COMPARA: guarda não olha para os quatro no meio (look -0.299
comparaFim 65.3 66.7 COMPARA: guarda não olha para os outros no fim
comparaFimLimite 65.3 66.7 COMPARA: guarda não olha para os outros no fim (look 0.299
robustoSerio 69.8 70.2 ROBUSTO: daniel sem o sorriso
robustoErgueLimite 69.8 70.2 ROBUSTO: daniel sem o rosto erguido (ergue 0.000
robustoInchado 69.8 70.2 ROBUSTO com EXAGERO: o cartão de daniel
robustoInchadoLimite 69.8 70.2 ROBUSTO com EXAGERO: o cartão de daniel com escala 1.0501
robustoOutroSorri 71.5 71.9 ROBUSTO: jovem1 (o que fica pior) sorrindo
robustoOutroChora 71.5 71.9 ROBUSTO com EXAGERO: jovem1 com rosto de sofrimento
tesouroFigura 11.0 11.4 TESOURO: a figura de mago1
vinhoCansado 71.5 71.9 VINHO: rosto de embriaguez em jovem1 ('tired')
objBorda 48.5 48.9 OBJETO DO VERBO a comida e o vinho a menos de 5% da borda
objBordaLimite 20.0 20.4 OBJETO DO VERBO as tábuas e os rolos a menos de 5% da borda (x
teleporte 38.8 39.1 TELEPORTE de aspenaz no corte 14 beltesazar → 15 sadraque
teleporteLimite 38.8 39.1 TELEPORTE de aspenaz no corte 14 beltesazar → 15 sadraque (mesmo ângulo Δ 0.0° < 15°, mesmo tamanho Δ 0.6% < 15%, muda 10.00
L
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/159-daniel-banquete naoCinto6 4.25 4.9 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
