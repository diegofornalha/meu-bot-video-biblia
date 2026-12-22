# [v164 r2] as janelas refeitas para os tempos OFICIAIS (o ajoelhaFora no 21, onde an1 aparece de pé — no 23 novo ele fica fora do quadro; o 12 até 28,18; o 19 desde 41,72; o "tu" em 64,80; o lavar 69,55–70,45 e o branco até 71,35; o 29 desde 69,40)
# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). [161] Os herdados de 128/133/137/139/148/150 (pela 159)
#   REMAPEADOS para os planos da 161 (JOÃO SOZINHO no 02, 3,64–5,66, o corpo parado; o corte com a MESMA pessoa: 01 → 02, João, 3,64; a luz que cresce atrás dele no 01; o glow
#   duro e as mãos dadas no 24 (João e o ancião); a VC no 02, a OL no 12, o "tu" de João no 26); os [161] no fim (cada regra nova com o caso que falha e o caso no LIMITE
#   EXATO). Retirados por falta de cena: o E9 (não há rei nem Jesus), o L1 luzMente (nenhum plano o liga), o PZ (não há _paraiso: a luz do trono tem a TR) e os da 159
#   que só valiam para as cenas dela (cerco, vinho, nomes, compara, robusto, tesouro, peles dos dois povos) — as regras ficam na AUDIT, sem cena
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/161-apocalipse7 $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 5.14 5.54 cortado
citado 0 0.6 citado
antebracoX 5.14 5.54 EM X
bracosX 5.14 5.54 BRAÇOS EM X
quadril 5.14 5.64 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 5.14 5.54 fala(
brilho 4.94 5.64 brilho
brilhoCorte 8.85 9.35 BRILHO salta
cabecaFora 5.14 5.54 cabeça fora
fatia 5.14 5.64 FATIA
cabecas 5.14 5.64 CABEÇAS DESENHADAS
translucido 5.14 5.64 TRANSLÚCIDO
tinge 4.94 5.54 COR DO ROSTO de joaoap
tingeVeu 45.8 46.4 COR DO ROSTO de ser1
tingeVeuLimite 45.8 46.4 COR DO ROSTO de ser1
tingeCorte 3.44 3.84 COR DO ROSTO de joaoap
jumpCut 3.44 3.84 JUMP CUT
exprCorte 3.44 3.84 EXPRESSÃO
olhosCorte 3.44 3.84 OLHOS de joaoap
olhoCorte 3.44 3.84 OLHO DESENHADO de joaoap
poseSalta 3.24 3.84 ERGUIDA cai
maoBarba 5.14 5.54 própria cabeça
maoBarbaAberto 5.14 5.64 de joaoap a 3.0% do contorno
maoMeio 5.14 5.64 no meio
brilhoLonge 3.0 3.4 longe dele
sentado 5.14 5.54 SENTADO
ajoelhadoFora 5.14 5.54 AJOELHADO fora
luzFrente 3.0 3.4 LUZ NA FRENTE
raiva 5.14 5.54 raiva
figuraLuz 5.14 5.54 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 5.14 5.54 apontado
poseSalta61 3.24 3.84 ERGUIDA cai
jumpCut14 3.44 3.84 JUMP CUT
jumpCutAngulo 3.44 3.84 mesmo ângulo
jumpCutAnguloLimite 3.44 3.84 mesmo ângulo
arestaCenario 5.14 5.54 ARESTA de cenário
arestaDentro 5.14 5.54 ARESTA de cenário vertical
arestaMeioEscondida 5.14 5.54 ARESTA de cenário vertical
arestaHorizontal 5.14 5.54 ARESTA de cenário horizontal
poseSaltaBaixa 3.24 3.84 POSE salta
maoPeito 5.14 5.54 MÃO NO PEITO de joaoap
maoPeitoLimite 5.14 5.54 MÃO NO PEITO de joaoap
bracoMenor 5.14 5.54 BRAÇO em "<"
bracoMenorLimite 5.14 5.54 BRAÇO em "<"
copaCabeca 3.74 4.14 COPA de arbusto atrás da cabeça de joaoap
copaCabecaLimite 3.74 4.14 COPA de arbusto atrás da cabeça de joaoap
maoSalta 5.04 5.44 SALTA
maoSaltaLimite 5.04 5.44 SALTA
bracosW 5.14 5.54 BRAÇOS EM W
bracosWLimite 5.14 5.54 BRAÇOS EM W
punhosW 5.14 5.54 PUNHOS ALTOS EM W
punhosWLimite 5.04 5.34 PUNHOS ALTOS EM W
punhosJuntos 5.14 5.54 PUNHOS JUNTOS
punhosJuntosLimite 5.14 5.54 PUNHOS JUNTOS
darOmbros 5.14 5.54 palma para cima no QUADRIL
darOmbrosLimite 5.14 5.54 palma para cima no QUADRIL
darOmbros2Limite 5.14 5.54 DUAS palmas
maosDadas 57.2 57.6 de mãos dadas
glowChao 3.0 3.2 GLOW CORTADO NO CHÃO
glowChaoLimite 3.0 3.2 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 5.14 5.64 PALMA DO NÃO no CINTO: joaoap
naoCintoLimite 4.99 5.64 PALMA DO NÃO no CINTO: joaoap com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 57.2 57.6 GLOW COM BORDA DURA
glowDuroLimite 57.2 57.6 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 57.2 57.6 RAIVA no rosto de an4
peleServo 5.14 5.54 PELE de servo fora da faixa
peleServoLimite 5.14 5.54 PELE de servo fora da faixa (-30.
naoOi 5.14 5.34 PALMA "OI": a palma de pé de joaoap
naoOiLimite 5.14 5.34 PALMA "OI": a palma de pé de joaoap 30.0
cruzaOutro 5.14 5.54 BRAÇOS CRUZADOS em joaoap
peleSac 3.74 4.14 PELE de sac fora da faixa
peleSacLimite 3.74 4.14 PELE de sac fora da faixa (-30.
grupoEscuro 3.74 4.14 PELE: os humildes
grupoEscuroLimite 3.74 4.14 PELE: os humildes 10.
grupoClaro 3.74 4.14 mais escuro que o grupo familia
grupoClaroLimite 3.74 4.14 mais escuro que o grupo familia
semSacEscuro 3.74 4.14 nenhum sacerdote abaixo
semSacEscuroLimite 3.74 4.14 nenhum sacerdote abaixo
semHumClaro 3.74 4.14 nenhum humilde acima
semHumClaroLimite 3.74 4.14 nenhum humilde acima
peleMau 5.14 5.34 PELE de mau fora da faixa
peleMauLimite 5.14 5.34 PELE de mau fora da faixa (-30.
viraNao 5.0 5.66 VIRA A CARA: joaoap não vira para o alvo
viraLimite 5.0 5.66 VIRA A CARA: joaoap não vira para o alvo (look·dir 0.299
viraJa 5.0 5.66 VIRA A CARA: joaoap já começa olhando
viraJaLimite 5.0 5.66 VIRA A CARA: joaoap já começa olhando para o lado do alvo (look·dir 0.001
olhaNao 27.5 28.18 OLHA: joaoap não vira para o alvo
olhaLimite 27.5 28.18 OLHA: joaoap não vira para o alvo (look·dir 0.299
olhaJaLimite 27.5 28.18 OLHA: joaoap já começa olhando para o lado do alvo (look·dir 0.001
tuDentro 64.78 65.08 VOCÊ: a palma de joaoap não sai para o lado
tuLimite 64.78 65.08 VOCÊ: a palma de joaoap não sai para o lado (o punho 29.99
rostoAlto 48.0 48.4 ROSTO NO CHÃO: o rosto de an4 a
rostoAltoLimite 48.0 48.4 ROSTO NO CHÃO: o rosto de an4 a 0.1001 m
rostoVirado 48.0 48.4 ROSTO NO CHÃO: o rosto de an4 virado 30.00
rostoViradoLimite 48.0 48.4 ROSTO NO CHÃO: o rosto de an4 virado 54.99
perfilFrente 48.0 48.4 PERFIL: an4
perfilFrenteAj 48.0 48.4 an4 AJOELHADO
perfilFrenteLimite 48.0 48.4 PERFIL: an4 desenhado de perfil sem a câmera de lado (o alvo a 35.001
perfilPequeno 48.0 48.4 an4 pequeno
perfilPequenoLimite 48.0 48.4 an4 pequeno
tuSemConcha 64.78 65.08 VOCÊ: joaoap sem a palma em concha
tuLado 64.78 65.08 VOCÊ: a palma de joaoap vai para o lado OPOSTO
mudaPouco 2.4 3.3 MUDA: a luz atrás de joaoap cresce só
mudaLimite 2.4 3.3 MUDA: a luz atrás de joaoap cresce só 7.
nascDisco 5.8 6.2 NASCENTE: uma peça de luz REDONDA no quadro (largura/altura 1.000
nascDiscoLimite 5.8 6.2 NASCENTE: uma peça de luz REDONDA no quadro (largura/altura 2.999
sobeNao 5.7 7.4 SUBINDO: o topo de anjo1 sobe só
sobeLimite 5.7 7.4 SUBINDO: o topo de anjo1 sobe só 14.99%
selaCurto 18.62 18.95 SELO: o fio de luz não toca a testa de sv1
selaCurtoLimite 18.62 18.95 SELO: o fio de luz não toca a testa de sv1 (a ponta a 2.01%
selaLado 18.62 18.95 SELO: o fio chega a sv1 quase na horizontal
selaLadoLimite 18.62 18.95 SELO: o fio chega a sv1 quase na horizontal (29.99°
tronoDisco 41.8 42.2 TRONO: uma peça de luz REDONDA
tronoDiscoLimite 41.8 42.2 TRONO: uma peça de luz REDONDA
tronoFalta 41.8 42.2 TRONO: coluna de luz incompleta (13 de 14
tronoAlta 41.8 42.2 TRONO: a coluna não encosta no chão
tronoAltaLimite 41.8 42.2 TRONO: a coluna não encosta no chão (base a 0.1001
tronoDentro 41.8 42.2 TRONO: a coluna nasce DENTRO do quadro
tronoDentroLimite 41.8 42.2 TRONO: a coluna nasce DENTRO do quadro (topo em 0.99
tronoGente 41.8 42.2 TRONO: fiel no trono
tronoGenteLimite 41.8 42.2 TRONO: fiel no trono (a 0.69
tronoSemPoca 41.8 42.2 TRONO: a poça de luz não está no estrado
brancoNao 31.6 32.0 BRANCO: o manto de m3 não é branco
brancoLimite 31.6 32.0 BRANCO: o manto de m3 não é branco (lum 229.70
vermelho 31.6 32.0 VERMELHO: a peça 'faixa' de m3 é vermelha
vermelhoLimite 31.6 32.0 VERMELHO: a peça 'faixa' de m3 é vermelha (R − max(G,B) 71.00
cordFerida 41.8 42.2 CORDEIRO: uma peça VERMELHA (#c03030
cordFeridaLimite 41.8 42.2 CORDEIRO: uma peça VERMELHA (#d79090
cordPequeno 41.8 42.2 CORDEIRO: escala 0.6800
cordPequenoLimite 41.8 42.2 CORDEIRO: escala 0.8500
nacoesIguais 31.6 32.0 NAÇÕES: a multidão no quadro sem a variedade de peles (0 escuras
nacoesLimite 31.6 32.0 NAÇÕES: a multidão no quadro sem a variedade de peles (0 escuras
palmaSem 35.6 35.9 PALMAS: m3 sem a palma na mão
palmaBaixa 35.6 35.9 PALMAS: o ramo de m3 não sobe acima da mão
palmaBaixaLimite 35.6 35.9 PALMAS: o ramo de m3 não sobe acima da mão (7.99%
lavaSeco 69.92 70.12 LAVAR: o pano não entra na água
lavaSecoLimite 69.92 70.12 LAVAR: o pano não entra na água (a barra de baixo 0.00
lavaSujo 71.36 71.54 LAVAR: o pano não fica BRANCO (lum 196
lavaSujoLimite 71.36 71.54 LAVAR: o pano não fica BRANCO (lum 229.70
lavaClaro 69.40 69.52 LAVAR: o pano já está claro antes de lavar
lavaClaroLimite 69.40 69.52 LAVAR: o pano já está claro antes de lavar (lum 170.1
ajoelhaFora 45.5 45.8 an1 AJOELHADO fora de hora
ajoelhaForaLimite 45.5 45.8 an1 AJOELHADO fora de hora
objBorda 7.9 8.3 OBJETO DO VERBO o selo a menos de 5% da borda
objBordaLimite 69.5 69.9 OBJETO DO VERBO o pano e a bacia a menos de 5% da borda (x
teleporte 59.1 59.4 TELEPORTE de an4 no corte 24 cutuca → 25 quem
teleporteLimite 59.1 59.4 TELEPORTE de an4 no corte 24 cutuca → 25 quem (mesmo ângulo Δ 0.0° < 15°, mesmo tamanho Δ 0.0% < 15%, muda 10.00
L
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/161-apocalipse7 naoCinto6 4.99 5.64 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
# [v164 r4] a cor do rosto no véu com #dddddd (abaixo do limiar de 15%) NÃO pode acusar: o par do tingeVeuLimite (#d6d6d6, que acusa)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/161-apocalipse7 tingeVeuNao 45.8 46.4 2>&1 | grep -c "COR DO ROSTO de ser1"); echo "tingeVeuNao (precisa 0) => $r"
