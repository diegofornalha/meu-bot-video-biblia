# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os herdados de 128/133/137/139 REMAPEADOS para os planos
#   da 148 (o 2º filho SOZINHO no 26; o corte com a MESMA pessoa dos dois lados: 13 → 14, Jesus, 27,60 s; a luz do Reino no fim do 17; o "não quero" no 07; o glow na parede
#   do campo no 19); os [148] no fim (cada regra nova com o caso no LIMITE EXATO). Retirados por falta de cena: o FEIXE, a OFERTA, o PASSO, a DÚVIDA, o pão, a bolsa, a
#   tigela, as tábuas, a TRANCA, a luz da CASA, o AFASTAR, o COCHICHO, a PORTA, o NICHO, o QUIETO (Q1), o PÔR DO SOL (S1), o rolo/pergaminho (K3/K9/RO), a manga, o pescoço,
#   o cobrar, a escolta, o levantar, o sair e a coroa de 139 — as regras ficam na AUDIT, sem cena
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/148-mateus21-dois-filhos $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 52.0 52.4 cortado
citado 0 0.6 citado
antebracoX 52.0 52.4 EM X
bracosX 52.0 52.4 BRAÇOS EM X
quadril 52.0 52.6 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 52.0 52.4 fala(
brilho 51.8 52.6 brilho
brilhoCorte 8.2 8.7 BRILHO salta
cabecaFora 52.0 52.4 cabeça fora
fatia 52.0 52.5 FATIA
cabecas 52.0 52.5 CABEÇAS DESENHADAS
translucido 52.0 52.5 TRANSLÚCIDO
tinge 51.8 52.4 COR DO ROSTO de f2
tingeCorte 27.4 27.8 COR DO ROSTO de jesus
jumpCut 27.4 27.8 JUMP CUT
exprCorte 27.4 27.8 EXPRESSÃO
olhosCorte 27.4 27.8 OLHOS de jesus
olhoCorte 27.4 27.8 OLHO DESENHADO de jesus
poseSalta 27.2 27.8 ERGUIDA cai
maoBarba 52.0 52.4 própria cabeça
maoBarbaAberto 52.0 52.5 de f2 a 3.0% do contorno
maoMeio 52.0 52.7 no meio
brilhoLonge 36.0 36.4 longe dele
sentado 52.0 52.4 SENTADO
ajoelhadoFora 52.0 52.4 AJOELHADO fora
luzFrente 36.0 36.4 LUZ NA FRENTE
raiva 52.0 52.4 raiva
figuraLuz 52.0 52.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 52.0 52.4 apontado
poseSalta61 27.2 27.8 ERGUIDA cai
jumpCut14 27.4 27.8 JUMP CUT
jumpCutAngulo 27.4 27.8 mesmo ângulo
jumpCutAnguloLimite 27.4 27.8 mesmo ângulo
arestaCenario 52.0 52.4 ARESTA de cenário
arestaDentro 52.0 52.4 ARESTA de cenário vertical
arestaMeioEscondida 52.0 52.4 ARESTA de cenário vertical
arestaHorizontal 52.0 52.4 ARESTA de cenário horizontal
poseSaltaBaixa 27.2 27.8 POSE salta
lamparina 52.0 52.4 LAMPARINA
maoPeito 52.0 52.4 MÃO NO PEITO de f2
maoPeitoLimite 52.0 52.4 MÃO NO PEITO de f2
bracoMenor 52.0 52.4 BRAÇO em "<"
bracoMenorLimite 52.0 52.4 BRAÇO em "<"
copaCabeca 3.0 3.4 COPA de arbusto atrás da cabeça de sac
copaCabecaLimite 3.0 3.4 COPA de arbusto atrás da cabeça de sac
maoSalta 51.9 52.3 SALTA
maoSaltaLimite 51.9 52.3 SALTA
bracosW 52.0 52.4 BRAÇOS EM W
bracosWLimite 52.0 52.4 BRAÇOS EM W
punhosW 52.0 52.4 PUNHOS ALTOS EM W
punhosWLimite 51.9 52.2 PUNHOS ALTOS EM W
punhosJuntos 52.0 52.4 PUNHOS JUNTOS
punhosJuntosLimite 52.0 52.4 PUNHOS JUNTOS
darOmbros 52.0 52.4 palma para cima no QUADRIL
darOmbrosLimite 52.0 52.4 palma para cima no QUADRIL
darOmbros2Limite 52.0 52.4 DUAS palmas
maosDadas 21.0 21.4 de mãos dadas
glowChao 43.4 43.6 GLOW CORTADO NO CHÃO
glowChaoLimite 43.4 43.6 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 14.5 15.0 PALMA DO NÃO no CINTO: f1
naoCintoLimite 14.35 15.0 PALMA DO NÃO no CINTO: f1 com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 40.0 40.4 GLOW COM BORDA DURA
glowDuroLimite 40.0 40.4 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 14.0 14.4 RAIVA no rosto de f1
peleServo 52.0 52.4 PELE de servo fora da faixa
peleServoLimite 52.0 52.4 PELE de servo fora da faixa (-30.
apontaAlto 12.6 13.0 APONTA:
apontaLimite 12.6 13.0 APONTA: o braço de pai a 31°
jesusSorri 28.0 28.4 EXPRESSÃO de jesus proibida
jesusCalmo 34.0 34.4 EXPRESSÃO de jesus proibida
naoOi 14.5 14.7 PALMA "OI": a palma de pé de f1
naoOiLimite 14.5 14.7 PALMA "OI": a palma de pé de f1 30.0
naoSemNega 14.3 15.2 NÃO sem a negação de cabeça: f1 (nega máx. 0.00
naoNegaLimite 14.3 15.2 NÃO sem a negação de cabeça: f1 (nega máx. 7.99
naoTrocaLimite 14.3 15.2 , 1 trocas de lado
naoErguida 14.3 15.2 NÃO com a mão direita de f1 ERGUIDA (v 500.0
naoErguidaLimite 14.3 15.2 NÃO com a mão direita de f1 ERGUIDA (v 559.9
naoCreemSemNega 41.7 42.8 NÃO sem a negação de cabeça: sac
jesusMoldura 9.0 9.4 jesus DENTRO da moldura
vaiCurto 17.95 19.25 VAI: f1 anda só
vaiLimite 17.95 19.25 VAI: f1 anda só 33.2
vaiFora 17.95 19.25 VAI: f1 termina FORA
vaiForaLimite 17.95 19.25 VAI: f1 termina FORA do corredor da vinha (x − VX 1.40
naoVaiPerto 24.5 25.55 NÃO VAI: f2 se afasta só
naoVaiLimite 24.5 25.55 NÃO VAI: f2 se afasta só 33.2
naoVaiDentro 24.6 24.8 NÃO VAI: fiel DENTRO da vinha
naoVaiDentroLimite 24.6 24.8 NÃO VAI: fiel DENTRO da vinha
naoVaiSemVinha 24.6 24.8 NÃO VAI: a VINHA fora do quadro
naoVaiPesLimite 24.6 24.8 NÃO VAI: a VINHA fora do quadro (5 pés à vista < 6
arrepNao 15.25 17.95 ARREPENDE: o rosto de f1 não muda
arrepOlhaLimite 15.25 17.95 ARREPENDE: f1 não olha para a vinha (look 0.299
arrepJaTriste 15.25 17.95 ARREPENDE: f1 já começa triste
cruzaSorri 3.0 3.4 BRAÇOS CRUZADOS com sorriso ou olhos fechados em sac
cruzaFecha 3.0 3.4 BRAÇOS CRUZADOS com sorriso ou olhos fechados em sac ('sereno'
cruzaOutro 52.0 52.4 BRAÇOS CRUZADOS em f2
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
luzCorpo 36.0 36.4 LUZ DO REINO no corpo de povo1
luzPrim 36.0 36.4 LUZ DO REINO em sac
luzPrimLimite 36.0 36.4 LUZ DO REINO em sac
luzJaDentro 35.2 35.3 já começa DENTRO
luzJaDentroLimite 35.2 35.3 já começa DENTRO da luz (1.000
luzFora 37.0 37.2 fora da parte cheia
luzForaLimite 37.0 37.2 fora da parte cheia da luz no fim (0.600
luzFraca 37.0 37.2 LUZ DO REINO fraca
luzFracaLimite 37.0 37.2 LUZ DO REINO fraca
luzSemPoca 37.0 37.2 a poça não está no chão
luzMenteFraca 37.0 37.2 LUZ atrás de povo1 fraca
luzMenteLimite 37.0 37.2 LUZ atrás de povo1 fraca
luzColunaFalta 36.0 36.2 COLUNA do Reino incompleta (11 de 12
luzColunaAlta 36.0 36.2 não encosta no chão
luzColunaAltaLimite 36.0 36.2 não encosta no chão (base a 0.100
luzColunaDentro 36.0 36.2 nasce DENTRO do quadro
luzColunaDentroLimite 36.0 36.2 nasce DENTRO do quadro (topo em 0.99
L
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/148-mateus21-dois-filhos naoCinto6 14.35 15.0 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
