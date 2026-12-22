# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). [158] Os herdados de 099…159 REMAPEADOS para os planos da 158
#   (JUDAS SOZINHO de perto no 24, o corpo parado; o corte com a MESMA pessoa: 23 → 24, Judas, 53,76 s; o corte de brilho no 24 → 25; a E9 em JESUS no 25 e no 10; a R1 em
#   Tiago no 13; o G2 no chão do morro no 07; o L5 no 23; as mãos dadas no 30 (Pedro e Jesus); a VC no 08 (Jesus vira para os discípulos); a OL no 14; o "você" no 15; o TP
#   no corte 14 → 15); os [158] no fim (cada regra nova com o caso que falha e o caso no LIMITE EXATO). Retirados por falta de cena (além dos já retirados na 150/159): a LUZ da
#   mente (L1: nenhuma luz atrás de alguém), o PARAÍSO (PZ), o "muda tudo" (MD), o cerco (CT), a bandeja (VN), o nome de Aspenaz (TR da 159), "compara" (CP), "robustos" (RB),
#   o objeto do verbo (OB: ninguém segura objeto nesta história) e o tesouro (TS) — as regras ficam na AUDIT, sem cena
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/158-escolha-doze $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 54.6 55.0 cortado
citado 52.4 53.0 citado
antebracoX 55.26 55.66 EM X
bracosX 55.26 55.66 BRAÇOS EM X
quadril 55.26 55.86 QUADRIL
piscaChave 52.9 53.1 PISCA
fala 55.26 55.66 fala(
brilho 55.06 55.86 brilho
brilhoCorte 56.37 56.82 BRILHO salta
cabecaFora 55.26 55.66 cabeça fora
fatia 55.26 55.76 FATIA
cabecas 55.26 55.76 CABEÇAS DESENHADAS
translucido 55.26 55.76 TRANSLÚCIDO
tinge 55.06 55.66 COR DO ROSTO de judasI
tingeCorte 53.56 53.96 COR DO ROSTO de judasI
jumpCut 53.56 53.96 JUMP CUT
exprCorte 53.56 53.96 EXPRESSÃO
olhosCorte 53.56 53.96 OLHOS de judasI
olhoCorte 53.56 53.96 OLHO DESENHADO de judasI
poseSalta 53.36 53.96 ERGUIDA cai
maoBarba 55.26 55.66 própria cabeça
maoBarbaAberto 55.26 55.76 de judasI a 3.0% do contorno
maoMeio 55.26 55.96 no meio
brilhoLonge 55.26 55.66 longe dele
sentado 55.26 55.66 SENTADO
ajoelhadoFora 55.26 55.66 AJOELHADO fora
luzFrente 55.26 55.66 LUZ NA FRENTE
raiva 55.26 55.66 raiva
figuraLuz 55.26 55.66 FIGURA DE LUZ
letra 52.4 52.8 TRAÇOS
arma 55.26 55.66 apontado
poseSalta61 53.36 53.96 ERGUIDA cai
jumpCut14 53.56 53.96 JUMP CUT
jumpCutAngulo 53.56 53.96 mesmo ângulo
jumpCutAnguloLimite 53.56 53.96 mesmo ângulo
arestaCenario 55.26 55.66 ARESTA de cenário
arestaDentro 55.26 55.66 ARESTA de cenário vertical
arestaMeioEscondida 55.26 55.66 ARESTA de cenário vertical
arestaHorizontal 55.26 55.66 ARESTA de cenário horizontal
poseSaltaBaixa 53.36 53.96 POSE salta
maoPeito 55.26 55.66 MÃO NO PEITO de judasI
maoPeitoLimite 55.26 55.66 MÃO NO PEITO de judasI
bracoMenor 55.26 55.66 BRAÇO em "<"
bracoMenorLimite 55.26 55.66 BRAÇO em "<"
copaCabeca 54.3 54.7 COPA de arbusto atrás da cabeça de judasI
copaCabecaLimite 54.3 54.7 COPA de arbusto atrás da cabeça de judasI
maoSalta 55.16 55.56 SALTA
maoSaltaLimite 55.16 55.56 SALTA
bracosW 55.26 55.66 BRAÇOS EM W
bracosWLimite 55.26 55.66 BRAÇOS EM W
punhosW 55.26 55.66 PUNHOS ALTOS EM W
punhosWLimite 55.16 55.46 PUNHOS ALTOS EM W
punhosJuntos 55.26 55.66 PUNHOS JUNTOS
punhosJuntosLimite 55.26 55.66 PUNHOS JUNTOS
darOmbros 55.26 55.66 palma para cima no QUADRIL
darOmbrosLimite 55.26 55.66 palma para cima no QUADRIL
darOmbros2Limite 55.26 55.66 DUAS palmas
maosDadas 70.4 70.8 de mãos dadas
glowChao 52.9 53.1 GLOW CORTADO NO CHÃO
glowChaoLimite 52.9 53.1 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 55.26 55.76 PALMA DO NÃO no CINTO: judasI
naoCintoLimite 55.11 55.76 PALMA DO NÃO no CINTO: judasI com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 14.2 14.6 GLOW COM BORDA DURA
glowDuroLimite 14.2 14.6 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 28.0 28.4 RAIVA no rosto de tiago
peleServo 55.26 55.66 PELE de servo fora da faixa
peleServoLimite 55.26 55.66 PELE de servo fora da faixa (-30.
jesusSorri 56.9 57.3 EXPRESSÃO de jesus proibida
jesusCalmo 21.0 21.4 EXPRESSÃO de jesus proibida
naoOi 55.26 55.46 PALMA "OI": a palma de pé de judasI
naoOiLimite 55.26 55.46 PALMA "OI": a palma de pé de judasI 30.0
cruzaOutro 55.26 55.66 BRAÇOS CRUZADOS em judasI
peleSac 53.86 54.26 PELE de sac fora da faixa
peleSacLimite 53.86 54.26 PELE de sac fora da faixa (-30.
grupoEscuro 53.86 54.26 PELE: os humildes
grupoEscuroLimite 53.86 54.26 PELE: os humildes 10.
grupoClaro 53.86 54.26 mais escuro que o grupo familia
grupoClaroLimite 53.86 54.26 mais escuro que o grupo familia
semSacEscuro 53.86 54.26 nenhum sacerdote abaixo
semSacEscuroLimite 53.86 54.26 nenhum sacerdote abaixo
semHumClaro 53.86 54.26 nenhum humilde acima
semHumClaroLimite 53.86 54.26 nenhum humilde acima
peleMau 55.26 55.46 PELE de mau fora da faixa
peleMauLimite 55.26 55.46 PELE de mau fora da faixa (-30.
viraNao 15.23 16.3 VIRA A CARA: jesus não vira para o alvo
viraLimite 15.23 16.3 VIRA A CARA: jesus não vira para o alvo (look·dir 0.299
viraJa 15.23 16.3 VIRA A CARA: jesus já começa olhando
viraJaLimite 15.23 16.3 VIRA A CARA: jesus já começa olhando para o lado do alvo (look·dir 0.001
olhaNao 29.84 31.0 OLHA: jesus não vira para o alvo
olhaLimite 29.84 31.0 OLHA: jesus não vira para o alvo (look·dir 0.299
olhaJaLimite 29.84 31.0 OLHA: jesus já começa olhando para o lado do alvo (look·dir 0.001
tuDentro 33.0 33.2 VOCÊ: a palma de jesus não sai para o lado
tuLimite 33.0 33.2 VOCÊ: a palma de jesus não sai para o lado (o punho 29.99
tuSemConcha 33.0 33.2 VOCÊ: jesus sem a palma em concha
tuLado 33.0 33.2 VOCÊ: a palma de jesus vai para o lado OPOSTO
pelePerde 53.86 54.26 PELE: quem fica pior
pelePerdeLimite 53.86 54.26 PELE: quem fica pior (outros e magos) -10.
peleBab 53.86 54.26 PELE: babilônios e judeus
peleBabLimite 53.86 54.26 PELE: babilônios e judeus a -10.
vinhoTonto 55.26 55.66 VINHO: rosto de embriaguez em judasI
vinhoCansado 55.26 55.66 VINHO: rosto de embriaguez em judasI ('tired')
teleporte 32.1 32.45 TELEPORTE de pedro no corte 14 olha → 15 pedro
teleporteLimite 32.1 32.45 muda 10.00
judasEscuro 55.0 55.2 JUDAS: a pele de judasI
judasLimite 55.0 55.2 abaixo da mediana dos doze
judasVilao 55.0 55.2 JUDAS com rosto de vilão
nomeSemPasso 41.63 42.6 NOME: andre não dá o passo à frente (0.0000
nomePassoLimite 41.63 42.6 NOME: andre não dá o passo à frente (0.2499
nomeAntes 41.63 41.8 NOME: andre já saiu da fila antes do nome
nomeAntesLimite 41.63 41.8 já saiu da fila antes do nome (passo 0.020
nomeOlhaLimite 41.63 42.6 NOME: andre não olha para Jesus (look 0.299
nomeSerio 41.63 42.6 NOME: andre sem o sorriso
traidorNaoBaixa 56.2 56.5 TRAIDOR: o rosto de judasI não baixa
traidorQueixoLimite 56.2 56.5 TRAIDOR: o rosto de judasI não baixa (queixo 0.0999
traidorOlhaLimite 56.2 56.5 não desvia o olhar de Jesus (look -0.299
traidorLuz 54.5 54.7 TRAIDOR: luz/sombra presa a judasI
traidorTinge 54.5 54.7 TRAIDOR: o cartão de judasI tingido
noiteSemRampa 9.63 11.73 NOITE: o céu escurece só
noiteLimite 9.63 11.73 NOITE: o céu escurece só 9.99
noiteSemEstrela 9.63 11.73 NOITE: nenhuma estrela acesa
amanheceSemRampa 13.86 15.23 AMANHECE: o horizonte clareia só
amanheceLimite 13.86 15.23 AMANHECE: o horizonte clareia só 9.99
amanheceEstrela 13.86 15.23 AMANHECE: 1 estrela(s) ainda acesa(s)
amanheceSol 14.2 14.4 AMANHECE: uma peça de luz REDONDA no céu
segueParado 0 3.93 SEGUE: vizinha fora do passo de Jesus
seguePassoLimite 0 3.93 SEGUE: falador fora do passo de Jesus
someJuntoLimite 3.9 5.2 SOME: homem anda junto (2.00
passoSemRampa 41.63 42.6 PASSO SALTA: a passada de andre
passoLimite 41.63 41.8 PASSO SALTA: a passada de andre muda 9.01
bobLimite 41.63 41.8 PASSO SALTA: o balanço de andre muda 6.01
leanSalta 5.18 7.0 PASSO SALTA: a inclinação de jesus
leanLimite 5.18 5.30 PASSO SALTA: a inclinação de jesus muda 1.51
dozeOnze 57.9 58.4 DOZE: judasI fora do quadro
dozePequeno 57.9 58.4 DOZE: judasI pequeno demais
dozePequenoLimite 57.9 58.4 DOZE: judasI pequeno demais para contar (3.0000% < 3%
dozeVaoLimite 57.9 58.4 DOZE: as cabeças de tiagoA e simaoZ não se separam (vão 10.80 px < 10.8
dozeCoberto 57.9 58.4 DOZE: o rosto de bart coberto por jovem1
dozeOnze10 22.0 22.6 DOZE: judasI fora do quadro
dozeVao10Limite 22.0 22.6 DOZE: as cabeças de mateus e tome não se separam (vão 10.80 px < 10.8
maoVerboToca 22.45 22.7 MÃO DO VERBO de jesus encosta em pedro
maoVerboLimite 22.45 22.7 MÃO DO VERBO de jesus encosta em pedro (3.00% < 3%
maoCabelo 22.45 22.7 MÃO DO VERBO de jesus junto do PRÓPRIO cabelo/cabeça
maoCabeloLimite 22.45 22.7 junto do PRÓPRIO cabelo/cabeça (3.00% < 3%
apontaFora 22.45 22.7 MÃO DO VERBO de jesus não aponta para o grupo
apontaLimite 22.45 22.7 não aponta para o grupo (antebraço a 30.00°
totem 22.2 22.5 TOTEM: o pé de tiago sobre a cabeça de pedro
totemLimite 22.2 22.5 dentro 0.0 px
totemAcimaLimite 22.2 22.5 0.0 px abaixo do limite de cima
totemAcima06 22.2 22.5 TOTEM: o pé de tiago sobre a cabeça de pedro
lugarDentro 30.0 30.4 LUGAR: andre não é desenhado
lugarLimite 30.0 30.4 cai no quadro (1/30 pontos)
L
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/158-escolha-doze naoCinto6 55.11 55.76 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
