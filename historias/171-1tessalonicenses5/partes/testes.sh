# sh historias/171-1tessalonicenses5/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/171-1tessalonicenses5
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 40.4 40.8 paulo cortado
citado 0.1 0.5 citado
antebracoX 40.4 40.8 EM X
quadril 17.6 18.0 QUADRIL
cotoveloVira 40.4 40.8 COTOVELO
piscaChave 40.4 40.6 PISCA
fala 40.4 40.8 FALA com olhos
brilho 50.4 51.1 brilho
brilhoCorte 3.8 4.4 BRILHO salta
cabecaFora 12.3 12.7 cabeça fora
palmaVertical 40.4 40.8 PALMA VERTICAL
fatia 12.3 12.7 FATIA
maosDadas 12.3 12.7 MÃOS de
maoCabeca 12.3 12.7 na cabeça de cana
bracoT 17.6 18.0 BRAÇO EM T
grupoPouco 12.3 12.7 GRUPO
ceuFaixa 12.3 12.7 céu cinza
palmaBarba 40.4 40.8 PALMA de
altZero 40.4 40.8 _alt = 0
figRosto 12.3 12.7 FIGURANTE isaias com o rosto coberto
jumpCut 44.1 44.5 JUMP CUT
maoCai 43.8 44.4 ERGUIDA cai
poseSalta 44.1 44.5 POSE salta
surge 12.05 12.6 SURGE
citadoEscondido 0.1 0.5 CITADO paulo com o rosto escondido
rostoFig 12.3 12.7 ROSTO de isaias
translucido 12.3 12.7 TRANSLÚCIDO
tinge 50.4 51.3 COR DO ROSTO de paulo
tingeCorte 44.1 44.5 COR DO ROSTO de am1
maoBarba 40.4 40.8 MÃO direita de paulo
cabeca12 12.3 12.7 CABEÇAS DESENHADAS
rostoTodos 12.3 12.7 todos os cartões
olhar 29.7 30.1 OLHAR: paulo
sentado 7.0 7.4 SENTADO
figuraLuz 40.4 40.8 FIGURA DE LUZ
letra 40.4 40.8 TRAÇOS
maoMeio 17.6 18.0 regra 197
luzAntes 0.5 0.9 LUZ DIVINA fora
peitoBaixo 52.1 52.5 MÃO NO PEITO de paulo baixa
gola 52.1 52.5 GOLA
barbaPerto 40.4 40.8 MÃO esquerda de paulo
cabeloMao 25.2 25.6 regra 199
maoEncosta 12.3 12.7 encostando
bordaV10 12.3 12.7 (< 5%: nomeado
sentadoFrente 50.5 50.9 SENTADO
arcoCabeca 12.3 12.7 ARCO escuro
estrelaCabeca 19.2 19.6 ESTRELA encostada
keysBuraco 44.1 44.5 KEYS_I
arcoForaPlano 35.0 35.4 ARCO-ÍRIS fora
penaAr 1.0 1.4 PENA fora da mão
penaSolta 40.4 40.8 PENA solta no ar
luzFora 22.0 22.4 LUZ DIVINA fora
faixaMuro 12.3 12.7 FAIXA vertical
ameiaCabeca 12.3 12.7 AMEIAS da muralha
bracoSome 40.4 40.7 SOME/APARECE
maoMesa 18.0 18.3 DENTRO da escrivaninha
maoSalta 40.4 40.6 SALTA
pupilaAlta 37.8 38.2 PUPILAS NO ALTO
penaSoltaY 40.4 40.8 PENA solta
penaSome 40.3 40.5 PENA SOME
tinteiroOculto 40.6 40.9 TINTEIRO escondido
antebracoCoberto 18.1 18.4 ANTEBRAÇO direito de paulo COBERTO
luzVazia 36.5 36.8 LUZ SEM NINGUÉM
penaLonge 0.5 0.8 ESCREVER: a ponta
olhaBaixo 38.2 38.6 OLHA A LUZ: o rosto
olhaSemLuz 38.0 38.4 SEM luz
olhaR1 38.2 38.6 OLHA A LUZ: o rosto
gloriaVolta 36.4 36.7 GLÓRIA de feixes
luzLonge 36.5 36.8 LUZ NÃO ENCOSTA
luzFraca 36.5 36.9 LUZ NÃO ENCOSTA
cortina59 13.7 14.1 CORTINA abre com
cortinaFora 13.7 14.1 do lado de FORA
toldo59 23.3 23.7 TOLDO desaba a
gravidaDor 27.0 27.4 rosto de DOR
gravidaSemBarriga 27.0 27.4 sem a barriga
gravidaMaoFora 27.0 27.4 FORA da barriga
vigiaSono 45.0 45.4 olhos de sono
vigiaPisca 45.1 45.3 PISCA
vigiaLean301 45.0 45.4 inclinado
catrePequeno 42.5 42.9 CATRE pequeno
vergaR1 31.8 32.2 ARESTA do cenário (verga) a .* de am1
verga299 14.4 14.8 ARESTA do cenário (verga) a 2.99% da altura acima do topo da cabeça de d3
bancaR1 23.3 23.7 OBJETO DO VERBO (a banca
banca499 23.3 23.7 OBJETO DO VERBO (a banca (o toldo dela desaba)) a 4.99% da largura
prat299 31.8 32.2 ARESTA do cenário (prateleira) a 2.99% da altura acima do topo da cabeça de cana
batente199 14.4 14.8 ARESTA vertical do cenário (batente) a 1.99% da largura do contorno da cabeça de d3
voltaR2 5.4 5.75 SALTO DE POSE: cotovelo direito de paulo
voltaR2b 9.55 9.9 SALTO DE POSE: cotovelo direito de paulo
voltaR2c 29.65 30.0 SALTO DE POSE: cotovelo direito de paulo
queixoR2 26.7 27.0 SALTO DE POSE: topo da cabeça de a1
salto301 40.4 40.6 SALTO DE POSE: mão direita de paulo anda 16.3 px no quadro 1215 (40.500 s) = 3.01×
piso301 40.4 40.6 SALTO DE POSE: mão direita de paulo anda 3.0 px no quadro 1215 (40.500 s) = 3.01× os vizinhos (0.0 / 0.0
L
# o LIMITE EXATO de cada regra: o caso logo abaixo do limite NÃO pode acusar (o logo acima está na lista de cima e PRECISA acusar)
nao() { r=$(node ferramentas/audit-teste.mjs $H $1 $2 $3 2>&1 | grep -c -- "$4"); [ "$r" = "0" ] && echo "$1 => ok (não acusa: $5)" || echo "$1 => NÃO FALHOU (acusou no limite: $5)"; }
nao olhaLimite 38.2 38.6 'OLHA A LUZ' 'o rosto sobe 15,0% da cabeça = mínimo'
nao luzFracaOk 36.5 36.9 'LUZ NÃO ENCOSTA' 'luz × LUZ_F[1]: o lado mais fraco clareia ≥ 40'
nao cortina60 13.7 14.1 'CORTINA' 'd3 a 0,60 m da área da cortina = mínimo (K9)'
nao toldo60 23.3 23.7 'TOLDO desaba' 'merc a 0,60 m da área do toldo = mínimo (K10)'
nao gravidaChoque 27.0 27.4 'GRÁVIDA' 'surpresa (choque) é o limite do rosto (K11)'
nao gravidaMaoLimite 27.0 27.4 'GRÁVIDA' 'a mão em naBarriga ≤ 1 (K11)'
nao vigiaLean300 45.0 45.4 'VIGIA' 'inclinado 3,00° = máximo (K12)'
nao verga300 14.4 14.8 'ARESTA do cenário (verga)' 'verga a 3,00% da altura acima do topo da cabeça = mínimo (K14)'
nao prat300 31.8 32.2 'ARESTA do cenário (prateleira) .* de cana' 'prateleira a 3,00% da altura acima do topo da cabeça = mínimo (K14)'
nao batente200 14.4 14.8 'ARESTA vertical do cenário (batente)' 'batente a 2,00% da largura do contorno da cabeça = mínimo (K14)'
nao catreLimite 42.5 42.9 'CATRE' 'quem dorme com 15,0% da altura = mínimo (K13)'
nao banca500 23.3 23.7 'OBJETO DO VERBO' 'a banca a 5,00% da largura da borda = mínimo (K15)'
nao salto300 40.4 40.6 'SALTO DE POSE' 'a mão anda 3,00× o maior vizinho (5,4 px) = máximo (K16)'
nao piso300 40.4 40.6 'SALTO DE POSE' 'vizinhos parados (piso 1 px): a mão anda 3,00 px = máximo (K16)'
# o jump cut com o ângulo (regra 78) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(node ferramentas/audit-teste.mjs $H abracoCabecas 3.0 3.4 2>&1 | tr '|' '\n' | grep -m1 'CABEÇAS DESENHADAS de' | cut -c1-150); echo "abracoCabecas => ${r:-NÃO FALHOU}"
r=$(TESTE=jumpCut78 TA=42.0 TB=46.6 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
# dips.mjs (regra 198 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d $HOME/.cache/videos-biblia-chat/v173/dipsXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
# [v114 revisão 5] ceu.mjs mede também o céu NEUTRO: a rampa DIRETA dourado → azul com a linha mais neutra em max−min 24 (limite 25) PRECISA acusar; a de 25 não pode acusar
S=$(mktemp -d $HOME/.cache/videos-biblia-chat/v173/ceuXXXX); node $H/partes/rampa.mjs $S/r24.mkv 24.5 2>/dev/null; node $H/partes/rampa.mjs $S/r25.mkv 25.5 2>/dev/null
r=$(node $H/partes/ceu.mjs $S/r24.mkv 2>&1 | grep -m1 'LINHA CINZA' | cut -c1-150); echo "ceuRampa24 => ${r:-NÃO FALHOU}"
r=$(node $H/partes/ceu.mjs $S/r25.mkv 2>&1 | grep -c 'LINHA CINZA\|CÉU CINZA'); [ "$r" = "0" ] && echo "ceuRampa25 => ok (não acusa: max−min 25)" || echo "ceuRampa25 => NÃO FALHOU (acusou a rampa de 25: limite errado)"; rm -rf $S
# [v114 revisão 5] e um céu CINZA liso (150,150,150 em cima, areia embaixo) PRECISA acusar faixa e linha cinza (a faixa agora é medida por tipo de céu)
S=$(mktemp -d $HOME/.cache/videos-biblia-chat/v173/ceuXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#969696:s=216x384:r=30:d=1" -vf "drawbox=x=0:y=230:w=216:h=154:c=#c4a470:t=fill" -c:v ffv1 $S/c.mkv
r=$(node $H/partes/ceu.mjs $S/c.mkv 2>&1 | grep -m1 'CÉU CINZA' | cut -c1-150); echo "ceuCinzaLiso => ${r:-NÃO FALHOU}"; rm -rf $S
