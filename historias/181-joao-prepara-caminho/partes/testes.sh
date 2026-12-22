# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). [181] Os herdados de 099…152 REMAPEADOS para os planos da 181
#   (o corpo: JOÃO SOZINHO no 14, 31,30–33,60, de perto; o corte com a MESMA pessoa no MESMO lugar: 20 → 21, João em J20, 45,40 s; o corte 04 → 05 para o brilho; o glow no
#   chão no 10; o "aponta" no 19; as mãos dadas no 18; a moldura da profecia no 06); os [181] no fim (cada regra nova com o caso grosseiro e o caso no LIMITE EXATO).
#   Retirados com a auditoria152 (o cego, o peixe, o anjo, o jarro, o fel, o cachorro, o casal, a luz de Rafael): as regras eram da história de Tobias.
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/181-joao-prepara-caminho $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 32.0 32.4 cortado
citado 0 0.6 citado
antebracoX 32.0 32.4 EM X
bracosX 32.0 32.4 BRAÇOS EM X
quadril 32.0 32.6 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 32.0 32.4 fala(
brilho 31.8 32.6 brilho
brilhoCorte 8.3 8.9 BRILHO salta
cabecaFora 32.0 32.4 cabeça fora
fatia 32.0 32.5 FATIA
cabecas 32.0 32.5 CABEÇAS DESENHADAS
translucido 32.0 32.5 TRANSLÚCIDO
tinge 31.8 32.4 COR DO ROSTO de joao
tingeCorte 45.2 45.6 COR DO ROSTO de joao
jumpCut 45.2 45.6 JUMP CUT
exprCorte 45.2 45.6 EXPRESSÃO
olhosCorte 45.2 45.6 OLHOS de joao
olhoCorte 45.2 45.6 OLHO DESENHADO de joao
poseSalta 45.0 45.6 ERGUIDA cai
maoBarba 32.0 32.4 própria cabeça
maoBarbaAberto 32.0 32.5 de joao a 3.0% do contorno
maoMeio 32.0 32.7 no meio
brilhoLonge 32.0 32.4 longe dele
sentado 32.0 32.4 SENTADO
ajoelhadoFora 32.0 32.4 AJOELHADO fora
luzFrente 32.0 32.4 LUZ NA FRENTE
raiva 32.0 32.4 raiva
figuraLuz 32.0 32.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 32.0 32.4 apontado
poseSalta61 45.0 45.6 ERGUIDA cai
jumpCut14 45.2 45.6 JUMP CUT
jumpCutAngulo 45.2 45.6 mesmo ângulo
jumpCutAnguloLimite 45.2 45.6 mesmo ângulo
arestaCenario 32.0 32.4 ARESTA de cenário
arestaDentro 32.0 32.4 ARESTA de cenário vertical
arestaMeioEscondida 32.0 32.4 ARESTA de cenário vertical
arestaHorizontal 32.0 32.4 ARESTA de cenário horizontal
poseSaltaBaixa 45.0 45.6 POSE salta
lamparina 32.0 32.4 LAMPARINA
maoPeito 32.0 32.4 MÃO NO PEITO de joao
maoPeitoLimite 32.0 32.4 MÃO NO PEITO de joao
bracoMenor 32.0 32.4 BRAÇO em "<"
bracoMenorLimite 32.0 32.4 BRAÇO em "<"
copaCabeca 32.0 32.4 COPA de arbusto atrás da cabeça de joao
copaCabecaLimite 32.0 32.4 COPA de arbusto atrás da cabeça de joao
maoSalta 31.9 32.3 SALTA
maoSaltaLimite 31.9 32.3 SALTA
bracosW 32.0 32.4 BRAÇOS EM W
bracosWLimite 32.0 32.4 BRAÇOS EM W
punhosW 32.0 32.4 PUNHOS ALTOS EM W
punhosWLimite 31.9 32.2 PUNHOS ALTOS EM W
punhosJuntos 32.0 32.4 PUNHOS JUNTOS
punhosJuntosLimite 32.0 32.4 PUNHOS JUNTOS
darOmbros 32.0 32.4 palma para cima no QUADRIL
darOmbrosLimite 32.0 32.4 palma para cima no QUADRIL
darOmbros2Limite 32.0 32.4 DUAS palmas
maosDadas 39.6 40.0 de mãos dadas
glowChao 23.0 23.2 GLOW CORTADO NO CHÃO
glowChaoLimite 23.0 23.2 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 32.0 32.5 PALMA DO NÃO no CINTO: joao com a palma aberta
naoCintoLimite 31.85 32.5 PALMA DO NÃO no CINTO: joao com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 0.5 0.9 GLOW COM BORDA DURA
glowDuroLimite 0.5 0.9 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 32.0 32.4 RAIVA no rosto de joao
peleServo 32.0 32.4 PELE de servo fora da faixa
peleServoLimite 32.0 32.4 PELE de servo fora da faixa (-30.
apontaAlto 41.5 41.9 APONTA:
apontaLimite 41.5 41.9 APONTA: o braço de joao a 30° da horizontal (> 30°
naoOi 32.0 32.2 PALMA "OI": a palma de pé de joao
naoOiLimite 32.0 32.2 PALMA "OI": a palma de pé de joao 30.0
jesusMoldura 11.5 11.9 jesus DENTRO da moldura
aguaOlhos 20.95 21.15 OLHOS de fiel na água
aguaOlhosLimite 20.95 21.15 OLHOS de fiel na água (-0.01 cm
maoSolta 20.6 21.0 BATISMO: a mão de João
maoSoltaLimite 20.6 20.8 a 3.01% das costas
entraRaso 31.2 31.3 ENTRANDO NA ÁGUA: homem
entraLimite 31.2 31.3 y -0.3999
luzFraca 53.1 53.4 LUZ DO ESPÍRITO fraca
luzLimite 53.1 53.2 LUZ DO ESPÍRITO fraca: só +39.
caminhoParado 6.9 8.62 CAMINHO que se endireita anda só 0.00%
caminhoLimite 6.9 8.62 anda só 14.99%
pedraMeio 8.5 8.62 PEDRA no meio da estrada
pedraLimite 8.5 8.62 -0.01 cm para dentro
cameloFora 34.8 35.2 o CAMELO cortado
cameloLimite 34.8 35.0 ..1.0001
favoSolto 38.4 38.8 FAVO solto
favoLimite 38.4 38.6 a 2.51% dele
L
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/181-joao-prepara-caminho naoCinto6 31.85 32.5 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
