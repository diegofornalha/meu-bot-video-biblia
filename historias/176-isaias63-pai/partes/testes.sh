# sh historias/176-isaias63-pai/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/176-isaias63-pai
S0=$HOME/.cache/videos-biblia-chat/v181
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 41.4 41.8 isaias cortado
citado 0.1 0.5 citado
antebracoX 41.4 41.8 EM X
quadril 41.4 41.8 QUADRIL
cotoveloVira 41.5 41.9 COTOVELO
piscaChave 41.3 41.5 PISCA
fala 41.4 41.8 FALA com olhos
brilho 60.9 61.6 brilho
brilhoCorte 7.6 8.2 BRILHO salta
cabecaFora 3.0 3.4 cabeça fora
palmaVertical 41.4 41.8 PALMA VERTICAL
fatia 3.0 3.4 FATIA
maosDadas 3.0 3.4 MÃOS de
maoCabeca 3.0 3.4 na cabeça de cana
bracoT 41.4 41.8 BRAÇO EM T
grupoPouco 3.0 3.4 GRUPO
ceuFaixa 3.0 3.4 céu cinza
palmaBarba 41.4 41.8 PALMA de
altZero 41.4 41.8 _alt = 0
figRosto 1.0 1.4 FIGURANTE am1 com o rosto coberto
jumpCut 9.75 10.2 JUMP CUT
maoCai 28.5 29.1 ERGUIDA cai
poseSalta 28.7 29.1 POSE salta
surge 2.15 2.7 SURGE
citadoEscondido 0.1 0.5 CITADO isaias com o rosto escondido
rostoFig 1.0 1.4 ROSTO de am1
translucido 1.0 1.4 TRANSLÚCIDO
tinge 54.9 55.8 COR DO ROSTO de isaias
tingeCorte 28.7 29.1 COR DO ROSTO de am1
maoBarba 41.4 41.8 MÃO direita de isaias
cabeca12 3.0 3.4 CABEÇAS DESENHADAS
rostoTodos 1.0 1.4 todos os cartões
olhar 8.7 9.1 OLHAR: isaias
sentado 19.8 20.2 SENTADO
figuraLuz 41.4 41.8 FIGURA DE LUZ
letra 41.4 41.8 TRAÇOS
maoMeio 41.0 41.4 regra 197
luzAntes 0.5 0.9 LUZ DIVINA fora
peitoBaixo 44.6 45.0 MÃO NO PEITO de am1 baixa
gola 44.6 45.0 GOLA
barbaPerto 41.4 41.8 MÃO esquerda de isaias
cabeloMao 47.0 47.4 regra 199
maoEncosta 3.0 3.4 encostando
bordaV10 3.0 3.4 (< 5%: nomeado
sentadoFrente 55.0 55.4 SENTADO
arcoCabeca 3.0 3.4 ARCO escuro
keysBuraco 43.6 43.9 KEYS_I
arcoForaPlano 41.4 41.8 ARCO-ÍRIS fora
luzFora 3.0 3.4 LUZ DIVINA fora
faixaMuro 3.0 3.4 FAIXA vertical
ameiaCabeca 3.0 3.4 AMEIAS da muralha
bracoSome 41.5 41.8 SOME/APARECE
maoSalta 41.4 41.6 SALTA
pupilaAlta 64.8 65.2 PUPILAS NO ALTO
luzVazia 11.4 11.8 LUZ SEM NINGUÉM
olhaBaixo 65.7 66.1 OLHA A LUZ: o rosto
olhaSemLuz 65.7 66.1 SEM luz
olhaR1 65.7 66.1 OLHA A LUZ: o rosto
gloriaVolta 11.4 11.7 GLÓRIA de feixes
luzLonge 11.4 11.8 LUZ NÃO ENCOSTA
luzFraca 11.4 11.8 LUZ NÃO ENCOSTA
montes499 35.3 35.7 OBJETO DO VERBO (os montes (tremem: as pedras rolam)) a 4.99% da largura
salto301 41.4 41.6 SALTO DE POSE: mão direita de isaias anda 16.3 px no quadro 1245 (41.500 s) = 3.01×
piso301 41.4 41.6 SALTO DE POSE: mão direita de isaias anda 3.0 px no quadro 1245 (41.500 s) = 3.01× os vizinhos (0.0 / 0.0
poseLimiar 41.4 41.7 SALTO DE POSE
luzAlvoFora 35.0 35.4 LUZ SEM NINGUÉM
luzDentro 33.6 34.0 LUZ QUE DESCE começa DENTRO do quadro
desce1499 34.6 35.0 LUZ QUE DESCE só 14.99%
pedraPerto 35.2 35.6 PEDRA 0 rola a 7.990 m de d4
fogoAntes 37.2 37.45 FOGO antes da FAÍSCA
fogoPequeno 37.55 37.8 FOGO pequeno na palavra: as chamas têm 9.99%
manchaSangue 49.5 49.9 MANCHA avermelhada (r − max(g, b) = 41
tunica499 49.5 49.9 TÚNICA a 4.99%
tunicaCor 49.5 49.9 TÚNICA da cor da roupa
folha3332 54.0 54.2 FOLHA levada só 33.32%
folhaFora 53.6 54.2 FOLHA a
caminho29 18.86 18.92 CAMINHO: d4 termina a 0.290 m
nuvemFora 59.4 59.8 NUVEM não cobre a luz
nuvemCabeca 59.0 59.4 NUVEM a
topoDentro 34.6 34.8 LUZ QUE DESCE com a ponta de cima DENTRO
frente9999 33.9 34.2 LUZ QUE DESCE começa DENTRO
pedraBorda299 35.4 35.6 a 2.99% da borda de lado (< 3%: cortada, K18)
origemFora 36.6 36.8 ORIGEM da luz (o pico) fora do quadro
tunicaPeq 49.5 49.7 TÚNICA pequena: 9.99%
tunicaCor3999 49.5 49.7 TÚNICA da cor da roupa de a1 (Δ luminância
folhaBorda199 53.6 53.9 FOLHA a 1.99% da borda
nuvemBorda199 59.4 59.6 NUVEM a 1.99% da borda
nuvemCab299 59.4 59.6 NUVEM a 2.99% da altura do topo da cabeça
juntas7 49.8 50.14 a1: mãos JUNTAS no meio por 7 quadros
folhaContorno 53.4 54.3 FOLHA com CARTÃO ESCURO
folhaTinta5mais1 53.6 53.8 FOLHA com CARTÃO ESCURO
beiralVolta 16.3 17.1 PEÇA SOLTA NO CÉU na borda
bordaPeca101 16.0 16.2 PEÇA SOLTA NO CÉU na borda: 101 px
rasgoFora 34.5 34.8 NUVENS não abrem para a luz
rasgoBorda199 34.5 34.8 NUVEM do rasgo
pocaLonge 34.5 34.8 POÇA DE LUZ não alcança
pedra999 35.6 35.9 PEDRA 0 translúcida
pedraFantasma 35.6 35.9 PEDRA 0 translúcida
pedraPoeira 35.6 35.9 PEDRA 0 coberta por poeira
pocaGrande 34.8 35.2 contraste no pé de
pocaContraste3999 34.8 35.2 POÇA DE LUZ sem contraste
pocaGrande 36.5 36.9 contraste no pé de
pocaContraste3999 36.5 36.9 POÇA DE LUZ sem contraste
tingeVira 33.9 34.45 COR DO ROSTO de d3
viraEsq089 33.9 34.2 VIRA DE PERFIL SECO: d3
viraLadoErrado 33.9 34.2 VIRA DE PERFIL SECO: d3
L
# o LIMITE EXATO de cada regra: o caso logo abaixo do limite NÃO pode acusar (o logo acima está na lista de cima e PRECISA acusar)
nao() { r=$(node ferramentas/audit-teste.mjs $H $1 $2 $3 2>&1 | grep -c -- "$4"); [ "$r" = "0" ] && echo "$1 => ok (não acusa: $5)" || echo "$1 => NÃO FALHOU (acusou no limite: $5)"; }
nao olhaLimite 65.7 66.1 'OLHA A LUZ' 'o rosto sobe 15,0% da cabeça = mínimo (K5)'
nao luzFracaOk 11.4 11.8 'LUZ NÃO ENCOSTA' 'luz × LUZ_F[1]: o lado mais fraco clareia ≥ 40 (K7)'
nao montes500 35.3 35.7 'OBJETO DO VERBO' 'os montes a 5,00% da largura da borda = mínimo (K15)'
nao salto300 41.4 41.6 'SALTO DE POSE' 'a mão anda 3,00× o maior vizinho (5,4 px) = máximo (K16)'
nao piso300 41.4 41.6 'SALTO DE POSE' 'vizinhos parados (piso 1 px): a mão anda 3,00 px = máximo (K16)'
nao luzAlvoLimite 35.0 35.4 'LUZ SEM NINGUÉM' 'o eixo da coluna a 1,00 meia-largura do pico = máximo (R20 [176])'
nao desce1500 34.6 35.0 'LUZ QUE DESCE só' 'a luz desce 15,00% da altura = mínimo (K17)'
nao pedraLimite 35.2 35.6 'PEDRA 0 rola' 'd4 a 8,00 m da pedra = mínimo (K18)'
nao fogoNaHora 37.2 37.45 'FOGO antes' 'a 1ª chama no MESMO quadro em que a 1ª faísca chega = limite (K19)'
nao fogoLimite 37.55 37.8 'FOGO pequeno' 'as chamas com 10,00% da altura = mínimo (K19)'
nao manchaLimite 49.5 49.9 'MANCHA avermelhada' 'r − max(g, b) = 40 = máximo (K20)'
nao tunica500 49.5 49.9 'TÚNICA a' 'a túnica a 5,00% da borda = mínimo (K20)'
nao folha3334 54.0 54.2 'FOLHA levada' 'a folha levada 33,34% da largura (≥ 1/3, K21)'
nao caminho30 18.86 18.92 'CAMINHO' 'd4 a 0,30 m da borda do caminho = mínimo (K22)'
nao nuvemLimite 59.4 59.8 'NUVEM não cobre' 'a coluna exatamente na borda da nuvem = limite (K23)'
nao topoLimite 34.6 34.8 'ponta de cima' 'a ponta de cima da coluna em y 1 + 1e-7 (a 1ª posição fora; a regra acusa y ≤ 1) (K17)'
nao frente10000 33.9 34.2 'começa DENTRO' 'a frente da luz começa em y = 1,0000 = limite (K17)'
nao pedraBorda300 35.4 35.6 'cortada, K18' 'a pedra mais perto da borda a 3,00% = mínimo (K18)'
nao origemLimite 36.6 36.8 'ORIGEM' 'o pico em x logo abaixo de 1 (dentro do quadro) = limite (K19)'
nao tunicaAlt10 49.5 49.7 'TÚNICA pequena' 'a túnica com 10,00% da altura = mínimo (K20)'
nao tunicaCor4000 49.5 49.7 'TÚNICA da cor' 'Δ luminância ≥ 40 com a menor sobra em hex = mínimo (K20)'
nao folhaBorda200 53.6 53.9 'FOLHA a' 'a folha a 2,00% da borda = mínimo (K21)'
nao nuvemBorda200 59.4 59.6 'cortada, K23' 'a nuvem a 2,00% da borda = mínimo (K23)'
nao nuvemCab300 59.4 59.6 'do topo da cabeça' 'a nuvem a 3,00% da altura acima da cabeça = mínimo (K23)'
nao juntas6 49.8 50.14 'mãos JUNTAS' 'a1: mãos postas sem ora por 6 quadros = máximo (X2 herdada, regra 77)'
nao semOraB 43.24 45.50 'JUNTAS\|EM X\|regra 197\|QUADRIL' 'am1 no 19 (juntaB, em V) SEM o ora no plano inteiro: o ora não isenta nada (v181 r2)'
nao folhaTinta5 53.6 53.8 'CARTÃO ESCURO' 'tinta = ⌊5% da área da folha⌋ px = máximo (K24, v181 r2)'
nao bordaPeca100 16.0 16.2 'PEÇA SOLTA' 'bloco de 10 × 10 = 100 px no céu da borda = máximo (K25, v181 r2)'
nao rasgoLimite 34.5 34.8 'NUVENS não abrem' 'a coluna exatamente na borda do rasgo das nuvens = limite (K26, v181 r2 c6)'
nao rasgoBorda200 34.5 34.8 'NUVEM do rasgo' 'o banco de nuvem a 2,00% da borda = mínimo (K26, v181 r2 c6)'
nao pocaLimite 34.5 34.8 'POÇA DE LUZ não alcança' 'o pé do povo a 1,0 do raio da poça = máximo (K27, v181 r2 c6)'
nao pocaContraste40 34.8 35.2 'sem contraste' 'contraste 40,00 no pé = mínimo (K27b, v181 r3 c9)'
nao pocaContraste40 36.5 36.9 'sem contraste' 'contraste 40,00 no pé no 16 = mínimo (K27b, v181 r3 c9)'
nao viraEsq090 33.9 34.2 'VIRA DE PERFIL SECO' 'd3 gira −0,90 no quadro antes do perfil −1 = mínimo (K8 no sentido do perfil, v181 r3 c10)'
nao pedra1000 35.6 35.9 'translúcida' 'a pedra com opacity 1,000 = o limite (K28, v181 r2 c6)'
nao pedraPoeiraLimite 35.6 35.9 'coberta por poeira' 'a poeira à MESMA distância da câmera que a pedra = limite (K28, v181 r2 c6)'
# o jump cut com o ângulo (regra 78) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(node ferramentas/audit-teste.mjs $H abracoCabecas 3.0 3.4 2>&1 | tr '|' '\n' | grep -m1 'CABEÇAS DESENHADAS de' | cut -c1-150); echo "abracoCabecas => ${r:-NÃO FALHOU}"
r=$(TESTE=jumpCut78 TA=7.80 TB=10.3 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
# dips.mjs (regra 198 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d $S0/dipsXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
# [v114 revisão 5] ceu.mjs mede também o céu NEUTRO: a rampa DIRETA dourado → azul com a linha mais neutra em max−min 24 (limite 25) PRECISA acusar; a de 25 não pode acusar
S=$(mktemp -d $S0/ceuXXXX); node $H/partes/rampa.mjs $S/r24.mkv 24.5 2>/dev/null; node $H/partes/rampa.mjs $S/r25.mkv 25.5 2>/dev/null
r=$(node $H/partes/ceu.mjs $S/r24.mkv 2>&1 | grep -m1 'LINHA CINZA' | cut -c1-150); echo "ceuRampa24 => ${r:-NÃO FALHOU}"
r=$(node $H/partes/ceu.mjs $S/r25.mkv 2>&1 | grep -c 'LINHA CINZA\|CÉU CINZA'); [ "$r" = "0" ] && echo "ceuRampa25 => ok (não acusa: max−min 25)" || echo "ceuRampa25 => NÃO FALHOU (acusou a rampa de 25: limite errado)"; rm -rf $S
# [v114 revisão 5] e um céu CINZA liso (150,150,150 em cima, areia embaixo) PRECISA acusar faixa e linha cinza (a faixa agora é medida por tipo de céu)
S=$(mktemp -d $S0/ceuXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#969696:s=216x384:r=30:d=1" -vf "drawbox=x=0:y=230:w=216:h=154:c=#c4a470:t=fill" -c:v ffv1 $S/c.mkv
r=$(node $H/partes/ceu.mjs $S/c.mkv 2>&1 | grep -m1 'CÉU CINZA' | cut -c1-150); echo "ceuCinzaLiso => ${r:-NÃO FALHOU}"; rm -rf $S
